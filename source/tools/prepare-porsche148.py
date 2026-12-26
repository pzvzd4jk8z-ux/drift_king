#!/usr/bin/env python3
'''Prepare authored Porsche 930 source geometry (CC BY 4.0, Lionsharp Studios).
Input: published CC BY GLB with author/license metadata. World-space conversion,
component separation, material filtering, no tessellation reduction. Source:
https://sketchfab.com/3d-models/free-1975-porsche-911-930-turbo-8568d9d14a994b9cae59499f0dbed21e
Redistribution: https://github.com/SafetImamovic/oxide/blob/HEAD/crates/examples/auto/resources/free_1975_porsche_911_930_turbo.glb
'''
import sys,json,struct,copy,hashlib,io
from pathlib import Path
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from PIL import Image
b=Path(sys.argv[1]).read_bytes();l=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+l]);buf=memoryview(b)[28+l:]
assert 'Lionsharp' in j['asset']['extras']['author'] and 'CC-BY-4.0' in j['asset']['extras']['license']
M={}
def get(i,p=np.eye(4)):
 n=j['nodes'][i];m=p@np.array(n.get('matrix',np.eye(4).ravel(order='F'))).reshape((4,4),order='F');M[i]=m
 for c in n.get('children',[]):get(c,m)
for i in j['scenes'][j.get('scene',0)]['nodes']:get(i)
def arr(a):
 a=j['accessors'][a];v=j['bufferViews'][a['bufferView']];k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];dt=np.dtype({5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']]);return np.ndarray((a['count'],k),dtype=dt,buffer=buf,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',k*dt.itemsize),dt.itemsize)).copy()
def world(i,p):return arr(p['attributes']['POSITION'])@M[i][:3,:3].T+M[i][:3,3]
# Align wheel centers and preserve overall measured width/height. Front +Z.
scale=np.array([.839,.881,2.272/2.574]);offset=np.array([0,-.095*.881,1.35-1.592*scale[2]])
def comps(p,v):
 ii=arr(p['indices']).reshape(-1,3).astype(np.int32);_,iv=np.unique(np.round(v,5),axis=0,return_inverse=True);w=iv[ii];a=w.ravel();b=np.roll(w,1,axis=1).ravel();N=iv.max()+1;_,labels=connected_components(coo_matrix((np.ones(len(a)),(a,b)),shape=(N,N)),directed=False);il=labels[iv[ii[:,0]]];return [(int(l),ii[il==l]) for l in np.unique(il)]
