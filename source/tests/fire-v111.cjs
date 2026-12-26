/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE106||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function makeWheel(','// ---------- салон (вид от первого лица) ----------')+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function paintCar(','function applyCustom(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+chunk('function quote37(','function doReset(')+chunk('function updateDebris(','// эффекты шин, дым, выхлоп')+`
 ({fireProgram111,fireLevels111,fireSnapshot111,fireZones111,fireCandidate110,stressFire110,updateFire110,fireMaterial110,clearFireFX110,mechanicalSnapshot107,mechanicalDamage107,mechanicalRestore107,repairSeparate107,quote37,buildRadiator105,coolantThermal106:typeof coolantThermal106==='undefined'?null:coolantThermal106,updateDebris,coolingState105:typeof coolingState105==='undefined'?null:coolingState105,updateCoolant105:typeof updateCoolant105==='undefined'?null:updateCoolant105,radPoint105:typeof radPoint105==='undefined'?null:radPoint105,CARS,deck29,deckY29,profile27,stressSpoiler104,frontCarrier104,bindWindow104,followWindow104,makeWheel,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,frontLinks102,syncFront102,stressDoor102,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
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

function exportFire111(c){
 const folder=process.env.OUT;if(!folder)return;fs.mkdirSync(folder,{recursive:true});c.root.updateMatrixWorld(true);
 const list=[],batches=[],cam=[4.2,2.15,4.8],target=[0,.72,0];
 c.root.traverse(m=>{
  if(!m.isMesh||!m.geometry?.attributes.position||m.material?.transparent||Array.isArray(m.material)||!m.visible)return;
  for(let o=m.parent;o&&o!==c.root;o=o.parent)if(!o.visible)return;
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,idx=g.index?.array,limit=Math.min(idx?.length??pp.count,g.drawRange.count),mat=m.material;
  const body=m===c.glbMesh||mat===c.glbMesh.material,color=body?new THREE.Color('#245aa8').convertSRGBToLinear():mat.color||new THREE.Color(.4,.4,.4),v=new THREE.Vector3(),n=new THREE.Vector3(),arr=[];
  const matrices=[];if(m.isInstancedMesh){for(let j=0;j<m.count;j++){const im=new THREE.Matrix4();m.getMatrixAt(j,im);matrices.push(m.matrixWorld.clone().multiply(im))}}else matrices.push(m.matrixWorld);
  for(const matrix of matrices){const norm=new THREE.Matrix3().getNormalMatrix(matrix);
   for(let k=0;k<limit;k+=3){const i=idx?idx[k]:k,j=idx?idx[k+1]:k+1,l=idx?idx[k+2]:k+2;if(i===j||j===l||i===l)continue;
    for(const z of [i,j,l]){v.fromBufferAttribute(pp,z).applyMatrix4(matrix);if(nn)n.fromBufferAttribute(nn,z).applyMatrix3(norm).normalize();else n.set(0,1,0);arr.push(v.x,v.y,v.z,n.x,n.y,n.z,0,0,co&&mat.vertexColors?co.getX(z):1,co&&mat.vertexColors?co.getY(z):1,co&&mat.vertexColors?co.getZ(z):1,0,0,body?1:0,0)}
   }
  }
  if(!arr.length)return;const f=folder+'/rear-'+list.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));list.push({file:f,count:arr.length/15,name:m.name||'actual geometry',basic:false,map:null,color:color.toArray(),alpha:0,normal:null,emit:null,body,specimen:'fire111'})
 });
 const fx=c.hit36.cooling105.fx110;
 const particles=(m,attributes)=>{
  const items=[];for(let i=0;i<m.count;i++){const mat=new THREE.Matrix4();m.getMatrixAt(i,mat);const o={matrix:mat.toArray()};for(const key of attributes)o[key]=m.geometry.attributes[key]?.getX(i)??0;if(m.instanceColor){const cc=new THREE.Color();m.getColorAt(i,cc);o.color=cc.toArray()}items.push(o)}
  return items
 };
 const map=fx.smoke.material.map.image;fs.writeFileSync(folder+'/smoke.rgba',Buffer.from(map.data));fs.writeFileSync(folder+'/fx.json',JSON.stringify({time:c.hit36.cooling105.fire110.age,flame:particles(fx.flame,['seed110','strength111']),smoke:particles(fx.smoke,['fireFade110']),texture:[map.width,map.height]}));
 fs.writeFileSync(folder+'/scene.json',JSON.stringify({batches:list,cams:[{i:0,from:cam,target,phase:[0,0,0,0],specimen:'fire111'}]}))
}
function phases(){
 const f={zone:'front',x:.3,age:0,duration:0,active:true,strength:1,scorch:0};a.fireProgram111(f,.07);
 assert(f.duration>170&&f.flashAt111>100);f.age=4;assert(a.fireLevels111(f)[0]>.25&&a.fireLevels111(f).slice(1).every(x=>x===0));
 f.age=40;const p=a.fireLevels111(f);assert(p[0]>.5&&p[1]>.5&&p[3]>.3);
 f.age=95;assert(a.fireLevels111(f).every(x=>x>.3),'all major zones can be involved');
 f.age=f.duration-.1;assert(Math.max(...a.fireLevels111(f))<.01);
 const ordinaryWide={zone:'front',age:0,active:true,strength:1};a.fireProgram111(ordinaryWide,.56);assert(ordinaryWide.wide111&&ordinaryWide.flashAt111<0);
 const mild={zone:'rearSide',age:0,active:true,strength:.73};a.fireProgram111(mild,.6);assert(mild.duration>120&&mild.flashAt111<0);
 const old={zone:'front',age:33,duration:33,active:false,strength:1,scorch:.5};a.fireProgram111(old);assert(!old.active&&old.flashDone111);
 const migrated={zone:'front',age:20,duration:33,active:true,strength:1,scorch:.5};a.fireProgram111(migrated);assert(migrated.active&&migrated.duration>170&&migrated.age===20)
}
phases();
(async()=>{
 vm.runInContext('Math.random=()=>.025',ctx);
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def;c.lights=[];c.wheels=[];
  ctx.car=c;ctx.selCar=id;ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.gHeightFast=()=>0;ctx.state='race';ctx.save={};ctx.track=road;c.damage=0;ctx.saveSave=()=>{};const messages=[];ctx.showMsg=v=>messages.push(v);
  if(process.env.TYRES113){
   cust.rim='#aeb5bf';c.wheels=c.glbMesh.userData.wheels.map((k,i)=>{const w=a.makeWheel(d,i<2,i%2===0,cust);w.base={x:k.xc,y:k.cyv||k.cy,z:k.cz,r:(k.rv||k.r)*1.02};w.pivot.position.set((i%2?-1:1)*k.xc,w.base.y,k.cz);w.pivot.scale.setScalar(w.base.r/d.R);c.root.add(w.pivot);return w});
   const tires=c.wheels.map(w=>w.tire113.geometry.attributes.position.array.slice()),rims=c.wheels.map(w=>w.spin.children[0].children[1].geometry.attributes.position.array.slice());
   let pops=0;ctx.audio.pop=()=>pops++;
   actualHit(c,39,.24);const r=c.hit36.cooling105,f=r.fire110;assert(f.active);
   ctx.veh.speed=ctx.veh.vx=ctx.veh.vz=0;
   let mask=0,transitions=0;
   while(f.active){
    const old=f.burst113||0;a.updateFire110(c,.08);const next=f.burst113||0;
    if(next!==old){assert((old&next)===old);assert.equal(ctx.veh.flatMask113,next);transitions++;mask=next}
    if(f.age<20)assert(!next,'unburned wheels remain intact');
   }
   assert.equal(mask,15);assert(transitions>=2&&pops===transitions);assert(a.quote37(c).rows.some(x=>x[0]==='Шины (4)'));
   c.wheels.forEach((w,i)=>{assert(w.flat113&&w.tireDrop113>0);assert(maxDiff(tires[i],w.tire113.geometry.attributes.position.array)>.03);assert.equal(maxDiff(rims[i],w.spin.children[0].children[1].geometry.attributes.position.array),0);assert(w.tire113.geometry.attributes.position.array.every(Number.isFinite))});
   const saved=JSON.parse(JSON.stringify(ctx.save.damage37[id]));assert.equal(saved.mechanical107.fire.burst113,15);
   reset(c);ctx.save={damage37:{[id]:saved}};ctx.state='menu';ctx.track=null;ctx.veh=new a.Vehicle(d);ctx.car=c;a.restore37(c);
   assert.equal(ctx.veh.flatMask113,15);assert(c.wheels.every(w=>w.flat113));const priorPops=pops;
   for(let j=0;j<90;j++)a.updateDebris(1/30);assert.equal(pops,priorPops,'no old blowout replay');
   a.repairSeparate107(c,'engine');assert.equal(ctx.veh.flatMask113,0);assert(c.wheels.every((w,i)=>!w.flat113&&maxDiff(tires[i],w.tire113.geometry.attributes.position.array)<1e-8));
   console.log(id,JSON.stringify({allFour:mask,transitions,pops,saveAndRepair:'pass',rimGeometry:'unchanged'}));a.clear36(c);scene.remove(c.root);continue;
  }
  if(process.env.TRIGGER112){
   vm.runInContext('Math.random=()=>.99',ctx);
   // Repeated gentle contacts must never advance the fictional crash meter.
   for(let i=0;i<8;i++)actualHit(c,5,.24);
   assert(!c.hit36?.cooling105?.fire110&&!c.hit36?.cooling105?.cool106?.fireMeter112);
   // A typical major game contact starts the meter even with the worst roll.
   actualHit(c,20,.24);
   let r=c.hit36.cooling105,q=r.cool106;
   assert(!r.fire110&&q.fireMeter112>0&&q.fireLimit112>1);
   const meter=q.fireMeter112,limit=q.fireLimit112,log=JSON.parse(JSON.stringify(ctx.save.damage37[id]));
   reset(c);ctx.save={damage37:{[id]:log}};ctx.state='race';ctx.track=road;ctx.veh=new a.Vehicle(d);ctx.car=c;a.restore37(c);
   r=c.hit36.cooling105;q=r.cool106;
   assert(!r.fire110&&q.fireMeter112===meter&&q.fireLimit112===limit,'meter survives save without replay ignition');
   let count=1;
   while(!r.fire110&&count<5){actualHit(c,20,.24);count++}
   assert(r.fire110?.active&&count<=4,id+' reliable accumulated gameplay trigger');
   ctx.veh.speed=ctx.veh.vx=ctx.veh.vz=0;
   for(let j=0;j<90;j++)a.updateDebris(1/30);
   assert(r.fx110?.flame.count>0&&r.fx110.smoke.count>0&&messages.some(s=>s.includes('ВОЗГОРАНИЕ')));
   a.repairSeparate107(c,'engine');assert(!r.fire110&&!r.cool106?.fireMeter112,'engine repair resets meter');
   a.repairSeparate107(c,'all');
   // Hard traffic contacts use the actual SAT collision event, not a
   // manufactured dent or a forced ignition roll.
   ctx.state='race';ctx.track=road;let trafficCount=0;
   do {sideCollision(c,40);trafficCount++;r=c.hit36.cooling105} while(!r.fire110&&trafficCount<5);
   assert(r.fire110?.active&&trafficCount<=4,id+' repeated traffic contact triggers');
   console.log(id,JSON.stringify({frontCrashes:count,trafficCrashes:trafficCount,softContacts:8,reload:'pass',visualFX:'pass'}));
   a.clear36(c);scene.remove(c.root);continue;
  }
  if(process.env.VIS_ONLY111){
   cust.rim='#aeb5bf';c.wheels=c.glbMesh.userData.wheels.map((k,i)=>{const w=a.makeWheel(d,i<2,i%2===0,cust);w.pivot.position.set((i%2?-1:1)*k.xc,k.cyv||k.cy,k.cz);w.pivot.scale.setScalar((k.rv||k.r)*1.02/d.R);c.root.add(w.pivot);return w});
   actualHit(c,39,.24);const r=c.hit36.cooling105;assert(r.fire110?.active);r.fire110.age=95;
   ctx.camera={position:new THREE.Vector3(4.2,2.15,4.8),quaternion:new THREE.Quaternion()};const view=new THREE.Matrix4().lookAt(ctx.camera.position,new THREE.Vector3(0,.72,0),new THREE.Vector3(0,1,0));ctx.camera.quaternion.setFromRotationMatrix(view);
   ctx.veh.speed=ctx.veh.vx=ctx.veh.vz=0;c.root.position.set(0,0,0);c.root.rotation.set(0,0,0);
   for(let i=0;i<100;i++)a.updateFire110(c,1/30);
   exportFire111(c);console.log('Full spread visual exported, actual flame/smoke',r.fx110.flame.count,r.fx110.smoke.count);a.clear36(c);scene.remove(c.root);continue;
  }
  if(process.env.REAR_ONLY111){
   sideCollision(c);const r=c.hit36.cooling105,f=r.fire110;assert(f?.zone==='rearSide');
   ctx.veh.speed=ctx.veh.vx=ctx.veh.vz=0;let all=false,flash=false;
   for(let i=0;i<Math.ceil((f.duration+40)/.08);i++){a.updateFire110(c,.08);all=all||a.fireLevels111(f).every(x=>x>.20);flash=flash||!!r.fx110?.flash.visible}
   assert(all&&flash&&f.flashDone111&&!f.active&&f.tail111===0&&!r.fx110&&r.cool106.fireDisabled110);
   console.log(id,'rear fire finite',f.duration,'all seven zones, one flash, residual stopped');
   a.clear36(c);scene.remove(c.root);continue;
  }
  actualHit(c,39,.24);let r=c.hit36.cooling105,f=r.fire110;assert(f?.zone==='front'&&f.active&&f.duration>170);
  ctx.veh.speed=20;ctx.veh.vx=0;ctx.veh.vz=20;ctx.veh.thr=.8;
  for(let i=0;i<90;i++){c.root.position.z+=ctx.veh.vz/30;a.updateDebris(1/30)}
  assert(r.fx110.flame.count>2&&r.fx110.smoke.count>0&&ctx.veh.engineSeized107);
  ctx.veh.vx=ctx.veh.vz=ctx.veh.speed=0;
  let maxF=0,maxS=0,maxA=0,allZones=false,flash=false,cabinSmoke=false,tireSmoke=false;
  while(f.age<Math.min(f.duration-6,f.flashAt111+2)){
   a.updateFire110(c,.08);const fx=r.fx110;
   if(f.age>45)assert(f.active,'fire must outlast the previous short timer');
   const levels=a.fireLevels111(f);allZones=allZones||levels.every(x=>x>.20);flash=flash||fx.flash.visible;
   maxF=Math.max(maxF,fx.flame.count);maxS=Math.max(maxS,fx.smoke.count);maxA=Math.max(maxA,fx.ash.count);
   cabinSmoke=cabinSmoke||fx.clouds.some(b=>b.zone===1);tireSmoke=tireSmoke||fx.clouds.some(b=>b.zone>=3)
  }
  assert(allZones&&cabinSmoke&&tireSmoke&&flash&&f.flashDone111,'full spread and optional late cinematic flare');
  assert.equal(messages.filter(x=>x.includes('ВЗРЫВ')).length,1,'flash occurs exactly once');
  assert(maxF>20&&maxF<=42&&maxS>30&&maxS<=64&&maxA>0&&maxA<=36,'bounded instanced effects');
  const marks=c.glbMesh.material.userData.fireSpread111.value;assert(marks.every(v=>v.w>.10),'all actual damage-zone marks applied');
  // Return to workshop during blaze: no active flames, finite ash/smolder.
  ctx.state='menu';ctx.track=null;ctx.gHeightFast=()=>{throw Error('garage does not query track')};
  c.root.position.set(1500,.12,1500);a.updateDebris(1/30);assert(!f.active&&f.garageDone111&&f.residual111>30&&!r.fx110.flame.visible);
  for(let i=0;i<240;i++)a.updateDebris(1/30);
  assert(r.fx110.smoke.count>0&&r.fx110.ash.count>0&&f.residual111<40,'garage shows residual grey vapor/ash');
  const before=f.residual111,log=JSON.parse(JSON.stringify(ctx.save.damage37[id]));assert(log.mechanical107.fire.flashDone111&&log.fireSpread111.length===7);
  reset(c);ctx.save={damage37:{[id]:log}};ctx.state='menu';ctx.track=null;ctx.veh=new a.Vehicle(d);ctx.car=c;a.restore37(c);
  r=c.hit36.cooling105;f=r.fire110;assert.equal(f.residual111,before);assert(f.flashDone111&&f.garageDone111&&!f.active);
  for(let i=0;i<850;i++)a.updateFire110(c,.08);
  assert(f.residual111===0&&!r.fx110&&r.cool106.fireDisabled110,'residual stops once, motor remains damaged');
  const markBefore=c.glbMesh.material.userData.fireSpread111.value.map(v=>v.w);
  a.repairSeparate107(c,'engine');assert(!ctx.veh.engineSeized107&&!c.hit36.cooling105.fire110);assert.deepEqual(c.glbMesh.material.userData.fireSpread111.value.map(v=>v.w),markBefore);
  a.repairSeparate107(c,'all');assert(!c.hit36&&c.glbMesh.material.userData.fireSpread111.value.every(v=>v.w===0));
  // Rear-side game contact starts in the rear, can propagate, and finishes
  // naturally on the track with no infinite smoke or repeating flash.
  ctx.state='race';ctx.track=road;ctx.gHeightFast=()=>0;sideCollision(c);r=c.hit36.cooling105;f=r.fire110;assert(f?.zone==='rearSide');
  ctx.veh.speed=0;ctx.veh.vx=ctx.veh.vz=0;
  for(let i=0;i<Math.ceil((f.duration+40)/.08);i++)a.updateFire110(c,.08);
  assert(!f.active&&f.tail111===0&&!r.fx110&&r.cool106.fireDisabled110,'finite track blaze and smolder');
  console.log(id,JSON.stringify({duration:f.duration,allZones,flash,maxF,maxS,maxA,residualBeforeReload:before,garageAndRepair:'pass'}));a.clear36(c);scene.remove(c.root)
 }
})().catch(e=>{console.error(e);process.exit(1)});
