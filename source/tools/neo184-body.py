"""2022 Neo Project BellusMare demo-car body refinements.
References: neo-pro.net/archives/25110 and Speedhunters 2022/01/theres-wide-theres-neo-project-wide.
Red: black low splitter and full smooth rear, visible bonnet quick releases.
Blue: colour matched lip, four upright rear relief vents per side, factory-style bonnet.
Keep both approved V183 glass meshes, chassis, wheel fitment, optics geometry and cabin intact.
"""
from pathlib import Path
import sys, importlib.util, numpy as np, struct, json
from collections import Counter, defaultdict
from scipy.spatial import cKDTree
spec=importlib.util.spec_from_file_location('neo183',Path(__file__).with_name('neo183-glass.py'));old=importlib.util.module_from_spec(spec);spec.loader.exec_module(old)

class Model(old.GLB):
 def __init__(self,path):super().__init__(path);self.changes={}
 def array(self,i):return self.changes[i].copy() if i in self.changes else super().array(i)
 def set(self,i,a):
  a=np.asarray(a,dtype=self.array(i).dtype).reshape((-1,self.array(i).shape[1]));self.changes[i]=a.copy()
 def mesh(self,p,v,n,f):
  self.set(p['attributes']['POSITION'],v);self.set(p['attributes']['NORMAL'],n);self.set(p['indices'],np.array(f).reshape(-1,1))
 def remove(self,name):
  nd=next(i for i,o in enumerate(self.j['nodes']) if o.get('name')==name)
  for s in self.j['scenes']:s['nodes']=[i for i in s['nodes'] if i!=nd]
  self.j['nodes'][nd].pop('mesh',None)
 def save(self,path):
  # Replace dedicated accessor views in-place during repacking; no duplicate 20k-triangle body.
  repl={}
  for i,a in self.changes.items():
   ac=self.j['accessors'][i];vi=ac['bufferView'];assert not ac.get('byteOffset') and not self.j['bufferViews'][vi].get('byteStride');assert len(a)>0
   ac['count']=len(a)
   if 'min' in ac:ac['min']=a.min(0).tolist();ac['max']=a.max(0).tolist()
   repl[vi]=np.ascontiguousarray(a).tobytes()
  buf=bytearray()
  for vi,view in enumerate(self.j['bufferViews']):
   b=repl.get(vi);b=self.buf[view.get('byteOffset',0):view.get('byteOffset',0)+view['byteLength']] if b is None else b
   buf.extend(b'\0'*(-len(buf)%4));view['byteOffset']=len(buf);view['byteLength']=len(b);buf.extend(b)
  self.buf=buf;super().save(path)

def unit(n):return n/np.maximum(np.linalg.norm(n,axis=-1,keepdims=True),1e-10)
def smooth(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def mesh_norm(v,f):
 t=v[f];cross=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);n=np.zeros_like(v,dtype=float)
 for k in range(3):np.add.at(n,f[:,k],cross)
 return unit(n)
def boundaries(f):
 e=Counter(tuple(sorted((int(t[i]),int(t[(i+1)%3])))) for t in f for i in range(3));adj=defaultdict(list)
 for (a,b),c in e.items():
  if c==1:adj[a].append(b);adj[b].append(a)
 seen=set();loops=[]
 for st in adj:
  if st in seen:continue
  cur=st;prev=None;loop=[]
  while cur not in seen:
   seen.add(cur);loop.append(cur);nxt=next((x for x in adj[cur] if x!=prev),st);prev,cur=cur,nxt
  loops.append(np.array(loop))
 return loops

def polyfit_y(v,mask,deg=4):
 x,z=v[:,0],v[:,2];center=float(np.mean(z[mask]));scale=float(np.ptp(z[mask]));powers=[(a,b) for a in range(0,deg+1,2) for b in range(deg+1-a)];
 def design(x,z):zz=(z-center)/scale;return np.stack([x**a*zz**b for a,b in powers],1)
 M=design(x[mask],z[mask]);Y=v[mask,1];w=np.ones(len(Y))
 for _ in range(5):
  coef=np.linalg.lstsq(M*w[:,None],Y*w,rcond=None)[0];res=M@coef-Y;w=1/np.maximum(1,abs(res)/.006)
 def fn(x,z):return design(np.asarray(x),np.asarray(z))@coef
 return fn

