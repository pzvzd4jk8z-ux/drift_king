from pathlib import Path
from PIL import Image
import numpy as np,sys
src=Path(sys.argv[1]);out=Path(__file__).resolve().parents[1]/'dist'/'realism81';out.mkdir(exist_ok=True)
atlas=Image.new('RGBA',(2048,2048))
for k in range(4):
    im=Image.open(src/f'cluster{k}.png').convert('RGBA')
    im=im.crop(im.getbbox()).resize((990,990),Image.Resampling.LANCZOS)
    ar=np.array(im);ar[:,:,:3]=np.clip((ar[:,:,:3].astype(float)/255)**.93*255,0,255).astype('uint8')
    atlas.paste(Image.fromarray(ar),(k%2*1024+17,k//2*1024+17))
atlas.save(out/'branch-sprays.png',optimize=True)
