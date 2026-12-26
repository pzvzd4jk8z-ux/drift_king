"""Compile/link actual expanded Three r147 GPU shader variants (Mesa EGL)."""
from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text();exec(src[:src.index("wind={'decl'")])
folder=Path(sys.argv[1])
for vert in sorted(folder.glob('*-vertex.glsl')):
    frag=vert.with_name(vert.name.replace('-vertex.glsl','-fragment.glsl'))
    pr=gl('CreateProgram',UI)()
    for fp,kind in [(vert,0x8B31),(frag,0x8B30)]:
        gl('AttachShader',None,UI,UI)(pr,compile_shader(fp.read_text(),kind))
    gl('LinkProgram',None,UI)(pr);ok=I();gl('GetProgramiv',None,UI,I,P)(pr,0x8B82,C.byref(ok))
    if not ok.value:
        buf=C.create_string_buffer(8192);gl('GetProgramInfoLog',None,UI,I,P,P)(pr,8192,None,buf);raise Exception(buf.value)
    print(vert.name.replace('-vertex.glsl',''),'actual GLSL linked')
