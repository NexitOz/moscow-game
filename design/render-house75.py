"""Offline production art: blender -b -t 7 --python design/render-house75.py -- F LO JSON TEXTURES [SCALE] [SAMPLES].
LO receives the plate PNG, index mask PNG and reproducible draw anchors for floor F.
Blender coordinate projection is checked against House74.point; no game collisions are modified.
"""
import bpy
import json
import math
import os
import random
import sys
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from math import sin, cos, radians as rad, pi

args = sys.argv[sys.argv.index('--')+1:]
N = int(args[0]); OUT = Path(args[1]).resolve(); OUT.mkdir(exist_ok=True, parents=True)
THEMES = json.loads(Path(args[2]).read_text())
ATLAS=Path(args[3]).resolve()
SCALE = int(args[4]) if len(args)>4 else 100
SAMPLES = int(args[5]) if len(args)>5 else 22
theme=THEMES[N-1]['theme']; rng=random.Random(74159+N*163)
manifest={}; index=0
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
s=bpy.context.scene
s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=SAMPLES; s.cycles.use_denoising=False
s.cycles.max_bounces=5; s.cycles.diffuse_bounces=3; s.cycles.glossy_bounces=3
s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.036; s.cycles.adaptive_min_samples=12
s.render.resolution_x=1440; s.render.resolution_y=840; s.render.resolution_percentage=SCALE
s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.35
s.world=bpy.data.worlds.new('Overcast reflected light'); s.world.use_nodes=True
s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.24,.32,.45,1)
s.world.node_tree.nodes.get('Background').inputs[1].default_value=.30

t=math.asin(31/65); north=Vector((cos(t)/math.sqrt(2),cos(t)/math.sqrt(2),sin(t)))
up=Vector((-sin(t)/math.sqrt(2),-sin(t)/math.sqrt(2),cos(t)))
center=Vector((4,4,0))+up*(105/(65*math.sqrt(2)))
camera=bpy.data.objects.new('Registered isometric camera',bpy.data.cameras.new('Iso orthographic'))
s.collection.objects.link(camera); s.camera=camera
camera.location=center+north*28; camera.rotation_euler=(-north).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO'; camera.data.ortho_scale=1440/(65*math.sqrt(2))
bpy.context.view_layer.update()
for x,y in [(0,0),(8,0),(8,8),(2,5),(4,4)]:
 p=world_to_camera_view(s,camera,Vector((x,y,0)))
 assert abs((1-p.x)*1440-(720+(x-y)*65))<.003 and abs((1-p.y)*840-(277+(x+y)*31))<.003

def mat(name, rgb, rough=.78, texture=None, mapping='TOP', repeat=1.6, wear=.24, bump=.036, metal=0, light=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*rgb,1);m.use_nodes=True
 nt=m.node_tree; nd=nt.nodes; link=nt.links.new
 bs=nd.get('Principled BSDF');bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metal
 if light:
  bs.inputs['Base Color'].default_value=(*rgb,1)
  bs.inputs['Emission Color'].default_value=(*rgb,1);bs.inputs['Emission Strength'].default_value=light
  return m
 tc=nd.new('ShaderNodeTexCoord'); xyz=nd.new('ShaderNodeSeparateXYZ');link(tc.outputs['Object'],xyz.inputs[0])
 # A single common origin keeps materials continuous across wall pieces.
 tc.object=anchor
 uv=nd.new('ShaderNodeCombineXYZ')
 for a,b in zip({'TOP':'XY','Y':'XZ','X':'YZ'}[mapping],'XY'):link(xyz.outputs[a],uv.inputs[b])
 vm=nd.new('ShaderNodeVectorMath');vm.operation='SCALE';vm.inputs['Scale'].default_value=1/repeat;link(uv.outputs[0],vm.inputs[0])
 noise=nd.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=6;noise.inputs['Detail'].default_value=4.5;noise.inputs['Roughness'].default_value=.74;link(tc.outputs['Object'],noise.inputs[0])
 ramp=nd.new('ShaderNodeValToRGB')
 ramp.color_ramp.elements[0].position=.16; ramp.color_ramp.elements[0].color=(*(v*(1-wear) for v in rgb),1)
 ramp.color_ramp.elements[1].position=.77; ramp.color_ramp.elements[1].color=(*(min(1,v*(1+wear)) for v in rgb),1)
 link(noise.outputs['Fac'],ramp.inputs[0])
 texpath=ATLAS/(str(texture)+'.png')
 color=ramp.outputs[0]; height=noise.outputs['Fac']
 if texture is not None and texpath.exists():
  tx=nd.new('ShaderNodeTexImage'); tx.image=bpy.data.images.load(str(texpath),check_existing=True); tx.extension='MIRROR'; link(vm.outputs[0],tx.inputs[0])
  mix=nd.new('ShaderNodeMixRGB'); mix.blend_type='MULTIPLY'; mix.inputs[0].default_value=.82;link(color,mix.inputs[1]);link(tx.outputs['Color'],mix.inputs[2])
  color=mix.outputs[0]; height=tx.outputs['Color']
 link(color,bs.inputs['Base Color'])
 fine=nd.new('ShaderNodeTexNoise'); fine.inputs['Scale'].default_value=124;fine.inputs['Detail'].default_value=2; link(tc.outputs['Object'],fine.inputs[0])
 b=nd.new('ShaderNodeBump');b.inputs['Strength'].default_value=.42;b.inputs['Distance'].default_value=bump;link(fine.outputs['Fac'],b.inputs['Height'])
 b2=nd.new('ShaderNodeBump'); b2.inputs['Strength'].default_value=.36;b2.inputs['Distance'].default_value=bump*.85; link(height,b2.inputs['Height']);link(b.outputs[0],b2.inputs['Normal']);link(b2.outputs[0],bs.inputs['Normal'])
 return m

