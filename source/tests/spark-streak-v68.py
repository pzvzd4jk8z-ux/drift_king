"""Compile and render the actual V68 spark program via native GLES3 (not mobile WebGL)."""
from pathlib import Path
import re,random
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text()
exec(src[:src.index("wind={'decl'")])
html=Path(os.getenv('INDEX71',str(root/'dist/index.html'))).read_text()
chunk=html[html.index('const sparkPts=new THREE.Mesh'):html.index('sparkPts.frustumCulled')]
vs,fs=re.findall(r'(?:vertexShader|fragmentShader):`([\s\S]*?)`',chunk)
vs='#version 300 es\nprecision highp float;in vec3 position;uniform mat4 modelViewMatrix,projectionMatrix;\n'+vs.replace('attribute ','in ').replace('varying ','out ')
fs='#version 300 es\nprecision highp float;out vec4 frag;\n'+fs.replace('varying ','in ').replace('gl_FragColor','frag')
prog=gl('CreateProgram',UI)()
for h,typ in [(vs,0x8B31),(fs,0x8B30)]:gl('AttachShader',None,UI,UI)(prog,compile_shader(h,typ))
gl('LinkProgram',None,UI)(prog);ok=I();gl('GetProgramiv',None,UI,UI,P)(prog,0x8B82,C.byref(ok));assert ok.value
gl('UseProgram',None,UI)(prog)
u=gl('GetUniformLocation',I,UI,B);a=gl('GetAttribLocation',I,UI,B)
def attr(n,ar,div):
 ar=np.asarray(ar,np.float32);b=UI();gl('GenBuffers',None,I,P)(1,C.byref(b));gl('BindBuffer',None,UI,UI)(0x8892,b.value);gl('BufferData',None,UI,C.c_ssize_t,P,UI)(0x8892,ar.nbytes,ar.ctypes.data,0x88E4)
 loc=a(prog,n.encode());assert loc>=0;gl('EnableVertexAttribArray',None,UI)(loc);gl('VertexAttribPointer',None,UI,I,UI,I,I,P)(loc,ar.shape[-1],0x1406,0,0,None);gl('VertexAttribDivisor',None,UI,UI)(loc,div)
r=random.Random(63);N=55
attr('position',[[-1,0,0],[1,0,0],[-1,1,0],[-1,1,0],[1,0,0],[1,1,0]],0)
origins=[];vels=[];colors=[];alphas=[]
for i in range(N):
 t=r.random()*.33;x=-.2-r.uniform(2,13)*t;y=-.52+r.uniform(.5,4.2)*t-4.9*t*t
 origins.append([x,y,-float(os.getenv('DEPTH71','5'))+r.uniform(-.3,.3)]);vels.append([-r.uniform(5,16),r.uniform(-1,4),r.uniform(-2,2)]);colors.append([2.4,r.uniform(.55,1.27),.18]);alphas.append([r.uniform(.35,1)])
local=os.getenv('LOCAL70')=='1';new='in vec3 aStyle' in vs
styles=[]
for i in range(N):
 if new:styles.append([r.uniform(.91,1.39),r.uniform(.62,1.05),1] if local else [r.uniform(.8,1.3),r.uniform(.65,1.35),0])
 else:styles.append([r.uniform(.56,.91),r.uniform(.26,.55)] if local else [r.uniform(.8,1.3),r.uniform(.65,1.35)])
attr('aStyle',styles,1);attr('aOrigin',origins,1);attr('aVel',vels,1);attr('aCol',colors,1);attr('aAlpha',alphas,1)
m=np.eye(4,dtype=np.float32);f=1/np.tan(np.deg2rad(63)/2)
proj=np.array([[f/(W/H),0,0,0],[0,f,0,0],[0,0,-1.00005,-.2],[0,0,-1,0]],np.float32).T.copy()
for n,ar in [('modelViewMatrix',m),('projectionMatrix',proj)]:gl('UniformMatrix4fv',None,I,I,I,P)(u(prog,n.encode()),1,0,ar.ctypes.data)
gl('Viewport',None,I,I,I,I)(0,0,W,H);gl('ClearColor',None,F,F,F,F)(.014,.018,.024,1.);gl('Clear',None,UI)(0x4000);gl('Enable',None,UI)(0x0BE2);gl('BlendFunc',None,UI,UI)(0x0302,1);gl('DrawArraysInstanced',None,UI,I,I,I)(4,0,6,N)
pix=np.empty((H,W,4),np.uint8);gl('ReadPixels',None,I,I,I,I,UI,UI,P)(0,0,W,H,0x1908,0x1401,pix.ctypes.data);assert gl('GetError',UI)()==0
mask=pix[:,:,0]>50;assert mask.sum()>100 and mask.sum()<6000,mask.sum()
from scipy.ndimage import label,find_objects
components=find_objects(label(mask)[0]);elongated=0
for y,x in components:
 w,h=x.stop-x.start,y.stop-y.start
 if max(w,h)>=5 and max(w,h)>=2*min(w,h):elongated+=1
assert elongated>=(2 if local else 5),elongated
if len(sys.argv)>1:Image.fromarray(pix[::-1,:,:3]).save(sys.argv[1])
print('Actual spark shader: GPU linked, rendered',N,'metal streaks; separated elongated components',elongated,'lit pixels',int(mask.sum()),'signal energy',round(float((pix[:,:,:3].astype(float)-np.array([4,5,6])).clip(0).sum())))
