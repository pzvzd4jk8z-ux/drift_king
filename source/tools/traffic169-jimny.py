"""JA11 HC/HA reconstruction from Suzuki's 1990 catalogue (photographs and
dimension views), not the damaged photogrammetry asset or a generic roof loft.
Retains existing wheel centers, wheel geometry and V168 drivetrain. Exterior
uses model-specific flat high hood, three separate framed cabin sections,
rounded rectangular glass, discrete doors, integrated pressed wheel arches,
stock fascia and spare. All geometry is one traffic stream per LOD.
"""
from pathlib import Path
import math,numpy as np,runpy,json,base64
from scipy.interpolate import PchipInterpolator
W=runpy.run_path(str(Path(__file__).with_name('traffic165-wheels.py')))
S=runpy.run_path(str(Path(__file__).with_name('traffic164-scans.py')))
M=S['Mesh'];D=W['D'];ip=D/'index.html';s=ip.read_text();q=s.split('const WHEEL69=',1)[1].split(';\n',1)[0];meta=json.loads(q)
# z, shoulder halfwidth, belt height, rocker height, hood crown.
# Manufacturer photo+orthographic profile: full-size vertical front and
# almost-level bonnet, short two-door cabin and rear spare; not tall wagon.
stations=np.array([[-1.445,.641,1.055,.49,.010],[-1.392,.669,1.060,.45,.012],[-1.13,.669,1.065,.43,.015],[-.64,.664,1.065,.43,.015],[-.40,.653,1.067,.43,.015],[.10,.652,1.071,.43,.015],[.48,.650,1.078,.43,.016],[.78,.665,1.065,.435,.017],[1.10,.672,1.045,.448,.016],[1.39,.666,1.017,.465,.014],[1.565,.635,.994,.49,.010]])
B=PchipInterpolator(stations[:,0],stations[:,1:],axis=0)
axes=meta['jimnyja']['axes'];rear,front=stations[0,0],stations[-1,0]
def smooth(a,b,z):v=np.clip((z-a)/(b-a),0,1);return v*v*(3-2*v)
def opening(z):
 w,y,s,c=B(z);bo=s;flare=0.
 for axis,r in zip(axes,[.403,.398]):
  cy,cz,_,_=axis;d=z-cz
  if abs(d)<r:
   by=cy+math.sqrt(max(0,r*r-d*d));bo=max(bo,by)
   flare=max(flare,(1-smooth(.20,r,abs(d))))
 return bo,flare
def side(z,t,k):
 w,y,s,cr=B(z);bo,fl=opening(z);yy=bo+(y-.025-bo)*t
 # real flat-ish stamped side with shallow lower crease. Local rear/front
 # arch lip widens by 25 mm—not a giant aftermarket plastic flare.
 x=w*(.943+.057*math.sin(math.pi*(.10+.82*t)))+.027*fl*(1-smooth(.20,.66,t))
 return np.array([k*x,yy,z-.038*smooth(1.43,1.565,z)])
def hood(z,x):
 w,y,s,cr=B(z);return np.array([x*abs(side(z,1,1)[0]),y-.025+cr*(1-x*x),z-.038*smooth(.70,1.0,abs(x))*smooth(1.43,1.565,z)])