anchor=bpy.data.objects.new('Material projection origin',None);s.collection.objects.link(anchor)
alloy=mat('Blackened steel',(.18,.17,.15),.62,7,metal=.62)
dust=mat('Spalled concrete',(.42,.39,.33),.91,0,bump=.08)
under=mat('Concrete edges',(.42,.42,.38),.84,0,'X',2,bump=.061)
pipeM=mat('Old cast iron',(.37,.23,.15),.61,7,'X',1.9,metal=.48)
bronze=mat('Burnished corners',(.51,.32,.17),.54,7,metal=.52)
matwood=mat('Dry wood',(.53,.44,.33),.76,10,'X',1.65)
matcloth=mat('Tired quilt',(.36,.43,.38),.89,9,'TOP',1.1,bump=.018)
leather=mat('Dark cracked sofa leather',(.29,.176,.11),.78,8,'TOP',.56)
lightwood=mat('Sheet plywood',(.56,.44,.28),.79,10,'TOP',1.3)
paper=mat('Damp paper',(.46,.43,.32),.94,bump=.013)
tin=mat('Dull tin',(.57,.56,.45),.51,7,metal=.38)
glass=mat('Scored bluish glass',(.22,.37,.45),.21,6,metal=.22)
grey=mat('Faded utility enamel',(.4,.45,.43),.67,3,'X',1.45)
red=mat('Red cloth and painted marks',(.40,.16,.11),.74,2,'X',1.31)
olive=mat('Worn medical sage',(.44,.49,.33),.8,2,'X',1.44)
blue=mat('The blue door, flakes of oak',(.23,.44,.60),.60,8,'X',1.47,bump=.057)
blue2=mat('The blue door, flakes from other side',(.23,.44,.60),.60,8,'Y',1.47,bump=.057)
lit=mat('Warm emergency lamps',(.94,.58,.23),light=2.6)
frost=mat('Cold abandoned sky',(.29,.44,.58),light=.58)
windowghost=mat('Remote tower through haze',(.15,.23,.29),light=.70)
windowlow=mat('Remote apartment details',(.055,.105,.148),light=.43)
exitMat=mat('Low stair pilot',(.38,.57,.34),light=1.0)
black=mat('Void / rubber',(.055,.059,.047),.94)
carpet=mat('Threadbare household rug',(.73,.65,.56),.91,9,'TOP',1.68,bump=.028)
water=mat('Silt and standing water',(.11,.18,.16),.243,6,'TOP',3.3,wear=.29,bump=.011,metal=.27)
tiles={'lobby':(4,(.46,.45,.40),.72), 'family':(5,(.63,.52,.39),.72),'water':(6,(.43,.49,.47),.44),
 'pantry':(11,(.43,.43,.37),.68),'work':(0,(.41,.40,.34),.75),'nest':(5,(.61,.54,.42),.72),
 'blue':(6,(.40,.48,.48),.73),'aid':(11,(.49,.53,.42),.57),'crack':(0,(.43,.39,.33),.88),
 'radio':(5,(.55,.47,.42),.75),'roof':(0,(.44,.50,.50),.56)}
tex,col,rough=tiles[theme]
floorM=mat('Main walkable floor',col,rough,tex,'TOP',2.30 if tex in [5,11] else 3.9,bump=.05)
plaster=(.62,.55,.44) if theme in ('lobby','family','pantry','nest','radio') else (.57,.57,.51)
baseT=3 if theme in ('water','blue','roof') else 2
paintC=(.38,.46,.51) if baseT==3 else (.45,.49,.37)
W={}
for axis in ('X','Y'):
 W[axis]={'plaster':mat('Peeling plaster '+axis,plaster,.88,1,axis,3.8,wear=.38,bump=.086),
          'paint':mat('Scraped lower oil paint '+axis,paintC,.88,baseT,axis,2.1,wear=.24,bump=.058),
          'door':mat('Old stained wood '+axis,(.47,.40,.32),.71,10,axis,1.98,bump=.054)}

def idx(value):
 global index
 index=value
def marked(px,py):
 k=len(manifest)+1
 manifest[str(k)]=[px,py];idx(k)
def finish(o,m):
 if m:o.data.materials.append(m)
 o.pass_index=index
 return o
def cube(p,size,m,bevel=.025,angle=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=p);o=bpy.context.object
 o.dimensions=size; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.rotation_euler.z=angle
 if bevel:
  mod=o.modifiers.new('Worn bevel','BEVEL');mod.width=bevel;mod.segments=2
  mod=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');mod.keep_sharp=True
 return finish(o,m)
def mesh(p,faces,m):
 mm=bpy.data.meshes.new('Mesh');mm.from_pydata(p,[],faces);mm.update();o=bpy.data.objects.new('Piece',mm);s.collection.objects.link(o);return finish(o,m)
def cylinder(a,b,r,m,vertices=12):
 a,b=Vector(a),Vector(b);d=b-a
 bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=d.length,location=(a+b)*.5)
 o=bpy.context.object;o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
 if vertices>=12:
  for f in o.data.polygons:f.use_smooth=len(f.vertices)==4
 return finish(o,m)
def line(p,r,m):
 for a,b in zip(p,p[1:]):cylinder(a,b,r,m,8)
def ico(p,size,m,sub=1):
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,location=p);o=bpy.context.object;o.scale=size
 o.rotation_euler.z=rng.random()*pi;return finish(o,m)
def light(name,kind,p,q,color,strength,size):
 l=bpy.data.lights.new(name,kind);l.color=color;l.energy=strength
 o=bpy.data.objects.new(name,l);s.collection.objects.link(o);o.location=p
 o.rotation_euler=(Vector(q)-o.location).to_track_quat('-Z','Y').to_euler()
 if kind=='AREA':l.shape='DISK';l.size=size
 if kind=='POINT':l.shadow_soft_size=size
 if kind=='SPOT':l.shadow_soft_size=size;l.spot_size=rad(81);l.spot_blend=.52
 return o
def wall_at(ax,c,u,z):
 return (c,u,z) if ax=='X' else (u,c,z)
