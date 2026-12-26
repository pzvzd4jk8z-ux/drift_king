"""Soften the baked foliage response without changing leaf geometry or alpha."""
from PIL import Image
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]/'dist'
im=np.array(Image.open(root/'realism81'/'branch-sprays.png').convert('RGBA'))
out=im.copy();half=im.shape[0]//2
for i in range(4):
    row,col=divmod(i,2);z=im[row*half:(row+1)*half,col*half:(col+1)*half]
    rgb=z[:,:,:3].astype(np.float32)/255
    luma=rgb@np.array([.2126,.7152,.0722],dtype=np.float32)
    mask=z[:,:,3]>71
    median=float(np.median(luma[mask]));pivot=median+.060 if i<2 else median+.047
    # Lift the underlit leaf interiors, tame the sun-facing tips, retain warm species hue.
    mapped=np.clip(pivot+(luma-pivot)*.72,0,1)
    chroma=rgb-luma[:,:,None];lift=np.maximum(0,mapped-luma)
    hue=np.array([.28,.045,-.20] if i<2 else [-.12,.19,-.10],dtype=np.float32)
    new=np.clip(mapped[:,:,None]+chroma*.87+lift[:,:,None]*hue,0,1)
    # Alpha and silhouette, including antialias fringe, are untouched.
    pix=out[row*half:(row+1)*half,col*half:(col+1)*half]
    pix[:,:,:3]=np.where((z[:,:,3]>0)[:,:,None],np.round(new*255).astype('uint8'),z[:,:,:3])
    print(i,'median',round(median,3),'10–90 before',np.round(np.quantile(luma[mask],[.1,.9]),3),'after',np.round(np.quantile((new@np.array([.2126,.7152,.0722]))[mask],[.1,.9]),3))
Image.fromarray(out).save(root/'realism82'/'branch-sprays.png',optimize=True)
