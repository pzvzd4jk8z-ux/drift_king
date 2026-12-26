"""Offline inspection of real exported game mesh buffers in Mesa EGL. No WebGL browser or game physics.
Run forest-native-preview.cjs with OUT=<dir> first; set WIND_SHADER_OUT=/tmp/forest-wind-shader.json
when running forest-wind-v60.cjs to export the production shader body.
Usage: python tools/forest-native-preview.py /tmp/scene-a /tmp/scene-b
"""
import os,ctypes as C,json,sys,numpy as np
from PIL import Image
os.environ['EGL_PLATFORM']='surfaceless'
E=C.CDLL('libEGL.so.1');G=C.CDLL('libGLESv2.so.2');P=C.c_void_p;I=C.c_int;UI=C.c_uint;F=C.c_float;B=C.c_char_p
def bind(lib,name,restype,*types):
 f=getattr(lib,name);f.restype=restype;f.argtypes=types;return f
ed=bind(E,'eglGetDisplay',P,P)(None);a,b=I(),I();assert bind(E,'eglInitialize',I,P,P,P)(ed,C.byref(a),C.byref(b));assert bind(E,'eglBindAPI',I,UI)(0x30a0)
config=P();num=I();attrs=(I*15)(0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3033,1,0x3040,0x40,0x3038)
assert bind(E,'eglChooseConfig',I,P,P,P,I,P)(ed,attrs,C.byref(config),1,C.byref(num)) and num.value
W,H=900,475
surf=bind(E,'eglCreatePbufferSurface',P,P,P,P)(ed,config,(I*5)(0x3057,W,0x3056,H,0x3038));ctx=bind(E,'eglCreateContext',P,P,P,P,P)(ed,config,None,(I*3)(0x3098,3,0x3038));assert bind(E,'eglMakeCurrent',I,P,P,P,P)(ed,surf,surf,ctx)
def gl(name,ret,*args):return bind(G,'gl'+name,ret,*args)
def compile_shader(src,kind):
 sh=gl('CreateShader',UI,UI)(kind);ss=B(src.encode());gl('ShaderSource',None,UI,I,P,P)(sh,1,C.byref(ss),None);gl('CompileShader',None,UI)(sh);ok=I();gl('GetShaderiv',None,UI,UI,P)(sh,0x8B81,C.byref(ok))
 if not ok.value:buf=C.create_string_buffer(8192);gl('GetShaderInfoLog',None,UI,I,P,P)(sh,8192,None,buf);raise Exception(buf.value)
 return sh
