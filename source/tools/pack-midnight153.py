"""Lossless packing of two authentic exterior LODs. Shared exact vertex data;
both index streams remain unchanged in shape, and no player model is touched."""
import base64,gzip,json,sys,struct
from pathlib import Path
dist=Path(__file__).resolve().parents[1]/'dist'/'midnight153'
enc=lambda x:base64.b64encode(x).decode()
dec=base64.b64decode
def indices(q):return [x[0] for x in struct.iter_unpack('<I' if q.get('wide') else '<H',dec(q['i']))]
def pack(p):
 q=json.loads(gzip.decompress(p.read_bytes()));before=p.stat().st_size
 if q.get('packed153'):return
 for i,(a,b) in enumerate(zip(q['near'],q['far'])):
  if not a['t'] or not b['t'] or 'a' not in b or list(a['a'])!=list(b['a']):continue
  if any(a['a'][k][:2]!=b['a'][k][:2] for k in a['a']):continue
  def rows(x):
   v=[]
   for sz,sc,d in x['a'].values():
    raw=dec(d);l=sz*(2 if sc else 4);v.append([raw[i:i+l] for i in range(0,len(raw),l)])
   return list(zip(*v))
  ar=rows(a);br=rows(b);m={};rem=[];used={}
  for k,r in enumerate(ar):m.setdefault(r,[]).append(k)
  for r in br:
   j=used.get(r,0);used[r]=j+1
   if j>=len(m.get(r,[])):m.setdefault(r,[]).append(len(ar));ar.append(r)
   rem.append(m[r][j])
  ix=[rem[k] for k in indices(b)];b['wide']=len(ar)>65535;b['i']=enc(struct.pack('<' + ('I' if b['wide'] else 'H')*len(ix),*ix));b['share']=i;del b['a']
  for j,k in enumerate(a['a']):
   raw=b''.join(r[j] for r in ar);a['a'][k][2]=enc(raw)
 for a in q['near']+q['far']:
  if not a.get('a'):continue
  seen={}
  for k,v in a['a'].items():
   sz,sc,d=v;raw=dec(d);l=sz*(2 if sc else 4);key=(sz,sc,d)
   if key in seen:a['a'][k]=[sz,sc,None,seen[key]]
   elif raw==raw[:l]*(len(raw)//l) and len(raw)>l:a['a'][k]=[sz,sc,enc(raw[:l]),len(raw)//l];seen[key]=k
   else:seen[key]=k
 q['packed153']=True
 raw=json.dumps(q,separators=(',',':')).encode();p.write_bytes(gzip.compress(raw,compresslevel=9,mtime=0));print(p.name,before,p.stat().st_size)
for p in dist.glob('*.bin'):
 if not sys.argv[1:] or p.stem in sys.argv[1:]:pack(p)
