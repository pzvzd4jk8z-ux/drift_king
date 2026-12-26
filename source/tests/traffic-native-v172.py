"""Link and render the actual custom traffic vertex/color shader on real mesh buffers in GLES3.
Uses minimal unlit texture display, not full Three.js lighting or mobile WebGL perf."""
from pathlib import Path
import re,sys,os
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
 if os.getenv('QA168_ONLY') and n not in os.getenv('QA168_ONLY').split(','):continue
 vs='#version 300 es\nprecision highp float;in vec3 position,normal;in vec2 uv;in mat4 instanceMatrix;uniform mat4 vp;out vec2 vUV;out vec3 vNorm;\n'+between(v,'#include <common>','#include <uv_pars_vertex>').replace('attribute ','in ').replace('varying ','out ')+'\nvoid main(){vec3 objectNormal=normal;\n'+between(v,'#include <beginnormal_vertex>','#include <morphnormal_vertex>')+'\nvec3 transformed=position;\n'+between(v,'#include <begin_vertex>','#include <morphtarget_vertex>')+'\nvUV=uv;vNorm=normalize(objectNormal);gl_Position=vp*instanceMatrix*vec4(transformed,1.);}'
 fs='#version 300 es\nprecision highp float;in vec2 vUV;in vec3 vNorm;out vec4 frag;uniform sampler2D diffuseMap;\n'+between(f,'#include <common>','#include <packing>').replace('varying ','in ')+'\nvoid main(){vec2 vUv=vUV;vec4 diffuseColor=texture(diffuseMap,vUV);diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2));\n'+between(f,'#include <color_fragment>','#include <alphamap_fragment>').replace('texture2D(','texture(')+'\nvec3 N=normalize(vNorm);if(!gl_FrontFacing)N=-N;vec3 base=diffuseColor.rgb*(.16+.12*max(dot(N,normalize(vec3(.5,.8,.4))),0.));vec3 c=base+emission172;frag=vec4(pow(c/(1.+c),vec3(.4545)),1.);}'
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
 const=gl('VertexAttrib4f',None,UI,F,F,F,F);gl('Uniform1f',None,I,F)(u('trafficNight172'),1.)
 for name in ['hit44','scar44','lamps44','partA46','partB46','center46','crush65']:
  l=loc(name)
  if l>=0:const(l,0,0,0,0)
 l=loc('instanceMatrix');assert l>=0
 for i in range(4):const(l+i,*[int(j==i) for j in range(4)])
 t0=texture(root/('dist/traffic164' if n in ['prius','jimnyja','subaru','rosa','corolla'] else 'dist/traffic45')/(n+'.jpg'),0);gl('Uniform1i',None,I,I)(u('diffuseMap'),0)
 if inp['fused']:t1=texture(root/'dist/traffic69'/(n+'-wheel.jpg'),1);gl('Uniform1i',None,I,I)(u('wheelTex69'),1)
 # actual oblique orthographic projections (same exact game surface shader)
 for ixv,cam in enumerate([(0,.08,1),(0,.08,-1),(.72,.15,1),(.72,.15,-1)]):
  cam=np.array(cam);cam=cam/np.linalg.norm(cam);east=np.cross([0,1,0],cam);east=east/np.linalg.norm(east);up=np.cross(cam,east)
  scale=1.68/max(ty['L']*abs(east[2])+ty['W']*abs(east[0]),(ty['L']*abs(up[2])+ty['W']*abs(up[0])+ty['H']*abs(up[1]))*W/H)
  sy=scale*W/H;center=np.array([0,ty['H']*.50,0]);
  if os.getenv('QA168_CAB')=='1' and n in ('scania-semi','isuzu'):
   center=np.array([0,2.1,6.60] if n=='scania-semi' else [0,1.9,3.2]);scale=1.65/max(3.0*abs(east[2])+2.55*abs(east[0]),(3.0*abs(up[2])+2.55*abs(up[0])+4.0*abs(up[1]))*W/H);sy=scale*W/H
  vp=np.array([list(east*scale)+[-east@center*scale],list(up*sy)+[-up@center*sy],list(-cam/(max(ty['L'],ty['H'])+1))+[cam@center/(max(ty['L'],ty['H'])+1)],[0,0,0,1]],np.float32).T.copy()
  gl('UniformMatrix4fv',None,I,I,I,P)(u('vp'),1,0,vp.ctypes.data);const(loc('tint44'),.88,.92,.95,0);gl('ClearColor',None,F,F,F,F)(.07,.10,.14,1.);gl('Clear',None,UI)(0x4100);gl('DrawElements',None,UI,I,UI,P)(4,len(ix),0x1405,None)
  pix=np.empty((H,W,4),np.uint8);gl('ReadPixels',None,I,I,I,I,UI,UI,P)(0,0,W,H,0x1908,0x1401,pix.ctypes.data); assert gl('GetError',UI)()==0;Image.fromarray(pix[::-1,:,:3]).save(out/(n+('-cab' if os.getenv('QA168_CAB')=='1' else '')+'-angle'+str(ixv)+'.png'))
 gl('BindVertexArray',None,UI)(0);print(n,'compiled & rendered')
print('all angles rendered')
