"""XW30 Prius rebuilt from smooth, individually fitted cross sections. The
front and tail use rounded endcaps, cabin is a continuous curved fastback
surface with distinct A/B/C pillars and individually curved glass openings.
OEM 2009 Toyota reference dimensions and characteristic shape. Geometry only;
the separate road-wheel pass installs the real circular running gear."""
from pathlib import Path
import runpy,numpy as np,math
from scipy.interpolate import PchipInterpolator,CubicSpline
S=runpy.run_path(str(Path(__file__).with_name('traffic164-scans.py')));Mesh=S['Mesh'];write=S['write'];D=S['D']
# z, half width, shoulder, centre hood/deck, rocker. 2700mm axle spacing.
# Long, low bonnet runs into an oblique screen; rear deck is high and rounded.
profile=np.array([[-2.225,.60,.84,.91,.235],[-2.20,.69,.88,.965,.23],[-2.14,.77,.94,1.016,.205],[-2.04,.83,.994,1.088,.19],[-1.85,.866,1.035,1.10,.18],[-1.37,.872,1.038,1.089,.16],[-.82,.862,1.032,1.075,.158],[-.24,.854,1.005,1.051,.15],[.40,.849,.973,1.035,.155],[.89,.851,.945,1.00,.16],[1.30,.872,.899,.947,.17],[1.62,.858,.825,.889,.19],[1.88,.831,.765,.813,.21],[2.04,.783,.706,.762,.23],[2.14,.715,.651,.716,.24],[2.20,.68,.622,.682,.24],[2.225,.63,.604,.666,.25]])
P=PchipInterpolator(profile[:,0],profile[:,1:],axis=0);FR=profile[-1,0];RE=profile[0,0];AX=[(1.30,.306),(-1.37,.306)]
# Continuous upper cabin curve with swept screen/apex and a tail glass/deck.
# OEM side photograph 10Prius007a: apex approximately 0.4m aft
# of wheelbase midpoint, long A pillar, continuous belt and tapered fastback.
roof=np.array([[-2.04,1.088,.697],[-1.86,1.167,.694],[-1.53,1.295,.67],[-1.12,1.412,.636],[-.65,1.475,.620],[-.40,1.49,.609],[-.16,1.482,.599],[.12,1.454,.59],[.40,1.408,.585],[.67,1.332,.60],[.92,1.242,.618],[1.16,1.118,.655],[1.28, .965,.675]])
K=PchipInterpolator(roof[:,0],roof[:,1:],axis=0);CA=roof[0,0];CB=roof[-1,0]

def ss(a,b,v):t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
def low(z,base):
 out=base
 for cz,r in AX:
  # Correct circular arc with return under sill rather than lumpy scallop.
  a=(z-cz)/(r+.045)
  if abs(a)<=1:out=max(out,.308+(r+.045)*math.sqrt(max(0,1-a*a)))
  elif abs(z-cz)<r+.079:out=max(out,base+(.308-base)*(1-ss(r+.045,r+.079,abs(z-cz))))
 return out
# Cross-section of half body. Smooth rounded shoulder, lower rocker tucked in.
# Separate smooth top curve and vertical side with C1-like aligned shoulders.
# Use cubic interpolation in cross-section parameter, not planar faces.
TT=np.array([0,.12,.27,.42,.55,.67,.78,.89,1.]);XX=np.array([.935,.961,.985,1.,.992,.954,.812,.48,0.])
XS=CubicSpline(TT,XX,bc_type=((1,.25),(1,-4.0)))
def body(z,t,side=1):
 w,sh,c,b=P(np.clip(z,RE,FR));bo=min(low(z,b),sh-.045)
 ypts=np.array([bo,bo+(sh-bo)*.15,bo+(sh-bo)*.38,bo+(sh-bo)*.65,sh-.045,sh+.004,sh+(c-sh)*.52,sh+(c-sh)*.87,c]);ys=CubicSpline(TT,ypts,bc_type=((1,(ypts[1]-ypts[0])/.12),(1,0)))
 # The long rising shoulder crease is subtle: skin itself stays smooth.
 x=w*XS(t);y=ys(t)
 return np.array([side*x,y,z])
def base_t(z,x):
 w=P(z)[0];return np.interp(x/w,XS(np.linspace(.47,1,160))[::-1],np.linspace(.47,1,160)[::-1])
def cabin_bw(z):
 h,rw=K(z);w=P(z)[0];return min(w*.94,max(rw+.055,w*.90))
