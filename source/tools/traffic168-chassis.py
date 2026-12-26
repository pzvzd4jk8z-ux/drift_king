"""V168: physical chassis and suspension on high-riding traffic.
Real existing wheel centres/widths, static tag zero for every suspension face,
one existing instanced mesh per LOD. Frame brackets meet body and hubs; driven
axles have differential housing and propshaft, trailer axles are undriven.
No player/Midnight geometry or original rolling wheel vertex is changed.
"""
from pathlib import Path
import math,numpy as np,runpy,json,base64,subprocess
ROOT=Path(__file__).resolve().parents[1]
W=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')))
D=W['D'];ip=D/'index.html';s=ip.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
# type, front driven?, rear type, rail half-width, rail centre y, rail section
specs={'hilux':('torsion',True,'leaf',.385,.615,.115),
       'isuzu2':('coil',True,'leaf',.365,.545,.100),
       'hiace':('torsion',False,'leaf',.38,.49,.09),
       'jimnyja':('live-leaf',True,'leaf',.31,.415,.088),
       'rosa':('coil',False,'leaf',.42,.61,.12),
       'isuzu':('beam-leaf',False,'leaf',.43,.68,.14),
       'scania-semi':('beam-leaf',False,'air',.46,.92,.16)}
class Chassis(W['Mesh']):
 def __init__(self,lod):super().__init__();self.lod=lod;self.seg=9 if lod=='near' else 5
 def tube(self,a,b,r1,r2=None,mat='rimDark',seg=None):
  a=np.array(a,float);b=np.array(b,float);v=b-a;L=np.linalg.norm(v)
  if L<1e-5:return
  v/=L;u=np.cross(v,[0,1,0] if abs(v[1])<.9 else [1,0,0]);u/=np.linalg.norm(u);w=np.cross(v,u);N=seg or self.seg;ang=np.arange(N)*2*np.pi/N;rad=np.cos(ang)[:,None]*u+np.sin(ang)[:,None]*w;r2=r1 if r2 is None else r2
  p=np.concatenate([a+rad*r1,b+rad*r2,[a,b]]) if self.lod=='near' else np.concatenate([a+rad*r1,b+rad*r2]);f=[]
  for i in range(N):
   j=(i+1)%N;f.extend([[i,j,i+N],[j,j+N,i+N]])
   if self.lod=='near':f.extend([[2*N,j,i],[2*N+1,i+N,j+N]])
  self.patch(p,f,mat,0)
 def ball(self,c,r,mat='hub'):
  # Compact closed cast housing, finite thickness in all three dimensions.
  n=self.seg;lat=6 if self.lod=='near' else 4;p=[np.array(c)+[0,-r[1],0]];f=[]
  for j in range(1,lat):
   a=-np.pi/2+j*np.pi/lat
   for i in range(n):
    b=i*2*np.pi/n;p.append(np.array(c)+np.array([np.cos(a)*np.cos(b),np.sin(a),np.cos(a)*np.sin(b)])*r)
  p.append(np.array(c)+[0,r[1],0]);last=len(p)-1
  for i in range(n):j=(i+1)%n;f.append([0,1+i,1+j])
  for k in range(lat-2):
   for i in range(n):j=(i+1)%n;a=1+k*n+i;b=1+k*n+j;f.extend([[a,a+n,b],[b,a+n,b+n]])
  for i in range(n):j=(i+1)%n;f.append([last,1+(lat-2)*n+j,1+(lat-2)*n+i])
  self.patch(p,f,mat,0)
 def box(self,c,d,mat='rimDark'):
  c=np.array(c);d=np.array(d)*.5
  p=c+np.array([[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]])*d
  # hard normals per planar face, not interpolated cube shading
  faces=[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]]
  for a in faces:self.patch(p[a],[[0,1,2],[0,2,3]],mat,0)
 def strip(self,x,z,y0,half,width,thick,camber,mat='hub',leaves=3):
  # longitudinal bowed steel leaf stack, shorter leaves above the main leaf.
  for q in range(leaves if self.lod=='near' else 1):
   ln=half*(1-.18*q);steps=6 if self.lod=='near' else 4;p=[];f=[]
   for i in range(steps+1):
    a=2*i/steps-1;yy=y0+camber*a*a+q*thick*1.03;zz=z+a*ln
    p += [[x-width/2,yy-thick/2,zz],[x+width/2,yy-thick/2,zz],[x+width/2,yy+thick/2,zz],[x-width/2,yy+thick/2,zz]]
   for a in range(steps):
    for i in range(4):j=(i+1)%4;f.extend([[4*a+i,4*(a+1)+i,4*a+j],[4*a+j,4*(a+1)+i,4*(a+1)+j]])
   f.extend([[0,1,2],[0,2,3],[4*steps,4*steps+2,4*steps+1],[4*steps,4*steps+3,4*steps+2]])
   self.patch(p,f,mat,0)
 def shock(self,a,b,r):
  a=np.array(a);b=np.array(b);d=b-a
  self.tube(a,a+.59*d,r,mat='hub')
  self.tube(a+.56*d,b,r*.44,mat='steel')
  self.ball(a,(r*1.25,)*3,'rimDark');self.ball(b,(r*.85,)*3,'rimDark')
 def coil(self,a,b,rr,wire):
  if self.lod=='far':
   self.tube(a,b,rr*.83,rr*.83,'hub');return
  a=np.array(a,float);b=np.array(b,float);v=b-a;ln=np.linalg.norm(v);v/=ln;u=np.cross(v,[0,0,1]);u/=np.linalg.norm(u);w=np.cross(v,u)
  # Four turns, coherent connected steel wire above shock, not a row of floating rings.
  N=40 if self.lod=='near' else 20;points=[];faces=[];circ=5 if self.lod=='near' else 4
  for i in range(N+1):
   t=i/N;phi=8*np.pi*t;rad=np.cos(phi)*u+np.sin(phi)*w;c=a+(t*ln)*v+rr*rad
   for k in range(circ):theta=k*2*np.pi/circ;points.append(c+wire*(np.cos(theta)*rad+np.sin(theta)*v))
  for i in range(N):
   for j in range(circ):k=(j+1)%circ;faces.extend([[i*circ+j,(i+1)*circ+j,i*circ+k],[i*circ+k,(i+1)*circ+j,(i+1)*circ+k]])
  self.patch(points,faces,'hub',0)
 def cv(self,a,b,r):
  a=np.array(a);b=np.array(b);d=b-a
  self.tube(a,b,r,mat='steel')
  for t in (.13,.85):
   c=a+d*t;v=d/np.linalg.norm(d)
   # accordion rubber boot with thicker joint and taper, actual complete faces
   for i in range(3 if self.lod=='near' else 0):
    start=c+v*((i-1)*r*.9);mid=start+v*r*.46;end=start+v*r*.9
    self.tube(start,mid,r*1.25,r*1.95,'rimDark');self.tube(mid,end,r*1.95,r*1.25,'rimDark')
 def diff(self,x,y,z,r,forward=1):
  self.ball((x,y,z),(r*1.04,r*.91,r*1.19),'hub')
  self.tube((x,y,z),(x,y+.018,z+forward*r*1.52),r*.62,r*.34,'hub')
  self.tube((x,y+.018,z+forward*r*1.35),(x,y+.018,z+forward*r*1.66),r*.47,mat='steel')
 def shaft(self,a,b,r):
  a=np.array(a);b=np.array(b);d=b-a;self.tube(a,b,r,mat='steel')
  for t in (.06,.94):self.ball(a+d*t,(r*1.35,r*1.35,r*1.35),'hub')
 def rail(self,x,y,z1,z2,h,w):
  # Closed C channel with visible lips. Web + flanges, separate cross-members.
  self.box((x,y,(z1+z2)/2),(w*.50,h,z2-z1))
  for d in (-1,1):self.box((x,y+d*h*.43,(z1+z2)/2),(w,h*.14,z2-z1),'hub')
 def live(self,y,z,track,rad,rx,ry,section,driven,air=False,trailer=False,front=False,leaf=True):
  # Non-driven steering beam or live axle. Ends terminate exactly within
  # existing hub centers, never in midair.
  r=rad*(.109 if driven else .082);end=track-.012
  if driven:
   self.tube((-end,y,z),(end,y,z),r,mat='hub');self.diff(0,y,z,rad*.33,forward=-1 if front else 1)
  elif front:
   # Drop forged I beam through steering knuckles, center below the spindle.
   a=(-end,y,z);b=(-rx,y-rad*.13,z);c=(rx,y-rad*.13,z);d=(end,y,z)
   for e,f in ((a,b),(b,c),(c,d)):self.tube(e,f,r,mat='hub')
  else:self.tube((-end,y,z),(end,y,z),r,mat='hub')
  for side in (-1,1):
   hx=side*end;mount=side*rx;self.tube((hx-side*rad*.13,y,z),(hx+side*rad*.03,y,z),rad*.16,mat='hub')
   if front:self.ball((hx,y,z),(r*1.25,rad*.16,r*1.2),'hub')
   # physically secured to rail with side brackets through spring/shock pickup.
   if air:
    # Truck/trailer air spring + trailing-arm arrangement, not a fake diff on trailer.
    beamZ=z+rad*.35
    self.box((mount,y+rad*.06,z+rad*.35),(rad*.18,rad*.17,rad*1.38),'hub')
    base=y+rad*.16;top=max(base+rad*.15,ry-section*.35)
    self.tube((mount,base,beamZ),(mount,top,beamZ),rad*.27,mat='rimDark')
    for t in (.10,.43,.78):self.tube((mount,base+(top-base)*t,beamZ),(mount,base+(top-base)*min(t+.19,1),beamZ),rad*.31,mat='rimDark')
    self.box((mount,ry-section*.34,beamZ),(rad*.68,section*.35,rad*.68),'hub')
    swing=(mount,ry-section*.6,z+rad*1.10)
    self.tube((mount,y,z),swing,rad*.12,mat='hub')
    self.shock((side*(rx+rad*.14),y,z-rad*.18),(side*(rx+rad*.14),ry,z+rad*.37),rad*.066)
   elif leaf:
    springY=y+r+rad*.034;half=rad*(1.73 if rad>.40 else 1.65);height=max(rad*.095,ry-section*.45-springY)
    wid=rad*.19;thick=rad*.026
    self.strip(mount,z,springY,half,wid,thick,height,'hub',4 if rad>.4 else 3)
    for dz in (-half,half):
     self.tube((mount-side*wid*.55,springY+height,z+dz),(mount+side*wid*.55,springY+height,z+dz),wid*.31,mat='hub')
     yy=(ry+springY+height)*.5;self.box((mount,yy,z+dz),(wid*1.35,max(.04,abs(ry-springY-height)+section*.43),wid*.95),'rimDark')
    for dz in ((-rad*.12,rad*.12) if self.lod=='near' else ()):
     self.tube((mount-wid*.57,y-r*.7,z+dz),(mount-wid*.57,springY+thick*4,z+dz),rad*.015,mat='steel')
     self.tube((mount+wid*.57,y-r*.7,z+dz),(mount+wid*.57,springY+thick*4,z+dz),rad*.015,mat='steel')
     self.tube((mount-wid*.57,y-r*.7,z+dz),(mount+wid*.57,y-r*.7,z+dz),rad*.015,mat='steel')
    self.shock((side*(rx+rad*.13),y,z-rad*.10),(side*(rx+rad*.18),ry+section*.46,z-rad*.56),rad*.065)
  if front:
   # Steering tie rod ends directly on knuckles.
   self.tube((-end,y+rad*.12,z-rad*.17),(end,y+rad*.12,z-rad*.17),rad*.032,mat='steel')
 def independent(self,y,z,track,rad,rx,ry,section,drive,coil=True,rear=False):
  armx=rx*.80;self.box((0,ry-section*.62,z),(rx*2.15,section*.60,rad*.58),'rimDark')
  if drive:self.diff(0,y+rad*.11,z,rad*.245,forward=-1 if not rear else 1)
  for side in (-1,1):
   kn=side*(track-rad*.10);inner=side*armx
   low=(kn,y-rad*.17,z);high=(kn,y+rad*.27,z);loy=ry-section*.65;hiy=max(loy+rad*.18,y+rad*.34)
   self.tube((kn,y-rad*.18,z),(kn,y+rad*.32,z),rad*.11,mat='hub')
   self.tube((kn-side*rad*.07,y,z),(side*track,y,z),rad*.14,mat='hub')
   for t,pick in [(low,loy),(high,hiy)]:
    for zz in (-rad*.40,rad*.39):self.tube((inner,pick,z+zz),t,rad*(.060 if t==low else .047),mat='hub')
    self.ball(t,(rad*.095,rad*.075,rad*.095),'hub')
   # Actual CV half-shaft and steering link; nondriven van has no front differential.
   if drive:self.cv((side*rad*.22,y+rad*.11,z),(side*track,y,z),rad*.041)
   self.tube((side*rx,ry-section*.51,z-rad*.19),(kn,y+rad*.10,z-rad*.15),rad*.030,mat='steel')
   a=(side*(track-rad*.35),y-rad*.10,z-rad*.08);b=(side*(rx+rad*.13),max(ry+section*.38,y+rad*.50),z+rad*.02)
   self.shock(a,b,rad*.060)
   if coil:self.coil(np.array(a)*.83+np.array(b)*.17,np.array(a)*.24+np.array(b)*.76,rad*.135,rad*.023)
   else:self.tube((side*(rx+rad*.08),loy,z),(side*(rx+rad*.08),loy,z-rad*1.68),rad*.037,mat='hub')
  # front stabilizer joins both lower arms and fixed subframe supports.
  ar=rad*.04;self.tube((-rx,ry-section*.74,z+rad*.59),(rx,ry-section*.74,z+rad*.59),ar,mat='hub')
  for side in (-1,1):self.tube((side*rx,ry-section*.74,z+rad*.59),(side*(track-rad*.15),y-rad*.13,z+rad*.20),ar,mat='hub')

