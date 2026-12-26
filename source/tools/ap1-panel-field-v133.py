"""Reconstruct local paint surface data from the actual prepared AP1 shell.
Both sides measured; smooth fields exclude cavity surfaces and scan dropouts."""
import sys,json,numpy as np
from scipy.ndimage import gaussian_filter,median_filter
from scipy.interpolate import PchipInterpolator
folder=sys.argv[1]
P=np.fromfile(folder+'/verts.bin',np.float32).reshape(-1,3)
I=np.fromfile(folder+'/indices.bin',np.uint32).reshape(-1,3)
T=P[I].astype(float)
def field(axis,axis2,depth,a0,da,na,b0,db,nb,region):
 grid=np.full((2,na,nb),np.nan)
 for pts in T:
  if not region(pts):continue
  sg=int(pts[:,0].mean()<0)
  a=axis(pts);b=axis2(pts);r=depth(pts)
  den=(b[1]-b[2])*(a[0]-a[2])+(a[2]-a[1])*(b[0]-b[2])
  if abs(den)<1e-10:continue
  i0=max(0,int(np.floor((min(a)-a0)/da)));i1=min(na-1,int(np.ceil((max(a)-a0)/da)))
  j0=max(0,int(np.floor((min(b)-b0)/db)));j1=min(nb-1,int(np.ceil((max(b)-b0)/db)))
  if i1<i0 or j1<j0 or (i1-i0)*(j1-j0)>2000:continue
  aa,bb=np.meshgrid(a0+da*np.arange(i0,i1+1),b0+db*np.arange(j0,j1+1),indexing='ij')
  w=((b[1]-b[2])*(aa-a[2])+(a[2]-a[1])*(bb-b[2]))/den
  v=((b[2]-b[0])*(aa-a[2])+(a[0]-a[2])*(bb-b[2]))/den
  ok=(w>=-.002)&(v>=-.002)&(w+v<=1.002)
  out=grid[sg,i0:i1+1,j0:j1+1];est=w*r[0]+v*r[1]+(1-w-v)*r[2];out[ok]=np.fmax(out[ok],est[ok])
 count=np.isfinite(grid).sum(0);mixed=np.nansum(grid,axis=0)/np.maximum(1,count);mixed[count==0]=np.nan
 return mixed,count
# Side profile, excludes any interior vertices. Filling only missing/dented surface.
side,count=field(lambda p:p[:,1],lambda p:p[:,2],lambda p:abs(p[:,0]),.19,.014,57,-1.62,.022,151,lambda t: min(abs(t[:,0]))>.57 and max(t[:,1])>.18 and min(t[:,1])<.98 and min(t[:,2])<1.74 and max(t[:,2])>-1.64 and np.min(t[:,0])*np.max(t[:,0])>0)
# reject handle raw opening and lower quarter artifacts, and inboard liner hits
side[side<.65]=np.nan
Y=.19+.014*np.arange(57);Z=-1.62+.022*np.arange(151)
# replace both genuine wrecked scan handle holes with interpolation on the smooth surrounding skin.
for i,y in enumerate(Y):
 if .785<y<.88:
  for j,z in enumerate(Z):
   if -.67<z<-.29:side[i,j]=np.nan
def smooth(arr,sigma):
 f=arr.copy()
 for i in range(f.shape[0]):
  v=f[i];ok=np.isfinite(v)
  if ok.sum()>1:f[i]=np.interp(np.arange(len(v)),np.flatnonzero(ok),v[ok])
 for j in range(f.shape[1]):
  v=f[:,j];ok=np.isfinite(v)
  if ok.sum()>1:f[:,j]=np.interp(np.arange(len(v)),np.flatnonzero(ok),v[ok])
 f=np.nan_to_num(f,nan=float(np.nanmedian(arr)))
 return gaussian_filter(median_filter(f,size=(3,3)),sigma=sigma,mode='nearest')
sideF=smooth(side,(1.4,2.4))
rear,ct=field(lambda p:p[:,1],lambda p:abs(p[:,0]),lambda p:-p[:,2],.22,.012,47,.48,.008,48,lambda t: min(t[:,2])<-1.60 and max(t[:,2])<-1.45 and max(abs(t[:,0]))>.46 and min(t[:,1])<.80 and max(t[:,1])>.20)
rear[rear<1.58]=np.nan
width=[]
for row in rear:
 ok=np.flatnonzero(np.isfinite(row));width.append(.48+.008*ok[-1] if len(ok)>3 else np.nan)
width=np.array(width);o=np.isfinite(width);width=np.interp(np.arange(len(width)),np.flatnonzero(o),width[o]);width=gaussian_filter(width,1.8)
rearF=smooth(rear,(1.45,1.5))
def pack(arr,a0,da,b0,db):return dict(a0=a0,da=da,na=arr.shape[0],b0=b0,db=db,nb=arr.shape[1],R=np.round(arr*10000).astype(int).ravel().tolist())
out={'side':pack(sideF,.19,.014,-1.62,.022),'rear':pack(rearF,.22,.012,.48,.008),'width':np.round(width*10000).astype(int).tolist()}
print('door cells',np.isfinite(side).sum(),'rear cells',np.isfinite(rear).sum(),'rear width',width.min(),width.max())
json.dump(out,open(sys.argv[2],'w'),separators=(',',':'))
