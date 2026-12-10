"""Original models for the Kedr and Bugay. Requires Blender 4.3.
Usage: blender -b -t 7 --python design/render-vehicles81.py -- kedr sprite /tmp/kedr.png
Replace sprite with portrait for the optional in-game inspection image.
"""
import bpy
import math
import random
import sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

kind, mode, out = sys.argv[sys.argv.index('--')+1:]
assert kind in {'kedr','bugay'} and mode in {'sprite','portrait'}
heavy = kind == 'bugay'
rng = random.Random(1471 if heavy else 612)
s = bpy.context.scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
s.render.engine = 'CYCLES'
s.cycles.samples = 70
s.cycles.max_bounces = 5
s.cycles.use_denoising = False
s.cycles.adaptive_threshold = .046
s.view_settings.view_transform = 'AgX'
s.view_settings.look = 'AgX - Medium High Contrast'
s.view_settings.exposure = .20
s.world = bpy.data.worlds.new('Overcast')
s.world.use_nodes = True
ambient = s.world.node_tree.nodes.get('Background')
ambient.inputs[0].default_value = (.61,.72,.84,1)
ambient.inputs[1].default_value = .29

def mix(x, y, t):
    return tuple(a+(b-a)*t for a,b in zip(x,y))

def mat(name, color, rough=.7, metal=0, weather=None, bump=.015):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*color,1)
    m.use_nodes=True
    nd=m.node_tree.nodes
    link=m.node_tree.links.new
    bs=nd.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=(*color,1)
    bs.inputs['Roughness'].default_value=rough
    bs.inputs['Metallic'].default_value=metal
    geo=nd.new('ShaderNodeNewGeometry').outputs['Position']
    def noise(scale, detail):
        n=nd.new('ShaderNodeTexNoise')
        n.inputs['Scale'].default_value=scale
        n.inputs['Detail'].default_value=detail
        n.inputs['Roughness'].default_value=.73
        link(geo,n.inputs['Vector'])
        return n.outputs['Fac']
    r=nd.new('ShaderNodeValToRGB')
    e=r.color_ramp.elements
    for p,c in [(.21,mix(color,(0,0,0),.55)),(.46,color),(.65,mix(color,(.58,.53,.44),.15)),(.81,weather or mix(color,(.51,.45,.36),.23))]:
        if p==.21: el=e[0]
        elif p==.81: el=e[-1]
        else: el=e.new(p)
        el.position=p
        el.color=(*c,1)
    link(noise(13 if weather else 21, 5),r.inputs[0])
    link(r.outputs[0],bs.inputs['Base Color'])
    if weather:
        el=e.new(.72)
        el.color=(*mix(color,weather,.82),1)
    if bump:
        b=nd.new('ShaderNodeBump')
        b.inputs['Strength'].default_value=.48
        b.inputs['Distance'].default_value=bump
        link(noise(162,3),b.inputs['Height'])
        link(b.outputs[0],bs.inputs['Normal'])
    return m

body=mat('Flaking original enamel',(.31,.213,.129) if heavy else (.086,.118,.053),.57,.32,
    (.19,.055,.022) if heavy else (.41,.358,.225))
edge=mat('Fenders and reinforcement',(.255,.18,.112) if heavy else (.113,.137,.073),.62,.24,(.32,.095,.037))
seam=mat('Oxidized seams',(.076,.056,.042),.8,.26,(.26,.085,.035))
patch=mat('Hand-riveted galvanized patch',(.34,.32,.253),.44,.52,(.21,.06,.025))
frame=mat('Window frames and bare edges',(.17,.158,.131),.5,.42,(.23,.093,.042))
fabric=mat('Saturated heavy canvas',(.106,.092,.049) if heavy else (.116,.101,.060),.96,0,
    (.037,.067,.028) if heavy else (.274,.234,.157), .026)
