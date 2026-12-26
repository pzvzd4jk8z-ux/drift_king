"""Clean body retopology for the three damaged photogrammetry traffic assets.
Model-specific measured station profiles, actual axle layout and original wheel
face projections retained; no generic shared sedan shell. Rebuilt glazing,
bumper/optics, arch lips and body trim in one indexed traffic stream per LOD.
"""
from pathlib import Path
import numpy as np
import math
from scipy.interpolate import PchipInterpolator
from PIL import Image,ImageDraw
import runpy
R=runpy.run_path(str(Path(__file__).with_name("traffic164-repair.py"))); write=R["write"];D=R["D"];tags=R["tags"]
# Each station is z, half width, hood/belt central height, bottom sill height.
# Cabin station: z, belt halfwidth, roof halfwidth, belt height, roof height.
models={
 'prius':dict(L=4.46,W=1.745,H=1.49,color='#244f79',body=[(-2.23,.68,.90,.30),(-2.13,.80,.97,.29),(-1.85,.866,1.00,.24),(-1.35,.873,.98,.20),(-.75,.855,.94,.18),(0,.848,.90,.17),(.65,.847,.88,.18),(1.30,.873,.80,.20),(1.83,.832,.66,.23),(2.12,.744,.55,.26),(2.23,.62,.58,.28)],cabin=[(-2.02,.715,.69,.945,1.02),(-1.72,.783,.67,.992,1.12),(-.83,.797,.65,.955,1.405),(-.24,.794,.65,.925,1.49),(.32,.770,.61,.898,1.42),(.76,.742,.604,.866,1.12),(1.06,.699,.682,.84,.85)],side=[(-1.76,-1.23),(-1.16,-.48),(-.42,.77)],roof=(-.84,.32),lamp='prius'),
 'jimnyja':dict(L=3.295,W=1.395,H=1.68,color='#d1d2c8',body=[(-1.44,.60,.94,.38),(-1.39,.674,.98,.34),(-1.15,.697,.98,.30),(-.60,.67,.97,.28),(0,.666,.95,.28),(.46,.667,.92,.29),(.83,.688,.91,.29),(1.15,.697,.875,.31),(1.50,.65,.80,.34),(1.63,.57,.70,.38)],cabin=[(-1.41,.626,.60,.965,1.62),(-1.34,.650,.62,.97,1.68),(-.85,.643,.62,.97,1.68),(-.35,.641,.62,.97,1.675),(.11,.633,.606,.95,1.65),(.27,.615,.573,.935,1.56),(.51,.605,.583,.925,.94)],side=[(-1.32,-.54),(-.45,.32)],roof=(-1.34,.16),lamp='jimnyja'),
 'subaru':dict(L=4.31,W=1.61,H=1.39,color='#bfb49a',body=[(-2.155,.60,.79,.34),(-2.07,.75,.91,.27),(-1.70,.795,.91,.23),(-1.22,.805,.91,.20),(-.56,.790,.88,.18),(0,.785,.87,.18),(.65,.784,.85,.19),(1.255,.805,.79,.21),(1.83,.782,.73,.24),(2.09,.70,.66,.28),(2.155,.60,.57,.32)],cabin=[(-2.005,.685,.635,.895,.93),(-1.66,.714,.61,.914,1.15),(-1.24,.714,.60,.90,1.315),(-.65,.716,.61,.89,1.34),(.05,.70,.603,.87,1.305),(.43,.680,.59,.854,1.15),(.81,.645,.632,.835,.85)],side=[(-1.88,-1.27),(-1.22,-.58),(-.51,.60)],roof=(-1.24,.05),lamp='subaru')}