def body_form(g,variant):
 p=g.primitive('BODY | Z33 BellusMare outer shell');raw=g.array(p['attributes']['POSITION']).astype(float);norm0=g.array(p['attributes']['NORMAL']).astype(float);f=g.array(p['indices']).reshape(-1,3).astype(int);v=raw.copy();n=norm0.copy();x,y,z=raw.T;ax=abs(x);loops=boundaries(f);bidx=np.unique(np.concatenate(loops));boundary=np.zeros(len(v),bool);boundary[bidx]=True
 # Fair the roof from undamaged upper surfaces. Keep the actual glass aperture coordinates pinned.
 roof_samples=(ax<.52)&(z>-.71)&(z<.065)&(y>1.17)&(norm0[:,1]>.87)
 rf=polyfit_y(raw,roof_samples,4);ry=rf(x,z);ry0=np.clip(ry-y,-.018,.018);dist=np.abs(ry-y)
 w=(1-smooth(.012,.035,dist))*smooth(1.115,1.165,y)*(1-smooth(.54,.65,ax))*smooth(-.84,-.74,z)*(1-smooth(.085,.15,z))
 # Slightly relax the rim but preserve the exact visible perimeter.
 v[:,1]+=ry0*w*.78*(~boundary)
 eps=.001;rn=unit(np.c_[-(rf(x+eps,z)-rf(x-eps,z))/(2*eps),np.ones(len(v)),-(rf(x,z+eps)-rf(x,z-eps))/(2*eps)])
 wN=w.copy();roof_rim=(boundary)&(y>1.13)&(z>-.85)&(z<.15)&(ax<.66)&(dist<.046);wN[roof_rim]=np.maximum(wN[roof_rim],.88)
 n=unit(n*(1-wN[:,None])+rn*wN[:,None]);print(variant,'roof vertices',np.count_nonzero(w>.2),'pinned glass/trim rim vertices',np.count_nonzero(roof_rim),'max lift mm',np.max(abs((v-raw)[:,1]))*1000)
 # Both 2022 cars have closed body-colour bonnets with the characteristic twin ridges, not vented carbon race bonnets.
 # Fit existing hood samples and restore the broad central pressed crown, tapering ribs towards cowl/nose.
 hm=(ax<.55)&(z>.78)&(z<1.98)&(y>.57)&(norm0[:,1]>.74)
 hf=polyfit_y(raw,hm,4)
 def hood(x,z):
  t=np.clip((z-.79)/1.20,0,1);span=.285+.025*(1-t);envelope=np.sin(np.pi*t)**.68
  center=1-smooth(span-.045,span+.035,abs(x));ridge=np.exp(-((abs(x)-span)/.045)**2)
  return hf(x,z)+envelope*(.015*center+.0035*ridge)
 hy=hood(x,z);mask=smooth(.74,.87,z)*(1-smooth(1.90,2.025,z))*(1-smooth(.48,.62,ax))*smooth(.55,.64,y)*smooth(.60,.82,norm0[:,1])*(1-smooth(.027,.055,abs(hf(x,z)-y)))
 delta=np.clip(hy-y,-.016,.025)*mask;v[:,1]+=delta*(~boundary)
 hn=unit(np.c_[-(hood(x+eps,z)-hood(x-eps,z))/(2*eps),np.ones(len(v)),-(hood(x,z+eps)-hood(x,z-eps))/(2*eps)])
 cowl=boundary&(z>.53)&(y>.82)&(y<.94)&(ax<.63)&(abs(hf(x,z)-y)<.06);maskN=mask.copy();maskN[cowl]=np.maximum(maskN[cowl],.80);n=unit(n*(1-maskN[:,None])+hn*maskN[:,None]);print(variant,'bonnet shaped',np.count_nonzero(mask>.1),'max relief mm',np.max(abs(delta))*1000)
 # The measured central intake boundary and original FRP depth are correct. Clean up the sharp light-catching cut rim.
 intake=next(L for L in loops if len(L)==56 and raw[L,2].min()>1.9);rim=raw[intake];center=np.array([0,.255]);coords=raw[:,:2];tree=cKDTree(coords);front_rim=[]
 for j,pt in zip(intake,rim):
  candidates=tree.query_ball_point(pt[:2],.013);candidates=[k for k in candidates if .025<raw[k,2]-pt[2]<.115];
  if not candidates:continue
  outer=max(candidates,key=lambda k:raw[k,2]);rad=unit((pt[:2]-center)[None])[0];v[outer,:2]+=rad*.0035
  # A smooth 3–4mm edge bevel with front-face normals; inner throat stays dark and deep.
  front=unit(np.array([[.50*pt[0],.07,1.0]]))[0];inward=np.array([-rad[0],-rad[1],0.0]);n[outer]=unit((front*.91+inward*.28)[None])[0];front_rim.append(outer)
 print(variant,'rounded mouth lip',len(set(front_rim)))
 # BellusMare's shoulder of the downstyle bumper is straighter / squarer than
 # stock 350Z; draw the lower outer face forward, not the fender or headlights.
 fw=smooth(.49,.81,ax)*(1-smooth(.91,1.015,ax))*smooth(1.70,1.95,z)*(1-smooth(.36,.53,y))*smooth(.08,.13,y)*(~boundary)
 v[:,2]+=.085*fw;geom=mesh_norm(v,f);geom*=np.where(np.sum(geom*n,axis=1)<0,-1.,1.)[:,None];wn=fw*.68;n=unit(n*(1-wn[:,None])+geom*wn[:,None]);print(variant,'outer shoulder squared',np.count_nonzero(fw>.1))
 # Use the modified hood height to refit red's two actual quick-release catches. Blue 2022 photos show no catches.
 for name in ['Hood | flush quarter-turn aero latch','Hood | flush quarter-turn aero latch.001']:
  if variant=='blue':g.remove(name);continue
  q=g.primitive(name);a=g.array(q['attributes']['POSITION']).astype(float);c=a.mean(0);local=np.flatnonzero((abs(x-c[0])<.075)&(abs(z-c[2])<.075)&(norm0[:,1]>.7));
  if len(local):a[:,1]+=np.average((v-raw)[local,1]);g.set(q['attributes']['POSITION'],a)
 return p,v,n,f,raw,norm0