binding=mat('Frayed canvas ties',(.23,.184,.108),.96,0)
glass=mat('Windshield streaks and reflections',(.057,.082,.084),.24,.25,(.143,.161,.152),.007)
rubber=mat('Rubber',(.031,.032,.029),.91,0,(.149,.113,.071))
tread=mat('Worn tread blocks',(.038,.039,.034),.92,0,(.16,.119,.071))
dirt=mat('Mud on tyres and steel',(.131,.099,.063),.89,0)
steel=mat('Bare steel',(.22,.193,.153),.50,.54,(.214,.062,.025))
dark=mat('Chassis',(.052,.047,.039),.69,.44,(.267,.087,.037))
cavity=mat('Deep grille openings',(.026,.028,.027),.94,0,bump=0)
lens=mat('Cloudy headlamps',(.64,.579,.41),.24,.33,(.70,.615,.39),.006)
amber=mat('Amber glass',(.55,.197,.038),.3,.14,(.56,.27,.078))
tail=mat('Oxidized red reflectors',(.26,.061,.029),.4,.15)

def chipped_paint(material, seed, a, b, low, high, scale):
    nd=material.node_tree.nodes; lk=material.node_tree.links.new
    bs=nd.get('Principled BSDF');base=bs.inputs['Base Color'].links[0].from_socket
    pos=nd.new('ShaderNodeNewGeometry').outputs['Position']
    shift=nd.new('ShaderNodeVectorMath');shift.operation='ADD'
    lk(pos,shift.inputs[0]);shift.inputs[1].default_value=seed
    noise=nd.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=scale
    noise.inputs['Detail'].default_value=4.8;noise.inputs['Roughness'].default_value=.79
    lk(shift.outputs[0],noise.inputs['Vector'])
    mask=nd.new('ShaderNodeValToRGB')
    mask.color_ramp.elements[0].position=a;mask.color_ramp.elements[1].position=b
    lk(noise.outputs['Fac'],mask.inputs[0])
    shades=nd.new('ShaderNodeValToRGB')
    shades.color_ramp.elements[0].position=b-.02;shades.color_ramp.elements[0].color=(*high,1)
    shades.color_ramp.elements[1].position=.80;shades.color_ramp.elements[1].color=(*low,1)
    lk(noise.outputs['Fac'],shades.inputs[0])
    layer=nd.new('ShaderNodeMixRGB')
    lk(mask.outputs[0],layer.inputs[0]);lk(base,layer.inputs[1]);lk(shades.outputs[0],layer.inputs[2])
    lk(layer.outputs[0],bs.inputs['Base Color'])

if heavy:
    chipped_paint(body,(17,4,-3),.562,.619,(.091,.025,.010),(.39,.166,.062),7.3)
    chipped_paint(fabric,(.17,.29,.26),.525,.676,(.017,.041,.018),(.051,.078,.024),5.4)
else:
    chipped_paint(body,(1,6,9),.600,.636,(.135,.059,.022),(.43,.374,.27),9.2)

def mesh(name, verts, faces, material, bevel=0, smooth=False):
    data=bpy.data.meshes.new(name)
    data.from_pydata(verts,[],faces)
    data.update()
    o=bpy.data.objects.new(name,data)
    s.collection.objects.link(o)
    data.materials.append(material)
    if smooth:
        for f in data.polygons: f.use_smooth=True
    if bevel:
        b=o.modifiers.new('Softened steel edges','BEVEL')
        b.width=bevel
        b.segments=2
        n=o.modifiers.new('Panel normals','WEIGHTED_NORMAL')
        n.keep_sharp=True
    return o

def box(p,d,m,bevel=.006):
    x,y,z=p
    a,b,c=(v/2 for v in d)
    return mesh(m.name,[(x+i*a,y+j*b,z+k*c) for i,j,k in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]],
                [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,bevel)

def plate(name,ps,m,depth=.009,bevel=.003):
    o=mesh(name,ps,[tuple(range(len(ps)))],m)
    sol=o.modifiers.new('Panel thickness','SOLIDIFY')
    sol.thickness=depth
    if bevel:
        b=o.modifiers.new('Pressed edge','BEVEL')
        b.segments=2
        b.width=bevel
    return o

