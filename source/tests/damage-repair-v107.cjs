/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE106||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function makeWheel(','// ---------- салон (вид от первого лица) ----------')+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function paintCar(','function applyCustom(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+chunk('function quote37(','function doReset(')+chunk('function updateDebris(','// эффекты шин, дым, выхлоп')+`
 ({mechanicalSnapshot107,mechanicalDamage107,mechanicalRestore107,repairSeparate107,quote37,buildRadiator105,coolantThermal106:typeof coolantThermal106==='undefined'?null:coolantThermal106,updateDebris,coolingState105:typeof coolingState105==='undefined'?null:coolingState105,updateCoolant105:typeof updateCoolant105==='undefined'?null:updateCoolant105,radPoint105:typeof radPoint105==='undefined'?null:radPoint105,CARS,deck29,deckY29,profile27,stressSpoiler104,frontCarrier104,bindWindow104,followWindow104,makeWheel,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,frontLinks102,syncFront102,stressDoor102,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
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
(async()=>{
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def,rest=c.glbMesh.userData.orig.slice();
  c.lights=[];c.wheels=[];ctx.car=c;ctx.selCar=id;ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.showMsg=()=>{};ctx.gHeightFast=()=>0;ctx.state='race';ctx.save={};ctx.track=road;c.damage=0;ctx.saveSave=()=>{};
  actualHit(c,21,.28);let r=c.hit36.cooling105;assert(r.holes.length&&r.dents.length);
  const grp=a.buildRadiator105(c),core=grp.children[0],arr=core.geometry.attributes.position.array,rst=core.userData.cooling105.rest;
  let max=0,vertical=0;for(let i=0;i<arr.length;i+=3){max=Math.max(max,Math.abs(arr[i+2]-rst[i+2]));vertical=Math.max(vertical,Math.abs(arr[i+1]-rst[i+1]))}
  assert(max>.12&&vertical>.015,id+' visible radiator crumple '+max+' '+vertical);
  let q=r.cool106,elapsed=0;
  while(!q.seized&&elapsed<180){a.coolantThermal106(q,r.holes,.05,true,26,.95,.9);elapsed+=.05}
  assert(q.seized&&elapsed>30&&elapsed<180,id+' seizure time '+elapsed);
  // No spontaneous revival after cooling; restart without motor repair cannot drive.
  for(let i=0;i<600;i++)a.coolantThermal106(q,r.holes,.08,false);
  assert(q.seized&&q.temp<130);
  a.record37(c,new THREE.Vector3(),new THREE.Vector3(),0,0);
  const money=a.quote37(c);assert(money.body>0&&money.engine>0&&money.engine+money.body===money.total);
  const snap=a.mechanicalSnapshot107(c);
  const bodyBefore=c.glbMesh.geometry.attributes.position.array.slice();
  a.repairSeparate107(c,'engine');assert(!a.mechanicalDamage107(c));assert(!ctx.veh.engineSeized107);
  assert(maxDiff(bodyBefore,c.glbMesh.geometry.attributes.position.array)<1e-6);
  assert(a.quote37(c).body===money.body&&a.quote37(c).engine===0);
  const repairedLog=JSON.parse(JSON.stringify(ctx.save.damage37[id]));reset(c);ctx.save={damage37:{[id]:repairedLog}};ctx.car=c;ctx.veh=new a.Vehicle(d);a.restore37(c);
  assert(!a.mechanicalDamage107(c),'engine repair persists on replay');assert(maxDiff(bodyBefore,c.glbMesh.geometry.attributes.position.array)<1e-5);
  a.mechanicalRestore107(c,snap);assert(ctx.veh.engineSeized107);
  a.repairSeparate107(c,'body');assert(a.mechanicalDamage107(c)&&ctx.veh.engineSeized107&&c.damage===0);assert(maxDiff(rest,c.glbMesh.geometry.attributes.position.array)<1e-6);
  const bodyLog=JSON.parse(JSON.stringify(ctx.save.damage37[id]));reset(c);ctx.save={damage37:{[id]:bodyLog}};ctx.car=c;ctx.veh=new a.Vehicle(d);a.restore37(c);
  assert(ctx.veh.engineSeized107&&a.mechanicalDamage107(c));assert(maxDiff(rest,c.glbMesh.geometry.attributes.position.array)<1e-6);
  a.repairSeparate107(c,'all');assert(!ctx.veh.engineSeized107&&!a.mechanicalDamage107(c)&&!ctx.save.damage37[id]);
  // Direct actual rear corner rail strike, compare deformation of the visible lower wrap.
  ctx.state='race';ctx.track=road;const v=new a.Vehicle(d),h=-Math.PI/2+.34,extent=Math.abs(Math.sin(h))*d.L/2+Math.abs(Math.cos(h))*d.W/2;
  v.reset(6-extent+.02,0,h);v.vx=19;v.vz=0;v.collide(road,1/240);ctx.veh=v;
  assert(v.events.some(e=>e.kind70==='rail'&&e.lx<0));a.handleImpacts(1/240);
  const pp=c.glbMesh.geometry.attributes.position.array;let n=0,dx=0,dz=0,dy=0;
  const side=Math.sign(v.events[0].ll)||1;
  for(let i=0;i<rest.length;i+=3){const [x,y,z]=rest.subarray(i,i+3);if(x*side<d.W*.32||y<.075||y>.31||z>-d.L*.5+.65)continue;n++;dx=Math.max(dx,Math.abs(pp[i]-x));dy=Math.max(dy,Math.abs(pp[i+1]-y));dz=Math.max(dz,Math.abs(pp[i+2]-z))}
  assert(n>5&&dx>.03&&dz>.03&&dy>.01,id+' lower rear corner '+[n,dx,dy,dz]);
  console.log(id,JSON.stringify({radiatorDepth:max,radiatorVertical:vertical,seizureSeconds:elapsed,repair:money,lowerCorner:{n,dx,dy,dz}}));scene.remove(c.root)
 }
})().catch(e=>{console.error(e);process.exit(1)});
