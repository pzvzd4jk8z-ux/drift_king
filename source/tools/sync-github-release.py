"""Copy an already-built, manifest-verified web release to both GitHub roots."""
from pathlib import Path
import json,shutil
source=Path(__file__).resolve().parents[1]
repo=source.parent
out=source/'out'
manifest=json.loads((source/'tools/release-v142-manifest.json').read_text())
assert len(manifest)>100 and (repo/'server.js').is_file(), 'Run from the GitHub checkout'
for name,meta in manifest.items():
    path=Path(name)
    assert not path.is_absolute() and '..' not in path.parts
    src=out/path
    assert src.is_file() and src.stat().st_size==meta['bytes'],name
for base in (repo,repo/'drift-king-vk'):
    for name in manifest:
        dest=base/name;dest.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(out/name,dest)
print(len(manifest),'files copied to each web root; no commits or push performed')