# Atlas with individually coded finish categories; RGB is actual base colour, not baked shadows.
materials=['paint','glass','rubber','black','chrome','head','red','amber','reverse','plate','grille','darkglass','trim','badge','tire','rim','wiper','stripe']
class Mesh:
 def __init__(self,far=False):self.far=far;self.p=[];self.n=[];self.uv=[];self.f=[]
 def patch(self,points,faces,mat,uv=None):
  p=np.array(points,float);f=np.array(faces,int).reshape(-1,3);cr=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);norm=np.zeros_like(p)
  for i in range(3):np.add.at(norm,f[:,i],cr)
  norm/=np.maximum(np.linalg.norm(norm,axis=1,keepdims=True),1e-8)
  if uv is None:uv=np.full((len(p),2),.5)
  # texture tiles have 8 px padding. Map entire local UV inside padded island.
  k=materials.index(mat); ij=np.array([k%6,k//6]);uv=(ij+(.14+np.array(uv)*.72))/np.array([6,3]);uv[:,1]=1-uv[:,1]
  off=len(self.p);self.p.extend(p);self.n.extend(norm);self.uv.extend(uv);self.f.extend(f+off)
 def grid(self,lines,mat,rev=False):
  a=np.array(lines);r,c=a.shape[:2];f=[];uv=[]
  for i in range(r):
   for j in range(c):uv.append([i/max(1,r-1),j/max(1,c-1)])
  for i in range(r-1):
   for j in range(c-1):
    n=i*c+j;f.extend([[n,n+c,n+1],[n+1,n+c,n+c+1]])
  if rev:f=np.array(f)[:,::-1]
  self.patch(a.reshape(-1,3),f,mat,uv)
 def panel(self,pts,mat):self.patch(pts,[[0,1,2],[0,2,3]],mat,[[0,0],[1,0],[1,1],[0,1]])
 def box(self,x,y,z,w,h,d,mat):
  v=np.array([[a*w/2+x,b*h/2+y,c*d/2+z] for a,b,c in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]])
  for ids in [(0,3,2,1),(4,5,6,7),(0,4,7,3),(1,2,6,5),(3,7,6,2),(0,1,5,4)]:self.panel(v[list(ids)],mat)
 def ellipsoid(self,x,y,z,rx,ry,rz,mat,seg=16,rings=8):
  points=[];f=[]
  if self.far:seg=max(8,int(seg*.62));rings=max(3,int(rings*.65))
  for i in range(rings+1):
   th=math.pi*(i+.0001)/(rings+.0002)
   points.append([[x+rx*math.sin(th)*math.cos(a),y+ry*math.cos(th),z+rz*math.sin(th)*math.sin(a)] for a in np.linspace(0,2*math.pi,seg+1)])
  self.grid(points,mat,True)
 def tube(self,pts,r,mat,sides=8):
  pts=np.array(pts,float);lines=[];sides=min(sides,5) if self.far else sides
  for i,p in enumerate(pts):
   d=pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)];d/=max(np.linalg.norm(d),1e-8);u=np.cross(d,[0,1,0] if abs(d[1])<.9 else [1,0,0]);u/=max(np.linalg.norm(u),1e-8);v=np.cross(d,u);lines.append([p+r*(u*np.cos(a)+v*np.sin(a)) for a in np.linspace(0,2*np.pi,sides+1)])
  self.grid(lines,mat)
 def wheel(self,x,y,z,ry,rz,width,far=False,spare=False):
  # continuous carcass, bead and inset metal face. Real scanned wheel-face atlas
  # is sampled by game shader on the 4 normal road wheels, with rolling phase.
  seg=14 if far else 28; ar=np.linspace(0,2*math.pi,seg+1);s=1 if x>=0 else -1
  profile=[(-.5,.55),(-.5,.79),(-.46,.92),(-.25,1),(.25,1),(.46,.92),(.5,.79),(.5,.55)]
  if spare:
   # rear spare wheel faces rear (+x in param becomes -z world).
   self.grid([[[x+rz*r*np.cos(a),y+ry*r*np.sin(a),z-k*width] for a in ar] for k,r in profile],'tire')
   self.grid([[[x+rz*r*np.cos(a),y+ry*r*np.sin(a),z-width*.505] for a in ar] for r in [.0,.22,.52,.56]],'rim');return
  self.grid([[[x+s*k*width,y+ry*r*np.sin(a),z+rz*r*np.cos(a)] for a in ar] for k,r in profile],'tire',s<0)
  for k in [-.506,.506]:self.grid([[[x+s*k*width,y+ry*r*np.sin(a),z+rz*r*np.cos(a)] for a in ar] for r in [0,.15,.55,.56]],'rim',s<0)
 def finish(self,n,l):
  p=np.array(self.p);no=np.array(self.n);uv=np.array(self.uv);f=np.array(self.f);
  # Match measured OEM length including lamp lenses and bumper/spare ends:
  # leave axle centers unchanged, compress only the last section of fascia.
  limit=models[n]['L']*.5
  for side in (-1,1):
   z=p[:,2]*side;high=z.max();start=limit*.89
   if high>limit:
    mask=z>start;factor=(limit-start)/(high-start);p[mask,2]=side*(start+(z[mask]-start)*factor);no[mask,2]/=factor
  no/=np.maximum(np.linalg.norm(no,axis=1,keepdims=True),1e-8)
  area=np.linalg.norm(np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]),axis=1);f=f[area>1e-9];write(n,l,p,no,uv,f);print(n,l,len(p),len(f))
