"""Produce the eight deck fronts from the board miniatures and two new pieces."""
from pathlib import Path
from math import pi
import bpy
import table as kit

def consulting():
    # An outdoor advertising panel, in relief.
    for x in (-.34,.34):
        kit.box((x,.03,.50),(.078,.095,.56),kit.dark,.012)
    kit.box((0,0,.91),(1.23,.165,.68),kit.black,.041)
    kit.box((0,-.096,.91),(1.10,.044,.55),kit.orange,.012)
    for x in (-.24,.24):
        kit.box((x,-.127,.89),(.104,.044,.36),kit.white,.016)
    kit.box((0,-.13,.89),(.49,.042,.095),kit.white,.01)
    kit.box((0,-.14,.59),(1.26,.19,.065),kit.wood,.021)
    kit.group(-16)
def books():
    for i,c in enumerate([kit.blue,kit.rust,kit.green]):
        z=.4+i*.255
        for d in (-1,1):
            kit.box((0,0,z+.1*d),(1.12,.78,.05),c,.017)
        kit.box((0,0,z),(1.045,.732,.17),kit.white,.023)
        kit.box((-.52,0,z),(.08,.78,.225),c,.033)
        kit.group(8-10*i)
kit.out=Path(__file__).resolve().parents[1]/'public'/'deck'
kit.out.mkdir(exist_ok=True)
for fn in (kit.home, kit.job, consulting, kit.film, books, kit.tools, kit.idea, kit.mail):
    fn()
    kit.cam.location=(0,-8.5,4.9)
    kit.aim(kit.cam,(0,0,.737))
    kit.cam.data.ortho_scale=1.77
    kit.scene.render.resolution_x=kit.scene.render.resolution_y=432
    kit.scene.render.filepath=str(kit.out/(fn.__name__+'.webp'))
    bpy.ops.render.render(write_still=True)
    for obj in list(kit.scene.objects):
        if obj.type=='MESH': bpy.data.objects.remove(obj,do_unlink=True)
