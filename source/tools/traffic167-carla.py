"""Integrate authored CARLA 0.9 vehicle shells from the openly redistributed
Valdrada glTF export (CARLA team, CC BY 4.0). Source original mesh geometry and
separate material groups, not a scan or generic procedural body. No source
wheel triangles: existing circular game wheels and axle tags are preserved.
Usage: python tools/traffic167-carla.py /path/to/authorized/glb/files"""
from pathlib import Path
import numpy as np,json,struct,base64,runpy,sys,hashlib
from PIL import Image,ImageDraw
W=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')));S=runpy.run_path(str(Path(__file__).with_name('traffic164-scans.py')));D=W['D'];src=Path(sys.argv[1]);ip=D/'index.html';s=ip.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
palette=S['materials']
def readglb(path):
 data=path.read_bytes();ln=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+ln]);buf=data[28+ln:]
 def get(i):
  a=doc['accessors'][i];b=doc['bufferViews'][a['bufferView']];ct={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']];cnt={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']];dt=np.dtype(ct);start=b.get('byteOffset',0)+a.get('byteOffset',0);stride=b.get('byteStride',cnt*dt.itemsize)
  v=np.ndarray((a['count'],cnt),dtype=dt,buffer=buf,offset=start,strides=(stride,dt.itemsize)).copy()
  if a.get('normalized') and np.issubdtype(dt,np.integer):v=v/np.iinfo(dt).max
  return v
 for mi,m in enumerate(doc['meshes']):
  for x in m['primitives']:
   a=x['attributes'];p=get(a['POSITION']);nor=get(a['NORMAL']);uv=get(a['TEXCOORD_0']) if 'TEXCOORD_0' in a else np.full((len(p),2),.5);f=get(x['indices']).reshape(-1,3)
   j=get(a['JOINTS_0']) if 'JOINTS_0' in a else np.zeros((len(p),4));w=get(a['WEIGHTS_0']) if 'WEIGHTS_0' in a else np.zeros((len(p),4))
   yield mi,x.get('material',0),doc['materials'][x.get('material',0)]['name'],p,nor,uv,f,j,w
