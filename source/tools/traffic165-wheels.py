"""Round, proportionate road wheels for all 13 highway vehicles. Retain the
actual vehicle's axle locations, body, UVs and non-wheel faces. Replace broken
source tire/rim components with individually modeled stock-style 3D wheels,
using a material code in the wheel UVs (no extra texture or draw call).
"""
from pathlib import Path
import base64, json, math, struct, subprocess, numpy as np
ROOT=Path(__file__).resolve().parents[1];D=ROOT/'dist';BASE='babab87fb89a65edd22daad1b06412ab5b19d77b'
import runpy
R=runpy.run_path(str(Path(__file__).with_name('traffic164-repair.py')));source=R['source'];write=R['write']
src=subprocess.check_output(['git','show',BASE+':dist/index.html'],cwd=ROOT).decode();oldtags=json.loads(src.split('const WHEEL69=',1)[1].split(';\n',1)[0]);
# wheel radius, tire section width, mounting track half-width, rim-to-tire
# radius, rim design, number of spokes/vent holes. All dimensions in metres.
# Dual axles use two actual tires; center is measured at the outer tire.
styles={
 'prius':([.306,.306],[.195,.195],[.738,.738],.62,'alloy',5),
 'swift':([.286,.286],[.175,.175],[.684,.684],.64,'split',5),
 'civic':([.315,.315],[.215,.215],[.677,.666],.69,'split',5),
 'corolla':([.276,.276],[.175,.175],[.644,.644],.61,'alloy',5),
 'hilux':([.407,.407],[.245,.245],[.710,.710],.59,'steel',6),
 'hiace':([.355,.355],[.195,.195],[.717,.717],.57,'steel',6),
 'jimnyja':([.321,.321],[.175,.175],[.598,.598],.60,'steel',5),
 'subaru':([.298,.298],[.175,.175],[.708,.708],.60,'steel',8),
 'isuzu2':([.315,.315],[.235,.235],[.654,.654],.65,'bronze',6),
 'isuzu':([.414,.416],[.235,.235],[.790,.806],.59,'truck',8),
 'rosa':([.363,.363],[.195,.195],[.730,.730],.60,'truck',6),
 'scania-semi':([.518,.518,.518,.518,.518],[.30,.265,.265,.37,.37],[.897,.792,.792,1.017,1.017],.575,'truck',10),
 'vfr':([.286,.311],[.119,.177],[0.,0.],.745,'bike',5)}