def wallbox(ax,c,u,z,long,h,depth,m,b=.017):
 return cube(wall_at(ax,c,u,z),(depth,long,h) if ax=='X' else (long,depth,h),m,b)
def textwall(body,ax,c,u,z,size,m):
 crv=bpy.data.curves.new('House stencil','FONT');crv.body=body;crv.size=size;crv.align_x='CENTER';crv.align_y='CENTER'
 crv.extrude=.0005;o=bpy.data.objects.new('Sign',crv);s.collection.objects.link(o);o.location=wall_at(ax,c,u,z)
 if ax=='X':o.rotation_euler=(pi*.5,0,pi*.5)
 else:o.rotation_euler=(pi*.5,0,pi)
 o.data.materials.append(m);o.pass_index=index
 o.scale.x=-1

# Cutaway slab and ambient return: keep the walkable silhouette perfectly registered.
cube((4,4,-.17),(8.88,8.88,.34),floorM,.01)
for c in (8.43,):
 wallbox('X',c,4,-.19,8.85,.29,.12,under)
 wallbox('Y',c,4,-.19,8.85,.29,.12,under)
# Visible build-up of slab and cut foundations. Low non-walkable edges are separate.
cube((3.91,3.91,-.44),(8.78,8.78,.24),under,.036)
cube((4,4,-.69),(8.45,8.45,.29),grey,.045)
bg=mat('Charcoal exterior matte',(.047,.054,.053),.96,wear=.17)
cube((4,4,-1.34),(200,200,.3),bg,0)

def door(ax,c,u,colored=False):
 frame=blue if colored and ax=='X' else blue2 if colored else W[ax]['door']
 wallbox(ax,c+.025,u,.89,1.04,1.78,.095,black)
 wallbox(ax,c+.09,u,.87,.91,1.69,.062,frame)
 for z in (.12,.63,1.55):wallbox(ax,c+.129,u,z,.74,.025,.022,frame,.003)
 for a in (-.505,.505):
  wallbox(ax,c+.115,u+a,.92,.07,1.84,.113,black)
  wallbox(ax,c+.185,u+a,.92,.028,1.76,.025,matwood)
 wallbox(ax,c+.106,u,1.81,1.12,.075,.09,matwood)
 wallbox(ax,c+.154,u-.28,.82,.085,.181,.045,alloy)
 cylinder(wall_at(ax,c+.16,u-.31,.84),wall_at(ax,c+.275,u-.28,.84),.028,bronze)
 wallbox(ax,c+.274,u-.218,.84,.16,.048,.045,bronze)
 wallbox(ax,c+.21,u,.041,.991,.062,.27,under)
 for z in (.39,1.40):wallbox(ax,c+.175,u+.408,z,.055,.11,.041,tin)

