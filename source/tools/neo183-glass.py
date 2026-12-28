"""Re-form the Z33's two original glazed apertures as smooth, single curved panes.
The original boundary, rubber seal, side glass, paint and rest of each GLB are untouched.
Input/output folders contain reconstructed ordinary GLBs; pack-neo177.py handles transport.
"""
import json, struct, sys, pathlib, numpy as np
from scipy.interpolate import RBFInterpolator

class GLB:
 def __init__(self,path):
  b=path.read_bytes();n=struct.unpack_from('<I',b,12)[0];self.j=json.loads(b[20:20+n]);size=struct.unpack_from('<I',b,20+n)[0];self.buf=bytearray(b[28+n:28+n+size]);self.path=path
 def array(self,i):
  a=self.j['accessors'][i];v=self.j['bufferViews'][a['bufferView']];ct={5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'}[a['componentType']];d=np.dtype(ct);k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
  return np.ndarray((a['count'],k),dtype=d,buffer=self.buf,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',k*d.itemsize),d.itemsize)).copy()
 def add(self,a,type_,target):
  a=np.ascontiguousarray(a);self.buf.extend(b'\0'*(-len(self.buf)%4));vi=len(self.j['bufferViews']);self.j['bufferViews'].append({'buffer':0,'byteOffset':len(self.buf),'byteLength':a.nbytes,'target':target});self.buf.extend(a.tobytes());ai=len(self.j['accessors']);ac={'bufferView':vi,'componentType':5126 if a.dtype==np.dtype('<f4') else 5123,'count':len(a),'type':type_}
  if type_=='VEC3' and np.issubdtype(a.dtype,np.floating):ac.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
  self.j['accessors'].append(ac);return ai
 def primitive(self,name):
  node=next(o for o in self.j['nodes'] if o.get('name')==name);return self.j['meshes'][node['mesh']]['primitives'][0]
 def write_mesh(self,p,verts,normals,faces,uv=None):
  p['attributes']['POSITION']=self.add(np.array(verts,dtype='<f4'),'VEC3',34962);p['attributes']['NORMAL']=self.add(np.array(normals,dtype='<f4'),'VEC3',34962);p['indices']=self.add(np.array(faces,dtype='<u2').reshape(-1),'SCALAR',34963)
  if uv is not None:p['attributes']['TEXCOORD_0']=self.add(np.array(uv,dtype='<f4'),'VEC2',34962)
 def save(self,path):
  self.buf.extend(b'\0'*(-len(self.buf)%4));self.j['buffers'][0]['byteLength']=len(self.buf);js=json.dumps(self.j,separators=(',',':'),ensure_ascii=False).encode();js+=b' '*(-len(js)%4);out=struct.pack('<4sII',b'glTF',2,12+8+len(js)+8+len(self.buf))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(self.buf),b'BIN\0')+self.buf;path.write_bytes(out)

class Surface:
 def __init__(self,old,lift):
  # The first ring is the measured original aperture; preserve it bit-for-bit.
  self.N=(len(old)-1)//2;self.edge=old[:self.N].astype(float);self.center=old[-1,[0,2]].astype(float)
  pts=np.vstack((self.edge,old[-1:].astype(float)));pts[-1,1]+=lift
  self.mid=pts[:,[0,2]].mean(0);self.scale=np.ptp(pts[:,[0,2]],axis=0);self.fit=RBFInterpolator((pts[:,[0,2]]-self.mid)/self.scale,pts[:,1],kernel='thin_plate_spline',degree=2,smoothing=.00065)
 def y(self,p):return self.fit((p-self.mid)/self.scale)
 def normal(self,p):
  eps=.0005;dx=(self.y(p+[eps,0])-self.y(p-[eps,0]))/(2*eps);dz=(self.y(p+[0,eps])-self.y(p-[0,eps]))/(2*eps);n=np.column_stack((-dx,np.ones(len(p)),-dz));return n/np.linalg.norm(n,axis=1)[:,None]
 def mesh(self,rings=8):
  # Eight nested rows avoid the former two-ring/large triangular fan.
  edge=self.edge[:,[0,2]];p=np.concatenate([self.center+(edge-self.center)*(1-i/rings) for i in range(rings)]+[self.center[None]])
  verts=np.column_stack((p[:,0],self.y(p),p[:,1]));verts[:self.N]=self.edge
  faces=[];N=self.N
  for r in range(rings-1):
   for i in range(N):
    a=r*N+i;b=r*N+(i+1)%N;c=a+N;d=b+N;faces.extend([(a,d,b),(a,c,d)])
  for i in range(N):faces.append(((rings-1)*N+i,rings*N,(rings-1)*N+(i+1)%N))
  return verts,self.normal(p),np.array(faces)

def angles(v,f):
 tri=v[f];n=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]);n/=np.linalg.norm(n,axis=1)[:,None];edges={};a=[]
 for i,face in enumerate(f):
  for k in range(3):
   key=tuple(sorted((face[k],face[(k+1)%3])))
   if key in edges:a.append(np.degrees(np.arccos(np.clip(n[i]@n[edges[key]],-1,1))))
   else:edges[key]=i
 return np.percentile(a,[50,95,99,100])

