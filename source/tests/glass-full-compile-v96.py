"""Compile the expanded Three.js physical fragment shader, not just its facet
excerpt. No full Three.js runtime or phone performance assertion."""
import sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text();exec(src[:src.index("wind={'decl'")])
folder=Path(sys.argv[1])
for fn in sorted(folder.glob('*.glsl')):
 compile_shader(fn.read_text(),0x8B30)
 print(fn.stem,'full PBR clearcoat/environment fragment compiled')
