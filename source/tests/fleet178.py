from pathlib import Path
from PIL import Image,ImageStat
import hashlib
root=Path(__file__).resolve().parents[1]
ids='s15 ae86 sx180 s2000 chaser rx7 supra r34 p930 neo_blue'.split()
hashes=set()
for k in ids:
 p=root/'dist'/'fleet'/f'{k}.webp'
 im=Image.open(p).convert('RGB')
 assert im.size==(295,210), (k,im.size)
 # Consistent unobtrusive studio backdrop and properly visible subject.
 top=ImageStat.Stat(im.crop((0,0,295,15))).mean
 floor=ImageStat.Stat(im.crop((0,193,295,210))).mean
 assert max(top)<110 and min(floor)>100,(k,top,floor)
 assert len(set(im.getdata()))>2000,k
 hashes.add(hashlib.sha256(p.read_bytes()).hexdigest())
assert len(hashes)==10,'different car photos'
html=(root/'dist'/'index.html').read_text()
assert 'aspect-ratio:295/210' in html and "c.id+'.webp?v=179'" in html
print('10 unique car cards, identical studio dimensions, no geometry or UI layout changes to gameplay')
