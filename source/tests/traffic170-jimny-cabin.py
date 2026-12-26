"""Only the continuous cabin transverse field changed; verify V169 lower
body, tyres, suspension, spare, length/height, topology and UVs byte-exact."""
from pathlib import Path
import runpy,numpy as np,subprocess,struct,json,base64
R=Path(__file__).resolve().parents[1]
W=runpy.run_path(str(R/'tools/traffic165-wheels.py'));D=W['D'];md=json.loads((D/'index.html').read_text().split('const WHEEL69=',1)[1].split(';\n',1)[0])
for l in ('near','far'):
 rel=W['source']('jimnyja',l);p,n,u,f=W['read'](D/rel)
 b=subprocess.check_output(['git','show','1dc1d21fa847f9385ba15fa02fb33f0071a0e621:dist/'+str(rel)]);nv,ni=struct.unpack_from('<II',b)
 o=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8).reshape(-1,3)
 no=np.frombuffer(b,dtype='<f4',count=nv*3,offset=8+nv*12).reshape(-1,3)
 u0=np.frombuffer(b,dtype='<f4',count=nv*2,offset=8+nv*24).reshape(-1,2)
 f0=np.frombuffer(b,dtype='<u4',offset=8+nv*32).reshape(-1,3)
 r=base64.b64decode(md['jimnyja']['lod'][l]);tag=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2])
 tile=np.floor(u[:,0]*6)+6*np.floor((1-u[:,1])*3);fixed=(tag>0)|(u[:,0]<-.5)|np.isin(tile,[14,15])|(p[:,1]<=.82)
 assert np.array_equal(o[:,1:],p[:,1:]) and np.array_equal(o[fixed],p[fixed]) and np.array_equal(no[fixed],n[fixed]);assert np.array_equal(u0,u) and np.array_equal(f0,f)
 roof=(p[:,1]>1.61)&(p[:,2]>-1.42)&(p[:,2]<.27);assert abs(np.ptp(p[roof,0])-np.ptp(o[roof,0])-.08)<.001
 assert np.ptp(p[roof,0])<1.395
 print(l,'roof',round(float(np.ptp(o[roof,0])),3),'->',round(float(np.ptp(p[roof,0])),3),'m; all original wheel, spare, suspension and lower body geometry exact')
