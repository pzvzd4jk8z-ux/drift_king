/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE106||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function makeWheel(','// ---------- салон (вид от первого лица) ----------')+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function paintCar(','function applyCustom(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+chunk('function quote37(','function doReset(')+chunk('function updateDebris(','// эффекты шин, дым, выхлоп')+`
 ({fireCandidate110,stressFire110,updateFire110,fireMaterial110,clearFireFX110,mechanicalSnapshot107,mechanicalDamage107,mechanicalRestore107,repairSeparate107,quote37,buildRadiator105,coolantThermal106:typeof coolantThermal106==='undefined'?null:coolantThermal106,updateDebris,coolingState105:typeof coolingState105==='undefined'?null:coolingState105,updateCoolant105:typeof updateCoolant105==='undefined'?null:updateCoolant105,radPoint105:typeof radPoint105==='undefined'?null:radPoint105,CARS,deck29,deckY29,profile27,stressSpoiler104,frontCarrier104,bindWindow104,followWindow104,makeWheel,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,frontLinks102,syncFront102,stressDoor102,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
const a=vm.runInContext(code,ctx);
const selected=process.env.ONLY?.split(',')||Object.keys(a.CARS),corner=Number(process.env.CORNER||2),front=corner<2,sign=front?1:-1;
async function glb(n){
 await MeshoptDecoder.ready;const raw=fs.readFileSync(root+'/models/'+n+'.glb'),len=raw.readUInt32LE(12),j=JSON.parse(raw.slice(20,20+len)),bin=raw.subarray(28+len),p=j.meshes[0].primitives[0];
 function acc(i){const acc=j.accessors[i],bv=j.bufferViews[acc.bufferView],ext=bv.extensions?.EXT_meshopt_compression;
  let data=bin.subarray(bv.byteOffset||0,(bv.byteOffset||0)+bv.byteLength);
  if(ext){data=new Uint8Array(ext.count*ext.byteStride);MeshoptDecoder.decodeGltfBuffer(data,ext.count,ext.byteStride,bin.subarray(ext.byteOffset||0,(ext.byteOffset||0)+ext.byteLength),ext.mode,ext.filter||'NONE')}
  const size={SCALAR:1,VEC2:2,VEC3:3}[acc.type],bp={5120:1,5123:2,5122:2,5125:4,5126:4}[acc.componentType],stride=bv.byteStride||size*bp,dv=new DataView(data.buffer,data.byteOffset,data.byteLength);
  const out=acc.type==='SCALAR'?new Uint32Array(acc.count):new Float32Array(acc.count*size);
  for(let k=0;k<acc.count;k++)for(let q=0;q<size;q++){let pos=(acc.byteOffset||0)+k*stride+q*bp,v=acc.componentType===5126?dv.getFloat32(pos,true):acc.componentType===5125?dv.getUint32(pos,true):acc.componentType===5123?dv.getUint16(pos,true):acc.componentType===5122?dv.getInt16(pos,true):dv.getInt8(pos);if(acc.normalized)v=acc.componentType===5123?v/65535:Math.max(-1,v/(acc.componentType===5122?32767:127));out[k*size+q]=v}return out
 }
 const pos=acc(p.attributes.POSITION),index=new THREE.BufferAttribute(acc(p.indices),1),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setIndex(index);geo.computeVertexNormals();
 return {pos,nor:p.attributes.NORMAL!==undefined?acc(p.attributes.NORMAL):geo.attributes.normal.array.slice(),uv:new THREE.BufferAttribute(acc(p.attributes.TEXCOORD_0),2),index,map:new THREE.Texture({width:512,height:512})}
}
function make(id){
 const def=a.CARS[id];cust.body=def.defColor;const root=new THREE.Group(),bodyG=new THREE.Group();root.add(bodyG);scene.add(root);
 const c={def,root,bodyG,glb:true,deform:[],debris:[],trim36:[],flames:[],spots:[{intensity:5},{intensity:5}],dmgF:0,dmgR:0};
 c.glbMesh=a.makeGlbMesh(def);bodyG.add(c.glbMesh);c.deform.push(c.glbMesh);
 c.optics40=a.buildLamps19(id,c.glbMesh.material.userData.uBrake,c.glbMesh.material.userData.lamp37);bodyG.add(c.optics40);
 const trim=id==='s2000'?a.bumperAP23(c.glbMesh.material):id==='sx180'?a.valance20(c.glbMesh.material):id==='ae86'?a.trueno21(c.glbMesh.material):id==='supra'||id==='r34'?a.pocket21(id,c.glbMesh.material):null;
 if(trim){bodyG.add(trim);c.trim36.push(trim)}
 a.buildGlbKit(c,def,cust,c.glbMesh,bodyG,a.makeAutoPartMat({side:THREE.DoubleSide}),new THREE.MeshStandardMaterial({color:0x101010}));
 c.exhaustPos=def.exhaust.map(x=>new THREE.Vector3(x,.25,-def.L*.5));c.flames=c.exhaustPos.map(p=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.05,1,6),a.flameMaterial70());m.visible=false;root.add(m);return m});c.bfLight=new THREE.PointLight();root.add(c.bfLight);a.mountExhaust22(c,def,bodyG);
 c.glbGlass=a.buildGlbGlass(c.glbMesh,def);bodyG.add(c.glbGlass);c.glbCabin=a.buildGlbInterior(c,def,cust,c.glbMesh);bodyG.add(c.glbCabin);a.ensureRest72(c);root.updateMatrixWorld(true);return c
}
function maxDiff(p,q){let v=0;for(let i=0;i<p.length;i+=3)v=Math.max(v,Math.hypot(p[i]-q[i],p[i+1]-q[i+1],p[i+2]-q[i+2]));return v}
function reset(c){
 a.clear36(c);const g=c.glbMesh.geometry;g.attributes.position.array.set(c.glbMesh.userData.orig);g.attributes.position.needsUpdate=true;
 g.attributes.normal.array.set(c.glbMesh.userData.origNor||g.attributes.normal.array);g.computeVertexNormals();c.glbMesh.userData.dmg.fill(0);c.glbMesh.material.userData.lamp37.value.set(0,0,0,0);
 c.damage=0;c.debris=[];ctx.save={};
}
const road={N:1,query(x,z,i,q){return Object.assign(q,{idx:0,hw:6,lat:x,lx:1,lz:0,tx:0,tz:1,y:0,cx:0,cz:z})}};
function actualHit(c,spd,ang){
 const d=c.def,v=new a.Vehicle(d),h=Math.PI/2-ang,front=Math.sin(h)*d.L/2+Math.abs(Math.cos(h))*d.W/2;
 v.reset(6-front+.02,0,h);v.vx=spd*Math.sin(h);v.vz=spd*Math.cos(h);v.collide(road,1/240);
 assert(v.events.some(e=>e.kind70==='rail'));ctx.veh=v;ctx.track=road;ctx.state='race';ctx.car=c;
 a.handleImpacts(1/240);a.flushAttach72(c);
 return v.events[0]
}

