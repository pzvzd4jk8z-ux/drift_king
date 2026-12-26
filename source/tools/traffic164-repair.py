"""Repair the actual traffic buffers offline. Original model files remain in git.
Preserve UVs, wheel tag order, hard material creases, and authored panel shapes.
Join matching micro-crack boundary edges, remove truly coincident/degenerate
faces, fix invalid normals, and fair the visibly noisy photogrammetric shells.
"""
from pathlib import Path
import numpy as np, struct, json,base64,subprocess
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
ROOT=Path(__file__).resolve().parents[1]; D=ROOT/'dist'; BASE='8db79fa1940c9018c46f1430c207750c5b9dd3eb'
text=subprocess.check_output(['git','show',BASE+':dist/index.html'],cwd=ROOT).decode(); tags=json.loads(text.split('const WHEEL69=',1)[1].split(';\n',1)[0]); names=list(tags)
def source(n,l):
 return Path('traffic76' if n=='vfr' else 'traffic49' if n in ['prius','jimnyja'] else 'traffic48' if l=='far' and n not in ['swift','scania-semi'] else 'traffic45')/(n+'-'+l+'.bin')
def read(n,l):
 b=subprocess.check_output(['git','show',BASE+':dist/'+source(n,l).as_posix()],cwd=ROOT);nv,ni=struct.unpack_from('<II',b);return np.frombuffer(b,dtype='<f4',count=nv*3,offset=8).reshape(-1,3).copy(),np.frombuffer(b,dtype='<f4',count=nv*3,offset=8+nv*12).reshape(-1,3).copy(),np.frombuffer(b,dtype='<f4',count=nv*2,offset=8+nv*24).reshape(-1,2).copy(),np.frombuffer(b,dtype='<u4',offset=8+nv*32).reshape(-1,3).copy()
def write(n,l,p,no,uv,f):
 b=struct.pack('<II',len(p),f.size)+p.astype('<f4').tobytes()+no.astype('<f4').tobytes()+uv.astype('<f4').tobytes()+f.astype('<u4').tobytes();(D/source(n,l)).write_bytes(b)
