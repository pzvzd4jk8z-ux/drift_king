"""One 2K seamless diffuse map built from CC0 road/material sources.
Micro-detail: Poly Haven asphalt_02; branching crack albedo, AO and height:
ambientCG Asphalt021; green colonies: ambientCG Moss002.
All are actual asset maps, not rendered sphere previews. References in .md.
"""
from pathlib import Path
import math, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, maximum_filter
from scipy.spatial import cKDTree
ROOT=Path(__file__).resolve().parents[1];SRC=ROOT/'tools/reference92';OUT=ROOT/'dist/realism92';OUT.mkdir(exist_ok=True)
N=2048; rng=np.random.default_rng(92173)
yy,xx=np.mgrid[0:N,0:N].astype('float32')
def field(k,scale=1,blur=.8):
 # Periodic multiscale fields; samples across the tile seam are continuous.
 a=rng.random((k,k)).astype('float32')
 a=gaussian_filter(a,blur,mode='wrap')
 c=map_coordinates(a,[yy*k/N,xx*k/N],order=3,mode='grid-wrap',prefilter=True)
 return ((c-c.mean())/max(c.std(),1e-5)*scale).astype('float32')
def smooth(x,l,h):
 t=np.clip((x-l)/(h-l),0,1);return t*t*(3-2*t)
def mix(a,b,t):return a*(1-t[...,None])+b*t[...,None]
def read(n,gray=False):
 return np.asarray(Image.open(SRC/n).convert('L' if gray else 'RGB'),np.float32)
def sample(arr,u,v):
 m=arr.shape[0]
 if arr.ndim==2:return map_coordinates(arr,[v*m,u*m],order=1,mode='grid-wrap',prefilter=False)
 return np.stack([map_coordinates(arr[:,:,i],[v*m,u*m],order=1,mode='grid-wrap',prefilter=False) for i in range(3)],-1)
def coords(k,warp_u,warp_v,rot=0):
 u=xx*k/N+warp_u;v=yy*k/N+warp_v
 if rot==1:u,v=-v+.31,u+.19
 if rot==2:u,v=-u+.58,-v+.42
 return u%1,v%1
# Coarse severity in broad irregular patches, not an all-over uniform grid.
severity=.63+field(7,.20)+field(17,.08)+field(32,.045)
damp=.52+field(6,.23)+field(16,.13)+field(42,.06)
wu=field(5,.12)+field(17,.022);wv=field(6,.12)+field(19,.021)
# Photo-based long thermal/meandering cracks: two non-aligned samples blended
# by slowly varying masks. No single strip runs unchanged around the circuit.
photo=read('asphalt-photo.jpg')
u,v=coords(6,wu*.55,wv*.55);a=sample(photo,u,v)
u,v=coords(5,wv*.65,wu*.65,1);b=sample(photo,u,v)
base=mix(a,b,smooth(.5+field(9,.33)+field(25,.12),.20,.74))
# Original crack material: combine two scales with independently warped
# placement. Ambient occlusion/height maps reveal genuine microrelief detail.
sourceC=read('fractured-color.jpg');sourceA=read('fractured-ao.jpg',True)/255
sourceH=read('fractured-height.jpg',True)/255
u,v=coords(4,wu,wv,1);fc=sample(sourceC,u,v);fa=sample(sourceA,u,v);fh=sample(sourceH,u,v)
u2,v2=coords(8,wv*.83,wu*.83,2);fc2=sample(sourceC,u2,v2);fa2=sample(sourceA,u2,v2);fh2=sample(sourceH,u2,v2)
fine_mask=smooth(severity,.67,.91)
fracture=mix(fc,fc2,fine_mask);ao=fa*(1-fine_mask)+fa2*fine_mask;height=fh*(1-fine_mask)+fh2*fine_mask
# Narrow open fissures and depth, with slight spalled shoulders. Use the
# asset's cavity information, rather than picking arbitrary black pixels.
local=gaussian_filter(height,4,mode='wrap')
fissure=np.clip((.86-ao)*3.1+(local-height)*.72,0,1)
fissure=np.maximum(fissure, maximum_filter(fissure,size=3,mode='wrap')*.53)
wear=smooth(severity,.31,.62)
base=mix(base,fracture,wear*.90)
base=mix(base,np.array([31,29,25],np.float32),fissure*wear*.84)
# A larger independent thermal/block fracture skeleton, distorted at several
# scales. Cells are irregular with occasional junctions and torn-out chips.
pts=[]
for j in range(13):
 for i in range(13):
  if rng.random()<.14:continue
  pts.append(((i+.5+rng.uniform(-.43,.43))*N/13%N,(j+.5+rng.uniform(-.43,.43))*N/13%N))
  if rng.random()<.19:pts.append(((i+.2+rng.uniform(-.3,.3))*N/13%N,(j+.8+rng.uniform(-.3,.3))*N/13%N))
