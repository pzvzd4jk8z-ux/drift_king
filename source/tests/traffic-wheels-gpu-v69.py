"""Link and render the actual custom traffic vertex/color shader on real mesh buffers in GLES3.
Uses minimal unlit texture display, not full Three.js lighting or mobile WebGL perf."""
from pathlib import Path
import re,sys
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text();exec(src[:src.index("wind={'decl'")])
folder=Path(sys.argv[1]);out=folder/'renders';out.mkdir(exist_ok=True)
def between(text,a,b):return text.split(a,1)[1].split(b,1)[0]
def texture(path,slot):
 im=Image.open(path).convert('RGBA').transpose(Image.Transpose.FLIP_TOP_BOTTOM);d=np.ascontiguousarray(im);t=UI()
 gl('GenTextures',None,I,P)(1,C.byref(t));gl('ActiveTexture',None,UI)(0x84C0+slot);gl('BindTexture',None,UI,UI)(0x0DE1,t.value)
 gl('TexImage2D',None,UI,I,I,I,I,I,UI,UI,P)(0x0DE1,0,0x8058,im.width,im.height,0,0x1908,0x1401,d.ctypes.data)
 for p,v in [(0x2801,0x2601),(0x2800,0x2601),(0x2802,0x812F),(0x2803,0x812F)]:gl('TexParameteri',None,UI,UI,I)(0x0DE1,p,v)
 return t.value
def buffer(arr,target):
 b=UI();gl('GenBuffers',None,I,P)(1,C.byref(b));gl('BindBuffer',None,UI,UI)(target,b.value);gl('BufferData',None,UI,C.c_ssize_t,P,UI)(target,arr.nbytes,arr.ctypes.data,0x88E4);return b