wind={'decl':'attribute vec4 treeWind60; uniform vec4 uForestWind60;','body':'transformed+=vec3(uForestWind60.x)*0.00000001;dent98=treeWind60;'}
vs='''#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec3 col;
out vec3 wp;out vec3 wnorm;out vec2 vuv;out vec3 vc;out vec4 dent98;
uniform mat4 vp;
'''+wind['decl'].replace('attribute vec4 treeWind60','layout(location=4) in vec4 treeWind60')+'''
void main(){vec3 transformed=p;'''+wind['body']+'''
wp=transformed;wnorm=n;vuv=uv;vc=col;gl_Position=vp*vec4(transformed,1.);}
'''
fs='''#version 300 es
precision highp float;in vec3 wp;in vec3 wnorm;in vec2 vuv;in vec3 vc;in vec4 dent98;out vec4 frag;
uniform vec3 tint,cam,emitColor;uniform int basic,hasMap,hasNormal,hasEmit;uniform float alpha,emitPower;uniform sampler2D diffuseMap,normalMap,emitMap;
float h98(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float vnoise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h98(i),h98(i+vec3(1,0,0)),f.x),mix(h98(i+vec3(0,1,0)),h98(i+vec3(1,1,0)),f.x),f.y),mix(mix(h98(i+vec3(0,0,1)),h98(i+vec3(1,0,1)),f.x),mix(h98(i+vec3(0,1,1)),h98(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 aces(vec3 c){return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);}
void main(){vec4 tex=hasMap==1?texture(diffuseMap,vuv):vec4(1.);if(tex.a<alpha)discard;
vec3 c=pow(tex.rgb,vec3(2.2))*max(vc,vec3(0.))*tint;vec3 N=normalize(wnorm);if(!gl_FrontFacing)N=-N;
if(basic==0){
 float pressure98=clamp(dent98.y,0.,1.);vec2 q98=dent98.zw;
 float drag98=vnoise3(vec3(q98.x*19.,q98.y*184.,2.8));
 float patch98=vnoise3(vec3(q98.x*33.,q98.y*49.,8.3));
 float grain98=vnoise3(vec3(q98.x*181.,q98.y*172.,4.7));
 float abrasion98=pressure98*(.22+.78*smoothstep(.39,.75,drag98));
 float chip98=smoothstep(.28,.76,pressure98)*smoothstep(.48,.78,patch98)*(.30+.70*smoothstep(.37,.71,drag98));
 vec3 primer98=mix(vec3(.085,.091,.097),vec3(.37,.40,.42),smoothstep(.24,.74,patch98));
 vec3 steel98=mix(vec3(.24,.27,.29),vec3(.60,.64,.66),grain98);
 c=mix(c,primer98,abrasion98*.71);c=mix(c,steel98,chip98*.84);
 c*=.39+.52*max(dot(N,normalize(vec3(-.3,.7,.4))),0.)+.16*max(N.y,0.);
 vec3 R=reflect(normalize(wp-cam),N);
 float panel=1.-smoothstep(.055,.105,abs(R.y-.36+.09*R.z));
 float panel2=1.-smoothstep(.018,.064,abs(R.y+.06-.12*R.z));
 float panel3=1.-smoothstep(.033,.080,abs(R.x-.37+.20*R.y));
 c+=tint*.08*(R.y*.5+.5)+vec3(.65,.72,.76)*(panel*.20+panel2*.10+panel3*.14)*(1.-max(abrasion98,chip98)*.8);
 }
if(hasEmit==1)c+=pow(texture(emitMap,vuv).rgb,vec3(2.2))*emitColor*emitPower;
float fog=1.-exp(-pow(length(wp-cam)*.00096,2.));c=mix(c,vec3(.015,.028,.052),fog);c=pow(aces(c*1.2),vec3(1./2.2));frag=vec4(c,1.);}
'''

program=gl('CreateProgram',UI)()
for src,kind in [(vs,0x8B31),(fs,0x8B30)]:gl('AttachShader',None,UI,UI)(program,compile_shader(src,kind))
gl('LinkProgram',None,UI)(program);ok=I();gl('GetProgramiv',None,UI,UI,P)(program,0x8B82,C.byref(ok));assert ok.value;gl('UseProgram',None,UI)(program)
lu=gl('GetUniformLocation',I,UI,B);loc=lambda s:lu(program,s.encode())
u1i=gl('Uniform1i',None,I,I);u1f=gl('Uniform1f',None,I,F);u3f=gl('Uniform3f',None,I,F,F,F);u4f=gl('Uniform4f',None,I,F,F,F,F)

u1i(loc('diffuseMap'),0);u1i(loc('normalMap'),1);u1i(loc('emitMap'),2)
gl('Enable',None,UI)(0x0B71);gl('Viewport',None,I,I,I,I)(0,0,W,H)
def upload_texture(t):
 if t is None:return 0
 x=UI();gl('GenTextures',None,I,P)(1,C.byref(x));gl('BindTexture',None,UI,UI)(0x0DE1,x.value);param=gl('TexParameteri',None,UI,UI,I)
 param(0x0DE1,0x2802,0x812F if t['clampS'] else 0x2901);param(0x0DE1,0x2803,0x2901);param(0x0DE1,0x2801,0x2703);param(0x0DE1,0x2800,0x2601)
 for level,m in enumerate(t.get('mips',[t])):
  if 'w' in m:im=Image.frombytes('RGBA',(m['w'],m['h']),open(m['file'],'rb').read())
  else:im=Image.open(m['file']).convert('RGBA')
  if t['flip']:im=im.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
  a=np.ascontiguousarray(im);gl('TexImage2D',None,UI,I,I,I,I,I,UI,UI,P)(0x0DE1,level,0x1908,im.width,im.height,0,0x1908,0x1401,a.ctypes.data)
 if not t.get('mips'):gl('GenerateMipmap',None,UI)(0x0DE1)
 return x.value
