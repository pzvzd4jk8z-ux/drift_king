from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text();exec(src[:src.index("wind={'decl'")])
folder=Path(sys.argv[1]);files=list(folder.glob('*.vert'));assert len(files)==8,len(files)
for f in files:
 pr=gl('CreateProgram',UI)()
 for shader,kind in [(f,0x8B31),(f.with_suffix('.frag'),0x8B30)]:gl('AttachShader',None,UI,UI)(pr,compile_shader(shader.read_text(),kind))
 gl('LinkProgram',None,UI)(pr);ok=I();gl('GetProgramiv',None,UI,UI,P)(pr,0x8B82,C.byref(ok))
 if not ok.value:
  buf=C.create_string_buffer(8192);gl('GetProgramInfoLog',None,UI,I,P,P)(pr,8192,None,buf);raise Exception(f.stem+str(buf.value))
 assert gl('GetAttribLocation',I,UI,B)(pr,b'aRest72')>=0
 print(f.stem,'full depth shader linked')
