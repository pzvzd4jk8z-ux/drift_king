"""Lossless transport for both authored Z33 GLBs; share repeated images."""
from pathlib import Path
import struct,json,hashlib,gzip,sys
root=Path(__file__).resolve().parents[1]
src=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent.parent/'neo-preview/.sites-checkout/dist'
dest=root/'dist/neo177';dest.mkdir(exist_ok=True)
cfg={}
original={}
for variant in ('red','blue'):
 path=src/f'neo-{variant}.glb';b=path.read_bytes();raw=bytearray(b);n=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+n]);base=28+n;images=[]
 for image in j['images']:
  v=j['bufferViews'][image['bufferView']];off=base+v.get('byteOffset',0);size=v['byteLength'];chunk=b[off:off+size];h=hashlib.sha256(chunk).hexdigest()[:20];ext='png' if image['mimeType']=='image/png' else 'jpg';name=h+'.'+ext
  (dest/name).write_bytes(chunk);images.append({'file':name,'offset':off,'size':size});raw[off:off+size]=bytes(size)
 f=variant+'.bin';(dest/f).write_bytes(gzip.compress(raw,compresslevel=9,mtime=0));cfg[variant]={'file':f,'size':len(b),'images':images,'sha256':hashlib.sha256(b).hexdigest()}
 test=bytearray(gzip.decompress((dest/f).read_bytes()))
 for im in images:test[im['offset']:im['offset']+im['size']]=(dest/im['file']).read_bytes()
 assert test==b
 original[variant]=len(b)
(dest/'manifest.json').write_text(json.dumps(cfg,separators=(',',':')))
print('Neo GLBs reconstructed bit-exact:',original,'transport bytes',sum(x.stat().st_size for x in dest.iterdir()))
