"""Read deployed Z33 geometry, prove continuous panes remain unchanged by subsequent body refinements."""
from pathlib import Path
import hashlib, gzip, json, tempfile, importlib.util, numpy as np
from collections import Counter, defaultdict
root=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('neo183',root/'tools/neo183-glass.py');mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
baseline='d0a5bdfc7e7528f01b0bb8eb13a46cfefc588e8f6fc3ec709dfa366cbd05576e'
folder=root/'dist/neo177';manifest=json.loads((folder/'manifest.json').read_text())
with tempfile.TemporaryDirectory() as td:
 for variant,cfg in manifest.items():
  raw=bytearray(gzip.decompress((folder/cfg['file']).read_bytes()))
  for im in cfg['images']:raw[im['offset']:im['offset']+im['size']]=(folder/im['file']).read_bytes()
  assert hashlib.sha256(raw).hexdigest()==cfg['sha256'];f=Path(td)/'car.glb';f.write_bytes(raw);g=mod.GLB(f);h=hashlib.sha256()
  for name in ['Glass | windshield','Glass | hatch','Glass | side 1','Glass | side -1','Windshield visor','Seal | clean fitted window edge windshield','Seal | clean fitted window edge hatch']:
   p=g.primitive(name)
   for i in p['attributes'].values():h.update(g.array(i).tobytes())
   h.update(g.array(p['indices']).tobytes())
  assert h.hexdigest()==baseline,'V183 glazing changed'
  for name,old_i,N in [('Glass | windshield',9,84),('Glass | hatch',15,80)]:
   p=g.primitive(name);x=g.array(p['attributes']['POSITION']);norm=g.array(p['attributes']['NORMAL']);f=g.array(p['indices']).reshape(-1,3)
   assert np.array_equal(x[:N],g.array(old_i)[:N]);assert len(x)==N*8+1;assert len(set(map(tuple,x)))==len(x)
   assert np.isfinite(norm).all() and (norm[:,1]>0).all() and np.max(np.abs(np.linalg.norm(norm,axis=1)-1))<.00001
   t=x[f];cross=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);assert (cross[:,1]>0).all(),'folded/degenerate pane'
   edge=Counter(tuple(sorted((int(face[i]),int(face[(i+1)%3])))) for face in f for i in range(3));assert all(c in (1,2) for c in edge.values());boundary={e for e,v in edge.items() if v==1};assert boundary=={tuple(sorted((i,(i+1)%N))) for i in range(N)}
   assert len(x)-len(edge)+len(f)==1,'pane must be one disk with no holes'
   adjacent=mod.angles(x,f);assert adjacent[-1]<(11 if N==84 else 4)
   print(variant,name,len(f),'triangles; closed original edge, outward smooth normals, max facet angle',round(adjacent[-1],2))
  print(variant,'all V183 glass, windshield visor and seals bit-exact')
assert sum(p.stat().st_size for p in folder.iterdir())<3700000