def pane(m,surf,outer,inner,glass='glass'):
 # Fill outer frame using corresponding rounded-rectangle rings. UV
 # around the window derives from its actual position. No glass overlap.
 def ring(bounds,r):
  x0,y0,x1,y1=bounds;out=[];N=5 if not m.far else 3
  for x,y,a in [(x1-r,y1-r,0),(x0+r,y1-r,90),(x0+r,y0+r,180),(x1-r,y0+r,270)]:
   for phi in np.linspace(a,a+90,N,endpoint=True):p=math.radians(phi);out.append((x+r*math.cos(p),y+r*math.sin(p)))
  return np.array(out)
 def strip(r0,r1,mat,offset=0):
  a=[surf(x,y,offset) for x,y in r0];b=[surf(x,y,offset) for x,y in r1]
  m.grid([a+[a[0]],b+[b[0]]],mat)
 # outer exact rectangle, paint frame to rubber opening, rubber to glass.
 a=ring(outer,.006);b=ring(inner,.057 if not m.far else .050)
 bx0,by0,bx1,by1=inner;c=ring((bx0+.013,by0+.013,bx1-.013,by1-.013),.043)
 strip(a,b,'paint');strip(b,c,'rubber',.001)
 center=np.mean(c,axis=0);p=[surf(*center,.0004)]+[surf(*v,.0004) for v in c];f=[[0,i+1,((i+1)%len(c))+1] for i in range(len(c))]
 m.patch(p,f,glass)
 # thin actual gasket around outer glass edge; no duplicated shell.
def rect(m,c,w,h,d,mat):m.box(*c,w,h,d,mat)
def rounded_box(m,c,whd,rad,mat):
 # beveled rectangular bumper/mirror, six flat faces joined by rounded
 # corner rings. Convex body, no protruding raw rectangular corners.
 x,y,z=c;w,h,d=whd;rad=min(rad,w*.23,h*.4,d*.4);p=[];f=[]
 N=4 if not m.far else 2
 for zz,r in [(z-d/2,.72*rad),(z-d/2+rad,rad),(z+d/2-rad,rad),(z+d/2,.72*rad)]:
  for xx,yy,a in [(x+w/2-r,y+h/2-r,0),(x-w/2+r,y+h/2-r,90),(x-w/2+r,y-h/2+r,180),(x+w/2-r,y-h/2+r,270)]:
   for k in range(N+1):
    phi=math.radians(a+90*k/N);p.append([xx+r*math.cos(phi),yy+r*math.sin(phi),zz])
 K=4*(N+1)
 for i in range(3):
  for j in range(K):a=i*K+j;b=i*K+(j+1)%K;f.extend([[a,b,a+K],[b,b+K,a+K]])
 for i in range(1,K-1):f.extend([[0,i+1,i],[3*K,3*K+i,3*K+i+1]])
 m.patch(p,f,mat)