def stations(a):return PchipInterpolator(np.array(a)[:,0],np.array(a)[:,1:],axis=0)
def mesh_vehicle(name,far):
 d=models[name];m=Mesh(far);body=np.array(d['body']);cab=np.array(d['cabin']);B=stations(body);K=stations(cab);L,W,H=d['L'],d['W'],d['H'];ax=tags[name]['axes'];front=body[-1,0];rear=body[0,0];
 # Include every station and matching arch boundary. Arch shape has a gentle tangent
 # through the sill, with independent clearances matching each real tire.
 zs=set(np.linspace(rear,front,22 if far else 54));zs.update(body[:,0]);
 for cy,cz,ry,rz in ax:
  rr=rz+.055
  zs.update(cz+rr*np.cos(np.linspace(0,np.pi,8 if far else 17)))
 zs=sorted(z for z in zs if rear<=z<=front)
 def bottom(z,top,sill):
  yy=sill
  for cy,cz,ry,rz in ax:
   r=(z-cz)/(rz+.055)
   if abs(r)<1:yy=max(yy,max(ry,cy)+(ry+.065)*math.sqrt(max(0,1-r*r)))
  return min(yy,top-.045)
 def side(z,t,s=1):
  w,top,sill=B(z);bo=bottom(z,top,sill);y=bo+(top-.045-bo)*t; bulge=(.925+.075*math.sin(math.pi*(.10+.81*t)));x=w*bulge
  # gentle body curvature, not faceted arch overlays
  return [s*x,y,z]
 for s in [-1,1]:
  # Side section with integrated arch bottom. Upper shoulder blends into hood/deck.
  m.grid([[side(z,t,s) for t in ((0,.33,.72,1) if far else (0,.18,.40,.65,.86,1))] for z in zs],'paint',s<0)
  # Narrow painted arch lip; inner face dark wheelhouse behind it. Nothing
  # protrudes below sill or covers the tire opening.
  m.grid([[side(z,0,s),[side(z,0,s)[0]*.91,side(z,0,s)[1]-.012,z],[side(z,0,s)[0]*.64,side(z,0,s)[1]-.012,z]] for z in zs],'trim',s>0)
  # Structural sill, not a floating block. Thin body crease and panel door cuts.
  for z0,z1 in ([(-1.08,-.42),(-.38,.58)] if name!='jimnyja' else [(-.56,.59)]):
   z0=max(z0,rear+.08);z1=min(z1,front-.08)
   for z in (z0,z1):
    if z<.53 and z> -1.3:
     p=[side(z,t,s) for t in (.16,.35,.64,.96)];p=[[x+s*.0015,y,z] for x,y,z in p];m.tube(p,.0035 if far else .003,'trim',5)
   z=z0+.11;x,y,_=side(z,.84,s);m.ellipsoid(x+s*.014,y,z,.019,.016,.075,'chrome' if name=='subaru' else 'paint',10,5)
  # Body belt trim and actual model's iconic Subaru blue side stripe, Jimny rocker strip.
  if name=='subaru':
   sel=[z for z in zs if rear+.11<z<front-.1];m.grid([[[side(z,t,s)[0]+s*.003,side(z,t,s)[1],z] for t in (.42,.55)] for z in sel],'stripe',s<0)
  if name=='jimnyja':
   sel=[z for z in zs if rear+.12<z<front-.13];m.grid([[[side(z,t,s)[0]+s*.003,side(z,t,s)[1],z] for t in (.13,.24)] for z in sel],'trim',s<0)
 # Bonnet/boot shoulder continuous with side, only center upper cabin base concealed.
 m.grid([[[B(z)[0]*x*(.925+.075*math.sin(math.pi*.91)),B(z)[1]-.045*(abs(x)**2),z] for x in np.linspace(-1,1,5 if far else 11)] for z in zs],'paint',True)
 # Front and rear closed fascia, different height profiles and grille / optical assemblies.
 for z,sgn in [(front,1),(rear,-1)]:
  w,top,bot=B(z);m.grid([[[w*(.925+.075*math.sin(math.pi*(.10+.81*t)))*x,bottom(z,top,bot)+(top-.045-bottom(z,top,bot))*t,z] for x in np.linspace(-1,1,12)] for t in (0,.33,.66,1)],'paint',sgn<0)
  # Rounded bumper band connects to the body; flat details below are inset.
  m.ellipsoid(0,bot+.032,z-sgn*.035,w*.91,.06,.05,'black' if name in ['jimnyja','subaru'] else 'paint',20,7)
  m.box(0,bot+.09,z+sgn*.004,.29,.105,.021,'plate')
 # Underbody continuous to arch inner surface.
 m.grid([[[B(z)[0]*.64*x,B(z)[2]-.012,z] for x in (-1,0,1)] for z in zs],'black')
 # Separate model-specific cabin. Side window boundaries follow actual station
 # profiles with narrow A/B/C pillars and tapered side glass rather than paint masks.
 czs=set(np.linspace(cab[0,0],cab[-1,0],12 if far else 40));czs.update(cab[:,0]);czs.update(d['roof']);
 for a,b in d['side']:czs.update([a,b,a+.018,b-.018])
 czs=sorted(z for z in czs if cab[0,0]<=z<=cab[-1,0])
 def roofpoint(z,x):
  bw,rw,bel,h=K(z);return [rw*x,h-.045*x*x,z]
 def cp(z,t,s):
  bw,rw,bel,h=K(z);return [s*(bw*(1-t)+rw*t),bel+(h-.045-bel)*t,z]
 for i in range(len(czs)-1):
  z0,z1=czs[i:i+2];mid=(z0+z1)/2;r0,r1=d['roof']
  mat='paint' if r0<=mid<=r1 else 'glass'
  # real windshield/rear glass with edge borders and roof-metal transition
  for xa,xb,material in [(-1,-.94,'paint'),(-.94,.94,mat),(.94,1,'paint')]:
   m.grid([[roofpoint(z,x) for x in np.linspace(xa,xb,(5 if far else 9) if xb-xa>1 else 2)] for z in (z0,z1)],material,True)
  for s in [-1,1]:
   wind=any(a<=mid<=b for a,b in d['side']);
   for a,b,material in [(0,.12,'paint'),(.12,.89,'glass' if wind else 'paint'),(.89,1,'paint')]:m.grid([[cp(z,t,s) for t in (a,b)] for z in (z0,z1)],material,s<0)
 # Window seals and front windshield wiper arms, mirrors and rails.
 for s in [-1,1]:
  m.tube([cp(z,.12,s) for z in czs],.007,'black',5)
  z=.82 if name=='prius' else .45 if name=='jimnyja' else .58;bw,rw,belt,h=K(np.clip(z,cab[0,0],cab[-1,0]));
  m.tube([[s*bw,belt+.045,z],[s*(W*.52),belt+.07,z+.015]],.027,'black',7)
  m.ellipsoid(s*W*.55,belt+.07,z,.085,.047,.10,'paint' if name=='prius' else 'black',14,7)
  m.ellipsoid(s*W*.55,belt+.07,z-.085,.066,.037,.015,'glass',12,5)
  # wiper reaches into glass, away from bonnet. exact roof surface samples.
  zf=cab[-1,0]-.04;za=zf-.22
  p1=roofpoint(zf,s*.51);p2=roofpoint(za,s*.16);p1[1]+=.011;p2[1]+=.011;m.tube([p1,p2],.006,'wiper',5)
 # model-specific lamps, fascia and characteristic details. Lamp panels on curved body,
 # not boxy independent stickers.
 if name=='prius':
  # swept front lens & vertical rear combination lamps at hatch corners
  for s in [-1,1]:
   def hood(z,x,dy=.009):return [s*x,B(z)[1]-.045*(x/B(z)[0])**2+dy,z]
   p=[hood(2.12,.45),hood(2.055,.74),hood(1.71,.815),hood(1.76,.66)];m.grid([[hood(z,x,.012) for x in np.linspace(a,b,5)] for z,a,b in [(1.72,.69,.79),(1.83,.57,.79),(1.98,.49,.73),(2.12,.43,.61)]],'head',s>0)
   m.panel([[s*.57,.52,front+.004],[s*.36,.50,front+.004],[s*.36,.57,front+.004],[s*.54,.60,front+.004]],'black')
   # taillights follow rear quarter with red main chamber and clear upper optic
   for y0,y1,mat in [(.62,.85,'red'),(.85,1.03,'reverse')]:
    m.grid([[[side(z,t,s)[0]+s*.012,side(z,t,s)[1],z] for t in ((.35,.67) if mat=='red' else (.67,.98))] for z in np.linspace(-2.20,-1.80,9)],mat,s<0);m.panel([[s*.63,y0,rear-.008],[s*.47,y0,rear-.008],[s*.47,min(y1,.92),rear-.008],[s*.63,min(y1,.92),rear-.008]],mat)
   m.ellipsoid(s*.71,.39,front-.05,.054,.04,.027,'head',12,6)
  m.box(0,.43,front+.012,.75,.105,.021,'grille');m.ellipsoid(0,.565,front+.014,.049,.024,.008,'badge',12,6)
 elif name=='jimnyja':
  # JA11 rectangular dark grille with recessed round headlamps, orange markers,
  # exposed black bumper and correct externally mounted spare.
  m.box(0,.64,front-.012,1.17,.23,.062,'grille');
  for s in [-1,1]:
   m.ellipsoid(s*.455,.665,front+.025,.112,.104,.017,'chrome',18,8);m.ellipsoid(s*.455,.665,front+.042,.093,.088,.010,'head',18,8)
   m.box(s*.48,.435,front+.032,.16,.065,.025,'amber');m.box(s*.52,.44,rear-.025,.155,.095,.032,'red');m.box(s*.52,.388,rear-.025,.155,.045,.032,'reverse')
  m.box(0,.98,-1.49,.22,.20,.20,'black');m.wheel(0,.98,-1.57,.27,.27,.13,far,True)
  # roof gutters, visible external door hinges, small hood intake
  for s in [-1,1]:
   m.tube([[s*.616,1.626,-1.36],[s*.616,1.64,.15]],.012,'paint',7)
   for y in [.5,.86]:m.box(s*.667,y,.51,.025,.08,.07,'chrome')
  m.box(0,.875,1.00,.32,.035,.23,'paint');m.box(0,.876,1.12,.27,.012,.02,'grille')
 else:
  # Subaru DL rectangular paired headlights, lower chrome bumpers and grille,
  # OEM wagon roof rails and horizontal bright trim.
  m.box(0,.57,front+.006,.64,.16,.034,'grille')
  for s in [-1,1]:
   m.box(s*.48,.603,front+.014,.32,.145,.04,'chrome');m.box(s*.48,.603,front+.039,.286,.113,.018,'head');m.box(s*.65,.51,front+.014,.10,.08,.028,'amber')
   m.box(s*.60,.66,rear-.014,.20,.21,.025,'red');m.box(s*.60,.60,rear-.032,.20,.045,.019,'amber');m.box(s*.60,.555,rear-.032,.20,.042,.019,'reverse')
   m.tube([[s*.53,1.31,-1.19],[s*.53,1.367,-1.04],[s*.53,1.367,-.08],[s*.53,1.30,.0]],.018,'black',8)
  for z in [-.95,-.22]:m.tube([[-.54,1.37,z],[.54,1.37,z]],.02,'chrome',8)
 for cy,cz,ry,rz in ax:
  ry=min(ry,cy+.002);width=.17 if name=='jimnyja' else .19
  for s in [-1,1]:m.wheel(s*(W*.5-width*.57),max(cy,ry),cz,ry,rz,width,far)
 m.finish(name,'far' if far else 'near')
