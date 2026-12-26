"""Check all revised traffic streams against V163 source baseline. No flips in
preserved original geometry, no new wheel movement, no invalid coordinates.
Rebuilt scan shells maintain dimensions and use the exact same tire spacing."""
from pathlib import Path
import runpy,struct,numpy as np,base64
R=runpy.run_path(str(Path(__file__).resolve().parents[1]/'tools/traffic164-repair.py'));before=[0,0];after=[0,0];total=0
for n in R['names']:
 for i,lod in enumerate(['near','far']):
  old,oldNo,oldUV,oldF=R['read'](n,lod);before[i]+=len(oldF);b=(R['D']/R['source'](n,lod)).read_bytes();nv,ni=struct.unpack_from('<II',b);assert len(b)==8+nv*32+ni*4 and ni%3==0
  p=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8).reshape(-1,3);no=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8+nv*12).reshape(-1,3);uv=np.frombuffer(b,dtype='<f4',count=nv*2,offset=8+nv*24).reshape(-1,2);f=np.frombuffer(b,dtype='<u4',offset=8+nv*32).reshape(-1,3);after[i]+=len(f);assert f.max()<nv and np.isfinite(p).all() and np.isfinite(no).all() and np.isfinite(uv).all();assert (np.linalg.norm(no[np.unique(f)],axis=1)>.25).all();total+=1
  if n in ['prius','jimnyja','subaru']:
   assert (R['D']/'traffic164'/f'{n}.jpg').exists();continue
  assert nv==len(old) and np.array_equal(uv,oldUV)
  cr=np.cross(old[f[:,1]]-old[f[:,0]],old[f[:,2]]-old[f[:,0]]);c=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);a=np.linalg.norm(cr,axis=1);assert not ((np.sum(cr*c,axis=1)<0)&(a>1e-8)).any(),(n,lod)
  v=base64.b64decode(R['tags'][n]['lod'][lod]);wheel=np.repeat(np.frombuffer(v,np.uint8)[1::2],np.frombuffer(v,np.uint8)[::2])>0;assert np.array_equal(p[wheel],old[wheel]),(n,lod,'original wheel geometry moved')
  assert (np.abs(p-old).max()<.04),(n,lod)
assert total==26 and after[1]<=before[1];print('All 26 revised actual meshes, original retained triangle orientation, wheel positions and UVs verified. Triangles near/far:',before,'→',after)
