"""Vehicle locations and editable car silhouettes, using the tactical orthographic projection.
blender -b -t 6 --python design/render-vehicles80.py -- repair80 background output.png
"""
import bpy, math, sys, random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
Z, mode, out = sys.argv[sys.argv.index('--')+1:]
C=Z=='drydock80'; rng=random.Random(938 if C else 452)
s=bpy.context.scene
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
s.render.engine='CYCLES';s.cycles.samples=32;s.cycles.use_denoising=False;s.cycles.adaptive_threshold=.055
s.cycles.max_bounces=4
s.render.resolution_x=2540;s.render.resolution_y=1440;s.render.resolution_percentage=100
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.35
s.world=bpy.data.worlds.new('Overcast industrial sky');s.world.use_nodes=True
bg=s.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.32,.42,.49,1) if C else (.38,.38,.32,1);bg.inputs[1].default_value=.60
t=math.asin(24/50);n=Vector((math.cos(t)/math.sqrt(2),math.cos(t)/math.sqrt(2),math.sin(t)))
up=Vector((-math.sin(t)/math.sqrt(2),-math.sin(t)/math.sqrt(2),math.cos(t)))
cx,cy=(720-210)/48+10/100,(720-210)/48-10/100
pos=Vector((cx,cy,0))
bpy.ops.object.camera_add(location=pos+n*50);cam=bpy.context.object
cam.rotation_euler=(-n).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO';cam.data.ortho_scale=2540/(50*math.sqrt(2));cam.data.clip_end=160;s.camera=cam
bpy.context.view_layer.update()
for x,y in [(0,0),(9,23),(24,18),(22,17)]:
 q=world_to_camera_view(s,cam,Vector((x,y,0)))
 assert abs((1-q.x)*2540-(1260+(x-y)*50))<.003 and abs((1-q.y)*1440-(210+(x+y)*24))<.003,(x,y,q)

def mat(name,color,rough=.8,metal=0,emit=0):
 m=bpy.data.materials.new(name);m.use_nodes=True
 nt=m.node_tree;nd=nt.nodes;L=nt.links.new;bs=nd.get('Principled BSDF')
 bs.inputs['Base Color'].default_value=(*color,1);bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metal
 if emit:
  bs.inputs['Emission Color'].default_value=(*color,1);bs.inputs['Emission Strength'].default_value=emit
 else:
  tc=nd.new('ShaderNodeTexCoord');noise=nd.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=5.8;noise.inputs['Detail'].default_value=5
  geom=nd.new('ShaderNodeNewGeometry');L(geom.outputs['Position'],noise.inputs[0])
  r=nd.new('ShaderNodeValToRGB')
  r.color_ramp.elements[0].position=.16;r.color_ramp.elements[0].color=(*(v*.32 for v in color),1)
  r.color_ramp.elements[1].position=.79;r.color_ramp.elements[1].color=(*(min(1,v*1.50) for v in color),1)
  L(noise.outputs['Fac'],r.inputs[0]);L(r.outputs[0],bs.inputs['Base Color'])
  fine=nd.new('ShaderNodeTexNoise');fine.inputs['Scale'].default_value=65;fine.inputs['Detail'].default_value=3;L(geom.outputs['Position'],fine.inputs[0])
  b=nd.new('ShaderNodeBump');b.inputs['Strength'].default_value=.48;b.inputs['Distance'].default_value=.052
  L(fine.outputs['Fac'],b.inputs['Height']);L(b.outputs[0],bs.inputs['Normal'])
 return m
