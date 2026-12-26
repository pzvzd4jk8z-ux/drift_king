"""New laminated fracture data and jagged rear-glass retention mask based on
40 distinct reference photographs. Preserve V94 tempered green/blue channels
exactly (side windows unchanged). No reference photo pixels redistributed."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter
import math,random,numpy as np
rng=random.Random(950028);S=2048;C=S/2
base=Image.open('dist/realism93/glass-fracture.png').convert('RGB')
red=Image.new('L',(S,S));d=ImageDraw.Draw(red)
def pt(a,r):return (C+math.cos(a)*r,C+math.sin(a)*r)
def line(p,value,w):d.line(p,fill=round(value),width=w,joint='curve')
# Real fracture networks: many narrow primary cracks, forks and staggered
# webs, closely spaced near the compressed point and farther apart outward.
N=82
angles=sorted((math.tau*i/N+rng.uniform(-.029,.029)) for i in range(N))
paths=[];radii=[]
for j,a in enumerate(angles):
    n=rng.randrange(15,26);end=rng.uniform(550,1540) if j%3==0 else rng.uniform(220,1080)
    # Large regions can remain uncracked; long radial tracks independent of short microfractures.
    rs=[0]+[end*(i/n)**1.56 for i in range(1,n+1)]
    heading=a+rng.uniform(-.035,.035);pts=[pt(heading,rng.uniform(1,7))]
    for i,rr in enumerate(rs[1:],1):
        heading+=rng.uniform(-.047,.047)*(1 if i>5 else .65)
        pts.append(pt(heading,rr))
    paths.append(pts);radii.append(rs)
    intensity=rng.uniform(103,225)
    for i in range(n):
        line(pts[i:i+2],intensity*rng.uniform(.68,1.14)*(1-.24*i/n),rng.choices([1,2,3],[.35,.49,.16])[0])
        if i in (3,5,8,11,15) and i<n-1 and rng.random()<.66:
            x,y=pts[i];az=math.atan2(y-C,x-C)+rng.choice([-1,1])*rng.uniform(.13,.75);q=[(x,y)]
            for k in range(rng.randint(2,7)):
                length=rng.uniform(10,45)*(1+i*.11);az+=rng.uniform(-.17,.17);x+=math.cos(az)*length;y+=math.sin(az)*length;q.append((x,y))
            line(q,rng.uniform(72,172),rng.choices([1,2],[.59,.41])[0])
def at(j,r):
    rr=radii[j];pp=paths[j]
    if r>rr[-1]:return None
    k=int(np.searchsorted(rr,r,side='right'))-1;k=max(0,min(k,len(rr)-2));t=(r-rr[k])/(rr[k+1]-rr[k] or 1)
    return (pp[k][0]+t*(pp[k+1][0]-pp[k][0]),pp[k][1]+t*(pp[k+1][1]-pp[k][1]))
# Crack bridges from adjacent radial lines. Irregular discrete arcs, interrupted
# and offset in angle and spacing; deliberately no full circles or regular grid.
r=9;ring=0
while r<1050:
    r+=rng.uniform(6,13)+r*rng.uniform(.055,.105);ring+=1
    phase=rng.uniform(-math.pi,math.pi)
    j=0
    while j<N:
        run=rng.randint(5,20) if r<440 else rng.randint(3,13)
        if rng.random()<(.93 if r<480 else .56):
            level=rng.uniform(89,202);prev=None;pts=[]
            for jj in range(j,min(j+run,N)+1):
                jj%=N;a=angles[jj]
                rr=r*(1+.10*math.sin(3*a+phase)+.043*math.sin(7*a+.7*phase))+rng.uniform(-.026,.026)*r
                p=at(jj,max(3,rr))
                if p is None:
                    if len(pts)>1:line(pts,level,1)
                    pts=[];prev=None;continue
                if prev:
                    mx=(prev[0]+p[0])/2+rng.uniform(-2.2,2.2);my=(prev[1]+p[1])/2+rng.uniform(-2.2,2.2)
                    pts.extend([(mx,my),p])
                else:pts=[p]
                prev=p
            if len(pts)>1:line(pts,level,rng.choices([1,2,3],[.41,.47,.12])[0])
        j+=run+rng.randint(1,4)
# Fine interlocking inner mesh: many short secondary rays fork from
# the crushed region, with cross fractures at progressively increasing distance.
for j in range(104):
    a=math.tau*j/104+rng.uniform(-.035,.035);end=rng.uniform(80,455);rr=rng.uniform(4,17);path=[pt(a,rr)]
    while rr<end:
        rr+=rng.uniform(7,25)*(1+rr/450);a+=rng.uniform(-.065,.065);path.append(pt(a,rr))
    line(path,rng.uniform(85,176),rng.choice([1,1,2]))
for rr0 in np.geomspace(18,430,29):
    phase=rng.uniform(-math.pi,math.pi)
    for _ in range(rng.randint(3,6)):
        a0=rng.uniform(0,math.tau);length=rng.uniform(.25,1.25)
        av=np.linspace(a0,a0+length,rng.randint(6,15));path=[]
        for a in av:
            rr=rr0*(1+.10*math.sin(3*a+phase)+.055*math.sin(9*a+phase))+rng.uniform(-1.6,1.6)
            path.append(pt(a,rr))
        line(path,rng.uniform(80,182),rng.choice([1,1,1,2]))
# Densely crushed small glass fragments in an eccentric core (no flat white circular stamp).
for _ in range(1800):
    a=rng.uniform(0,math.tau);rr=rng.expovariate(1/40);x=C+math.cos(a)*rr*1.1;y=C+math.sin(a)*rr*.68
    az=a+rng.uniform(-1.5,1.5);l=rng.uniform(2,14)
    line([(x,y),(x+math.cos(az)*l,y+math.sin(az)*l)],rng.uniform(85,242),rng.choice([1,1,2]))
# Rear hole field: coarse connected spalling edge + medium and small torn edges.
# Stored in alpha only. RGB's original green and blue bytes remain identical.
a=np.zeros((S,S),np.float32)
for grid,wt in [(7,.49),(21,.29),(67,.15),(240,.07)]:
    z=np.random.default_rng(9500+grid).random((grid,grid))*255
    a+=wt*np.array(Image.fromarray(z.astype(np.uint8)).resize((S,S),Image.Resampling.BICUBIC),np.float32)
alpha=Image.fromarray(np.uint8(np.clip(a,0,255)))
_,g,b=base.split();Image.merge('RGBA',(red,g,b,alpha)).save('dist/realism95/glass-fracture.png',optimize=True)
r=np.array(red)/255.;bg=np.array([16,35,41]);col=np.array([154,191,192]);Image.fromarray((bg+r[:,:,None]*(col-bg)).astype('uint8')).resize((1024,1024)).save('/tmp/glass95-reference-style.jpg')