# Mesh categories; each group is a real separate component, not a cut through an arbitrary smooth panel.
paint={0:'mirrorL',1:'shell',2:'rearValance',3:'sillL',4:'doorL',5:'frontUpper',6:'frontLowerStrip',7:'frontStock',8:'headRingL',9:'rearBumper',10:'tailDeck',11:'roofInsert',12:'headRingR',13:'doorR',14:'sillR',15:'mirrorR'}
pl_front={6:'frontStock',9:'frontCommon',78:'frontCommon',13:'frontCommon',75:'frontCommon',16:'frontCommon',34:'frontStock',28:'frontCommon',70:'frontCommon'}
pl_rear={1:'rearCommon',19:'rearCommon',21:'rearCommon',62:'rearCommon',37:'rearCommon',59:'rearCommon',38:'rearCommon',41:'rearCommon',60:'rearCommon'}
# Source decorative plates/logos, scene floor, separate wheels, antenna, overlay coat omitted.
# Custom wheels, detailed sport cabin, powertrain and rear-opening mechanics are provided by Drift King.
skip={4,5,6,8,9,11,12,14,16,18,32,49,56,64,66,76,78,79,80,117,118,120,122,136,138,140,88,89,3,44,45,63,61}
parts={}
for i,n in enumerate(j['nodes']):
 if 'mesh' not in n or i in skip:continue
 p=j['meshes'][n['mesh']]['primitives'][0];mi=p['material'];v=world(i,p);nor=arr(p['attributes']['NORMAL'])@np.linalg.inv(np.diag(scale)@M[i][:3,:3]);nor/=np.maximum(np.linalg.norm(nor,axis=1)[:,None],1e-8);uv=arr(p['attributes']['TEXCOORD_0']) if 'TEXCOORD_0' in p['attributes'] else np.zeros((len(v),2));pos=v*scale+offset
 cs=comps(p,v) if i in (113,105,26,55,115) else [(0,arr(p['indices']).reshape(-1,3).astype(np.int32))]
 for label,idx in cs:
  if i==113:cat=paint.get(label,'shell')
  elif i==30:cat='bonnet'
  elif i==105:cat='tailTrim' if label==33 else pl_front.get(label,pl_rear.get(label,'trim'))
  elif i==103:cat='tailTrim'
  elif i==115:cat='mirrorGlassL' if v[np.unique(idx),0].mean()<0 else 'mirrorGlassR'
  elif i==26:cat=('quarterL' if label==2 else 'quarterR' if label==5 else 'sideL' if label in (0,1) else 'sideR')
  elif i==36:cat='rearGlass'
  elif i==47:cat='frontGlass'
  elif i in (20,22,24,40,42,51,53,95,97,99,101,124,130,126,134):cat='frontLamp' if i in (20,22,40,42,124) else ('frontLamp' if i in (51,95,97,130) else 'frontTrim')
  elif i in (28,38,109,111,132):cat='rearLamp'
  elif i in (58,59):cat='exhaust'
  elif i==55:
   # Keep mechanical undertray and roof lining, no opaque material in glazing openings.
   if label not in (0,5,6,30,4,27,17,16,19,25,8,32,10,33):continue
   cat='trim'
  else:cat='trim'
  # Mixed lights mesh spans front/rear; keep texture geometry as fitted.
  if mi==9:cat='paint_'+cat
  if mi==7:mi=7
  if mi==12:mi=12
  # Separate physical surfaces only, position and normal exact; preserve index winding after orientation.
  used,inv=np.unique(idx.ravel(),return_inverse=True);tri=inv.reshape(-1,3).astype(np.uint32)
  if np.linalg.det(M[i][:3,:3])<0:tri=tri[:,[0,2,1]]
  k=(cat,mi);parts.setdefault(k,[]).append((pos[used].astype('<f4'),nor[used].astype('<f4'),uv[used].astype('<f4'),tri))
# Texture subset, no redundant coat/scene floor/wheel atlas/plate. All retained source textures losslessly encoded PNG.
materials=copy.deepcopy(j['materials']);used_m=sorted(set(k[1] for k in parts));matmap={x:i for i,x in enumerate(used_m)}
assets={'asset':{'version':'2.0','generator':'Drift King preparation 148','extras':{**j['asset']['extras'],'modifications':'World coordinates and calibrated dimensions; panels and optics separated; material customization; removed unused scene elements and factory wheels.' ,'source_sha256':hashlib.sha256(b).hexdigest()}},'scene':0,'scenes':[{'nodes':[]}],'nodes':[],'meshes':[],'materials':[],'buffers':[{}],'bufferViews':[],'accessors':[],'images':[],'textures':[],'samplers':[{'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':10497}]}
B=bytearray()
def view(raw,target=None):
 while len(B)%4:B.append(0)
 start=len(B);B.extend(raw);v={'buffer':0,'byteOffset':start,'byteLength':len(raw)}
 if target:v['target']=target
 assets['bufferViews'].append(v);return len(assets['bufferViews'])-1
