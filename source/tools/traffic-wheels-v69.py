"""V69 source audit: actual original mesh connected components + wheel centers.
Run from project root, Python with scipy/numpy/Pillow. Outputs raw tag metadata
and three actual wheel-face projection atlases. Do not source external wheels.
The shipping HTML uses compact run-length encoding of the raw vertex tags.
"""
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
root=Path('dist');names=['prius','swift','civic','corolla','hilux','hiace','jimnyja','subaru','isuzu2','isuzu','rosa','scania-semi','vfr']
def data(n,lod='near'):
 d='traffic49' if n in ['prius','jimnyja'] else 'traffic48' if lod=='far' and n not in ['swift','scania-semi'] else 'traffic45'
 b=(root/d/(n+'-'+lod+'.bin')).read_bytes();nv,ni=np.frombuffer(b,dtype='<u4',count=2);p=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8).reshape(-1,3)
 uv=np.frombuffer(b,dtype='<f4',count=nv*2,offset=8+nv*24).reshape(-1,2);idx=np.frombuffer(b,dtype='<u4',count=ni,offset=8+nv*32).reshape(-1,3)
 return p,uv,idx

axes={
'prius':[(.25,1.30,.30,.31),(.25,-1.37,.30,.31)],
'swift':[(.285,1.122,.288,.305),(.285,-1.326,.286,.305)],
'civic':[(.324,1.366,.318,.334),(.326,-1.283,.314,.314)],
'corolla':[(.305,1.273,.294,.274),(.299,-1.137,.294,.274)],
'hilux':[(.418,1.863,.418,.418),(.418,-1.392,.418,.418)],
'hiace':[(.385,1.317,.36,.359),(.363,-1.096,.36,.359)],
'jimnyja':[(.335,1.15,.335,.325),(.335,-.95,.335,.325)],
'subaru':[(.30,1.255,.30,.30),(.30,-1.22,.30,.30)],
'isuzu2':[(.341,1.773,.34,.306),(.34,-1.462,.34,.306)],
'isuzu':[(.495,2.928,.49,.40),(.491,-1.708,.49,.402)],
'rosa':[(.388,2.392,.387,.362),(.385,-1.50,.387,.362)],
'scania-semi':[(.532,6.482,.525,.50),(.53,3.795,.531,.512),(.529,2.548,.53,.505),(.52,-4.982,.52,.653),(.52,-6.41,.52,.653)],
'vfr':[(.29,.699,.29,.29),(.314,-.675,.317,.318)]}
import json,base64
metadata={}
for n in names:
 metadata[n]={'axes':axes[n],'lod':{}}
 for lod in ['near','far']:
  p,uv,idx=data(n,lod);keys,inv=np.unique(np.round(p,4),axis=0,return_inverse=True)
  e=inv[idx][:,[0,1,1,2,2,0]].reshape(-1,2);m=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(keys),len(keys))).tocsr()
  nc,l=connected_components(m,directed=False);grp=l[inv];tag=np.zeros(len(p),dtype='uint8')
  grouporder=np.argsort(grp);groups=np.split(grouporder,np.flatnonzero(np.diff(grp[grouporder]))+1)
  width=p[:,0].max()-p[:,0].min()
  for g in groups:
   v=p[g];low=v.min(0);high=v.max(0);cen=(low+high)/2;diam=high-low
   for i,(y,z,ry,rz) in enumerate(axes[n]):
    if (n!='vfr' and (abs(cen[0])<width*.19 or diam[0]>width*.44)) or (n=='vfr' and diam[0]>.24):continue
    radial=((v[:,1]-y)/ry)**2+((v[:,2]-z)/rz)**2
    # Whole topological component only; never rotate a connected fender or chassis.
    if radial.max()>1.32 or abs(cen[1]-y)>ry*.35 or abs(cen[2]-z)>rz*.35:continue
    if len(g)<3:continue
    if np.max(tag[g])==0:tag[g]=i+1
  counts=[int(np.sum(tag==i+1)) for i in range(len(axes[n]))]
  print(n,lod,len(p),counts)
  metadata[n]['lod'][lod]=base64.b64encode(tag).decode()
Path('wheel-tags69.raw.json').write_text(json.dumps(metadata,separators=(',',':')))

# Use actual mesh ray-projection, not drawn spokes or stock graphics.
from scipy.ndimage import distance_transform_edt
S=128
for n in ['prius','jimnyja','subaru']:
 p,uv,idx=data(n);tex=np.asarray(Image.open(root/'traffic45'/(n+'.jpg')).convert('RGB')).astype(np.float32)
 out=Image.new('RGB',(S*2,S*2));axes[n]=[tuple(a) for a in axes[n]]
 for axle,(cy,cz,ry,rz) in enumerate(axes[n]):
  for side in [-1,1]:
   # square tile with x=z and y=up, normalized by separate axis radii
   xy=np.column_stack(((p[:,2]-cz)/(rz*2.08)*S+S/2, -(p[:,1]-cy)/(ry*2.08)*S+S/2))
   tris=xy[idx];lo=np.floor(tris.min(1)).astype(int);hi=np.ceil(tris.max(1)).astype(int);valid=(lo[:,0]<S)&(lo[:,1]<S)&(hi[:,0]>=0)&(hi[:,1]>=0)
   depth=np.full((S,S),-1e9);rgb=np.zeros((S,S,3),np.float32)
   for ti in np.flatnonzero(valid):
    ids=idx[ti];t=tris[ti];x0,y0=np.maximum(lo[ti],0);x1,y1=np.minimum(hi[ti]+1,S)
    if x0>=x1 or y0>=y1:continue
    a,b,c=t;den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
    if abs(den)<1e-8:continue
    Y,X=np.mgrid[y0:y1,x0:x1];X=X+.5;Y=Y+.5
    u=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/den
    v=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/den;w=1-u-v
    zz=side*(p[ids[0],0]*u+p[ids[1],0]*v+p[ids[2],0]*w)
    use=(u>=-1e-5)&(v>=-1e-5)&(w>=-1e-5)&(zz>depth[y0:y1,x0:x1])
    if not use.any():continue
    uvp=u[...,None]*uv[ids[0]]+v[...,None]*uv[ids[1]]+w[...,None]*uv[ids[2]]
    tx=(uvp[...,0]*(tex.shape[1]-1)).clip(0,tex.shape[1]-1);ty=((1-uvp[...,1])*(tex.shape[0]-1)).clip(0,tex.shape[0]-1)
    ix=tx.astype(int);iy=ty.astype(int);ix1=np.minimum(ix+1,tex.shape[1]-1);iy1=np.minimum(iy+1,tex.shape[0]-1)
    fx=(tx-ix)[...,None];fy=(ty-iy)[...,None]
    col=(tex[iy,ix]*(1-fx)+tex[iy,ix1]*fx)*(1-fy)+(tex[iy1,ix]*(1-fx)+tex[iy1,ix1]*fx)*fy
    depth[y0:y1,x0:x1][use]=zz[use];rgb[y0:y1,x0:x1][use]=col[use]
   bad=depth< -1e8
   if bad.any(): 
    y,x=distance_transform_edt(bad,return_distances=False,return_indices=True);rgb[bad]=rgb[y[bad],x[bad]]
   # tile row front then rear, side -1 at left
   out.paste(Image.fromarray(rgb.clip(0,255).astype(np.uint8)),(int(side>0)*S,axle*S))
 Path('dist/traffic69').mkdir(exist_ok=True);out.save('dist/traffic69/'+n+'-wheel.jpg',quality=95,subsampling=0)
