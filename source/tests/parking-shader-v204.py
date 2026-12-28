from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text();exec(src[:src.index("wind={'decl'")])
folder=Path(sys.argv[1])
files=list(folder.glob('*.vert'));assert len(files)==9
for f in files:
 pr=gl('CreateProgram',UI)()
 for shader,kind in [(f,0x8B31),(f.with_suffix('.frag'),0x8B30)]:
  gl('AttachShader',None,UI,UI)(pr,compile_shader(shader.read_text(),kind))
 gl('LinkProgram',None,UI)(pr);ok=I();gl('GetProgramiv',None,UI,UI,P)(pr,0x8B82,C.byref(ok))
 if not ok.value:
  buf=C.create_string_buffer(8192);gl('GetProgramInfoLog',None,UI,I,P,P)(pr,8192,None,buf);raise Exception(f.stem+str(buf.value))
 # Highest consumed attribute location, accounting for mat4 instanceMatrix
 at=gl('GetAttribLocation',I,UI,B);loc=at(pr,b'parkAlarm204');assert loc>=0
 assert at(pr,b'scar44')==-1
 ma=at(pr,b'instanceMatrix');assert 0<=ma<=12
 slots=I();gl('GetIntegerv',None,UI,P)(0x8869,C.byref(slots))
 assert loc<min(slots.value,16)
 print(f.stem,'full shader linked, active alarm attribute',loc,'GPU slots',slots.value)
