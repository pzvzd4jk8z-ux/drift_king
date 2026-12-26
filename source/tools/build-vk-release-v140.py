"""Pack the playable VK web root; omit only old review screenshots/pages."""
import pathlib, re, sys, zipfile
base=pathlib.Path(__file__).resolve().parents[1]/'dist'
out=pathlib.Path(sys.argv[1]).resolve()
keep=lambda p: p.name in ('models','vendor','fleet','loading77','theme72','parking66') or p.name.startswith(('realism','traffic'))
folders=[p for p in base.iterdir() if p.is_dir() and keep(p)]
source=(base/'index.html').read_text()
# Every named local runtime directory must be included. Dynamic paths within
# those directories are included in full, including credits and licenses.
for p in base.iterdir():
    if p.is_dir() and re.search(r'(?<![A-Za-z0-9_])'+re.escape(p.name)+r'/',source):
        assert p in folders,p
files=[base/'index.html']+[p for d in folders for p in d.rglob('*') if p.is_file()]
assert len(list((base/'models').glob('*.glb')))==8
assert (base/'vendor/pako140.js') in files
with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=5) as z:
    for p in sorted(files): z.write(p,p.relative_to(base).as_posix())
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None
    assert z.read('index.html')==(base/'index.html').read_bytes()
    assert len([n for n in z.namelist() if n.startswith('models/') and n.endswith('.glb')])==8
print(f'{len(files)} files, {out.stat().st_size/1024/1024:.1f} MiB, archive verified; entry point index.html')