function sideCollision(c,spd=66){
 const d=c.def,v=new a.Vehicle(d),other={x:d.W/2+1.75/2-.17,z:-d.L*.37,h:0,L:4.4,W:1.75,H:1.42,mass:1400,kind95:'car',vx:0,vz:0,cool:0,y:0};
 v.reset(0,0,0);v.vx=spd;a.resetTrafficDamage44(other);assert(v.bump(other));ctx.car=c;ctx.veh=v;ctx.track=road;ctx.state='race';a.handleImpacts(1/240);return v.events[0]
}
(async()=>{
 // Deterministic random in tests only to exercise the rare gameplay route.
 vm.runInContext('Math.random=()=>.025',ctx);
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def;c.lights=[];c.wheels=[];
  ctx.car=c;ctx.selCar=id;ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.gHeightFast=()=>0;ctx.state='race';ctx.save={};ctx.track=road;c.damage=0;ctx.saveSave=()=>{};const messages=[];ctx.showMsg=v=>messages.push(v);
  if(process.env.SHADER_ONLY110){
   const sh={uniforms:{},vertexShader:THREE.ShaderLib.physical.vertexShader,fragmentShader:THREE.ShaderLib.physical.fragmentShader};c.glbMesh.material.onBeforeCompile(sh);
   assert(sh.uniforms.fireMark110&&sh.fragmentShader.includes('soot110'));const out=process.env.SHADER_ONLY110;fs.mkdirSync(out,{recursive:true});fs.writeFileSync(out+'/'+id+'.json',JSON.stringify({id,shader:sh.fragmentShader}));scene.remove(c.root);continue;
  }
  if(process.env.SIDE_ONLY110){
   let e=sideCollision(c),r=c.hit36?.cooling105;
   assert(r?.fire110?.zone==='rearSide',id+' actual rear side collision '+JSON.stringify({severity:-e.vn,point:[e.ll,e.lx]}));
   for(let i=0;i<90;i++)a.updateFire110(c,1/30);
   assert(r.cool106.fireDisabled110&&r.fx110.flame.count>0);
   console.log(id,'rear-side fire, finite simulation zone',-e.vn);a.clear36(c);scene.remove(c.root);continue;
  }
  actualHit(c,4,0);assert(!c.hit36?.cooling105?.fire110);
  actualHit(c,14,.18);assert(!c.hit36?.cooling105?.fire110);
  let e=actualHit(c,39,.24),r=c.hit36.cooling105;
  assert(r.fire110?.zone==='front'&&r.fire110.active,id+' actual severe frontal game collision '+JSON.stringify({speed:-e.vn,point:[e.ll,e.lx]}));
  ctx.veh.speed=20;ctx.veh.vx=0;ctx.veh.vz=20;ctx.veh.thr=.8;
  let maxFlame=0,maxSmoke=0;
  for(let i=0;i<120;i++){c.root.position.z+=ctx.veh.vz/30;a.updateDebris(1/30);const fx=r.fx110;maxFlame=Math.max(maxFlame,fx?.flame.count||0);maxSmoke=Math.max(maxSmoke,fx?.smoke.count||0)}
  assert(maxFlame>=5&&maxFlame<=42&&maxSmoke>=5&&maxSmoke<=64,'visible bounded fire/smoke');
  assert(ctx.veh.engineSeized107&&r.cool106.fireDisabled110&&r.cool106.fireDamage110>.15);
  assert(messages.some(s=>s.includes('ВОЗГОРАНИЕ'))&&messages.some(s=>s.includes('ОСТАНОВЛЕН')));
  const mark=c.glbMesh.material.userData.fireMark110.value.clone(),log=JSON.parse(JSON.stringify(ctx.save.damage37[id])),snap=a.mechanicalSnapshot107(c);
  assert(mark.w>0&&log.fireMark110[3]>0&&log.mechanical107.fire.age>0&&a.quote37(c).engine>0);
  // Restore exactly once: body-log replay itself must not ignite a fresh fire.
  reset(c);ctx.save={damage37:{[id]:log}};ctx.state='menu';ctx.track=null;ctx.veh=new a.Vehicle(d);ctx.car=c;a.restore37(c);
  r=c.hit36.cooling105;assert.equal(r.fire110.age,snap.fire.age);assert.equal(r.cool106.fireDisabled110,true);assert(ctx.veh.engineSeized107);
  for(let i=0;i<1850;i++)a.updateDebris(1/30);assert(!r.fire110.active&&!r.fx110,'garage service extinguishes, smoke dissipates');
  assert(r.cool106.fireDisabled110&&c.glbMesh.material.userData.fireMark110.value.w>0);
  const oldBody=c.glbMesh.geometry.attributes.position.array.slice();
  a.repairSeparate107(c,'engine');assert(!ctx.veh.engineSeized107&&!c.hit36.cooling105.fire110);assert(maxDiff(c.glbMesh.geometry.attributes.position.array,oldBody)<1e-6&&c.glbMesh.material.userData.fireMark110.value.w>0);
  a.repairSeparate107(c,'all');assert(!c.hit36&&c.glbMesh.material.userData.fireMark110.value.w===0);
  // Independent actual rear-side traffic collision (no depiction of a real
  // fuel-system location; this is the broad game collision region).
  ctx.state='race';ctx.track=road;e=sideCollision(c);r=c.hit36?.cooling105;
  assert(r?.fire110?.zone==='rearSide',id+' actual rear side collision '+JSON.stringify({severity:-e.vn,point:[e.ll,e.lx]}));
  ctx.veh.speed=0;ctx.veh.vx=0;ctx.veh.vz=0;
  for(let i=0;i<Math.ceil((r.fire110.duration+38)*13);i++)a.updateFire110(c,.08);
  assert(r.cool106.fireDisabled110&&!r.fire110.active&&!r.fx110,id+' finite burn, no infinite emission');
  console.log(id,JSON.stringify({front:{maxFlame,maxSmoke,burn:mark.w},rearSide:{severity:-e.vn,stopped:r.cool106.fireDisabled110,finished:!r.fire110.active},repair:'pass'}));a.clear36(c);scene.remove(c.root);
 }
})().catch(e=>{console.error(e);process.exit(1)});
