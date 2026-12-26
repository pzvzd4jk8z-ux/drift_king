"""Lossless transport for existing civilian/parking mesh files. No LOD,
triangle, UV, normal or pixel changes; verify every original byte."""
import gzip,struct,json,numpy as np,runpy
from pathlib import Path
C=runpy.run_path(str(Path(__file__).with_name('pack-midnight154-codec.py')))
sh=C['shuffle'];unsh=C['unshuffle'];zz=C['zzvar'];fromvar=C['fromvar']
def pack_traffic156(data):
 n,k=struct.unpack_from('<II',data);assert len(data)==8+n*32+k*4
 buf=bytearray();sizes=[];check=bytearray(data[:8])
 for i,(sz,c) in enumerate([(3,n),(3,n),(2,n),(1,k)]):
  off=8+sum([n*12,n*12,n*8][:i]);raw=data[off:off+c*sz*4];a=np.frombuffer(raw,dtype='<u4').reshape(-1,sz)
  xor=np.bitwise_xor(a,np.vstack([np.zeros((1,sz),dtype=np.uint32),a[:-1]]))
  alt=[('',raw),('s',sh(raw,sz,4)),('xs',sh(xor.tobytes(),sz,4))]
  if i==3:
   b=a.astype(np.int64).ravel()
   alt+= [('dv',zz(np.diff(b,prepend=0))),('tri',zz(np.diff(b.reshape(-1,3),axis=0,prepend=np.zeros((1,3),dtype=np.int64))))]
  code,raw2=min(alt,key=lambda x:len(gzip.compress(x[1],compresslevel=5)))
  if code=='s':restored=unsh(raw2,sz,4)
  elif code=='xs':restored=np.bitwise_xor.accumulate(np.frombuffer(unsh(raw2,sz,4),dtype='<u4').reshape(-1,sz),axis=0).tobytes()
  elif code in ('dv','tri'):
   v=fromvar(raw2,c*sz).reshape(-1,3 if code=='tri' else 1);restored=np.cumsum(v,axis=0).astype('<u4').tobytes()
  else:restored=raw2
  assert restored==raw;check.extend(restored)
  sizes.append([code,len(buf),len(raw2),sz,c*sz]);buf.extend(raw2)
 assert check==data
 meta=json.dumps([n,k,sizes],separators=(',',':')).encode();payload=b'TR156\x00\x00\x00'+struct.pack('<I',len(meta))+meta+buf
 return gzip.compress(payload,compresslevel=9,mtime=0)
