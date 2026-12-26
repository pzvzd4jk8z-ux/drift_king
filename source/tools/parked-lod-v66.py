"""Generate efficient parked-vehicle meshes from the same real independent fleet assets."""
import bpy, struct, pathlib, sys, math
from mathutils import Vector
from mathutils.kdtree import KDTree
import bmesh
from array import array
root=pathlib.Path(__file__).resolve().parents[1]/'dist'
for name,source in [('prius','traffic49'),('jimnyja','traffic49'),('corolla','traffic48'),('civic','traffic48')]:
    raw=(root/source/(name+'-far.bin')).read_bytes()
    n,k=struct.unpack_from('<II',raw)
    pos=list(struct.iter_unpack('<3f',raw[8:8+n*12]))
    normals=list(struct.iter_unpack('<3f',raw[8+n*12:8+n*24]))
    uv=list(struct.iter_unpack('<2f',raw[8+n*24:8+n*32]))
    faces=list(struct.iter_unpack('<3I',raw[8+n*32:]))
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(pos,[],faces);mesh.update()
    lay=mesh.uv_layers.new(name='UV')
    for loop in mesh.loops:lay.data[loop.index].uv=uv[loop.vertex_index]
    obj=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.objects.active=obj;obj.select_set(True)
    # Weld only identical position vertices, keeping authored loop UV seams.
    bm=bmesh.new();bm.from_mesh(mesh)
    if name in ('prius','jimnyja'):bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=0.00001)
    bm.to_mesh(mesh);bm.free()
    ratio=min(1.,(2500 if name in ('prius','jimnyja') else 3300)/max(1,len(mesh.polygons)))
    mod=obj.modifiers.new('Parked vehicle reduction','DECIMATE');mod.ratio=ratio;mod.use_collapse_triangulate=True
    bpy.ops.object.modifier_apply(modifier=mod.name)
    mesh=obj.data;mesh.calc_loop_triangles()
    kd=KDTree(len(pos))
    for i,p in enumerate(pos):kd.insert(p,i)
    kd.balance()
    uvdata=mesh.uv_layers.active.data
    outp=[];outn=[];outu=[];idx=[];cache={}
    for tri in mesh.loop_triangles:
        for i in tri.loops:
            loop=mesh.loops[i];v=mesh.vertices[loop.vertex_index];p=tuple(v.co);u=tuple(uvdata[i].uv)
            # Original texture and normals near surviving geometry. Resolve seams by normal/UV closeness.
            candidates=kd.find_n(p,8)
            best=min(candidates,key=lambda x:x[2]**2+.002*sum((uv[x[1]][j]-u[j])**2 for j in range(2)))
            normal=Vector(normals[best[1]])
            if normal.length<.05:normal=v.normal
            normal.normalize()
            no=tuple(normal)
            key=tuple(round(q,6) for q in (*p,*no,*u))
            if key not in cache:
                cache[key]=len(outp)//3;outp+=p;outn+=no;outu+=u
            idx.append(cache[key])
    b=struct.pack('<II',len(outp)//3,len(idx))+array('f',outp).tobytes()+array('f',outn).tobytes()+array('f',outu).tobytes()+array('I',idx).tobytes()
    (root/'parking66'/(name+'.bin')).write_bytes(b)
    print(name,len(faces),'->',len(idx)//3,flush=True)
    bpy.data.objects.remove(obj,do_unlink=True)
