"""Extract the exact source-image bytes used by the inspection loader.
Transport-only splitting (release build) avoids shipping duplicate images.
The editable GLBs and all baked NPC files are unchanged."""
from pathlib import Path
import json,struct
root=Path(__file__).resolve().parents[1]
dist=root/'dist';out=dist/'midnight155-textures';out.mkdir(exist_ok=True)
manifest={}
for id,indices in {'rx7':[0],'supra':[0],'r34':[0],'p930':[0,2,4,5]}.items():
 p=dist/'models'/('p930-shell148.glb' if id=='p930' else id+'.glb')
 data=p.read_bytes()
 n=struct.unpack_from('<I',data,12)[0];j=json.loads(data[20:20+n]);bin_offset=28+n
 records={}
 for i in indices:
  img=j['images'][i];v=j['bufferViews'][img['bufferView']]
  off=bin_offset+v.get('byteOffset',0);size=v['byteLength']
  name=id+'-'+str(i)+('.jpg' if img['mimeType']=='image/jpeg' else '.png')
  (out/name).write_bytes(data[off:off+size])
  records[str(i)]={'file':'midnight155-textures/'+name,'offset':off,'size':size}
 manifest[id]={'source':'models/'+p.name,'size':len(data),'images':records}
(root/'tools'/'midnight155-textures.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('Source image bytes:',sum(x['size'] for v in manifest.values() for x in v['images'].values()))