def wall(ax,window_u,door_u,shutter=False):
 c=-.46;H=2.58 if theme!='roof' else 2.71
 # Panel masonry cut around the frame; no fake pictures painted over windows.
 xl,xr=window_u-.88,window_u+.88
 for a,b,lo,hi in [(-.55,xl,0,H),(xr,8.47,0,H),(xl,xr,0,.81),(xl,xr,1.98,H)]:
  if hi>1.0:wallbox(ax,c,(a+b)*.5,(hi+max(lo,1.0))*.5,b-a,hi-max(lo,1.0),.24,W[ax]['plaster'])
  if lo<1.0:wallbox(ax,c+.014,(a+b)*.5,(lo+min(1.0,hi))*.5,b-a,min(1.0,hi)-lo,.241,W[ax]['paint'])
 wallbox(ax,c,4,H,9.12,.094,.27,under)
 wallbox(ax,c+.13,4,.06,8.88,.12,.045,grey)
 wallbox(ax,c+.138,4,1.016,8.88,.034,.028,W[ax]['paint'],.003)
 for u in (1.13,4.84,7.53):wallbox(ax,c+.124,u,1.81,.018,1.41,.013,under,.002)
 # Skybox glimpsed through the real opening; architectural mullions remain foreground.
 wallbox(ax,c-.19,window_u,1.39,1.94,1.29,.019,frost,0)
 if N not in (1,4,6):
  for j in range(5):
   q=window_u-.88+.44*j;hh=rng.uniform(.28,.92)+(N<6)*.12
   wallbox(ax,c-.163,q,.79+hh/2,rng.uniform(.22,.38),hh,.03,windowghost,0)
   for a in range(3):
    for k in range(2):
     if rng.random()<.77 and .88+a*.25<.79+hh:wallbox(ax,c-.140,q+.104*(k-.5),.88+a*.25,.039,.063,.017,windowlow,0)
 for y in (xl,xr):wallbox(ax,c+.084,y,1.41,.10,1.24,.285,W[ax]['door'])
 for z in (.83,1.99):wallbox(ax,c+.08,window_u,z,1.89,.083,.30,under)
 wallbox(ax,c+.204,window_u,.8,1.94,.101,.48,under)
 for u in (window_u-.33,window_u+.29):wallbox(ax,c+.113,u,1.413,.048,1.14,.11,W[ax]['door'],.006)
 wallbox(ax,c+.127,window_u,1.57,1.75,.047,.09,W[ax]['door'],.005)
 if shutter:
  for j in range(5):
   ob=wallbox(ax,c+.24,window_u+(.016 if j%2 else -.05),.91+j*.20,1.83,.133,.079,matwood)
   ob.rotation_euler.y=rad(-8 if j==2 else 1) if ax=='X' else 0
 else:
  pts=[wall_at(ax,c+.14,window_u+u,z) for u,z in [(-.73,.86),(-.38,.86),(-.41,1.31),(-.54,1.13)]]
  mesh(pts,[(0,1,2,3)],glass)
  for off in (-.43,-.36):
   line([wall_at(ax,c+.155,window_u+off,z) for z in (.86,1.04)],.009,glass)
 # Cast-iron radiator, connecting pipes and retaining screws.
 u=window_u
 if not shutter:
  for j in range(9):
   v=u-.56+j*.14
   wallbox(ax,c+.27,v,.354,.076,.465,.196,grey,.031)
   wallbox(ax,c+.361,v,.352,.028,.340,.045,alloy,.01)
  for z in (.20,.52):cylinder(wall_at(ax,c+.30,u-.70,z),wall_at(ax,c+.30,u+.70,z),.055,grey)
  line([wall_at(ax,c+.27,y,z) for y,z in [(u+.68,.20),(u+.83,.20),(u+.83,.093),(u+1.12,.093)]],.023,pipeM)
 door(ax,c+.07,door_u,theme=='blue' and ax=='X')
 # Apartment wiring surface-mounted instead of graphic detail noise.
 for z in (2.12,2.177):
  line([wall_at(ax,c+.167,u,z-d) for u,d in [(-.30,0),(1.4,.02),(3.1,.051),(5.8,0),(8.25,.04)]],.011,alloy)
 for u in (1.39,3.7,6.45):wallbox(ax,c+.162,u,2.15,.095,.15,.046,grey,.006)
 for j in range(13):
  u=rng.uniform(.22,8.12);z=rng.uniform(.25,.97)
  if abs(u-door_u)<.60 or abs(u-window_u)<.95:continue
  rr=rng.uniform(.043,.185);hh=rr*rng.uniform(.38,.93)
  points=[wall_at(ax,c+.143,u+rr*cos(a*pi/4)*rng.uniform(.68,1.24),z+hh*sin(a*pi/4)*rng.uniform(.72,1.19)) for a in range(8)]
  mesh(points,[tuple(range(8))],under if j%3 else dust)
 if ax=='Y':
  u=5.0
  wallbox(ax,c+.14,u,1.51,.445,.343,.066,grey,.018)
  for j in range(4):wallbox(ax,c+.175,u-.12+j*.077,1.471,.036,.015,.025,black)
  textwall(str(N).zfill(2),ax,c+.191,u,1.54,.18,paper)
  wallbox(ax,c+.26,u,2.06,.31,.16,.12,grey,.019)
  wallbox(ax,c+.327,u,2.035,.25,.085,.04,lit,.014)
  light('Emergency light', 'POINT',wall_at(ax,c+.39,u,2.00),(3,2,0),(1,.58,.29),5 if theme=='water' else 12,.33)
 else:
  u=6.9
  for v in (.11,.23):
   line([wall_at(ax,c+.225,u+v,z) for z in (.05,2.42)],.046,pipeM)
   for z in (.27,.67,1.5,2.08):
    cylinder(wall_at(ax,c+.225,u+v,z),wall_at(ax,c+.225,u+v,z+.065),.059,bronze,10)
 for j in range(33):
  u=rng.uniform(-.2,8.3);z=rng.uniform(1.11,2.37)
  if (xl-.12<u<xr+.12 or abs(u-door_u)<.62):continue
  # Soft flaked islands close to the wall; size tiny relative to architecture.
  rr=rng.uniform(.013,.079);pts=[wall_at(ax,c+.128,u+rr*cos(a*pi/3)*rng.uniform(.63,1.11),z+rr*1.7*sin(a*pi/3)) for a in range(6)]
  mesh(pts,[tuple(range(6))],dust)

wall('X',2.48,5.75,theme in ('pantry','work'));wall('Y',3.09,6.69,theme in ('nest','crack'))
# Natural daylight and a soft overhead return. Interior has both material texture and legible actors.
light('Overcast through stairwell','AREA',(2.48,-.04,1.66),(4.36,5.4,.05),(.58,.73,1),156 if theme in ('water','roof','blue') else 116,1.44)
light('Second window glow','AREA',(-.08,2.48,1.58),(6,3.56,0),(.66,.79,1),107 if theme not in ('pantry','work') else 56,1.37)
light('Cutaway overhead diffuse', 'AREA',(4.2,4.2,7.7),(3.9,3.9,0),(1,.86,.71),465 if theme in ('family','aid','pantry','work','lobby') else 370,8.5)
light('Old tungsten across hall','AREA',(7.1,6.8,3.1),(2.6,3.43,.05),(1,.58,.30),29 if theme in ('radio','nest','blue') else 13,1.25)
if theme=='roof':
 light('Cold upper landing sky','AREA',(3.7,6.9,5),(4.5,3.5,0),(.69,.81,1),320,5.2)

def carpet_at(x,y,w,d):
 a=rng.uniform(-.17,.17)
 cube((x,y,.019),(w,d,.029),carpet,.008,a)
 for dr in [-1,1]:
  for j in range(12):
   t=(j/11-.5)*d*.89
   cylinder((x+dr*w*.46,y+t,.019),(x+dr*w*.52,y+t+.023,.014),.006,paper,5)
def rubble_at(x,y,w,number):
 for j in range(number):
  a=rng.random()*pi*2;v=rng.uniform(.06,w);h=rng.uniform(.035,.145)
  ico((x+cos(a)*v,y+sin(a)*v,h*.39),(h*rng.uniform(.85,1.4),h*rng.uniform(.66,1.57),h),rng.choice([dust,under,matwood]))
 # Bent rusty strands without extending into the adjacent walking lane.
 if w>.26:
  for j in range(3):
   a=rng.uniform(-.21,.19)
   line([(x+a,y-.12,.06),(x+a+.07,y+.17,.075),(x+a-.10,y+.25,.047)],.009,pipeM)

def crate(x,y,z=0,w=.70,d=.50,h=.39,kind=matwood,angle=0):
 cube((x,y,z+h*.5),(w,d,h),kind,.026,angle)
 for a in (-1,1):
  cube((x+a*w*.33,y,z+h+.023),(.061,d*.98,.045),lightwood,.009,angle)
  cube((x+a*w*.49,y,z+h*.52),(.027,d*.90,h*.80),alloy,.008,angle)
 for a in (-1,1):
  cube((x,y+a*d*.504,z+h*.67),(w*.81,.018,.026),grey,.006,angle)
