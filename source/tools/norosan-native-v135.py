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
W,H=1440,768
surf=bind(E,'eglCreatePbufferSurface',P,P,P,P)(ed,config,(I*5)(0x3057,W,0x3056,H,0x3038));ctx=bind(E,'eglCreateContext',P,P,P,P,P)(ed,config,None,(I*3)(0x3098,3,0x3038));assert bind(E,'eglMakeCurrent',I,P,P,P,P)(ed,surf,surf,ctx)
def gl(name,ret,*args):return bind(G,'gl'+name,ret,*args)
def compile_shader(src,kind):
 sh=gl('CreateShader',UI,UI)(kind);ss=B(src.encode());gl('ShaderSource',None,UI,I,P,P)(sh,1,C.byref(ss),None);gl('CompileShader',None,UI)(sh);ok=I();gl('GetShaderiv',None,UI,UI,P)(sh,0x8B81,C.byref(ok))
 if not ok.value:buf=C.create_string_buffer(8192);gl('GetShaderInfoLog',None,UI,I,P,P)(sh,8192,None,buf);raise Exception(buf.value)
 return sh
wind={'decl':'attribute vec4 treeWind60; uniform vec4 uForestWind60;','body':'transformed+=treeWind60.xyz*uForestWind60.x;'}
vs='''#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec3 col;
out vec3 wp;out vec3 wnorm;out vec2 vuv;out vec3 vc;out vec2 mud134;uniform highp int hasMud;
uniform mat4 vp;
'''+wind['decl'].replace('attribute vec4 treeWind60','layout(location=4) in vec4 treeWind60')+'''
void main(){vec3 transformed=p; mud134=vec2(0.);if(hasMud==1) mud134=treeWind60.xy;else{'''+wind['body']+'''}
wp=transformed;wnorm=n;vuv=uv;vc=col;gl_Position=vp*vec4(transformed,1.);}
'''
fs='''#version 300 es
precision highp float;in vec3 wp;in vec3 wnorm;in vec2 vuv;in vec3 vc;in vec2 mud134;out vec4 frag;uniform highp int hasMud;uniform sampler2D soilMap;
uniform vec3 tint,cam,emitColor,sunDirection,fogColor,sunTint,hemiTint;uniform float sunStrength,fogD,exposure,hemiStrength,grade,saturation,contrast;uniform int basic,hasMap,hasNormal,hasEmit;uniform float alpha,emitPower;uniform sampler2D diffuseMap,normalMap,emitMap;
vec3 aces(vec3 c){return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);}
vec3 film135(vec3 x){float y=max(dot(x,vec3(.2126,.7152,.0722)),.00001);float f=clamp(y*(2.05*y+.065)/(y*(2.05*y+.62)+.19),0.,1.);vec3 rgb=x*(f/y);float hi=max(rgb.r,max(rgb.g,rgb.b));float k=hi>1.?min(1.,(1.-f)/max(.00001,hi-f)):1.;return clamp(mix(vec3(f),rgb,k),0.,1.);}
vec3 display135(vec3 c){return mix(12.92*c,1.055*pow(max(c,vec3(.000001)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
vec3 tone135(vec3 x){x=max(x*exposure,vec3(0.));vec3 c=display135(mix(film135(x),aces(x),grade));float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,saturation);return clamp(mix(c,c*c*(3.-2.*c),contrast),0.,1.);}

void main(){vec4 tex=hasMap==1?texture(diffuseMap,vuv):vec4(1.);if(tex.a<alpha)discard;
vec3 rgb=pow(tex.rgb,vec3(2.2));
if(hasMud==1&&mud134.x>.008){
 vec2 p=wp.xz/2.7+vec2(.13*sin(wp.z*.22),.11*sin(wp.x*.26));
 vec3 soil=pow(texture(soilMap,p).rgb,vec3(2.2));float grit=dot(soil,vec3(.30,.59,.11));
 float rag=sin(wp.x*5.7+wp.z*2.9)*.068+sin(wp.z*10.4-wp.x*4.6)*.036+sin(wp.x*1.9+cos(wp.z*2.3)*2.1)*.085;float spread=smoothstep(.02,.82,clamp(mud134.x+((grit-.24)*.38+rag)*smoothstep(.01,.14,mud134.x)*(1.-smoothstep(.60,.95,mud134.x)),0.,1.))*.97;
 soil*=mix(vec3(1.05,1.02,.96),vec3(.73,.68,.59),mud134.y*.66);rgb=mix(rgb,soil,spread);
}
vec3 c=rgb*max(vc,vec3(0.))*tint;vec3 N=normalize(wnorm);if(!gl_FrontFacing)N=-N;
if(basic==0)c*=hemiTint*(.37+hemiStrength*.32*max(N.y,0.))+sunTint*sunStrength*.54*max(dot(N,normalize(sunDirection)),0.);
if(hasEmit==1)c+=pow(texture(emitMap,vuv).rgb,vec3(2.2))*emitColor*emitPower;
float fog=1.-exp(-pow(length(wp-cam)*fogD,2.));c=mix(c,fogColor,fog);c=tone135(c);frag=vec4(c,1.);}
'''