def rod(a,b,r,m,steps=10):
    a,b=Vector(a),Vector(b)
    v=(b-a).normalized()
    u=v.cross(Vector((.77,.31,.52))).normalized()
    if not u.length: u=v.cross(Vector((1,0,0))).normalized()
    w=v.cross(u)
    rings=[[tuple(p+r*(math.cos(k*math.tau/steps)*u+math.sin(k*math.tau/steps)*w))
            for k in range(steps)] for p in (a,b)]
    faces=[tuple(reversed(range(steps))),tuple(range(steps,2*steps))]
    faces += [(j,(j+1)%steps,(j+1)%steps+steps,j+steps) for j in range(steps)]
    return mesh(m.name,rings[0]+rings[1],faces,m,smooth=True)

def cord(ps,r,m):
    cu=bpy.data.curves.new(m.name,'CURVE')
    cu.dimensions='3D';cu.resolution_u=1;cu.bevel_depth=r;cu.bevel_resolution=1
    sp=cu.splines.new('POLY');sp.points.add(len(ps)-1)
    for p,v in zip(sp.points,ps):p.co=(*v,1)
    ob=bpy.data.objects.new(m.name,cu);s.collection.objects.link(ob)
    cu.materials.append(m)
    return ob

def ring(center,axis,aa,bb,r,m,n=24):
    x,y,z=center
    ps=[]
    for i in range(n+1):
        a=i*math.tau/n
        ps.append((x+(aa*math.cos(a) if axis=='y' else 0),y+(aa*math.cos(a) if axis=='x' else 0),z+bb*math.sin(a)))
    return cord(ps,r,m)

def loop_hull(name,rings,m,bevel=.021):
    vs=[v for p in rings for v in p];nc=len(rings[0])
    f=[tuple(reversed(range(nc))),tuple(range(len(vs)-nc,len(vs)))]
    for i in range(len(rings)-1):
        f.extend((i*nc+j,i*nc+(j+1)%nc,(i+1)*nc+(j+1)%nc,(i+1)*nc+j) for j in range(nc))
    return mesh(name,vs,f,m,bevel)

tyres=(-.762,.744)
radius=.257 if heavy else .243
width=.548 if heavy else .460
tailx=-1.195 if heavy else -1.151
frontx=1.170
belt=.713 if heavy else .689
wheel_y=width-.027

# Wheels: rounded sidewalls, 24 staggered blocks per shoulder, inset steel rims.
def wheel(x,side):
    rr=radius
    wy=wheel_y*side
    cy=rr-.006
    profile=[(-.113,.54),(-.143,.72),(-.152,.87),(-.135,.956),(-.093,.995),(.092,.995),(.133,.961),(.150,.889),(.153,.73),(.131,.59),(.122,.53)]
    n=48; vs=[]; f=[]
    for t,r in profile:
        for j in range(n):
            a=j*math.tau/n
            vs.append((x+math.cos(a)*r*rr,wy+t*side,cy+math.sin(a)*r*rr))
    for k in range(len(profile)-1):
        f.extend((k*n+j,k*n+(j+1)%n,(k+1)*n+(j+1)%n,(k+1)*n+j) for j in range(n))
    if side==1:f=[tuple(reversed(p)) for p in f]
    mesh('Lathed rubber carcass',vs,f,rubber,smooth=True)
    for j in range(28):
        for lane in (-1,0,1):
            t=(j+(.34 if lane==0 else .13*lane))*math.tau/28
            zb=rr-.006
            ps=[]
            for o,dp in [(-1,-.027),(1,-.027),(1,.027),(-1,.027)]:
                d=t+.058*o+.024*dp/.027*(1 if ((j+lane)%2) else -1)
                y=wy+lane*.084+dp
                ps.append((x+rr*math.cos(d),y,max(.003,zb+rr*math.sin(d))))
            plate('Staggered tyre lugs',ps,tread if (j+lane*2)%7 else dirt,.008,.0015)
    v=lambda t:wy+side*t
    rod((x,v(-.142),cy),(x,v(.136),cy),rr*.59,dark,28)
    rod((x,v(.132),cy),(x,v(.153),cy),rr*.50,steel,28)
    ring((x,v(.151),cy),'y',rr*.534,rr*.534,.007,frame)
    rod((x,v(.153),cy),(x,v(.167),cy),rr*.22,steel,20)
    for i in range(6):
        a=i*math.tau/6;xr=x+math.cos(a)*rr*.362;zr=cy+math.sin(a)*rr*.362
        rod((xr,v(.152),zr),(xr,v(.157),zr),.017,cavity,8)
        xr=x+math.cos(a)*rr*.195;zr=cy+math.sin(a)*rr*.195
        rod((xr,v(.166),zr),(xr,v(.175),zr),.007,patch,6)

