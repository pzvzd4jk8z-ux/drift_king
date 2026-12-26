"""Pack Blender sprites and CC0 bark photos from a source directory into runtime atlases."""
from pathlib import Path
from PIL import Image
import numpy as np
import sys
p=Path(sys.argv[1]);o=Path(__file__).resolve().parents[1]/'dist'/'realism58';o.mkdir(exist_ok=True)
atlas=Image.new('RGBA',(1024,1024))
for k in range(4):
    a=Image.open(p/f'cluster{k}.png').convert('RGBA')
    a=a.crop(a.getbbox()).resize((494,494),Image.Resampling.LANCZOS)
    aa=np.asarray(a).copy();aa[:,:,:3]=np.clip(aa[:,:,:3].astype(float)*np.array([1.13,1.17,1.19]),0,255).astype('uint8')
    atlas.paste(Image.fromarray(aa),(k%2*512+9,k//2*512+9))
atlas.save(o/'branch-sprays.png',optimize=True)
b=Image.new('RGB',(512,512))
a=Image.open(p/'metasequoia_bark-diff.jpg').resize((256,512))
g=Image.open(p/'tree_bark_03-diff.jpg').resize((256,512))
g=Image.blend(g,Image.open(p/'sakura_bark-diff.jpg').resize((256,512)),.25)
b.paste(a,(0,0));b.paste(g,(256,0));b.save(o/'bark.jpg',quality=90,subsampling=0)
