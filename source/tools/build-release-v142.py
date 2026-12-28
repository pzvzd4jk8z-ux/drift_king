"""Generate compact production/VK build, preserving original editable dist and all QA assets."""
from pathlib import Path
import base64, gzip, hashlib, io, json, os, re, shutil, subprocess, sys, runpy
from PIL import Image
repo=Path(__file__).resolve().parents[1]
src=repo/'dist'
subprocess.run([sys.executable,str(repo/'tools/build-midnight155-view.py')],check=True)
subprocess.run([sys.executable,str(repo/'tools/build-traffic164-view.py')],check=True)
out=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else repo/'out'
assert out==repo/'out', 'Production build must use the dedicated out directory'
out.mkdir(parents=True,exist_ok=True)
html=(src/'index.html').read_text()
files=set()
def add(p): 
    p=Path(p); assert (src/p).is_file(),p
    files.add(p.as_posix())
def whole(d):
    for p in (src/d).rglob('*'):
        if p.is_file(): add(p.relative_to(src))
for d in ['models','vendor','fleet','loading77','theme72','parking66','realism65','realism134','realism137','realism83','realism92','realism95','realism96','traffic69','midnight153']: whole(d)
whole('midnight155-textures');whole('neo177')
add('midnight-view155.html');add('midnight-view155.js')
add('traffic-view164.html');add('traffic-view164.js');whole('traffic164')
for f in ['engine187-bank.js','engine187-audio.html','engine187-audition.js','engine187-credits.html','engine191-afterfire.js','engine192-pops.js','engine197-rotor.js','audio198-bank.js','audio198-runtime.js','audio198-stages.js','audio198-credits.html','tires200.js','tire200-sfx.js','tire200-credits.html']:add(f)
split_cfg=json.loads((repo/'tools'/'midnight155-textures.json').read_text());split_by_source={v['source']:v for v in split_cfg.values()}
pack_npc156=runpy.run_path(str(repo/'tools/pack-midnight156-binary.py'))['pack_binary156']
pack_traffic156=runpy.run_path(str(repo/'tools/pack-traffic156.py'))['pack_traffic156']
assert json.loads(re.search(r'^const SPLIT155=(.*);$',html,re.M).group(1))==split_cfg,'Regenerate split GLB metadata after source model changes'
for f in ['realism81/forest-floor.jpg','realism81/grass-shoulder.jpg','realism81/foliage-mips.js','realism62/boulder-scan-color.jpg','realism88/moss-concrete.webp','realism88/rusted-armco.webp','realism91/pothole-aggregate.webp','realism91/forest-earth.webp','traffic45/credits.html','traffic45/credits.json']: add(f)
# The real source's fleet and loader branch are authoritative, not the
# older duplicate near/far geometry and screenshots next to them.
types=html[html.index('function trafficTypes43()'):html.index('function chooseTraffic43')]
names=re.findall(r"t\('([^']+)'",types)
assert len(names)==13
for name in names:
    add(f'traffic45/{name}.jpg')
    for lod in ['near','far']:
        d='traffic76' if name=='vfr' else 'traffic49' if name in ['prius','jimnyja'] else 'traffic48' if lod=='far' and name not in ['swift','scania-semi'] else 'traffic45'
        add(f'{d}/{name}-{lod}.bin')
# Explicit references in HTML may not be omitted accidentally.
for p in src.rglob('*'):
    if p.is_file() and p.relative_to(src).as_posix() in html and p.name!='index.html' and p.name!='compare.html': add(p.relative_to(src))
# The R15 foliage atlases supersede these unused originals at identical pixel dimensions.
for old in ['realism81/undergrowth.png','realism83/foliage-and-leaves.png','realism91/fern-fronds.png']:files.discard(old)
for fresh in ['realism81/undergrowth-v15.webp','realism83/foliage-and-leaves-v15.webp','realism91/fern-fronds-v15.webp']:add(fresh)
# Mirror masks: per-channel predictive deltas (modulo 256), then PackBits runs
# with literal blocks. Original bytes are verified rather than approximated.
def pack(data):
    out=bytearray();i=0
    while i<len(data):
        j=i+1
        while j<len(data) and data[j]==data[i] and j-i<128:j+=1
        if j-i>=3: out.extend((0x80|j-i-1,data[i]));i=j;continue
        k=i
        while k<len(data) and k-i<128:
            if k+2<len(data) and data[k]==data[k+1]==data[k+2]:break
            k+=1
        if k==i:k=i+1
        out.append(k-i-1);out.extend(data[i:k]);i=k
    return bytes(out)
def unpack(b):
    out=bytearray();i=0
    while i<len(b):
        tag=b[i];i+=1;n=(tag&127)+1
        if tag&128:out.extend(bytes([b[i]])*n);i+=1
        else:out.extend(b[i:i+n]);i+=n
    return out
m=re.search(r'^const MIRROR_SCAN120=(.*);$',html,re.M)
mirrors=json.loads(m.group(1))
for id,cfg in mirrors.items():
    raw=base64.b64decode(cfg.pop('data'));assert len(raw)==256*96*3
    channels=[]
    for c in range(3):
        ch=raw[c::3];opts=[ch,bytes((x-(ch[i-1] if i%256 else 0))%256 for i,x in enumerate(ch)),bytes((x-(ch[i-256] if i>=256 else 0))%256 for i,x in enumerate(ch))]
        candidates=[pack(o) for o in opts];pred=min(range(3),key=lambda j:len(candidates[j]));data=candidates[pred];plane=unpack(data)
        for k in range(len(plane)):
            if pred==1 and k%256:plane[k]=(plane[k]+plane[k-1])%256
            if pred==2 and k>=256:plane[k]=(plane[k]+plane[k-256])%256
        assert bytes(plane)==ch,(id,c)
        channels.append([pred,base64.b64encode(data).decode()])
    cfg['pack142']=channels
