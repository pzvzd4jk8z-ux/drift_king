"""Pack exact V142 production output (not the large editable development tree)."""
import pathlib,sys,zipfile,json
r=pathlib.Path(__file__).resolve().parents[1]
src=r/'out';dst=pathlib.Path(sys.argv[1]).resolve()
m=json.loads((r/'tools/release-v142-manifest.json').read_text())
assert not dst.is_relative_to(src)
with zipfile.ZipFile(dst,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=5) as z:
    for name,v in sorted(m.items()):
        p=src/name;assert p.is_file() and p.stat().st_size==v['bytes'],name
        z.write(p,name)
with zipfile.ZipFile(dst) as z:
    assert z.testzip() is None
    assert len(z.infolist())==len(m)
    print(f'{len(m)} files; ZIP {dst.stat().st_size/1e6:.2f} MB; unpacked {sum(x.file_size for x in z.infolist())/1e6:.2f} MB')
