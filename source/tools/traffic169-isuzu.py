"""Restore real authored Isuzu FFR front/side/rear glazing and upper cab
from its existing licensed mekanismo source GLB, instead of the 25-vertex
damaged decimated glazing with overlapping triangles/inverted normals.
Restore original painted cab parts, rubber seals and wipers in place.
No source wheels, chassis or cargo replacement; preserve V168 hardware.
"""
from pathlib import Path
import numpy as np,runpy,json,base64,struct,sys,hashlib
from scipy.spatial import cKDTree
W=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')));D=W['D'];ip=D/'index.html';s=ip.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
# Fit to existing cab painted surfaces (median mismatch <2 mm before
# replacement); original source X-width Y-up Z-front. Non-uniform scale
# matches its already normalized traffic bounding box.
scale=np.array([.00855362,.01241395,.01019812]);offset=np.array([.00029847,.00121225,-.00251677])
raw=Path(sys.argv[1]).read_bytes();ln=struct.unpack_from('<I',raw,12)[0];doc=json.loads(raw[20:20+ln]);buf=raw[28+ln:]
def acc(i):
 a=doc['accessors'][i];b=doc['bufferViews'][a['bufferView']];ct={5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']];cnt={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']];dt=np.dtype(ct);start=b.get('byteOffset',0)+a.get('byteOffset',0);return np.ndarray((a['count'],cnt),dtype=dt,buffer=buf,offset=start,strides=(b.get('byteStride',cnt*dt.itemsize),dt.itemsize)).copy()
def original(i):
 a=doc['meshes'][i]['primitives'][0];p=acc(a['attributes']['POSITION']);n=acc(a['attributes']['NORMAL']);f=acc(a['indices']).reshape(-1,3)
 if i==1:p+=np.array([0,16.77230263,162.11560059],np.float32) # bumper parent transform from exact glTF
 p=p*scale+offset;n=n/scale;n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-8)
 return p.astype(np.float32),n.astype(np.float32),f
paint_ids=[1,2,8,67,95,108,109];rubber_ids=[11,65];glass_ids=[10,15,40]
src={i:original(i) for i in paint_ids+rubber_ids+glass_ids}
if '--prepare' in sys.argv:
 out={}
 for i,(P,N,F) in src.items():
  if i not in paint_ids:continue
  out[f'p{i}']=P;out[f'n{i}']=N;out[f'f{i}']=F
 np.savez('/tmp/v169/isuzu-source-paint.npz',**out);sys.exit()
simplified=Path('/tmp/v169/isuzu-decimated-paint.npz')
dec=np.load(simplified) if simplified.exists() else None

