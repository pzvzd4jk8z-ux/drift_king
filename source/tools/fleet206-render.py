"""Offline studio render of actual in-game geometry exported by fleet178-export.cjs.
Materials retain game maps, colours and normals, with studio lighting instead of the game environment.
"""
import bpy, sys, os, numpy as np, gzip,json,base64,math
from mathutils import Vector
from pathlib import Path
src=Path(os.environ.get('FLEET178_GEO','/tmp/fleet178-geo'))
dest=Path(os.environ.get('FLEET178_RENDERS','/tmp/fleet178-renders'));dest.mkdir(exist_ok=True,parents=True)
ids=sys.argv[sys.argv.index('--')+1:]
def buf(s,dtype):return np.frombuffer(base64.b64decode(s),dtype=dtype)
def make_mat(q):
 m=bpy.data.materials.new(q['name'][:60] or 'Game material');m.use_nodes=True
 n=m.node_tree.nodes; l=m.node_tree.links; p=n.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*q['color'],1)
 p.inputs['Roughness'].default_value=max(.16,min(.88,q['rough']))
 p.inputs['Metallic'].default_value=max(0,min(.88,q['metal']))
 p.inputs['Coat Weight'].default_value=min(.6,q['coat'])
 if q['map']:
  try:
   tex=n.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(q['map']['file'],check_existing=True)
   l.new(tex.outputs['Color'],p.inputs['Base Color'])
  except Exception as e: print(e)
 elif q['vertex']:
  col=n.new('ShaderNodeVertexColor');col.layer_name='GameColor';l.new(col.outputs['Color'],p.inputs['Base Color'])
 if q['normal']:
  try:
   nm=n.new('ShaderNodeTexImage');nm.image=bpy.data.images.load(q['normal']['file'],check_existing=True);nm.image.colorspace_settings.name='Non-Color'
   conv=n.new('ShaderNodeNormalMap');conv.inputs['Strength'].default_value=.5;l.new(nm.outputs['Color'],conv.inputs['Color']);l.new(conv.outputs['Normal'],p.inputs['Normal'])
  except:pass
 if 'апертуры' in q['name'] or (q['trans'] and 'mirror' not in q['name'].lower() and ('glass' in q['name'].lower() or q['name'].endswith(('-front','-rear','-side')) or (q['opacity']>.97 and not q['map']))):
  p.inputs['Base Color'].default_value=(.024,.033,.049,1);p.inputs['Alpha'].default_value=.69;p.inputs['Roughness'].default_value=.18;p.inputs['Coat Weight'].default_value=.10;p.inputs['Specular IOR Level'].default_value=.13
 elif q['trans'] and q['opacity']<.96:
  # Glass surfaces show actual interior behind them, not an opaque white pane.
  p.inputs['Alpha'].default_value=max(.13,q['opacity']);p.inputs['Roughness'].default_value=.23
 return m
def studio(s):
 s.render.engine='CYCLES';s.cycles.samples=16;s.cycles.use_denoising=False;s.render.resolution_x=590;s.render.resolution_y=420;s.render.resolution_percentage=100
 s.render.threads_mode='FIXED';s.render.threads=int(os.environ.get('FLEET178_THREADS','3'))
 s.world=bpy.data.worlds.new('Studio');s.world.use_nodes=True;s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.24,.27,.34,1);s.world.node_tree.nodes.get('Background').inputs[1].default_value=.48
 s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=-.38
 floor=bpy.data.materials.new('Studio floor');floor.use_nodes=True;p=floor.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(.13,.15,.18,1);p.inputs['Roughness'].default_value=.76
 bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.015));bpy.context.object.data.materials.append(floor)
 for pos,power,size,sy in [((-3,-4,4.7),900,2.4,6),((4,.6,3),780,2,5.4),((-4,1.9,3.8),550,2.5,4.2),((0,5,3.7),750,3.1,4.6),((0,-.4,6),450,4.5,5)]:
  bpy.ops.object.light_add(type='AREA',location=pos);o=bpy.context.object;o.data.energy=power;o.data.shape='RECTANGLE';o.data.size=size;o.data.size_y=sy;o.rotation_euler=(Vector((0,0,.65))-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add();cam=bpy.context.object;s.camera=cam;cam.data.clip_start=.03;cam.data.clip_end=200;cam.data.type='ORTHO'
 cam.location=(4,-6,2.4);cam.rotation_euler=(Vector((0,0,.67))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.ortho_scale=5.35
 return cam
for cid in ids:
 bpy.ops.wm.read_factory_settings(use_empty=True)
 s=bpy.context.scene
 with gzip.open(src/(cid+'.json.gz'),'rt') as f: d=json.load(f)
 mats=[make_mat(q) for q in d['mats']]
 for q in d['batches']:
  pp=buf(q['p'],np.float32).reshape(-1,3)
  ii=buf(q['i'],np.uint32).reshape(-1,3)
  if not len(pp) or not len(ii):continue
  # Skip invisible degenerate triangles; retain actual surface triangles.
  mesh=bpy.data.meshes.new(q['name'][:50]);mesh.from_pydata(pp.tolist(),[],ii.tolist());mesh.update()
  obj=bpy.data.objects.new(q['name'][:50],mesh);s.collection.objects.link(obj)
  material=mats[q['mat']]
  if cid=='p930' and q['name'].startswith('frontLamp__6'):
   # The runtime shader lights the recessed projector reflector; represent that
   # physical reflector in the neutral offline studio, not a black disk.
   lamp=bpy.data.materials.get('P930 studio projector reflector')
   if lamp is None:
    lamp=bpy.data.materials.new('P930 studio projector reflector');lamp.use_nodes=True;lp=lamp.node_tree.nodes.get('Principled BSDF');lp.inputs['Base Color'].default_value=(.24,.31,.40,1);lp.inputs['Metallic'].default_value=.68;lp.inputs['Roughness'].default_value=.22
   material=lamp
  mesh.materials.append(material)
  try:
   for p in mesh.polygons:p.use_smooth=True
   nn=buf(q['n'],np.float32).reshape(-1,3);mesh.normals_split_custom_set_from_vertices(nn.tolist())
  except:pass
  uv=mesh.uv_layers.new(name='GameUV');u=buf(q['uv'],np.float32).reshape(-1,2)
  try: uv.data.foreach_set('uv',u[ii.reshape(-1)].reshape(-1))
  except:pass
  if d['mats'][q['mat']]['vertex']:
   co=mesh.color_attributes.new(name='GameColor',type='FLOAT_COLOR',domain='POINT');co.data.foreach_set('color',buf(q['c'],np.float32))
 cam=studio(s);cam.data.ortho_scale=5.35*d['L']/4.54
 for view,loc in [('front',(4,-6,2.4)),('rear',(-4,6,2.4))]:
  cam.location=loc;cam.rotation_euler=(Vector((0,0,.67))-cam.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=str(dest/(cid+'-'+view+'.png'));bpy.ops.render.render(write_still=True)
  print('STUDIO READY',cid,view,flush=True)
