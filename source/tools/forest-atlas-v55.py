import bpy,math,random,sys,os
from mathutils import Vector
out=sys.argv[sys.argv.index('--')+1]
# Foliage generated as actual three-dimensional branching structure and individual leaf sprays.
# Rendered as cutout textures for low-cost mobile forests.
from math import sin,cos,pi,sqrt
random.seed(52)

def mat(name,c):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=.84
 return m

def plant(k):
 rng=random.Random(9671+k*169);R=rng.random
 vs=[];fs=[];mi=[]
 def add(v,f,i):
  n=len(vs);vs.extend(v);fs.extend([tuple(n+x for x in p) for p in f]);mi.extend([i]*len(f))
 def branch(a,b,r0,r1,i=0):
  a,b=Vector(a),Vector(b);d=b-a
  if d.length<.0001:return
  d.normalize();u=d.cross(Vector((0,0,1)))
  if u.length<.01:u=d.cross(Vector((1,0,0)))
  u.normalize();v=d.cross(u);n=6
  verts=[tuple(p+(u*cos(j*2*pi/n)+v*sin(j*2*pi/n))*r) for p,r in ((a,r0),(b,r1)) for j in range(n)]
  add(verts,[(j,(j+1)%n,(j+1)%n+n,j+n) for j in range(n)],i)
 def leaves(p,axis,l,w,count,needle):
  p=Vector(p);axis=Vector(axis).normalized();u=axis.cross(Vector((0,0,1)))
  if u.length<.01:u=axis.cross(Vector((1,0,0)))
  u.normalize();v=axis.cross(u)
  for n in range(count*3):
   t=R();ang=R()*2*pi;f=(1-.6*t);a=p+axis*l*(t-.4)+(u*cos(ang)+v*sin(ang))*w*f*(.2+.8*R())
   u2=u*cos(ang)+v*sin(ang);di=(axis*(.25+.75*R())+u2*(.5+.7*R())+Vector((0,0,(R()-.45)*.5))).normalized();side=di.cross(Vector((0,0,1)))
   if side.length<.001:side=di.cross(Vector((1,0,0)))
   side.normalize();ll=(.011+.016*R()) if needle else (.021+.022*R()) if k!=6 else (.050+.055*R());ww=ll*(.13 if needle else .19 if k==6 else .39)*(.7+.6*R());tip=a+di*ll;mid=a+di*ll*.48
   # folded leaf: two triangles, center ridge, varying natural foliage tones
   ridge=mid+Vector((0,0,ww*.28));idx=1+int(R()*4)
   add([tuple(a),tuple(mid+side*ww),tuple(tip),tuple(mid-side*ww),tuple(ridge)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],idx)
 if k in (0,1,4):
  # Japanese cedar & hinoki: irregular branch whorls, fine twig sprays, tapered crown.
  for j in range(20):
   z0=j/20;z1=(j+1)/20;branch((.012*sin(j*.7),0,z0),(.012*sin((j+1)*.7),0,z1),.019*(1-z0)+.002,.019*(1-z1)+.001)
  for level in range(18):
   # Mature Japanese sugi/hinoki often retain tall, bare reddish trunks beneath the crown.
   z=(.40 if k==0 else .31 if k==1 else .48)+level*(.032 if k!=4 else .027)+(R()-.5)*.028;z=min(.975,z)
   span=(.34 if k==0 else .36 if k==4 else .30)*(1-z)**(.55 if k==0 else .54)*(.63+.65*R())*(.82+.18*cos(level*1.7));az=level*2.399
   if k==4 and level in (3,7,10):continue
   for j in range(3+(level%3==0)):
    if R()<(.24 if k==4 else .12) and level<18:continue
    a=az+j*2*pi/3+(R()-.5)*.24;d=Vector((cos(a),sin(a),0));p=Vector((0,0,z));bs=span*(.66+.48*cos(a-.8)) if k==4 else span;q=p+d*bs*.57+Vector((0,0,-.018+.016*R()));end=p+d*bs+Vector((0,0,-.027+.068*R()))
    branch(p,q,.0055*(1-z)+.001,.0025);branch(q,end,.0025,.0008)
    for t in range(5):
     f=.30+t*.16;root=p.lerp(end,f);side=Vector((-sin(a),cos(a),0));turn=(-1 if t%2 else 1);tip=root+d*span*.20+side*span*(.20+.12*R())*turn+Vector((0,0,-.006+R()*.035));branch(root,tip,.0009,.00025)
     for m in range(3):
      v=root.lerp(tip,(m+1)/3);leaves(v,(tip-root).normalized(),.057 if k==0 else .075,.019 if k==0 else .028,20,True)
    leaves(end,d,.064,.025,42,True)
  leaves((0,0,.975),(0,0,1),.07,.02,55,True)
 elif k==7:
  # Wild ferns: individual arching fronds with paired leaflets, multiple ages.
  for j in range(14):
   a=j*2.399+(R()-.5)*.65;di=Vector((cos(a),sin(a),0));side=Vector((-sin(a),cos(a),0));L=.34+.32*R();H=.09+.31*R();root=Vector(((R()-.5)*.10,(R()-.5)*.10,0));prev=root
   for t in range(1,21):
    f=t/20;v=root+di*L*f+Vector((0,0,H*sin(f*2.4)+.04*f));branch(prev,v,.005*(1-f)+.0006,.004*(1-f)+.0004);prev=v
    if t<3:continue
    for d in (-1,1):
     extent=(.083+.035*R())*sin(pi*f)**.65;tip=v+side*(d*extent)+di*.035*(1-f)+Vector((0,0,.009+.019*R()));mid=v.lerp(tip,.45);w=.016*(1-.37*f);edge=di*w;ridge=mid+Vector((0,0,.008));add([tuple(v),tuple(mid+edge),tuple(tip),tuple(mid-edge),tuple(ridge)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],1+int(R()*4))
 elif k==6:
  # Sasa dwarf bamboo: angled narrow elliptical leaves on flexible thin stems.
  for j in range(20):
   a=j*2.399;d=Vector((cos(a),sin(a),0));root=Vector(((R()-.5)*.26,(R()-.5)*.26,0));end=root+d*(.18+.32*R())+Vector((0,0,.15+.42*R()));branch(root,end,.004,.001)
   for t in range(8):
    p=root.lerp(end,.13+.12*t);side=Vector((-sin(a),cos(a),0));tip=p+(d*.45+side*((-1)**t)*.7+Vector((0,0,.35)))*(.12+.14*R());branch(p,tip,.001,.0004);leaves(tip,tip-p,.10,.045,27,False)
   leaves(end,d,.12,.07,64,False)
 elif k in (2,5):
  # Japanese beech/oak and maple, wide spreading crowns with staggered branches and canopy openings.
  trunk=lambda z: Vector((.035*sin(z*5)+(.032*z if k==5 else 0),.025*sin(z*3),z))
  for j in range(12):
   z0=j*.067;z1=(j+1)*.067;branch(trunk(z0),trunk(z1),.027*(1-z0)+.004,.027*(1-z1)+.004)
  for j in range(15 if k==2 else 17):
   az=j*2.399+(R()-.5)*.52;d=Vector((cos(az),sin(az),0));side=Vector((-sin(az),cos(az),0));z=.32+R()*.38;root=trunk(z)
   reach=(.46+.33*R())*(1.-.52*max(0.,z-.42))*(1.+(.16*cos(az-1.3) if k==5 else 0));terminal=Vector((d.x*reach,d.y*reach,.67+.21*R()-.11*reach));mid=root.lerp(terminal,.51)+Vector((0,0,.065+.035*R()));
   branch(root,mid,.014*(1-z)+.007,.008);branch(mid,terminal,.008,.0018)
   for q in range(8):
    f=.35+q*.079;st=root.lerp(mid,f*1.8) if f<.55 else mid.lerp(terminal,(f-.55)/.45);direction=(d*.63+side*((-1 if q%2 else 1)*(.35+.48*R()))+Vector((0,0,.33+.38*R()))).normalized();tip=st+direction*(.13+.14*R());branch(st,tip,.0032,.0007)
    for t in range(6):
     pos=st.lerp(tip,.33+.123*t)+Vector(((R()-.5)*.055,(R()-.5)*.055,(R()-.5)*.04));leaves(pos,direction,.14,.064,48,False)
    leaves(tip,direction,.16,.067,80,False)
   leaves(terminal,d,.17,.092,85,False)
  # Crown apex with irregular smaller clusters (no perfect spherical or vertical tapered shape).
  for i in range(38):
   a=R()*2*pi;rr=.39*sqrt(R());z=.83+.11*sqrt(max(0,1-(rr/.4)**2))+.06*R();leaves((rr*cos(a),rr*sin(a),z),(cos(a),sin(a),.40),.15,.077,65,False)
 else:
  # Dense roadside azalea/bramble growth.
  for j in range(15):
   a=j*2.399;d=Vector((cos(a),sin(a),0));root=Vector(((R()-.5)*.30,(R()-.5)*.30,0));end=root+d*(.18+.36*R())+Vector((0,0,.17+.39*R()));branch(root,end,.004,.001)
   for t in range(6):
    p=root.lerp(end,.13+.14*t);side=Vector((-sin(a),cos(a),0));tip=p+(d*.45+side*((-1)**t)*.7+Vector((0,0,.25)))*(.12+.14*R());branch(p,tip,.001,.0004);leaves(tip,tip-p,.10,.045,36,False)
   leaves(end,d,.12,.08,72,False)
 if k in (4,5):
  # Older trees bend around the terrain, exposing an asymmetrical crown and crooked stem.
  vs=[(x+.075*z*z+.031*sin(z*9)*z,y+.045*z*sin(z*4),z) for x,y,z in vs]
 mesh=bpy.data.meshes.new('plant');mesh.from_pydata(vs,[],fs);mesh.update();o=bpy.data.objects.new('botanical specimen',mesh);bpy.context.collection.objects.link(o)
 cols=[(.094,.057,.032),(.047,.128,.037),(.073,.182,.047),(.125,.24,.062),(.038,.106,.039)] if k in (0,1,4) else [(.096,.062,.036),(.078,.202,.041),(.135,.275,.055),(.195,.37,.075),(.051,.143,.035)]
 for i,c in enumerate(cols):o.data.materials.append(mat('material'+str(i),c))
 for i,p in enumerate(mesh.polygons):p.material_index=mi[i];p.use_smooth=False
 return o

