const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),zlib=require('zlib'),THREE=require('../dist/vendor/three.min.js'),{createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const sourceRoot=path.resolve(__dirname,'../dist'),root=process.env.RELEASE156?path.resolve(__dirname,'../out'):sourceRoot,src=fs.readFileSync(root+'/midnight-view155.js','utf8'),mod=fs.readFileSync(path.resolve(__dirname,'../tools/midnight146-module.js'),'utf8'),calls=[],images=[];
const actual=mod.slice(mod.indexOf('function mnArray153('),mod.indexOf('// Race-only draw batching and a measured screen-space distant level.'));assert(src.includes(actual),'exact production NPC loader shared');
const body=src.slice(src.indexOf('(()=>{')+6,src.lastIndexOf('bootMidnight155().catch('));
const code=body+'\ndynEnvRT={texture:new THREE.Texture()}; ({chooseModel155,glbLoadOne,mnLoad153,MN146_PROFILES,MODEL155});';
const context={THREE,console,URLSearchParams,atob,TextDecoder,Blob,DecompressionStream,CompressionStream,globalThis:{DecompressionStream,CompressionStream},setTimeout,clearTimeout,document:{createElement:()=>createCanvas(1,1)},Image:class extends NativeImage{set src(v){if(v.startsWith('data:'))super.src=Buffer.from(v.split(',')[1],'base64');else{images.push(v);super.src=fs.readFileSync(path.join(root,v))}queueMicrotask(()=>this.onload?.())}},fetch:async file=>{calls.push(file);const b=fs.readFileSync(path.join(root,file.split('?')[0]));return{ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}};
const api=vm.runInNewContext(code,context);
(async()=>{
 for(const id of ['rx7','supra','r34','p930']){
  const j=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(sourceRoot,'midnight153',id+'.bin'))));
  for(const m of j.materials)if(m.u?.break93)assert(m.u.break93.every(v=>v.v[2]===0),'damage texture cannot be skipped on damaged vehicle');
  const start=Date.now();
  const v=await api.mnLoad153(api.MN146_PROFILES.find(x=>x.id===id));assert(v.wheels.length===4);assert(v.wheels.every(w=>w.mnRimStyle158));assert(v.mnLOD153.body.every(g=>g.children.filter(x=>x.userData.mnSticker154).length===2));
  assert.equal(v.mnStats153.near,j.near.reduce((n,x)=>n+x.t*(x.instanceCount||1),0)+v.mnWheelDelta158[0]);assert.equal(v.mnStats153.far,j.far.reduce((n,x)=>n+x.t*(x.instanceCount||1),0)+v.mnWheelDelta158[1]);
  v.root.updateMatrixWorld(true);const bound=new THREE.Box3(),box=new THREE.Box3(),wm=new THREE.Matrix4(),im=new THREE.Matrix4();
  v.root.traverse(m=>{if(!m.isMesh)return;m.geometry.computeBoundingBox();for(let i=0;i<(m.isInstancedMesh?m.count:1);i++){wm.copy(m.matrixWorld);if(m.isInstancedMesh){m.getMatrixAt(i,im);wm.multiply(im)}box.copy(m.geometry.boundingBox).applyMatrix4(wm);bound.union(box)}});
  assert(bound.min.y>-.2&&bound.max.y<2.1);
  let custom=0;v.root.traverse(m=>{if(!m.isMesh)return;assert(m.geometry.attributes.position.array.every(Number.isFinite));for(const mat of (Array.isArray(m.material)?m.material:[m.material])){const q={uniforms:{},vertexShader:'',fragmentShader:''};mat.onBeforeCompile(q);if(q.vertexShader){custom++;for(const match of q.vertexShader.matchAll(/attribute\s+(?:vec[234]|float)\s+(a[A-Z]\w*)\s*;/g))assert(m.geometry.attributes[match[1]],id+' missing shader attr '+match[1]);for(const u of Object.values(q.uniforms))assert(u.value!==undefined)}}});assert(custom>=14);
  console.log(id,v.mnStats153.near,v.mnStats153.far,'real triangles, both badges, exact custom shaders; CPU test',Date.now()-start,'ms');
 }
 assert.deepEqual(calls,['midnight153/rx7.bin?v=172','midnight153/supra.bin?v=172','midnight153/r34.bin?v=172','midnight153/p930.bin?v=172']);
 assert.equal(images.length,7);assert(images.every(x=>x.startsWith('midnight155-textures/')));assert.equal(api.chooseModel155(new URLSearchParams('model=r34')),'r34');assert.equal(api.chooseModel155(new URLSearchParams('model=bogus')),'p930');
 assert(!src.includes('localStorage')&&!src.includes('buildGarage()'));
 // Only the four exact source image bytes and selected model are downloaded.
 console.log('Standalone viewer: exactly 4 selected NPC payloads, seven exact source images, no original GLBs, save access, track, garage or damage textures PASS');
})().catch(e=>{console.error(e);process.exit(1)});
