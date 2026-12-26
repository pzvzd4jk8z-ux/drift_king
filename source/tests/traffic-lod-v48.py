"""Asset regression: compare active distant meshes to the original close meshes.
Requires numpy and Pillow. Run from any directory with Python 3.
"""
import struct
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1] / 'dist'
source = root / 'traffic45'
repaired = root / 'traffic48'
views = [(1,0,0), (0,0,1), (0,1,0), (.75,.35,.8), (.75,.35,-.8)]

def read(path):
    b = path.read_bytes()
    n, k = struct.unpack_from('<II', b)
    assert len(b) == 8+n*32+k*4 and k % 3 == 0
    p = np.frombuffer(b,dtype='<f4',count=n*3,offset=8).reshape(-1,3)
    normals = np.frombuffer(b,dtype='<f4',count=n*3,offset=8+n*12).reshape(-1,3)
    uv = np.frombuffer(b,dtype='<f4',count=n*2,offset=8+n*24)
    t = np.frombuffer(b,dtype='<u4',count=k,offset=8+n*32).reshape(-1,3)
    assert np.isfinite(p).all() and np.isfinite(normals).all() and np.isfinite(uv).all()
    assert t.max() < n
    return p, normals, t

def mask(p,t,ref,cam,sz=180):
    cam = np.array(cam); cam = cam/np.linalg.norm(cam)
    east = np.cross([0,1,0],cam)
    east = east/np.linalg.norm(east) if np.linalg.norm(east)>1e-6 else np.array([1.,0,0])
    up = np.cross(cam,east)
    q = np.stack([ref@east,-ref@up],1);low = q.min(0);factor=(sz-8)/max(np.ptp(q,axis=0))
    proj=(np.stack([p@east,-p@up],1)-low)*factor+4
    img=Image.new('1',(sz,sz));draw=ImageDraw.Draw(img)
    for f in proj[t]:draw.polygon([tuple(pt) for pt in f],fill=1)
    return np.array(img,dtype=bool)

for path in sorted(source.glob('*-near.bin')):
    name=path.name[:-9]; p,n,t=read(path)
    chosen=(source if name in ('swift','scania-semi') else repaired)/(name+'-far.bin')
    pp,nn,tt=read(chosen)
    ref=[mask(p,t,p,v) for v in views]
    values=[np.count_nonzero(a&b)/max(1,np.count_nonzero(a|b))
            for a,b in zip(ref,[mask(pp,tt,p,v) for v in views])]
    ratio=np.ptp(pp,axis=0)/np.ptp(p,axis=0)
    assert min(values)>=.96,(name,values)
    assert np.all((ratio>=.97)&(ratio<=1.03)),(name,ratio)
    if chosen.parent==repaired:assert np.allclose(np.linalg.norm(nn,axis=1),1,atol=.002)
    print(name,len(tt),'triangles','min silhouette overlap',round(min(values),4))
print('All 13 vehicle LODs preserve dimensions and silhouettes.')
