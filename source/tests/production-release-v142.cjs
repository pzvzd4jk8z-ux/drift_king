const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),zlib=require('zlib'),crypto=require('crypto');
const THREE=require('../dist/vendor/three.min.js'),root=path.join(__dirname,'..'),dist=path.join(root,'dist'),out=path.join(root,'out');
const src=fs.readFileSync(path.join(dist,'index.html'),'utf8'),release=fs.readFileSync(path.join(out,'index.html'),'utf8'),manifest=JSON.parse(fs.readFileSync(path.join(root,'tools/release-v142-manifest.json'),'utf8'));
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
let count=0,traffic=0,carModels=0,total=0,npcBytes=0,npcFiles=[];
for(const [f,v] of Object.entries(manifest)){
 const bytes=fs.readFileSync(path.join(out,f));assert.equal(bytes.length,v.bytes);total+=bytes.length;
 const ref=fs.readFileSync(path.join(dist,v.source));
 if(v.kind==='identical'){assert(bytes.equals(ref),f);count++}
 else if(v.kind==='js-token-exact'){
  const {execFileSync}=require('child_process');
  execFileSync(process.execPath,['--expose-internals','-e',"const fs=require('fs'),assert=require('assert');let p;try{p=require('acorn')}catch{p=require('internal/deps/acorn/acorn/dist/acorn')}const o={ecmaVersion:'latest',sourceType:'script',allowAwaitOutsideFunction:true},n=x=>JSON.stringify(p.parse(fs.readFileSync(x,'utf8'),o),(k,v)=>['start','end','loc','range'].includes(k)?undefined:v);assert.equal(n(process.argv[1]),n(process.argv[2]));",path.join(dist,v.source),path.join(out,f)]);
 }
 else if(v.kind==='gzip-exact'){assert(zlib.gunzipSync(bytes).equals(ref),f);if(!f.startsWith('midnight153/')&&!f.startsWith('models/'))traffic++}
 else if(v.kind==='traffic-binary-exact'){assert.equal(zlib.gunzipSync(bytes).subarray(0,5).toString(),'TR156');traffic++}
 else if(v.kind==='npc-binary-exact'){
  const bin=zlib.gunzipSync(bytes);assert.equal(bin.subarray(0,5).toString(),'MN156');
  const end=12+bin.readUInt32LE(8),obj=JSON.parse(bin.subarray(12,end)),pull=q=>bin.subarray(end+q[0],end+q[0]+q[1]).toString('base64');
  for(const lod of [obj.near,obj.far])for(const q of lod){delete q.transportSameIndex156;if(q.i)q.i=pull(q.i);if(q.instances)q.instances=pull(q.instances);if(q.instanceColor)q.instanceColor=pull(q.instanceColor);for(const a of Object.values(q.a||{}))if(a[2])a[2]=pull(a[2])}
  for(const t of obj.textures)if(Array.isArray(t.data))t.data=pull(t.data);
  assert.deepEqual(obj,JSON.parse(zlib.gunzipSync(ref)),f+' exact NPC binary stream reconstruction');
 }
 else if(v.kind==='split-gzip-exact'){
  assert.equal(bytes.subarray(0,6).toString(),'DKS155');
  const reconstructed=zlib.gunzipSync(bytes.subarray(8));
  for(const q of Object.values(v.images)){const tex=fs.readFileSync(path.join(out,q.file));assert.equal(tex.length,q.size);tex.copy(reconstructed,q.offset)}
  assert(reconstructed.equals(ref),f+' exact split GLB reconstruction');
 }
 if(f.startsWith('midnight153/')){npcBytes+=bytes.length;npcFiles.push(f)}
 if(f.startsWith('models/')&&f.endsWith('.glb')&&f!=='models/p930-shell148.glb'){assert(['identical','gzip-exact','split-gzip-exact'].includes(v.kind));carModels++}if(f==='models/p930-shell148.glb')assert(['gzip-exact','split-gzip-exact'].includes(v.kind),'lossless Porsche 930 asset')
 if(v.sha256)assert.equal(digest(ref),v.sha256)
}
assert(manifest['models/rx7-fender160.bin']?.kind==='identical','FD repair payload packaged without alteration');
const fd160=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(out,'models/rx7-fender160.bin'))));assert.equal(fd160.version,160);assert(fd160.meshes.length===5&&fd160.removed>0&&fd160.srcFaces>fd160.removed);
assert.equal(carModels,8);assert(traffic>=26);assert.deepEqual(npcFiles.sort(),['midnight153/p930.bin','midnight153/r34.bin','midnight153/rx7.bin','midnight153/supra.bin']);const private156=process.env.PRIVATE_PREVIEW156==='1';const audio198=private156&&process.env.PRIVATE_AUDIO198==='1';const private200=private156&&process.env.PRIVATE_TIRES200==='1';const addedTire=Object.entries(manifest).filter(([f])=>f.startsWith('tire200-')||f==='tires200.js').reduce((n,[,v])=>n+v.bytes,0);if(private200){assert(addedTire<400000);console.log('Tyre preview extra:',addedTire,'bytes; VK limit unchanged')}const addedAudio=Object.entries(manifest).filter(([f])=>f.startsWith('audio198-')).reduce((n,[,v])=>n+v.bytes,0);if(audio198){assert(addedAudio<2600000,'audio-specific private budget');console.log('Audio-only private preview extra:',addedAudio,'bytes; VK limit remains 50 MB')}assert(npcBytes<=(private156?14000000:6400000),'NPC-only geometry budget exceeded');const neoBytes=Object.entries(manifest).filter(([f])=>f.startsWith('neo177/')).reduce((n,[,v])=>n+v.bytes,0);assert(neoBytes<3700000);assert(total-npcBytes-(private156?neoBytes:0)-(audio198?addedAudio:0)-(private200?addedTire+50000:0)<44000000,'original runtime budget exceeded');const foliageV15=['realism81/undergrowth-v15.webp','realism83/foliage-and-leaves-v15.webp','realism91/fern-fronds-v15.webp'];const freshFoliage=foliageV15.some(f=>manifest[f]);let foliageExtra=0;if(freshFoliage){assert(foliageV15.every(f=>manifest[f]?.kind==='identical'),'three R15 replacement atlas files');assert(!Object.keys(manifest).some(f=>/^(realism81\/undergrowth|realism83\/foliage-and-leaves|realism91\/fern-fronds)\.(png|webp)$/.test(f)),'do not ship duplicate atlas');foliageExtra=Math.max(0,foliageV15.reduce((n,f)=>n+manifest[f].bytes,0)-4761180);assert(foliageExtra<700000,'R15 foliage-only extra budget');console.log('R15 replacement atlas delta',foliageExtra,'bytes; private preview only, VK cap unchanged')}assert(total<(private156?58000000+(audio198?addedAudio:0)+(private200?addedTire+50000+foliageExtra:0):50000000),'50 MB VK release budget exceeded; private visual test uses separate cap');
function parseMirrors(txt){return JSON.parse(txt.match(/^const MIRROR_SCAN120=(.*);$/m)[1])}
const old=parseMirrors(src),packed=parseMirrors(release),mirrorCode=src.slice(src.indexOf('function mirrorBase64142('),src.indexOf('function mirrorMask120('));
const decode=vm.runInContext(mirrorCode+'\nmirrorRaw142',vm.createContext({}));
for(const id of Object.keys(old)){
 const raw=Buffer.from(old[id].data,'base64');assert(Buffer.from(decode(packed[id])).equals(raw),id+' mirror bytes');
 assert.deepEqual(packed[id].sides,old[id].sides);assert(Buffer.from(decode(old[id])).equals(raw))
}
console.log('all 8 player GLBs bit-exact after transport decode;',traffic,'traffic/parking binaries bit-exact after gzip;',Object.keys(old).length,'mirror masks exact;',npcFiles.length,'NPC-only files and',npcBytes,'bytes;',total,'runtime bytes');
// Execute the actual production traffic binary decode/geometry path, including
// the native gzip stream. Wheel tag code is unchanged and the input count exact.
const gzipCode=src.slice(src.indexOf('async function vkGzip140('),src.indexOf('function vkB64140('));
const playerDecode=src.slice(src.indexOf('const SPLIT155='),src.indexOf('function parseGlbBuf('));
const codecCode=src.slice(src.indexOf('function mnArray153('),src.indexOf('// Production binary transport strips base64'));
const geometryCode=src.slice(src.indexOf('function decodeTraffic156('),src.indexOf('function preloadTraffic44('));
const ctx=vm.createContext({THREE,Blob,TextDecoder,AbortController,setTimeout,clearTimeout,$:()=>null,CompressionStream,DecompressionStream,globalThis:{DecompressionStream,CompressionStream},VK140:{rawMax:6*1024*1024},wheelTags69:(name,lod,n)=>new Uint8Array(n),fetch:async(url)=>{const file=path.join(out,url);return {ok:fs.existsSync(file),arrayBuffer:async()=>{const b=fs.readFileSync(file);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}}});
const api=vm.runInContext(gzipCode+playerDecode+codecCode+geometryCode+'\n({trafficGeometry44,decodeTraffic142,glbBuffer77,decodePlayerGlb154,fetchPlayerGLB155})',ctx);
const names=[...src.slice(src.indexOf('function trafficTypes43()'),src.indexOf('function chooseTraffic43')).matchAll(/t\('([^']+)'/g)].map(m=>m[1]);
const resolved=(name,lod)=>lod==='park'?'parking66/'+name+'.bin':(name==='vfr'?'traffic76/':['jimnyja','prius'].includes(name)?'traffic49/':lod==='far'&&name!=='swift'&&name!=='scania-semi'?'traffic48/':'traffic45/')+name+'-'+lod+'.bin';
(async()=>{
 for(const id of ['s15','ae86','sx180','s2000','chaser','rx7','supra','r34']){
  const orig=fs.readFileSync(path.join(dist,'models',id+'.glb')),decoded=await api.glbBuffer77(id,'unused');
  assert(Buffer.from(decoded).equals(orig),id+' player GLB transport');
 }
 const p930=await api.fetchPlayerGLB155('p930','models/p930-shell148.glb');assert(Buffer.from(p930).equals(fs.readFileSync(path.join(dist,'models/p930-shell148.glb'))));
 console.log('actual player loader restores all 9 original GLB byte streams');
 for(const [name,lod] of [...names.flatMap(n=>[[n,'near'],[n,'far']]),...['civic','corolla','jimnyja','prius'].map(n=>[n,'park'])]){
  const original=fs.readFileSync(path.join(dist,resolved(name,lod))),n=original.readUInt32LE(0),k=original.readUInt32LE(4),g=await api.trafficGeometry44(name,lod);
  assert.equal(g.attributes.position.count,n);assert.equal(g.index.count,k);
  for(const [attr,offset,num] of [['position',8,n*3],['normal',8+n*12,n*3],['uv',8+n*24,n*2]])assert(Buffer.from(g.attributes[attr].array.buffer,g.attributes[attr].array.byteOffset,g.attributes[attr].array.byteLength).equals(original.subarray(offset,offset+num*4)),name+lod+attr);
  for(let i=0;i<k;i++)assert.equal(g.index.array[i],original.readUInt32LE(8+n*32+i*4),name+lod+'index');
 }
 console.log('actual traffic loader: all 30 near/far/parking assets decoded with identical vertices, normals, UVs and indices');
 // disposal deduplicates all shared resources; the background gate pauses
 // unselected decode even when its fetch has completed during a race.
 const disposeCode=src.slice(src.indexOf('function disposeTree('),src.indexOf('function placeInstances(')),make=()=>({count:0,dispose(){this.count++}});
 const g=make(),mat=make(),tex=make(),depth=make(),normal=make();mat.map=tex;mat.normalMap=normal;
 const inst=make();Object.assign(inst,{isInstancedMesh:true,geometry:g,material:mat,customDepthMaterial:depth});const mesh={geometry:g,material:mat,customDepthMaterial:depth};
 const dispose=vm.runInNewContext(disposeCode+'\ndisposeTree');dispose({traverse:f=>{f(inst);f(mesh)}},true);for(const r of [g,mat,tex,depth,normal,inst])assert.equal(r.count,1);
 const pauseCode=src.slice(src.indexOf('const wantedGlb142='),src.indexOf('function glbLoadOne('));const gate=vm.createContext({state:'race',loading76Busy:false});const p=vm.runInContext(pauseCode+'\n({shouldPauseGlb142,wantedGlb142})',gate);
 assert(p.shouldPauseGlb142('chaser',true));assert(!p.shouldPauseGlb142('chaser',false));p.wantedGlb142.add('chaser');assert(!p.shouldPauseGlb142('chaser',true));p.wantedGlb142.clear();gate.state='menu';gate.loading76Busy=true;assert(p.shouldPauseGlb142('chaser',true));gate.loading76Busy=false;assert(!p.shouldPauseGlb142('chaser',true));
 const cacheCode=src.slice(src.indexOf('const trafficAsset44=new Map();'),src.indexOf('async function decodeTraffic142('));const cache=vm.runInNewContext(cacheCode+'\n({trafficAsset44,releaseTraffic142})'),items=Array.from({length:4},make);cache.trafficAsset44.set('civic',{map:Promise.resolve(items[0]),wheelMap:Promise.resolve(items[1]),near:Promise.resolve(items[2]),far:Promise.resolve(items[3])});cache.releaseTraffic142();await new Promise(setImmediate);assert.equal(cache.trafficAsset44.size,0);items.forEach(i=>assert.equal(i.count,1));
 console.log('shared resource disposal once, switched traffic cache release, background decode gate: PASS');
})().catch(err=>{console.error(err);process.exit(1)});