# negative u identifies physical wheel material, never conflicts with source UVs.
C={'tire':-1.,'groove':-2.,'alloy':-3.,'rimDark':-4.,'rotor':-5.,'steel':-6.,'bronze':-7.,'hub':-8.,'bolt':-9.,'sidewall':-10.}
class Mesh:
 def __init__(self):self.p=[];self.n=[];self.uv=[];self.f=[];self.tag=[]
 def patch(self,p,f,mat,tag,normal=None):
  p=np.array(p,float);f=np.array(f,dtype=int).reshape(-1,3)
  cr=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);norm=np.zeros_like(p)
  for i in range(3):np.add.at(norm,f[:,i],cr)
  if normal is not None:norm=np.array(normal,float)
  norm/=np.maximum(np.linalg.norm(norm,axis=1,keepdims=True),1e-10)
  good=np.linalg.norm(cr,axis=1)>1e-11;f=f[good];off=len(self.p);self.p.extend(p);self.n.extend(norm);self.uv.extend([[C[mat],.5]]*len(p));self.f.extend(f+off);self.tag.extend([tag]*len(p))
 def ring(self,x,y,z,profile,seg,mat,tag,side=1):
  # Continuous surface of revolution about the physical axle. Profile lists
  # axial offsets and radii; identical tangent normals on the 0/2pi seam.
  a=np.arange(seg)*2*math.pi/seg;p=[];norm=[];f=[]
  for i,(ax,r) in enumerate(profile):
   prev=profile[max(0,i-1)];nxt=profile[min(i+1,len(profile)-1)];dx=(nxt[0]-prev[0])*side;dr=nxt[1]-prev[1];l=max(1e-9,math.hypot(dx,dr));nx=-dr/l*side;nr=abs(dx)/l
   # Auto-correct sign locally: outward radial normals along tire tread; face
   # rings match the geometric derivative in axial/radial plane.
   for th in a:p.append([x+side*ax,y+r*math.sin(th),z+r*math.cos(th)]);norm.append([nx,nr*math.sin(th),nr*math.cos(th)])
  for i in range(len(profile)-1):
   for j in range(seg):
    n=i*seg+j;t=i*seg+(j+1)%seg;m=(i+1)*seg+j;k=(i+1)*seg+(j+1)%seg;f.extend([[n,m,t],[t,m,k]])
  if side<0:f=np.array(f)[:,::-1]
  # Use actual smooth vertex normals including the correct inner barrel direction.
  self.patch(p,f,mat,tag)
 def disc(self,x,y,z,r0,r1,seg,mat,tag,side=1):self.ring(x,y,z,[(0,r0),(0,r1)],seg,mat,tag,side)
 def spoke(self,x,y,z,r0,r1,theta,width,depth,tag,mat,sweep=.12,side=1):
  # Sculpted tapered spoke with bevel and recessed center; no giant flat
  # wagon wheel spokes. Four corners per section, continuously connected.
  rows=[];f=[]
  for i,(r,w,ax) in enumerate([(r0,width*.67,-depth*.62),((r0+r1)*.52,width*.75,-depth*.26),(r1,width*.55,0)]):
   a=theta+sweep*i/2;u=np.array([math.sin(a),math.cos(a)]);t=np.array([math.cos(a),-math.sin(a)]);c=r*u
   for aa,ww in [(ax-depth*.35,-w),(ax-depth*.35,w),(ax+depth*.35,w),(ax+depth*.35,-w)]:rows.append([x+side*aa,y+c[0]+t[0]*ww,z+c[1]+t[1]*ww])
  for i in range(2):
   for j in range(4):n=i*4+j;t=i*4+(j+1)%4;m=(i+1)*4+j;k=(i+1)*4+(j+1)%4;f.extend([[n,t,m],[t,k,m]])
  f.extend([[0,2,1],[0,3,2],[8,9,10],[8,10,11]])
  if side<0:f=np.array(f)[:,::-1]
  self.patch(rows,f,mat,tag)
 def vented_center(self,x,y,z,rr,holes,seg,mat,tag,side=1,truck=False):
  # Stamped steel wheel with actual open ventilation holes. Radial bands
  # preserve round holes as scallops, with a rear wall in shadow, not decals.
  count=holes*(6 if seg>=28 else 4);p=[];f=[];a=np.arange(count)*2*math.pi/count
  rin=rr*(.33 if truck else .31);rout=rr*.92;mid=rr*.65;holeW=rr*(.12 if truck else .13)
  # two scalloped boundaries enclosing each real opening
  for r,ax in [(rin,-.034),(mid-holeW,-.022),(mid+holeW,-.017),(rout,0.)]:
   for th in a:p.append([x+side*ax,y+r*math.sin(th),z+r*math.cos(th)])
  block=count//holes
  for i in range(3):
   for j in range(count):
    jj=(j+1)%count
    if i==1 and j%block in range(1,block-1):continue
    n=i*count+j;t=i*count+jj;m=(i+1)*count+j;k=(i+1)*count+jj;f.extend([[n,t,m],[t,k,m]])
  if side<0:f=np.array(f)[:,::-1]
  self.patch(p,f,mat,tag)
 def wheel(self,x,y,z,R,width,ratio,style,spokes,tag,side,far=False,inner=False):
  seg=16 if inner else (20 if far else 32);rim=R*ratio;half=width*.5
  # Real rounded tread section, sidewall and bead. Circular at all phases.
  # Shoulder radius changes by a few millimetres, not a sharp cylinder edge.
  profile=[(-half*.86,rim*.985),(-half,R*.85),(-half*.90,R*.95),(-half*.56,R),(half*.56,R),(half*.90,R*.95),(half,R*.85),(half*.86,rim*.985)] if not far else [(-half*.86,rim*.985),(-half,R*.87),(-half*.63,R),(half*.63,R),(half,R*.87),(half*.86,rim*.985)]
  self.ring(x,y,z,profile,seg,'tire',tag,side)
  # circumferential grooves are shallow geometry with exact outer tread, not
  # dark slivers in the tire silhouette. Keep far mesh lightweight.
  # Tread channels are evaluated in the existing wheel material shader, not an overlapping ring.
  # Sidewall emboss ring and machined flange, actual barrel recessed.
  # Sidewall is part of the continuous tire profile; no overlapping shells.
  if inner:
   self.disc(x+side*half*.84,y,z,.001,rim,seg,'rimDark',tag,side);return
  ax=half*.85;rr=rim;mat='bronze' if style=='bronze' else 'steel' if style in ['truck','steel'] else 'alloy'
  self.ring(x,y,z,[(-half*.72,rr*.93),(ax+.004,rr*.98),(ax-.009,rr*.89)] if far else [(-half*.87,rr*.95),(ax-.01,rr*.995),(ax+.004,rr*.94),(ax-.009,rr*.89),(-half*.78,rr*.89)],seg,mat,tag,side)
  # Inner drum/disc has depth and a dark cavity behind perforated center/spokes.
  self.ring(x,y,z,[(ax-.043,rr*.22),(ax-.043,rr*.79)],seg,'rotor' if style in ('alloy','split','bronze','bike') else 'rimDark',tag,side)
  if style in ('steel','truck'):
   self.vented_center(x+side*ax,y,z,rr,spokes,seg,mat,tag,side,style=='truck')
   self.disc(x+side*(ax-.043),y,z,rr*.24,rr*.88,seg,'rimDark',tag,side)
  else:
   for k in range(spokes):
    a=k*2*math.pi/spokes;w=rr*(.103 if style=='split' else .124 if style=='alloy' else .091)
    if style=='split' and not far:
     for delta in (-.085,.085):self.spoke(x+side*(ax-.006),y,z,rr*.25,rr*.90,a+delta,w*.61,.018,tag,mat,.085,side)
    else:self.spoke(x+side*(ax-.006),y,z,rr*.26,rr*.90,a,w,.023,tag,mat,.15 if style=='bike' else .09,side)
  # Hub cap and true lug bosses, no center hole in a wheel face.
  self.ring(x,y,z,[(ax-.02,.001),(ax+.007,rr*.28),(ax+.007,.001)] if far else [(ax-.02,.001),(ax-.02,rr*.29),(ax+.008,rr*.29),(ax+.014,rr*.22),(ax+.014,.001)],seg,'hub' if style=='truck' else mat,tag,side)
  boltN=spokes if style in ('truck','steel') else 5
  for k in range(boltN if not far else 0):
   a=k*2*math.pi/boltN;by=y+rr*.20*math.sin(a);bz=z+rr*.20*math.cos(a);rb=max(.005,min(.012,rr*.052));self.ring(x+side*(ax+.011),by,bz,[(0,rb),(rb*.70,rb),(rb*.95,rb*.72),(rb*.95,.0005)],6,'bolt',tag,side)
  # Motorcycles have exposed rim on both sides; a second center/rotor is
  # geometrically present rather than a flat reverse texture.
  if style=='bike':
   for k in range(spokes):self.spoke(x-side*(ax-.006),y,z,rr*.20,rr*.90,k*2*math.pi/spokes,rr*.077,.017,tag,mat,-.13,-side)
   self.ring(x,y,z,[(-ax-.004,.001),(-ax-.004,rr*.30),(-ax-.008,rr*.28),(-ax-.008,.001)],seg,mat,tag,side)
 def arrays(self):return np.array(self.p,dtype=np.float32),np.array(self.n,dtype=np.float32),np.array(self.uv,dtype=np.float32),np.array(self.f,dtype=np.uint32),np.array(self.tag,np.uint8)
