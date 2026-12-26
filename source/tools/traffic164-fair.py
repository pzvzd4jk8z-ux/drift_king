"""Local fairing on actual painted side panels from the existing vehicle CAD meshes.
Only exterior, non-wheel, original paint islands are eligible. Fit local
quadratic surface in y/z with robust residuals, limit displacement in x, move
all coinciding UV vertices together. Never smooth intentional sharp seams,
wheel lips, door handles, headlamps, glass or the ends of the vehicle.
"""
from pathlib import Path
import runpy,numpy as np,struct
from scipy.spatial import cKDTree
R=runpy.run_path(str(Path(__file__).with_name('traffic164-repair.py')));D,source,write=R['D'],R['source'],R['write'];tags=R['tags'];import base64
PAINT={'civic':[(.5,.1)],'corolla':[(.3,.1)],'swift':[(.916,.416)],'hilux':[(.375,.625)],'isuzu2':[(.083,.083),(.583,.083),(.583,.749)],'hiace':[(.75,.25)],'rosa':[(.625,.375),(.375,.125),(.625,.875),(.875,.875)],'isuzu':[(.375,.16)]}
for name,tiles in PAINT.items():
 for lod in ['near','far']:
  b=(D/source(name,lod)).read_bytes();nv,ni=struct.unpack_from('<II',b);p=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8).reshape(-1,3).copy();no=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8+nv*12).reshape(-1,3).copy();uv=np.frombuffer(b,dtype='<f4',count=nv*2,offset=8+nv*24).reshape(-1,2).copy();f=np.frombuffer(b,dtype='<u4',offset=8+nv*32).reshape(-1,3).copy();orig=p.copy();oldno=no.copy();v=base64.b64decode(tags[name]['lod'][lod]);wheel=np.repeat(np.frombuffer(v,np.uint8)[1::2],np.frombuffer(v,np.uint8)[::2]) if v else np.zeros(nv)
  color=np.zeros(nv,bool)
  for tile in tiles:color|=np.linalg.norm(uv-np.array(tile),axis=1)<.005
  q,first,inv=np.unique(np.round(p,5),axis=0,return_index=True,return_inverse=True);w=np.ptp(p[:,0])*.5;L=np.ptp(p[:,2])*.5;H=p[:,1].max();count=0
  # Fit only smoothly facing main side surfaces, avoid sharp center creases and handles.
  for side in [-1,1]:
   mask=color & (wheel==0)&(side*p[:,0]>.64*w)&(side*no[:,0]>.61)&(p[:,1]>.22*H)&(p[:,1]<.76*H)&(abs(p[:,2])<.84*L)
   if name=='isuzu':mask &= (p[:,2]>.5*L)
   for cy,cz,ry,rz in tags[name]['axes']:
    mask &= (((p[:,1]-cy)/(ry+.105))**2+((p[:,2]-cz)/(rz+.105))**2>1)
   ids=np.flatnonzero(mask);_,ii=np.unique(inv[ids],return_index=True);ids=ids[ii];q0=p[ids].astype(float);norm=oldno[ids].astype(float);tree=cKDTree(q0[:,1:]);changes={};radius=.34 if name in ['civic','corolla','swift','isuzu2'] else .28
   for i,ix in enumerate(ids):
    inds=np.array(tree.query_ball_point(q0[i,1:],radius),int)
    if len(inds)<8:continue
    inds=inds[(norm[inds]@norm[i])>.69]
    if len(inds)<8:continue
    y,z=(q0[inds,1:]-q0[i,1:]).T;dx=q0[inds,0]-q0[i,0];A=np.array([np.ones(len(y)),y,z,y*y,z*z,y*z]).T;dist=np.hypot(y,z);weight=np.exp(-((dist/(radius*.57))**2));weight*=np.exp(-((np.clip(np.abs(dx),0,.1)/.065)**2));
    for _ in range(3):
     W=np.sqrt(weight);c=np.linalg.lstsq(A*W[:,None],dx*W,rcond=1e-5)[0];res=dx-A@c;weight*=1/(1+(res/.018)**2)
    if np.linalg.cond(A*W[:,None])>2500:continue
    delta=np.clip(c[0]*.78,-.023,.023);n=np.array([side,-side*c[1],-side*c[2]]);n/=np.linalg.norm(n)
    if n@norm[i]<.62:continue
    # Do not pull authored boundaries off their neighbour: move coincident
    # position copies but use blended normals only on matching paint vertices.
    if abs(delta)>.001:changes[inv[ix]]=delta;count+=1
    members=(inv==inv[ix])&color&(oldno@norm[i]>.7);newnorm=oldno[members]*.26+n*.74;no[members]=newnorm/np.maximum(np.linalg.norm(newnorm,axis=1,keepdims=True),1e-8)
   for k,delta in changes.items():
    members=(inv==k)&(wheel==0);p[members,0]+=delta
  # Reject any displacement flipping a real triangle or shrinking it by >75%.
  before=np.cross(orig[f[:,1]]-orig[f[:,0]],orig[f[:,2]]-orig[f[:,0]]);a=np.linalg.norm(before,axis=1);rejected=set()
  for _ in range(12):
   after=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);b2=np.linalg.norm(after,axis=1);bad=(a>1e-8)&((np.sum(before*after,axis=1)<.35*a*b2)|(b2<.25*a));reject=set(inv[f[bad]].ravel())-rejected
   if not reject:break
   rejected.update(reject);mask=np.isin(inv,list(reject));p[mask]=orig[mask];no[mask]=oldno[mask]
  write(name,lod,p,no,uv,f);print(name,lod,'paint fairing',count,'reverted groups',len(rejected),'max mm',round(float(np.max(abs(p-orig))*1000),2))
# Combined seam+fairing pass: compare final positions with *original* source,
# not simply with the previous editing step. Revert every member of affected
# original positional groups if the combined edit folded a face.
for name in R['names']:
 if name in ['prius','jimnyja','subaru']:continue
 for lod in ['near','far']:
  old,oldno,_,_=R['read'](name,lod);b=(D/source(name,lod)).read_bytes();nv,ni=struct.unpack_from('<II',b);p=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8).reshape(-1,3).copy();no=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8+nv*12).reshape(-1,3).copy();uv=np.frombuffer(b,dtype='<f4',count=nv*2,offset=8+nv*24).reshape(-1,2).copy();f=np.frombuffer(b,dtype='<u4',offset=8+nv*32).reshape(-1,3).copy();_,inv=np.unique(np.round(old,5),axis=0,return_inverse=True);cr=np.cross(old[f[:,1]]-old[f[:,0]],old[f[:,2]]-old[f[:,0]]);a=np.linalg.norm(cr,axis=1);rejected=set()
  for _ in range(50):
   c=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);cc=np.linalg.norm(c,axis=1);bad=(a>1e-8)&((np.sum(cr*c,axis=1)<0)|(cc<a*.10));reject=set(inv[f[bad]].ravel())-rejected
   if not reject:break
   rejected.update(reject);mask=np.isin(inv,list(reject));p[mask]=old[mask];good=mask&(np.linalg.norm(oldno,axis=1)>.25);no[good]=oldno[good]
  c=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);assert not ((np.sum(cr*c,axis=1)<0)&(a>1e-8)).any(),(name,lod)
  if rejected:write(name,lod,p,no,uv,f);print(name,lod,'source-comparison safeguards',len(rejected))
