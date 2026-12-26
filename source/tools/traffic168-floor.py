"""Recess false low flat underbody closures that obscured new wheel hardware.
Original visible sill/bumper and wheel positions remain unchanged. Continuous
coordinate transform on source vertices, no cutting holes through the cabin."""
from pathlib import Path
import numpy as np,runpy,json,base64
W=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')));D=W['D'];ip=D/'index.html';s=ip.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
# core raised floor height, interior width, outer body edge, end range
profiles={'isuzu2':(.57,.60,.84,2.14,2.53),'rosa':(.62,.67,1.015,2.96,3.44),
 'jimnyja':(.445,.43,.70,1.31,1.60),'hiace':(.515,.52,.78,1.85,2.30)}
def ss(a,b,v):u=np.clip((v-a)/(b-a),0,1);return u*u*(3-2*u)
def morph(p,n):
 p=p.copy();target,inside,outside,z0,z1=profiles[n];x,y,z=p.T
 # Lower closing sheet only; smoothly transition to unchanged rocker,
 # bumper, floor edge and upright wheelhouse wall. No wheel movement.
 w=(1-ss(inside,outside,abs(x)))*(1-ss(z0,z1,abs(z)))*(1-ss(target-.025,target+.10,y))
 p[:,1]+=np.maximum(0,target-y)*w*.88;return p
def main():
 for n in profiles:
  for lod in ('near','far'):
   p,no,uv,f=W['read'](D/W['source'](n,lod));r=base64.b64decode(meta[n]['lod'][lod]);tag=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);sel=(tag==0)&(uv[:,0]>=0)&(p[:,1]<profiles[n][0])&(abs(p[:,0])<profiles[n][2])&(abs(p[:,2])<profiles[n][-1])
   P=p[sel];new=morph(P,n);dy=new[:,1]-P[:,1];d=.0003
   J=np.stack([(morph(P+np.eye(3)[i]*d,n)-morph(P-np.eye(3)[i]*d,n))/(2*d) for i in range(3)],axis=-1);inv=np.linalg.pinv(J.astype(np.float64));normal=np.einsum('bi,bij->bj',no[sel],inv);normal/=np.maximum(np.linalg.norm(normal,axis=1,keepdims=True),1e-8)
   # Exactly flat inputs can give singular derivative when lifted to floor;
   # preserve their authored normal if numerical derivative is degenerate.
   bad=np.linalg.norm(normal,axis=1)<.25;normal[bad]=no[sel][bad]
   moved=dy>1e-5;inds=np.flatnonzero(sel)[moved];p[inds]=new[moved];no[inds]=normal[moved]
   W['write'](n,lod,p,no,uv,f);print(n,lod,len(inds),'interior lower sheet vertices recessed',round(float(dy.max()),3),'m')
if __name__=='__main__':main()