for k in range(8):
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=18;s.cycles.use_denoising=False;s.cycles.max_bounces=3
 s.render.resolution_x=512;s.render.resolution_y=1024;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.film_transparent=True
 s.world.color=(.42,.42,.42);s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium Low Contrast';s.view_settings.exposure=.78
 o=plant(k)
 # Fit all four species into equal-sized atlas cells while preserving real silhouette; runtime scales species widths independently.
 minx=min(v.co.x for v in o.data.vertices);maxx=max(v.co.x for v in o.data.vertices);minz=min(v.co.z for v in o.data.vertices);maxz=max(v.co.z for v in o.data.vertices)
 # squash image x independently with projection fit; undo via actual per-species world width at runtime.
 o.scale.x=.225/max(abs(maxx),abs(minx));o.scale.z=.95/(maxz-minz);o.location.x=0;o.location.z=-minz*o.scale.z+.014
 bpy.ops.object.camera_add(location=(0,-6,.5));cam=bpy.context.object;cam.rotation_euler=(pi/2,0,0);cam.data.type='ORTHO';cam.data.ortho_scale=1.;s.camera=cam
 for name,pos,power,size,col in [('soft sky',(-2,-3,4),330,4,(1,.96,.89)),('sky fill',(3,1,3),185,4,(.84,.91,1))]:
  bpy.ops.object.light_add(type='AREA',location=pos);l=bpy.context.object;l.name=name;l.data.energy=power;l.data.shape='DISK';l.data.size=size;l.data.color=col;l.rotation_euler=(Vector((0,0,.5))-l.location).to_track_quat('-Z','Y').to_euler()
 s.render.filepath=os.path.join(out,'tree%d.png'%k);bpy.ops.render.render(write_still=True)
 print('TREE',k,len(o.data.vertices),flush=True)