def atlas(name):
 d=models[name];S=128;im=Image.new('RGB',(S*6,S*3));g=ImageDraw.Draw(im)
 colors={'paint':d['color'],'glass':'#293e4b','rubber':'#1c2022','black':'#202327','chrome':'#b0b4b6','head':'#d7e0e7','red':'#b92c28','amber':'#d78b2b','reverse':'#d1d4cf','plate':'#d9d9cf','grille':'#24272b','darkglass':'#1a2c39','trim':'#34383b','badge':'#959fa4','tire':'#202225','rim':'#8b8b82','wiper':'#1e2325','stripe':'#3b83b0'}
 for i,mat in enumerate(materials):
  x=(i%6)*S;y=(i//6)*S;g.rectangle((x,y,x+S-1,y+S-1),fill=colors[mat]);
  if mat=='head':
   for k in range(20,S-12,9):g.line((x+k,y+15,x+k,y+S-15),fill='#b0bdc6',width=2)
   g.rectangle((x+18,y+18,x+109,y+109),outline='#a3aeb4',width=2)
  elif mat in ('red','amber','reverse'):
   for k in range(22,S-18,8):g.line((x+18,y+k,x+110,y+k),fill='#7c2022' if mat=='red' else '#b48239' if mat=='amber' else '#a1aaa9',width=1)
  elif mat=='grille':
   for k in range(20,S-15,13):g.line((x+15,y+k,x+S-16,y+k),fill='#575c61',width=2)
  elif mat=='plate':
   g.rectangle((x+20,y+26,x+108,y+100),outline='#5d6461',width=2);g.text((x+35,y+46),'品川 300',fill='#313b38');g.text((x+37,y+68),'52-18',fill='#313b38')
  elif mat=='rim':
   g.ellipse((x+20,y+20,x+108,y+108),outline='#c6c7bf',width=4)
 (D/'traffic164').mkdir(exist_ok=True);im.save(D/'traffic164'/f'{name}.jpg',quality=96,subsampling=0)
if __name__=='__main__':
 for name in models:
  for far in [False,True]:mesh_vehicle(name,far)
  atlas(name)
