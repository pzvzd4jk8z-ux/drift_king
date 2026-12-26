"""Generate seamless dirt/vegetation and individually pinnate frond texture cells.
The input asphalt and forest litter are existing photo-based game assets.
"""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter
import numpy as np, math, random
from scipy.ndimage import gaussian_filter, distance_transform_edt
root=Path(__file__).resolve().parents[1]/'dist';out=root/'realism91';out.mkdir(exist_ok=True)
rng=np.random.default_rng(91051);r=random.Random(91051)
def photo(name,n):
 im=Image.open(root/name).convert('RGB');w,h=im.size
 a=np.asarray(im.resize((n,n),Image.Resampling.LANCZOS),dtype=np.float32);return a
def periodic(n,terms):
 yy,xx=np.mgrid[0:n,0:n];a=xx*2*np.pi/n;b=yy*2*np.pi/n
 result=np.zeros((n,n),np.float32)
 for k,f in enumerate(terms):
  fx,fy,amp=f;result+=np.sin(a*fx+b*fy+r.uniform(0,math.tau))*amp
 return result
def save(arr,name,q=94):Image.fromarray(np.uint8(np.clip(arr,0,255))).save(out/name,quality=q,method=5)
def mix(a,b,w):return a*(1-w[...,None])+b*w[...,None]
# Isotropic random aggregate and mineral fines: no banded patterns or repeated
# rectangular patch edges. Seamless texture noise is convolved with wrap.
def field(n,sigma,amp):
 a=gaussian_filter(rng.normal(0,1,(n,n)),sigma,mode='wrap')
 return a/max(a.std(),.00001)*amp
n=1536
# photo microdetail at fine scale; subtract broad directional lighting from source
src=Image.open(root/'realism65/parking-asphalt.jpg').convert('RGB').resize((384,384),Image.Resampling.LANCZOS)
p=np.asarray(src,dtype=np.float32);p=p-gaussian_filter(p,(8,8,0),mode='wrap')
detail=np.tile(p,(4,4,1));weather=field(n,56,1.9)+field(n,18,1.5)+field(n,5,1.4)+field(n,.7,3.8)
a=np.array([86,85,82])+detail*.8+weather[...,None]+rng.normal(0,1.8,(n,n,1))
save(a,'weathered-asphalt.webp')
n=768
noise=field(n,26,4)+field(n,6,6)+field(n,1.4,8)+field(n,.4,8)
agg=np.array([109,103,91])+noise[...,None]
im=Image.fromarray(np.uint8(np.clip(agg,0,255)));draw=ImageDraw.Draw(im)
for _ in range(11000):
 x,y=r.randrange(n),r.randrange(n);rr=r.uniform(.6,5.5);v=r.randint(70,167);c=(v,min(255,v+1),max(0,v-8))
 pts=[(x+rr*math.cos(j*math.tau/5+r.uniform(-.3,.3)),y+rr*math.sin(j*math.tau/5+r.uniform(-.3,.3))) for j in range(5)]
 draw.polygon(pts,fill=c)
 if rr>3:draw.line([pts[1],pts[2]],fill=(max(v-21,0),max(v-20,0),max(v-26,0)),width=1)
