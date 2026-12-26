/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE106||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function makeWheel(','// ---------- салон (вид от первого лица) ----------')+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function paintCar(','function applyCustom(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+chunk('function quote37(','function doReset(')+chunk('function updateDebris(','// эффекты шин, дым, выхлоп')+`
 ({vaporHull108,vaporLid108,vaporClear108,vaporSurface108,vaporExit108,mechanicalSnapshot107,mechanicalDamage107,mechanicalRestore107,repairSeparate107,quote37,buildRadiator105,coolantThermal106:typeof coolantThermal106==='undefined'?null:coolantThermal106,updateDebris,coolingState105:typeof coolingState105==='undefined'?null:coolingState105,updateCoolant105:typeof updateCoolant105==='undefined'?null:updateCoolant105,radPoint105:typeof radPoint105==='undefined'?null:radPoint105,CARS,deck29,deckY29,profile27,stressSpoiler104,frontCarrier104,bindWindow104,followWindow104,makeWheel,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,frontLinks102,syncFront102,stressDoor102,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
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

// Compare the previous abrupt film exhaustion with the current gradual taper.
function lifecycle(){
 const q={main:.92,film:.02,reserve:.06,temp:90,wear:0,seized:false},holes=[{severity:.8}];
 let first=-1,seize=-1,empty=-1,lastVapor=0,largestChange=0,previous=0;
 for(let i=0;i<18000;i++){
  const t=a.coolantThermal106(q,holes,.02,true,26,.95,.9),time=i*.02;
  if(t.steam>.02&&first<0)first=time;
  if(q.main===0&&empty<0)empty=time;
  if(q.seized&&seize<0)seize=time;
  if(t.steam>.02)lastVapor=time;
  largestChange=Math.max(largestChange,Math.abs(t.steam-previous));previous=t.steam;
 }
 assert(first>0&&empty>first&&lastVapor>empty+18&&seize>empty&&largestChange<.015);
 assert(q.main===0&&q.reserve===.06&&q.film>=0&&q.seized);
 console.log('finite lifecycle',JSON.stringify({first,empty,seize,lastVapor,largestChange,film:q.film}));
}
lifecycle();
(async()=>{
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def;
  ctx.car=c;ctx.selCar=id;ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.showMsg=()=>{};ctx.gHeightFast=()=>0;ctx.state='race';ctx.save={};ctx.track=road;c.damage=0;ctx.saveSave=()=>{};
  actualHit(c,21,.28);let r=c.hit36.cooling105;assert(r.holes.length&&r.dents.length);
  const q=r.cool106;q.main=0;q.temp=138;q.film=.02;q.wear=.1;
  const initialHull=a.vaporHull108(c);initialHull.bayFloor109=r.profile.cy+r.profile.height*.5-.045;
  c.bodyG.updateWorldMatrix(true,false);const inv0=c.bodyG.matrixWorld.clone().invert();
  initialHull.open109=false;const closed=a.vaporExit108(c,r,initialHull,null,.5,c.bodyG.matrixWorld).applyMatrix4(inv0);
  initialHull.open109=true;const opened=a.vaporExit108(c,r,initialHull,null,.5,c.bodyG.matrixWorld).applyMatrix4(inv0);
  assert(Math.abs(opened.x)<Math.abs(closed.x)&&opened.z<closed.z-.05,id+' detached hood vapor must originate inside open engine bay');

  let observed=0,largest=0,clipped=0,activeFrames=0;
  ctx.veh.speed=30;ctx.veh.thr=.8;ctx.veh.rpm=d.redline*.8;
  // Real car hull, animated hinge, steering and pitch while moving. Rendered
  // matrices and alpha come from updateCoolant105, not a synthetic emitter.
  const dt=1/30;
  for(let i=0;i<180;i++){
   const yaw=.20*Math.sin(i*.012),vx=30*Math.sin(yaw),vz=30*Math.cos(yaw);
   c.root.rotation.set(.03*Math.sin(i*.05),yaw,.025*Math.sin(i*.08));c.bodyG.rotation.z=.015*Math.sin(i*.07);
   c.root.position.x+=vx*dt;c.root.position.z+=vz*dt;ctx.veh.vx=vx;ctx.veh.vz=vz;
   a.animate36(c,dt,30);a.updateCoolant105(c,dt);
   const fx=r.fx;if(!fx)continue;
   const hull=a.vaporHull108(c),lid=a.vaporLid108(c,hull),inv=c.bodyG.matrixWorld.clone().invert();
   if(fx.steam.count)activeFrames++;
   largest=Math.max(largest,fx.steam.count);
   for(const b of fx.clouds){
    const p=b.p.clone().applyMatrix4(inv),rad=(b.size+.23*b.age)*.82,clear=a.vaporClear108(hull,lid,p,rad);
    observed++;if(Number.isFinite(clear)&&p.y<clear-1e-5)clipped++;
    if(process.env.STRICT108&&i%30===0){
     const positions=c.glbMesh.geometry.attributes.position.array,rest=c.glbMesh.userData.orig,pr=hull.pr;
     for(let j=0;j<positions.length;j+=3){const dx=positions[j]-p.x,dz=positions[j+2]-p.z;
      if(Math.abs(dx)>rad||Math.abs(dz)>rad)continue;
      if(hull.open109&&rest[j+2]>pr.start&&rest[j+2]<pr.end-pr.arc*rest[j]**2&&Math.abs(rest[j])<pr.width(rest[j+2])&&rest[j+1]>.28)continue;
      const dy=positions[j+1]-p.y;
      assert(dx*dx+dy*dy+dz*dz>=rad*rad-.00001,'actual mesh vertex inside rendered particle sphere')
     }
    }
   }
   for(let j=0;j<fx.steam.count;j++){let v=fx.steam.geometry.attributes.vaporFade108.getX(j);assert(Number.isFinite(v)&&v>=0&&v<=1)}
  }
  assert(largest>=8&&largest<=36&&activeFrames>150&&observed>100&&clipped===0,id+' rendered plume path '+[largest,observed,clipped]);
  // Coolant has run out. Heat-smoke stays faint during severe overheat and
  // gradually ceases; do not generate more liquid nor refill the tank.
  q.main=q.film=0;const reserve=q.reserve;
  let min=1;
  for(let i=0;i<150;i++){a.updateCoolant105(c,dt);min=Math.min(min,r.fx.vapor108)}
  assert(q.main===0&&q.film===0&&q.reserve===reserve&&min>0&&r.fx.vapor108<.55);
  console.log(id,JSON.stringify({observed,clipped,peakParticles:largest,activeFrames,afterDry:r.fx.vapor108}));
  a.clear36(c);scene.remove(c.root);
 }
})().catch(e=>{console.error(e);process.exit(1)});
