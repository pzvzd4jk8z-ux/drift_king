"""Lossless production transport: replace base64 geometry with exact byte
extents; gzip the header and binary payload together. Source editable JSON
packs, materials, texture pixels and model geometry remain unchanged."""
import base64,gzip,json,struct
from copy import deepcopy
from pathlib import Path
dec=base64.b64decode
enc=lambda v:base64.b64encode(v).decode()
def pack_binary156(data):
 original=json.loads(gzip.decompress(data));q=deepcopy(original)
 blob=bytearray();seen={}
 def add(b):
  if b in seen:return seen[b]
  v=[len(blob),len(b)];blob.extend(b);seen[b]=v;return v
 for i,m in enumerate(q['far']):
  if m.get('share') is None:continue
  near=q['near'][m['share']]
  if m.get('i') is not None and m.get('i')==near.get('i') and m.get('ic')==near.get('ic') and m.get('wide')==near.get('wide') and m['t']==near['t']:m['transportSameIndex156']=True
 for lod in ['near','far']:
  for m in q[lod]:
   if m.get('i') is not None:m['i']=add(dec(m['i']))
   for k in ['instances','instanceColor']:
    if m.get(k) is not None:m[k]=add(dec(m[k]))
   for v in m.get('a',{}).values():
    if v[2] is not None:v[2]=add(dec(v[2]))
 for t in q['textures']:
  if t.get('data') is not None:t['data']=add(dec(t['data']))
 meta=json.dumps(q,separators=(',',':')).encode()
 raw=b'MN156\x00\x00\x00'+struct.pack('<I',len(meta))+meta+blob
 packed=gzip.compress(raw,compresslevel=9,mtime=0)
 # Prove exact recoverability of the source JSON, not just geometry counts.
 restored=json.loads(meta);pull=lambda a:enc(blob[a[0]:a[0]+a[1]])
 for lod in ['near','far']:
  for m in restored[lod]:
   m.pop('transportSameIndex156',None)
   if m.get('i') is not None:m['i']=pull(m['i'])
   for k in ['instances','instanceColor']:
    if m.get(k) is not None:m[k]=pull(m[k])
   for v in m.get('a',{}).values():
    if v[2] is not None:v[2]=pull(v[2])
 for t in restored['textures']:
  if t.get('data') is not None:t['data']=pull(t['data'])
 assert restored==original
 return packed
if __name__=='__main__':
 import sys
 for p in map(Path,sys.argv[1:]):
  a=p.read_bytes();b=pack_binary156(a);print(p.name,len(a),len(b))
