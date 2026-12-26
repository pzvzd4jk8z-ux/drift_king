"""Share actual production traffic loaders, material, partition and mesh constructor."""
from pathlib import Path
root=Path(__file__).resolve().parents[1];s=(root/'dist/index.html').read_text()
def extract(a,b):return s[s.index(a):s.index(b,s.index(a)+len(a))]
parts=['// Generated from the racing game. The viewer has no gameplay or storage.\n(()=>{\n"use strict";\n',extract('function trafficTypes43()','function makeTrafficView('),extract('function mnArray153(','// Production binary transport strips base64'),extract('function vkCodecFallback140(){','function vkB64140('),extract('function gesture116(actions){','let camSm='),(root/'tools/traffic164-view.js').read_text(),'\nbootTraffic164().catch(e=>{console.error(e);document.getElementById("stage164").textContent="Не удалось открыть просмотрщик"});\n})();\n']
(root/'dist/traffic-view164.js').write_text('\n'.join(parts));print('Shared traffic viewer', (root/'dist/traffic-view164.js').stat().st_size,'bytes')