con=mat('Weathered concrete',(.23,.25,.25) if C else (.29,.25,.19),.73)
stone=mat('Broken concrete edges',(.38,.37,.31))
brick=mat('Firebrick stained by rain',(.31,.20,.14) if not C else (.30,.29,.26))
black=mat('Tar and rubber',(.055,.058,.056))
rust=mat('Oxidized steel',(.29,.133,.079),.64,.55)
paint=mat('Flaking utility enamel',(.14,.28,.29) if C else (.32,.31,.16),.58,.44)
roof=mat('Riveted metal',(.26,.29,.295),.71,.49)
wood=mat('Pallet oak',(.32,.23,.135),.82)
glass=mat('Window panes',(.09,.18,.19),.21,.25)
glow=mat('Night work lamp',(.98,.56,.27) if not C else (.34,.77,.93),.4,0,2.1)
oldline=mat('Faded lane paint',(.43,.34,.15))
metal=mat('Steel rails',(.34,.36,.33),.34,.62)
wet=mat('Standing rain',(.085,.12,.13),.24,.23)
leaf=[mat('Damp weed '+str(i),c) for i,c in enumerate(((.18,.18,.09),(.22,.23,.12),(.28,.24,.13)))]

def box(p,d,m,bevel=.02,ang=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=bpy.context.object;o.scale=d
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler.z=ang;o.data.materials.append(m)
 if bevel:
  b=o.modifiers.new('Worn edges','BEVEL');b.width=bevel;b.segments=2
 return o
def mesh(name,verts,faces,m):
 d=bpy.data.meshes.new(name);d.from_pydata(verts,[],faces);d.update();o=bpy.data.objects.new(name,d);s.collection.objects.link(o);o.data.materials.append(m)
 return o
def cylinder(a,b,r,m,steps=12):
 a,b=Vector(a),Vector(b);d=b-a
 bpy.ops.mesh.primitive_cylinder_add(vertices=steps,radius=r,depth=d.length,location=(a+b)*.5)
 o=bpy.context.object;o.rotation_euler=d.to_track_quat('Z','Y').to_euler();o.data.materials.append(m)
 return o
def light(p,t,power,hue,size):
 bpy.ops.object.light_add(type='AREA',location=p);o=bpy.context.object;o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
 o.data.energy=power;o.data.color=hue;o.data.shape='DISK';o.data.size=size

# Plane geometry and floor shadows are independent of the parked sprite.
def colored(c,l):
 return tuple(max(0,min(1,k*l)) for k in c)
def chassis(x,y):
 m=mat('Flaking painted body',(.34,.235,.127) if C else (.16,.20,.103),.59,.48)
 dark=mat('Chassis',(.075,.082,.075),.66,.47)
 pane=mat('Dusty windshield',(.105,.157,.16),.32,.19)
 cream=mat('Lamp glass',(.68,.57,.30),.30,.12)
 red=mat('Tail-light glass',(.50,.055,.022),.36,.1)
 canvas=mat('Militarized canvas',(.214,.216,.145) if C else (.24,.22,.123),.98)
 mold=mat('Soaked canvas edges',(.095,.111,.048),.98)
 # All dimensions in the same authored world units: 2 tiles long, knee-high tires.
 w=1.03 if C else .82;h=.94 if C else 1.16
 box((x,y,.34),(2.28,w,.19),dark,.045)
 box((x,y,.56),(2.15,w,.38),m,.055)
 box((x+.61,y,.775),(1.00,w*.95,.106),m,.037)
 top=x+(-.15 if C else -.25)
 box((top,y,h),(.70 if C else 1.32,w*.91,.06),m,.027)
 box((top,y,(.71+h)/2),(.69 if C else 1.33,w*.905,h-.73),pane,.024)
 for b in (-1,1):
  for q in ([-.47,-.15,.18] if C else [-.86,-.47,.02,.36]):
   box((x+q,y+b*w*.462,(.71+h)/2),(.036,.024,h-.72),m,.006)
  box((x+.33,y+b*w*.55,.85),(.13,.085,.084),dark,.011)
  for q in (-.48,.06):
   box((x+q,y+b*w*.507,.685),(.086,.015,.022),dark,.006)
  for q in (-.78,.76):
   for j in range(9):
    tooth=(j-4)*.043
    box((x+q+tooth,y+b*w*.50,.69-abs(tooth)*.28),(.057,.092,.027),m,.006)
   yc=y+b*w*.50
   cylinder((x+q,yc-b*.04,.225),(x+q,yc+b*.21,.225),.228,black,24)
   cylinder((x+q,yc+b*.212,.225),(x+q,yc+b*.219,.225),.128,roof,18)
   cylinder((x+q,yc+b*.221,.225),(x+q,yc+b*.236,.225),.061,dark,12)
  box((x+1.084,y+b*w*.35,.668),(.074,.141,.12),cream,.021)
  box((x-1.08,y+b*w*.39,.63),(.039,.109,.13),red,.011)
  if C:
   for q in range(13):
    px=x+rng.uniform(-1,.98);pz=rng.uniform(.494,.71)
    box((px,y+w*.505*b,pz),(.025+rng.random()*.06,.006,.008+rng.random()*.017),rust,.002)
 box((x+1.141,y,.421),(.13,w+.14,.12),dark if C else roof,.023)
 box((x-1.128,y,.42),(.13,w+.11,.13),dark,.021)
 box((x+1.075,y,.644),(.022,w*.52,.14),dark,.011)
 for i in range(7):
  b=(i-3)*w*.065
  box((x+1.09,y+b,.642),(.024,.022,w*.11),m,.003)
 if C:
  box((x-.737,y,.952),(.8,w*.925,.405),canvas,.085)
  for a in range(4):
   box((x-1.10+a*.21,y,.981),(.028,w*.95,.334),mold if a%3==0 else canvas,.033)
  box((x+.215,y,h-.108),(.026,.034,.224),m,.003)
  box((x+.677,y,.84),(.36,.53,.022),rust,.008)
 else:
  box((x-.32,y,h+.13),(1.30,w*.79,.165),canvas,.066)
  for a in (-.78,.09):
   box((x+a,y,h+.138),(.033,w*.82,.167),dark,.009)
  # Pale witness mark and bare pin holes, not an emblem.
  box((x+1.089,y,.689),(.027,.121,.043),roof,.004)
  for b in (-.041,.041):box((x+1.105,y+b,.689),(.011,.013,.013),dark,.003)

if mode=='car':
 s.render.film_transparent=True
 chassis(18,21)
 light((24,23,7),(18,21,0),880,(.55,.76,1) if C else (1,.74,.46),5)
 light((16,18,4),(18,21,0),390,(1,.57,.38) if C else (.74,.88,1),3)
 s.render.image_settings.color_mode='RGBA'
else:
 s.render.image_settings.color_mode='RGB'
 box((18,18,-.21),(91,91,.42),con,0)
 # Perceptible differences: covered depot on the left vs cold concrete flood apron.
 box((13,7,.001),(31,20,.009),stone if not C else con,.003)
 verts=[];faces=[]
 for i in range(1350):
  x=rng.uniform(-1,43);y=rng.uniform(1,38);a=rng.uniform(.015,.09)
  j=len(verts);verts+=((x-a,y,0),(x+a,y+.035,.005),(x+a*.6,y-a*.5,a*.52),(x-a*.6,y-a,.008));faces+=((j,j+1,j+2),(j,j+2,j+3))
 mesh('Concrete chips and gravel',verts,faces,stone)
 verts=[];faces=[]
 for i in range(48 if C else 23):
  x=rng.uniform(5,38);y=rng.uniform(3,37);ax=rng.uniform(.26,2.1 if C else .95);ay=rng.uniform(.20,1.35)
  j=len(verts)
  for k in range(17):
   th=k*math.tau/17;dr=rng.uniform(.65,1.1);verts.append((x+math.cos(th)*ax*dr,y+math.sin(th)*ay*dr,.008))
  faces.append(tuple(range(j,j+17)))
 mesh('Rain patches',verts,faces,wet)
 for x,y in [(i+2,19) for i in range(0,39,4)]+[(11,i+3) for i in range(0,34,4)]:
  box((x,y,.001),(rng.uniform(1.7,3.8),.025,.004),black,0,rng.uniform(-.02,.04))
 for i in range(8):
  x=-6+i*5.7;y=19-i*5.7
  height=(4.1+rng.uniform(0,2.6)) if C else 2.8+rng.uniform(0,1.9)
  box((x,y,height/2),(5.45,3.55,height),con if C else brick,.075)
  box((x,y,height+.08),(5.49,3.68,.17),roof,.04)
  # Concrete pads, sealed openings and fading panes sit above the walkable boundary.
  for z in (1.14,2.66):
   for b in (-1.71,-.56,.60,1.75):
    g=paint if C and z<2 else glass
    box((x+b,y+1.80,z),(.88,.09,1.08 if z<2 else .65),g,.023)
    box((x+b+.11,y+1.87,z),(.024,.036,.89 if z<2 else .55),roof,.005)
  if C:
   for b in (-2.21,2.21):box((x+b,y+1.81,height*.48),(.26,.66,height*.96),con,.043)
   for b in (-1.6,.64):
    cylinder((x+b,y+1.90,1.6),(x+b,y+1.9,height+.3),.038,rust,12)
  else:
   box((x-.31,y+1.91,2.83),(.31,.18,.09),glow,.016)
   light((x,y+2.2,2.87),(x+2,y+5,.01),175,(1,.57,.28),2.3)
 for i in range(0,38,2):
  if i%6!=0:box((i+.3,23.5,.008),(.78,.043,.009),oldline,0,.03)
 # Garage threshold geometry behind the walkable lip. Ground-level markings inside.
 for side in (-1,1):
  a=side*1.25
  for k in range(6):box((16.15+k*.63,21+a,.014),(.34,.028,.013),oldline,.005)
 for k in range(5):box((20,19.74+k*.53,.013),(.03,.31,.011),oldline,.003)
 if C:
  for i in range(0,25,2):box((18.4,i+.6,.008),(.070,.72,.01),oldline,0,.04)
  for x,y in [(4,14),(12,6),(20,-2),(28,-10)]:
   cylinder((x,y,.02),(x,y,5.1),.115,rust)
   cylinder((x,y,4.87),(x+1.5,y,4.87),.072,roof)
  # Faded high service doors and a flood tide line.
  for x,y in [(8.7,7.8),(14.6,2.1),(20.3,-3.6)]:
   box((x,y,1.48),(2.6,.09,2.90),roof,.043)
   for k in range(11):box((x,y+.063,.20+k*.24),(2.57,.026,.032),paint,.007)
   box((x,y+.071,.62),(2.54,.02,.15),rust,.006)
  light((18,26,10),(19,20,0),1340,(.58,.74,1),8)
  light((26,8,14),(17,22,0),2900,(.49,.65,1),12)
 else:
  for yy in (27.8,28.6):
   box((18,yy,.028),(46,.059,.054),metal,.008)
  for x in range(-1,43):box((x,28.2,.008),(.15,1.09,.025),wood,.005,rng.uniform(-.10,.10))
  # The last shift's railway awning and stained bay shutters.
  for x,y in [(6.2,8.5),(11.9,2.8),(17.6,-2.9),(23.3,-8.6)]:
   box((x,y,3.54),(4.20,2.55,.18),roof,.037)
   box((x,y+.93,3.42),(4.17,.23,.20),metal,.042)
   for b in (-1.65,1.65):box((x+b,y+.92,1.64),(.11,.11,3.28),rust,.014)
   box((x-.10,y-.26,1.22),(1.83,.08,2.43),metal,.043)
   for k in range(6):box((x-.1,y-.203,.25+k*.36),(1.80,.034,.048),roof,.007)
  light((18,26,10),(19,20,0),1300,(.79,.90,1),8)
  light((26,8,14),(17,22,0),4250,(1,.58,.29),11)
s.render.image_settings.file_format='PNG';s.render.filepath=out
bpy.ops.render.render(write_still=True)