texmap={}
def tex(i):
 if i in texmap:return texmap[i]
 im=j['images'][j['textures'][i]['source']];v=j['bufferViews'][im['bufferView']];blob=bytes(buf[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]);
 # Lossless optimizer; retain source RGBA and dimensions.
 pic=Image.open(io.BytesIO(blob));out=io.BytesIO()
 if i==12:
  # The source tinted optics assumed a bright showroom IBL. Preserve the
  # painted texture detail/alpha; lift only the warm lens pigment so brake
  # and indicator colors remain readable under the game's darker lighting.
  a=np.array(pic.convert('RGBA'));c=a[:,:,:3].astype(np.float32);mask=(c[:,:,0]>1.20*c[:,:,1]+6)&(c[:,:,0]>1.20*c[:,:,2]+6)
  c[mask]=np.minimum(c[mask]*2.05,255);a[:,:,:3]=c.astype(np.uint8);pic=Image.fromarray(a);pic.save(out,format='PNG',optimize=True,compress_level=9);blob=out.getvalue()
 else:
  pic.save(out,format='PNG',optimize=True,compress_level=9);candidate=out.getvalue();blob=min((blob,candidate),key=len)
 n=len(assets['images']);assets['images'].append({'bufferView':view(blob),'mimeType':'image/png'});assets['textures'].append({'sampler':0,'source':n});texmap[i]=n;return n
for mi in used_m:
 m=materials[mi];m.pop('extensions',None);pbr=m.get('pbrMetallicRoughness',{})
 if mi==9:m={'name':'paint','pbrMetallicRoughness':{'baseColorFactor':[.15,.02,.035,1],'metallicFactor':.45,'roughnessFactor':.25}} # game paint shader
 elif mi==7:m={'name':'glass','alphaMode':'BLEND','doubleSided':True,'pbrMetallicRoughness':{'baseColorFactor':[.34,.42,.49,.20],'metallicFactor':.04,'roughnessFactor':.08}}
 elif mi==12:m={'name':'lamp_cover','alphaMode':'BLEND','doubleSided':True,'pbrMetallicRoughness':{'baseColorFactor':[.85,.89,.92,.16],'metallicFactor':.04,'roughnessFactor':.055}}
 else:
  for key in ('baseColorTexture','metallicRoughnessTexture'):
   if key in pbr:pbr[key]['index']=tex(pbr[key]['index'])
  for key in ('normalTexture','occlusionTexture','emissiveTexture'):
   if key in m:m[key]['index']=tex(m[key]['index'])
  if mi==6:m['alphaMode']='MASK';m['alphaCutoff']=.07;m['doubleSided']=True
 assets['materials'].append(m)
def acc(a,typ,component,target):
 v={'bufferView':view(a.tobytes(),target),'componentType':component,'count':len(a),'type':typ}
 if typ=='VEC3' and target==34962:v.update(min=a.min(0).tolist(),max=a.max(0).tolist())
 assets['accessors'].append(v);return len(assets['accessors'])-1
for (name,mi),chunks in parts.items():
 P=[];N=[];U=[];I=[];off=0
 for p,n,u,k in chunks:P.append(p);N.append(n);U.append(u);I.append(k+off);off+=len(p)
 v=np.concatenate(P);norm=np.concatenate(N);uv=np.concatenate(U);idx=np.concatenate(I).ravel().astype('<u2' if off<=65535 else '<u4');index=acc(idx,'SCALAR',5123 if off<=65535 else 5125,34963)
 prim={'attributes':{'POSITION':acc(v,'VEC3',5126,34962),'NORMAL':acc(norm,'VEC3',5126,34962),'TEXCOORD_0':acc(uv,'VEC2',5126,34962)},'indices':index,'material':matmap[mi]}
 n=len(assets['nodes']);nm=name+'__'+str(mi);assets['nodes'].append({'name':nm,'mesh':len(assets['meshes'])});assets['scenes'][0]['nodes'].append(n);assets['meshes'].append({'name':nm,'primitives':[prim]});print(nm,len(v),len(idx)//3,np.round(v.min(0),3),np.round(v.max(0),3))
while len(B)%4:B.append(0)
assets['buffers'][0]['byteLength']=len(B);js=json.dumps(assets,separators=(',',':')).encode();js+=b' '*(-len(js)%4);out=struct.pack('<4sII',b'glTF',2,12+8+len(js)+8+len(B))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(B),b'BIN\0')+B
Path(sys.argv[2]).write_bytes(out);print('source',len(b),'prepared',len(out),'sha256',hashlib.sha256(out).hexdigest())