def body_mid(z,t,side=1):return body(z,t*base_t(z,cabin_bw(z)),side)
def cabin(z,t,side=1):
 z=np.clip(z,CA,CB);h,rw=K(z);bw=cabin_bw(z);q=t*math.pi/2;x=bw*(math.cos(q)**.48);base=body(z,base_t(z,x),side)[1];h0=P(z)[2];lift=max(0.,h-h0)*(math.sin(q)**.94);return np.array([side*x,base+lift,z])

def normal(fn,z,t,side=1):
 z0,z1=(CA,CB) if fn in (cabin,body_mid) else (RE,FR);a=fn(min(z+1e-4,z1),t,side)-fn(max(z-1e-4,z0),t,side);b=fn(z,min(t+1e-4,1),side)-fn(z,max(t-1e-4,0),side);n=-np.cross(a,b)*side;length=np.linalg.norm(n)
 if length<1e-10:
  if fn==cabin:return normal(body,z,base_t(z,abs(fn(z,t,side)[0])),side)
  return np.array([0.,1.,0.])
 return n/length

def surface(m,fn,zs,ts,side,mat,offset=0):
 p=[];f=[];norm=[];uv=[]
 for i,z in enumerate(zs):
  for j,t in enumerate(ts):
   n=normal(fn,z,t,side);p.append(fn(z,t,side)+n*offset);norm.append(n);uv.append([i/max(1,len(zs)-1),j/max(1,len(ts)-1)])
 c=len(ts)
 for i in range(len(zs)-1):
  for j in range(c-1):n=i*c+j;f.extend([[n,n+c,n+1],[n+1,n+c,n+c+1]])
 f=np.array(f);p=np.array(p);norm=np.array(norm);cr=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);flip=np.sum(cr*norm[f[:,0]],axis=1)<0;f[flip]=f[flip][:,::-1];ix=len(m.p);m.patch(p,f,mat,uv);m.n[ix:]=list(norm)
 # same normals at exact mirrors and part boundaries

# Parametric patches with smoothly tapered outline and rounded corners. Black
# surround is a separate narrow fitted patch, no intersecting flat rectangles.
def mapped(m,fn,zs,lo,hi,side,mat,offset=.003,samples=6):
 p=[];f=[];norm=[];uv=[]
 for i,z in enumerate(zs):
  a,b=lo(z),hi(z)
  for j,q in enumerate(np.linspace(0,1,samples)):
   t=a+(b-a)*q;n=normal(fn,z,t,side);p.append(fn(z,t,side)+offset*n);norm.append(n);uv.append([i/max(1,len(zs)-1),q])
 for i in range(len(zs)-1):
  for j in range(samples-1):k=i*samples+j;f.extend([[k,k+samples,k+1],[k+1,k+samples,k+samples+1]])
 p=np.array(p);norm=np.array(norm);f=np.array(f);cr=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);flip=np.sum(cr*norm[f[:,0]],axis=1)<0;f[flip]=f[flip][:,::-1];ix=len(m.p);m.patch(p,f,mat,uv);m.n[ix:]=list(norm)

def outline(m,fn,zs,ts,side,mat,r=.0025,off=.003):
 pts=[fn(z,t,side)+normal(fn,z,t,side)*off for z,t in zip(zs,ts)];m.tube(pts,r,mat,6)

def cap(m,z,sg):
 # Exact loft perimeter, including the rounded side shoulders: no planar
 # rectangle inset in the front bumper leaving two black corner slits.
 ts=np.unique(np.r_[np.linspace(0,1,25 if not m.far else 13),TT]);ring=[body(z,t,-1) for t in ts]+[body(z,t,1) for t in ts[-2::-1]];w,sh,c,b=P(z);center=np.array([0,(b+c)*.5,z+sg*.003]);p=[center]+ring;f=[]
 for i in range(len(ring)):f.append([0,i+1,1+(i+1)%len(ring)])
 p=np.array(p);f=np.array(f);cr=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);flip=cr[:,2]*sg<0;f[flip]=f[flip][:,::-1];m.patch(p,f,'paint')