for sy in (-1,1):
    for wx in tyres: wheel(wx,sy)
for wx in tyres:
    rod((wx,-wheel_y-.038,radius),(wx,wheel_y+.038,radius),.045,dark,16)

def cross(x,w,lo,hi):
    return [(x,-w*.82,lo),(x,w*.82,lo),(x,w,lo+.060),(x,w,hi-.050),
            (x,w*.91,hi),(x,-w*.91,hi),(x,-w,hi-.050),(x,-w,lo+.060)]
loop_hull('Pressed steel central tub',[
    cross(tailx+.013,width*.72,.31,belt-.012),
    cross(tailx+.077,width*.72,.265,belt+.002),
    cross(.34,width*.74,.265,belt+.017),
    cross(1.055,width*.76,.296,belt-.034),
    cross(frontx-.027,width*.78,.322,belt-.097)],body)
box((0,0,.267),(1.60,width*1.27,.144),dark,.037)

def crown(x):
    return belt-.06*max(0,(x-.34)/.83)

for sy in [-1,1]:
    def flank(x,z,offset=0):
        k=width-(max(0,abs(x)-.97)*.16)
        return (x,sy*(k-(.031 if z<.367 else 0)+offset),z)
    xs=sorted(set([tailx,frontx,-1.03,-.57,.46,.96]+[
        cx+(radius+.058)*math.cos(i*math.pi/28) for cx in tyres for i in range(29)]))
    def lower(x,pad=.045):
        for wx in tyres:
            dx=x-wx; arc=radius+pad
            if abs(dx)<arc: return max(.303,radius+math.sqrt(arc*arc-dx*dx))
        return .303
    v=[]
    for x in xs:
        lo=lower(x,.041 if heavy else .053)
        v.extend((flank(x,lo),flank(x,crown(x)),flank(x,crown(x),-.085)))
    f=[]
    for i in range(len(xs)-1):
        a=3*i; f.extend(((a,a+3,a+4,a+1),(a+1,a+4,a+5,a+2)))
    o=mesh('Side panels with open wheel arches',v,f if sy==-1 else [tuple(reversed(k)) for k in f],body)
    sol=o.modifiers.new('Pressed sectional shell','SOLIDIFY');sol.thickness=.035
    for wx in tyres:
        ro=radius+(.053 if heavy else .062)
        vs=[]
        for i in range(29):
            a=-.04+i*(math.pi+.08)/28
            for r,h in [(ro,.012),(ro+.034,.019),(ro+.058,-.017)]:
                vs.append(flank(wx+r*math.cos(a),max(.309,radius+r*math.sin(a)),h))
        mesh('Rolled arch lip',vs,[(3*i+j,3*(i+1)+j,3*(i+1)+j+1,3*i+j+1) for i in range(28) for j in range(2)],edge,.002)
    for dx in ((-.36,.15) if heavy else (-.56,-.11,.34)):
        z=crown(dx)
        rod(flank(dx,.374,.013),flank(dx,z,.012),.006,seam,7)
    if not heavy: rod(flank(-1.07,.545,.014),flank(1.013,.522,.013),.009,edge,7)
    for xi in ([-.336,.143] if heavy else [-.428,.015]):
        y=sy*(width+.016)
        box((xi,y,.626),(.083,.022,.030),seam,.004)
        box((xi+.004,y+sy*.011,.631),(.056,.013,.013),frame,.003)
        for xx in (xi-.135, xi+.137):
            if heavy:
                for zz in (.405,.571):
                    box((xx,sy*(width+.018),zz),(.029,.019,.067),frame,.003)
    # Dark step with raised metal grip strips sits underneath each door.
    box((-.050,sy*(width+.028),.330),(.807,.157,.045),dark,.013)
    box((-.067,sy*(width+.041),.356),(.747,.117,.011),steel,.004)
    for i in range(14): box((-.397+i*.048,sy*(width+.043),.363),(.008,.111,.008),frame,.002)
    # Badge-sized fender repair on one side, with hand-set rivets.
    if sy==1 and not heavy:
        contour=[flank(x,z,.012) for x,z in [( .811,.643),(1.033,.649),(1.064,.533),(.981,.511),(.875,.548),(.790,.519)]]
        plate('Hand-cut silver fender repair',contour,patch,.008)
        for xx,zz in ((.832,.617),(.941,.625),(1.012,.622),(1.044,.554),(.868,.555)):
            p=flank(xx,zz,.022);rod(p,(p[0],p[1]+.007,p[2]),.009,dark,8)
    if heavy:
        for xi in (-.39,.02):
            for sz in (-1,1):
                rod(flank(xi-.143,.46-.14*sz,.018),flank(xi+.119,.46+.14*sz,.018),.012,edge)
        for i in range(16):
            p=flank(-1.09+i*.139,belt-.037,.012)
            rod(p,(p[0],p[1]+sy*.011,p[2]),.007,steel,8)