im.save(out/'pothole-aggregate.webp',quality=95,method=5)
# Continuous cover mask matches JS noroGroundCover91 and THREE's flipped V.
n=1536;yy,xx=np.mgrid[0:n,0:n];u=xx*math.tau/n;v=-yy*math.tau/n
cover=.52+.21*np.sin(u+1.15*np.sin(v))+.15*np.cos(v*2+.65*np.sin(u*2))+.10*np.sin(2*u+v+1.2)+.07*np.cos(3*u-2*v+.15)
mask=np.clip((cover-.325)/.12,0,1);mask=mask*mask*(3-2*mask)
floor=Image.open(root/'realism81/forest-floor.jpg').convert('RGB').resize((256,256),Image.Resampling.LANCZOS)
base=np.tile(np.asarray(floor,dtype=np.float32),(6,6,1));var=periodic(n,[(2,1,10),(3,-4,7),(9,9,5),(21,19,3)])
gre=np.array([.97,1.01,.92])*base+np.array([1,1,-1])+var[...,None]*.37
# Dark green foliage fragments plus the user's open, weathered sandy/clay soil.
sand=np.tile(np.asarray(Image.open(root/'realism65/parking-asphalt.jpg').convert('RGB').resize((384,384)),dtype=np.float32),(4,4,1))
sand= np.array([139,122,98])+(sand-gaussian_filter(sand,(9,9,0),mode='wrap'))*.8+(field(n,23,5)+field(n,4,4)+field(n,.7,6))[...,None];clay=np.array([.94,.89,.79])*sand
cmask=(np.sin(u*3+v*2+np.sin(v*3))*.5+.5)
dirt=mix(sand,clay,cmask*.65)
small=field(n,.65,2.4)+field(n,3,1.9)
result=mix(dirt,gre,mask)+small[...,None]
save(result,'forest-earth.webp');print('mask logical vegetated area:',float((cover>.39).mean()),'blend mean:',float(mask.mean()))
# A fixed frond cell has distinct, separately lobed pinnae and a central rachis.
# Each individual frond is later bent into a 3D blade; no full-plant billboards.
W,H=2048,1024;atlas=Image.new('RGBA',(W,H))
for typ in range(4):
 cw=W//4;cell=Image.new('RGBA',(cw,H));d=ImageDraw.Draw(cell);cx=cw*.5
 tones=[(108,135,80),(90,120,67),(116,137,78),(102,124,75)]
 for side in (-1,1):
  count=[21,16,24,13][typ]
  for j in range(count):
   t=(j+.45)/count;y=H*(.95-.85*t);center=cx+math.sin(t*3)*cw*.025
   span=(.12+.88*math.sin(math.pi*t)**.68)*(1-.35*t)*cw*.47
   span*=r.uniform(.88,1.08);thick=H/count*(.33 if typ!=3 else .48)
   tx=center+side*span;ty=y-H*(.021+.025*t)
   # jagged leaflet, defined by midrib with independently cut leaflet edges
   pts=[(center,y)]
   for k in range(1,9):
    f=k/9;off=thick*math.sin(math.pi*f)**.65*(1+(.14 if k%2 else -.15))
    pts.append((center+(tx-center)*f,y+(ty-y)*f-off))
   pts.append((tx,ty))
   for k in range(8,0,-1):
    f=k/9;off=thick*math.sin(math.pi*f)**.74*(1+(.12 if k%2 else -.12))
    pts.append((center+(tx-center)*f,y+(ty-y)*f+off))
   base=tones[typ];jitter=r.randint(-11,11);c=tuple(max(0,min(255,v+jitter)) for v in base)
   d.polygon(pts,fill=(*c,255));d.line([(center,y),(tx,ty)],fill=(*[min(255,v+14) for v in c],255),width=2)
   for k in range(1,5):
    f=k/6;mx=center+(tx-center)*f;my=y+(ty-y)*f;le=thick*math.sin(math.pi*f)*.73;shade=tuple(min(255,v+5) for v in c);d.line([(mx,my),(mx+side*span*.07,my-le),(mx,my),(mx+side*span*.075,my+le)],fill=(*shade,255),width=1)
 d.line([(cx,H*.985),(cx+math.sin(3)*cw*.025,H*.07)],fill=(130,139,73,255),width=5)
 # subtle tip pinnae, actual texture retains alpha; use full cell with margin
 d.polygon([(cx,H*.11),(cx-9,H*.075),(cx+2,H*.035),(cx+11,H*.078)],fill=(116,147,72,255))
 atlas.alpha_composite(cell,(typ*cw,0))
a=np.array(atlas);opaque=a[:,:,3]>0;ind=distance_transform_edt(~opaque,return_distances=False,return_indices=True);a[~opaque,:3]=a[ind[0][~opaque],ind[1][~opaque],:3];noise=rng.normal(0,1.8,(H,W,1));a[:,:,:3]=np.clip(a[:,:,:3].astype(float)+noise,0,255).astype('uint8');Image.fromarray(a).save(out/'fern-fronds.png',optimize=True)
