"""Preserve original near body panels for Civic and Hiace at distance.
Prior distant shells had visible crush-like dents even without collisions.
Retain existing distant rolling wheel assemblies, and only weld duplicate
body vertices when position, normal, and material all match."""
from pathlib import Path
import numpy as np,json,base64,runpy
W=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')));D=W['D'];ip=D/'index.html';s=ip.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
for n in ('civic','hiace'):
 parts=[];off=0
 for l in ('near','far'):
  p,no,uv,f=W['read'](D/W['source'](n,l));r=base64.b64decode(meta[n]['lod'][l]);w=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2])
  f=f[((w[f]==0) if l=='near' else (w[f]>0)).all(axis=1)]
  ix=np.unique(f);ren=np.full(len(p),-1,dtype=np.int32);ren[ix]=np.arange(len(ix))+off
  parts.append((p[ix],no[ix],uv[ix],ren[f],w[ix]));off+=len(ix)
 P,N,U,F,T=[np.concatenate(g) for g in zip(*parts)];W['write'](n,'far',P,N,U,F);meta[n]['lod']['far']=W['encode'](T);print(n,len(F),'original near body, compact distant wheels')
ip.write_text(s.replace('const WHEEL69='+q+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1))