def build(far):
 m=M(far);zs=set(np.linspace(rear,front,37 if far else 65));zs.update(stations[:,0]);# actual arch edge stations
 for cy,cz,_,_ in axes:
  for a in np.linspace(0,np.pi,11 if far else 24):
   z=cz+.403*np.cos(a)
   if rear<=z<=front:zs.add(z)
 zs=sorted(z for z in zs if rear<=z<=front)
 rows=[0,.18,.45,.76,1] if far else [0,.10,.20,.37,.56,.77,.91,1]
 for k in (-1,1):
  start=len(m.p);m.grid([[side(z,t,k) for t in rows] for z in zs],'paint',k<0)
  # Smooth analytic normals from the actual stamped side surface, robust
  # against unequal arch station lengths (no stripe-like dent shading).
  for j,z in enumerate(zs):
   for i,t in enumerate(rows):
    a=side(min(front,z+.0008),t,k)-side(max(rear,z-.0008),t,k)
    b=side(z,min(1,t+.001),k)-side(z,max(0,t-.001),k)
    nn=np.cross(a,b);nn/=max(np.linalg.norm(nn),1e-10);idx=start+j*len(rows)+i
    if np.dot(nn,m.n[idx])<0:nn=-nn
    m.n[idx]=nn
  # integral lip and return inside wheel opening; painted edge instead of
  # huge artificial black trim around the whole body.
  a=[];b=[];c=[]
  for z in zs:
   p=side(z,0,k);a.append(p);b.append(p+[-k*.019,-.007,0]);c.append(p+[-k*.154,-.010,0])
  m.grid([a,b],'paint',k>0);m.grid([b,c],'black',k>0)
  # stamped door perimeter from front hinge to B pillar, bottom corners rounded.
  z0,z1=-.44,.47
  pts=[]
  for t in np.linspace(.94,.16,10):pts.append(side(z1,t,k))
  for a in np.linspace(0,1,6):pts.append(side(z1-.04*a,.16-.08*a,k))
  for z in np.linspace(z1-.04,z0+.05,18):pts.append(side(z,.08,k))
  for a in np.linspace(0,1,6):pts.append(side(z0+.05*(1-a),.08+.12*a,k))
  for t in np.linspace(.20,.97,10):pts.append(side(z0,t,k))
  m.tube([p+[k*.004,0,0] for p in pts],.0023,'trim',5)
  # OEM horizontal black handle and painted external door hinges.
  x,y,z=side(-.32,.90,k);rounded_box(m,(x+k*.011,y-.02,z),(.028,.039,.127),.005,'black')
  for y in (.63,.93):
   rounded_box(m,(k*.660,y,.473),(.027,.047,.075),.007,'paint')
   for dz in (-.023,.023):m.ellipsoid(k*.675,y,.473+dz,.0045,.006,.006,'chrome',8,4)
  # side marker on front fender, actual amber separate lens.
  z=.93;p=side(z,.91,k);rounded_box(m,(p[0]+k*.009,p[1]-.015,z),(.021,.055,.104),.006,'amber')
  # front wheel mud flap, behind front and rear wheel, from sill down
  for ax in axes:
   z=ax[1]-.353;rect(m,(k*.574,.36,z),.19,.175,.026,'rubber')
 # bonnet and rear deck, from the exact same shoulder profiles.
 m.grid([[hood(z,x) for x in np.linspace(-1,1,7 if far else 15)] for z in zs],'paint',True)
 for z,k in [(front,1),(rear,-1)]:
  w,top,bot,cr=B(z);m.grid([[[abs(side(z,t,k)[0])*x,bot+(top-.025-bot)*t,z-(.038*smooth(.70,1.0,abs(x)) if k>0 else 0)] for x in np.linspace(-1,1,12)] for t in (0,.25,.5,.75,1)],'paint',k<0)
 # Enclosed underfloor, above the physical frame and prop shaft, with
 # side returns to original sill. Avoid a wall covering suspension.
 floorY=.51
 m.grid([[[x*.48,floorY,z] for x in (-1,0,1)] for z in zs],'black')
 # Closed top cabin (not a single giant roof/glass loft). Front A pillar,
 # distinct door window, B pillar, rear quarter window, hatch window.
 # t=vertical fraction from belt y=1.054 to roof edge y=1.638.
 def cx(t,z):
  base=abs(side(np.clip(z,rear,front),1,1)[0]);return base*(1-t)+.598*t+.008*math.sin(math.pi*t)+.024*smooth(.52,.91,t)*(1-smooth(.91,1,t))
 def cy(t,z):
  base=B(np.clip(z,rear,front))[1]-.025;return base*(1-t)+1.638*t
 def frontz(t):return .535-.32*t
 def rearz(t):return -1.438+.048*t
 def side_surf(zone,k):
  def fn(u,t,offset=0):
   if zone==0:z=frontz(t)+( -.45-frontz(t))*u
   elif zone==1:z=-.45+(rearz(t)+.45)*u
   return [k*(cx(t,z)+offset),cy(t,z),z]
  return fn
 # Front glass panel width follows source hardtop trapezoid. A shallow
 # 8 mm crown makes the pane reflect like glass, not a bent billboard.
 def fw(u,t,offset=0):
  z=frontz(t);a=2*u-1;x=a*cx(t,z);return [x,cy(t,z),z+.040*(1-a*a)*math.sin(math.pi*t*.50)+offset]
 pane(m,fw,(0,0,1,1),(.055,.105,.945,.895))
 for k in (-1,1):
  start=len(m.p)
  pane(m,side_surf(0,k),(0,0,1,1),(.085,.15,.915,.885))
  pane(m,side_surf(1,k),(0,0,1,1),(.105,.18,.89,.86))
  # The narrow A/B/C pillars and glazing are sections of one near-planar
  # stamped side. Give their surfaces consistent analytic side normals;
  # ring topology at rounded window corners must never look like dents.
  for idx in range(start,len(m.p)):
   x,y,z=m.p[idx];t=np.clip((y-1.035)/.603,0,1);nn=np.array([k,.055+.12*smooth(.82,1.,t),.018*np.tanh(z/.5)]);nn/=np.linalg.norm(nn)
   if np.dot(nn,m.n[idx])<0:nn=-nn
   m.n[idx]=nn
  # real upper drip gutter, narrow metal lip continuous along roof.
  m.tube([[k*.605,1.643,z] for z in np.linspace(-1.38,.215,13)],.008,'paint',7)
  # rectangular vertical side mirror housing and short mount (not ovals).
  m.tube([[k*.65,1.11,.48],[k*.755,1.14,.49]],.015,'black',7)
  rounded_box(m,(k*.765,1.19,.48),(.118,.153,.079),.015,'black')
  rounded_box(m,(k*.765,1.192,.43),(.092,.119,.011),.005,'darkglass')
  # front black wiper with blades resting just above lower windshield.
  a=np.array(fw(.25 if k<0 else .58,.105,.015));b=np.array(fw(.43 if k<0 else .76,.19,.015))
  m.tube([a,b],.006,'wiper',6)
  x0=.14 if k<0 else .52;x1=x0+.32
  m.tube([fw(a,.18+.035*(a-x0),.018) for a in np.linspace(x0,x1,5)],.005,'wiper',6)
 def rw(u,t,offset=0):
  z=rearz(t);a=2*u-1;return [a*cx(t,z),cy(t,z),z-.022*(1-a*a)*math.sin(math.pi*t*.50)-offset]
 pane(m,rw,(0,0,1,1),(.10,.18,.90,.86))
 # Roof edges meet front and rear glass frame exactly, with curved pressed roof.
 m.grid([[[x*.598,1.638+.042*(1-x*x)*math.sin(math.pi*t)**.40,
          (.215+.040*(1-x*x))*(1-t)+(-1.390-.022*(1-x*x))*t] for x in np.linspace(-1,1,11 if far else 19)] for t in np.linspace(0,1,10 if far else 22)],'paint')
 # JA11's separate grille and flush circular optics, actual level bonnet.
 rounded_box(m,(0,.830,front+.007),(1.205,.213,.035),.012,'black')
 rounded_box(m,(0,.834,front+.023),(.751,.176,.022),.009,'grille')
 for yy in (.77,.83,.895):rect(m,(0,yy,front+.036),.741,.010,.008,'chrome')
 for k in (-1,1):
  # fixed lamp housing and ring with rounded lens. Set into black frame.
  m.ellipsoid(k*.484,.836,front+.019,.114,.111,.023,'black',16,6)
  m.ellipsoid(k*.484,.836,front+.033,.107,.104,.018,'chrome',18,7)
  m.ellipsoid(k*.484,.836,front+.049,.095,.092,.013,'head',18,7)
 # actual Suzuki badge, recessed small front intake on hood.
 m.ellipsoid(0,.84,front+.046,.026,.031,.009,'chrome',12,6)
 z=.96;yy=hood(z,0)[1]
 rounded_box(m,(0,yy+.018,z),(.23,.030,.20),.005,'paint')
 rect(m,(0,yy+.019,z+.103),.17,.016,.009,'grille')
 # Front bumper and side caps in factory black, amber direction indicators.
 rounded_box(m,(0,.530,1.586),(1.393,.145,.143),.024,'black')
 for k in (-1,1):
  rounded_box(m,(k*.474,.529,1.660),(.176,.079,.019),.008,'amber')
  rounded_box(m,(k*.638,.531,1.515),(.10,.142,.16),.024,'black')
 rounded_box(m,(0,.518,1.665),(.279,.100,.014),.004,'plate')
 # Rear bumper and combination lamps, rear door handle and full-size spare.
 rounded_box(m,(0,.49,-1.444),(1.393,.142,.135),.021,'black')
 for k in (-1,1):
  rounded_box(m,(k*.503,.498,-1.515),(.215,.09,.024),.007,'red')
  rounded_box(m,(k*.54,.498,-1.53),(.068,.086,.009),.004,'reverse')
  rounded_box(m,(k*.422,.498,-1.53),(.070,.086,.009),.004,'amber')
 # Rear correct-size spare mounted to gate, half-bead thickness outside hatch.
 rect(m,(0,.995,-1.445),.24,.23,.09,'black')
 m.wheel(0,1.025,-1.545,.309,.309,.168,far,True)
 m.ellipsoid(0,1.025,-1.633,.055,.055,.016,'chrome',12,7)
 for a in np.linspace(0,2*np.pi,6,endpoint=False):
  m.ellipsoid(.075*np.cos(a),1.025+.075*np.sin(a),-1.635,.009,.009,.008,'chrome',8,4)
 rounded_box(m,(-.434,.94,-1.451),(.12,.042,.020),.005,'black')
 rounded_box(m,(.404,.645,-1.463),(.26,.108,.018),.005,'plate')
 m.tube([rw(a,.21+.06*a,.012) for a in np.linspace(.15,.55,5)],.005,'wiper',5)
 return m