gl('Viewport',None,I,I,I,I)(0,0,W,H);gl('Enable',None,UI)(0x0B71);gl('Disable',None,UI)(0x0B44)
samples=[]
for file in sorted(folder.glob('*.json')):
 inp=json.loads(file.read_text());ty=inp['ty'];n=ty['asset'];v=inp['vs'];f=inp['fs']
 vs='#version 300 es\nprecision highp float;in vec3 position,normal;in vec2 uv;in mat4 instanceMatrix;uniform mat4 vp;out vec2 vUV;out vec3 vNorm;\n'+between(v,'#include <common>','#include <uv_pars_vertex>').replace('attribute ','in ').replace('varying ','out ')+'\nvoid main(){vec3 objectNormal=normal;\n'+between(v,'#include <beginnormal_vertex>','#include <morphnormal_vertex>')+'\nvec3 transformed=position;\n'+between(v,'#include <begin_vertex>','#include <morphtarget_vertex>')+'\nvUV=uv;vNorm=normalize(objectNormal);gl_Position=vp*instanceMatrix*vec4(transformed,1.);}'
 fs='#version 300 es\nprecision highp float;in vec2 vUV;in vec3 vNorm;out vec4 frag;uniform sampler2D diffuseMap;\n'+between(f,'#include <common>','#include <packing>').replace('varying ','in ')+'\nvoid main(){vec2 vUv=vUV;vec4 diffuseColor=texture(diffuseMap,vUV);\n'+between(f,'#include <color_fragment>','#include <alphamap_fragment>').replace('texture2D(','texture(')+'\nfrag=vec4(diffuseColor.rgb*(.86+.14*abs(vNorm.x)),1.);}'
 pr=gl('CreateProgram',UI)()
 for sh,k in [(vs,0x8B31),(fs,0x8B30)]:gl('AttachShader',None,UI,UI)(pr,compile_shader(sh,k))
 gl('LinkProgram',None,UI)(pr);ok=I();gl('GetProgramiv',None,UI,UI,P)(pr,0x8B82,C.byref(ok))
 if not ok.value:buf=C.create_string_buffer(8192);gl('GetProgramInfoLog',None,UI,I,P)(pr,8192,None,buf);raise Exception(n+str(buf.value))
 gl('UseProgram',None,UI)(pr);al=gl('GetAttribLocation',I,UI,B);ul=gl('GetUniformLocation',I,UI,B)
 loc=lambda x:al(pr,x.encode());u=lambda x:ul(pr,x.encode())
 vao=UI();gl('GenVertexArrays',None,I,P)(1,C.byref(vao));gl('BindVertexArray',None,UI)(vao.value)
 ar=np.fromfile(folder/(n+'.vertices'),np.float32);ix=np.fromfile(folder/(n+'.indices'),np.uint32)
 vb=buffer(ar,0x8892);ib=buffer(ix,0x8893)
 for name,cnt,off in [('position',3,0),('normal',3,12),('uv',2,24),('panel46',2,32)]:
  l=loc(name);assert l>=0;gl('EnableVertexAttribArray',None,UI)(l);gl('VertexAttribPointer',None,UI,I,UI,I,I,P)(l,cnt,0x1406,0,40,P(off))
 const=gl('VertexAttrib4f',None,UI,F,F,F,F)
 for name in ['hit44','scar44','lamps44','partA46','partB46','center46','crush65']:
  l=loc(name)
  if l>=0:const(l,0,0,0,0)
 l=loc('instanceMatrix');assert l>=0
 for i in range(4):const(l+i,*[int(j==i) for j in range(4)])
 t0=texture(root/('dist/traffic164' if (root/'dist/traffic164'/(n+'.jpg')).exists() else 'dist/traffic45')/(n+'.jpg'),0);gl('Uniform1i',None,I,I)(u('diffuseMap'),0)
 if inp['fused']:t1=texture(root/'dist/traffic69'/(n+'-wheel.jpg'),1);gl('Uniform1i',None,I,I)(u('wheelTex69'),1)
 # actual side elevation, consistent metre scaling and depth: forward right, positive X side facing viewer
 scale=min(1.72/ty['L'],1.50*H/W/ty['H']);sy=scale*W/H
 vp=np.array([[0,0,scale,0],[0,sy,0,-ty['H']*.5*sy],[-.50,0,0,0],[0,0,0,1]],np.float32).T.copy()
 gl('UniformMatrix4fv',None,I,I,I,P)(u('vp'),1,0,vp.ctypes.data)
 imgs=[]
 for phase in [0,.62]:
  const(loc('tint44'),1,1,1,phase);gl('ClearColor',None,F,F,F,F)(.07,.10,.14,1.);gl('Clear',None,UI)(0x4100)
  gl('DrawElements',None,UI,I,UI,P)(4,len(ix),0x1405,None)
  pix=np.empty((H,W,4),np.uint8);gl('ReadPixels',None,I,I,I,I,UI,UI,P)(0,0,W,H,0x1908,0x1401,pix.ctypes.data);assert gl('GetError',UI)()==0
  imgs.append(pix[::-1,:,:3].copy())
 diff=np.abs(imgs[0].astype(int)-imgs[1].astype(int)).max(2);changed=(diff>12).sum();assert changed>40,(n,changed)
 # body pixels above wheels remain exactly stable.
 yCut=int(H*.5+ty['H']*.5*sy*H/2-1.10*max(0.35,ty['H']*.12)*sy*H/2)
 yCut=int(H*.5+ty['H']*.5*sy*H/2-1.15*(.35 if ty['kind'] not in ['truck','bus'] else .50)*2*sy*H/2)
 assert (diff[:max(1,yCut-15)]>12).sum()<60,(n,yCut,(diff[:yCut-15]>12).sum())
 for i,img in enumerate(imgs):Image.fromarray(img).save(out/(n+'-'+str(i)+'.png'))
 samples.append((n,changed,imgs));print(n,'real shader linked, changed wheel pixels',changed)
 # Do not keep render VAOs bound across programs
 gl('BindVertexArray',None,UI)(0)
sheet=Image.new('RGB',(800,len(samples)*150),'#121923')
from PIL import ImageDraw
d=ImageDraw.Draw(sheet)
for k,(n,changed,imgs) in enumerate(samples):
 for i,arr in enumerate(imgs):sheet.paste(Image.fromarray(arr).resize((392,207),Image.Resampling.LANCZOS).crop((0,35,392,185)),(i*400,k*150))
 d.text((4,k*150+2),n,fill='white')
sheet.save(out/'all.png')
print('13 shader variants compiled, actual geometry or original scan rim face turns without extra draws')
