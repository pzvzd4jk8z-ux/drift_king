"""Native GLES3 A/B of V96 (actual GLB aperture + exact production facets).
Uses an analytic garage/highway light strip, not a full Three.js runtime."""
import sys
from pathlib import Path
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text();exec(src[:src.index("wind={'decl'")])
folder=Path(sys.argv[1]);out=folder/'rim-renders';out.mkdir(exist_ok=True)
def upload(im,unit,flip=False,mips=False):
 if flip:im=im.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
 ar=np.ascontiguousarray(im.convert('RGBA'));t=UI()
 gl('GenTextures',None,I,P)(1,C.byref(t));gl('ActiveTexture',None,UI)(0x84C0+unit);gl('BindTexture',None,UI,UI)(0x0DE1,t.value)
 gl('TexImage2D',None,UI,I,I,I,I,I,UI,UI,P)(0x0DE1,0,0x8058,im.width,im.height,0,0x1908,0x1401,ar.ctypes.data)
 for p,v in [(0x2801,0x2703 if mips else 0x2601),(0x2800,0x2601),(0x2802,0x812F),(0x2803,0x812F)]:gl('TexParameteri',None,UI,UI,I)(0x0DE1,p,v)
 if mips:gl('GenerateMipmap',None,UI)(0x0DE1)
 return t
def buffer(ar,target):
 b=UI();gl('GenBuffers',None,I,P)(1,C.byref(b));gl('BindBuffer',None,UI,UI)(target,b.value);gl('BufferData',None,UI,C.c_ssize_t,P,UI)(target,ar.nbytes,ar.ctypes.data,0x88E4);return b
def select(s,a,b):
 start=s.index(a);return s[start:s.index(b,start)]