def main():
 for l in ('near','far'):
  p,n,u,f=W['read'](D/W['source']('jimnyja',l));r=base64.b64decode(meta['jimnyja']['lod'][l]);t=np.repeat(np.frombuffer(r,np.uint8)[1::2],np.frombuffer(r,np.uint8)[::2]);assert len(t)==len(p)
  # Preserve true rolling wheels and previously verified underbody hardware.
  keep=(t>0)|((t==0)&(u[:,0]<-.5)&(u[:,1]>.70));f0=f[keep[f].all(1)];ix=np.unique(f0);rem=np.full(len(p),-1,int);rem[ix]=np.arange(len(ix));p,n,u,t,f=p[ix],n[ix],u[ix],t[ix],rem[f0]
  m=build(l=='far');P=np.array(m.p,np.float32);N=np.array(m.n,np.float32);U=np.array(m.uv,np.float32);F=np.array(m.f,np.uint32)
  areas=np.linalg.norm(np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]),axis=1);F=F[areas>1e-10];ids=np.unique(F);ren=np.full(len(P),-1,int);ren[ids]=np.arange(len(ids));P,N,U,F=P[ids],N[ids],U[ids],ren[F]
  # Tiny bolt-pole normals from very small physical triangles need unit
  # normalization; fallback to largest incident face for a zero vector.
  nn=np.linalg.norm(N,axis=1);bad=nn<1e-7
  if bad.any():
   cf=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
   for i in np.flatnonzero(bad):
    ff=np.flatnonzero((F==i).any(1));N[i]=cf[ff[np.argmax(np.linalg.norm(cf[ff],axis=1))]]
  N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
  # Retain exact original wheelbase/centres. Bounding bumper envelope 3.3 m
  # excluding a few millimetres of license plate; OEM 1.395 m body width.
  W['write']('jimnyja',l,np.concatenate([p,P]),np.concatenate([n,N]),np.concatenate([u,U]),np.concatenate([f,F+len(p)]));meta['jimnyja']['lod'][l]=W['encode'](np.concatenate([t,np.zeros(len(P),np.uint8)]));print(l,'new JA11 shell',len(P),len(F),'original wheels & chassis',len(p),len(f))
 ip.write_text(s.replace('const WHEEL69='+q+';','const WHEEL69='+json.dumps(meta,separators=(',',':'))+';',1))
if __name__=='__main__':main()