pts=np.asarray(pts,np.float32);tree=cKDTree(pts,boxsize=N)
warpX=(xx+field(12,26)+field(35,9)+field(87,3.8)+field(180,1.1))%N
warpY=(yy+field(12,25)+field(37,8)+field(92,3.4)+field(181,1.1))%N
dist=np.empty((N,N),np.float32)
for y in range(0,N,128):
 q=np.stack((warpX[y:y+128],warpY[y:y+128]),-1)
 d,ix=tree.query(q,k=2,workers=2)
 p0,p1=pts[ix[:,:,0]],pts[ix[:,:,1]]
 dif=(p1-p0+N/2)%N-N/2;sep=np.maximum(np.linalg.norm(dif,axis=-1),1)
 dist[y:y+128]=np.abs(d[:,:,1]**2-d[:,:,0]**2)/(2*sep)
# Width and strength are uneven: large fractures 2-7 cm; finer later cracks
# end into them. Aggregate on the shoulders is brighter, not a pure black line.
rough=field(90,1.2)+field(225,.72);width=np.clip(.75+severity*1.0+field(40,.74)+rough*.72,.45,2.9)
network=smooth(severity+field(13,.18),.70,1.05)*smooth(.58+field(48,.2)+field(120,.12),.36,.63)
core=(1-smooth(dist,width*.44,width+1.1))*network
lip=(smooth(dist,width*.6,width+1.8)*(1-smooth(dist,width+1.8,width+4.0)))*network
base=mix(base,np.array([39,36,31],np.float32),core*.61)
base=mix(base,np.array([119,116,107],np.float32),lip*.14)
# Low relief is baked, so no additional texture lookup during mobile driving.
dip=gaussian_filter(np.maximum(core,fissure*wear),1.0,mode='wrap')
relief=np.clip((np.roll(dip,2,axis=0)-np.roll(dip,-2,axis=0))*.23+(np.roll(dip,1,axis=1)-np.roll(dip,-1,axis=1))*.12,-.16,.13)
base*=1+relief[...,None]
# Local spalling and crumbling asphalt taken from a CC0 photogrammetry
# scan (AsphaltDamage001, 1.2 m). Feather irregularly into existing material,
# so there are no square decal borders and no artificial painted potholes.
sp=read('spalled-photo.jpg');op=read('spalled-opacity.jpg',True)/255
for j in range(25):
 cx,cy=rng.integers(0,N,size=2);size=int(rng.uniform(100,185));half=size//2
 Y,X=np.mgrid[-half:size-half,-half:size-half].astype('float32');rot=rng.uniform(0,math.tau);c=math.cos(rot);ss=math.sin(rot)
 U=(X*c-Y*ss)/size+.5;V=(X*ss+Y*c)/size+.5
 inside=(U>0)&(U<1)&(V>0)&(V<1)
 alpha=sample(op,np.clip(U,0,.999),np.clip(V,0,.999))*inside
 rad=np.sqrt((X/(size*.46))**2+(Y/(size*.43))**2)
 alpha*=1-smooth(rad,.45,.97)
 tex=sample(sp,np.clip(U,0,.999),np.clip(V,0,.999))
 tex=tex*.70
 ix=(np.arange(cx-half,cx+size-half)%N);iy=(np.arange(cy-half,cy+size-half)%N)
 old=base[np.ix_(iy,ix)];base[np.ix_(iy,ix)]=mix(old,tex,alpha*.50)
# The photograph of worn asphalt has fine leaf litter and dirt grains.
worn=read('worn-photo.jpg');u,v=coords(7,wu*.4,wv*.4,2);litter=sample(worn,u,v);
litter=litter*.89+np.array([14,12,8]);base=mix(base,litter,smooth(damp+field(28,.12),.91,1.15)*.27)
# Moss colonisation follows damp fissures and a few irregular mats, not a
# green paint applied to the entire track. Actual moss albedo, fine grains.
moss=read('moss.jpg');u,v=coords(29,wu*.4,wv*.4,2);mc=sample(moss,u,v)
mc=mix(mc,mc.mean(2)[...,None]*np.ones(3),np.full((N,N),.20,np.float32))
mc=mc*np.array([1.04,.99,1.10])+np.array([3,1,5])
colonies=smooth(damp+field(63,.14)+field(135,.11),.64,.94)
mossF=maximum_filter(fissure*wear,size=5,mode='wrap')*colonies
mossB=(1-smooth(dist,width*.60,width*2.1+2.6))*network*colonies
mat=smooth(damp+field(27,.14)+field(99,.16),1.04,1.30)*smooth(severity,.40,.65)
mossMask=np.clip(np.maximum(np.maximum(mossF*.92,mossB*.93),mat*.69),0,.91)
base=mix(base,mc,mossMask)
# Weathered mineral speckle and broad shading still need to read on a phone.
base+=field(52,1.4)[...,None];base=np.uint8(np.clip(base,0,255))
Image.fromarray(base).save(OUT/'cracked-moss-asphalt.webp',quality=95,method=6)
print({"fractured_region":float((wear>.4).mean()),"significant_crack_pixels":float((np.maximum(fissure*wear,core)>.32).mean()),"visible_moss_pixels":float((mossMask>.24).mean()),"resolution":N})
