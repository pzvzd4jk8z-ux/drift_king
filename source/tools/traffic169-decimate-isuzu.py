"""Run in Blender headless after --prepare. Retain all original part boundaries;
modest independent QEM decimation on the painted shell only. Glass has no
decimation, so the opening remains intact."""
import bpy,bmesh,numpy as np,math
src=np.load('/tmp/v169/isuzu-source-paint.npz');out={}
for l in ('near','far'):
 for i in [1,2,8,67,95,108,109]:
  P,N,F=[src[f'{k}{i}'] for k in ('p','n','f')]
  mesh=bpy.data.meshes.new(f'paint-{i}');mesh.from_pydata(P.tolist(),[],F.tolist());mesh.update()
  obj=bpy.data.objects.new(f'paint-{i}',mesh);bpy.context.collection.objects.link(obj)
  bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.00015);bm.to_mesh(mesh);bm.free()
  bpy.context.view_layer.objects.active=obj;obj.select_set(True)
  # QEM keeps the true source body and panel edges, no reshaping. Smaller
  # source panels stay detailed, major painted pieces reduce significantly.
  if len(mesh.polygons)>400:
   mod=obj.modifiers.new('Traffic painted surface LOD','DECIMATE');mod.decimate_type='COLLAPSE';mod.ratio=(.43 if l=='near' else .17) if i in (1,2,67) else (.72 if l=='near' else .46);mod.use_collapse_triangulate=True
   bpy.ops.object.modifier_apply(modifier=mod.name)
  mesh=obj.data
  for poly in mesh.polygons:poly.use_smooth=True
  try:mesh.set_sharp_from_angle(angle=math.radians(42))
  except Exception:pass
  mesh.update();mesh.calc_loop_triangles()
  pos=[];norm=[];faces=[];rem={}
  for tri in mesh.loop_triangles:
   row=[]
   for loop in tri.loops:
    v=mesh.loops[loop].vertex_index;n=np.array(mesh.corner_normals[loop].vector)
    key=(v,*np.round(n,4));idx=rem.get(key)
    if idx is None:idx=len(pos);rem[key]=idx;pos.append(mesh.vertices[v].co[:]);norm.append(n)
    row.append(idx)
   faces.append(row)
  out[f'{l}_p{i}']=np.array(pos,np.float32);out[f'{l}_n{i}']=np.array(norm,np.float32);out[f'{l}_f{i}']=np.array(faces,np.uint32)
  print(l,i,len(F),'→',len(faces))
  bpy.data.objects.remove(obj,do_unlink=True)
np.savez('/tmp/v169/isuzu-decimated-paint.npz',**out)
