"""Generate small three-dimensional botanical branch clusters, not whole-tree billboards.
Blender: blender -b -t 4 --python tools/foliage-clusters-v58.py -- /tmp/output
Output RGBA tiles 512px for beech, Japanese maple, cedar and cypress foliage."""
import bpy,math,random,sys,os
from mathutils import Vector
from math import sin,cos,pi,sqrt
out=sys.argv[sys.argv.index('--')+1];os.makedirs(out,exist_ok=True)
def material(name,color):
 m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*color,1)
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Roughness'].default_value=.82
 return m
def clump(k):
 rng=random.Random(93826+k*97);R=rng.random
 verts=[];faces=[];slots=[]
 def add(v,f,i):
  n=len(verts);verts.extend(v);faces.extend([tuple(n+j for j in q) for q in f]);slots.extend([i]*len(f))
 def branch(a,b,r0,r1):
  a,b=Vector(a),Vector(b);d=b-a
  if d.length<.00001:return
  d.normalize();u=d.cross(Vector((0,0,1)))
  if u.length<.001:u=d.cross(Vector((0,1,0)))
  u.normalize();v=d.cross(u)
  ring=[tuple(p+(u*cos(j*pi/2)+v*sin(j*pi/2))*r) for p,r in [(a,r0),(b,r1)] for j in range(4)]
  add(ring,[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)],0)
 def leaf(p,di,l):
  p=Vector(p);di=Vector(di).normalized();side=di.cross(Vector((0,0,1)))
  if side.length<.01:side=di.cross(Vector((0,1,0)))
  side.normalize();normal=di.cross(side).normalized()
  # variable fold/twist: angled to incident light
  side=(side*cos(.8*(R()-.5))+normal*sin(.8*(R()-.5))).normalized()
  # Leaf shape and midrib on noncoplanar folded blade. The finer edge and vein geometry
  # are baked into an atlas, never included in the live game's triangle budget.
  if k==1:
   shape=[(0,0),(-.25,.16),(-.58,.13),(-.35,.42),(-.79,.59),(-.29,.57),(-.40,.89),(-.10,.74),(0,1.08),(.10,.74),(.40,.89),(.29,.57),(.79,.59),(.35,.42),(.58,.13),(.25,.16)]
   dense=[]
   for i,(x,z) in enumerate(shape):
    nx,nz=shape[(i+1)%len(shape)];dense.append((x,z));dense.append(((x+nx)*.5*.95,(z+nz)*.5))
   shape=dense
  elif k==0:
   shape=[(0,0)]
   for j in range(1,13):
    z=j/13;w=.46*sin(pi*z)**.82*(1-.18*z)*(1 if j%2 else .91)
    shape.append((-w,z))
   shape.append((0,1))
   for j in range(12,0,-1):
    z=j/13;w=.46*sin(pi*z)**.82*(1-.18*z)*(1 if j%2 else .91)
    shape.append((w,z))
  elif k==2:
   shape=[(0,0),(-.102,.29),(-.064,.70),(0,1),(.064,.70),(.102,.29)]
  else:
   shape=[(0,0),(-.145,.24),(-.098,.59),(0,.93),(.098,.59),(.145,.24)]
  bend=.07+.055*R()
  def point(x,z,lift=0):
   return tuple(p+di*(z*l)+side*(x*l)+normal*((bend*sin(pi*z)-abs(x)*.13+lift)*l))
  vs=[point(x,z) for x,z in shape];vs.append(point(0,.48,.015));n=len(shape)
  col=1+int(R()*5)
  add(vs,[(j,(j+1)%n,n) for j in range(n)],col)
  if k<2:
   def vein(a,b,thick):
    ax,az=a;bx,bz=b;dx,dz=bx-ax,bz-az;mag=max(.01,sqrt(dx*dx+dz*dz));xx,zz=-dz/mag*thick,dx/mag*thick
    add([point(ax+xx,az+zz,.026),point(ax-xx,az-zz,.026),point(bx-xx*.45,bz-zz*.45,.026),point(bx+xx*.45,bz+zz*.45,.026)],[(0,1,2,3)],6)
   vein((0,.025),(0,.52),.013);vein((0,.52),(0,.97),.009)
   if k==0:
    for f in [.22,.36,.50,.64,.76]:
     width=.32*sin(pi*f);z=f+.11
     vein((0,f),(-width,z),.0045);vein((0,f),(width,z),.0045)
   else:
    for x,z in [(-.55,.55),(-.31,.83),(.55,.55),(.31,.83)]:vein((0,.13),(x,z),.007)
 needle=k>=2
 # Branch spray centered in view, spreading irregularly from a small woody core.
 for j in range(22 if needle else 15):
  a=j*2.399+(R()-.5)*.8
  # The camera looks along -Y; all branches really occupy depth as well as silhouette.
  d=Vector((cos(a),sin(a),.18+.8*(R()-.35))).normalized()
  base=Vector(((R()-.5)*.14,(R()-.5)*.19,(R()-.5)*.20))
  reach=.28+R()*.38;end=base+d*reach
  branch(base,end,.009,.0015)
  for n in range(9 if needle else 7):
   f=.18+n*.085;pos=base.lerp(end,f);di=(d*.75+Vector((-sin(a),cos(a),.3+R()*.6))*((-1)**n)*(.25+.55*R())).normalized()
   tip=pos+di*(.09+.13*R());branch(pos,tip,.0023,.0005)
   for p in range(8 if needle else 5):
    anchor=pos.lerp(tip,.22+.73*p/(8 if needle else 5))
    for leafN in range(10 if needle else 4):
     aa=R()*2*pi
     around=Vector((cos(aa),sin(aa),.30+.7*(R()-.35)))
     leaf(anchor+around*(.006+R()*.04),di*.4+around,.023+.026*R() if needle else .042+.041*R())
   # a small open leaf-bearing tip
   for m in range(12):
    around=Vector((R()-.5,R()-.5,R()-.38))
    leaf(tip+around*.13,di*.35+around,.025+.018*R() if needle else .040+.055*R())
 mesh=bpy.data.meshes.new('actual folded leaves');mesh.from_pydata(verts,[],faces);mesh.update()
 obj=bpy.data.objects.new('branch and leaves',mesh);bpy.context.collection.objects.link(obj)
 colors=[(.10,.065,.037)]
 if k==0:colors +=[(.32,.18,.036),(.45,.30,.055),(.56,.39,.085),(.34,.26,.055),(.25,.16,.045)]
 elif k==1:colors +=[(.38,.093,.025),(.52,.18,.045),(.40,.16,.045),(.32,.08,.033),(.58,.26,.062)]
 elif k==2:colors +=[(.042,.105,.029),(.065,.166,.048),(.09,.20,.048),(.04,.087,.027),(.13,.25,.06)]
 else:colors +=[(.05,.10,.032),(.08,.15,.045),(.12,.21,.066),(.04,.08,.025),(.16,.27,.078)]
 colors.append((.25,.16,.052) if k==0 else (.22,.095,.03) if k==1 else (.08,.15,.045))
 for i,col in enumerate(colors):obj.data.materials.append(material('leaf surface '+str(i),col))
 for i,p in enumerate(mesh.polygons):p.material_index=slots[i]
 return obj
for k in range(4):
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=16;s.cycles.max_bounces=2;s.cycles.use_denoising=False;s.render.resolution_x=s.render.resolution_y=1024;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.film_transparent=True
 s.world.color=(.52,.52,.52);s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium Low Contrast';s.view_settings.exposure=.10
 o=clump(k)
 # Orthographic image includes the full spray; alpha is the silhouette of actual modeled leaves.
 bpy.ops.object.camera_add(location=(0,-4,.15));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,.03))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=1.65;s.camera=cam
 for name,pos,power,size,col in [('soft sky',(-2,-3,4),320,4,(1,.96,.89)),('sky fill',(3,1,3),150,4,(.84,.91,1))]:
  bpy.ops.object.light_add(type='AREA',location=pos);l=bpy.context.object;l.name=name;l.data.energy=power;l.data.shape='DISK';l.data.size=size;l.data.color=col;l.rotation_euler=(Vector((0,0,0))-l.location).to_track_quat('-Z','Y').to_euler()
 s.render.filepath=os.path.join(out,f'cluster{k}.png');bpy.ops.render.render(write_still=True)
 print('CLUSTER',k,len(o.data.vertices),flush=True)
