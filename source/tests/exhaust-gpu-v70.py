"""Render actual V70 exhaust jet geometry and custom shader at stock and tuned event strengths.
Native GLES3, not full mobile WebGL or car lighting."""
from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text();exec(src[:src.index("wind={'decl'")])
d=json.load(open(sys.argv[1]));vs='#version 300 es\nprecision highp float;in vec3 position,normal;uniform mat4 modelViewMatrix,projectionMatrix;uniform mat3 normalMatrix;\n'+d['vs'].replace('varying ','out ')
fs='#version 300 es\nprecision highp float;out vec4 frag;\n'+d['fs'].replace('varying ','in ').replace('gl_FragColor','frag')
pr=gl('CreateProgram',UI)()
for sh,k in [(vs,0x8B31),(fs,0x8B30)]:gl('AttachShader',None,UI,UI)(pr,compile_shader(sh,k))
gl('LinkProgram',None,UI)(pr);ok=I();gl('GetProgramiv',None,UI,UI,P)(pr,0x8B82,C.byref(ok));assert ok.value;gl('UseProgram',None,UI)(pr)
ul=gl('GetUniformLocation',I,UI,B);al=gl('GetAttribLocation',I,UI,B);u=lambda n:ul(pr,n.encode())
def buf(ar,target):
 b=UI();gl('GenBuffers',None,I,P)(1,C.byref(b));gl('BindBuffer',None,UI,UI)(target,b.value);gl('BufferData',None,UI,C.c_ssize_t,P,UI)(target,ar.nbytes,ar.ctypes.data,0x88E4);return b
for name,k in [('position','p'),('normal','n')]:
 ar=np.array(d['geometry'][k],np.float32);b=buf(ar,0x8892);l=al(pr,name.encode());gl('EnableVertexAttribArray',None,UI)(l);gl('VertexAttribPointer',None,UI,I,UI,I,I,P)(l,3,0x1406,0,0,None)
ix=np.array(d['geometry']['idx'],np.uint32);b=buf(ix,0x8893)
gl('Viewport',None,I,I,I,I)(0,0,W,H);gl('Enable',None,UI)(0x0BE2);gl('BlendFunc',None,UI,UI)(0x0302,1)
norm=lambda x:x/np.linalg.norm(x)
cam=np.array([1.45,.38,-.50]);target=np.array([0,0,-.25]);f=norm(target-cam);r=norm(np.cross(f,[0,1,0]));up=np.cross(r,f)
view=np.eye(4);view[:3,:3]=np.array([r,up,-f]);view[:3,3]=-view[:3,:3]@cam
focal=1/np.tan(np.deg2rad(40)/2);proj=np.array([[focal/(W/H),0,0,0],[0,focal,0,0],[0,0,-1.0001,-.20],[0,0,-1,0]],np.float32).T.copy()
gl('UniformMatrix4fv',None,I,I,I,P)(u('projectionMatrix'),1,0,proj.ctypes.data)
frames=[]
for key in ['stock','events','tuned']:
 e=d[key][0];assert e['length']>0
 for age in [.12,.75]:
  scale=np.diag([.8,.8,e['length']*(1-.66*max(0,(age-.17)/.83)),1]);mv=view@scale;m=np.ascontiguousarray(mv.T,np.float32);normal=np.ascontiguousarray(np.linalg.inv(mv[:3,:3]),np.float32)
  gl('UniformMatrix4fv',None,I,I,I,P)(u('modelViewMatrix'),1,0,m.ctypes.data);gl('UniformMatrix3fv',None,I,I,I,P)(u('normalMatrix'),1,0,normal.ctypes.data)
  for n,v in [('uAge70',age),('uPower70',min(1.35,.45+e['energy'])),('uSeed70',e['seed']),('uBlue70',e['blue'])]:gl('Uniform1f',None,I,F)(u(n),v)
  gl('ClearColor',None,F,F,F,F)(.014,.018,.024,1.);gl('Clear',None,UI)(0x4000);gl('DrawElements',None,UI,I,UI,P)(4,len(ix),0x1405,None)
  pix=np.empty((H,W,4),np.uint8);gl('ReadPixels',None,I,I,I,I,UI,UI,P)(0,0,W,H,0x1908,0x1401,pix.ctypes.data);assert gl('GetError',UI)()==0
  b=pix[:,:,:3].max(2)>55;assert b.sum()>30
  frames.append((key,age,Image.fromarray(pix[::-1,:,:3]),b.sum()))
  print(key,e['engine'],'length',round(e['length'],3),'m, age',age,'visible pixels',b.sum())
for i in [0,2,4]:assert frames[i][3]>frames[i+1][3], 'flame fades and recedes'
sheet=Image.new('RGB',(800,720),'#14171f');from PIL import ImageDraw
dr=ImageDraw.Draw(sheet)
for i,(key,age,img,n) in enumerate(frames):
 x=i%2*400;y=i//2*240;sheet.paste(img.resize((400,211)),(x,y));dr.text((x+10,y+216),f'{key}, age {age}',fill='white')
sheet.save(sys.argv[2] if len(sys.argv)>2 else '/tmp/exhaust70.png')
print('Actual exhaust shader linked; stock and rotary/tuned jets are finite and visibly fade.')
