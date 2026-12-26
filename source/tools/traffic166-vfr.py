"""NC30 mirror stalks attach to the existing front fairing. Geometry in the
existing draw stream, not free-floating reflector discs. Input V165 VFR."""
import runpy,numpy as np,math,json,base64
from pathlib import Path
M=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')));D=M['D'];p=D/'index.html';s=p.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
for l in ['near','far']:
 v,no,uv,f=M['read'](D/M['source']('vfr',l));m=M['Mesh']()
 for side in (-1,1):
  a=np.array([side*.135,.929,.537]);b=np.array([side*.236,1.00,.535]);c=np.array([side*.322,1.020,.535])
  rows=[];seg=10 if l=='near' else 6
  for i,pt in enumerate([a,b,c]):
   d=([a,b,c][min(2,i+1)]-[a,b,c][max(0,i-1)]);d/=np.linalg.norm(d);u=np.cross(d,[0,0,1.]);u/=np.linalg.norm(u);ww=np.cross(d,u)
   rows.extend([pt+.009*(u*np.cos(t)+ww*np.sin(t)) for t in np.arange(seg)*2*np.pi/seg])
  ff=[]
  for i in range(2):
   for j in range(seg):
    a0=i*seg+j;b0=i*seg+(j+1)%seg;c0=a0+seg;d0=b0+seg;ff.extend([[a0,b0,c0],[b0,d0,c0]])
  m.patch(rows,ff,'rimDark',0)
 pp,nn,uu,ff,tag=m.arrays();r=base64.b64decode(meta['vfr']['lod'][l]);w=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);assert len(w)==len(v)
 M['write']('vfr',l,np.r_[v,pp],np.r_[no,nn],np.r_[uv,uu],np.r_[f,ff+len(v)]);meta['vfr']['lod'][l]=M['encode'](np.r_[w,tag])
p.write_text(s.replace('const WHEEL69='+q+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1))