class BodyRay:
 def __init__(self,v,f,sign):
  self.v=v;self.f=f;self.sign=sign;t=v[f];cross=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);mask=(t[:,:,2].mean(1)*sign>1.54)&(abs(cross[:,2])>1e-8);self.t=t[mask];self.xy=self.t[:,:,:2];self.min=self.xy.min(1)-1e-6;self.max=self.xy.max(1)+1e-6
 def z(self,x,y):
  q=np.array([x,y]);ok=((q>=self.min)&(q<=self.max)).all(1);t=self.t[ok]
  if len(t):
   a=t[:,0,:2];b=t[:,1,:2]-a;c=t[:,2,:2]-a;d=q-a;det=b[:,0]*c[:,1]-b[:,1]*c[:,0];u=(d[:,0]*c[:,1]-d[:,1]*c[:,0])/det;w=(b[:,0]*d[:,1]-b[:,1]*d[:,0])/det;valid=(u>=-1e-6)&(w>=-1e-6)&(u+w<=1.000001)
   if valid.any():
    z=t[:,0,2]+u*(t[:,1,2]-t[:,0,2])+w*(t[:,2,2]-t[:,0,2]);return float(self.sign*np.max(z[valid]*self.sign))
  return None

def ribbon(g,name,path,span=0.033,depth=.006):
 # Real three dimensional airfoil-like swept fin, with a thin edge and return flange, not a black decal.
 v=[];f=[]
 for i,(p,out) in enumerate(path):
  t=i/(len(path)-1);width=.012+span*np.sin(np.pi*t)**.8+.010*t;normal=unit(np.asarray(out)[None])[0];p=np.asarray(p);edge=p+normal*width+np.array([0,-.007,0]);v.extend((p+np.array([0,depth/2,0]),edge+np.array([0,depth/2,0]),edge-np.array([0,depth/2,0]),p-np.array([0,depth/2,0])))
 for i in range(len(path)-1):
  for j in range(4):a=i*4+j;b=i*4+(j+1)%4;f.extend([(a,b,b+4),(a,b+4,a+4)])
 f.extend([(0,2,1),(0,3,2),((len(path)-1)*4,(len(path)-1)*4+1,(len(path)-1)*4+2),((len(path)-1)*4,(len(path)-1)*4+2,(len(path)-1)*4+3)])
 v=np.array(v);f=np.array(f);g.mesh(g.primitive(name),v,mesh_norm(v,f),f)