def shift_wiper(g,node,surf):
 p=g.j['meshes'][node['mesh']]['primitives'][0];v=g.array(p['attributes']['POSITION']).astype(float);f=g.array(p['indices']).reshape(-1,3);xz=v[:,[0,2]];center=xz.mean(0);_,_,vh=np.linalg.svd(xz-center,full_matrices=False);axis=vh[0];t=(xz-center)@axis;cl=center+t[:,None]*axis
 # Shift the cross-sections as rigid sections, so rubber thickness is retained.
 coef=np.polyfit(t,v[:,1],1);old=np.polyval(coef,t)
 if 'blade' in node['name']:
  # The blade lies against the pane; each cross-section gets one smooth translation.
  d=np.maximum(0,surf.y(cl)+.008-old)
 else:
  # The pivot is outside the aperture and stays bolted to the original cowl.
  # The straight arm rises towards the blade, rather than snapping at the pane edge.
  z=cl[:,1];end=np.argmin(z);travel=(z.max()-z)/max(1e-8,np.ptp(z));rise=max(0,float(surf.y(cl[end:end+1])[0]+.012-old[end]));d=rise*travel
 v[:,1]+=d
 # Keep the original small mechanical component normals; rotation is local and modest.
 p['attributes']['POSITION']=g.add(v.astype('<f4'),'VEC3',34962)
 print(node['name'],'rise max mm',round(float(d.max()*1000),1))

def visor(g,surf):
 p=g.primitive('Windshield visor');v=g.array(p['attributes']['POSITION']);uv=g.array(p['attributes']['TEXCOORD_0']);f=g.array(p['indices']).reshape(-1,3);vv=[];uu=[];ff=[];N=2
 for face in f:
  rows=[]
  for i in range(N+1):
   row=[]
   for k in range(N+1-i):
    w=np.array([1-(i+k)/N,i/N,k/N]);pos=w@v[face];row.append(len(vv));vv.append(pos);uu.append(w@uv[face])
   rows.append(row)
  for i in range(N):
   for k in range(N-i):
    ff.append((rows[i][k],rows[i+1][k],rows[i][k+1]))
    if k<N-i-1:ff.append((rows[i+1][k],rows[i+1][k+1],rows[i][k+1]))
 vv=np.array(vv);xz=vv[:,[0,2]];vv[:,1]=surf.y(xz)+.0045
 f=np.array(ff);t=vv[f];nr=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);
 if np.median(nr[:,1])<0:f=f[:,[0,2,1]]
 g.write_mesh(p,vv,surf.normal(xz),f,np.array(uu))

if __name__=='__main__':
 src=pathlib.Path(sys.argv[1]);dst=pathlib.Path(sys.argv[2]);dst.mkdir(exist_ok=True,parents=True)
 for variant in ('red','blue'):
  g=GLB(src/f'neo-{variant}.glb');surfaces=[]
  for name,lift in [('Glass | windshield',.018),('Glass | hatch',.009)]:
   p=g.primitive(name);old=g.array(p['attributes']['POSITION']);f0=g.array(p['indices']).reshape(-1,3);surf=Surface(old,lift);v,n,f=surf.mesh();assert np.array_equal(v[:surf.N].astype(np.float32),old[:surf.N]);assert np.isfinite(n).all();assert (n[:,1]>0).all()
   print(variant,name,'faces',len(f0),'->',len(f),'adjacent angles',angles(old,f0).round(2),'->',angles(v,f).round(2));g.write_mesh(p,v,n,f);surfaces.append(surf)
  visor(g,surfaces[0]);
  for node in g.j['nodes']:
   if 'Wiper | flat metal arm' in node['name'] or 'Wiper | blade' in node['name']:shift_wiper(g,node,surfaces[0])
  g.save(dst/f'neo-{variant}.glb')
