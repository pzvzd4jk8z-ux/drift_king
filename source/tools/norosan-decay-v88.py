from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy import ndimage
from scipy.spatial import Voronoi
import random, math
root=Path(__file__).resolve().parents[1]/'dist';out=root/'realism88';out.mkdir(exist_ok=True)
rng=np.random.default_rng(8826);r=random.Random(8826)
def noise(n,k):
 a=rng.random((k,k)).astype('float32');return np.asarray(Image.fromarray(a,'F').resize((n,n),Image.Resampling.BICUBIC))
def blend(a,b,mask):
 m=np.asarray(mask,dtype='float32')[...,None];return a*(1-m)+np.array(b,dtype='float32')*m
n=2048
base0=np.asarray(Image.open(root/'realism65/parking-asphalt.jpg').convert('RGB'),dtype='float32')
base=np.tile(base0,(4,4,1));weather=noise(n,12);fine=noise(n,150);low=noise(n,7)
base=base*.96+(weather[...,None]-.50)*12+(fine[...,None]-.5)*11+(low[...,None]-.5)*5
# Severe age patches: branching alligator fractures, each independently generated
# via a random planar Voronoi crack field, varied density and partial earth infill.
mask=Image.new('L',(n,n));d=ImageDraw.Draw(mask)
core=Image.new('L',(n,n));dc=ImageDraw.Draw(core)
def crack(points,width):
 xy=[(int(x),int(y)) for x,y in points];d.line(xy,fill=160,width=max(2,width+4),joint='curve');dc.line(xy,fill=255,width=width,joint='curve')
def branch(start,ang,length,width,steps=12,depth=1):
 x,y=start;pts=[(x,y)]
 for k in range(steps):
  a=ang+r.uniform(-.7,.7);l=length/steps*r.uniform(.65,1.35);x+=math.cos(a)*l;y+=math.sin(a)*l;pts.append((x,y))
  if depth and k in (3,7) and r.random()<.78: branch((x,y),a+r.choice([-1,1])*r.uniform(.56,1.24),length*r.uniform(.13,.33),max(2,width-1),5,0)
 crack(pts,width)
for k in range(39):
 x,y=r.uniform(-70,n+70),r.uniform(-70,n+70);branch((x,y),r.uniform(0,math.tau),r.uniform(80,380),r.randint(2,6),r.randint(12,22))
# Alligator cracking is a noisy local Voronoi network, not star-shaped
# spokes or geometric outlines. Jagged, incomplete edges in degraded patches.
for _ in range(14):
 cx,cy=r.uniform(75,n-75),r.uniform(75,n-75);rad=r.uniform(65,150)
 points=np.array([[cx+r.uniform(-rad,rad),cy+r.uniform(-rad,rad)] for i in range(r.randint(12,28))])
 vor=Voronoi(points)
 for ridge in vor.ridge_vertices:
  if len(ridge)!=2 or min(ridge)<0 or r.random()<.14:continue
  p0,p1=vor.vertices[ridge]
  if max(np.linalg.norm(p0-[cx,cy]),np.linalg.norm(p1-[cx,cy]))>rad*1.03:continue
  delta=p1-p0;length=np.linalg.norm(delta)
  if length<4 or length>rad*1.25:continue
  norm=np.array([-delta[1],delta[0]])/length
  pts=[p0]
  for j in range(1,5):pts.append(p0+delta*(j/5)+norm*r.uniform(-3.1,3.1))
  pts.append(p1)
  crack(pts,r.randint(2,5))
ed=np.asarray(mask.filter(ImageFilter.GaussianBlur(2.1)),dtype='float32')/255
cr=np.asarray(core,dtype='float32')/255
base=blend(base,[105,101,93],ed*.35)
base=blend(base,[30,31,27],cr*(.69+.22*fine))
moss=(ndimage.maximum_filter(cr,size=7)*np.clip((weather-.47)*4,0,.8)*np.clip((fine-.25)*2,0,1))
base=blend(base,[77,83,45],moss*.62)
# irregular areas of dirt/old repair instead of perfect rectangular patches
mud=np.clip((low-.61)*2.5,0,.35)*np.clip((weather-.32)*1.6,0,.8)
base=blend(base,[90,81,66],mud*.70)
# Blend the outermost tile pixels to the same neutral photo average so repeated world UVs do not form square seams.
coord=np.arange(n);edge=np.minimum(np.minimum(coord,n-1-coord)[:,None],np.minimum(coord,n-1-coord)[None,:]);fade=np.clip(edge/39,0,1);base=blend(base,[90,90,88],(1-fade)*.55)
Image.fromarray(np.uint8(np.clip(base,0,255))).save(out/'cracked-asphalt.webp',quality=94,method=6)
# Real photo base from previous build, with damp moss/lichen growing in patches,
# accumulated dirt at the base and water runoff from slab seams.
n=1024
con=np.asarray(Image.open(root/'realism65/concrete.jpg').convert('RGB').resize((n,n),Image.Resampling.BICUBIC),dtype='float32')
fine=noise(n,120);b=noise(n,25);a=noise(n,7);Y=np.arange(n)[:,None]/n
m=np.clip((a*.55+b*.30+fine*.15-.42)*3,0,.85)*(.4+.6*Y)
con=blend(con,[74,88,49],m);con=blend(con,[50,56,40],np.clip((b*.7+fine*.3-.68)*2.5,0,.38)*(.35+.65*Y))
streak=noise(n,96).mean(0)[None,:];streak=np.clip((streak-.49)*2.4,0,.1)*(.35+.65*Y)
con=blend(con,[57,52,43],streak)
# crumbling edges and small cracks on weathered concrete
img=Image.fromarray(np.uint8(np.clip(con,0,255)));draw=ImageDraw.Draw(img)
for k in range(35):
 x,y=r.uniform(0,n),r.uniform(0,n);pts=[(x,y)]
 for j in range(r.randint(3,8)):
  x+=r.uniform(-14,14);y+=r.uniform(3,27);pts.append((x,y))
 draw.line(pts,fill=(59,56,45),width=r.randint(1,3))
img.save(out/'moss-concrete.webp',quality=94,method=6)
# Galvanized guardrail with patchy oxidization and rust around seam/dents.
n=512;a=noise(n,9);b=noise(n,48);f=noise(n,125)
metal=np.zeros((n,n,3),dtype='float32')+np.array([152,151,143]);metal+=(f[...,None]-.5)*28
rust=np.clip((a*.59+b*.27+f*.14-.48)*2.2,0,.72)
metal=blend(metal,[119,80,54],rust)
metal=blend(metal,[91,88,77],np.clip((b-.63)*2.1,0,.29))
Image.fromarray(np.uint8(np.clip(metal,0,255))).save(out/'rusted-armco.webp',quality=95,method=6)