def book(x,y,z,c=paper,l=.17):
 cube((x,y,z),(l,.115,.025),c,.004,rng.uniform(-.53,.61))
def bottle(x,y,z,body=olive):
 cylinder((x,y,z),(x,y,z+.158),.036,body)
 cylinder((x,y,z+.151),(x,y,z+.203),.018,body)
 cylinder((x,y,z+.197),(x,y,z+.215),.020,tin)
 cylinder((x,y,z+.046),(x,y,z+.082),.038,paper)
def bench(x,y,h=.44,d=.44,w=.90,desk=False):
 for i in (-1,1):
  for j in (-1,1):
   cylinder((x+i*w*.38,y+j*d*.32,.029),(x+i*w*.39,y+j*d*.30,h-.025),.035,pipeM)
   if desk:cylinder((x+i*w*.39,y+j*d*.30,.22),(x-i*w*.39,y+j*d*.30,.22),.018,pipeM)
 cube((x,y,h),(w,d,.095),lightwood,.024)
 if desk:
  cube((x-.27,y+.11,h+.081),(.19,.16,.058),matwood,.009)
  book(x+.13,y+.036,h+.059)
  cube((x,y+d*.37,h-.096),(w*.86,.042,.123),matwood,.013)
def shelves(x,y,is_cabinet=False,tagged=False):
 d=.48;H=1.49 if not is_cabinet else 1.38
 material=olive if tagged else grey
 if is_cabinet:
  cube((x,y,H*.49),(.73,d,H*.96),material,.029)
  for a in (-1,1):
   cube((x+a*.178,y+d*.53,H*.55),(.326,.031,H*.85),material,.016)
   cube((x+a*.075,y+d*.59,H*.54),(.046,.036,.138),alloy,.012)
  for a in (-1,1):cube((x+a*.275,y,.062),(.10,.36,.113),alloy,.006)
  return
 for a in (-.42,.42):
  for b in (-.225,.225):
   cube((x+a,y+b,H*.5),(.045,.047,H),alloy,.006)
 for j,h in enumerate((.17,.49,.87,1.22,H)):
  cube((x,y,h),(.91,.50,.046),material,.013)
  if j==4:continue
  for k in range(3):
   a=x-.26+k*.245
   if theme in ('pantry','aid','radio') or rng.random()<.45:
    if (k+j)%3 and theme!='radio':
     cylinder((a,y-.026,h+.025),(a,y-.026,h+.15),.061,rng.choice([tin,olive,red]))
     cylinder((a,y-.026,h+.15),(a,y-.026,h+.17),.066,bronze)
    else:cube((a,y-.04,h+.09),(.193,.24,.135),rng.choice([tin,lightwood,olive]),.014)
   elif rng.random()<.7:book(a,y-.008,h+.04)
   if tagged and j in [1,3]:cube((a,y+.258,h+.028),(.14,.016,.083),paper,.006)
def bed(x,y,sofa=False):
 d=.72;w=.88;h=.33 if sofa else .27
 for a in (-1,1):
  for b in (-1,1):cube((x+a*.35,y+b*.22,.109),(.059,.057,.206),matwood,.010)
 m=leather if sofa else matwood
 cube((x,y,h),(w,d,.27 if sofa else .123),m,.055)
 if sofa:
  cube((x,y-.27,.58),(.91,.16,.47),leather,.082)
  for a in (-1,1):
   cube((x+a*.379,y-.015,.49),(.169,.66,.23),leather,.071)
   cube((x+a*.14,y+.016,.487),(.265,.42,.118),leather,.044)
 else:
  cube((x,y,h+.12),(w*.94,d*.95,.17),matcloth,.078)
  cube((x-.23,y+.08,h+.239),(.24,.23,.085),paper,.043,-.19)
  cube((x+.167,y+.049,h+.191),(.46,.53,.065),olive,.028,.060)
def partition(x,y,k):
 H=1.78 if k=='sidedoor' else 1.35 if k=='partition' else 1.06
 if k=='curtain':
  for a in (-.40,.40):
   cylinder((x+a,y,0),(x+a,y,H+.26),.023,pipeM)
   cylinder((x+a-.088,y,.03),(x+a+.088,y,.03),.023,pipeM)
  cylinder((x-.40,y,H+.24),(x+.40,y,H+.24),.025,pipeM)
  pts=[]
  for j in range(25):
   for t in (0,1):pts.append((x-.397+.794*j/24,y+cos(j*1.6)*.044,.25+.023*sin(j*.47)+H*t))
  mesh(pts,[(j*2,j*2+1,j*2+3,j*2+2) for j in range(24)],matcloth)
  return
 matp=W['Y']['plaster']; boxY=lambda z,hi,m,dd=.17:wallbox('Y',y,x,z,.96,hi,dd,m)
 boxY(H*.53,H*.94,matp);boxY(.383,.766,W['Y']['paint'],.18);boxY(.08,.123,grey,.22)
 boxY(H+.035,.081,under,.21)
 if k=='sidedoor':door('Y',y+.084,x,True)
 if k=='mailboxes':
  cube((x,y+.175,.78),(.88,.16,.53),alloy,.021)
  for a in range(4):
   for b in range(3):
    cx=x-.318+a*.211;z=.61+b*.161
    cube((cx,y+.264,z),(.188,.039,.135),grey,.008)
    cube((cx+.018,y+.287,z+.027),(.089,.013,.012),black,.002)
    cube((cx-.04,y+.290,z-.034),(.028,.021,.022),bronze,.005)
def rec(x,y,z=.02):
 cube((x,y,z+.16),(.57,.33,.31),alloy,.031)
 cube((x,y+.173,z+.169),(.51,.031,.24),grey,.014)
 cube((x-.091,y+.198,z+.206),(.223,.017,.066),glass,.006)
 for j in range(6):cube((x-.168+j*.033,y+.211,z+.121),(.019,.011,.029),black,.004)
 for p in (.115,.197):
  cylinder((x+p,y+.19,z+.179),(x+p,y+.232,z+.179),.034,tin)
 line([(x+.21,y-.121,z+.26),(x+.26,y-.121,z+.38),(x+.39,y-.072,z+.69)],.010,bronze)
