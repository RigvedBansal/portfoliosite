"""Build an articulated solar instrument. Run in Blender 5.2 or with bpy 5.2."""
from pathlib import Path
from math import cos, sin, pi
import struct
import bpy

root = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
materials = []
for name, rgb in [('Obsidian', (.045,.024,.017)), ('Burnished bronze', (.55,.26,.083)), ('Sunlight', (1,.49,.095)), ('Sandstone', (.23,.1,.04))]:
    m = bpy.data.materials.new(name=name)
    m.diffuse_color = (*rgb, 1)
    m.metallic = .68
    m.roughness = .26
    materials.append(m)

assemblies = []
for name in ['Zenith','Nadir','Meridian','Horizon','Equator','Heart']:
    col = bpy.data.collections.new(name)
    scene.collection.children.link(col)
    assemblies.append(col)

def mesh(name, part, material, v, f, bevel=0):
    data = bpy.data.meshes.new(name)
    data.from_pydata(v, [], f)
    data.update()
    data.materials.append(materials[material])
    obj = bpy.data.objects.new(name, data)
    assemblies[part].objects.link(obj)
    obj['finish'] = material
    if bevel:
        mod = obj.modifiers.new(name='Edge catchlights',type='BEVEL')
        mod.width=bevel
        mod.segments=1
        mod.limit_method='ANGLE'
    return obj

def frustum(part, a, b, r1, r2, material, bevel=.008, sides=4):
    if part == 1:
        a,b,r1,r2 = -b,-a,r2,r1
    v=[]
    for z,r in [(a,r1),(b,r2)]:
        for i in range(sides):
            u = 2*pi*i/sides
            v.append((cos(u)*r,sin(u)*r,z))
    f=[list(reversed(range(sides))),list(range(sides,2*sides))]
    for i in range(sides):
        j=(i+1)%sides
        f.append((i,j,j+sides,i+sides))
    mesh('Cut stone',part,material,v,f,bevel)

def orbit(part, radius, width, depth, material, a=0, b=2*pi, steps=100):
    v,f=[],[]
    for i in range(steps+1):
        u = a+(b-a)*i/steps
        for r,h in [(radius-width,-depth),(radius,-depth),(radius,depth),(radius-width,depth)]:
            v.append((cos(u)*r, sin(u)*r, h))
        if i:
            for k in range(4):
                m = 4*i + k
                n = 4*i + (k+1)%4
                f.append((m-4,n-4,n,m))
    f.extend([(0,1,2,3),(-1+len(v),-2+len(v),-3+len(v),-4+len(v))])
    mesh('Orbit',part,material,v,f)

# Two opposed basalt caps with inlaid gold divisions and a luminous seam.
for part in [0,1]:
    def radius(z):
        return .74*(1.64-z)
    cuts=[.073,.112,.145,.171,.207,.23,.253,.33,.35,.405,.43,.455,1.24,1.26,1.36,1.39,1.505,1.635]
    for i,material in enumerate([1,0,3,0,1,0,0,3,0,1,3,0,1,0,1,0,1]):
        a,b=cuts[i],cuts[i+1]-.004
        inset = .015 if i in [2,4,7,9] else 0
        frustum(part,a,b,radius(a)-inset,radius(b)-inset,material,.0045)
    frustum(part,.054,.078,1.08,1.11,2,.001)
    frustum(part,.033,.052,.99,1.04,1,.002)
    for i in range(4):
        u = i*pi/2
        # Fine tapering meridians on the four facets.
        for offset,width,material,top in [(.5,.012,1,1.165),(.466,.004,1,1.02),(.534,.004,1,1.02),(.5,.005,2,.775),(.09,.004,1,1.2),(.91,.004,1,1.2)]:
            v=[]
            for z,t in [(.48,offset-width),(.48,offset+width),(top,offset+width),(top,offset-width)]:
                r=radius(z)+(.003 if material==1 else .005)
                v.append((r*((1-t)*cos(u)-t*sin(u)),r*((1-t)*sin(u)+t*cos(u)),(-1 if part else 1)*z))
            mesh('Inlay',part,material,v,[(0,1,2,3)])

for part, r in [(2,1.36),(3,1.585),(4,1.18)]:
    orbit(part,r,.019,.011,1)
    orbit(part,r+.018,.004,.004,2)
    for i in range(4):
        u = pi/2*i
        orbit(part,r+.042,.068,.023,3,u-.064,u+.064,6)
        orbit(part,r+.046,.077,.024,2,u-.009,u+.009,2)
    if part==3:
        for i in range(60):
            if i%15:
                a=pi*i/30
                orbit(part,r-.021,.064 if i%5==0 else .024,.007,1,a-.004,a+.004,1)

bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=.245)
core=bpy.context.object
core.name='Ember'
scene.collection.objects.unlink(core)
assemblies[5].objects.link(core)
core.data.materials.append(materials[2])
core['finish']=2
# Export unindexed triangle streams. XYZ are milliscene units, W is a material ID.
# The second coordinate is height on the web. All six collections pivot at the origin.
depsgraph=bpy.context.evaluated_depsgraph_get()
with (root / 'public/relic.bin').open('wb') as out:
    for collection in assemblies:
        raw=bytearray()
        for o in collection.objects:
            data=o.evaluated_get(depsgraph).data
            data.calc_loop_triangles()
            for face in data.loop_triangles:
                for index in face.vertices:
                    p=data.vertices[index].co
                    raw.extend(struct.pack('<hhhh',round(p.x*10000),round(p.z*10000),round(-p.y*10000),o['finish']))
        out.write(struct.pack('<I',len(raw)//8))
        out.write(raw)

bpy.ops.wm.save_as_mainfile(filepath=str(root/'art/solar-relic.blend'),compress=True)