def ss(a,b,v):t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
def atlasuv(mat,u):
 k=palette.index(mat);ij=np.array([k%6,k//6]);a=(ij+(.14+np.clip(u,0,1)*.72))/np.array([6,3]);a[:,1]=1-a[:,1];return a.astype(np.float32)
def morph(p,n):
 # Original source lives X-forward Y-up Z-right. Map source axle points to
 # actual existing game axles, preserve OEM length and roof height.
 if n=='corolla':
  z=np.interp(-p[:,1],[-2.5818,-1.3386,1.6270,2.6867],[-2.135,-1.137,1.273,2.135])
  y=np.interp(p[:,2],[.04,.42,1.6381],[0.,.278,1.36])
  x=(p[:,0]-.0822)*.82
  return np.column_stack((x,y,z)).astype(np.float32)
 if n=='prius':
  zs=[-2.2548,-1.3992442,1.4199431,2.25875];zt=[-2.23,-1.37,1.30,2.23]
  cy=.33373;ty=.308;h=1.48517;H=1.49;xsc=.95
 else:
  zs=[-5.57975,-2.6150517,3.0150497,4.685048];zt=[-3.495,-1.5,2.392,3.495]
  cy=.63457;ty=.365;h=4.24772;H=2.65;xsc=.62
 z=np.interp(p[:,0],zs,zt);z=np.where(p[:,0]<zs[0],zt[0]+(p[:,0]-zs[0])*(zt[1]-zt[0])/(zs[1]-zs[0]),z);z=np.where(p[:,0]>zs[-1],zt[-1]+(p[:,0]-zs[-1])*(zt[-1]-zt[-2])/(zs[-1]-zs[-2]),z);y=np.where(p[:,1]<=cy,p[:,1]*(ty/cy),ty+(p[:,1]-cy)*(H-ty)/(h-cy));x=p[:,2]*xsc
 # Match wheel track without narrowing exterior shoulders indiscriminately.
 if n=='prius':
  for za,zb,track in [(zs[1],zt[1],.76479),(zs[2],zt[2],.81425)]:
   r=np.hypot(p[:,0]-za,p[:,1]-cy);g=(1-ss(.41,.65,r))*ss(.45,.70,abs(p[:,2]));rad=np.hypot(z-zb,y-ty);fac=1-.105*g
   z=zb+(z-zb)*fac;y=ty+(y-ty)*fac
   x*=1+g*(.738/(track*xsc)-1)
 return np.column_stack((x,y,z)).astype(np.float32)
def normalmap(p,nor,n):
 # Transform exact authored normals using finite-difference Jacobian of same
 # morph as every source vertex; avoid freshly calculated faceted normals.
 d=1e-3;base=morph(p,n);J=np.stack([(morph(p+np.eye(3)[i]*d,n)-base)/d for i in range(3)],axis=-1);inv=np.linalg.pinv(J.astype(np.float64));out=np.einsum('bi,bij->bj',nor,inv);out/=np.maximum(np.linalg.norm(out,axis=1,keepdims=True),1e-8);return out.astype(np.float32)
def groups(n,i,name,p,uv,f,l,kind):
 fc=p[f].mean(1);m=np.full(len(f),'trim',dtype=object)
 if n=='prius':
  if i in (0,1):return np.full(len(f),'skip',dtype=object)
  dic={2:'black',3:'badge',4:'black',5:'chrome',6:'paint',7:'glass',8:'trim',9:'chrome',10:'amber',11:'head',12:'head',13:'chrome',14:'head',15:'chrome',16:'head',17:'reverse',18:'red',19:'red',20:'reverse',21:'plate'}
  m[:]=dic.get(i,'trim')
  if i==11:
   rear=fc[:,0]<0;m[rear]=np.where(fc[rear,1]>.95,'reverse','red')
  if i==8:
   # Authored pillars/seals and mirror shells, colour-match true outer mirrors.
   m[(abs(fc[:,2])>.89)&(fc[:,1]>.87)&(fc[:,0]>.75)]='paint'
  if i==4:m[(fc[:,1]>.45)&(abs(fc[:,2])>.60)]='chrome'
 else:
  if kind=='body':
   if i==0:m[:]='paint'
   elif i==2:m[:]='plate'
   else:
    # Separate actual source structural/decorative pieces from hidden seats,
    # wheel mechanics, steering assembly and full interior below opaque glass.
    m[:]='black';m[(abs(fc[:,2])>1.3)&(fc[:,1]>1.8)]='trim'
    m[(abs(fc[:,2])>1.65)&(fc[:,1]>2.0)]='chrome'
    inside=(abs(fc[:,2])<1.38)&(fc[:,1]>1.05)&(abs(fc[:,0])<4.2)
    if l=='far':m[inside]='skip'
  elif kind=='windows':m[:]='glass' if i==1 else 'head';m[(i==0)&(fc[:,0]<-3.8)&(fc[:,1]<2.0)]='red';m[(i==0)&(fc[:,0]<-3.8)&(fc[:,1]>3.)]='red'
  elif kind=='lights':m[:]='head';m[(fc[:,0]<-3.8)]='red'
 return m
def append(parts,p,no,uv,f,face_mat,n):
 # Each original material group has its own UV island. For lamp lenses use
 # physical lens-local coords (not a universal flat decal across the fascia).
 for mat in np.unique(face_mat):
  if mat=='skip':continue
  t=f[face_mat==mat];ix=np.unique(t);rem=np.full(len(p),-1,dtype=np.int32);rem[ix]=np.arange(len(ix));v=p[ix];u=np.full((len(v),2),.5)
  if mat in ('head','red','reverse','amber'):
   # One local optical texture per lens, mirrored across the vehicle.
   u[:,0]=np.clip((abs(v[:,0])-(.38 if n=='prius' else .50))/(.44 if n=='prius' else .48),0,1)
   u[:,1]=np.clip((v[:,1]-(.27 if n=='prius' else .40))/(.85 if n=='prius' else 1.0),0,1)
  elif mat=='plate':
   # Preserve original source plate shape and face UV.
   u[:,0]=np.clip(v[:,0]/.31+.5,0,1)
   u[:,1]=(v[:,1]-v[:,1].min())/max(.001,np.ptp(v[:,1]))
  parts.append((v,no[ix],atlasuv(mat,u),rem[t].astype(np.uint32),np.zeros(len(ix),np.uint8)))
def combine(parts):
 ps=[];ns=[];us=[];fs=[];ws=[];off=0
 for p,n,u,f,w in parts:ps.append(p);ns.append(n);us.append(u);fs.append(f+off);ws.append(w);off+=len(p)
 return np.concatenate(ps),np.concatenate(ns),np.concatenate(us),np.concatenate(fs),np.concatenate(ws)
def integrate(n,l):
 orig=W['read'](D/W['source'](n,l));r=base64.b64decode(meta[n]['lod'][l]);w=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);v,no,u,f=orig
 assert len(v)==len(w)
 wheel=f[(w[f]>0).all(1)];ix=np.unique(wheel);ren=np.full(len(v),-1,dtype=np.int32);ren[ix]=np.arange(len(ix))
 parts=[(v[ix],no[ix],u[ix],ren[wheel],w[ix])]
 files=[(src/'corolla-alt.glb','body')] if n=='corolla' else [(src/'carla-prius.glb','body')] if n=='prius' else [(src/'carla-rosa.glb','body'),(src/'carla-rosa-glass1.glb','windows'),(src/'carla-rosa-lights.glb','lights')]
 for path,kind in files:
  for mi,i,name,p,nor,uv,f,j,jw in readglb(path):
   if len(f)==0:continue
   # Only actual chassis-bound original polygons. Wheel geometry comes from
   # player's existing traffic-wheel system, and never remains doubled.
   ww=np.sum(jw*(j>0),axis=1);keep=(ww[f]<.5).all(1)
   f=f[keep]
   if n=='corolla':
    if mi in [0,3,8,9,13,14,15,16,21,22,23,24,25,26,31,32,33,34]:continue
    mat={0:'trim',1:'glass',2:'wiper',3:'glass',4:'glass',5:'badge',6:'chrome',7:'chrome',10:'paint',11:'paint',12:'trim',17:'black',18:'trim',19:'black',20:'black',27:'head',28:'chrome',29:'trim',30:'trim',35:'red'}.get(mi,'skip')
    m=np.full(len(f),mat,dtype=object)
    if mi==12:
     fc=p[f].mean(1);m[(abs(fc[:,0]-.0822)>.93)&(fc[:,2]>.85)]='paint';m[(abs(fc[:,0]-.0822)<.84)&(fc[:,2]<.72)]='black'
    if mi==35:
     fc=p[f].mean(1);m[(abs(fc[:,0]-.0822)>.67)&(fc[:,2]>.82)]='amber'
   else:m=groups(n,i,name,p,uv,f,l,kind)
   # Split triangle groups by source material and optical color. Front glass
   # and glass lens geometry are separate authored meshes in CARLA.
   P=morph(p,n);N=normalmap(p,nor,n)
   if n=='corolla':
    if mi==35:P[:,2]-=.016 # rear lens exterior, not behind its mounting slot
    if mi==27:P[:,2]+=.008
    if mi in (1,4):P+=N*.003
    if mi==12:P-=N*.004
    if mi in (28,29,30):P-=N*.003
   if n!='corolla':f=f[:,::-1] # permutation X/Y/Z -> Z/Y/X changes handedness
   if n=='corolla':
    # Compact per-source material island vertices; 12 mm is below distant pixel size.
    key=np.column_stack((np.round(P/(.024 if l=='far' else .0005)),np.round(N/(.65 if l=='far' else .12)))).astype(np.int32);_,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);f=inv[f];P=P[ix];N=N[ix];uv=uv[ix]
   append(parts,P,N,uv,f,m,n)
 P,N,U,F,T=combine(parts)
 # Discard degenerate or zero-normal faces from original export, not body panels.
 good=(np.linalg.norm(np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]),axis=1)>1e-10);F=F[good]
 W['write'](n,l,P,N,U,F);meta[n]['lod'][l]=W['encode'](T);print(n,l,len(P),len(F),'real authored shell and existing rolling wheels')