def stairs(x,y,going_up):
 marked(x,y)
 heading=(-1,0) if going_up else (0,-1)
 xh,yh=heading
 along=lambda a,b,h: (x+xh*a-yh*b,y+yh*a+xh*b,h)
 span=1.00
 depth=.168
 if going_up:
  for j in range(7):
   d=.06+j*depth;h=.12+j*.132
   cube(along(d,0,h*.5),(depth+.009,span,h),under,.011)
   cube(along(d-depth*.5+.023,0,h-.018),(.057,span*.98,.045),dust,.006)
   if j in (0,2,4,6):
    for k in (-1,1):
     cylinder(along(d,k*.49,h-.004),along(d,k*.49,h+.57),.017,alloy)
  cube(along(1.235,0,1.008),(.24,span, .13),dust,.017)
  for k in (-1,1):
   line([along(-.18,k*.49,.61),along(.08,k*.49,.70),along(1.10,k*.49,1.506),along(1.29,k*.49,1.56)],.032,matwood)
   line([along(.09,k*.49,.34),along(1.12,k*.49,1.16)],.016,alloy)
  cube(along(1.38,0,1.42),(.101,.96,.91),black,.014)
  for b in (-.46,.46):
   cube(along(1.26,b,1.411),(.235,.116,.94),under,.022)
   cube(along(1.13,b,1.471),(.035,.045,.838),pipeM,.008)
  cube(along(1.24,0,1.883),(.289,1.11,.148),under,.018)
  cube(along(1.29,-.39,1.63),(.092,.173,.11),exitMat,.014)
 else:
  cube(along(.42,0,.012),(1.40,.875,.025),black,.006)
  for j in range(6):
   d=-.242+j*.216;h=.066-j*.008
   cube(along(d,0,h*.5),(span*.88,.119,h),under,.007)
  for k in (-1,1):
   cube(along(.36,k*.49,.089),(.102,1.44,.176),under,.016)
   for d,h in [(-.37,.67),(.05,.59),(.43,.50),(.88,.39)]:
    cylinder(along(d,k*.48,.098),along(d,k*.48,h),.017,alloy)
   line([along(-.44,k*.48,.71),along(.00,k*.48,.62),along(.89,k*.48,.39)],.030,matwood)
   line([along(-.39,k*.48,.36),along(.89,k*.48,.224)],.018,alloy)
  cube(along(1.044,0,.13),(1.10,.09,.26),dust,.014)
  cube(along(1.00,.38,.284),(.176,.079,.095),exitMat,.015)
 idx(0)
stairs(1,6,False)
if N<11:stairs(7,1,True)

def puddle(x,y,w,d):
 pts=[]
 offset=rng.uniform(0,pi*2)
 for j in range(64):
  a=j/64*pi*2;v=1+.09*sin(3*a+offset)+.045*sin(8*a-offset)+.015*sin(17*a)
  pts.append((x+w*cos(a)*v,y+d*sin(a)*v,.011))
 mesh(pts,[tuple(range(64))],water)
def flame_lamp(x,y,z):
 cylinder((x,y,z),(x,y,z+.079),.077,alloy)
 for d in (-1,1):
  line([(x+d*.069,y,z+.065),(x+d*.081,y,z+.222),(x,y,z+.271)],.010,pipeM)
 cylinder((x,y,z+.073),(x,y,z+.215),.049,lit)
 cylinder((x,y,z+.218),(x,y,z+.232),.074,tin)
 light('Faint survivor lantern','POINT',(x,y+.04,z+.25),(x+1,y+1,z),(1,.61,.31),6.5,.18)

for x,y,k in THEMES[N-1]['props']:
 if k not in ('rug','pool','blue','bowl','frame','pipe','med','tools'): marked(x,y)
 if k in ('shelves','cabinet'):shelves(x,y,k=='cabinet',theme=='aid')
 elif k in ('partition','sidedoor','curtain','mailboxes'):partition(x,y,k)
 elif k in ('bench','desk'):bench(x,y,.76 if k=='desk' else .43,desk=k=='desk')
 elif k in ('sofa','bed'):bed(x,y,k=='sofa')
 elif k=='crate':
  crate(x,y,angle=rng.uniform(-.31,.24))
  if theme in ('pantry','lobby','work','crack'):crate(x-.088,y+.09,.426,.36,.33,.23,angle=-.17)
  if theme=='roof':flame_lamp(x+.07,y-.10,.43)
 elif k=='pool' and theme!='water':puddle(x,y,.38,.34)
 elif k=='rug':carpet_at(x,y,1.05,1.56 if theme=='nest' else 1.24)
 elif k=='rubble':rubble_at(x,y,.39,24)
 elif k=='slab':
  o=cube((x,y,.263),(.826,.757,.22),under,.043,.15)
  o.rotation_euler.x=.36;o.rotation_euler.y=.25
  rubble_at(x,y,.37,16)
  for j in range(4):line([(x-.34+j*.17,y-.28,.351),(x-.39+j*.187,y-.41,.19),(x-.33+j*.18,y-.48,.076)],.013,pipeM)
 elif k=='antenna':
  cube((x,y,.077),(.54,.42,.154),alloy,.022)
  line([(x-.045,y,.10),(x,y,1.2),(x+.27,y+.09,1.79)],.024,pipeM)
  for j in range(6):cylinder((x+.05+j*.033,y-.228,1.23+j*.096),(x+.14+j*.033,y+.23,1.23+j*.096),.012,alloy)
 elif k=='radio':rec(x,y)
 elif k=='pipe':
  line([(x-.18,y,.02),(x-.18,y,1.95),(x+.09,y,1.95)],.072,pipeM)
  for j in (.19,.46,1.58):cylinder((x-.18,y,j),(x-.18,y,j+.06),.099,alloy)
  puddle(x-.065,y+.005,.32,.38)
 elif k=='med':
  crate(x,y,w=.51,d=.32,h=.22,kind=olive)
  cube((x,y,.263),(.163,.035,.010),paper,.001);cube((x,y,.264),(.032,.16,.012),paper,.001)
 elif k=='tools':
  crate(x,y,w=.45,d=.31,h=.16,kind=alloy)
  line([(x-.111,y+.04,.188),(x+.076,y+.04,.188)],.021,bronze)
 elif k=='bowl':
  cylinder((x,y,.025),(x,y,.102),.105,tin)
  cylinder((x,y,.098),(x,y,.106),.090,black)
 elif k=='frame':
  cube((x,y,.035),(.255,.18,.064),lightwood,.009,.32)
  cube((x,y,.067),(.202,.129,.006),paper,.010,.32)
 idx(0)