# Precisely placed, flush front clip, recessed hood and separate grille.
hood_back=.309 if heavy else .249
hood_rear=belt+(.041 if heavy else .054)
hood_front=belt-.047
loop_hull('Hood and tapered nose',[
    cross(hood_back,width*.946,belt-.054,hood_rear),
    cross(.417,width*.955,belt-.053,hood_rear),
    cross(.987,width*.937,belt-.110,hood_front+.022),
    cross(frontx,width*.923,belt-.130,hood_front)],body,.020)
for sign in (-1,1):
    rod((hood_back,sign*width*.85,hood_rear-.005),(1.125,sign*width*.85,hood_front+.007),.004,seam)
box((frontx,.0,.588 if heavy else .558),(.048,width*1.76,.188),body,.022)
front_z=.578 if heavy else .558
if heavy:
    for j in range(-3,4):
        box((frontx+.026,j*.075,front_z),(.018,.040,.144),cavity,.009)
        rod((frontx+.034,j*.075,front_z-.058),(frontx+.034,j*.075,front_z+.059),.003,frame,6)
    for j in range(8):
        xx=.49+j*.047
        z=hood_rear+(hood_front-hood_rear)*(xx-.4)/.77+.002
        box((xx,0,z),(.028,.400-.020*(j%3==0),.012),seam,.005)
    for sy in (-1,1):
        cord([(.65,sy*.323,.731),(.672,sy*.323,.767),(.712,sy*.323,.767),(.73,sy*.323,.722)],.009,steel)
else:
    box((frontx+.028,0,front_z),(.015,.469,.120),cavity,.003)
    for j in range(5):box((frontx+.040,0,front_z-.047+j*.023),(.014,.466,.008),steel,.002)
    box((frontx+.049,0,front_z+.009),(.010,.102,.049),edge,.002)
    for yy in (-.029,.027):
        rod((frontx+.054,yy,front_z+.009),(frontx+.058,yy,front_z+.009),.007,cavity,10)
