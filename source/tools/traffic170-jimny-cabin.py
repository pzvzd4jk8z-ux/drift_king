"""Widen the JA11 cabin, windshield, doors and roof as one continuous
transverse correction based on the manufacturer's HC/HA front and rear
views. Preserve fender/rocker shape, axles, actual rolling wheels, chassis,
spare, length and height. Both LODs use the same deformation and Jacobian
normals; no scaled entire vehicle or mismatched glass gaps.
"""
from pathlib import Path
import numpy as np,runpy,json,base64
W=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')));D=W['D'];s=(D/'index.html').read_text();md=json.loads(s.split('const WHEEL69=',1)[1].split(';\n',1)[0])
def ss(a,b,v):
 t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
def morph(p):
 p=p.copy();x,y,z=p.T
 # 40 mm per side at roof; continuous ~22 mm per side at the belt
 # and upper door. Smoothly blend to hood/front fenders/lower sills.
 gain=.040*ss(.82,1.055,y)*(.55+.45*ss(1.05,1.62,y))
 gain*=ss(-1.51,-1.44,z)*(1-ss(.56,.84,z))
 # Full-width roof rail, slight taper for mirror mount.
 gain*=np.minimum(abs(x)/.598,1)
 p[:,0]+=np.sign(x)*gain
 return p
def main():
 for lod in ('near','far'):
  path=D/W['source']('jimnyja',lod);p,n,u,f=W['read'](path)
  r=base64.b64decode(md['jimnyja']['lod'][lod]);tag=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2])
  tile=np.floor(u[:,0]*6)+6*np.floor((1-u[:,1])*3)
  # Original wheel & static running gear retained bit-exact; full-size spare
  # still circular, not stretched into an oval.
  sel=(tag==0)&(u[:,0]>=0)&(~np.isin(tile,[14,15]))&(p[:,1]>.82)&(p[:,2]>-1.51)&(p[:,2]<.84)
  P=p[sel];Q=morph(P);dis=np.abs(Q[:,0]-P[:,0]);moved=dis>1e-6;inds=np.flatnonzero(sel)[moved];d=.0004
  J=np.stack([(morph(P+np.eye(3)[i]*d)-morph(P-np.eye(3)[i]*d))/(2*d) for i in range(3)],axis=-1)
  inv=np.linalg.pinv(J.astype(np.float64));N=np.einsum('bi,bij->bj',n[sel],inv);N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-10)
  p[inds]=Q[moved];n[inds]=N[moved];W['write']('jimnyja',lod,p,n,u,f)
  print(lod,len(inds),'cabin vertices widened; per-side max',round(float(dis.max()),3),'m')
if __name__=='__main__':main()
