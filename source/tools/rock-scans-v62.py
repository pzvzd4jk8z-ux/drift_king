"""Pack decimated real CC0 Poly Haven scans, retaining actual source triangle relief and UVs.
Run Blender --background --python tools/rock-scans-v62.py -- /tmp/downloaded-source /tmp/rock62.json
The source dir should contain mountainside and rock_moss_set_01 subdirectories, their glTF, BIN and 1K textures.
The project uses only selected, cropped geometry from the mountainside and six small boulders.
"""
import bpy,json,sys,pathlib,math,numpy as np
from PIL import Image
src=pathlib.Path(sys.argv[sys.argv.index('--')+1]);out=pathlib.Path(sys.argv[sys.argv.index('--')+2])
dest=pathlib.Path(__file__).resolve().parents[1]/'dist'/'realism62';dest.mkdir(exist_ok=True)
def load(id):
 d=src/id;j=json.loads((d/(id+'_1k.gltf')).read_text());b=(d/(id+'.bin')).read_bytes()
 def acc(i):
  a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];dt={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
  return np.ndarray((a['count'],n),dtype=dt,buffer=b,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',np.dtype(dt).itemsize*n),np.dtype(dt).itemsize)).copy()
 data=[]
 for m in j['meshes']:
  p=m['primitives'][0];data.append((acc(p['attributes']['POSITION']),acc(p['attributes']['TEXCOORD_0']),acc(p['indices']).reshape(-1,3)))
 return data
def simplify(name,v,uv,faces,target):
 ids=np.unique(faces);indices=np.zeros(len(v),np.int32);indices[ids]=np.arange(len(ids));v=v[ids];uv=uv[ids];f=indices[faces]
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(v.tolist(),[],f.tolist());mesh.update();layer=mesh.uv_layers.new(name='SourceUV')
 for p in mesh.polygons:
  for li in p.loop_indices:layer.data[li].uv=uv[mesh.loops[li].vertex_index]
 ob=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob;ob.select_set(True)
 mod=ob.modifiers.new('Actual scan decimation','DECIMATE');mod.decimate_type='COLLAPSE';mod.ratio=min(1,target/max(1,len(f)));mod.use_collapse_triangulate=True
 bpy.ops.object.modifier_apply(modifier=mod.name);mesh=ob.data;mesh.calc_loop_triangles()
 verts=[];uvs=[];inds=[];keys={}
 for tri in mesh.loop_triangles:
  for vi,li in zip(tri.vertices,tri.loops):
   tex=tuple(mesh.uv_layers.active.data[li].uv);key=(vi,round(tex[0],6),round(tex[1],6))
   if key not in keys:
    keys[key]=len(verts);verts.append(tuple(mesh.vertices[vi].co));uvs.append(tex)
   inds.append(keys[key])
 bpy.data.objects.remove(ob,do_unlink=True)
 return np.asarray(verts),np.asarray(uvs),np.asarray(inds,dtype=np.int32)
def encode_uv(uv):return np.round(np.clip(uv,0,1)*65535).astype(int).ravel().tolist()
sourceV,sourceUV,sourceF=load('mountainside')[0]
windows=[(-4.83,4.87,.33,5.48,520),(-4.67,4.86,4.47,9.85,525),(-4.60,1.96,2.0,8.05,400),(-1.96,4.67,2.13,8.21,400),(-4.40,4.45,2.12,7.17,525),(-2.8,-.9,.45,5.72,128),(.2,2.1,3.8,9.1,128),(-.83,1.00,1.5,6.6,128)]
panels=[]
for j,(x0,x1,y0,y1,target) in enumerate(windows):
 mask=(sourceV[:,0]>=x0)&(sourceV[:,0]<=x1)&(sourceV[:,1]>=y0)&(sourceV[:,1]<=y1)
 fs=sourceF[np.all(mask[sourceF],axis=1)]
 v,uv,inds=simplify('cliff patch '+str(j),sourceV,sourceUV,fs,target)
 # Remove only the gross tilt of the photographed wall; irregular actual surface is retained.
 # The local frame is x across the face, y up, z pointing out of the rock (+Z).
 A=np.column_stack([v[:,0],v[:,1],np.ones(len(v))]);coef=np.linalg.lstsq(A,v[:,2],rcond=None)[0];resid=v[:,2]-A@coef
 xmin,ymin=v[:,:2].min(axis=0);width,height=np.ptp(v[:,:2],axis=0)
 # Actual geometric depth from the foremost surface, in millimeters, not image displacement.
 depth=(np.max(resid)-resid)
 p=np.column_stack([(v[:,0]-xmin)/width*4096,(v[:,1]-ymin)/height*4096,depth*1000])
 panel={'w':round(float(width),4),'h':round(float(height),4),'relief':round(float(np.ptp(resid)),4),'p':np.round(p).astype(int).ravel().tolist(),'uv':encode_uv(uv),'i':inds.tolist()}
 panels.append(panel)
 print('SCAN',j,'original triangles',len(fs),'mobile triangles',len(inds)//3,'width',panel['w'],'height',panel['h'],'actual relief',panel['relief'],flush=True)
boulders=[]
for k,(v,uv,f) in enumerate(load('rock_moss_set_01')):
 v,uv,inds=simplify('moss boulder '+str(k),v,uv,f,86)
 lo,hi=v.min(axis=0),v.max(axis=0);center=(lo+hi)/2
 p=(v-center)/(hi-lo)*2*4096
 boulders.append({'p':np.round(p).astype(int).ravel().tolist(),'uv':encode_uv(uv),'i':inds.tolist()})
 print('BOULDER',k,len(inds)//3,flush=True)
out.write_text(json.dumps({'panels':panels[:5],'seams':panels[5:],'boulders':boulders},separators=(',',':')))
# This is actual texture UV from the scan, not planar painting or stretching on a wall.
# Neutralize the warmer image toward the reference gray/brown exposed andesite. Preserve green lichens.
def tone(id,size,kind):
 d=src/id/'textures';a=np.asarray(Image.open(d/(id+'_diff_1k.jpg')).convert('RGB').resize((size,size),Image.Resampling.LANCZOS)).astype(float)
 r,g,b=np.moveaxis(a,-1,0);lum=.23*r+.64*g+.13*b
 green=np.clip((g-r+5)/22,0,1)*np.clip((g-b-3)/25,0,1)
 if kind=='cliff':
  gray=np.stack([lum*.99,lum*.995,lum*.965],axis=-1);mix=(.72*(1-green))[...,None];a=a*(1-mix)+gray*mix
  ao=np.asarray(Image.open(d/(id+'_arm_1k.jpg')).convert('RGB').resize((size,size),Image.Resampling.LANCZOS)).astype(float)[...,0]/255
  a*=((.84+.16*ao)*.96)[...,None]
  a*=np.stack([1-.09*green,1+.17*green,1-.10*green],axis=-1)
 else:
  gray=np.stack([lum*.99,lum,lum*.96],axis=-1);mix=(.38*(1-green))[...,None];a=a*(1-mix)+gray*mix
 Image.fromarray(np.uint8(np.clip(a,0,255))).save(dest/(kind+'-scan-color.jpg'),quality=92,subsampling=0,optimize=True)
 Image.open(d/(id+'_nor_gl_1k.jpg')).convert('RGB').resize((size,size),Image.Resampling.LANCZOS).save(dest/(kind+'-scan-normal.jpg'),quality=94,subsampling=0,optimize=True)
tone('mountainside',1024,'cliff');tone('rock_moss_set_01',512,'boulder')
