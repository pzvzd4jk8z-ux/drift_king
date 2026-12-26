"""Rework existing licensed photograph, pack linear relief in alpha; no extra texture reads."""
from pathlib import Path
from PIL import Image
import numpy as np
from scipy.ndimage import gaussian_filter
root=Path(__file__).resolve().parents[1]
src=Image.open(root/'dist/realism58/bark.jpg').convert('RGB')
out=np.zeros((512,1024,4),np.uint8)
for i in range(2):
    # Work independently on each species. De-light the broad photograph
    # gradients, preserving mottled lichen, cracks and vertical bark plates.
    a=np.asarray(src.crop((i*256,0,(i+1)*256,512)).resize((512,512),Image.Resampling.LANCZOS),dtype=float)/255
    l=a@np.array([.2126,.7152,.0722]); broad=gaussian_filter(l,(16,27),mode='wrap')
    med=gaussian_filter(l,(2.2,2.2),mode='wrap')
    fine=l-med; ridges=med-gaussian_filter(l,(8,13),mode='wrap')
    # Slightly neutralize the old orange colour cast. Fine pits remain
    # photoderived, not a repeating generated pattern.
    albedo=a*.82+l[:,:,None]*.18
    albedo+=((np.median(broad)-broad)*.67+fine*.52+ridges*.37)[:,:,None]
    albedo*=np.array([.96,1.04,1.07]) if i==0 else np.array([.99,1.,1.02])
    albedo+=.035 if i==0 else -.035
    height=np.clip(.53+fine*1.9+ridges*2.35,.20,.88)
    # Vertical repeat seams: blend a narrow band to the opposite edge.
    for j in range(18):
        t=(1-j/18)**2*.5
        a0=albedo[j].copy();b0=albedo[-1-j].copy();albedo[j]=(1-t)*a0+t*b0;albedo[-1-j]=(1-t)*b0+t*a0
        a0=height[j].copy();b0=height[-1-j].copy();height[j]=(1-t)*a0+t*b0;height[-1-j]=(1-t)*b0+t*a0
    out[:,i*512:(i+1)*512,:3]=np.uint8(np.clip(albedo,.035,.92)*255+.5)
    out[:,i*512:(i+1)*512,3]=np.uint8(height*255+.5)
Image.fromarray(out).save(root/'dist/realism137/bark-relief.webp',lossless=True,method=6)
Image.fromarray(out[:,:,:3]).save(root/'dist/realism137/bark-albedo.webp',quality=91,method=6)