def front_parts(g,variant,v,f):
 ray=BodyRay(v,f,1)
 for side,suffix in [(-1,''),(1,'.001')]:
  path=[]
  for t in np.linspace(0,1,16):
   x=side*(.54+.395*t);y=.203+.225*t**2.25;zz=ray.z(x,y)
   if zz is None:zz=2.06-.65*(abs(x)-.54)
   # The cantilever blade traces the bumper round to the wheel, with a rising tip.
   path.append(([x,y,zz+.002],[side*(.26+.73*t),0,.95-.60*t]))
  ribbon(g,'BellusMare | smooth swept front canard'+suffix,path,span=.038,depth=.0055)
 # Red's flat-sided carbon chin and blue's colour-matched downstyle lip are distinct.
 node=next(o for o in g.j['nodes'] if o.get('name')=='BellusMare | sculpted front chin splitter');prims=g.j['meshes'][node['mesh']]['primitives'];p=prims[0];xx=np.linspace(-.985,.985,41);vv=[];ff=[];dark=[]
 for x in xx:
  a=abs(x);lead=2.302-.035*(a/.985)**2-.31*(a/.985)**8
  fitted=ray.z(x,.118);back=min(lead-.105, (fitted-.045) if fitted is not None else (lead-.10-.16*(a/.985)**6))
  if variant=='red':profile=[(.137,back),(.132,lead-.008),(.125,lead),(.084,lead-.001),(.079,lead-.009),(.079,back-.004)]
  else:profile=[(.139,back),(.130,lead-.018),(.114,lead-.002),(.092,lead-.005),(.083,lead-.016),(.082,back-.004)]
  vv.extend([[x,y,z] for y,z in profile])
 N=6
 for i in range(len(xx)-1):
  for j in range(N):
   a=i*N+j;b=i*N+(j+1)%N;target=dark if variant=='blue' and j in [3,4] else ff;target.extend([(a,b,a+N),(b,b+N,a+N)])
 for j in range(1,N-1):ff.extend([(0,j+1,j),((len(xx)-1)*N,(len(xx)-1)*N+j,(len(xx)-1)*N+j+1)])
 vv=np.array(vv);ff=np.array(ff);dark=np.array(dark,dtype=int).reshape(-1,3);norms=mesh_norm(vv,np.concatenate([ff,dark]));g.mesh(p,vv,norms,ff)
 if variant=='blue':g.mesh(prims[1],vv,norms,dark)
 else:del prims[1:]
 # Refit the small exposed hardware to the new flat lip; hide bolt dots on the blue painted molded lip.
 fast=g.primitive('BellusMare | splitter fasteners');fv=g.array(fast['attributes']['POSITION']).astype(float)
 if variant=='red':
  a=abs(fv[:,0]);lead=2.302-.035*(a/.985)**2-.31*(a/.985)**8;fv[:,2]=lead+.001;fv[:,1]=.102+(fv[:,1]-fv[:,1].mean())*.75;g.set(fast['attributes']['POSITION'],fv)
 else:g.remove('BellusMare | splitter fasteners')
 # The Japanese-format game plate sits at the upper edge of the opening as on both demos.
 for label in ['Front plate mount','Track plate white']:
  node=next(o for o in g.j['nodes'] if o.get('name')==label);node['translation'][1]+=.052;node['translation'][2]+=.101
 q=g.primitive('Graphic | plate number');a=g.array(q['attributes']['POSITION']).astype(float);a[:,1]+=.052;a[:,2]+=.101;g.set(q['attributes']['POSITION'],a)
 # Real 2022 demo cars have a deep open mouth and visible intercooler, not a flat grille protruding through the curved face.
 for name,newz in [('Kit | dark radiator intake backing',1.913),('Kit | horizontal intercooler finning',1.961),('Graphic | actual honeycomb intake grille',1.937 if variant=='red' else 1.973)]:
  q=g.primitive(name);a=g.array(q['attributes']['POSITION']).astype(float);a[:,2]+=newz-np.mean(a[:,2]);g.set(q['attributes']['POSITION'],a)
 return ray

# Convex polygon clipping of real shell triangles around the eight blue rear vent apertures.
def cliphalf(poly,a,b,keep):
 if len(poly)<3:return []
 out=[];edge=b-a
 def d(p):return edge[0]*(p[1]-a[1])-edge[1]*(p[0]-a[0])
 for p,q in zip(poly,poly[1:]+poly[:1]):
  dp=d(p);dq=d(q);ip=dp*keep>=-1e-9;iq=dq*keep>=-1e-9
  if ip:out.append(p)
  if ip!=iq:out.append(p+(q-p)*(dp/(dp-dq)))
 return out