# Story-specific set dressing lives along walls and on top of existing obstacles;
# the rest of the walkable plane only has ankle-low scraps and scuffs.
if theme=='lobby':
 for j in range(6):
  x=5.59+j*.33
  cube((x,.36,.044),(.29,.38,.034),grey,.008)
 for j in range(7):book(.2+rng.random()*.62,6.37+rng.random()*.91,.030)
if theme=='family':
 textwall('110', 'Y',-.264,4.78,1.47,.128,paper)
 for j in range(14):wallbox('Y',-.288,4.84,1.047+.052*j,.065 if j%3 else .144,.009,.010,red,.001)
 for j in range(3):book(3.21+j*.04,5.04,.061,rng.choice([paper,olive,red]),.13)
if theme=='water':
 for x,y,w,d in [(3.93,4.91,1.47,1.25),(5.15,2.1,.60,.36),(2.09,3.99,.26,.39),(6.37,5.46,.39,.61)]:
  puddle(x,y,w,d)
if theme=='pantry':
 for j in range(9):bottle(.14+j*.11,3.21+(j%2)*.13,.027,rng.choice([tin,olive,glass]))
if theme=='work':
 for j in range(6):
  cylinder((2.21+j*.11,.90,.820),(2.24+j*.10,1.075,.819),.014,rng.choice([alloy,tin,bronze]))
if theme=='nest':
 carpet_at(.65,4.5,.91,1.35)
 for j in range(4):cube((.48+j*.12,4.41,.044),(.21,.41,.068),matcloth,.029,j*.23)
if theme=='blue':
 # Torn blanket sheltered beside the door; only folds break the floor plane.
 for j in range(12):
  u=j*.058
  cube((3.57+u,2.62+sin(j*.51)*.068,.030+cos(j*.64)*.014),(.14,.46+sin(j*.50)*.094,.038),matcloth,.018,sin(j*.60)*.19)
 cylinder((3.75,2.67,.029),(3.75,2.67,.081),.093,tin)
 cylinder((3.75,2.67,.079),(3.75,2.67,.085),.075,black)
 flame_lamp(5.14,6.01,1.38)
 for q in range(7):
  x=4.23+q*.20;y=2.76+q*.17
  ico((x,y,.013),(.039,.032,.011),black)
  for d in (-.033,-.006,.026):ico((x+d,y-.044,.014),(.011,.013,.008),black)
if theme=='aid':
 wallbox('X',-.282,6.91,1.39,.38,.35,.035,grey)
 wallbox('X',-.254,6.91,1.39,.196,.054,.023,red)
 wallbox('X',-.254,6.91,1.39,.055,.194,.024,red)
if theme=='crack':
 for x,y in [(2.81,2.60),(4.60,2.61),(6.13,4.46),(6.18,5.24)]:
  rubble_at(x,y,.27,14)
if theme=='radio':
 flame_lamp(2.22,1.06,.82)
 line([(2.17,1.04,.77),(2.13,1.15,.49),(2.18,1.24,.037),(2.30,1.53,.022),(2.47,1.42,.022)],.012,alloy)
if theme=='roof':
 for j in range(4):
  line([(x,y,0.043) for x,y in [(.1,5.7+j*.19),(.6,5.82+j*.22),(1.13,5.63+j*.19),(1.5,5.82+j*.16)]],.013,alloy)

for j in range(98):
 x,y=rng.uniform(-.32,8.35),rng.uniform(-.32,8.35)
 if rng.random()<.54 and .3<x<7.7 and .3<y<7.7:continue
 if j%3==0:book(x,y,.020,rng.choice([grey,paper,lightwood]),rng.uniform(.061,.154))
 else:ico((x,y,.022),(.028+rng.random()*.042,.017+rng.random()*.071,.023+rng.random()*.030),rng.choice([dust,under,matwood,pipeM]))
# Cable slack and flaking edges follow the shell, so the center remains readable.
for ax,v in [('Y',2.45),('X',5.49)]:
 pts=[wall_at(ax,-.234+(a%2)*.003,v-d,z) for a,(d,z) in enumerate([(0,2.14),(.16,1.90),(.14,1.72),(.10,1.74),(.10,1.94),(.03,2.09)])]
 line(pts,.012,pipeM)
for x,y in [(.21,6.35),(7.81,.18),(.37,.23),(7.58,8.15)]:
 rubble_at(x,y,.23,13)
# Thin cracks and faded grout without a tactical checkerboard printed into the art.
for j in range(17):
 x,y=rng.uniform(.4,7.97),rng.uniform(.4,7.97)
 ll=rng.uniform(.09,.46) if theme!='crack' else rng.uniform(.22,.80)
 coords=[]
 for q in range(5):coords.append((x+q*ll/5,y+rng.uniform(-ll*.20,ll*.21),.0035))
 # single floor-conforming mesh
 for a,b in zip(coords,coords[1:]):
  h=rng.uniform(.003,.010)
  mesh([a,b,(b[0]+h,b[1]-h,b[2]),(a[0]+h,a[1]-h,a[2])],[(0,1,2,3)],black)