for n in ['prius','rosa','corolla']:
 for l in ['near','far']:integrate(n,l)
# Rosa has a material palette now rather than the old single-white texture.
# Paint colors are base/albedo, actual reflections remain live.
colors=['#d9ddd9','#334c5a','#16191b','#202528','#aeb6ba','#c5d0d5','#c91b23','#dc841d','#d5dce1','#e1e3d9','#1e252a','#20323e','#373d41','#aab4bb','#202225','#aab0ad','#1d2226','#28674c']
im=Image.new('RGB',(768,384));g=ImageDraw.Draw(im);S0=128
for i,c in enumerate(colors):
 x=i%6*S0;y=i//6*S0;g.rectangle((x,y,x+127,y+127),fill=c)
 if i in (5,6,7,8):
  for k in range(19,111,9):g.line((x+15,y+k,x+112,y+k),fill='#acbac2' if i in (5,8) else '#a53429' if i==6 else '#a96921',width=2)
 if i==9:
  g.rectangle((x+18,y+28,x+110,y+98),outline='#757c74',width=2);g.text((x+38,y+49),'横浜 200',fill='#2c4632');g.text((x+40,y+70),'87-64',fill='#2c4632')
im.save(D/'traffic164/rosa.jpg',quality=95,subsampling=0)
g.rectangle((0,0,127,127),fill='#cdd0ce')
im.save(D/'traffic164/corolla.jpg',quality=95,subsampling=0)
ip.write_text(s.replace('const WHEEL69='+q+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1))