for sy in (-1,1):
    c=sy*(.348 if heavy else .325)
    if heavy:
        rod((frontx+.022,c,front_z),(frontx+.043,c,front_z),.081,frame,26)
        rod((frontx+.043,c,front_z),(frontx+.052,c,front_z),.067,lens,26)
    else:
        box((frontx+.031,c,front_z),(.024,.146,.133),steel,.011)
        box((frontx+.050,c,front_z+.002),(.012,.112,.095),lens,.009)
        for j in range(4):box((frontx+.057,c-.041+j*.027,front_z),(.003,.003,.075),frame,.001)
    box((frontx+.037,sy*(width-.022),front_z+.023),(.042,.069,.061),cavity,.004)
    box((frontx+.066,sy*(width-.022),front_z+.024),(.011,.050,.041),amber,.004)
    box((tailx-.013,sy*(width-.045),.579),(.043,.061,.139),seam,.009)
    box((tailx-.044,sy*(width-.045),.590),(.014,.044,.095),tail,.007)
for sx in (frontx+.065,tailx-.027):
    box((sx,0,.349),(.110,width*2.15,.122 if heavy else .101),dark,.017)
    for yy in (-.347,.347):
        p=sx+(.068 if sx>0 else -.066)
        rod((p,yy,.381),(p+.005,yy,.381),.013,steel,9)
        if sx>0:ring((p,yy,.313),'x',.024,.034,.006,steel)
    box((sx+(.060 if sx>0 else -.061),0,.350),(.010,.185,.054),cavity,.005)

# Cabin glass is separately inset at each side, front and back; not a single blue block.
rear_lo=-.535 if heavy else -1.105
rear_top=-.517 if heavy else -1.035
front_lo=hood_back-.018
front_top=.212 if heavy else .042
cz0=belt+.022; cz1=1.106 if heavy else 1.139
cw0=width*.893; cw1=width*(.862 if heavy else .753)
box(((rear_lo+front_lo)/2,0,cz0-.011),(front_lo-rear_lo,cw0*2,.031),edge,.005)
loop_hull('Rolled cabin roof',
    [[(rear_top-.026,-cw1-.008,cz1-.029),(front_top+.022,-cw1-.008,cz1-.029),(front_top+.022,cw1+.008,cz1-.029),(rear_top-.026,cw1+.008,cz1-.029)],
     [(rear_top+.017,-cw1+.012,cz1+.015),(front_top-.015,-cw1+.012,cz1+.015),(front_top-.015,cw1-.012,cz1+.015),(rear_top+.017,cw1-.012,cz1+.015)]],body,.013)
def window(name,corners,sy=1,screen=False):
    base=[Vector(p) for p in corners]
    avg=sum(base,Vector())/4
    off=Vector(((sy*.005 if screen else 0),(0 if screen else sy*.004),0))
    oriented=lambda q:list(reversed(q)) if sy==1 and not screen else q
    plate(name,oriented(corners),frame,.022,.006)
    inner=[p.lerp(avg,.083)+off for p in base]
    plate('Dusty window inset',oriented([tuple(p) for p in inner]),glass,.006,.003)
    cord([tuple(p+off) for p in inner+[inner[0]]],.0058,dark)
    if screen:
        for n in range(31):
            a=rng.uniform(.035,.973); start=rng.uniform(.11,.38); end=rng.uniform(.53,.96)
            def on(u,v):return tuple(inner[0].lerp(inner[1],u).lerp(inner[3].lerp(inner[2],u),v)+off*.25)
            if n%4==0: cord([on(a,start),on(a+.005,end)],.00075,frame)
        for ratio in (.29,.70):
            def at(u,v):return inner[0].lerp(inner[1],u).lerp(inner[3].lerp(inner[2],u),v)+off*1.5
            w0,w1=at(ratio,.123),at(min(.92,ratio+.13),.365 if heavy else .302)
            rod(w0,w1,.005,dark,7)
            rod(w1.lerp(w0,-.8),w1.lerp(w0,.51),.0063,dark,7)