def read(path):
 b=path.read_bytes();nv,ni=struct.unpack_from('<II',b);return np.frombuffer(b,dtype='<f4',count=nv*3,offset=8).reshape(-1,3).copy(),np.frombuffer(b,dtype='<f4',count=nv*3,offset=8+nv*12).reshape(-1,3).copy(),np.frombuffer(b,dtype='<f4',count=nv*2,offset=8+nv*24).reshape(-1,2).copy(),np.frombuffer(b,dtype='<u4',offset=8+nv*32).reshape(-1,3).copy()
def encode(w):
 b=bytearray();i=0
 while i<len(w):
  j=i+1
  while j<len(w) and w[j]==w[i] and j-i<255:j+=1
  b.extend((j-i,int(w[i])));i=j
 return base64.b64encode(b).decode()
def rebuild(n,lod,body=None):
 p,no,uv,f=read(D/source(n,lod)) if body is None else body;nv=len(p);old=oldtags[n];Rr,Wd,tracks,ratio,style,spokes=styles[n];axes=old['axes'];oldv=base64.b64decode(old['lod'][lod]);fused=n in ['prius','jimnyja','subaru'];
 if oldv:
  oldw=np.repeat(np.frombuffer(oldv,np.uint8)[1::2],np.frombuffer(oldv,np.uint8)[::2]);assert len(oldw)==nv,(n,lod,len(oldw),nv)
  # VFR includes a rear exhaust/bracket in one source component. Keep real
  # hardware outside the tire and do not rotate it with the wheel.
  if n=='vfr':oldw[(abs(p[:,0])>.14)&(oldw==2)]=0
  remove=np.all(oldw[f]>0,axis=1)
  # The old vertex tags missed some independently attached rim, tire, brake
  # and hub pieces (e.g. Civic's entire remaining tread and Swift's red rim).
  # Audit the *old* axle envelope, with source material protection for painted
  # fender/arch skin, and remove every triangle contained in the wheel volume.
  paintTiles={'swift':[(.916,.416)],'civic':[(.5,.1)],'corolla':[(.3,.1)],'hilux':[(.375,.625)],'hiace':[(.75,.25)],'isuzu2':[(.083,.083),(.583,.083),(.583,.749)],'isuzu':[(.375,.16)],'rosa':[(.625,.375),(.375,.125),(.625,.875),(.875,.875)]}.get(n,[])
  paint=np.zeros(nv,bool)
  for tile in paintTiles:paint |= np.linalg.norm(uv-tile,axis=1)<.008
  for i,(cy,cz,ry,rz) in enumerate(axes):
   r=np.hypot((p[:,1]-cy)/ry,(p[:,2]-cz)/rz);tagged=p[oldw==i+1]
   if n=='vfr':
    # Bike forks/swingarm remain. Remove untagged old rubber, metal rim
    # remnants & gold oversized chain/ring in wheel area, not body panels.
    oldWheelUV=((np.linalg.norm(uv-[.3,.136],axis=1)<.012)|(np.linalg.norm(uv-[.1,.136],axis=1)<.012)|(np.linalg.norm(uv-[.7,.136],axis=1)<.012))
    inside=(abs(p[:,0])<(.155 if i==0 else .19))&(r<1.10)&oldWheelUV
    remove |= np.all(inside[f],axis=1)
    if i==1:
     gold=np.linalg.norm(uv-[.1,.136],axis=1)<.015;remove |= np.all((gold&(p[:,2]<-.24)&(p[:,1]<.69)&(abs(p[:,0])<.27))[f],axis=1)
    continue
   if not len(tagged):continue
   ix0=max(.13,float(np.min(abs(tagged[:,0])))-.045);ix1=float(np.max(abs(tagged[:,0])))+.045
   side=(abs(p[:,0])>=ix0)&(abs(p[:,0])<=ix1)
   # Keep deliberate fender lip and painted door mesh exactly where outside
   # the actual tire. Inner wheelhouse is allowed to stay behind the tire.
   inside=side&(r<1.075)&(~paint|(r<.94))
   remove |= np.all(inside[f],axis=1)
 else:
  # The three rebuilt bodies have atlas tiles 14=tire,15=rim. Remove ONLY
  # normal road wheels; externally mounted Jimny spare belongs to body.
  tile=np.floor(uv[:,0]*6)+6*np.floor((1-uv[:,1])*3);wheel=(tile==14)|(tile==15)
  if n=='jimnyja':wheel &= abs(p[:,0])>.32
  remove=np.all(wheel[f],axis=1)
 # Keep all remaining original geometry, remove unused old wheel vertices.
 f=f[~remove];keep=np.unique(f);remap=np.full(nv,-1,dtype=np.int64);remap[keep]=np.arange(len(keep));p0=p[keep];n0=no[keep];uv0=uv[keep];f0=remap[f].astype(np.uint32);tags=np.zeros(len(keep),np.uint8)
 m=Mesh();axnew=[]
 for i,(cy,cz,ry,rz) in enumerate(axes):
  rad=Rr[i];cy=rad+.002;axnew.append([cy,cz,rad,rad]);width=Wd[i];track=tracks[i];tag=i+1
  if n=='vfr':
   m.wheel(0.,cy,cz,rad,width,ratio,style,spokes,tag,1,lod=='far')
   if i==1:
    # Actual compact rear sprocket and chain run from rear hub to engine.
    # Chain remains attached to frame; only sprocket and wheel spin.
    m.ring(-.107,cy,cz,[(0,.035),(0,.105),(.012,.105),(.012,.035)],20,'steel',tag,-1)
    xx=-.118;zfront=-.11;yf=.347;rr=.102;rf=.035
    for k in (-1,1):
     pts=[[xx-.005,cy+k*rr,cz],[xx+.005,cy+k*rr,cz],[xx+.005,yf+k*rf,zfront],[xx-.005,yf+k*rf,zfront]];m.patch(pts,[[0,1,2],[0,2,3]],'rimDark',0)
   continue
  for side in (-1,1):
   x=side*track;m.wheel(x,cy,cz,rad,width,ratio,style,spokes,tag,side,lod=='far')
   if (n=='isuzu' and i==1) or (n=='rosa' and i==1) or (n=='scania-semi' and i in (1,2)):
    # paired inner tire is slightly recessed and keeps exact physical width.
    m.wheel(x-side*(width+.018),cy,cz,rad,width,ratio,style,spokes,tag,side,True,True)
 P,N,U,F,T=m.arrays();n0=np.concatenate((n0,N));p0=np.concatenate((p0,P));uv0=np.concatenate((uv0,U));f0=np.concatenate((f0,F+len(keep)));tags=np.concatenate((tags,T));write(n,lod,p0,n0,uv0,f0)
 print(n,lod,'old wheel faces',int(remove.sum()),'new',len(F),'total',len(f0),'axles',axnew)
 return dict(axes=axnew,lod=encode(tags))
def main():
 p=ROOT/'dist/index.html';s=p.read_text();meta={}
 for n in oldtags:
  # current body may be revised first; wheel changes work on it rather than
  # restoring V164. All non-fused bodies come directly from V164 checkout.
  a=rebuild(n,'near');b=rebuild(n,'far');assert a['axes']==b['axes'];meta[n]={'axes':a['axes'],'lod':{'near':a['lod'],'far':b['lod']}}
 old=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];s=s.replace('const WHEEL69='+old+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1);p.write_text(s)
 (ROOT/'tools/traffic165-wheeldata.json').write_text(json.dumps({n:{'axes':meta[n]['axes'],'width':styles[n][1],'track':styles[n][2],'ratio':styles[n][3],'style':styles[n][4],'spokes':styles[n][5]} for n in meta},indent=2))
if __name__=='__main__':main()