def cut_capsule(v,n,f,poly):
 # Subtract a convex slit from only rear-facing exterior triangles. Retain all other triangles verbatim.
 lo=poly.min(0);hi=poly.max(0);tri=v[f];cross=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]);cand=(tri[:,:,2].mean(1)<-1.6)&(abs(cross[:,2])>1e-8)&((tri[:,:,:2].max(1)>=lo).all(1))&((tri[:,:,:2].min(1)<=hi).all(1));newv=list(v);newn=list(n);newf=[];num=0
 # Cached welded interpolants ensure newly exposed edges connect seamlessly.
 lookup={tuple(np.round(a,7)):i for i,a in enumerate(v)}
 def put(pt):
  k=tuple(np.round(pt[:3],7));i=lookup.get(k)
  if i is None:i=len(newv);lookup[k]=i;newv.append(pt[:3]);newn.append(unit(pt[3:][None])[0])
  return i
 for i,face in enumerate(f):
  if not cand[i]:newf.append(face);continue
  cur=[a for a in np.c_[v[face],n[face]]];pieces=[]
  for a,b in zip(poly,np.roll(poly,-1,axis=0)):
   outer=cliphalf(cur,a,b,-1);cur=cliphalf(cur,a,b,1)
   if len(outer)>=3:pieces.append(outer)
   if len(cur)<3:break
  if len(cur)<3:newf.append(face);continue
  area=sum((cur[k][0]*cur[(k+1)%len(cur)][1]-cur[(k+1)%len(cur)][0]*cur[k][1]) for k in range(len(cur)))*.5
  if abs(area)<1e-9:newf.append(face);continue
  num+=1
  for part in pieces:
   ids=[put(p) for p in part]
   for k in range(1,len(ids)-1):
    q=[ids[0],ids[k],ids[k+1]]
    if len(set(q))==3 and np.linalg.norm(np.cross(np.asarray(newv[q[1]])-newv[q[0]],np.asarray(newv[q[2]])-newv[q[0]]))>1e-10:newf.append(q)
 return np.array(newv),unit(np.array(newn)),np.array(newf),num

def rear_vents(g,variant,v,n,f):
 if variant=='red':return v,n,f
 ray=BodyRay(v,f,-1);ventnames=[o['name'] for o in g.j['nodes'] if o.get('name','').startswith('BellusMare | rear valance dark vent slit')];assert len(ventnames)==8
 for idx,name in enumerate(ventnames):
  side=-1 if idx<4 else 1;k=idx%4;xc=side*(.925-.039*k);yc=.425;half=.078;rw=.011;lean=-side*.009
  # Slit is vertical above the lower valance, as on the Shark Blue 72-37 car; six-degree lean follows the corner.
  # CCW capsule, with gently radiused ends.
  theta=np.r_[np.linspace(0,np.pi,5),np.linspace(np.pi,2*np.pi,5)];yy=np.r_[np.full(5,yc+half-rw),np.full(5,yc-half+rw)]+rw*np.sin(theta);poly=np.c_[xc+rw*np.cos(theta)+lean*(yy-yc)/half,yy]
  z=[ray.z(a,b) for a,b in poly]
  if any(k is None for k in z):raise RuntimeError(('vent outside rear surface',name,z))
  v,n,f,num=cut_capsule(v,n,f,poly);assert num>0,(name,num)
  # Recess returns into the bumper; dark backing physically behind the face, rather than a painted stripe.
  lip=np.c_[poly,np.array(z)+.0008];inner=lip.copy();inner[:,:2]=np.array([xc,yc])+(inner[:,:2]-[xc,yc])*.82;inner[:,2]+=.022
  back=inner.copy();back[:,2]+=.014;vv=np.concatenate((lip,inner,back,back.mean(0)[None]));ff=[];N=len(poly)
  for row in range(2):
   for i in range(N):a=row*N+i;b=row*N+(i+1)%N;ff.extend([(a,b,a+N),(b,b+N,a+N)])
  for i in range(N):ff.append((2*N+i,2*N+(i+1)%N,3*N))
  ff=np.array(ff);g.mesh(g.primitive(name),vv,mesh_norm(vv,ff),ff);print(variant,name,'actual clipped source triangles',num)
 return v,n,f