program=gl('CreateProgram',UI)()
for src,kind in [(vs,0x8B31),(fs,0x8B30)]:gl('AttachShader',None,UI,UI)(program,compile_shader(src,kind))
gl('LinkProgram',None,UI)(program);ok=I();gl('GetProgramiv',None,UI,UI,P)(program,0x8B82,C.byref(ok));assert ok.value;gl('UseProgram',None,UI)(program)
lu=gl('GetUniformLocation',I,UI,B);loc=lambda s:lu(program,s.encode())
u1i=gl('Uniform1i',None,I,I);u1f=gl('Uniform1f',None,I,F);u3f=gl('Uniform3f',None,I,F,F,F);u4f=gl('Uniform4f',None,I,F,F,F,F)
assert loc('uForestWind60')>=0
u1i(loc('diffuseMap'),0);u1i(loc('normalMap'),1);u1i(loc('emitMap'),2);u1i(loc('soilMap'),3)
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
  bufs.append((b.value,batch,get(batch['map']),get(batch['normal']),get(batch.get('emit')),get(batch.get('soil'))))
 env=s['stat']['env'];rgb=lambda col:np.array([int(col[i:i+2],16)/255 for i in [1,3,5]])
 u3f(loc('sunDirection'),*env['sunDir']);u3f(loc('fogColor'),*rgb(env['fog'])**2.2);u1f(loc('fogD'),env['fogD']);u1f(loc('sunStrength'),env['sunI']);u1f(loc('exposure'),env['exp'])
 u3f(loc('sunTint'),*(rgb(env['sunCol'])**2.2));u3f(loc('hemiTint'),*(rgb(env['hemiS'])**2.2*.78+.22));u1f(loc('hemiStrength'),env['hemiI']);u1f(loc('grade'),env['grade']);u1f(loc('saturation'),env['sat']);u1f(loc('contrast'),env['contrast'])
 skyVS='''#version 300 es
 precision highp float;out vec3 vDir;uniform vec3 forward,RIGHT,UP;uniform vec2 aspectScale;
 void main(){vec2 p=gl_VertexID==0?vec2(-1.,-1.):gl_VertexID==1?vec2(3.,-1.):vec2(-1.,3.);vDir=forward+RIGHT*p.x*aspectScale.x+UP*p.y*aspectScale.y;gl_Position=vec4(p,1.,1.);}
 '''
 skySource=s['skyShader'].replace('varying vec3 vDir;','in vec3 vDir;out vec4 frag;').replace('gl_FragColor=vec4(max(c,vec3(0.)),1.0);','frag=vec4(tone135(max(c,vec3(0.))),1.0);')
 skyTone='''uniform float exposure,grade,saturation,contrast;
 vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
 vec3 film135(vec3 x){float y=max(dot(x,vec3(.2126,.7152,.0722)),.00001);float f=clamp(y*(2.05*y+.065)/(y*(2.05*y+.62)+.19),0.,1.);vec3 rgb=x*(f/y);float hi=max(rgb.r,max(rgb.g,rgb.b));float k=hi>1.?min(1.,(1.-f)/max(.00001,hi-f)):1.;return clamp(mix(vec3(f),rgb,k),0.,1.);}
vec3 display135(vec3 c){return mix(12.92*c,1.055*pow(max(c,vec3(.000001)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
vec3 tone135(vec3 x){x=max(x*exposure,vec3(0.));vec3 c=display135(mix(film135(x),aces(x),grade));float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,saturation);return clamp(mix(c,c*c*(3.-2.*c),contrast),0.,1.);}
'''
 skyFS='#version 300 es\nprecision highp float;\n'+skyTone+skySource
 skyPr=gl('CreateProgram',UI)()
 for src,kind in [(skyVS,0x8B31),(skyFS,0x8B30)]:gl('AttachShader',None,UI,UI)(skyPr,compile_shader(src,kind))
 gl('LinkProgram',None,UI)(skyPr);ok=I();gl('GetProgramiv',None,UI,UI,P)(skyPr,0x8B82,C.byref(ok));assert ok.value,'actual game sky shader links'
 skyLoc=lambda k:lu(skyPr,k.encode())
 gl('UseProgram',None,UI)(skyPr)
 for un,field in [('cTop','top'),('cMid','mid'),('cHor','hor'),('sunCol','sunCol')]:u3f(skyLoc(un),*rgb(env[field]))
 u3f(skyLoc('sunDir'),*norm(np.array(env['sunDir'])))
 for un,field in [('sunK','sunK'),('stars','stars'),('sunset135','sunset135'),('exposure','exp'),('grade','grade'),('saturation','sat'),('contrast','contrast')]:u1f(skyLoc(un),env.get(field,0))
 gl('UseProgram',None,UI)(program)

 for j,c in enumerate(s['cams']):
  cam=np.array(c['from']);tar=np.array(c['target']);sp=c.get('specimen');mat=np.ascontiguousarray((projection(42 if sp is not None else 63)@view(cam,tar)).T,np.float32)
  gl('ClearColor',None,F,F,F,F)(1.,0.,1.,1.)
  gl('Clear',None,UI)(0x4100);u3f(loc('cam'),*cam);u4f(loc('uForestWind60'),*c.get('phase',[0,0,0,0]));gl('UniformMatrix4fv',None,I,I,I,P)(loc('vp'),1,0,mat.ctypes.data)
  for b,m,t,n,e,soil in bufs:
   if m.get('specimen')!=sp or c.get('woodOnly') and not m.get('woodOnly'):continue
   gl('BindBuffer',None,UI,UI)(0x8892,b);u3f(loc('tint'),*m['color']);u1i(loc('basic'),int(bool(m.get('basic'))));u1i(loc('hasMap'),bool(t));u1i(loc('hasNormal'),bool(n));u1f(loc('alpha'),m['alpha'])
   u1i(loc('hasMud'),bool(soil));u1i(loc('hasEmit'),bool(e));u3f(loc('emitColor'),*m.get('emitColor',[0,0,0]));u1f(loc('emitPower'),m.get('emitPower',0));gl('Enable' if m.get('front') else 'Disable',None,UI)(0x0B44)
   for k,x in enumerate((t,n,e,soil)):gl('ActiveTexture',None,UI)(0x84C0+k);gl('BindTexture',None,UI,UI)(0x0DE1,x)
   for k,(cnt,offset) in enumerate(((3,0),(3,12),(2,24),(3,32),(4,44))):
    gl('EnableVertexAttribArray',None,UI)(k);gl('VertexAttribPointer',None,UI,I,UI,I,I,P)(k,cnt,0x1406,0,60,P(offset))
   gl('DrawArrays',None,UI,I,I)(4,0,m['count'])
  pixels=np.empty((H,W,4),np.uint8);gl('ReadPixels',None,I,I,I,I,UI,UI,P)(0,0,W,H,0x1908,0x1401,pixels.ctypes.data)
  pixels=pixels[::-1,:,:3].copy();mask=(pixels[:,:,0]==255)&(pixels[:,:,1]==0)&(pixels[:,:,2]==255)
  # Use actual GLSL from the current game for the background.
  f=norm(tar-cam);rr=norm(np.cross(f,[0,1,0]));uu=np.cross(rr,f)
  gl('UseProgram',None,UI)(skyPr);gl('Disable',None,UI)(0x0B71);gl('Disable',None,UI)(0x0B44)
  u3f(skyLoc('forward'),*f);u3f(skyLoc('RIGHT'),*rr);u3f(skyLoc('UP'),*uu)
  scale=np.tan(np.deg2rad(63/2));gl('Uniform2f',None,I,F,F)(skyLoc('aspectScale'),scale*W/H,scale)
  gl('DrawArrays',None,UI,I,I)(4,0,3)
  skyPixels=np.empty((H,W,4),np.uint8);gl('ReadPixels',None,I,I,I,I,UI,UI,P)(0,0,W,H,0x1908,0x1401,skyPixels.ctypes.data)
  pixels[mask]=skyPixels[::-1,:,:3][mask];Image.fromarray(pixels).save(folder+f'/view{j}.png');err=gl('GetError',UI)();assert err==0,err
  gl('Enable',None,UI)(0x0B71);gl('UseProgram',None,UI)(program)
 gl('DeleteProgram',None,UI)(skyPr)
 print(folder,len(s['cams']),'views with actual production sky and approximate scene lighting; no GL errors',flush=True)
