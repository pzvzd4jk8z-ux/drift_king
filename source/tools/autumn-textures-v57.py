"""Bake the same-size autumn atlas and photo material maps; no extra GPU layers.
Pass a directory containing Poly Haven CC0 concrete_moss, leaves_forest_ground,
forest_floor and forrest_ground_01 diffuse JPGs. Retain the original rock normals
and relief, and the original botanical silhouettes/alpha.
"""
from pathlib import Path
from PIL import Image,ImageFilter
import numpy as np
from scipy.ndimage import gaussian_filter
import sys
ROOT=Path(__file__).resolve().parents[1]/'dist'
SRC=Path(sys.argv[1])
OUT=ROOT/'realism57'
OUT.mkdir(exist_ok=True)
def load(p,size):
    return np.asarray(Image.open(p).convert('RGB').resize((size,size),Image.Resampling.LANCZOS)).astype(float)
def save(a,path):
    Image.fromarray(np.uint8(np.clip(np.round(a),0,255))).save(path,quality=92,subsampling=0,optimize=True)
def ss(a,b,v):
    t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
a=np.array(Image.open(ROOT/'realism55/japanese-forest.png').convert('RGBA'))
for k in (2,3,5,7):
    y=k//4*1024;x=k%4*512
    tile=a[y:y+1024,x:x+512]
    rgb=tile[:,:,:3].astype(float);r,g,b=np.moveaxis(rgb,-1,0)
    # Select actual leaf pixels only: retain trunks, bark, branch highlights and alpha.
    leaf=ss(0,12,g-r)*ss(1,13,g-b)
    yy,xx=np.meshgrid(np.linspace(0,1,1024),np.linspace(0,1,512),indexing='ij')
    q=.5+.22*np.sin(xx*17+yy*8)+.18*np.sin(xx*34-yy*19)
    if k==2: # golden beech/oak, olive and amber intermixed
        target=np.stack((g*(1.43+.19*q)+5,g*(1.13+.14*q)+4,g*(.46+.24*q)+8),axis=-1)
    elif k==5: # Japanese maple, copper/bronze with warm orange highlights
        target=np.stack((g*(1.42+.26*q)+6,g*(.84+.25*q)+5,g*(.44+.18*q)+7),axis=-1)
    elif k==3: # late azalea foliage, partial color change
        target=np.stack((g*(1.36+.20*q)+2,g*(.83+.18*q)+3,g*(.40+.25*q)+5),axis=-1);leaf*=.65
    else: # fern senescence at tips only, retain green underneath
        target=np.stack((g*1.35+4,g*.99+3,g*.46+4),axis=-1);leaf*=ss(.80,.12,yy)*.70
    tile[:,:,:3]=np.uint8(np.clip(rgb*(1-leaf[...,None])+target*leaf[...,None],0,255))
Image.fromarray(a).save(OUT/'autumn-forest.png',optimize=True)
# Use the actual moss in the stone scans as the coverage mask. Blend in photographic
# moss microstructure from Concrete Moss, preserving cracks and shape of the stone.
moss=load(SRC/'concrete_moss.jpg',512)
lum=(moss[...,0]+moss[...,1]+moss[...,2])/3
mossDetail=lum-gaussian_filter(lum,4,mode='wrap')
for kind in ('cliff','masonry'):
    orig=load(ROOT/f'realism56/{kind}-color.jpg',512);r,g,b=np.moveaxis(orig,-1,0)
    # Lichen/moss on the rock is greener/yellower than mineral faces, joints dark/green.
    if kind=='cliff':
        lichen=ss(9,27,g-b)*ss(-7,6,g-r)
        coverage=ss(.10,.62,gaussian_filter(lichen,2,mode='wrap'))*.86
    else:
        lichen=ss(4,17,g-b)*ss(-13,-1,g-r)*ss(112,60,g)
        coverage=ss(.06,.56,gaussian_filter(lichen,1.8,mode='wrap'))*.82
    l=(r+g+b)/3
    # Muted natural moss, not fluorescent turf; mineral shadows and fissures remain.
    mossRGB=np.stack((l*.78 + mossDetail*.67+1,l*.98+mossDetail*.85+7,l*.47+mossDetail*.52+5),axis=-1)
    out=orig*(1-coverage[...,None])+mossRGB*coverage[...,None]
    save(out,OUT/f'{kind}-color.jpg')
    print(kind,'moss coverage > 0.3:',float(np.mean(coverage>.30)))
# Broad forest floor and shoulders: real leaf litter, mossy soil and scattered autumn leaves.
soil=load(SRC/'leaves_forest_ground.jpg',256)
undergrowth=load(SRC/'forrest_ground_01.jpg',256)
# bake a seamless low-frequency mixture; retain actual individual leaves and twigs.
yy,xx=np.meshgrid(np.arange(256)/256,np.arange(256)/256,indexing='ij')
mix=ss(.1,.85,.5+.28*np.sin(xx*2*np.pi+yy*4*np.pi)+.22*np.cos(xx*6*np.pi-yy*2*np.pi))
soil=soil*(.62+.38*mix[...,None])+undergrowth*(.38*(1-mix[...,None]))
soil=soil*np.array([.88,.92,.99])
save(soil,OUT/'leaf-litter.jpg')
shoulder=load(SRC/'forest_floor.jpg',256)
# Physical transverse UV from road edge to outer shoulder, smooth blending from sparse to dense leaves.
edge=ss(.12,.79,xx)
ix=(np.arange(256)*3)%256
shoulder=shoulder[:,ix]*(1-edge[...,None])+soil[:,ix]*edge[...,None]
shoulder=shoulder*np.array([.71,.76,.83])
save(shoulder,OUT/'shoulder.jpg')