def build(n,lod):
 m=Chassis(lod);front,drive,back,rx,ry,section=specs[n];a=meta[n]['axes'];tracks=W['styles'][n][2];rear=a[1];r0=a[0][2];r1=rear[2]
 # long frame rails and crossmembers fit existing underbody. Scania trailer
 # structure kept separate from tractor and uses non-driven tandem axles.
 lo=rear[1]-r1*1.35;hi=a[0][1]+r0*.90
 if n=='scania-semi':lo=a[2][1]-r1*.84
 for side in (-1,1):m.rail(side*rx,ry,lo,hi,section,section*.73)
 for z in np.linspace(lo+.12,hi-.12,4 if n!='scania-semi' else 3):m.box((0,ry,z),(rx*2.10,section*.65,section*.75),'hub')
 if front in ('torsion','coil'):m.independent(*a[0][:2],tracks[0],r0,rx,ry,section,drive,front=='coil')
 else:m.live(*a[0][:2],tracks[0],r0,rx,ry,section,drive,front=True)
 m.live(*rear[:2],tracks[1],r1,rx,ry,section,True,air=back=='air')
 # Transmission and drive shaft run to live rear axle; no shaft on trailer.
 gearbox=(0,ry-section*.62,a[0][1]-r0*.92)
 m.ball(gearbox,(r0*.29,r0*.22,r0*.42),'rimDark')
 m.shaft(gearbox,(0,rear[0]+.018,rear[1]+r1*.33*1.50),r1*.085)
 if drive:
  m.shaft(gearbox,(0,a[0][0]+r0*.08,a[0][1]-r0*.36),r0*.063)
 if n=='scania-semi':
  m.live(*a[2][:2],tracks[2],a[2][2],rx,ry,section,True,air=True)
  m.shaft((0,a[1][0],a[1][1]-.16),(0,a[2][0],a[2][1]+.25),r0*.10)
  trX=.51;trY=1.025;trSec=.17
  for side in (-1,1):m.rail(side*trX,trY,a[4][1]-.65,a[3][1]+.7,trSec,.13)
  for z in (a[3][1]+.58,a[4][1]-.39):m.box((0,trY,z),(trX*2.2,.11,.14),'hub')
  for i in (3,4):m.live(*a[i][:2],tracks[i],a[i][2],trX,trY,trSec,False,air=True,trailer=True)
 return m