for sign in (-1,1):
    seam_values=[0,.47,1] if heavy else [0,.337,.675,1]
    for i,(l,r) in enumerate(zip(seam_values,seam_values[1:])):
        p=lambda a,d,w,z:(a[0]+d*(a[1]-a[0]),sign*w,z)
        bot=(rear_lo,front_lo)
        top=(rear_top,front_top)
        window('Individual framed side window',[p(bot,l,cw0,cz0),p(bot,r,cw0,cz0),p(top,r,cw1,cz1),p(top,l,cw1,cz1)],sign)
    sx=.33 if heavy else .259
    my=sign*(width+(.094 if heavy else .082))
    rod((sx-.095,sign*width,.808),(sx-.079,my,.864),.012,dark)
    box((sx-.081,my,.879 if heavy else .836),(.091,.077,.124 if heavy else .078),frame,.012)
    box((sx-.133,my,.879 if heavy else .836),(.006,.061,.104 if heavy else .064),glass,.006)
window('Raked windscreen',[(front_lo,-cw0,cz0),(front_lo,cw0,cz0),(front_top,cw1,cz1),(front_top,-cw1,cz1)],1,True)
if heavy:rod((front_lo+.012,0,cz0),(front_top+.016,0,cz1-.008),.013,body,8)
window('Separate rear window',[(rear_lo,cw0,cz0),(rear_lo,-cw0,cz0),(rear_top,-cw1,cz1),(rear_top,cw1,cz1)],-1,True)

# Creased canvas, tied against rails. Rounded edges and larger folds read in-game.
lo,hi=(-1.142,-.437) if heavy else (-.995,.019)
half=width*(.965 if heavy else .81)
base=belt+.013 if heavy else cz1+.039
height=.446 if heavy else .151
nx,ny=54,44
def tarp(u,v):
    # Wraps the visible side sheets with a rounded shoulder, not a second box.
    x=lo+(hi-lo)*u
    g=abs(v); side=max(0,(g-.7)/.3)
    z=base+height*(1-.84*side**2)
    z+=.018*math.sin(u*math.pi)*math.cos(v*1.3)+(.013 if heavy else .010)*math.sin(u*30+v*3)*(.24+.78*g)
    z+=.008*math.cos(u*67+v*10)*g**4
    z-=height*.44*(max(0,(.07-min(u,1-u))/.07)**2)*(.73+.27*g)
    y=v*half*(1-.085*max(0,(.07-min(u,1-u))/.07))
    return x,y,z
vs=[tarp(i/nx,2*j/ny-1) for i in range(nx+1) for j in range(ny+1)]
fs=[(i*(ny+1)+j,(i+1)*(ny+1)+j,(i+1)*(ny+1)+j+1,i*(ny+1)+j+1) for i in range(nx) for j in range(ny)]
mesh('Canvas sculpted with sag and folded edges',vs,fs,fabric,smooth=True)
for sx in (0,1):
    ps=[tarp(sx,2*j/ny-1) for j in range(ny+1)]
    plate('Stitched canvas end',[(lo if sx==0 else hi,-half*.92,base+.008),(lo if sx==0 else hi,half*.92,base+.008)]+list(reversed(ps)),fabric,.013,0)
    cord(ps,.006,binding)
for sy in (-1,1):
    y=sy*half
    rail_z=base+.012
    rod((lo,y,rail_z),(hi,y,rail_z),.015,steel)
    cord([tarp(i/nx,sy) for i in range(nx+1)],.007,binding)
    for i in range(1,9):
        u=i/9;t=Vector(tarp(u,sy));x=t.x
        ring((x,y+sy*.014,rail_z),'y',.020,.016,.0045,steel,12)
        cord([tuple(t),t+Vector((.008,sy*.014,-.011)),(x+.035,y+sy*.014,rail_z-.008),(x+.002,y+sy*.014,rail_z+.006),(x+.026,y+sy*.010,rail_z+.031)],.0046,binding)
    if not heavy:
        for x in (-.89,-.59,-.23,-.047):
            rod((x,sy*half,base+.014),(x,sy*half*.91,cz1+.005),.013,dark)

