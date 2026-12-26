/* Exercise the actual standalone boot/UI with real Three geometry and
   native canvas decoding, a renderer stub (no available browser WebGL). */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),{createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const sourceRoot=path.resolve(__dirname,'../dist'),root=process.env.RELEASE157?path.resolve(__dirname,'../out'):sourceRoot;
const native=require('../dist/vendor/three.min.js'),renders=[],requests=[],images=[],els=new Map();
class Renderer{
 constructor(opts){this.canvas=opts.canvas;this.shadowMap={};Renderer.last=this}
 setPixelRatio(d){this.dpr=d}setSize(w,h){this.size=[w,h]}
 render(scene,camera){renders.push({scene,camera,visible:scene.children.filter(m=>m.visible&&m.isGroup).length});this.scene=scene;this.camera=camera}
}
class PMREMGenerator{constructor(){}fromScene(){return{texture:new native.Texture()}}}
const THREE={...native,WebGLRenderer:Renderer,PMREMGenerator};
function el(id){return {id,textContent:'',hidden:false,attrs:{},dataset:{},clientWidth:390,clientHeight:550,setAttribute(k,v){this.attrs[k]=v},addEventListener(){},setPointerCapture(){}}}
const $=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id)},buttons=['p930','rx7','supra','r34'].map(id=>Object.assign(el('btn-'+id),{dataset:{crew155:id}}));
const src=fs.readFileSync(root+'/midnight-view155.js','utf8'),body=src.slice(src.indexOf('(()=>{')+6,src.lastIndexOf('bootMidnight155().catch('));
const ctx={THREE,console,URL,URLSearchParams,atob,TextDecoder,Blob,DecompressionStream,CompressionStream,globalThis:{DecompressionStream,CompressionStream},
 location:{href:'https://example.test/midnight-view155.html?v=172&model=rx7&tutorial=test',search:'?v=172&model=rx7&tutorial=test'},
 window:{devicePixelRatio:3},document:{getElementById:$,querySelectorAll:()=>buttons,visibilityState:'visible',createElement:()=>createCanvas(1,1),addEventListener(){}},
 addEventListener(){},performance,setTimeout,clearTimeout,requestAnimationFrame:cb=>setImmediate(()=>cb(performance.now())),
 Image:class extends NativeImage{set src(v){if(v.startsWith('data:'))super.src=Buffer.from(v.split(',')[1],'base64');else{images.push(v);super.src=fs.readFileSync(path.join(root,v))}queueMicrotask(()=>this.onload?.())}},
 fetch:async file=>{requests.push(file);const b=fs.readFileSync(path.join(root,file.split('?')[0]));return{ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}};
(async()=>{
 await vm.runInNewContext(body+'\nbootMidnight155()',ctx);
 assert.equal($('crewTitle155').textContent,'Mazda RX-7 FD');assert($('stage155').hidden);assert($('crewStatus155').textContent.includes('VOLK TE37'));
 assert.equal($('crewBack155').href,'https://example.test/?v=172&tutorial=test');
 assert.equal(requests.length,1);assert(requests[0].includes('rx7.bin'));
 const r=Renderer.last;assert.equal(r.dpr,2);assert.equal(r.toneMappingExposure,1);
 const floor=r.scene.children.find(m=>m.isMesh&&m.geometry.type==='PlaneGeometry');assert(floor.material.color.r<.15,'floor uses linear-light rather than overexposed sRGB constants');
 assert(r.scene.background.r<.08,'neutral dark gray studio background');
 assert.equal(buttons[1].attrs['aria-pressed'],'true');
 const rxRoot=r.scene.children.find(m=>m.isGroup&&m.visible);const wheel=rxRoot.children.find(m=>m.isGroup&&m.position.x>0&&m.position.z>0);assert(wheel,'actual selected front wheel pivot');const wp=wheel.getWorldPosition(new THREE.Vector3());
 $('crewWheel159').onclick();await new Promise(resolve=>setImmediate(resolve));assert.equal($('crewWheel159').attrs['aria-pressed'],'true');assert(r.camera.position.distanceTo(wp)<2.05,'wheel camera moves to real mounted wheel');assert(r.camera.getWorldDirection(new THREE.Vector3()).dot(wp.clone().sub(r.camera.position).normalize())>.92);$('crewWheel159').onclick();await new Promise(resolve=>setImmediate(resolve));assert.equal($('crewWheel159').attrs['aria-pressed'],'false');assert(r.camera.position.distanceTo(wp)>3);
 await buttons[3].onclick();assert.equal($('crewTitle155').textContent,'Nissan Skyline GT-R R34');assert.equal(requests.length,2);assert($('crewStatus155').textContent.includes('SSR Professor SP1'));
 $('crewWheel159').onclick();await buttons[1].onclick();assert.equal($('crewWheel159').attrs['aria-pressed'],'true','wheel detail stays open while comparing cars');await buttons[3].onclick();assert.equal($('crewWheel159').attrs['aria-pressed'],'true');assert.equal(requests.length,2);$('crewWheel159').onclick();
 $('crewRear155').onclick();$('crewLod155').onclick();assert.equal($('crewLod155').attrs['aria-pressed'],'true');assert.equal(requests.length,2);
 await buttons[1].onclick();assert.equal(requests.length,2,'already-loaded model cached');assert.equal($('crewTitle155').textContent,'Mazda RX-7 FD');
 $('crewSpin155').onclick();$('crewSpin155').onclick();$('crewFront155').onclick();
 await new Promise(resolve=>setImmediate(resolve));assert(renders.length>2);assert(renders.every(q=>q.camera.isPerspectiveCamera));assert.equal(images.length,2);
 assert(r.scene.children.filter(m=>m.isGroup&&m.visible).length===1,'only selected car visible');
 console.log('Standalone boot, selected asset, exact model switching, cached replay, LOD, orbit, actual mounted wheel close-up, linear studio light, return URL PASS');
})().catch(err=>{console.error(err);process.exit(1)});