def main():
 for n in specs:
  for lod in ('near','far'):
   p,no,uv,f=W['read'](D/W['source'](n,lod));r=base64.b64decode(meta[n]['lod'][lod]);tag=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);assert len(tag)==len(p)
   # Idempotence if re-run after other source edits: old authored suspension has
   # only positive UV; V168 appended static negative UV vertices on these cars.
   keep=~((tag==0)&(uv[:,0]<-.5));f=f[keep[f].all(1)];ix=np.flatnonzero(keep);rem=np.full(len(p),-1,dtype=np.int64);rem[ix]=np.arange(len(ix));p,no,uv,tag,f=p[ix],no[ix],uv[ix],tag[ix],rem[f]
   m=build(n,lod);P,N,U,F,T=m.arrays();U[:,1]=.78;assert P[:,1].min()>.05 and np.max(np.abs(P[:,0]))<=max(W['styles'][n][2])+.06,(n,lod,P.min(0),P.max(0));assert np.all(T==0)
   W['write'](n,lod,np.concatenate([p,P]),np.concatenate([no,N]),np.concatenate([uv,U]),np.concatenate([f,F+len(p)]));meta[n]['lod'][lod]=W['encode'](np.concatenate([tag,T]));print(n,lod,'+',len(F),'actual static suspension triangles, clearance',round(float(P[:,1].min()),3))
 ip.write_text(s.replace('const WHEEL69='+q+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1))
if __name__=='__main__':main()
