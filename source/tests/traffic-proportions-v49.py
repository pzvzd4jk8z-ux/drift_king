"""Regression for body width independent of mirror/scan artifacts."""
import struct
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
root=Path(__file__).resolve().parents[1]/'dist'
def read(p):
 b=p.read_bytes();n,k=struct.unpack_from('<II',b)
 assert len(b)==8+n*32+k*4
 v=np.frombuffer(b,dtype='<f4',count=n*3,offset=8).reshape(-1,3)
 normals=np.frombuffer(b,dtype='<f4',count=n*3,offset=8+n*12).reshape(-1,3)
 t=np.frombuffer(b,dtype='<u4',offset=8+n*32,count=k).reshape(-1,3)
 assert np.isfinite(v).all() and np.isfinite(normals).all() and t.max()<n
 return v,t
for name,width,length,height,core in [('jimnyja',1.395,3.295,1.68,1.3),('prius',1.745,4.46,1.49,1.8)]:
 for lod in ['near','far']:
  v,t=read(root/'traffic49'/f'{name}-{lod}.bin')
  # Select body and tire beltline, excluding external mirrors and scan floor.
  m=(v[:,1]>.28)&(v[:,1]<.65)&(abs(v[:,2])<core)
  real_width=np.ptp(v[m,0]);L=np.ptp(v[:,2]);H=np.ptp(v[:,1])
  assert abs(real_width-width)<.06,(name,lod,real_width)
  assert abs(L-length)<.035 and abs(H-height)<.035
  print(name,lod,'solid-body width',round(float(real_width),3),'length',round(float(L),3),'height',round(float(H),3))
print('Body geometry, not mirror bounds, matches manufacturer dimensions.')
