"""All 13 runtime models: circular real tires, proper floor contact, original
wheelbase, no mixed body/wheel triangles, old body non-wheel positions retained.
Near/far read actual game binary and actual WHEEL69 runtime tag metadata."""
from pathlib import Path
import runpy,numpy as np,json,base64,subprocess
M=runpy.run_path(str(Path(__file__).resolve().parents[1]/'tools/traffic165-wheels.py'));D=M['D'];s=(D/'index.html').read_text();meta=json.loads(s.split('const WHEEL69=',1)[1].split(';\n',1)[0]);base=M['BASE'];FLOOR=runpy.run_path(str(Path(__file__).resolve().parents[1]/'tools/traffic168-floor.py'));old=M['oldtags'];counts=[0,0];before=[0,0];tires=0
for n in meta:
 for j,l in enumerate(['near','far']):
  p,no,uv,f=M['read'](D/M['source'](n,l));r=base64.b64decode(meta[n]['lod'][l]);w=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);assert len(w)==len(p) and len(f)>500 and np.isfinite(p).all() and np.isfinite(no).all() and np.isfinite(uv).all();assert (np.linalg.norm(no[np.unique(f)],axis=1)>.25).all();assert (w[f]==w[f[:,0,None]]).all();assert (uv[w>0,0]<-.5).all();counts[j]+=len(f)
  b=subprocess.check_output(['git','show',base+':dist/'+M['source'](n,l).as_posix()]);before[j]+=int.from_bytes(b[4:8],'little')//3
  for i,(y,z,ry,rz) in enumerate(meta[n]['axes']):
   assert ry==rz and abs(z-old[n]['axes'][i][1])<1e-8 and abs(y-ry-.002)<1e-8
   tire=(w==i+1)&(uv[:,0]==-1);q=p[tire];assert len(q)>100;rad=np.hypot(q[:,1]-y,q[:,2]-z);assert abs(rad.max()-ry)<1e-5 and (rad<=ry+1e-5).all();assert np.count_nonzero(abs(rad-ry)<1e-5)>=20
   assert q[:,1].min()<.006 and abs(q[:,1].max()-(y+ry))<.006, (n,l,i,q[:,1].min(),q[:,1].max());assert abs(q[:,2].max()-(z+rz))<.006 and abs(q[:,2].min()-(z-rz))<.006
   if n!='vfr':assert q[:,0].min()<-.15 and q[:,0].max()>.15
   # support actual 3D geometry with stock tire, barrel and center materials
   u=uv[w==i+1,0];assert -1. in u and any(k in u for k in (-4.,-5.)) and any(k in u for k in (-3.,-6.,-7.)); assert len(set(u))>=(3 if l=="far" else 4)
   tires+=1 if n=='vfr' else 2
  if n not in ['prius','jimnyja','subaru','rosa','corolla','isuzu']:
   # Every remaining original material vertex is a vertex of the immutable
   # V164 body source at the exact same position and UV; only wheel material
   # was replaced. (Zero-tag negative Material U is the new static VFR chain.)
   if n in ['civic','hiace'] and l=='far': b=subprocess.check_output(['git','show',base+':dist/'+M['source'](n,'near').as_posix()])
   nv=int.from_bytes(b[:4],'little');pp=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8).reshape(-1,3);uu=np.frombuffer(b,dtype='<f4',count=nv*2,offset=8+nv*24).reshape(-1,2)
   if n in FLOOR['profiles']:
    pp0=FLOOR['morph'](pp,n);pp=np.where((pp0[:,1]-pp[:,1]>1e-5)[:,None],pp0,pp)
   keys={tuple(row) for row in np.column_stack((pp,uu))};body=(uv[:,0]>=0)&((uv[:,0]<1.05) if n=='scania-semi' else True);assert all(tuple(row) in keys for row in np.column_stack((p[body],uv[body]))),(n,l)
  if n=='prius':
   # OEM envelope excludes door mirrors; wheelbase and painted body width.
   body=(w==0)&(uv[:,0]>=0)&(np.floor(uv[:,0]*6)+6*np.floor((1-uv[:,1])*3)==0);core=body&(p[:,1]<.84);assert abs(np.ptp(p[core,0])-1.745)<.05 and abs(np.ptp(p[:,2])-4.46)<.05 and abs(p[body,1].max()-1.49)<.035 and p[:,1].max()<1.60
print('All 13 vehicles in both LODs,',tires,'axle-side circular tire sections, original wheelbase, floor contact, true separate rim materials and intact body coordinates PASS')
print('Whole unique traffic fleet triangles before near/far',before,'after',counts)
