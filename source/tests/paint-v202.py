from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
src=(root/'tools/city-native-preview-v65.py').read_text();exec(src[:src.index("wind={'decl'")])
files=list(Path(sys.argv[1]).glob('*.glsl'))
assert len(files)>=9,len(files)
for f in files:
 compile_shader(f.read_text(),0x8B30);print(f.stem,'compiled')