def rounded_rect(m,x,y,z,w,h,depth,mat,sg=1):
 # Superellipse (with rounded corners) lies on curved fascia and soft bevel.
 n=24 if not m.far else 14;a=np.linspace(0,2*np.pi,n+1);p=[];f=[]
 for scale,zz in [(1,z),(0.96,z+sg*depth),(.0,z+sg*depth)]:
  p.extend([[x+w*.5*scale*np.sign(np.cos(t))*abs(np.cos(t))**.45,y+h*.5*scale*np.sign(np.sin(t))*abs(np.sin(t))**.45,zz] for t in a])
 c=len(a)
 for i in range(2):
  for j in range(c-1):k=i*c+j;f.extend([[k,k+1,k+c],[k+1,k+c+1,k+c]])
 p=np.array(p);uv=np.column_stack(((p[:,0]-x)/w+.5,(p[:,1]-y)/h+.5));m.patch(p,f,mat,uv)

def generate(far):
 m=Mesh(far);# exact front/rear 2.225, width 1.745, roof1.49
 zs=set(np.linspace(RE,FR,45 if not far else 18));zs.update(profile[:,0]);zs.update([CA,CB]);
 for cz,r in AX:zs.update(cz+(r+.045)*np.cos(np.linspace(0,np.pi,17 if not far else 9)))
 zs=sorted(z for z in zs if RE<=z<=FR);ts=np.unique(np.r_[np.linspace(0,1,13),TT]) if not far else TT;
 for side in (-1,1):
  surface(m,body,[z for z in zs if z<=CA],ts,side,'paint');surface(m,body_mid,[z for z in zs if CA<=z<=CB],ts,side,'paint');surface(m,body,[z for z in zs if z>=CB],ts,side,'paint')
  # Real dark wheelhouse behind the arch lip and underbody, no flat exterior black strip.
  rows=[]
  for z in zs:
   p=body(z,0,side);inner=np.array([p[0]*.78,p[1]-.012,z]);rows.append([p,inner])
  m.grid(rows,'trim',side<0)
  # cabin surface has continuous curved cross-section and smooth screen/roof transitions
  czs=sorted(set(np.linspace(CA,CB,31 if not far else 13))|set(roof[:,0]));surface(m,cabin,czs,np.linspace(0,1,12 if not far else 7),side,'paint')
  # Exact side-photo style: one continuous black window surround, a tiny
  # triangular front quarter pane, two main windows and tapered rear quarter.
  # Define each opening in physical height before converting into curved cabin
  # parameters. This avoids separate rounded "portholes" and huge painted bars.
  def interp_y(z,y):
   tt=np.linspace(0,1,80);yy=np.array([cabin(z,t,side)[1] for t in tt]);return np.interp(y,yy,tt)
  def sidebounds(z,knots):
   v=np.array(knots);lo=np.interp(z,v[:,0],v[:,1]);hi=np.interp(z,v[:,0],v[:,2]);a,b=interp_y(z,lo),interp_y(z,hi)
   # Leave the actual painted A/C pillar between side glass and windshield.
   # The earlier surface patches met at the same t and intersected.
   if .37<=z<=1.245:
    q=(z-.37)/(1.245-.37);limit=.61+(.32-.61)*q+.055*(1-ss(0,.1,q)+ss(.9,1,q))-.052
    b=min(b,limit)
   if -1.99<=z<=-.92:
    q=(z+1.99)/1.07;limit=.36+(.60-.36)*q+.055*(1-ss(0,.1,q)+ss(.9,1,q))-.048
    b=min(b,limit)
   return min(a,max(b-.004,0)),max(b,.004)
  outer=[(-1.59,1.085,1.092),(-1.43,1.091,1.242),(-1.19,1.080,1.341),(-.83,1.066,1.422),(-.39,1.046,1.453),(-.10,1.035,1.443),(.32,1.012,1.395),(.73,.987,1.282),(1.05,.969,1.120),(1.20,.960,.972)]
  panes=[
   [(-1.51,1.103,1.115),(-1.43,1.109,1.215),(-1.24,1.095,1.298),(-1.16,1.091,1.306)],
   [(-1.10,1.082,1.323),(-.80,1.076,1.411),(-.39,1.056,1.444),(-.23,1.05,1.441)],
   [(-.12,1.041,1.432),(.30,1.031,1.387),(.66,1.005,1.290),(.83,.993,1.209)],
   [(.89,.993,1.173),(1.05,.981,1.101),(1.15,.975,.999)]]
  if far:
   # One non-overlapping glass sheet per interval. Coarse independent black
   # backing and glass layers previously intersected in oblique far views.
   edges=[outer[0][0],-1.17,-1.10,-.23,-.12,.83,.89,outer[-1][0]]
   for i,(a,b) in enumerate(zip(edges,edges[1:])):
    zz=np.unique(np.r_[np.linspace(a,b,max(3,int((b-a)*12)+2)),[q[0] for q in outer if a<q[0]<b]])
    mapped(m,cabin,zz,lambda z:sidebounds(z,outer)[0],lambda z:sidebounds(z,outer)[1],side,'glass' if i%2==0 else 'black',.012,8)
  else:
   zz=np.linspace(outer[0][0],outer[-1][0],42)
   mapped(m,cabin,zz,lambda z:sidebounds(z,outer)[0],lambda z:sidebounds(z,outer)[1],side,'black',.006,9)
   for pane in panes:
    zz=np.linspace(pane[0][0],pane[-1][0],18)
    mapped(m,cabin,zz,lambda z:sidebounds(z,pane)[0],lambda z:sidebounds(z,pane)[1],side,'glass',.009,7)
  # Windshield reaches farther into bonnet and has narrow black seal. Rear
  # hatch's upper glazed panel extends to the separate spoiler.
  for z0,z1,edge0,edge1 in [(.37,1.245,.61,.32),(-1.99,-.92,.36,.60)]:
   def lower(z):q=(z-z0)/(z1-z0);return edge0+(edge1-edge0)*q+.055*(1-ss(0,.1,q)+ss(.9,1,q))
   zz=np.linspace(z0,z1,18 if not far else 9)
   mapped(m,cabin,zz,lambda z:lower(z)-.015,lambda z:1.,side,'black',.0069,8 if not far else 5)
   mapped(m,cabin,zz,lambda z:lower(z)+.009,lambda z:1.,side,'glass',.010,8 if not far else 5)
  # Door gaps trace the side panel from sill to window base, slim and restrained.
  for z0,z1 in [(1.00,.95),(-.25,-.27),(-.90,-1.15)]:
   t=np.linspace(.09,.71,22 if not far else 12);z=z0+(z1-z0)*ss(.1,.8,t);outline(m,body,z,t,side,'trim',.0021,.006)
  # Hood and hatch shut lines follow the actual curved stamping, not cracks
  # floating above the fender or paint texture.
  if not far:
   zz=np.linspace(1.11,2.095,24);outline(m,body,zz,.865-.022*ss(1.11,2.095,zz),side,'trim',.0017,.005)
  if not far:
   zz=np.linspace(-2.01,-1.82,13);outline(m,body,zz,.92-.09*ss(-2.01,-1.82,zz),side,'trim',.0015,.004)
  if side<0 and not far:
   a=np.linspace(0,2*np.pi,27);outline(m,body,-1.49+.105*np.cos(a),.58+.060*np.sin(a),side,'trim',.0016,.005)
  # Real body-color recessed door pulls, with rounded lip and shadow undercut.
  for z in (.02,-.91):
   p=body(z,.58,side);n=normal(body,z,.58,side);m.ellipsoid(*(p+n*.004),.015,.016,.082,'trim',16,7);m.ellipsoid(*(p+n*.014+np.array([0,.004,0])),.021,.013,.072,'paint',18,8)
  # Teardrop mirrors with integral body-colour housing, dark glass underneath.
  z=.80;p=cabin(z,.09,side);base=p+np.array([side*.010,-.015,.005]);tip=base+np.array([side*.094,.015,-.020]);m.ellipsoid(*base,.028,.052,.049,'black',14,7);m.tube([base,tip],.034,'black',8);m.ellipsoid(*(tip+np.array([side*.018,.013,-.012])),.101,.054,.107,'paint',24,12);m.ellipsoid(*(tip+np.array([side*.018,.012,-.099])),.083,.043,.018,'glass',20,8)
  # Thin windscreen wipers run along the glass base.
  outline(m,cabin,[1.055,.997,.934,.897],[.66,.61,.52,.49],side,'wiper',.005,.009)
  # Swept headlamp lenses accurately follow the upper front fender, with
  # sharp-ish rear tip but rounded outer housing and inset optical mimics.
  z0,z1=1.49,2.177
  def lh(z):q=(z-z0)/(z1-z0);return .65+.17*ss(0,.70,q)+.015*ss(.82,1,q)
  def ll(z):q=(z-z0)/(z1-z0);return .635-.145*math.sin(math.pi*q*.78)+.04*ss(.85,1,q)
  zz=np.linspace(z0,z1,20 if not far else 10)
  if not far:mapped(m,body,zz,ll,lh,side,'black',.005,9)
  mapped(m,body,zz,lambda z:ll(z)+.008,lambda z:lh(z)-.009,side,'head',.0065,9 if not far else 5)
  # ZVW30 lamps are upright clear-lens stacks (not broad all-red bumper
  # rectangles). Outer tips wrap from the shoulder to the upper hatch.
  zz=np.linspace(-2.222,-1.93,24 if not far else 12)
  def tl(z):q=(z+2.222)/.292;return .32+.30*ss(.15,1,q)
  def th(z):q=(z+2.222)/.292;return .82-.16*ss(.60,1,q)
  mapped(m,body,zz,tl,th,side,'black',.006,9 if not far else 5)
  mapped(m,body,zz,lambda z:tl(z)+.009,lambda z:th(z)-.009,side,'reverse',.009,9 if not far else 5)
  mapped(m,body,zz,lambda z:tl(z)+.025,lambda z:tl(z)+.10,side,'red',.012,7)
  mapped(m,body,zz,lambda z:tl(z)+.17,lambda z:tl(z)+.23,side,'red',.012,7)
 for z,sg in [(FR,1),(RE,-1)]:cap(m,z,sg)
 # Underbody and actual rounded bumper intake. No box-shaped objects floating
 # in front: central grille and fog lamps share the physical fascia plane.
 rows=[[[body(z,0,-1)[0],body(z,0,-1)[1]-.012,z],[0,P(z)[3]-.01,z],[body(z,0,1)[0],body(z,0,1)[1]-.012,z]] for z in zs];m.grid(rows,'black')
 rounded_rect(m,0,.400,FR+.005,1.04,.140,.009,'grille',1);
 for s in (-1,1):rounded_rect(m,s*.205,.617,FR+.004,.355,.043,.007,'grille',1)
 rounded_rect(m,0,.466,FR+.01,.29,.073,.006,'plate',1);m.ellipsoid(0,.641,FR+.01,.065,.037,.014,'badge',24,10)
 for s in (-1,1):
  # bumper side fog lamp pockets tucked into round fascia
  z=2.13;t=.29;p=body(z,t,s);n=normal(body,z,t,s);m.ellipsoid(*(p+n*.006),.029,.073,.065,'black',18,9);m.ellipsoid(*(p+n*.020+np.array([0,.034,0])),.021,.031,.042,'reverse',16,8);m.ellipsoid(*(p+n*.020+np.array([0,-.038,0])),.023,.025,.036,'head',16,8)
 # Split rear window (the lower vertical pane beneath the hatch spoiler).
 rounded_rect(m,0,.904,RE-.004,.91,.113,.007,'darkglass',-1);rounded_rect(m,0,.64,RE-.004,.30,.095,.006,'plate',-1);m.ellipsoid(0,.755,RE-.01,.047,.024,.01,'badge',20,8)
 # Integrated rear hatch spoiler: narrow curved bar meeting the C-pillars.
 rows=[]
 for v in np.linspace(0,1,6):
  rows.append([[u*.71,1.072+.025*(1-u*u)+.014*math.sin(math.pi*v),-1.98-.102*v-.032*(1-u*u)] for u in np.linspace(-1,1,21)])
 m.grid(rows,'paint');m.grid([rows[-1],[[p[0],p[1]-.017,p[2]+.006] for p in rows[-1]]],'trim')
 if not far:m.tube([[0,1.441,-.99],[0,1.505,-1.075],[0,1.575,-1.17]],.005,'black',7)
 # No old wheels: the dedicated V165 pass inserts actual circular 3-D wheels.
 p=np.array(m.p,np.float32);no=np.array(m.n,np.float32);uv=np.array(m.uv,np.float32);f=np.array(m.f,np.uint32);area=np.linalg.norm(np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]),axis=1);f=f[area>1e-10];bad=np.unique(f)[np.linalg.norm(no[np.unique(f)],axis=1)<.25]
 if len(bad):
  # Ellipsoid badge pole normals: exact +/- vertical derivative.
  no[bad]=np.column_stack((np.zeros(len(bad)),np.where(p[bad,1]>np.where(p[bad,2]>0,.641,.755),1.,-1.),np.zeros(len(bad))))
 write('prius','far' if far else 'near',p,no,uv,f);print('Prius curved body',far,len(p),len(f))
if __name__=='__main__':
 for far in [False,True]:generate(far)
