"""Model-specific black moulded vintage bumpers, physically attached at ends.
Based on JA11 factory brochure and 1984 DL wagon reference photos. Preserve
V165 circular wheels and exact legacy vertex tags. Run once from V165 bodies."""
from pathlib import Path
import runpy,numpy as np,json,base64,math
P=Path(__file__).parent
S=runpy.run_path(str(P/'traffic164-scans.py'));W=runpy.run_path(str(P/'traffic165-wheels.py'))
Mesh=S['Mesh'];D=W['D'];p=D/'index.html';s=p.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
def bumper(m,sg,z,w,y,height,depth,wrap):
 rows=[]
 for x in np.linspace(-w,w,27 if not m.far else 13):
  k=abs(x)/w;z0=z-sg*wrap*k**4
  a=np.linspace(0,2*np.pi,13 if not m.far else 9)
  rows.append([[x,y+height*.5*np.sign(np.sin(t))*abs(np.sin(t))**.45,z0+sg*depth*.5*np.sign(np.cos(t))*abs(np.cos(t))**.48] for t in a])
 m.grid(rows,'black',sg<0)
 for ring in [rows[0],rows[-1]]:
  c=np.mean(ring,axis=0);m.patch([c]+ring,[[0,i+1,i+2] for i in range(len(ring)-1)],'trim')
for n in ('jimnyja','subaru'):
 for l in ('near','far'):
  v,no,uv,f=W['read'](D/W['source'](n,l));r=base64.b64decode(meta[n]['lod'][l]);tags=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);assert len(v)==len(tags)
  m=Mesh(l=='far')
  # Close the real pre-existing 45-mm endcap slot: source fascia's top was
  # entirely straight at top-.045 while hood/deck was arched above it.
  tile=np.floor(uv[:,0]*6)+6*np.floor((1-uv[:,1])*3);paint=(tile==0)&(uv[:,0]>=0)
  for sg,station in [(1,S['models'][n]['body'][-1]),(-1,S['models'][n]['body'][0])]:
   h=station[2];zmax=np.max(v[paint,2]*sg)
   cand=v[paint&(v[:,2]*sg>zmax-.004)&(v[:,1]>h-.0451)&(v[:,1]<=h+.0001)]
   # Use each actual upper hood sample (not a guessed smoothing plane).
   # Hood/deck's upper edge, not the interleaved straight fascia
   # vertices (which had created a sawtooth patch).
   xmax=station[1]*(.925+.075*math.sin(math.pi*.91))
   exp=h-.045*(cand[:,0]/xmax)**2
   cand=cand[abs(cand[:,1]-exp)<.00015]
   top=[]
   for xx in np.unique(np.round(cand[:,0],5)):
    d=cand[abs(cand[:,0]-xx)<.00001];top.append(d[np.argmax(d[:,1])])
   top=np.array(sorted(top,key=lambda a:a[0]))
   # Interpolate bottom along the known straight edge. Coincident lower
   # line with pre-existing cap, upper edge exact against curved deck.
   rows=[[[x,h-.047,z+sg*.001],[x,y,z]] for x,y,z in top]
   m.grid(rows,'paint',sg<0)
  if n=='jimnyja':
   bumper(m,1,1.595,.665,.425,.17,.13,.115);bumper(m,-1,-1.435,.665,.425,.16,.12,.105)
   for side in (-1,1):
    m.box(side*.48,.438,1.671,.16,.066,.015,'amber')
    m.box(side*.47,.443,-1.510,.155,.066,.020,'red')
    m.box(side*.347,.443,-1.518,.082,.066,.020,'reverse')
   m.box(0,.43,1.672,.29,.088,.012,'plate')
  else:
   bumper(m,1,2.095,.777,.415,.16,.14,.115);bumper(m,-1,-2.085,.774,.409,.16,.15,.105)
   for side in (-1,1):
    m.box(side*.59,.434,2.119,.12,.035,.02,'amber')
    # Original side rubbing strips taper into the arch, avoid wheel opening.
    B=S['stations'](S['models'][n]['body'])
    for a,b in [(1.74,2.027),(-.83,.87),(-2.01,-1.67)]:
     rows=[]
     for z in np.linspace(a,b,13 if l=='near' else 6):
      w,h,bot=B(z);y=.49;tt=np.clip((y-bot)/(h-.045-bot),0,1)
      xx=w*(.925+.075*math.sin(math.pi*(.10+.81*tt)))
      rows.append([[side*(xx+.008),y-.020,z],[side*(xx+.016),y,z],[side*(xx+.008),y+.020,z]])
     m.grid(rows,'trim',side<0)
   m.box(0,.44,2.177,.30,.095,.01,'plate')
  pp=np.array(m.p,np.float32);nn=np.array(m.n,np.float32);uu=np.array(m.uv,np.float32);ff=np.array(m.f,np.uint32);valid=np.linalg.norm(np.cross(pp[ff[:,1]]-pp[ff[:,0]],pp[ff[:,2]]-pp[ff[:,0]]),axis=1)>1e-10;ff=ff[valid]
  W['write'](n,l,np.concatenate([v,pp]),np.concatenate([no,nn]),np.concatenate([uv,uu]),np.concatenate([f,ff+len(v)]))
  meta[n]['lod'][l]=W['encode'](np.r_[tags,np.zeros(len(pp),np.uint8)])
  print(n,l,'new physical trim',len(ff),'faces')
p.write_text(s.replace('const WHEEL69='+q+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1))
