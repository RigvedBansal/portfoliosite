"""Blender 5.2. Render the tray and six playable miniatures as independent transparent layers."""
from pathlib import Path
from math import sin, cos, pi, radians, sqrt
import bpy
import sys
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parents[1] / 'public' / 'table'
out.mkdir(exist_ok=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 12
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.quality = 94
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
scene.world = bpy.data.worlds.new('Skylight')
scene.world.use_nodes = True
world = scene.world.node_tree.nodes.get('Background')
world.inputs[0].default_value = (1, .88, .72, 1)
world.inputs[1].default_value = .62

def aim(obj, at=(0,0,0)):
    obj.rotation_euler = (Vector(at) - obj.location).to_track_quat('-Z','Y').to_euler()
def key(p, watts, size, color):
    bpy.ops.object.light_add(type='AREA', location=p)
    light = bpy.context.object
    light.data.energy = watts
    light.data.shape='DISK'
    light.data.size=size
    light.data.color=color
    aim(light)
key((-3.3, -3.5, 7), 580, 3.2, (1,.9,.78))
key((1,4,3.2), 300, 3, (1,.8,.5))
bpy.ops.object.camera_add()
cam=scene.camera=bpy.context.object
cam.data.type='ORTHO'
def render(name,w,h,z):
    cam.location=(0,-6.5,7.6+z)
    aim(cam,(0,0,z))
    cam.data.ortho_scale=max(w,h)
    scene.render.resolution_x=round(w*240)
    scene.render.resolution_y=round(h*240)
    scene.render.filepath=str(out/(name+'.webp'))
    bpy.ops.render.render(write_still=True)
    for obj in list(scene.objects):
        if obj.type=='MESH': bpy.data.objects.remove(obj,do_unlink=True)

def paint(name,hex,metal=0):
    c=tuple((int(hex[i:i+2],16)/255.)**2.2 for i in (0,2,4))
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*c,1)
    p.inputs['Roughness'].default_value=.42
    p.inputs['Metallic'].default_value=metal
    return m

wood=paint('Carved walnut','482219')
dark=paint('Dark leather','301c17')
black=paint('Inkwell','202431')
rust=paint('Spice','b94a1d')
orange=paint('Sun','f87125')
sand=paint('Sandstone','f8cf88')
ivory=paint('Parchment','ffe4ad')
white=paint('Chalk','fff3d6')
red=paint('Wax','d02713')
gold=paint('Brass','f9ae3e',.54)
blue=paint('Glaze','2d8792',.17)
green=paint('Oasis','3c6745')
olive=paint('Olive','859944')
yellow=paint('Light','ffab18')
def finish(mat, bevel=0, rot=(0,0,0)):
    obj=bpy.context.object
    obj.data.materials.append(mat)
    obj.rotation_euler=tuple(radians(v) for v in rot)
    if bevel:
        mod=obj.modifiers.new('Roundover','BEVEL')
        mod.width=bevel
        mod.segments=4
        mod.limit_method='ANGLE'
        mod.harden_normals=True
        obj.modifiers.new('Faces','WEIGHTED_NORMAL')
    return obj
def box(p,size,mat,b=.02,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p)
    obj=bpy.context.object
    obj.dimensions=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(mat,b,rot)
def cyl(p,r,h,mat,b=.01,sides=48,rot=(0,0,0),top=None):
    bpy.ops.mesh.primitive_cone_add(vertices=sides,radius1=r,radius2=r if top==None else top,depth=h,location=p)
    return finish(mat,b,rot)
def sphere(p,dims,mat,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=20,radius=1,location=p)
    o=finish(mat,0,rot)
    o.scale=dims
    for f in o.data.polygons:f.use_smooth=True
    return o
def face(verts,mat):
    mesh=bpy.data.meshes.new('Cut')
    mesh.from_pydata(verts,[],[list(range(len(verts)))])
    mesh.update()
    o=bpy.data.objects.new('Cut',mesh)
    scene.collection.objects.link(o)
    mesh.materials.append(mat)
def group(angle,dx=0,dy=0):
    a=radians(angle)
    for o in scene.objects:
        if o.type!='MESH' or o.get('fixed'): continue
        x,y,z=o.location
        o.location=(x*cos(a)-y*sin(a)+dx,x*sin(a)+y*cos(a)+dy,z)
        from mathutils import Matrix
        o.rotation_euler=(Matrix.Rotation(a,3,'Z') @ o.rotation_euler.to_matrix()).to_euler()
        o['fixed']=True
def tray():
    # Scalloped perimeter of the six outer tiles
    pts=[]
    for i in range(6):
        a=i*pi/3
        for offset in [-30,30,90]:
            theta=a+radians(offset)
            pts.append((1.81*cos(a)+1.045*cos(theta),1.81*sin(a)+1.045*sin(theta)))
    def level(z,h,scale,m,bevel):
        v=[(x*scale,y*scale,z+u*h) for u in (0,1) for x,y in pts]
        n=len(pts)
        faces=[list(reversed(range(n))),list(range(n,2*n))]
        for i in range(n):
            j=(i+1)%n
            faces.append([i,j,j+n,i+n])
        mesh=bpy.data.meshes.new('Honeycomb')
        mesh.from_pydata(v,[],faces)
        mesh.update()
        o=bpy.data.objects.new('Tray',mesh)
        scene.collection.objects.link(o)
        bpy.context.view_layer.objects.active=o
        finish(m,bevel)
    level(-.29,.31,1.038,wood,.069)
    level(-.22,.045,1.039,gold,.014)
    level(-.04,.066,1.015,dark,.023)
    cyl((0,0,.05),.99,.08,wood,.045,6)
    cyl((0,0,.093),.92,.024,gold,.01,6)
    cyl((0,0,.109),.89,.025,dark,.01,6)
    for i in range(6):
        a=i*pi/3+pi/6
        cyl((.76*cos(a),.76*sin(a),.125),.037,.014,gold,.004,8)
    render('tray',6,4.9,.12)

