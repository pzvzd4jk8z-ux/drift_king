"""Final visual QA cleanup: preserve body material/shape; remove coincident
identical-material triangles, smooth normal seams, gently round restored
Jimny/Subaru roof & bumper transitions, and remove remaining source chain
geometry on VFR (the correct new chain/sprocket already exists)."""
from pathlib import Path
import runpy,numpy as np,json,base64,os
from PIL import Image
from scipy.spatial import cKDTree
M=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')));R=M['R'];D=M['D'];src=(D/'index.html').read_text();meta=json.loads(src.split('const WHEEL69=',1)[1].split(';\n',1)[0])
paintTiles={'swift':[(.916,.416)],'civic':[(.5,.1)],'corolla':[(.3,.1)],'hilux':[(.375,.625)],'hiace':[(.75,.25)],'isuzu2':[(.083,.083),(.583,.083),(.583,.749)],'isuzu':[(.375,.16)],'rosa':[(.625,.375),(.375,.125),(.625,.875),(.875,.875)]}
def ss(a,b,v):x=np.clip((v-a)/(b-a),0,1);return x*x*(3-2*x)
for n in meta:
 for l in ['near','far']:
  if os.environ.get('ONLY_LOD') and l!=os.environ['ONLY_LOD']:continue
  p,no,uv,f=M['read'](D/M['source'](n,l));r=base64.b64decode(meta[n]['lod'][l]);w=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);assert len(w)==len(p)
  body=(w==0)&(uv[:,0]>=0);tile=np.floor(uv[:,0]*6)+6*np.floor((1-uv[:,1])*3);paint=np.zeros(len(p),bool)
  if n in ['prius','jimnyja','subaru']:paint=body&(tile==0)
  else:
   for q in paintTiles.get(n,[]):paint|=body&(np.linalg.norm(uv-q,axis=1)<.008)
  if n in ['jimnyja','subaru']:
   # Round the actual original-like vintage body instead of making them a new
   # generic car; all adjoining material vertices follow the same displacement.
   eligible=body&(~np.isin(tile,[14,15]));x,y,z=p.T;sg=np.sign(x);ax=abs(x);ww=.697 if n=='jimnyja' else .805;hh=1.68 if n=='jimnyja' else 1.39;L=3.295 if n=='jimnyja' else 4.31
   roof=ss(hh*.79,hh*.96,y)*ss(ww*.68,ww*.96,ax);p[eligible,0]-=(sg*.018*roof)[eligible]
   corner=ss(L*.43,L*.49,abs(z))*ss(ww*.73,ww*.98,ax)*(1-ss(hh*.57,hh*.68,y));p[eligible,2]-=(np.sign(z)*.026*corner)[eligible]
  # Remove only coincident triangles with the SAME original UVs. Never erase
  # intentional layered optics or glass which use a distinct material.
  _,inv=np.unique(np.round(p,5),axis=0,return_inverse=True);fu=np.flatnonzero(body[f].all(1));tri=f[fu];keys=np.c_[np.sort(inv[tri],axis=1),np.sort(np.round(uv[tri,0],4),axis=1),np.sort(np.round(uv[tri,1],4),axis=1)];_,keep=np.unique(keys,axis=0,return_index=True);drop=np.setdiff1d(fu,fu[keep]);valid=np.ones(len(f),bool);valid[drop]=False
  if n=='vfr':
   im=np.asarray(Image.open(D/'traffic45/vfr.jpg').convert('RGB')).astype(float);x=np.clip((uv[:,0]*im.shape[1]).astype(int),0,im.shape[1]-1);y=np.clip(((1-uv[:,1])*im.shape[0]).astype(int),0,im.shape[0]-1);c=im[y,x];gold=(c[:,0]>70)&(c[:,1]<c[:,0]*.91)&(c[:,1]>c[:,0]*.42)&(c[:,2]<c[:,1]*.45)&body&(p[:,2]<-.20)&(p[:,1]<.75);valid&=~gold[f].all(1)
  f=f[valid]
  if paint.any():
   ids=np.flatnonzero(paint);old=no[ids].copy();tree=cKDTree(p[ids]);rad=.009 if n in ['jimnyja','subaru'] else .004
   for j,nn in enumerate(tree.query_ball_point(p[ids],rad)):
    if n=='prius':break # exact analytic Prius normals already smooth
    nn=np.array(nn);nn=nn[old[nn]@old[j]>.48];
    if len(nn)>1:
     v=old[nn].mean(0);v/=max(np.linalg.norm(v),1e-8);v=old[j]*.35+v*.65;no[ids[j]]=v/max(np.linalg.norm(v),1e-8)
  R['write'](n,l,p,no,uv,f);print(n,l,'duplicate/gold faces removed',len(valid)-int(valid.sum()),'paint vertices',int(paint.sum()))
