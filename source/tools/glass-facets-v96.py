"""Generate a linear-data normal/roughness atlas from the EXACT V95 fracture
lines. Label their complementary regions, not a second unrelated Voronoi grid.
RGBA: signed X/Y facet normals, local microsurface roughness, opaque alpha.
No photo pixels, no changes to the existing fracture map or side/rear glass."""
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage as ndi

root=Path(__file__).resolve().parents[1]
red=np.asarray(Image.open(root/'dist/realism95/glass-fracture.png'))[:,:,0]
h,w=red.shape
line=red>20
labels,count=ndi.label(~line)
area=np.bincount(labels.ravel())
border=np.unique(np.r_[labels[0],labels[-1],labels[:,0],labels[:,-1]])
open_cell=np.zeros(count+1,bool);open_cell[border]=True
rng=np.random.default_rng(9607)
angle=rng.random(count+1)*2*np.pi
# Laminated glass remains attached to its PVB. A fully enclosed shard may
# tilt slightly; outer unclosed sectors keep a gentler deflection.
ampl=(.034+.142*rng.beta(1.7,2.4,count+1))*np.where(open_cell,.38,1.)
# Even the small fragments are optically discrete. Tiny crushed grains are
# rougher; do not make a whole pane opaque or turn it into metallic foil.
ampl*=np.where(area<20,1.14,1.)
ampl[0]=0
dist,nearest=ndi.distance_transform_edt(line,return_indices=True)
lab=labels[tuple(nearest)]
# Distance to actual crack, and outward normal of the tiny fractured lip.
d,near=ndi.distance_transform_edt(~line,return_indices=True)
Y,X=np.indices((h,w),dtype=np.float32)
radius=np.hypot(X-w*.5,Y-h*.5)/w
envelope=(.54+.46*np.exp(-radius*radius/.041)).astype(np.float32)
# Only open contours decay smoothly into uncracked glass.
decay=np.where(open_cell[lab],np.exp(-(d/100.)**2),1.)
mag=ampl[lab]*envelope*decay
nx=np.cos(angle[lab])*mag; ny=np.sin(angle[lab])*mag
lip=.068*np.exp(-d/2.1)*envelope
nx+=lip*(X-near[1])/np.maximum(d,1.)
ny-=lip*(Y-near[0])/np.maximum(d,1.) # UV y goes up; image rows go down
# Add gentle microfacet broadening, concentrated at the real crack edges
# and in the very small islands; do not blur all large shards alike.
rough=.12*np.exp(-d/3.2)+.18*(area[lab]<40)*envelope+.08*np.exp(-radius*radius/.015)
out=np.empty((h,w,4),np.uint8)
out[:,:,0]=np.rint(np.clip(.5+nx/0.50,0,1)*255)
out[:,:,1]=np.rint(np.clip(.5+ny/0.50,0,1)*255)
out[:,:,2]=np.rint(np.clip(rough,0,1)*255)
out[:,:,3]=255
# Prefilter to 1024 for mobile: four source texels per height/normal texel,
# preserving the same UV and reducing uncompressed mip memory to ~5.3 MiB.
Image.fromarray(out).resize((1024,1024),Image.Resampling.BOX).save(root/'dist/realism96/glass-facets.png',optimize=True)
# Verify non-edge neighbouring facets don't introduce another fracture grid.
interior=(~line)&(d>5)&(~open_cell[lab])
assert interior.sum()>100000
assert np.max(np.hypot(nx,ny))<.25
print(f'{count} complementary regions, {(~open_cell[1:]).sum()} closed, {(interior.sum()/w/h):.1%} enclosed interiors')
print('mean closed normal deflection',float(np.mean(np.hypot(nx,ny)[interior])), 'maximum',float(np.max(np.hypot(nx,ny))))