# Isolated small interactable props, rendered in the same registered projection.
# Collected supplies disappear without changing the environment plate.
if os.environ.get('HOUSE_PROPS_RUN')=='1':
 for o in list(s.objects):
  if o not in (anchor,camera):bpy.data.objects.remove(o,do_unlink=True)
 camera.location=north*28;camera.data.ortho_scale=660/(65*math.sqrt(2))
 s.render.resolution_x=660;s.render.resolution_y=296;s.render.resolution_percentage=100
 s.cycles.samples=48;s.render.film_transparent=True
 s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
 light('Cool workshop sky','AREA',(-3,4,8),(0,0,0),(.66,.79,1),480,7)
 light('Neutral broad practical','AREA',(3,-1,7),(0,0,0),(1,.89,.73),490,7)
 light('Tiny tungsten rim','AREA',(-2,-4,4),(0,0,0),(1,.59,.32),80,4)
 gold=mat('Kraft paper bag',(.69,.49,.25),.88,10,'X',.34,bump=.016)
 white=mat('Warm pouch patch',(.76,.71,.60),.90)
 label=mat('Bottle paper label',(.62,.67,.59),.90)
 bottleM=mat('Old sealed translucent plastic',(.22,.40,.36),.24,6,metal=.12)
 lid=mat('Greenish bottle cap',(.22,.35,.32),.58)
 def shelfcase(x,y,z=.02,empty=False,medical=False):
  w=.48;d=.35;h=.138 if medical else .18
  m=olive if medical else matwood
  cube((x,y,z+h*.5),(w,d,h),m,.029)
  if empty:
   cube((x,y,z+h+.007),(w*.84,d*.82,.016),black,.007)
   o=cube((x,y-d*.38,z+h+.12),(w,d,.056),m,.013)
   o.rotation_euler.x=.94
  else:
   cube((x,y,z+h+.014),(w*.99,d*.97,.042),m,.015)
   if medical:
    cube((x,y,z+h+.040),(.166,.031,.012),white,.002)
    cube((x,y,z+h+.041),(.031,.158,.014),white,.002)
  for off in (-.162,.166):cube((x+off,y+d*.49,z+h*.67),(.055,.032,.062),tin,.009)
 def packet(x,y):
  o=cube((x-.017,y,.124),(.34,.198,.240),gold,.052,-.15)
  o.rotation_euler.y=.10
  cube((x-.04,y,.249),(.269,.143,.029),gold,.01,-.15)
  cube((x-.04,y+.096,.124),(.174,.012,.124),white,.006,-.08)
  cube((x-.058,y+.108,.129),(.118,.014,.017),red,.003)
  cube((x-.041,y+.109,.099),(.107,.013,.012),olive,.003)
 def folder(x,y,board=False):
  cube((x,y,.036),(.445,.306,.054),matwood,.009,.16)
  cube((x-.009,y,.070),(.353,.246,.024),white,.006,.16)
  for j in range(5):cube((x,y-.068+j*.027,.086),(.240 if j%3 else .155,.007,.003),grey,.001,.16)
  if board:cube((x-.157,y+.086,.093),(.086,.042,.024),alloy,.007,.16)
 def picture(x,y):
  cube((x,y,.076),(.290,.207,.061),matwood,.012,.21)
  cube((x,y,.109),(.222,.147,.009),paper,.006,.21)
  cube((x+.018,y+.013,.115),(.090,.088,.006),olive,.004,.21)
  cube((x-.075,y-.013,.112),(.037,.045,.009),dust,.007,.21)
 def bowl(x,y):
  cylinder((x,y,.02),(x,y,.085),.121,tin,22)
  cylinder((x,y,.085),(x,y,.09),.099,black,24)
 keys=['desk','frame','bottle','food','tools','bowl','med','radio','food-empty','med-empty']
 for i,key in enumerate(keys):
  j,k=i%5,i//5
  a=(66+132*j-330)/65;b=(115+148*k-148)/31
  x,y=(a+b)*.5,(b-a)*.5
  if key=='desk':folder(x,y,True)
  elif key=='frame':picture(x,y)
  elif key=='bottle':
   bottle(x,y,.019,bottleM)
   cylinder((x,y,.201),(x,y,.225),.022,lid)
  elif key=='food':packet(x,y)
  elif key=='tools':folder(x,y)
  elif key=='bowl':bowl(x,y)
  elif key=='med':shelfcase(x,y,medical=True)
  elif key=='radio':rec(x,y)
  elif key=='food-empty':shelfcase(x,y,empty=True)
  elif key=='med-empty':shelfcase(x,y,empty=True,medical=True)
 s.render.filepath=str(OUT/'props.png');bpy.ops.render.render(write_still=True)
 raise SystemExit(0)

s.view_layers[0].use_pass_object_index=True
s.use_nodes=True
nt=s.node_tree
nodes=nt.nodes; links=nt.links
nd=nodes.get('Render Layers')
if nd is None:nd=nodes.new('CompositorNodeRLayers')
output=nodes.new('CompositorNodeOutputFile')
output.base_path=str(OUT);output.file_slots[0].path=f'{N:02d}-id-'
output.format.file_format='PNG';output.format.color_depth='8';output.format.color_mode='RGB'
output.format.color_management='OVERRIDE'
output.format.view_settings.view_transform='Raw'
output.format.view_settings.look='None'; output.format.view_settings.exposure=0
output.file_slots[0].save_as_render=True
scale=nodes.new('CompositorNodeMath');scale.operation='DIVIDE';scale.inputs[1].default_value=255.0
links.new(nd.outputs['IndexOB'],scale.inputs[0]);links.new(scale.outputs[0],output.inputs[0])
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB'
s.render.filepath=str(OUT/f'{N:02d}.png')
(OUT/f'{N:02d}.json').write_text(json.dumps(manifest))
bpy.ops.render.render(write_still=True)