gl('Viewport',None,I,I,I,I)(0,0,W,H);gl('Enable',None,UI)(0x0B71);gl('Disable',None,UI)(0x0B44)
tex=upload(Image.open(root/'dist/realism95/glass-fracture.png'),0,True,True)
facetTex=upload(Image.open(root/'dist/realism96/glass-facets.png'),2,True,True)
imgs=[]
for fn in sorted(folder.glob('*.json')):
 inp=json.loads(fn.read_text());id=inp['id'];native=inp['native'];shader=inp['shader']
 vs='''#version 300 es
 precision highp float;layout(location=0) in vec3 position;layout(location=1) in vec3 rest;layout(location=2) in vec3 pane;
 out vec3 pane36,vOP,vPane,vViewPosition;uniform mat4 vp;void main(){pane36=vOP=rest;vPane=pane;vViewPosition=-position;gl_Position=vp*vec4(position,1.);}'''
 frag=select(shader,'uniform sampler2D fractureMap93;','#include <packing>').replace('float rim97=cracks.w*','float rim97=useRim*cracks.w*')
 body=select(shader,'vec4 hit93=paneBreak93(kind93','gl_FragColor=vec4(paneCol36,glassOutA);')
 hook=select(shader,'float facetRough96=0.;','#include <clearcoat_normal_fragment_begin>')
 # Actual PBR and clearcoat hooks happen before lighting in Three.
 assert shader.index('normal=facetNormal96(normal')<shader.index('#include <lights_physical_fragment>')
 assert shader.index('clearcoatNormal=normal;')<shader.index('#include <lights_physical_fragment>')
 assert shader.index('material.clearcoatRoughness=clamp')<shader.index('#include <lights_fragment_begin>')
 assert 'facetField96(' in hook
 hook=hook.replace('if(kind93<.5','if(useFacets>.5&&kind93<.5')
 if native:
  # select exact atlas declaration and sectionY only (other Three includes not needed)
  import re
  nativeFn=re.search(r'uniform sampler2D openingMap;[\s\S]*?float sectionY\([\s\S]*?\}',shader).group(0)
  mask=select(shader,'vec3 cm=vOP*100.;','// Smooth normal of the fitted section')
  channels=[Image.new('L',(1024,1024)) for i in range(4)]
  for loop in inp['loops']:
   k=loop['k'];side=loop['s'];points=[(512+2*(a+180),(0 if side>0 else 512)+2*(b-65)) if k>=2 else (246+3*a,560+3*b) for a,b in loop['poly']]
   ImageDraw.Draw(channels[k%2]).polygon(points,fill=255)
   ImageDraw.Draw(channels[2]).line(points+[points[0]],fill=255,width=4)
  atlas=upload(Image.merge('RGBA',tuple(channels)),1,False)
 else:
  nativeFn='';mask=select(shader,'float fw=1.-step(.5,vPane.z)','vec3 paneNormal=normalize(vNormal);')
 fs='''#version 300 es
 precision highp float;in vec3 pane36,vOP,vPane,vViewPosition;out vec4 fragOut;uniform float viewKind,useFacets,lightShift,useRim;
 '''+nativeFn+frag+'''
 void main(){'''+mask+'''
 if(viewKind<.5&&kind93>.5)discard;if(viewKind>1.5&&kind93<1.5)discard;if(viewKind>.5&&viewKind<1.5&&(kind93<.5||kind93>1.5))discard;
 if(viewKind>1.5&&pane36.x<0.)discard;
 vec3 pos=-vViewPosition;
 vec3 normal=normalize(cross(dFdx(pos),dFdy(pos)));if(normal.y<0.)normal=-normal;
 float roughnessFactor=.02;
 '''+hook+'''
 vec3 viewDir=normalize(vec3(.20,3.8,2.4)-pos);
 vec3 ray=reflect(-viewDir,normal);
 float grazing=pow(1.-clamp(abs(dot(viewDir,normal)),0.,1.),3.2);
 // A broad bright overhead strip plus thinner warm and cool adjacent ones,
 // approximating environmental lights sampled by the actual game PBR normals.
 float a=ray.x+.52*ray.z+lightShift;
 float spread=.024+roughnessFactor*.65;
 float panel=1.-smoothstep(.055,.055+spread,abs(a-.06));
 float rim=1.-smoothstep(.021,.021+spread,abs(a+.32));
 float warm=1.-smoothstep(.025,.025+spread,abs(a-.43));
 vec3 env=vec3(.055,.075,.105)+vec3(.9,.95,1.)*panel*.85+vec3(.34,.55,.72)*rim*.35+vec3(1.,.67,.35)*warm*.45;
 vec3 paneCol36=env*(.39+.32*grazing);float glassOutA=.18;
 '''+body+'''
 fragOut=vec4(pow(clamp(paneCol36,0.,1.),vec3(.72)),1.);}
 '''
 fs=fs.replace('texture2D(','texture(')
 # Remove unrelated engine declarations after fracture function.
 if '#include' in fs:raise RuntimeError(fs)
 pr=gl('CreateProgram',UI)()
 for sh,k in [(vs,0x8B31),(fs,0x8B30)]:gl('AttachShader',None,UI,UI)(pr,compile_shader(sh,k))
 gl('LinkProgram',None,UI)(pr);ok=I();gl('GetProgramiv',None,UI,UI,P)(pr,0x8B82,C.byref(ok));assert ok.value,id
 gl('UseProgram',None,UI)(pr);ul=gl('GetUniformLocation',I,UI,B);u=lambda a:ul(pr,a.encode())
 gl('Uniform1i',None,I,I)(u('fractureMap93'),0)
 gl('Uniform1i',None,I,I)(u('facetMap96'),2)
 bounds=[q for loop in inp['loops'] if loop['k']==1 for q in loop['poly']]
 if bounds:
  pts=np.array(bounds)*.01;mn=pts.min(0);mx=pts.max(0);center=(mn+mx)*.5;size=(mx-mn)*.5
  gl('Uniform4f',None,I,F,F,F,F)(u('rearBounds95'),*center,*size)
 else:gl('Uniform4f',None,I,F,F,F,F)(u('rearBounds95'),0,-1.2,.55,.3)
 if native:
  gl('Uniform1i',None,I,I)(u('openingMap'),1)
  A=inp['front'];Z=inp['back'];f4=gl('Uniform4f',None,I,F,F,F,F)
  f4(u('faceF'),*A[:4]);f4(u('faceR'),*Z[:4]);f4(u('curveFR'),*A[4:],*Z[4:])
 meshes=[]
 for m in inp['meshes']:
  vao=UI();gl('GenVertexArrays',None,I,P)(1,C.byref(vao));gl('BindVertexArray',None,UI)(vao.value)
  ar=np.fromfile(folder/(m['name']+'.verts'),np.float32);ix=np.fromfile(folder/(m['name']+'.idx'),np.uint32);v=buffer(ar,0x8892);i=buffer(ix,0x8893)
  for loc,off in [(0,0),(1,12),(2,24)]:
   gl('EnableVertexAttribArray',None,UI)(loc);gl('VertexAttribPointer',None,UI,I,UI,I,I,P)(loc,3,0x1406,0,36,P(off))
  meshes.append((vao,len(ix),v,i))
 for kind in (0,1,2):
  if kind and id=='s2000':continue
  # Straight top view for windshields and side elevation for door apertures.
  # Scale chosen so true glass coverage is visible and the material is inspected close up.
  if kind==0:mid=np.mean([p[1] for l in inp['loops'] if l['k']==0 for p in l['poly']])*.01;vp=np.array([[1.25,0,0,0],[0,0,2.4,-mid*2.4],[0,-.3,0,0],[0,0,0,1]],np.float32)
  elif kind==1:mid=np.mean([p[1] for l in inp['loops'] if l['k']==1 for p in l['poly']])*.01;vp=np.array([[1.25,0,0,0],[0,0,2.4,-mid*2.4],[0,-.3,0,0],[0,0,0,1]],np.float32)
  else:vp=np.array([[0,0,1.03,.48],[0,3.8,0,-4.05],[-.3,0,0,0],[0,0,0,1]],np.float32)
  gl('UniformMatrix4fv',None,I,I,I,P)(u('vp'),1,0,vp.T.copy().ctypes.data);gl('Uniform1f',None,I,F)(u('viewKind'),kind)
  for broken,facets,shift,label in [(False,False,0.,'clean'),(False,True,0.,'clean-facets'),(True,False,0.,'smooth'),(True,True,0.,'facets'),(True,True,.18,'shift'),(True,True,0.,'no-rim'),(True,True,2.,'dim'),(True,True,2.,'dim-no-rim')]:
   gl('Uniform1f',None,I,F)(u('useRim'),float(label not in ['no-rim','dim-no-rim']))
   gl('Uniform1f',None,I,F)(u('useFacets'),float(facets));gl('Uniform1f',None,I,F)(u('lightShift'),shift)
   hits=np.ascontiguousarray(inp['hit'] if broken else np.zeros((6,4)),np.float32)
   gl('Uniform4fv',None,I,I,P)(u('break93[0]'),6,hits.ctypes.data)
   gl('Uniform4f',None,I,F,F,F,F)(u('second95'),*(inp.get('second95',[0,0,0,0]) if broken else [0,0,0,0]))
   gl('ClearColor',None,F,F,F,F)(.09,.12,.15,1);gl('Clear',None,UI)(0x4100)
   for vao,cnt,*_ in meshes:
    gl('BindVertexArray',None,UI)(vao.value);gl('DrawElements',None,UI,I,UI,P)(4,cnt,0x1405,None)
   pix=np.empty((H,W,4),np.uint8);gl('ReadPixels',None,I,I,I,I,UI,UI,P)(0,0,W,H,0x1908,0x1401,pix.ctypes.data);assert gl('GetError',UI)()==0
   im=Image.fromarray(pix[::-1,:,:3].copy());im.save(out/f'{id}-{kind}-{label}.png')
   if broken and kind==0:imgs.append((f'{id}: '+label,im))
  def read(label):return np.array(Image.open(out/f'{id}-{kind}-{label}.png')).astype(float)
  assert np.array_equal(read('clean'),read('clean-facets'))
  diff=np.abs(read('smooth')-read('facets'))
  if kind==0:
   changed=(diff.max(2)>8);assert changed.sum()>1000,(id,changed.sum())
   assert np.abs(read('facets')-read('shift')).max()>30
   rim=np.abs(read('dim')-read('dim-no-rim'));assert (rim.max(2)>8).sum()>500;print(id,'dim rim changed pixels (>8/255)',int((rim.max(2)>8).sum()),'mean delta',round(rim.mean(),2))
  else:assert not diff.any() and np.array_equal(read('facets'),read('no-rim')),(id,kind,'side or rear changed')
 print(id,'production material excerpt linked and rendered')
sheet=Image.new('RGB',(800,len(imgs)*180),'#121923');dr=ImageDraw.Draw(sheet)
for i,(label,im) in enumerate(imgs):
 sheet.paste(im.resize((360,190)),(255,i*180));dr.text((5,i*180+65),label,fill='white')
sheet.save(out/'all.jpg')
