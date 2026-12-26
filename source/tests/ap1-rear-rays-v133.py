"""Check actual full-car native geometry at the two rear corner sightlines.
The camera coordinates match the low-rear view from ap1-final-v133.cjs."""
import numpy as np,sys,json
s=json.load(open(sys.argv[1]+'/scene.json'));cam=s['cams'][0]
o=np.array(cam['from']);f=np.array(cam['target'])-o;f/=np.linalg.norm(f);r=np.cross(f,[0,1,0]);r/=np.linalg.norm(r);u=np.cross(r,f)
data=[(b,np.fromfile(b['file'],np.float32).reshape(-1,15)[:,:3].reshape(-1,3,3)) for b in s['batches']]
bad=[];n=0
for px in [196,201,206,211,689,694,699,704]:
 for py in [292,297,302,307,312,317]:
  d=f+r*(px/900*2-1)*np.tan(np.deg2rad(21))*900/475+u*(1-py/475*2)*np.tan(np.deg2rad(21));d/=np.linalg.norm(d)
  hit=(np.inf,None)
  for b,P in data:
   A=P[:,0];E=P[:,1]-A;F=P[:,2]-A;H=np.cross(d,F);det=np.sum(E*H,1);inv=np.divide(1,det,out=np.zeros_like(det),where=abs(det)>1e-8);S=o-A;t=np.sum(S*H,1)*inv;Q=np.cross(S,E);v=np.sum(d*Q,1)*inv;l=np.sum(F*Q,1)*inv;mask=(abs(det)>1e-8)&(t>=0)&(v>=0)&(t+v<=1)&(l>0)
   if np.any(mask):
    l0=float(np.min(l[mask]))
    if l0<hit[0]:hit=(l0,b['name'])
  n+=1
  if hit[1] and hit[1].startswith('Fitted closed interior wheelhouses'):bad.append((px,py,hit))
print(n,'rear corner rays, cabin liner visible',len(bad))
assert not bad,bad
