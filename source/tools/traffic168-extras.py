"""Model-specific compact tank, sump and exhaust beneath light commercial
chassis. No duplicate tank on original FFR/Scania source, maintain clearance."""
from pathlib import Path
import numpy as np,runpy,json,base64
W=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')));C=runpy.run_path(str(Path(__file__).with_name('traffic168-chassis.py')))['Chassis'];D=W['D'];ip=D/'index.html';s=ip.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
# Tank and muffler are different dimensions depending on wheelbase/body style.
data={'hilux':(.42,.52,-.30,.29,.12,.87,-.36,.52,-.34,.32,.13),
 'isuzu2':(.40,.46,-.26,.27,.12,.86,-.40,.46,-.25,.33,.13),
 'hiace':(.35,.438,-.20,.26,.10,.55,-.39,.437,-.27,.28,.11),
 'jimnyja':(.26,.39,-1.30,.33,.10,.34,-.32,.405,-.28,.24,.10),
 'rosa':(.41,.545,-.05,.34,.15,1.14,-.43,.555,-.28,.45,.17)}
for n,(tx,ty,tz,tw,th,tl,ex,ey,ez,el,ew) in data.items():
 for l in ('near','far'):
  m=C(l);a=meta[n]['axes'];front,rear=a[0][1],a[1][1];r=a[0][2]
  m.box((tx,ty,tz),(tw,th,tl),'rimDark')
  for zz in (-tl*.31,tl*.31):m.box((tx,ty-th*.48,tz+zz),(tw+.018,.025,.048),'hub')
  # Engine sump and pressed stiffening ribs. Offset from propshaft centreline.
  m.box((.0,ty+.015,front-r*.42),(r*.72,.095,r*.64),'hub')
  if l=='near':
   for dz in (-.11,0.,.11):m.box((0.,ty-.04,front-r*.42+dz),(r*.59,.025,.027),'rimDark')
  # Exhaust downpipe, resonator, muffler and routed outlet, fixed to body.
  end=rear-r*.94;yy=ey-.025;pipe=[(ex*.48,ey+.035,front-r*.38),(ex,yy,front-r*.76),(ex,yy,ez+el*.69),(ex,yy,ez-el*.66),(ex,yy,rear+r*.58),(ex,ey+.054,rear),(ex,yy,end)]
  for i in range(len(pipe)-1):m.tube(pipe[i],pipe[i+1],.025 if n!='rosa' else .034,mat='steel',seg=7 if l=='near' else 5)
  m.ball((ex,yy,ez),(ew*.60,ew*.42,el*.61),'hub')
  m.tube(pipe[-1],(ex,yy,end-.11),.034 if n!='rosa' else .043,mat='steel',seg=8 if l=='near' else 5)
  P,N,U,F,T=m.arrays();U[:,1]=.78;assert P[:,1].min()>.20 and (T==0).all()
  p,no,uv,f=W['read'](D/W['source'](n,l));r=base64.b64decode(meta[n]['lod'][l]);tag=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);assert len(tag)==len(p)
  W['write'](n,l,np.concatenate([p,P]),np.concatenate([no,N]),np.concatenate([uv,U]),np.concatenate([f,F+len(p)]));meta[n]['lod'][l]=W['encode'](np.concatenate([tag,T]));print(n,l,len(F),'tank, sump, exhaust faces')
ip.write_text(s.replace('const WHEEL69='+q+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1))