def area(loc,look,power,tint,size,shape='DISK'):
    data=bpy.data.lights.new('Soft shop light','AREA');data.energy=power;data.color=tint;data.shape=shape;data.size=size
    o=bpy.data.objects.new(data.name,data);s.collection.objects.link(o)
    o.location=loc;o.rotation_euler=(Vector(look)-o.location).to_track_quat('-Z','Y').to_euler()
    return data

s.render.image_settings.file_format='PNG'
cam_data=bpy.data.cameras.new('Vehicle lens')
cam=bpy.data.objects.new('Vehicle lens',cam_data);s.collection.objects.link(cam);s.camera=cam
if mode=='sprite':
    s.render.film_transparent=True
    s.render.image_settings.color_mode='RGBA'
    # 232×192 logical pixels at 2×: centre anchor (116,146), identical map projection.
    s.render.resolution_x=464;s.render.resolution_y=384
    t=math.asin(24/50);n=Vector((math.cos(t)/math.sqrt(2),math.cos(t)/math.sqrt(2),math.sin(t)))
    up=Vector((-math.sin(t)/math.sqrt(2),-math.sin(t)/math.sqrt(2),math.cos(t)))
    scale=50*math.sqrt(2)
    cam.location=n*9+up*(50/scale)
    cam.rotation_euler=(-n).to_track_quat('-Z','Y').to_euler()
    cam_data.type='ORTHO';cam_data.ortho_scale=232/scale
    bpy.context.view_layer.update()
    for x,y,z in [(0,0,0),(.3,.4,0),(1,0,0),(0,1,0)]:
        q=world_to_camera_view(s,cam,Vector((x,y,z)))
        assert abs((1-q.x)*232-(116+(x-y)*50))<.003 and abs((1-q.y)*192-(146+(x+y)*24))<.003,(x,y,q)
    area((-.56,-1.36,3.8),(0,0,.4),174,(.84,.93,1) if heavy else (1,.84,.62),3.7)
    area((2.3,1.66,1.55),(0,0,.63),91,(.79,.90,1),2.1)
    area((-.42,1.72,2.52),(0,0,.73),72,(1,.70,.47) if heavy else (.79,.93,1),2.1)
else:
    s.render.image_settings.color_mode='RGB'
    s.render.resolution_x=900;s.render.resolution_y=514
    # Match the in-game geometry, viewed from nearer a person's eye level.
    pos=Vector((3.45,3.01,2.09))
    target=Vector((-.006,.085,.57))
    cam.location=pos
    cam.rotation_euler=(target-pos).to_track_quat('-Z','Y').to_euler()
    cam_data.type='PERSP';cam_data.lens=46
    floor=mat('Damp concrete work surface',(.145,.141,.129),.37,.11,(.188,.165,.135),.028)
    wall=mat('Dark limewash',(.077,.086,.084) if heavy else (.11,.103,.086),.89,0,(.23,.20,.153),.035)
    box((0,0,-.080),(55,55,.16),floor,0)
    box((-3.75,0,1.25),(.16,12,2.50),wall,.012)
    box((0,-3.11,1.25),(12,.16,2.50),wall,.012)
    for i in range(4):
        box((-3.63,-3+i*1.82,1.25),(.21,.17,2.50),frame,.013)
    for i in range(3):
        cord([(-3.65,-2.62+i*2.45,.49),(-3.65,-2.62+i*2.45,1.97),(-3.65,-1.22+i*2.45,1.97),(-3.65,-1.22+i*2.45,.49)],.037,frame)
    area((-.91,-1.68,3.40),(0,0,.5),335,(.62,.78,1) if heavy else (1,.74,.47),2.2,'RECTANGLE').size_y=1.32
    area((2.45,1.85,2.17),(0,0,.5),160,(.81,.91,1),1.82)
    area((-1.7,1.75,2.67),(0,0,.74),108,(.94,.76,.53) if heavy else (.63,.78,1),1.5)
s.render.filepath=out
bpy.ops.render.render(write_still=True)
