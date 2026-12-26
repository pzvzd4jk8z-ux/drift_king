"""Reproduce the WebGL2 immutable storage issue using the actual shipped images via GLES3."""
from pathlib import Path
src=(Path(__file__).resolve().parents[1]/'tools/city-native-preview-v65.py').read_text()
exec(src[:src.index('def compile_shader')])
root=Path(__file__).resolve().parents[1]/'dist'
storage=gl('TexStorage2D',None,UI,I,UI,I,I)
sub=gl('TexSubImage2D',None,UI,I,I,I,I,I,UI,UI,P)
err=gl('GetError',UI)
def upload(path,shape,expect):
    img=Image.open(path).convert('RGBA');w,h=img.size
    data=np.ascontiguousarray(img)
    x=UI();gl('GenTextures',None,I,P)(1,C.byref(x));gl('BindTexture',None,UI,UI)(0x0DE1,x.value)
    sw,sh=shape;storage(0x0DE1,1+int(np.log2(max(sw,sh))),0x8058,sw,sh)
    assert err()==0
    blank=np.full((sh,sw,4),128,np.uint8);sub(0x0DE1,0,0,0,sw,sh,0x1908,0x1401,blank.ctypes.data);assert err()==0
    sub(0x0DE1,0,0,0,w,h,0x1908,0x1401,data.ctypes.data)
    assert err()==expect,(path,shape)
    if expect==0:
        gl('GenerateMipmap',None,UI)(0x0DE1);assert err()==0
    gl('DeleteTextures',None,I,P)(1,C.byref(x))
facade=root/'realism65/facade-0.jpg'
upload(facade,(2,2),0x0501);print('Old 2x2 immutable texture: GL_INVALID_VALUE reproduced')
for p in (root/'realism65').iterdir():
    if p.suffix not in ('.jpg','.png'):continue
    dims=(512,1024 if p.name.startswith('facade-') else 256 if p.name=='container.jpg' else 512)
    assert Image.open(p).size==dims
    upload(p,dims,0)
print('All actual urban images: correct immutable allocation, upload and mipmaps passed')
