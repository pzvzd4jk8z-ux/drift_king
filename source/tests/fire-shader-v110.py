from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text();exec(src[:src.index("wind={'decl'")])
folder=Path(sys.argv[1])
for name in ['flame','smoke','flash']:
 pr=gl('CreateProgram',UI)()
 for stage,kind in [('vertex',0x8B31),('fragment',0x8B30)]:
  gl('AttachShader',None,UI,UI)(pr,compile_shader((folder/(name+'-'+stage+'.glsl')).read_text(),kind))
 gl('LinkProgram',None,UI)(pr);ok=I();gl('GetProgramiv',None,UI,UI,P)(pr,0x8B82,C.byref(ok))
 if not ok.value:
  buf=C.create_string_buffer(8192);gl('GetProgramInfoLog',None,UI,I,P,P)(pr,8192,None,buf);raise Exception(buf.value)
 print(name,'actual instanced shaders compiled and linked')
