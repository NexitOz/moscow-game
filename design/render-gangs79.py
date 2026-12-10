"""Original industrial yard plates; coordinate fit for the 2540 x 1440 tactical view.
blender -b -t 7 --python design/render-gangs79.py -- weigh79 output.png
"""
import bpy, math, sys, random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
Z, out = sys.argv[sys.argv.index('--')+1:]
C=Z=='cable79'; rng=random.Random(938 if C else 452)
s=bpy.context.scene
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
s.render.engine='CYCLES';s.cycles.samples=24;s.cycles.use_denoising=False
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
box((18,18,-.21),(91,91,.42),con,0)
# Cracks and wet patches have zero gameplay height; collision obstacles are rendered separately by the game.
verts=[];faces=[]
for y in range(-2,39,4):
 for x in range(-2,39,4):
  tx=x+rng.uniform(-.13,.13);ty=y+rng.uniform(-.13,.13)
  box((tx,ty,.001),(rng.uniform(1,3.8),.025,.004),black,0, rng.uniform(-.12,.12))
  if rng.random()<.54:
   ra=rng.uniform(.18,.8);bx=tx+rng.uniform(-1.7,1.7);by=ty+rng.uniform(-.9,1.8)
   points=[(bx+math.cos(a*math.tau/14)*ra*rng.uniform(.58,1.18),by+math.sin(a*math.tau/14)*ra*.7*rng.uniform(.65,1.1),.01) for a in range(14)]
   j=len(verts);verts+=points;faces.append(tuple(range(j,j+14)))
mesh('Irregular puddles',verts,faces,wet)
verts=[];faces=[]
for i in range(1250):
 x=rng.uniform(0,35);y=rng.uniform(0,32)
 if rng.random()<.28 and 13<x<25 and 16<y<27:continue
 a=rng.uniform(.008,.045);j=len(verts);z=rng.uniform(.012,.065)
 verts.extend(((x-a,y,0),(x+a,y+.035,.005),(x-.035,y-a,z),(x+a*.5,y-a,.004)));faces.extend(((j,j+1,j+2),(j,j+2,j+3)))
mesh('Weathered surface gravel',verts,faces,stone)
if not C:
 for y in (14.2,15.25,28.7,29.75):
  box((16,y,.028),(46,.085,.057),metal,.012)
 for x in range(-7,40):
  for y in (14.72,29.22):
   box((x,y,.013),(.20,1.36,.026),wood,.008,rng.uniform(-.08,.08))
 # Scale pad and the original painted wagon lane.
 box((13,23,.016),(4.1,2.85,.026),roof,.011)
 for x in range(13,31,2):box((x,21.5,.008),(.65,.048,.009),oldline,0,.03)
else:
 for x in (11,20,28):box((x,23,.008),(.059,24,.009),oldline,0)
 for y in range(11,30):
  if y%3!=0:box((24,y,.008),(.9,.06,.009),oldline,0,-.55)
# Silhouetted factories remain strictly behind the authored walkable frontier (x+y >= 21).
for i in range(6):
 x=-8+i*6;y=4-i*5.7
 z=rng.uniform(3.2,8.2);box((x,y,z/2),(4.5,4.7,z),roof,.08)
 for a in (-1.6,-.6,.6,1.6):
  for b in range(1,round(z)):
   box((x+a,y+2.36,b+.15),(.41,.026,.55),glass if (b+i)%4 else paint,.007)
for i,(x,y,l) in enumerate([(3.2,12.0,6.1),(8.3,6.7,6.3),(14.6,1.3,6.3),(20.3,-4.5,5.3)]):
 z=3.15 if not C else 2.85
 box((x,y,z/2),(l,2.8,z),brick,.075)
 box((x,y,z+.10),(l+.25,3.05,.21),roof,.048)
 box((x,y+1.43,.44),(l,.09,.63),paint,.018)
 box((x-1.08,y+1.48,1.18),(1.72,.10,2.25),rust,.031)
 for q in range(9):box((x-1.76+q*.17,y+1.54,1.17),(.035,.056,2.08),metal,.005)
 for a in (.37,1.41):
  box((x+a,y+1.50,1.94),(.81,.106,.70),black,.025)
  for b in (-.17,.17):
   box((x+a+b,y+1.58,1.94),(.29,.019,.53),glass,.007)
 box((x-1.07,y+1.55,2.53),(.31,.22,.115),glow,.029)
 light((x-1.07,y+1.83,2.55),(x+1,y+4,0),95,(1,.63,.36) if not C else (.46,.74,1),2.3)
 if C:
  for a in (.52,1.82):
   rr=.53+(i%2)*.24
   for off in (-.36,.36):cylinder((x+a-.10,y+2.08+off,rr),(x+a-.10,y+2.20+off,rr),rr,wood,20)
   cylinder((x+a-.10,y+1.77,rr),(x+a-.10,y+2.49,rr),rr*.69,black,20)
 else:
  for a in (.52,1.72):
   box((x+a,y+2.05,.35),(.71,.64,.71),wood,.035)
   for b in (-.24,.24):box((x+a+b,y+2.04,.724),(.08,.71,.033),metal,.006)
# Pipeline/catwalk: distinct skyline silhouettes.
if C:
 for x,y in [(5,11),(12,4),(20,-4),(26,-10)]:
  for a in (0,1.4):cylinder((x+a,y,0),(x+a,y,4.4),.15,rust)
  cylinder((x,y,4.1),(x+1.4,y,4.1),.095,roof)
 for off in (-.41,.4):cylinder((2+off,14,4.05),(28+off,-12,4.05),.28,rust,18)
else:
 for x,y in [(4,14),(10,7),(15,2),(22,-5)]:
  cylinder((x,y,0),(x,y,3.1),.11,rust)
  cylinder((x,y,3.07),(x+.76,y+.79,3.07),.081,roof)
  box((x+.86,y+.83,3.02),(.31,.34,.11),glow,.035)
light((28,2,16),(15,20,0),3300,(.58,.72,1) if C else (1,.81,.62),12)
light((10,26,10),(21,14,0),1100,(1,.51,.28) if C else (.72,.82,1),8)
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB';s.render.filepath=out
bpy.ops.render.render(write_still=True)
