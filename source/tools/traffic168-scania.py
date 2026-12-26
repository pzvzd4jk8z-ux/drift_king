"""Refine the original Scania R cab windscreen rather than paint a fake window.
The original glass is precisely atlas material 34; source opening edge vertices
remain fixed. Subdivide only actual forward-facing glass triangles, introduce
a subtle 25 mm crown and recompute coherent curved normals. Replace its
incorrect low-roughness detection in shader by exact glass material marker.
Original cab, trailer, wheel coordinates and original UVs everywhere else are retained.
"""
from pathlib import Path
import math,numpy as np,runpy,json,base64
W=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')));C=runpy.run_path(str(Path(__file__).with_name('traffic168-chassis.py')))['Chassis'];D=W['D'];ip=D/'index.html';s=ip.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
def ss(a,b,v):u=np.clip((v-a)/(b-a),0,1);return u*u*(3-2*u)
def crown(x,y):
 # zero at the windscreen frame/top/bottom. Smooth bowed centre, not a second
 # pane overlapping original; 25 mm peak on ~1.9 m wide glass.
 return .025*(1-ss(.20,.83,abs(x)))*ss(2.025,2.13,y)*(1-ss(2.66,2.775,y))
def main():
 for lod in ('near','far'):
  p,n,u,f=W['read'](D/W['source']('scania-semi',lod));r=base64.b64decode(meta['scania-semi']['lod'][lod]);tag=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);assert len(tag)==len(p)
  tile=np.floor(u[:,0]*10).astype(int)+10*np.floor((1-u[:,1])*5).astype(int)
  sel=(tile[f]==34).all(1)&(p[f,1].min(1)>1.85)&(p[f,1].max(1)<3.05)&(p[f,2].min(1)>5.8)&(tag[f]==0).all(1)
  forward=sel&(n[f,2].mean(1)>.57)&(p[f,2].min(1)>7.55)
  assert forward.sum()>=4 and sel.sum()>=20
  # all true cabin glass has dedicated material marker in original mesh.
  pieces=[(p,n,u, f[~sel],tag)]
  for indices,isfront in [(f[sel&~forward],False),(f[forward],True)]:
   P=[];N=[];F=[];segments=4 if isfront and lod=='near' else 2 if isfront else 1
   for tri in indices:
    pp=p[tri];nn=n[tri];off=len(P);rows=[]
    for a in range(segments+1):
     row=[]
     for b in range(segments+1-a):
      v=np.array([1-(a+b)/segments,a/segments,b/segments]);xyz=v@pp;norm=v@nn
      if isfront:
       x,y,z=xyz;dX=(crown(x+.0005,y)-crown(x-.0005,y))/.001;dY=(crown(x,y+.0005)-crown(x,y-.0005))/.001
       xyz[2]+=crown(x,y);norm=np.array([norm[0]-dX*norm[2],norm[1]-dY*norm[2],norm[2]])
      norm/=np.linalg.norm(norm);row.append(len(P));P.append(xyz);N.append(norm)
     rows.append(row)
    for a in range(segments):
     for b in range(segments-a):
      F.append([rows[a][b],rows[a+1][b],rows[a][b+1]])
      if b<segments-a-1:F.append([rows[a+1][b],rows[a+1][b+1],rows[a][b+1]])
   P=np.array(P,np.float32);N=np.array(N,np.float32);U=np.column_stack([np.full(len(P),1.12 if isfront else 1.18),np.clip((P[:,1]-2.0)/.9,0,1)]).astype(np.float32)
   pieces.append((P,N,U,np.array(F,np.uint32),np.zeros(len(P),np.uint8)))
  # Wipers sit on the glass surface, at its lower edge, using measured slope.
  # Gasket/side-window borders from source preserved. Wipers parked, two ends.
  m=C(lod)
  def surf(x,y):return 7.728-.111*(y-2.014)+crown(x,y)+.014
  for x in (-.68,.14):
   a=np.array([x,2.054,surf(x,2.054)]);b=np.array([x+.26,2.15,surf(x+.26,2.15)]);c=np.array([x+.57,2.187,surf(x+.57,2.187)])
   m.tube(a,b,.012,mat='rimDark',seg=6);m.tube(b,c,.008,mat='rimDark',seg=6)
   # narrow rubber blade follows original glass curvature in 3 sections
   for i in range(4):
    xx=x+.19+i*.13;yy=2.166+(xx-x-.19)*.045
    dx=xx+.13;dy=2.166+(dx-x-.19)*.045
    m.tube((xx,yy,surf(xx,yy)+.006),(dx,dy,surf(dx,dy)+.006),.008,mat='rimDark',seg=6)
  # Lighting and badge already present in the authored source. Only wiper
  # mesh appends, never duplicates cabin shell or mirror geometry.
  pieces.append(m.arrays())
  off=0;ps=[];ns=[];us=[];fs=[];ws=[]
  for P,N,U,F,T in pieces:ps.append(P);ns.append(N);us.append(U);fs.append(F+off);ws.append(T);off+=len(P)
  P=np.concatenate(ps);N=np.concatenate(ns);U=np.concatenate(us);F=np.concatenate(fs);T=np.concatenate(ws)
  ix=np.unique(F);rem=np.full(len(P),-1,dtype=np.int64);rem[ix]=np.arange(len(ix));P,N,U,T,F=P[ix],N[ix],U[ix],T[ix],rem[F]
  W['write']('scania-semi',lod,P,N,U,F);meta['scania-semi']['lod'][lod]=W['encode'](T);print(lod,'glass',sel.sum(),'original faces, crown',round(float(max(crown(P[U[:,0]>1.,0],P[U[:,0]>1.,1]))),3),'wipers',len(m.f))
 ip.write_text(s.replace('const WHEEL69='+q+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1))
if __name__=='__main__':main()
