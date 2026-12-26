"""Generate the lightweight showroom by sharing the exact current loader,
foil mesh and aperture code with the racing game. No second car model."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
s=(root/'dist/index.html').read_text()
m=(root/'tools/midnight146-module.js').read_text()
p=(root/'tools/porsche148-upgrade.js').read_text()
def extract(t,a,b):return t[t.index(a):t.index(b,t.index(a)+len(a))]
cfg=json.loads((root/'tools/midnight155-textures.json').read_text())
parts=['// Generated from production model code. Do not edit by hand.\n(()=>{\n"use strict";\n',
 'const SPLIT155='+json.dumps(cfg,separators=(',',':'))+';\n',
 extract(s,'const CARS={','// ---------- модель автомобиля'),
 extract(s,'const glazing={','const glassV6='),
 extract(s,'function windowLoops(cfg){','function atlasUniforms('),
 extract(s,'function gesture116(actions){','let camSm='),
 extract(s,'function vkCodecFallback140(){','function vkB64140('),
 extract(m,'const MN146_PROFILES=','const mnWrap146='),
 (root/'tools/midnight158-wheels.js').read_text(),
 extract(m,'function mnArray153(','// Race-only draw batching and a measured screen-space distant level.'),
 p[:p.index('// Authentic 930 body geometry')],
 (root/'tools/midnight155-view.js').read_text(),
 '\nbootMidnight155().catch(e=>{console.error(e);document.getElementById("stage155").textContent="Ошибка загрузки 3D-просмотра";});\n})();\n']
(root/'dist/midnight-view155.js').write_text('\n'.join(parts))
print('Shared viewer JS', (root/'dist/midnight-view155.js').stat().st_size, 'bytes')