packed='const MIRROR_SCAN120='+json.dumps(mirrors,ensure_ascii=False,separators=(',',':'))+';'
print('Mirror masks exact:',len(m.group(0)),'→',len(packed),'bytes')
html=html[:m.start()]+packed+html[m.end():]
# User-visible texture pixels, resolution and alpha remain identical. Keep
# PNG if a WebP roundtrip is not bit-exact (including hidden RGB) or is larger.
textures=['realism81/undergrowth.png','realism83/foliage-and-leaves.png','realism91/fern-fronds.png','realism95/glass-fracture.png','realism96/glass-facets.png']
manifest={};old_bytes=0;new_bytes=0
for f in sorted(files):
    p=src/f;raw=p.read_bytes();data=raw;dest=f;kind='identical'
    if f.startswith('midnight153/') and f.endswith('.bin'):
        candidate=pack_npc156(raw)
        if len(candidate)<len(raw):data=candidate;kind='npc-binary-exact'
    elif f in split_by_source:
        cfg=split_by_source[f];assert cfg['size']==len(raw)
        masked=bytearray(raw)
        for q in cfg['images'].values():
            off,size=q['offset'],q['size'];tex=(src/q['file']).read_bytes()
            assert len(tex)==size and raw[off:off+size]==tex
            masked[off:off+size]=bytes(size)
        data=b'DKS155\0\0'+gzip.compress(masked,compresslevel=9,mtime=0)
        restored=bytearray(gzip.decompress(data[8:]))
        for q in cfg['images'].values(): restored[q['offset']:q['offset']+q['size']]=(src/q['file']).read_bytes()
        assert restored==raw
        kind='split-gzip-exact'
    elif not raw.startswith(b'\x1f\x8b') and ((f.endswith('.bin') and ('traffic' in f or f.startswith(('parking66/','midnight153/')))) or (f.startswith('models/') and f.endswith('.glb'))):
        compressed=gzip.compress(raw,compresslevel=9,mtime=0)
        if len(compressed)<len(raw):data=compressed;kind='gzip-exact';assert gzip.decompress(data)==raw
        if f.endswith('.bin') and ('traffic' in f or f.startswith('parking66/')):
            candidate=pack_traffic156(raw)
            if len(candidate)<len(data):data=candidate;kind='traffic-binary-exact'
    elif f in ['engine187-audition.js','engine191-afterfire.js','midnight-view155.js','traffic-view164.js','panels179.js','vendor/GLTFLoader.js','vendor/EffectComposer.js','vendor/UnrealBloomPass.js','vendor/pako140.js']:
        # Same token/AST-checked whitespace reduction already used for the
        # game. No changes whatsoever to source audio, models or viewer logic.
        tmp=out/'token-minify192.tmp.js'
        subprocess.run(['node','--expose-internals',str(repo/'tools/minify-token-v142.cjs'),str(p),str(tmp)],check=True)
        candidate=tmp.read_bytes();tmp.unlink()
        if len(candidate)<len(raw):data=candidate;kind='js-token-exact'
    elif f in textures:
        im=Image.open(io.BytesIO(raw));buf=io.BytesIO()
        props={k:im.info[k] for k in ['icc_profile','exif'] if k in im.info}
        im.save(buf,format='WEBP',lossless=True,method=6,exact=True,**props);c=buf.getvalue();new=Image.open(io.BytesIO(c))
        if new.size==im.size and new.convert('RGBA').tobytes()==im.convert('RGBA').tobytes() and len(c)<len(raw):
            data=c;dest=f[:-4]+'.webp';kind='pixel-exact'
            html=html.replace(f,dest)
            # fern is called with file and directory separately.
            if f.startswith('realism91/'):html=html.replace("'fern-fronds.png'","'fern-fronds.webp'")
    dst=out/dest;dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(data)
    manifest[dest]={'source':f,'kind':kind,'sourceBytes':len(raw),'bytes':len(data),'sha256':hashlib.sha256(raw).hexdigest()}
    if kind=='split-gzip-exact':manifest[dest]['images']=split_by_source[f]['images']
    old_bytes+=len(raw);new_bytes+=len(data)
# Old screenshot comparison is developer-only and not in the runtime package.
html=re.sub(r'<a style="color:#19e6ff;font:700 16px Arial;letter-spacing:0" href="compare\.html">Сравнить V13 и V14 без WebGL →</a>','',html)
temp=out/'index.unminified142.html'; temp.write_text(html)
subprocess.run(['node','--expose-internals',str(repo/'tools/minify-token-v142.cjs'),str(temp),str(out/'index.html')],check=True)
temp.unlink()
manifest['index.html']={'source':'index.html','kind':'packed-mirrors-token-equivalent','sourceBytes':(src/'index.html').stat().st_size,'bytes':(out/'index.html').stat().st_size}
# Clean stale production files on repeated builds; source dist is never changed.
for p in list(out.rglob('*')):
    if p.is_file() and p.relative_to(out).as_posix() not in manifest:p.unlink()
for p in sorted(out.rglob('*'),reverse=True):
    if p.is_dir() and not any(p.iterdir()):p.rmdir()
assert all((out/f).is_file() for f in manifest)
n=sum(d['bytes'] for d in manifest.values())
print('Release files:',len(manifest),'runtime bytes:',n,'MB',round(n/1e6,2),'asset bytes',old_bytes,'→',new_bytes)
(repo/'tools'/'release-v142-manifest.json').write_text(json.dumps(manifest,indent=2,sort_keys=True)+'\n')