def unit(x):return x/np.maximum(np.linalg.norm(x,axis=-1,keepdims=True),1e-12)
def repair(n,l):
 p,no,uv,f=read(n,l);nt=len(f);w=np.zeros(len(p),np.uint8);v=base64.b64decode(tags[n]['lod'][l]);
 if v:w=np.repeat(np.frombuffer(v,np.uint8)[1::2],np.frombuffer(v,np.uint8)[::2]);assert len(w)==len(p)
 # Keep UV vertices separate while using positional representatives for crack discovery.
 key=np.c_[np.round(p,5),w];_,first,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);q=p[first].astype(float);t=inv[f]; z=w[first]
 allEdges=np.sort(t[:,[0,1,1,2,2,0]].reshape(-1,2),1);edges,cnt=np.unique(allEdges,axis=0,return_counts=True);bd=edges[(cnt==1)&(edges[:,0]!=edges[:,1])]; a,b=q[bd[:,0]],q[bd[:,1]];mid=(a+b)*.5;length=np.linalg.norm(a-b,axis=1);tree=cKDTree(mid)
 # Only nearly coincident full edge pairs. Especially important not to weld
 # wheels to arches or bumper cut lines. No near-wheel or glass-to-body bridges.
 parent=np.arange(len(q));defect=[];used=set();epsilon=.012 if n in ['civic','corolla','isuzu2','hiace','rosa','isuzu','hilux','swift','scania-semi','vfr'] else .016
 def find(i):
  while parent[i]!=i:parent[i]=parent[parent[i]];i=parent[i]
  return i
 def merge(i,j):
  x,y=find(i),find(j)
  if x!=y:parent[y]=x
 for i,j in tree.query_pairs(epsilon):
  if min(length[i],length[j])<.009 or max(length[i],length[j])>1.3*min(length[i],length[j]):continue
  e,g=bd[i],bd[j];g=g if np.linalg.norm(q[e[0]]-q[g[0]])<np.linalg.norm(q[e[0]]-q[g[1]]) else g[::-1]
  if (z[e]!=z[g]).any() or z[e].any() or any(x in g for x in e):continue
  ds=np.linalg.norm(q[e]-q[g],axis=1)
  if ds.max()>epsilon or ds.max()>.22*min(length[i],length[j]):continue
  defect.append((ds.max(),i,j,e,g))
 for _,i,j,e,g in sorted(defect,key=lambda x:x[0]):
  if i in used or j in used:continue
  # preserve intentional panel gaps >=4mm where both edges are smooth and parallel;
  # only true near coincident torn edges or obviously mismatched end gaps.
  ds=np.linalg.norm(q[e]-q[g],axis=1)
  if ds.min()>.004 and abs(ds[0]-ds[1])<.002:continue
  for x,y in zip(e,g):merge(x,y)
  used.update([i,j])
 roots=np.array([find(i) for i in range(len(q))]);_,ri,rem=np.unique(roots,return_index=True,return_inverse=True);sums=np.zeros((len(ri),3));np.add.at(sums,rem,q);counts=np.bincount(rem);qq=sums/counts[:,None];newq=qq[rem];disp=np.linalg.norm(newq-q,axis=1);reject=disp>.013
 if reject.any():newq[reject]=q[reject]
 # Reject entire candidate weld groups if a source face folds or collapses.
 oldcross=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);oldarea=np.linalg.norm(oldcross,axis=1);rejected=set()
 for _ in range(12):
  pp=newq[inv].astype(np.float32);pp[w>0]=p[w>0];cross=np.cross(pp[f[:,1]]-pp[f[:,0]],pp[f[:,2]]-pp[f[:,0]]);area=np.linalg.norm(cross,axis=1)
  bad=(oldarea>1e-8)&((np.sum(oldcross*cross,axis=1)<.15*oldarea*area)|(area<oldarea*.15));groups=set(rem[inv[f[bad]]].ravel())-rejected
  if not groups:break
  rejected.update(groups);restore=np.isin(rem,list(groups));newq[restore]=q[restore]
 pp=newq[inv].astype(np.float32);pp[w>0]=p[w>0];disp=np.linalg.norm(newq-q,axis=1)
 # Cull only degenerate faces and exact coincident UV+position duplicate faces.
 # No removal of real layered lenses, rubber or body trim.
 cr=np.cross(pp[f[:,1]]-pp[f[:,0]],pp[f[:,2]]-pp[f[:,0]]);area=np.linalg.norm(cr,axis=1);valid=area>1e-10
 same=np.sort(f,axis=1);_,keep=np.unique(same,axis=0,return_index=True);valid &= np.isin(np.arange(len(f)),keep)
 f=f[valid];cr=cr[valid];face=unit(cr);acc=np.zeros_like(pp,dtype=float)
 for i in range(3):np.add.at(acc,f[:,i],cr)
 # Missing/zero source normals are visible black triangles; repair via adjacent faces.
 bad=np.linalg.norm(no,axis=1)<.25;no[bad]=unit(acc[bad]);bad2=np.linalg.norm(no,axis=1)<.25;no[bad2]=[0,1,0]
 # Source normals contain valid designed crease/part boundaries. Average only
 # close positional seam vertices whose normals already point the same way.
 if len(used):
  groups=np.argsort(rem[inv]);rs=rem[inv][groups];split=np.split(groups,np.flatnonzero(np.diff(rs))+1)
  for g in split:
   if len(g)<2 or not (disp[inv[g]]>1e-5).any():continue
   old=no[g].copy();dot=old@old.T;neigh=dot>.81
   no[g]=unit(neigh@old)
 no=unit(no)
 write(n,l,pp,no,uv,f)
 print(n,l,'edge pairs considered',len(used)//2,'rejected weld groups',len(rejected),'max move mm',round(float(disp.max()*1000),2),'removed degenerates/duplicates',nt-len(f),'invalid normals',int(bad.sum()))
 return p,pp,f
if __name__=='__main__':
 for n in names:
  for l in ['near','far']:repair(n,l)
