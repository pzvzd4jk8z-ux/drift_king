"""Generate material data, not a photograph. Red: irregular windshield fractures;
green: granular tempered fracture network; blue: individual fragment variation."""
from PIL import Image,ImageDraw
import numpy as np
from scipy.spatial import Voronoi
import random, math
from pathlib import Path
rng=random.Random(938143); S=2048; C=S/2
r=Image.new('L',(S,S));d=ImageDraw.Draw(r)
def xy(a,rad):return (C+math.cos(a)*rad,C+math.sin(a)*rad)
def stroke(points,level,width):d.line(points,fill=int(level),width=width,joint='curve')
# Crack paths advance outward from the stressed point. Variable fracture directions,
# occasional bifurcations and staggered bridging cracks, not concentric circles.
paths=[]
angles=sorted((i*math.tau/17+rng.uniform(-.13,.13)) for i in range(17))
for j,a in enumerate(angles):
    n=rng.randrange(9,17);end=rng.uniform(420,1450); pts=[xy(a,rng.uniform(1,7))]
    rad=0;heading=a
    for i in range(1,n+1):
        rad=end*(i/n)**1.35; heading+=rng.uniform(-.09,.09)
        pts.append(xy(heading,rad))
    paths.append(pts)
    for i in range(n):
        stroke(pts[i:i+2],rng.uniform(125,232) if i<4 else rng.uniform(73,186),rng.choice([1,1,2,2,3]) if i<6 else rng.choice([1,1,2]))
        if i in (2,4,6,9) and i<n-1 and rng.random()<.77:
            x,y=pts[i]; angle=math.atan2(y-C,x-C)+rng.choice([-1,1])*rng.uniform(.24,.83)
            branch=[(x,y)]
            for k in range(rng.randint(2,7)):
                length=rng.uniform(18,70)*(1+i*.09);angle+=rng.uniform(-.24,.24);x+=math.cos(angle)*length;y+=math.sin(angle)*length;branch.append((x,y))
            stroke(branch,rng.uniform(84,181),rng.choice([1,1,2]))
# Irregular short intersections closer to the crushed core. Each neighbor pair
# uses independent stagger and misses several connections entirely.
for j,pts in enumerate(paths):
    other=paths[(j+1)%len(paths)]
    for i in range(1,min(9,len(pts)-1)):
        if rng.random()<(.36 if i<5 else .12):
            q=other[min(len(other)-1,max(1,i+rng.choice([-1,0,0,1])))];p=pts[i]
            middle=((p[0]+q[0])/2+rng.uniform(-13,13),(p[1]+q[1])/2+rng.uniform(-13,13))
            stroke([p,middle,q],rng.uniform(58,160),1)
# dense millimetre core: radial tiny branches and irregular edges, not a white dot.
for _ in range(175):
    a=rng.uniform(0,math.tau);rad=rng.expovariate(1/17);p=xy(a,rad);b=a+rng.uniform(-1.6,1.6);n=rng.uniform(2,22)
    stroke([p,(p[0]+math.cos(b)*n,p[1]+math.sin(b)*n)],rng.uniform(90,230),rng.choice([1,1,2]))
# Granular cellular fracture for tempered side/back panes (~18–35 mm).
g=Image.new('L',(S,S));gd=ImageDraw.Draw(g);b=Image.new('L',(S,S));bd=ImageDraw.Draw(b)
pts=np.array([(rng.uniform(-70,S+70),rng.uniform(-70,S+70)) for _ in range(5400)])
vor=Voronoi(pts)
for region in vor.regions:
    if len(region)<3 or -1 in region:continue
    pp=[tuple(vor.vertices[k]) for k in region]
    bd.polygon(pp,fill=rng.randrange(12,245))
for ridge in vor.ridge_vertices:
    if len(ridge)!=2 or -1 in ridge:continue
    p,q=[tuple(vor.vertices[k]) for k in ridge]
    if min(p[0],q[0])>S or max(p[0],q[0])<0 or min(p[1],q[1])>S or max(p[1],q[1])<0:continue
    gd.line([p,q],fill=rng.randrange(70,197),width=rng.choice([1,1,1,2,2,3]))
out=Image.merge('RGB',(r,g,b)); out.save('dist/realism93/glass-fracture.png',optimize=True)
# Visual inspection composite representing the actual red channel against dark tinted glass.
arr=np.asarray(r)/255.;base=np.array([21,34,41]);col=np.array([163,185,194])
view=(base+arr[:,:,None]*(col-base)).astype('uint8');Image.fromarray(view).resize((1024,1024)).save('/tmp/glass93-preview.png')
