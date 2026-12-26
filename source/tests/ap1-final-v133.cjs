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

const OUT=process.env.OUT;
function dump(c){
 fs.mkdirSync(OUT,{recursive:true});const data={batches:[],cams:[]},body=c.glbMesh;
 c.root.updateMatrixWorld(true);
 c.root.traverse(m=>{
  if(!m.isMesh||!m.geometry?.attributes.position||m.isInstancedMesh)return;
  for(let o=m;o;o=o.parent)if(!o.visible)return;
  const g=m.geometry,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index,groups=g.groups.length?g.groups:[{start:0,count:I?I.count:P.count,materialIndex:0}];
  const normalMatrix=new THREE.Matrix3().getNormalMatrix(m.matrixWorld),v=new THREE.Vector3(),n=new THREE.Vector3(),s=new THREE.Vector3();
  for(const group of groups){
   const mat=Array.isArray(m.material)?m.material[group.materialIndex]:m.material;
   if(!mat||!mat.visible||mat.transparent&&mat.opacity<.65)continue;
   const bodyPaint=mat===body.material||mat===c.partMat,arr=[];
   const color=bodyPaint?[.52,.115,.085]:mat.color?mat.color.toArray():[.2,.2,.2];
   const start=Math.max(group.start,g.drawRange.start),end=Math.min(group.start+group.count,g.drawRange.start+g.drawRange.count,I?I.count:P.count);
   for(let j=start;j+2<end;j+=3){
    const ids=[0,1,2].map(k=>I?I.getX(j+k):j+k);
    if(m===body){const x=ids.reduce((v,k)=>v+P.getX(k),0)/3,y=ids.reduce((v,k)=>v+P.getY(k),0)/3,z=ids.reduce((v,k)=>v+P.getZ(k),0)/3;
     if(z< -1.69&&Math.abs(x)<.548&&y<.735&&y>.283)continue;
     if(Math.abs(x)>.535&&Math.abs(x)<Math.min(.680,.645+.19*(y-.25))&&y>.242&&y<.34&&z< -1.71)continue;
     if(Math.abs(x)>.55&&y<.277&&z< -1.60&&y>.14)continue;
    }
    for(const k of ids){v.fromBufferAttribute(P,k).applyMatrix4(m.matrixWorld);if(N)n.fromBufferAttribute(N,k).applyMatrix3(normalMatrix).normalize();else n.set(0,1,0);let tint=[1,1,1];
     if(m===body){const y=P.getY(k),z=P.getZ(k),x=Math.abs(P.getX(k)),e=g.attributes.aExt?.getX(k)||0;
      if(x>.63&&Math.abs(z+.495)<.125&&Math.abs(y-.840)<.045){const h=Math.hypot(Math.max(0,Math.abs(z+.495)-.069),y-.840)-.025;if(e>1.3)tint=[.75,3.2,4.0];else if(e<1.12&&h<-.002)tint=[.24,.27,.30]}
     }
     arr.push(v.x,v.y,v.z,n.x,n.y,n.z,U?U.getX(k):0,U?U.getY(k):0,...tint,0,0,0,0)}
   }
   if(!arr.length)continue;
   const file=OUT+'/'+data.batches.length+'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(arr).buffer));data.batches.push({file,count:arr.length/15,name:m.name||'actual geometry',color,basic:!!mat.isMeshBasicMaterial,map:null,alpha:0,normal:null,emit:null,specimen:c.def.id})
  }
 });
 const cams=[[[0,.40,-3.3],[0,.48,-1.80]],[[2.9,.61,1.93],[.5,.57,.60]],[[-2.8,.61,1.93],[-.50,.57,.60]],[[2.9,.83,-.25],[.5,.63,-.25]],[[-2.9,.83,-.25],[-.5,.63,-.25]],[[2.0,.38,-2.67],[.52,.44,-1.62]],[[-2.0,.38,-2.67],[-.52,.44,-1.62]]];
 data.cams=cams.map(([from,target],i)=>({from,target,i,phase:[0,0,0,0],specimen:c.def.id}));fs.writeFileSync(OUT+'/scene.json',JSON.stringify(data));
 const p=body.geometry.attributes.position.array,n=body.geometry.attributes.normal.array,I=body.geometry.index.array;console.log('AP1 panel',body.geometry.userData.panel133,'vertices',p.length/3,'triangles',I.length/3);
 fs.writeFileSync(OUT+'/verts.bin',Buffer.from(p.buffer));fs.writeFileSync(OUT+'/norms.bin',Buffer.from(n.buffer));fs.writeFileSync(OUT+'/indices.bin',Buffer.from(Uint32Array.from(I).buffer));fs.writeFileSync(OUT+'/wheels.json',JSON.stringify(body.userData.wheels))
}
(async()=>{for(const id of (process.env.ONLY?.split(',')||['s2000'])){
 assets[id]=await glb(id);const def=a.CARS[id];Object.assign(cust,{body:def.defColor,rim:'#c9ced4',camF:2,camR:1,offF:10,offR:15,rimStyle:'classic',finish86:'factory',caliper86:'#d11111',spokes:6,stripeCol:'#ff2d95',kitCol:'body',lip:false,skirts:false,diffu:false,ride:2,neon:'off'});ctx.veh=new a.Vehicle(def);ctx.selCar=id;ctx.save={};ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';
 const t=performance.now();const c=a.buildCar(def,cust);ctx.car=c;scene.add(c.root);a.applyCustom(c,cust);a.restore37(c);c.root.updateMatrixWorld(true);assert(c.glbCabin&&c.inter&&!c.inter.visible);assert(c.wheels.length===4);if(id==='s2000'&&c.glbMesh.geometry.userData.panel133){const g=c.glbMesh.geometry,p=g.attributes.position,e=g.attributes.aExt;const handles=[0,0],locks=[0,0];for(let i=0;i<p.count;i++){if(Math.abs(e.getX(i)-1.24)<.001)handles[p.getX(i)>0?0:1]++;if(Math.abs(e.getX(i)-1.36)<.001)locks[p.getX(i)>0?0:1]++}assert.deepEqual(handles,[41,41]);assert.deepEqual(locks,[41,41]);}
 if(OUT)dump(c);console.log(id,'real buildCar/applyCustom/restore37 passed',Math.round(performance.now()-t),'ms');
}})().catch(e=>{console.error(e);process.exit(1)});