def tile(i):
    cyl((0,0,.109),1,.166,rust,.035,6)
    cyl((0,0,.189),.998,.145,ivory,.042,6)
    cyl((0,0,.26),.912,.007,sand,.002,6)
    cyl((0,0,.264),.898,.008,ivory,.002,6)
    group(0)
    # Small brass pips on each tile
    for j in range(i+1):
        cyl(((j-i/2)*.072,-.74,.27),.023,.014,rust,.004,16)
    group(0)
def cactus(x,y,h):
    for s in [-1,1]:
        cyl((x+.08*s,y,.27+h*.62),.033,h*.29,green,.025)
        box((x+.04*s,y,.27+h*.48),(.115,.064,.065),green,.027)
    cyl((x,y,.27+h*.5),.06,h,green,.047)
def home():
    for x,y,w,h in ((-.32,.36,.27,.25),(.34,.25,.23,.28),(-.03,.09,.37,.39)):
        cyl((x,y,.266+h/2),w,h,sand,.021)
        sphere((x,y,.25+h),(w*.96,w*.96,w*.82),rust)
        cyl((x,y,.25+h),w*1.03,.041,orange)
        for t in [0,1]:
            if t==1 and w<.32:continue
            a=t*1.06-.14
            box((x+w*sin(a),y-w*cos(a),.27+h*.31),(.13,.04,h*.6),dark,.011,(0,0,a*180/pi))
            sphere((x+w*sin(a),y-w*cos(a),.27+h*.6),(.066,.022,.07),dark,(0,0,a*180/pi))
    cyl((-.07,.1,1.04),.018,.41,dark)
    face([(-.05,.1,1.24),(.26,.1,1.15),(-.05,.1,1.06)],red)
    cactus(.51,-.03,.44)
    cactus(-.58,.06,.33)
def job():
    box((0,0,.61),(1,.32,.68),rust,.085)
    box((0,-.04,.734),(1.01,.31,.38),orange,.062)
    for x in [-.31,.31]:
        box((x,-.19,.60),(.085,.041,.60),wood,.014)
        box((x,-.217,.54),(.105,.034,.093),gold,.012)
    box((0,-.216,.54),(.17,.05,.124),gold,.017)
    box((0,-.242,.54),(.063,.01,.042),dark,.004)
    for x in [-.15,.15]: box((x,0,.985),(.065,.09,.185),dark,.023)
    box((0,0,1.078),(.36,.09,.079),dark,.034)
    group(13,0,.12)
def film():
    box((0,0,.60),(.98,.21,.66),black,.046)
    box((0,-.113,.84),(.98,.043,.16),dark,.014)
    box((0,-.06,1.015),(1,.14,.14),black,.014,(0,-13,0))
    for x in [-.35,-.12,.11,.34]:
        box((x,-.14,.84),(.101,.016,.157),white,.005,(0,26,0))
        box((x,-.14,1.015+x*.23),(.102,.018,.137),orange,.004,(0,-37,0))
    for z in [.425,.504,.583]:
        box((-.11,-.109,z),(.57 if z>.45 else .39,.022,.025),ivory,.008)
    cyl((.38,-.17,.473),.235,.136,gold,.02,48,(90,0,0))
    for j in range(5):
        a=j*2*pi/5
        cyl((.38+.14*cos(a),-.24,.473+.14*sin(a)),.064,.014,dark,.004,24,(90,0,0))
    group(-10,0,.15)
def idea():
    for i in range(3):
        cyl((0,.1,.305+i*.067),.21,.058,black if i!=1 else gold,.023)
    cyl((0,.1,.58),.168,.28,orange,.02,48,top=.33)
    sphere((0,.1,.853),(.354,.354,.36),yellow)
    sphere((-.12,-.21,.933),(.069,.019,.107),white,(0,25,0))
    for a in [-62,-28,0,28,62]:
        u=radians(a)
        box((.54*sin(u),.1,.84+.54*cos(u)),(.051,.067,.156),rust,.025,(0,a,0))
def tools():
    for x,y,h,c,r in [(-.21,.15,1.02,blue,.308),(.27,.08,.73,orange,.247)]:
        z=h*.55
        cyl((x,y,.27+z/2),r,z,c,.048,56,top=.094)
        cyl((x,y,.27+(h+z)/2),.094,h-z,c,.01)
        cyl((x,y,.27+h-.036),.133,.076,c,.026)
        cyl((x,y,.27+h+.034),.084,.083,wood,.013)
        for i in range(3):
            box((x,y-r+.02+.05*i,.35+.092*i),(.151-i*.03,.025,.025),white,.008)
def mail():
    box((0,.0,.584),(1.04,.189,.63),orange,.048)
    face([(-.49,-.10,.884),(.49,-.10,.884),(0,-.12,.466)],white)
    face([(-.50,-.101,.315),(.50,-.101,.315),(0,-.108,.574)],sand)
    cyl((0,-.142,.593),.136,.082,red,.015,24,(90,0,0))
    box((0,-.192,.594),(.091,.018,.091),gold,.011,(0,45,0))
    group(10,0,.109)

if __name__=='__main__':
    if len(sys.argv)==1: tray()
    for i,make in enumerate([home,job,film,idea,tools,mail]):
        if len(sys.argv)>1 and str(i) not in sys.argv: continue
        tile(i)
        make()
        render(str(i),2.04,2.62,.50)
