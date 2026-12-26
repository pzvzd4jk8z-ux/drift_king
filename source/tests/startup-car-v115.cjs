/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,glowTex:()=>new THREE.Texture(),console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function interp(tab,u)','function buildGlbKit(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','function ensureRest72(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,buildCar,applyCustom,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
const instrument=code.replace(' ({CARS,buildCar',` const wrap115=(n,f)=>function(...args){const t=performance.now();try{return f(...args)}finally{console.log(n,Math.round(performance.now()-t),'ms')}};makeGlbMesh=wrap115('makeGlbMesh',makeGlbMesh);makeWheel=wrap115('makeWheel',makeWheel);buildGlbInterior=wrap115('buildGlbInterior',buildGlbInterior);bindCabinFurniture101=wrap115('bindCabinFurniture101',bindCabinFurniture101);cabinTrim101=wrap115('cabinTrim101',cabinTrim101);buildGlbKit=wrap115('buildGlbKit',buildGlbKit); ({CARS,buildCar`);const a=vm.runInContext(process.env.PROFILE115?instrument:code,ctx);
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

(async()=>{for(const id of (process.env.ONLY?.split(',')||['s15'])){
 assets[id]=await glb(id);const def=a.CARS[id];Object.assign(cust,{body:def.defColor,rim:'#c9ced4',camF:2,camR:1,offF:10,offR:15,rimStyle:'classic',finish86:'factory',caliper86:'#d11111',spokes:6,stripeCol:'#ff2d95',kitCol:'body',lip:false,skirts:false,diffu:false,ride:2,neon:'off'});ctx.veh=new a.Vehicle(def);ctx.selCar=id;ctx.save={};ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';
 const t=performance.now();const c=a.buildCar(def,cust);ctx.car=c;scene.add(c.root);a.applyCustom(c,cust);a.restore37(c);c.root.updateMatrixWorld(true);assert(c.glbCabin&&c.inter&&!c.inter.visible);assert(c.wheels.length===4);
 if(process.env.TUB137){
  ctx.state='race';ctx.veh={vx:0,vz:-11,speed:11,vf:-11,axF:0,ayF:0};ctx.save={};
  const tub=c.glbCabin.children.find(m=>m.userData.tub137);assert(tub);
  const old=tub.geometry.attributes.position.array.slice();
  const point=new THREE.Vector3(def.W*.43,.29,-def.L*.48),dir=new THREE.Vector3(-.72,0,.69).normalize();point.half95=.26;
  for(let i=0;i<2;i++)a.impact36(c,point,dir,18,0);a.flushAttach72(c);
  const r=c.hit36.attach72.get(tub);assert(r,'closed interior wheelhouse uses shared field');let max=0,ny=0,nz=0,n=0;
  for(let j=0;j<r.body.length;j+=3)if(r.body[j]>.30&&r.body[j+1]<.65&&r.body[j+2]<-def.L*.5+1.30){n++;max=Math.max(max,Math.abs(r.delta[j]));ny=Math.max(ny,Math.abs(r.delta[j+1]));nz=Math.max(nz,Math.abs(r.delta[j+2]))}
  assert(n>30&&max>.025&&ny>.01&&nz>.025,id+' inner liner three-axis displacement');a.clear36(c);assert(tub.geometry.attributes.position.array.every((v,i)=>v===old[i]),id+' liner repair');
  console.log(id,'rear fitted tub',n,max.toFixed(3),ny.toFixed(3),nz.toFixed(3));
 }
 if(process.env.RETURN138){
  ctx.state='race';ctx.veh={vx:0,vz:-11,speed:11,vf:-11,axF:0,ayF:0};ctx.save={};
  const point=new THREE.Vector3(def.W*.34,.34,-def.L*.5),dir=new THREE.Vector3(0,0,1);point.half95=.26;
  const hit=v=>{a.impact36(c,point,dir,v,0);a.record37(c,point,dir,v,0);a.flushAttach72(c)};
  hit(11);const p=c.hit36.parts[1];assert.equal(p.stage,2);
  assert.equal(p.returns138.length,2);
  const rec=p.returns138[1].record,old=rec.m.geometry.attributes.position.array.slice();
  hit(4);assert.equal(p.stage,2);
  assert(rec.m.geometry.attributes.position.array.some((v,i)=>Math.abs(v-old[i])>.004),id+' dangling return takes further impact');
  const g=p.sheet99.geometry,skin=g.attributes.position.array,rest=g.attributes.aRest72.array;
  for(const {record:r,anchors,cols} of p.returns138)for(let row=0;row<anchors.length;row++){
   const link=anchors[row];if(!link.length)continue;
   const i=row*cols*3,arr=r.m.geometry.attributes.position.array;
   for(let axis=0;axis<3;axis++){
    const expected=link.reduce((sum,[k,w])=>sum+(skin[k+axis]-rest[k+axis])*w,0);
    assert(Math.abs(arr[i+axis]-r.rest[i+axis]-expected)<1e-6,id+' rim follows actual bumper skin');
   }
  }
  ctx.veh.speed=20;a.animate36(c,.033,20);assert(p.node.rotation.z!==0);
  assert(p.returns138.every(r=>r.item.parent===p.node));
  hit(11);assert.equal(p.stage,3);
  assert(p.returns138.every(r=>r.item.parent===p.node&&!a.belongs72(c,r.item)));
  // Save log reload through real garage route on a fresh instance.
  const log=ctx.save.damage37[id];assert.equal(log.hits.length,3);
  a.clear36(c);scene.remove(c.root);
  ctx.state='menu';ctx.veh=new a.Vehicle(def);const rebuilt=a.buildCar(def,cust);ctx.car=rebuilt;scene.add(rebuilt.root);a.applyCustom(rebuilt,cust);a.restore37(rebuilt);
  const off=rebuilt.hit36.parts[1];assert.equal(off.stage,3);assert.equal(off.node.visible,false);
  assert(off.returns138.every(r=>r.item.parent===off.node),id+' garage does not recreate fallen panels');
  assert(rebuilt.hit36.rear109.group.parent===rebuilt.bodyG);
  a.clear36(rebuilt);assert(!rebuilt.hit36);console.log(id,'rear return staged impact, skin-following rim, shared debris, garage replay passed');
 }
 console.log(id,'real buildCar/applyCustom/restore37 passed',Math.round(performance.now()-t),'ms');
}})().catch(e=>{console.error(e);process.exit(1)});
