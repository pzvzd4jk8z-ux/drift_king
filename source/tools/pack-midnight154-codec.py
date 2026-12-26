"""Lossless secondary compression of already packed NPC LODs only.
Each candidate reconstructs the quantised integer / float bytes exactly.
No coordinates, indices, normals, texture pixels or player assets change."""
import os,sys,base64,gzip,json,numpy as np
from pathlib import Path
enc=lambda x:base64.b64encode(x).decode()
dec=base64.b64decode
def zzvar(a):
 a=np.asarray(a,dtype=np.int64).ravel()
 u=(a<<1)^(a>>63)
 out=bytearray()
 for n in u.tolist():
  while n>=128:out.append((n&127)|128);n>>=7
  out.append(n)
 return out
def fromvar(b,count):
 out=[];u=0;shift=0
 for v in b:
  u|=(v&127)<<shift;shift+=7
  if not v&128:
   out.append((u>>1)^-(u&1));u=0;shift=0
 assert len(out)==count and shift==0
 return np.array(out,dtype=np.int64)
def shuffle(raw,sz,width):
 return np.frombuffer(raw,dtype=np.uint8).reshape(-1,sz,width).transpose(1,2,0).copy().tobytes()
def unshuffle(raw,sz,width):
 return np.frombuffer(raw,dtype=np.uint8).reshape(sz,width,-1).transpose(2,0,1).copy().tobytes()
def score(c):return len(gzip.compress(enc(c[1]).encode(),compresslevel=5))+(8 if c[0] else 0)
def cand(raw,sz,typ):
 v=np.frombuffer(raw,dtype=typ).reshape(-1,sz);width=v.dtype.itemsize
 res=[('',raw),('s',shuffle(raw,sz,width))]
 if width==2:
  w=v.astype(np.int32);dt=np.diff(w,axis=0,prepend=np.zeros((1,sz),dtype=np.int32))
  res.extend([('dv',zzvar(dt)),('v',zzvar(w)),('ds',shuffle(dt.astype('<i2').tobytes(),sz,width))])
 elif width==4:
  bits=np.frombuffer(raw,dtype='<u4').reshape(-1,sz)
  xor=np.bitwise_xor(bits,np.vstack([np.zeros((1,sz),dtype=np.uint32),bits[:-1]]))
  res.append(('xs',shuffle(xor.tobytes(),sz,width)))
 k,data=min(res,key=score)
 if k=='s':recovered=unshuffle(data,sz,width)
 elif k=='xs':recovered=np.bitwise_xor.accumulate(np.frombuffer(unshuffle(data,sz,width),dtype='<u4').reshape(-1,sz),axis=0).tobytes()
 elif k=='ds':recovered=np.cumsum(np.frombuffer(unshuffle(data,sz,width),dtype=typ).reshape(-1,sz),axis=0).astype(typ).tobytes()
 elif k in ('dv','v'):
  w=fromvar(data,v.size).reshape(-1,sz)
  recovered=(np.cumsum(w,axis=0) if k=='dv' else w).astype(typ).tobytes()
 else:recovered=data
 assert recovered==raw,(k,sz,typ)
 return k,data,v.size
def idxcand(raw,wide):
 typ='<u4' if wide else '<u2';v=np.frombuffer(raw,dtype=typ).astype(np.int64)
 k,data=min([('',raw),('dv',zzvar(np.diff(v,prepend=0))),('tri',zzvar(np.diff(v.reshape(-1,3),axis=0,prepend=np.zeros((1,3),dtype=np.int64))))],key=score)
 if k:
  w=fromvar(data,v.size).reshape(-1,3 if k=='tri' else 1);assert np.cumsum(w,axis=0).astype(typ).tobytes()==raw
 return k,data
def pack(p):
 q=json.loads(gzip.decompress(p.read_bytes()));before=p.stat().st_size
 if q.get('codec154'):return
 for l in ['near','far']:
  for m in q[l]:
   if m.get('i') is not None:
    k,d=idxcand(dec(m['i']),m.get('wide',False));m['i']=enc(d)
    if k:m['ic']=k
   for a in m.get('a',{}).values():
    if len(a)>3 or not a[2]:continue
    k,d,n=cand(dec(a[2]),a[0],'<i2' if a[1] else '<f4')
    a[2]=enc(d)
    if k:a.extend([None,k,int(n)])
 q['codec154']=True
 raw=json.dumps(q,separators=(',',':')).encode();z=gzip.compress(raw,compresslevel=9,mtime=0)
 p.write_bytes(z);print(p.name,before,'→',len(z),'uncompressed',len(raw),flush=True)
if __name__=='__main__':
 dist=Path(__file__).resolve().parents[1]/'dist'/'midnight153'
 for p in (map(Path,sys.argv[1:]) if len(sys.argv)>1 else sorted(dist.glob('*.bin'))):pack(p)
