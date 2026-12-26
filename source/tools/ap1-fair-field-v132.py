"""Fit a symmetric smooth front-wing section field from the real prepared AP1
mesh. Input is the expanded triangles from tests/ap1-body-v132.cjs, before
the wheel trim. Coordinates are physical metres, no reference donor model."""
import sys,json,numpy as np
from scipy.ndimage import gaussian_filter,median_filter
from scipy.interpolate import PchipInterpolator
folder=sys.argv[1]
s=json.load(open(folder+'/scene.json'))
p=np.fromfile(s['batches'][0]['file'],np.float32).reshape(-1,15)[:,:3].reshape(-1,3,3).astype(float)
# Angular sections around the shoulder's local horizontal axis.
Z0=-1.92 if '--rear' in sys.argv else .42; DZ=.025; NZ=53; A0=-1.05; DA=.045; NA=60
rad=np.hypot(abs(p[:,:,0])-.40,p[:,:,1]-.48);ang=np.arctan2(p[:,:,1]-.48,abs(p[:,:,0])-.40)
gr=np.full((2,NZ,NA),np.nan)
for xyz,R,A in zip(p,rad,ang):
 z=xyz[:,2];x=xyz[:,0]
 if min(z)>Z0+DZ*(NZ-1) or max(z)<Z0 or np.min(R)<.11 or min(abs(x))<.39 or (min(x)<0<max(x)):continue
 # The ray on a narrow projected cell is equivalent to interpolating
 # radial depth over the actual triangle's angular span.
 a0=max(0,int(np.floor((min(A)-A0)/DA)));a1=min(NA-1,int(np.ceil((max(A)-A0)/DA)))
 z0=max(0,int(np.floor((min(z)-Z0)/DZ)));z1=min(NZ-1,int(np.ceil((max(z)-Z0)/DZ)))
 if a1<a0 or z1<z0 or (a1-a0)*(z1-z0)>600:continue
 den=(A[1]-A[2])*(z[0]-z[2])+(z[2]-z[1])*(A[0]-A[2])
 if abs(den)<1e-10:continue
 zz,aa=np.meshgrid(Z0+DZ*np.arange(z0,z1+1),A0+DA*np.arange(a0,a1+1),indexing='ij')
 w=((A[1]-A[2])*(zz-z[2])+(z[2]-z[1])*(aa-A[2]))/den
 v=((A[2]-A[0])*(zz-z[2])+(z[0]-z[2])*(aa-A[2]))/den
 m=(w>=-.002)&(v>=-.002)&(w+v<=1.002)
 out=gr[int(x[0]<0),z0:z1+1,a0:a1+1];est=w*R[0]+v*R[1]+(1-w-v)*R[2]
 out[m]=np.fmax(out[m],est[m])
# Exterior radial range: reject inner liners and leftover scan fragments.
gr[(gr<.285)|(gr>.61)]=np.nan
# Average left and right from the genuine Honda scan. Nearest exposed
# edge of the tire hole is masked, not used as a surface sample.
with np.errstate(invalid='ignore'):
  count=np.isfinite(gr).sum(0);mut=np.nansum(gr,axis=0)/np.maximum(count,1)
  mut[count==0]=np.nan
# Longitudinal interpolation through the wheel aperture uses the shoulder
# on either side. Use shape-preserving cubic, not nearest-neighbour steps.
interp=mut.copy();z=np.arange(NZ)
for a in range(NA):
 v=interp[:,a];ok=np.isfinite(v)
 if ok.sum()>3:
  interp[:,a]=PchipInterpolator(z[ok],v[ok],extrapolate=False)(np.clip(z,z[ok][0],z[ok][-1]))
for i in range(NZ):
 v=interp[i];ok=np.isfinite(v)
 if ok.sum()>2:interp[i]=np.interp(np.arange(NA),np.flatnonzero(ok),v[ok])
interp=np.nan_to_num(interp,nan=.39)
# Smooth dents in both directions. The original gradual taper and the
# broad outer shoulder remain, but local folded scan facets disappear.
med=median_filter(interp,size=(3,3));fair=gaussian_filter(med,sigma=(1.8,1.8),mode='nearest')
# Preserve enough of the long hood curve, not every raw dent.
print('measured',count.sum(),'cells',np.isfinite(mut).sum(),'range mm',fair.min()*1000,fair.max()*1000)
out=dict(z0=Z0,dz=DZ,nz=NZ,a0=A0,da=DA,na=NA,R=np.round(fair*10000).astype(int).ravel().tolist())
json.dump(out,open(sys.argv[2],'w'),separators=(',',':'))
