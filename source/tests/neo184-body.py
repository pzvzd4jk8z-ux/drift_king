"""Check actual authored BellusMare 2022 geometry, distinct red/blue bodykit, and protected surfaces."""
from pathlib import Path
import hashlib,gzip,json,tempfile,importlib.util,numpy as np
root=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('z',root/'tools/neo184-body.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
def affected(name):return name=='BODY | Z33 BellusMare outer shell' or name.startswith(('BellusMare | sculpted front chin splitter','BellusMare | splitter fasteners','BellusMare | smooth swept front canard','BellusMare | rear valance dark vent slit','Hood | flush quarter-turn aero latch','BellusMare | blue fitted lower rear valance')) or name in ('Graphic | flush fuel flap seam','BellusMare | panel and fuel flap seams','Kit | dark radiator intake backing','Kit | horizontal intercooler finning','Graphic | actual honeycomb intake grille','Front plate mount','Track plate white','Graphic | plate number')
base={'red':'597814d7ba6af214832405371017a636ca15dc95704a5b8165a8eab9912df058','blue':'4e322ab35e9e01139229754f458af90441c30e8ac458bba38c1220b6124210a5'}
folder=root/'dist/neo177';manifest=json.loads((folder/'manifest.json').read_text())
with tempfile.TemporaryDirectory() as td:
 for variant,cfg in manifest.items():
  raw=bytearray(gzip.decompress((folder/cfg['file']).read_bytes()))
  for im in cfg['images']:raw[im['offset']:im['offset']+im['size']]=(folder/im['file']).read_bytes()
  assert hashlib.sha256(raw).hexdigest()==cfg['sha256'];p=Path(td)/'car.glb';p.write_bytes(raw);g=m.Model(p);h=hashlib.sha256()
  for n in g.j['nodes']:
   name=n.get('name','')
   if 'mesh' not in n or affected(name):continue
   h.update(name.encode())
   for q in g.j['meshes'][n['mesh']]['primitives']:
    for k,i in sorted(q['attributes'].items()):h.update(k.encode());h.update(g.array(i).tobytes())
    h.update(g.array(q['indices']).tobytes())
  assert h.hexdigest()==base[variant], 'non-targeted mesh changed'
  p=g.primitive('BODY | Z33 BellusMare outer shell');a=g.array(p['attributes']['POSITION']);n=g.array(p['attributes']['NORMAL']);f=g.array(p['indices']).reshape(-1,3);q=a[:10276];x,y,z=q.T;protected=~(((y>1.10)&(abs(x)<.67)&(z>-.86)&(z<.16))|((y>.55)&(abs(x)<.64)&(z>.73)&(z<2.03))|((y>.10)&(y<.40)&(abs(x)<.50)&(z>1.95))|((y>.07)&(y<.54)&(abs(x)>.48)&(z>1.69)))
  # The old vertex IDs are retained exactly; additional vertices exist only to cut actual vents.
  assert np.count_nonzero(protected)==7507 and hashlib.sha256(q[protected].tobytes()).hexdigest()=='5eb0034179a2b16c21cd07dbaaa811efee30c7e314b27e1f9d1859b83a995679';
  t=a[f];assert (np.linalg.norm(np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]),axis=1)>1e-10).all();assert np.isfinite(n).all();assert np.max(abs(np.linalg.norm(n,axis=1)-1))<.00001
  r=m.BodyRay(a,f,-1);vents=[r.z(s*(.925-.039*k),.425) for s in [-1,1] for k in range(4)]
  assert all(q is None for q in vents) if variant=='blue' else all(q is not None for q in vents)
  for name in ['Hood | flush quarter-turn aero latch','Hood | flush quarter-turn aero latch.001']:
   nd=next(o for o in g.j['nodes'] if o['name']==name);assert ('mesh' in nd)==(variant=='red')
  nd=next(o for o in g.j['nodes'] if o['name']=='BellusMare | sculpted front chin splitter');assert len(g.j['meshes'][nd['mesh']]['primitives'])==(1 if variant=='red' else 2)
  for name in ['BellusMare | smooth swept front canard','BellusMare | smooth swept front canard.001']:
   q=g.primitive(name);v=g.array(q['attributes']['POSITION']);assert len(v)>=60
  assert len([o for o in g.j['nodes'] if o.get('name','').startswith('BellusMare | rear valance dark vent slit')])==(8 if variant=='blue' else 0)
  print(variant,'7507 protected original body verts, all glass/cabin/wheels unchanged; distinct chin, bonnet catches, physical vent apertures; no degenerate faces')
assert sum(p.stat().st_size for p in folder.iterdir())<3700000
