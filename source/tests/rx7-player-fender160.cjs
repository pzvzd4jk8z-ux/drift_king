/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function fakeCanvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const {createCanvas,Image}=require('@napi-rs/canvas');const canvas=(w=640,h=308)=>createCanvas(w,h);
const ctx=vm.createContext({atob,TextDecoder,THREE,glowTex:()=>new THREE.Texture(),console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function interp(tab,u)','function buildGlbKit(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','function ensureRest72(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,buildCar,applyCustom,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
const instrument=code.replace(' ({CARS,buildCar',` const wrap115=(n,f)=>function(...args){const t=performance.now();try{return f(...args)}finally{console.log(n,Math.round(performance.now()-t),'ms')}};makeGlbMesh=wrap115('makeGlbMesh',makeGlbMesh);makeWheel=wrap115('makeWheel',makeWheel);buildGlbInterior=wrap115('buildGlbInterior',buildGlbInterior);bindCabinFurniture101=wrap115('bindCabinFurniture101',bindCabinFurniture101);cabinTrim101=wrap115('cabinTrim101',cabinTrim101);buildGlbKit=wrap115('buildGlbKit',buildGlbKit); ({CARS,buildCar`);const a=vm.runInContext(process.env.PROFILE115?instrument:code,ctx);
const selected=process.env.ONLY?.split(',')||Object.keys(a.CARS),corner=Number(process.env.CORNER||2),front=corner<2,sign=front?1:-1;
const idSource=n=>"source:"+n;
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
 return {pos,nor:p.attributes.NORMAL!==undefined?acc(p.attributes.NORMAL):geo.attributes.normal.array.slice(),uv:new THREE.BufferAttribute(acc(p.attributes.TEXCOORD_0),2),index,map:(()=>{const v=j.bufferViews[j.images[0].bufferView],im=new Image();im.src=bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength);const t=new THREE.Texture(im);t.encoding=THREE.sRGBEncoding;t.flipY=false;const sampler=j.samplers?.[j.textures?.[j.materials?.[p.material]?.pbrMetallicRoughness?.baseColorTexture?.index]?.sampler]||{};t.wrapS=sampler.wrapS===10497?THREE.RepeatWrapping:sampler.wrapS===33648?THREE.MirroredRepeatWrapping:THREE.ClampToEdgeWrapping;t.wrapT=sampler.wrapT===10497?THREE.RepeatWrapping:sampler.wrapT===33648?THREE.MirroredRepeatWrapping:THREE.ClampToEdgeWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.userData.source=idSource(n);return t})()}
}

const zlib=require('zlib');
const configs={body:'#254b90',rim:'#bd995d',camF:2,camR:1,offF:10,offR:15,rimStyle:'classic',finish86:'factory',caliper86:'#d11111',spokes:6,stripeCol:'#ff2d95',kitCol:'body',lip:false,skirts:false,diffu:false,ride:0,neon:'off',wide:false,wing:'stock',sillW:0,sillDrop:0,archF:0,archR:0};
let patch;ctx.fetch=async url=>{assert.equal(url,'models/rx7-fender160.bin?v=160');const a=fs.readFileSync(root+'/models/rx7-fender160.bin');return {ok:true,arrayBuffer:async()=>a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength)}};ctx.vkGzip140=async a=>new Uint8Array(zlib.gunzipSync(a));
function testGeometry(car,wide){
 const g=car.glbMesh.geometry,meta=g.userData.rx7Fender160,n=g.attributes.position.count;
 assert(meta&&meta.wide===wide,'actual player correction installed');
 assert.equal(car.glbMesh.userData.orig.length,n*3);assert.equal(car.glbMesh.userData.origNor.length,n*3);assert.equal(car.glbMesh.userData.dmg.length,n);
 assert.equal(g.userData.bumper137[0].length,n);assert.equal(g.userData.bumper137[1].length,n);assert.equal(g.userData.trunk139.length,n);
 for(const a of Object.values(g.attributes))assert.equal(a.count,n);assert(g.index.array.every(v=>v<n));
 assert.equal(car.flares38.length,4);console.log('body',wide?'wide':'stock','faces',g.index.count/3,'vertices',n,meta);
 for(let q=0;q<4;q++){
  const w=car.wheels[q],p=patch.wheels[q];w.pivot.position.y=w.base.y;
  let swept=0;
  for(const steer of q<2?[-.22,0,.22]:[0]){w.pivot.rotation.y=steer;car.root.updateMatrixWorld(true);const a=w.tire113.geometry.attributes.position;const v=new THREE.Vector3();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(w.tire113.matrixWorld);swept=Math.max(swept,Math.hypot(v.y-w.pivot.position.y,v.z-w.pivot.position.z))}}
  w.pivot.rotation.y=0;assert(Math.abs(w.base.y-p.center[0])<.0002);
  if(!wide){const mesh=car.flares38[q].parts[0],a=mesh.geometry.attributes.position,ii=mesh.geometry.index.array;assert(mesh.userData.arch160&&mesh.material[0]===car.glbMesh.material);
   let min=Infinity;for(let i=0;i<mesh.geometry.groups[0].count;i++){const j=ii[i],r=Math.hypot(a.getY(j)-w.base.y,a.getZ(j)-w.base.z);min=Math.min(min,r)}
   assert(min-swept>.020,'actual cambered/steered tire contact '+q+' gap '+(min-swept));console.log('wheel',q,'actual swept',swept.toFixed(5),'arch min',min.toFixed(5),'clearance',(min-swept).toFixed(5));
   const liner=mesh.geometry.groups[1],R=car.def.R,hw=w.hw,maxRadius=y=>y<=hw*.4?R:y<=hw*.8?R-.008*(y-hw*.4)/(hw*.4):R-.008-.027*(y-hw*.8)/(hw*.2);
   let count=0,minGap=Infinity,hits=0;
   for(const steer of q<2?[-.22,0,.22]:[0]){w.pivot.rotation.y=steer;car.root.updateMatrixWorld(true);const inv=w.tire113.matrixWorld.clone().invert();
    for(let i=liner.start;i<liner.start+liner.count;i+=3){const v3=Array.from({length:3},(_,k)=>new THREE.Vector3().fromBufferAttribute(a,ii[i+k]).applyMatrix4(mesh.matrixWorld));
     for(let j=0;j<=5;j++)for(let k=0;k<=5-j;k++){const v=new THREE.Vector3().addScaledVector(v3[0],j/5).addScaledVector(v3[1],k/5).addScaledVector(v3[2],(5-j-k)/5).applyMatrix4(inv),ax=Math.abs(v.y),r=Math.hypot(v.x,v.z);if(ax<=hw){const gap=(r-maxRadius(ax))*w.pivot.scale.x;minGap=Math.min(minGap,gap);if(r>R-.11&&gap<-.001)hits++}count++}
    }
   }w.pivot.rotation.y=0;assert.equal(hits,0,'inner return intersects actual tyre');assert(minGap>.012,'inner return tyre safety gap');console.log('wheel',q,'liner probes',count,'inner clearance',minGap.toFixed(5));
  }else assert(car.flares38[q].wd,'wide adjustable flare retained');
 }
}
function exportMesh(car,mesh,mat,indices,tag,batches,out){const p=mesh.geometry.attributes.position,n=mesh.geometry.attributes.normal,uv=mesh.geometry.attributes.uv,v=new THREE.Vector3(),nv=new THREE.Vector3(),nm=new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld),arr=[];for(const i of indices){v.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);nv.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();arr.push(v.x,v.y,v.z,nv.x,nv.y,nv.z,uv?uv.getX(i):0,uv?uv.getY(i):0,1,1,1,0,0,0,0)}const file=out+'/'+batches.length+'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(arr).buffer));batches.push({file,count:arr.length/15,name:tag,basic:false,map:null,color:mat,alpha:0,normal:null,emit:null,specimen:'rx7'})}
function preview(car,out){
 fs.mkdirSync(out,{recursive:true});car.root.updateMatrixWorld(true);const batches=[],gm=car.glbMesh,paint=[.0185,.07036,.27889];
 exportMesh(car,gm,paint,gm.geometry.index.array,'corrected body',batches,out);
 for(const f of car.flares38){const m=f.parts[0],g=m.geometry,ii=g.index.array;for(const q of g.groups)exportMesh(car,m,q.materialIndex===0?paint:[.02,.02,.02],ii.subarray(q.start,q.start+q.count),m.name,batches,out)}
 for(const w of car.wheels){const g=w.tire113.geometry;exportMesh(car,w.tire113,[.018,.018,.018],g.index.array,'real mounted tire',batches,out)}
 const cams=[[3.2,2.4,3.8],[-3.2,2.4,3.8],[3.2,2.4,-3.8],[-3.2,2.4,-3.8],[4.3,2.9,.85],[-4.3,2.9,-.85]].map(from=>({from,target:[0,.60,0],fov:48,specimen:'rx7'}));
 fs.writeFileSync(out+'/scene.json',JSON.stringify({batches,cams}))
}
(async()=>{
 patch=await vm.runInContext('loadRx7Fender160()',ctx);assert(patch&&patch.meshes.length===5);
 assets.rx7=await glb('rx7');const d=a.CARS.rx7;Object.assign(cust,configs);
 ctx.veh=new a.Vehicle(d);ctx.selCar='rx7';ctx.save={};ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';
 let c=a.buildCar(d,cust);ctx.car=c;scene.add(c.root);a.applyCustom(c,cust);a.restore37(c);testGeometry(c,false);
 if(process.env.OUT)preview(c,process.env.OUT);
 // Impact/restore use the existing complete player damage and attachment system.
 const rest=c.glbMesh.userData.orig.slice(),arch=c.flares38[0].parts[0],restArch=arch.geometry.attributes.position.array.slice(),pt=new THREE.Vector3(.84,.68,1.30),dir=new THREE.Vector3(-1,0,-.1).normalize();pt.half95=.26;
 a.impact36(c,pt,dir,8,0);a.record37(c,pt,dir,8,0);a.flushAttach72(c);
 const maxDelta=(x,y)=>x.reduce((s,v,i)=>Math.max(s,Math.abs(v-y[i])),0);
 const deform=maxDelta(c.glbMesh.geometry.attributes.position.array,rest),archDeform=maxDelta(arch.geometry.attributes.position.array,restArch);
 console.log('actual damage body',deform,'arch',archDeform);assert(deform>.005&&archDeform>.005,'formed metal deforms with collision');
 a.repairCar(c);assert(maxDelta(c.glbMesh.geometry.attributes.position.array,rest)<1e-6);assert(maxDelta(arch.geometry.attributes.position.array,restArch)<1e-6,'formed arch repair restores original shape');
 scene.remove(c.root);
 if(!process.env.STOCK_ONLY){
  Object.assign(cust,configs,{wide:'bolt',wing:'gt'});c=a.buildCar(d,cust);ctx.car=c;scene.add(c.root);a.applyCustom(c,cust);testGeometry(c,true);
  const flare=c.flares38[0].parts.find(m=>m.name.startsWith('Adjustable wide arch')),p=flare.geometry.attributes.position,k=22*10,x=p.getX(k);cust.archF+=40;c.arch28.forEach(f=>f());assert(p.getX(k)>x+.025,'wide arch slider retained');console.log('wide slider +40',p.getX(k)-x);
 }
 console.log('RX7 player fender V160 PASS')
})().catch(e=>{console.error(e);process.exit(1)});
