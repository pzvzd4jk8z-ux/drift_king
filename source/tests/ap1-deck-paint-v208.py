"""Compile the production AP1 body fragment under native GLES 3."""
from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text()
exec(src[:src.index("wind={'decl'")])
f=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/ap1trim208/actual.frag')
compile_shader(f.read_text(),0x8B30)
print('AP1 mapped body paint fragment compiled')
