"""Verify actual models, no wheel regression, static mechanical connection,
opening-specific new windscreen material, ground clearance and lower floor."""
from pathlib import Path
import runpy,numpy as np,base64,json,struct,subprocess
ROOT=Path(__file__).resolve().parents[1]
W=runpy.run_path(str(ROOT/'tools/traffic165-wheels.py'));D=W['D'];meta=json.loads((D/'index.html').read_text().split('const WHEEL69=',1)[1].split(';\n',1)[0])
base='7c2793a507d7066585dcfd898a814b7d2f5897a4'
old=json.loads(subprocess.check_output(['git','show',base+':dist/index.html']).decode().split('const WHEEL69=',1)[1].split(';\n',1)[0])
def tags(d,n,l):
 r=base64.b64decode(d[n]['lod'][l]);return np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2])
def barray(b):
 n,nf=struct.unpack_from('<II',b);return np.frombuffer(b,dtype='<f4',count=n*3,offset=8).reshape(-1,3),np.frombuffer(b,dtype='<f4',count=n*3,offset=8+12*n).reshape(-1,3),np.frombuffer(b,dtype='<f4',count=n*2,offset=8+24*n).reshape(-1,2),np.frombuffer(b,dtype='<u4',offset=8+32*n).reshape(-1,3)
cars=['hilux','isuzu2','hiace','jimnyja','rosa','isuzu','scania-semi'];tri=[0,0]
for car in cars:
 for k,l in enumerate(('near','far')):
  p,n,u,f=W['read'](D/W['source'](car,l));tag=tags(meta,car,l);p0,n0,u0,f0=barray(subprocess.check_output(['git','show',base+':dist/'+str(W['source'](car,l))]));t0=tags(old,car,l)
  # Exact existing rolling geometry, tire contact patch and assignment retained.
  assert np.array_equal(p[tag>0],p0[t0>0]),(car,l)
  assert np.array_equal(n[tag>0],n0[t0>0]) and np.array_equal(u[tag>0],u0[t0>0]) and np.array_equal(tag[tag>0],t0[t0>0])
  assert meta[car]['axes']==old[car]['axes']
  mask=(tag==0)&(u[:,0]<-.5)&(u[:,1]>.7);h=p[mask];assert len(h)>100 and h[:,1].min()>.15;assert (mask[f]==mask[f[:,0,None]]).all()
  for i,(y,z,r,_) in enumerate(meta[car]['axes']):
   track=W['styles'][car][2][i]
   for sign in (-1,1):
    center=np.array([sign*track,y,z]);dist=np.linalg.norm(h-center,axis=1).min();assert dist<r*.22+.02,(car,l,i,sign,dist)
  tri[k]+=int(mask[f].all(1).sum())
  if car=='scania-semi':
   glass=(u[:,0]>1.05)&(u[:,0]<1.24);assert glass.sum()>35 and (tag[glass]==0).all()
   front=glass&(u[:,0]<1.15);assert np.ptp(p[front,0])>1.5 and np.ptp(p[front,1])>.55 and p[front,2].min()>7.5
   # stay within original windshield frame envelope, no floating panes
   assert p[front,2].max()<7.78
  print(car,l,'original wheels exact; static hardware',int(mask[f].all(1).sum()),'triangles, hub attachment and ground clearance PASS')
print('Total added static chassis triangles',tri)
