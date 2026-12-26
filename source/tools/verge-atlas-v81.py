"""Generate individual botanical blade textures for the new world-space plants.
Reuse the existing three undergrowth sprites, fill the formerly blank quadrant.
Plantain: ovate/lanceolate rosette and converging longitudinal veins (P. asiatica).
Sasa: tapered lance, fine longitudinal ribbing. Grass: narrow arching blade.
All colors authored in this script; no external photos used for the new cells."""
from PIL import Image,ImageFilter
import numpy as np
from pathlib import Path
root=Path(__file__).resolve().parents[1]/'dist'
N=512
rng=np.random.default_rng(8155)
x,y=np.meshgrid(np.linspace(-1,1,N),np.linspace(1,0,N))
def blade(kind):
    yy=np.clip((y-.045)/.91,0,1); center=.028*np.sin(yy*np.pi*2.7+kind)
    wave=1+.026*np.sin(yy*48+kind)+.014*np.cos(yy*73+.4)
    if kind in (0,3):
        shape=.89*np.sin(np.pi*yy)**.67*(1-.18*yy)*wave
        shape=np.where(yy<.14,.047+yy*shape/.14,shape)
        palette=np.array([80,108,49]) if kind==0 else np.array([132,137,64])
    elif kind==1:
        shape=.83*np.sin(np.pi*yy)**.94*(1-.25*yy)*wave
        palette=np.array([66,98,43])
    else:
        shape=.89*(1-yy)**.66*(.62+.38*np.sin(np.pi*yy))*wave
        palette=np.array([93,119,50])
    edge=shape-np.abs(x-center)
    mask=np.clip((edge+.011)/.021,0,1)*((y>.045)&(y<.955))
    # soft real surface, longitudinal ribs follow the blade's curvature.
    rel=(x-center)/np.maximum(.05,shape)
    noise=rng.normal(0,1,(N,N))
    macro=np.sin(yy*24+3*rel)*2.7+np.cos(rel*22+yy*17)*3.1+noise*2.1
    ridge=np.exp(-(rel/.065)**2)
    if kind in (0,3):
        ribs=sum(np.exp(-((rel-a)/.034)**2) for a in [-.73,-.42,.42,.73])
        branches=np.exp(-((np.sin((yy*21+np.abs(rel)*2.2)*np.pi))/.20)**2)*.7
    else:
        ribs=sum(np.exp(-((rel-a)/.045)**2) for a in [-.72,-.44,-.23,.23,.44,.72]);branches=0
    shade=(.86+.15*np.sin(np.pi*yy)+.11*(1-np.abs(rel))+.035*np.sin(rel*13+yy*14))
    shade*=np.clip(.95+macro/100,.84,1.1)
    shade*=1-.09*np.clip((np.abs(rel)-.70)/.3,0,1)
    rgb=palette[None,None,:]*shade[:,:,None]+(ridge*23+ribs*11+branches*3)[:,:,None]*np.array([.88,1,.48])
    aa=np.empty((N,N,4),dtype=np.uint8);aa[:,:,:3]=np.clip(rgb,0,255).astype('uint8');aa[:,:,3]=np.round(mask*255).astype('uint8')
    return Image.fromarray(aa,'RGBA').resize((246,246),Image.Resampling.LANCZOS)
def grass_cluster():
    # A small arched tuft: each blade has a tapered curved contour and a shadowed base.
    from PIL import ImageDraw
    import random,math
    rr=random.Random(81835);im=Image.new('RGBA',(512,512));d=ImageDraw.Draw(im)
    for k in range(53):
        base_x=256+rr.uniform(-100,100);base_y=480+rr.uniform(-9,9)
        h=rr.uniform(112,443);reach=rr.uniform(-215,215);width=rr.uniform(4.0,12.0)
        curve=rr.uniform(.7,1.3);gold=rr.random()<.20
        c=(rr.randrange(90,128),rr.randrange(102,136),rr.randrange(42,65)) if gold else (rr.randrange(57,93),rr.randrange(83,128),rr.randrange(35,59))
        side1=[];side2=[];mid=[]
        for j in range(12):
            f=j/11;x=base_x+reach*f**1.65;y=base_y-h*(f-.16*abs(reach)/215*f*f)
            w=width*(1-f)**.65*(.7+.3*math.sin(math.pi*f))
            side1.append((x-w,y));side2.append((x+w,y));mid.append((x,y))
        d.polygon(side1+side2[::-1],fill=(*c,255))
        d.line(mid,fill=tuple(min(255,int(v*1.17)) for v in c)+(255,),width=2)
    return im.resize((246,246),Image.Resampling.LANCZOS)
atlas=Image.open(root/'realism59'/'undergrowth.png').convert('RGBA')
for k in range(4):atlas.paste(grass_cluster() if k==2 else blade(k),(512+(k%2)*256+5,512+(k//2)*256+5))
out=root/'realism81';out.mkdir(exist_ok=True)
atlas.save(out/'undergrowth.png',optimize=True)

# Forest fall floor retains the source photo and adds irregular grass/moss where it naturally
# mixes with leaf litter. Tiny repeating blade shapes create ground-scale detail; the visible
# individual plants themselves are separate 3D geometry rendered in the game.
from PIL import ImageDraw
import random, math
def ground_cover(source,output,shoulder=False):
    n=512;rr=random.Random(8137 if shoulder else 8159)
    base=Image.open(root/'realism57'/source).convert('RGB').resize((n,n),Image.Resampling.LANCZOS)
    px=np.asarray(base).astype(float);yy,xx=np.mgrid[0:n,0:n]/n
    # periodic multi-scale noise so the tiled floor never shows a square edge.
    field=(np.sin(xx*math.tau*3+np.sin(yy*math.tau*2))*.28+
           np.cos(yy*math.tau*4+np.sin(xx*math.tau*5))*.22+
           np.sin((xx+yy)*math.tau*7)*.12+
           np.cos((xx-yy)*math.tau*11)*.08)
    patch=np.clip((field+.23)*1.5,0,.92)
    if shoulder:patch*=np.clip((xx-.13)/.68,0,1)**1.35
    # Muted green soil with preserved photographic micro-contrast.
    lum=(px[:,:,0]*.30+px[:,:,1]*.50+px[:,:,2]*.20)
    g=np.stack((lum*.66+16,lum*.85+26,lum*.48+12),axis=-1)
    px=px*(1-patch[:,:,None]*.78)+g*(patch[:,:,None]*.78)
    base=Image.fromarray(np.uint8(np.clip(px,0,255)),'RGB')
    d=ImageDraw.Draw(base)
    for k in range(12000 if not shoulder else 8500):
        x=rr.randrange(n);y=rr.randrange(n)
        if rr.random()>patch[y,x]*.68:continue
        L=rr.uniform(2.4,8.5);a=rr.uniform(0,math.tau);dx=math.cos(a)*L;dy=math.sin(a)*L
        v=rr.uniform(.66,1.21);green=(int(72*v),int(93*v),int(42*v))
        # draw wrapping to retain seamless terrain texture
        for ox in (-n,0,n):
            for oy in (-n,0,n):
                if -12<=x+ox<=n+12 and -12<=y+oy<=n+12:
                    d.line((x+ox,y+oy,x+dx+ox,y+dy+oy),fill=green,width=1 if rr.random()<.86 else 2)
    base.save(out/output,quality=91,subsampling=0)
ground_cover('leaf-litter.jpg','forest-floor.jpg')
ground_cover('shoulder.jpg','grass-shoulder.jpg',True)