def rear_insert(g,v,n,f):
 # The blue 72-37 car has a dark central lower apron around the two exhaust outlets.
 # Fit it to the existing cutouts, so the exhaust tips and underbody remain unobstructed.
 poly=np.array([[-.65,.16],[.65,.16],[.65,.235],[.53,.278],[.31,.298],[-.31,.298],[-.53,.278],[-.65,.235]])
 lo=poly.min(0);hi=poly.max(0);tri=v[f];mask=(tri[:,:,2].mean(1)<-1.82)&((tri[:,:,:2].max(1)>=lo).all(1))&((tri[:,:,:2].min(1)<=hi).all(1));vv=[];nn=[];ff=[]
 for face in f[mask]:
  cur=[q for q in np.c_[v[face],n[face]]]
  for a,b in zip(poly,np.roll(poly,-1,axis=0)):
   cur=cliphalf(cur,a,b,1)
   if len(cur)<3:break
  if len(cur)<3:continue
  q=np.array(cur);base=len(vv);ns=unit(q[:,3:]);pts=q[:,:3].copy();pts[:,2]-=.0018;vv.extend(pts);nn.extend(ns)
  for k in range(1,len(q)-1):
   if np.linalg.norm(np.cross(pts[k]-pts[0],pts[k+1]-pts[0]))>1e-10:ff.append([base,base+k,base+k+1])
 # A material patch on the actual curved bumper surface, not a billboard.
 if len(ff):
  mat=next(i for i,m in enumerate(g.j['materials']) if m.get('name')=='Satin carbon aero');pos=g.add(np.array(vv,dtype='<f4'),'VEC3',34962);nor=g.add(np.array(nn,dtype='<f4'),'VEC3',34962);ix=g.add(np.array(ff,dtype='<u2').reshape(-1),'SCALAR',34963);mi=len(g.j['meshes']);g.j['meshes'].append({'name':'BellusMare | blue fitted lower rear valance','primitives':[{'attributes':{'POSITION':pos,'NORMAL':nor},'indices':ix,'material':mat}]});ni=len(g.j['nodes']);g.j['nodes'].append({'name':'BellusMare | blue fitted lower rear valance','mesh':mi});g.j['scenes'][0]['nodes'].append(ni)
  print('blue fitted rear valance',len(ff),'contoured triangles')

def seam_parts(g,v,f):
 # Mounting joins on FRP flare/bumper junctions, subtle thin recessed-looking seam line.
 p=g.primitive('Graphic | flush fuel flap seam');vv=list(g.array(p['attributes']['POSITION']));nn=list(g.array(p['attributes']['NORMAL']));ff=list(g.array(p['indices']).reshape(-1,3));
 for sign in [1,-1]:
  ray=BodyRay(v,f,sign)
  for side in [-1,1]:
   path=[]
   for t in np.linspace(0,1,16):
    x=side*(.76+.18*t);y=(.57-.020*t) if sign>0 else (.605-.025*t);zz=ray.z(x,y)
    if zz is not None:path.append((x,y,zz))
   if len(path)<3:continue
   base=len(vv)
   for x,y,z in path:
    for off in [-.0016,.0016]:vv.append([x,y+off,z+sign*.0017]);nn.append([side*.34,0,sign*.94])
   for i in range(len(path)-1):a=base+i*2;ff.extend([(a,a+1,a+2),(a+1,a+3,a+2)])
 g.mesh(p,np.array(vv),unit(np.array(nn)),np.array(ff));node=next(o for o in g.j['nodes'] if o.get('name')=='Graphic | flush fuel flap seam');node['name']='BellusMare | panel and fuel flap seams'

def main(src,dest):
 dest.mkdir(exist_ok=True,parents=True)
 for variant in ['red','blue']:
  g=Model(src/f'neo-{variant}.glb');p,v,n,f,raw,n0=body_form(g,variant);front_parts(g,variant,v,f);v,n,f=rear_vents(g,variant,v,n,f);seam_parts(g,v,f);g.mesh(p,v,n,f)
  if variant=='blue':rear_insert(g,v,n,f)
  # Clear reverse/turn reflector should look like a glass lens, not a murky dark strip. Retain fitted lens geometry and map.
  for mat in g.j['materials']:
   if mat.get('name')=='Optics | rear clear turn/reverse map':mat['pbrMetallicRoughness']['metallicFactor']=.12;mat['pbrMetallicRoughness']['roughnessFactor']=.20
  print(variant,'body',len(v),'vertices',len(f),'triangles');g.save(dest/f'neo-{variant}.glb')

if __name__=='__main__':main(Path(sys.argv[1]),Path(sys.argv[2]))
