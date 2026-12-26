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
  if k==1:
   # palmate Japanese maple blade with 5 long lobes and 2 short basal lobes
   shape=[(0,0),(-.28,.15),(-.59,.07),(-.36,.41),(-.83,.56),(-.30,.53),(-.41,.88),(-.10,.70),(0,1.08),(.10,.70),(.41,.88),(.30,.53),(.83,.56),(.36,.41),(.59,.07),(.28,.15)]
  elif k==0:
   # beech: ovate blade, pointed tip and finely irregular margins
   shape=[(0,0),(-.28,.17),(-.40,.41),(-.32,.68),(-.16,.85),(0,1),(.18,.84),(.33,.67),(.40,.41),(.28,.17)]
  else:
   # fine conifer needles rather than broad paddle-shaped leaves
   shape=[(0,0),(-.13,.38),(-.075,.76),(0,1),(.075,.76),(.13,.38)]
  vs=[tuple(p+di*(z*l)+side*(x*l)+normal*(.055*l*sin(pi*z))) for x,z in shape]
  vs.append(tuple(p+di*l*.48+normal*l*.13));n=len(shape)
  add(vs,[(j,(j+1)%n,n) for j in range(n)],1+int(R()*5))
 needle=k>=2
 # Branch spray centered in view, spreading irregularly from a small woody core.
 for j in range(23 if needle else 17):
  a=j*2.399+(R()-.5)*.8
  # The camera looks along -Y; all branches really occupy depth as well as silhouette.
  d=Vector((cos(a),sin(a),.18+.8*(R()-.35))).normalized()
  base=Vector(((R()-.5)*.14,(R()-.5)*.19,(R()-.5)*.20))
  reach=.28+R()*.38;end=base+d*reach
  branch(base,end,.009,.0015)
  for n in range(9 if needle else 8):
   f=.18+n*.085;pos=base.lerp(end,f);di=(d*.75+Vector((-sin(a),cos(a),.3+R()*.6))*((-1)**n)*(.25+.55*R())).normalized()
   tip=pos+di*(.09+.13*R());branch(pos,tip,.0023,.0005)
   for p in range(8 if needle else 6):
    anchor=pos.lerp(tip,.22+.73*p/(8 if needle else 6))
    for leafN in range(10 if needle else 5):
     aa=R()*2*pi
     around=Vector((cos(aa),sin(aa),.30+.7*(R()-.35)))
     leaf(anchor+around*(.006+R()*.04),di*.4+around,.023+.026*R() if needle else .048+.042*R())
   # a small open leaf-bearing tip
   for m in range(12):
    around=Vector((R()-.5,R()-.5,R()-.38))
    leaf(tip+around*.13,di*.35+around,.025+.018*R() if needle else .045+.06*R())
 mesh=bpy.data.meshes.new('actual folded leaves');mesh.from_pydata(verts,[],faces);mesh.update()
 obj=bpy.data.objects.new('branch and leaves',mesh);bpy.context.collection.objects.link(obj)
 colors=[(.10,.065,.037)]
 if k==0:colors +=[(.32,.18,.036),(.45,.30,.055),(.56,.39,.085),(.34,.26,.055),(.25,.16,.045)]
 elif k==1:colors +=[(.38,.093,.025),(.52,.18,.045),(.40,.16,.045),(.32,.08,.033),(.58,.26,.062)]
 elif k==2:colors +=[(.042,.105,.029),(.065,.166,.048),(.09,.20,.048),(.04,.087,.027),(.13,.25,.06)]
 else:colors +=[(.05,.10,.032),(.08,.15,.045),(.12,.21,.066),(.04,.08,.025),(.16,.27,.078)]
 for i,col in enumerate(colors):obj.data.materials.append(material('leaf surface '+str(i),col))
 for i,p in enumerate(mesh.polygons):p.material_index=slots[i]
 return obj
for k in range(4):
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=32;s.cycles.max_bounces=2;s.cycles.use_denoising=False;s.render.resolution_x=s.render.resolution_y=512;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.film_transparent=True
 s.world.color=(.52,.52,.52);s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium Low Contrast';s.view_settings.exposure=.5
 o=clump(k)
 # Orthographic image includes the full spray; alpha is the silhouette of actual modeled leaves.
 bpy.ops.object.camera_add(location=(0,-4,.15));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,.03))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=1.65;s.camera=cam
 for name,pos,power,size,col in [('soft sky',(-2,-3,4),320,4,(1,.96,.89)),('sky fill',(3,1,3),150,4,(.84,.91,1))]:
  bpy.ops.object.light_add(type='AREA',location=pos);l=bpy.context.object;l.name=name;l.data.energy=power;l.data.shape='DISK';l.data.size=size;l.data.color=col;l.rotation_euler=(Vector((0,0,0))-l.location).to_track_quat('-Z','Y').to_euler()
 s.render.filepath=os.path.join(out,f'cluster{k}.png');bpy.ops.render.render(write_still=True)
 print('CLUSTER',k,len(o.data.vertices),flush=True)
