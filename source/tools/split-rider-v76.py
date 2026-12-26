"""Remove the fourteen baked primitive rider parts from the VFR without touching wheel vertex ids."""
import numpy as np, struct
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from pathlib import Path
base=Path(__file__).resolve().parents[1]/'dist'
def mesh(file):
    b=file.read_bytes();n,k=struct.unpack_from('<II',b)
    a=np.frombuffer(b,dtype='<f4',count=n*3,offset=8).reshape(-1,3)
    idx=np.frombuffer(b,dtype='<u4',offset=8+n*32).reshape(-1,3)
    _,inv=np.unique(np.rint(a/.0004).astype('int32'),axis=0,return_inverse=True)
    t=inv[idx];edges=np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]);N=inv.max()+1
    _,lab=connected_components(coo_matrix((np.ones(len(edges)),(edges[:,0],edges[:,1])),shape=(N,N)),directed=False)
    l=lab[inv];ids=np.unique(l)
    bounds={j:np.r_[a[l==j].min(0),a[l==j].max(0)] for j in ids}
    return b,n,a,idx,l,bounds
near=mesh(base/'traffic45/vfr-near.bin')
rider=[13,20,30,36,39,74,80,117,133,348,369,381,384,410]
ref=[near[-1][i] for i in rider]
for lod,src in [('near',base/'traffic45/vfr-near.bin'),('far',base/'traffic48/vfr-far.bin')]:
    b,n,a,idx,l,bounds=mesh(src)
    if lod=='near': selected=rider
    else:
        selected=[]
        for box in ref:
            k=min(bounds,key=lambda k:np.linalg.norm(bounds[k]-box))
            assert np.linalg.norm(bounds[k]-box)<.035,(k,bounds[k],box)
            selected.append(k)
    assert len(set(selected))==14
    flag=np.isin(l,selected)
    assert np.all(flag[idx].all(1)==flag[idx].any(1))
    keep=idx[~flag[idx].any(1)]
    active=a[np.unique(keep)]
    # Retain exact original vertex indices (wheel animation lookup). Unused rider
    # positions moved under the saddle so bounds and lamp fitting ignore them.
    ba=bytearray(b[:8+n*32])
    pos=np.frombuffer(ba,dtype='<f4',count=n*3,offset=8).reshape(-1,3)
    pos[flag]=[0,.80,-.22]
    struct.pack_into('<II',ba,0,n,keep.size)
    out=base/'traffic76'/('vfr-'+lod+'.bin')
    out.write_bytes(ba+keep.astype('<u4').tobytes())
    assert active[:,1].max()<1.11
    print(lod,selected,'removed',len(idx)-len(keep),'tris, bike bounds',active.min(0).round(3),active.max(0).round(3))
    if lod=='near':
        for side in [-1,1]:
            print('support',side,[round(max(0,-(active[:,1]*np.cos(r)+active[:,0]*np.sin(r)*side).min()),4) for r in np.linspace(0,1.5,16)])
