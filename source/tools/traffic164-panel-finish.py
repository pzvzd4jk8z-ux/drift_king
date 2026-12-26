"""Finish two visibly faceted original side panels, without moving geometry.
On the D-Max cargo bed and Civic doors, the source authored normals include
sharp diagonal faceting even on uninterrupted sheet metal. Use smooth analytic
side-panel normals only on the confirmed body paint material, leaving the
wheel arch, door crease, exterior silhouette, mirror, glazing and trim intact.
"""
import runpy, numpy as np, struct
from pathlib import Path
R=runpy.run_path(str(Path(__file__).with_name('traffic164-repair.py')))
def ss(a,b,v):x=np.clip((v-a)/(b-a),0,1);return x*x*(3-2*x)
for name in ['isuzu2','civic']:
 for lod in ['near','far']:
  b=(R['D']/R['source'](name,lod)).read_bytes();nv,ni=struct.unpack_from('<II',b);p=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8).reshape(-1,3).copy();no=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8+nv*12).reshape(-1,3).copy();uv=np.frombuffer(b,dtype='<f4',count=nv*2,offset=8+nv*24).reshape(-1,2).copy();f=np.frombuffer(b,dtype='<u4',offset=8+nv*32).reshape(-1,3).copy();x,y,z=p.T;sg=np.sign(x);ax=abs(x)
  tiles=[(.083,.083),(.583,.083),(.583,.749)] if name=='isuzu2' else [(.5,.1)];paint=np.zeros(nv,bool)
  for tile in tiles:paint|=np.linalg.norm(uv-tile,axis=1)<.006
  if name=='isuzu2':
   w=paint*ss(.58,.68,ax)*ss(.55,.65,y)*(1-ss(1.05,1.14,y))*ss(-2.51,-2.36,z)*(1-ss(-.91,-.76,z))*ss(.30,.65,sg*no[:,0]);ny=.13+.21*(y-.80);nz=.09*ss(-2.40,-2.13,z)-.06
  else:
   w=paint*ss(.61,.70,ax)*ss(.36,.49,y)*(1-ss(.86,.95,y))*ss(-1.30,-1.05,z)*(1-ss(.83,1.15,z))*ss(.40,.70,sg*no[:,0]);ny=.12+.34*(y-.65);nz=.065*np.tanh(z/.7)
  target=np.column_stack((sg,ny,nz));target/=np.maximum(np.linalg.norm(target,axis=1,keepdims=True),1e-8);w*=.78 if name=='isuzu2' else .59;norm=no*(1-w[:,None])+target*w[:,None];norm/=np.maximum(np.linalg.norm(norm,axis=1,keepdims=True),1e-8);used=w>.003;no[used]=norm[used];R['write'](name,lod,p,no,uv,f);print(name,lod,'paint normals',used.sum())