rub=np.concatenate([src[i][0] for i in rubber_ids]);tree=cKDTree(rub)
def clean(P,N,F,lod,part):
 # source geometric orientation is preserved, but inward glass duplicate
 # layers are dropped. Outer front glass gets a clean consistent smooth
 # authored normal, not random average from previous decimation.
 if part in glass_ids:
  cr=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
  vec=cr/np.maximum(np.linalg.norm(cr,axis=1,keepdims=True),1e-10)
  c=P[F].mean(1)
  if part==15: direction=np.column_stack([np.sign(c[:,0])*.25,np.full(len(c),.20),np.ones(len(c))])
  elif part==10:direction=np.column_stack([np.sign(c[:,0]),np.zeros(len(c)),np.zeros(len(c))])
  else:direction=np.tile([0.,0.,-1.],(len(c),1))
  d=np.einsum('bi,bi->b',vec,direction)
  # Original mesh has both faces of thin glazing; exterior triangles only.
  F=F[d>.15]
  assert len(F)>5,(part,len(F))
  # glazing exact source curves. Smooth outward normals of actual exterior
  # faces on the true tessellation rather than assigning a flat plane normal.
  N=np.zeros_like(P)
  cr=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
  for k in range(3):np.add.at(N,F[:,k],cr)
  N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-8)
  # weld split vertices at same physical position for coherent reflection
  _,rev=np.unique(np.round(P/.0005).astype(int),axis=0,return_inverse=True)
  agg=np.zeros((rev.max()+1,3));np.add.at(agg,rev,N);nr=agg[rev];nr/=np.maximum(np.linalg.norm(nr,axis=1,keepdims=True),1e-8);N=nr.astype(np.float32)
  # glass and seals are small enough to retain exact geometry in both LODs.
 elif part in paint_ids and dec is not None:
  P,N,F=dec[f'{lod}_p{part}'],dec[f'{lod}_n{part}'],dec[f'{lod}_f{part}']
 else:
  # Source high poly cab painted skin: geometry-normal-sensitive weld and
  # voxel collapse within 3mm near / 16mm far; preserve sharp edges.
  eps=.003 if lod=='near' else .016;neps=.12 if lod=='near' else .38
  key=np.column_stack((np.round(P/eps),np.round(N/neps))).astype(int)
  _,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);P,N,F=P[ix],N[ix],inv[F]
 good=np.linalg.norm(np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]),axis=1)>1e-10;F=F[good]
 # deduplicate coincident oriented triangles after welding.
 key=np.sort(F,axis=1);_,ix=np.unique(key,axis=0,return_index=True);F=F[np.sort(ix)]
 used=np.unique(F);ren=np.full(len(P),-1,int);ren[used]=np.arange(len(used));P,N,F=P[used],N[used],ren[F]
 if part==67:
  # Source roof press ribs were exaggerated into jagged visible teeth.
  # Fair only the original upper crown; retain the rounded sides, A-pillar
  # and glazing surround. Tiny pressed ribs remain visible.
  sel=(P[:,1]>2.93)&(abs(P[:,0])<.77)
  if sel.sum()>12:
   ids=np.flatnonzero(sel);K=cKDTree(P[ids][:,[0,2]]);nbr=K.query_ball_point(P[ids][:,[0,2]],.19)
   Q=P.copy()
   for g,i in enumerate(ids):
    v=ids[nbr[g]];d=np.linalg.norm(P[v][:,[0,2]]-P[i,[0,2]],axis=1);w=np.exp(-d*d/.012)
    tgt=np.sum(P[v,1]*w)/np.sum(w);blend=.74*np.clip((P[i,1]-2.93)/.065,0,1)*np.clip((.77-abs(P[i,0]))/.10,0,1)
    Q[i,1]=P[i,1]+blend*(tgt-P[i,1])
   P=Q

 assert np.all(np.linalg.norm(N,axis=1)>.25),(part,lod)
 if part in paint_ids:U=np.tile([.375,.16],(len(P),1))
 elif part in rubber_ids:U=np.tile([.625,.16],(len(P),1))
 else:U=np.column_stack((np.full(len(P),1.12 if part==15 else 1.18),np.clip((P[:,1]-1.85)/1.12,0,1)))
 return P,N,U.astype(np.float32),F,np.zeros(len(P),np.uint8)
for l in ('near','far'):
 p,n,u,f=W['read'](D/W['source']('isuzu',l));r=base64.b64decode(meta['isuzu']['lod'][l]);t=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);assert len(t)==len(p)
 pa=np.linalg.norm(u-[.375,.16],axis=1)<.008;gl=np.linalg.norm(u-[.625,.4],axis=1)<.008;bl=np.linalg.norm(u-[.625,.16],axis=1)<.008
 # Existing source paint in cab was decimated too aggressively. New exact
 # source roof/door/front/bumper meshes replace it all, not overlay it.
 paint=pa[f].all(1)&(p[f,2].min(1)>2.18)&(t[f]==0).all(1)
 glazing=gl[f].all(1)&(t[f]==0).all(1)
 center=p[f].mean(1);nearest=tree.query(p)[0]
 seals=bl[f].all(1)&(p[f,1].min(1)>1.70)&(p[f,2].min(1)>2.27)&(nearest[f].max(1)<.058)&(np.median(nearest[f],axis=1)<.027)
 # Remove residual previous black windshield border/wiper from the
 # aperture, now entirely restored by the original named seal+wiper parts.
 inFront=(p[f,2].min(1)>3.49)&(p[f,1].min(1)>1.81)&(p[f,1].max(1)<3.05)&(abs(p[f,0]).max(1)<.875)
 seals|=bl[f].all(1)&inFront&(t[f]==0).all(1)
 # Old seals are removed near their original component only. Mirrors, chassis
 # and remaining lamps remain byte-identical.
 f=f[~(paint|glazing|seals)];ix=np.unique(f);ren=np.full(len(p),-1,int);ren[ix]=np.arange(len(ix));pieces=[(p[ix],n[ix],u[ix],ren[f],t[ix])]
 for i in paint_ids+rubber_ids+glass_ids:
  pieces.append(clean(*src[i],l,i))
 ps=[];ns=[];us=[];fs=[];ws=[];off=0
 for P,N,U,F,T in pieces:ps.append(P);ns.append(N);us.append(U);fs.append(F+off);ws.append(T);off+=len(P)
 P,N,U,F,T=[np.concatenate(x) for x in (ps,ns,us,fs,ws)]
 W['write']('isuzu',l,P,N,U,F);meta['isuzu']['lod'][l]=W['encode'](T);print(l,'restored source painted cab, seals, original glass; removed',paint.sum(),glazing.sum(),seals.sum(),'previous faces; final',len(P),len(F))
ip.write_text(s.replace('const WHEEL69='+q+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1))
print('Source SHA256',hashlib.sha256(raw).hexdigest())