norm=lambda v:v/np.linalg.norm(v)
def view(cam,target):
 f=norm(target-cam);r=norm(np.cross(f,[0,1,0]));u=np.cross(r,f);m=np.eye(4);m[:3,:3]=np.array([r,u,-f]);m[:3,3]=-m[:3,:3]@cam;return m
def projection(fov):
 f=1/np.tan(np.deg2rad(fov)/2);z=.1;far=1600
 return np.array([[f/(W/H),0,0,0],[0,f,0,0],[0,0,-(far+z)/(far-z),-2*far*z/(far-z)],[0,0,-1,0]])
for folder in sys.argv[1:]:
 s=json.load(open(folder+'/scene.json'));bufs=[];texcache={}
 for batch in s['batches']:
  ar=np.fromfile(batch['file'],np.float32);b=UI();gl('GenBuffers',None,I,P)(1,C.byref(b));gl('BindBuffer',None,UI,UI)(0x8892,b.value);gl('BufferData',None,UI,C.c_ssize_t,P,UI)(0x8892,ar.nbytes,ar.ctypes.data,0x88E4)
  def get(t):
   if t is None:return 0
   k=json.dumps(t,sort_keys=True)
   if k not in texcache:texcache[k]=upload_texture(t)
   return texcache[k]
  bufs.append((b.value,batch,get(batch['map']),get(batch['normal']),get(batch.get('emit'))))
 for j,c in enumerate(s['cams']):
  cam=np.array(c['from']);tar=np.array(c['target']);sp=c.get('specimen');mat=np.ascontiguousarray((projection(c.get('fov',42 if sp is not None else 63))@view(cam,tar)).T,np.float32)
  gl('ClearColor',None,F,F,F,F)(.065,.10,.17,1.)
  gl('Clear',None,UI)(0x4100);u3f(loc('cam'),*cam);u4f(loc('uForestWind60'),*c.get('phase',[0,0,0,0]));gl('UniformMatrix4fv',None,I,I,I,P)(loc('vp'),1,0,mat.ctypes.data)
  for b,m,t,n,e in bufs:
   if m.get('specimen')!=sp or c.get('woodOnly') and not m.get('woodOnly'):continue
   gl('BindBuffer',None,UI,UI)(0x8892,b);u3f(loc('tint'),*m['color']);u1i(loc('basic'),int(bool(m.get('basic'))));u1i(loc('hasMap'),bool(t));u1i(loc('hasNormal'),bool(n));u1f(loc('alpha'),m['alpha'])
   u1i(loc('hasEmit'),bool(e));u3f(loc('emitColor'),*m.get('emitColor',[0,0,0]));u1f(loc('emitPower'),m.get('emitPower',0));gl('Enable' if m.get('front') else 'Disable',None,UI)(0x0B44)
   for k,x in enumerate((t,n,e)):gl('ActiveTexture',None,UI)(0x84C0+k);gl('BindTexture',None,UI,UI)(0x0DE1,x)
   for k,(cnt,offset) in enumerate(((3,0),(3,12),(2,24),(3,32),(4,44))):
    gl('EnableVertexAttribArray',None,UI)(k);gl('VertexAttribPointer',None,UI,I,UI,I,I,P)(k,cnt,0x1406,0,60,P(offset))
   gl('DrawArrays',None,UI,I,I)(4,0,m['count'])
  pixels=np.empty((H,W,4),np.uint8);gl('ReadPixels',None,I,I,I,I,UI,UI,P)(0,0,W,H,0x1908,0x1401,pixels.ctypes.data);Image.fromarray(pixels[::-1,:,:3]).save(folder+f'/bodyview{j}.png');err=gl('GetError',UI)();assert err==0,err
 print(folder,len(s['cams']),'views of actual geometry with approximate night lighting; no GL errors',flush=True)
