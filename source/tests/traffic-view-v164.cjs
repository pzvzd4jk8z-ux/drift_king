/* Exercise the exact standalone boot, all 13 actual runtime geometries and both
 * LODs through the same shared constructor; real Three geometry, renderer stub.
 * Run RELEASE164=1 to test production transport and files. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),native=require('../dist/vendor/three.min.js');
const root=path.resolve(__dirname,process.env.RELEASE164?'../out':'../dist'),requests=[],images=[],els=new Map(),renders=[];
class Renderer{constructor(o){this.canvas=o.canvas;this.capabilities={getMaxAnisotropy:()=>8};Renderer.last=this}setPixelRatio(d){this.dpr=d}setSize(w,h){this.size=[w,h]}render(scene,camera){this.scene=scene;this.camera=camera;renders.push(scene.children.filter(m=>m.visible&&m.isGroup).length)}}
class PMREMGenerator{fromScene(){return{texture:new native.Texture()}}}
const THREE={...native,WebGLRenderer:Renderer,PMREMGenerator};
THREE.TextureLoader.prototype.loadAsync=async(file)=>{images.push(file);assert(fs.existsSync(path.join(root,file.split('?')[0])),file);return new THREE.Texture()};
const element=id=>({id,children:[],textContent:'',hidden:false,attrs:{},listeners:{},clientWidth:390,clientHeight:548,setAttribute(k,v){this.attrs[k]=v},appendChild(o){this.children.push(o)},addEventListener(t,fn){this.listeners[t]=fn},setPointerCapture(){}});
const $=id=>{if(!els.has(id))els.set(id,element(id));return els.get(id)};
const src=fs.readFileSync(root+'/traffic-view164.js','utf8'),body=src.slice(src.indexOf('(()=>{')+6,src.lastIndexOf('bootTraffic164().catch('));
const ctx={THREE,console,URL,URLSearchParams,atob,TextDecoder,Blob,DecompressionStream,CompressionStream,globalThis:{DecompressionStream,CompressionStream},navigator:{userAgent:'iPhone'},location:{href:'https://example.test/traffic-view164.html?v=172&model=swift&midnight=test&tutorial=test',search:'?v=172&model=swift&midnight=test&tutorial=test'},window:{devicePixelRatio:3},document:{getElementById:$,createElement:()=>element('option'),addEventListener(){},hidden:false},addEventListener(){},performance,setTimeout,clearTimeout,requestAnimationFrame:cb=>setImmediate(()=>cb(performance.now())),fetch:async file=>{requests.push(file);const b=fs.readFileSync(path.join(root,file.split('?')[0]));return{ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}};
(async()=>{
 const api=await vm.runInNewContext(body+'\nbootTraffic164().then(()=>({trafficTypes43,trafficGeometry44,partitionTraffic46,trafficMaterial44}))',ctx);
 assert.equal($('title164').textContent,'Suzuki Swift');assert($('stage164').hidden);assert.equal($('model164').children.length,13);assert.equal(requests.length,1);assert(requests[0].includes('swift-near.bin'));assert.equal(images.length,1);assert.equal($('back164').href,'https://example.test/?v=172&tutorial=test&midnight=test');
 const r=Renderer.last;assert.equal(r.dpr,2);const active=()=>r.scene.children.find(m=>m.isGroup&&m.visible);assert(active());
 const currentMesh=()=>active().children.find(m=>m.isInstancedMesh);
 $('night172').onclick();assert.equal($('night172').attrs['aria-pressed'],'true');assert.equal(currentMesh().material.userData.trafficNight172.value,1);
 $('brake172').onclick();assert.equal(currentMesh().geometry.attributes.lamps44.getX(0),4);
 $('brake172').onclick();assert.equal(currentMesh().geometry.attributes.lamps44.getX(0),0);
 $('night172').onclick();assert.equal(currentMesh().material.userData.trafficNight172.value,0);

 let models=0;for(const ty of api.trafficTypes43()){
  $('model164').value=ty.asset;await $('model164').onchange();if($('lod164').attrs['aria-pressed']==='true')await $('lod164').onclick();
  for(const lod of ['near','far']){
   if(lod==='far')await $('lod164').onclick();assert($('stage164').hidden,ty.asset+' '+lod);
   const mesh=active().children.find(m=>m.isInstancedMesh),geo=await api.trafficGeometry44(ty.asset,lod),expected=api.partitionTraffic46(geo,ty);assert.equal(mesh.geometry.index.count,expected.index.count);assert.deepEqual(mesh.geometry.attributes.position.array,expected.attributes.position.array);assert.deepEqual(mesh.geometry.attributes.normal.array,expected.attributes.normal.array);assert.deepEqual(mesh.geometry.attributes.uv.array,expected.attributes.uv.array);assert.deepEqual(mesh.geometry.index.array,expected.index.array);assert.equal(mesh.count,1);const t=mesh.geometry.attributes.tint44;assert.equal(t.getW(0),0);assert(mesh.material.customProgramCacheKey().includes('traffic172'));assert.equal(r.scene.children.filter(m=>m.isGroup&&m.visible).length,1);if(ty.kind==='bike')assert(active().children.some(m=>m!==mesh&&m.geometry.attributes.color));models++;
   if(lod==='far')await $('lod164').onclick();
  }
 }
 assert.equal(models,26);assert.equal($('count164').textContent,'13 / 13');$('model164').value='prius';await $('model164').onchange();$('wheel165').onclick();await new Promise(r=>setImmediate(r));assert.equal($('wheel165').attrs['aria-pressed'],'true');assert(r.camera.position.length()<3);const wf=r.camera.position.clone();$('rear164').onclick();await new Promise(r=>setImmediate(r));assert(wf.distanceTo(r.camera.position)>2);$('wheel165').onclick();await new Promise(r=>setImmediate(r));assert.equal($('wheel165').attrs['aria-pressed'],'false');$('front164').onclick();await new Promise(r=>setImmediate(r));const p=r.camera.position.clone();$('rear164').onclick();await new Promise(r=>setImmediate(r));assert(p.distanceTo(r.camera.position)>1);
 for(const [id,x,z] of [['front164',0,1],['rear164',0,-1],['left167',1,0],['right167',-1,0],['three167',1,1]]){ $(id).onclick();await new Promise(r=>setImmediate(r));const q=r.camera.position;assert(x===0?Math.abs(q.x)<.01:Math.sign(q.x)===x);assert(z===0?Math.abs(q.z)<.01:Math.sign(q.z)===z); }
 $('top167').onclick();await new Promise(r=>setImmediate(r));assert(r.camera.position.y>3);
 $('bottom167').onclick();await new Promise(r=>setImmediate(r));assert(r.camera.position.y<0);
 $('front164').onclick();await new Promise(r=>setImmediate(r));assert(r.camera.position.y>0);
 const ev={pointerId:1,clientX:50,clientY:100,timeStamp:30,pointerType:'touch',preventDefault(){}};$('gl164').listeners.pointerdown(ev);$('gl164').listeners.pointermove({...ev,clientX:120,clientY:130});await new Promise(r=>setImmediate(r));const q=r.camera.position.clone();$('gl164').listeners.pointerup({...ev,clientX:120,clientY:130});$('gl164').listeners.wheel({deltaY:-150,preventDefault(){}});await new Promise(r=>setImmediate(r));assert(q.length()>r.camera.position.length());
 $('model164').value='scania-semi';await $('model164').onchange();assert.equal($('cab168').hidden,false);$('cab168').onclick();await new Promise(r=>setImmediate(r));assert(r.camera.position.z>7&&r.camera.position.length()<13);$('bottom167').onclick();await new Promise(r=>setImmediate(r));assert(r.camera.position.y<0);$('model164').value='prius';await $('model164').onchange();assert.equal($('cab168').hidden,true);
 const cacheCount=r.scene.children.filter(m=>m.isGroup).length;assert(cacheCount<=3);assert(renders.every(n=>n===0||n===1));assert(images.some(n=>n.startsWith('traffic164/prius.jpg')));console.log('All 13 models, both true LODs, selected-only downloads, rider, orbit, zoom, cache and return URL PASS;',models,'exact meshes');
})().catch(err=>{console.error(err);process.exit(1)});
