"""Small photo-based mineral fines texture for the actual road-edge deposits.
Reuses existing user project materials, distinct scale from the old asphalt."""
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter
import numpy as np,random,math
root=Path(__file__).resolve().parents[1]/'dist';out=root/'realism134';out.mkdir(exist_ok=True)
rng=np.random.default_rng(13408);r=random.Random(13408);n=1024
def field(s,a):
 q=gaussian_filter(rng.normal(0,1,(n,n)),s,mode='wrap');return q*q.std()**-1*a
p=np.asarray(Image.open(root/'realism65/parking-asphalt.jpg').convert('RGB').resize((512,512)),np.float32)
p=p-gaussian_filter(p,(7,7,0),mode='wrap');p=np.tile(p,(2,2,1))
b=np.array([131,114,92])+(field(35,4)+field(8,5)+field(2,4)+field(.55,8))[...,None]+p*.75
m=np.clip((field(20,1)+.8)/2.3,0,1)[...,None];b=b*(1-m*.16)+np.array([3,-2,-4])*m
im=Image.fromarray(np.uint8(np.clip(b,0,255)));d=ImageDraw.Draw(im)
# Sparse fine grit, decaying leaves and small twigs, not patterned stripes.
for i in range(5800):
 x,y=r.randrange(n),r.randrange(n);rr=r.uniform(.5,2.4);v=r.randint(75,163);c=(v,min(255,v-8),max(0,v-21));d.ellipse((x-rr,y-rr*.6,x+rr,y+rr*.6),fill=c)
for i in range(115):
 x,y=r.randrange(n),r.randrange(n);a=r.random()*math.tau;l=r.uniform(2.5,11);w=l*r.uniform(.22,.37);ux,uy=math.cos(a),math.sin(a);vx,vy=-uy,ux
 pts=[(x-l*ux,y-l*uy),(x-w*vx,y-w*vy),(x+l*ux,y+l*uy),(x+w*vx,y+w*vy)]
 d.polygon(pts,fill=r.choice([(93,72,49),(113,88,53),(125,98,61),(77,63,42)]))
 d.line((x-l*ux,y-l*uy,x+l*ux,y+l*uy),fill=(83,65,41),width=1)
im.save(out/'road-sediment.webp',quality=91,method=5)
