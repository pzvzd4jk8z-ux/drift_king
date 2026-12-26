"""One shared atlas: distant branch textures plus individually authored leaf blades and twig swatches.
No external images; the branch cells are from the game's V82 leaf render. All UV slots match buildTree59."""
from PIL import Image,ImageDraw
from pathlib import Path
import numpy as np, math
root=Path(__file__).resolve().parents[1]/'dist'
old=Image.open(root/'realism82'/'branch-sprays.png').convert('RGBA')
atlas=Image.new('RGBA',(2048,2048));N=512
rng=np.random.default_rng(8325)
xx,yy=np.meshgrid(np.linspace(-1,1,N),np.linspace(1,0,N))
def leaf_image(k):
  t=np.clip((yy-.045)/.91,0,1);cx=.027*np.sin(t*np.pi*2.15+k)
  wave=1-.060*(.5+.5*np.cos(t*math.tau*13)) if k==0 else 1-.024*np.cos(t*math.tau*9)
  if k==0:
    shape=.89*np.sin(np.pi*t)**.77*(.98-.13*t)*wave
    base=np.array([126,97,46]);var=np.array([16,11,4])
  elif k==1:
    shape=.89*np.sin(np.pi*t)**.7; base=np.array([129,69,34]);var=np.array([13,9,4])
  elif k==2:
    shape=.86*np.sin(np.pi*t)**.88*(1-.28*t)*wave; base=np.array([62,89,44]);var=np.array([10,13,6])
  else:
    shape=.83*np.sin(np.pi*t)**.69*(1-.22*t)*wave; base=np.array([71,96,48]);var=np.array([10,12,6])
  if k==1:
    # Japanese maple palmate blade, the outline has small serrations along the seven lobes.
    pts=[(.5,.96),(.34,.79),(.14,.73),(.25,.58),(.045,.42),(.32,.43),(.23,.18),(.43,.34),(.50,.035),(.57,.34),(.77,.18),(.68,.43),(.955,.42),(.75,.58),(.86,.73),(.66,.79)]
    serr=[]
    for i,(x,y) in enumerate(pts):
      a,b=pts[(i+1)%len(pts)];serr.extend([(x,y),((x+a)*.5+(.5-(x+a)*.5)*.032,(y+b)*.5)])
    maskim=Image.new('L',(N,N));ImageDraw.Draw(maskim).polygon([(int(x*(N-1)),int(y*(N-1))) for x,y in serr],fill=255)
    mask=np.array(maskim).astype(float)/255
  else:
    edge=shape-np.abs(xx-cx);mask=np.clip((edge+.009)/.018,0,1)*((yy>.043)&(yy<.957))
  rel=(xx-cx)/np.maximum(.05,shape)
  noise=rng.normal(0,1,(N,N))
  # Natural leaf mottling, not a periodic stripe. Interpolate small random fields,
  # retaining speckles and different tiny brown/green patches along the surface.
  def field(size):
    z=rng.uniform(0,1,(size,size)).astype(np.float32)
    return np.asarray(Image.fromarray(z,mode='F').resize((N,N),Image.Resampling.BICUBIC))-.5
  mottling=field(8)*1.5+field(27)*.62+noise*.10
  shade=.83+.10*np.sin(np.pi*t)+.035*np.cos(rel*4)+.11*mottling-.055*np.clip(np.abs(rel),0,1)
  midrib=np.exp(-(rel/.035)**2)
  rgb=base[None,None,:]*shade[:,:,None]+mottling[:,:,None]*var[None,None,:]+midrib[:,:,None]*np.array([17,15,7])
  arr=np.empty((N,N,4),dtype=np.uint8);arr[:,:,:3]=np.clip(rgb,0,255).astype('uint8');arr[:,:,3]=np.round(mask*255).astype('uint8')
  out=Image.fromarray(arr,'RGBA');d=ImageDraw.Draw(out)
  # Thin anatomical secondary venation, no heavy line or artificial rim.
  if k==0:
    for v in [.22,.32,.43,.54,.66,.77]:
      x=.5;y=1-v
      for side in (-1,1):
        a=.37*(math.sin(v*math.pi)**.72)*side
        d.line([(x*N,y*N),((x+a*.52)*N,(y-.065)*N),((x+a)*N,(y-.13)*N)],fill=(130,109,66,235),width=2)
  elif k==1:
    for (x,y) in [(.15,.43),(.24,.22),(.50,.05),(.76,.22),(.85,.43)]:
      d.line([(.5*N,.86*N),((.5+x)*.5*N,(.86+y)*.5*N),(x*N,y*N)],fill=(153,96,50,235),width=2)
  # Never let a drawn vein paint outside the silhouette.
  out.putalpha(Image.fromarray(arr[:,:,3]));return out.resize((170,170),Image.Resampling.LANCZOS)
for k in range(4):
  top=k//2*1024;left=k%2*1024
  sprite=old.crop((left+17,top+17,left+1007,top+1007)).resize((832,832),Image.Resampling.LANCZOS)
  atlas.paste(sprite,(left+8,top+8));blade=leaf_image(k);atlas.paste(blade,(left+846,top+24))
  # A second blade silhouette wholly inside the inexpensive single-triangle UV.
  # From the game camera these smaller individual leaves still retain their shape.
  low=blade.resize((73,128),Image.Resampling.LANCZOS)
  atlas.paste(low,(left+846+48,top+326+27))
  # A separate opaque swatch for tiny twigs; its leaves are never rendered as cards.
  twig=Image.new('RGBA',(112,56),(73,54,39,255));td=ImageDraw.Draw(twig)
  for x in range(0,112,3):td.line((x,0,x+1,56),fill=(56+(x%5)*5,43+(x%4)*3,31,255),width=1)
  atlas.paste(twig,(left+864,top+232))
atlas.save(root/'realism83'/'foliage-and-leaves.png',optimize=True)
