/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,glowTex:()=>new THREE.Texture(),console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function interp(tab,u)','function buildGlbKit(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','function ensureRest72(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,dashLower123,lowerEdge,buildCar,applyCustom,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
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


const out=process.env.OUT;
(async()=>{const id='rx7';assets[id]=await glb(id);const def=a.CARS[id];Object.assign(cust,{body:def.defColor,rim:'#c9ced4',camF:2,camR:1,offF:10,offR:15,rimStyle:'classic',finish86:'factory',caliper86:'#d11111',spokes:6,stripeCol:'#ff2d95',kitCol:'body',lip:false,skirts:false,diffu:false,ride:2,neon:'off'});
 ctx.veh=new a.Vehicle(def);ctx.selCar=id;ctx.save={};ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';
 const c=a.buildCar(def,cust);ctx.car=c;scene.add(c.root);a.applyCustom(c,cust);a.restore37(c);c.root.updateMatrixWorld(true);assert(c.glbCabin&&c.inter&&!c.inter.visible);assert(c.wheels.length===4);
 const body=c.glbMesh,seal=[],dash=[];c.root.traverse(m=>{if(m.name==='FD · inner seal')seal.push(m);if(/Dash upper/.test(m.name))dash.push(m)});const targets=[...seal,...dash];assert(seal.length&&dash.length);
 if(process.env.CHECK160){const stats=body.geometry.userData.rx7Cowl160;assert(stats&&stats.count>150&&stats.maxDrop>.025&&stats.maxDrop<.083,'local cowl settlement');
  assert.deepEqual(body.userData.orig,body.geometry.attributes.position.array,'deformation rest coordinates updated after cowl');
  const native=c.glbGlass.children.find(m=>m.name==='GLB · апертуры');assert(native&&native.geometry.attributes.position===body.geometry.attributes.position&&native.geometry.index.count>1000,'original glass coverage and topology retained');
  const blades=[],arms=[],sails=[],waists=[];c.root.traverse(m=>{if(m.name==='FD160 slim parked wiper blade')blades.push(m);if(m.name==='FD160 low wiper arm')arms.push(m);if(m.name.startsWith('Deformable door mirror sail'))sails.push(m);if(/Deformable cabin door card waist|Deformable door window felt seal/.test(m.name))waists.push(m)});
  assert.equal(blades.length,2);assert.equal(arms.length,2);assert.equal(sails.length,2);
  for(const m of sails){const b=new THREE.Box3().setFromObject(m);assert(b.max.z<=.5152&&b.max.y<.875,'mirror sail tucked inside A-pillar')}
  for(const m of waists){const b=new THREE.Box3().setFromObject(m);assert(b.max.z<.525,'door lining and felt no longer cross A-pillar foot')}
  console.log('FD160 local cowl settlement and retained native glass, two slim wipers, recessed deformable door sails:',stats)
  if(process.env.REBUILD160){
   const rest=body.geometry.attributes.position.array.slice(),orig=body.userData.orig.slice();
   ctx.state='race';ctx.veh={vx:0,vz:12,speed:12,vf:12,axF:0,ayF:0};
   const hit=new THREE.Vector3(.08,.70,def.L*.49);hit.half95=.26;a.impact36(c,hit,new THREE.Vector3(0,0,-1),18,0);a.flushAttach72(c);
   assert(body.geometry.attributes.position.array.some((v,i)=>Math.abs(v-rest[i])>.002),'front impact still deforms corrected body');
   a.repairCar(c);assert(body.geometry.attributes.position.array.every((v,i)=>Math.abs(v-orig[i])<1e-6),'repair restores corrected cowl, not old strip');
   ctx.state='menu';ctx.veh=new a.Vehicle(def);const rebuilt=a.buildCar(def,cust);ctx.car=rebuilt;scene.add(rebuilt.root);a.applyCustom(rebuilt,cust);a.restore37(rebuilt);rebuilt.root.updateMatrixWorld(true);
   assert(rebuilt.glbMesh.geometry.attributes.position.array.every((v,i)=>Math.abs(v-orig[i])<1e-6),'same corrected shell on cached garage rebuild');
   const fresh=[];rebuilt.root.traverse(m=>{if(m.name==='FD160 slim parked wiper blade')fresh.push(m)});assert.equal(fresh.length,2,'no duplicated wipers on rebuild');
   console.log('FD160 front impact, exact repair and cached full garage rebuild without duplicated wipers PASS')
  }

 }

 function bounds(m){const b=new THREE.Box3().setFromObject(m);return {min:b.min.toArray(),max:b.max.toArray()}}
 console.log('RX7 player build',targets.map(m=>[m.name,bounds(m)]));
 const ray=new THREE.Raycaster(),p=new THREE.Vector3();let samples=[];
 for(const m of targets){const attr=m.geometry.attributes.position;const above=[];for(let i=0;i<attr.count;i+=8){p.fromBufferAttribute(attr,i).applyMatrix4(m.matrixWorld);if(p.z<.48||p.z>.85||Math.abs(p.x)>.62)continue;
 ray.set(new THREE.Vector3(p.x,1.8,p.z),new THREE.Vector3(0,-1,0));const h=ray.intersectObject(body,false)[0];if(h)above.push({x:p.x,y:p.y,z:p.z,gap:p.y-h.point.y,i})}
 above.sort((a,b)=>b.gap-a.gap);samples.push({mesh:m.name,count:above.length,over:above.filter(q=>q.gap>.002).length,max:above[0],top10:above.slice(0,10)});}
 console.log('Raised geometry over actual scanned shell',JSON.stringify(samples));
 if(out){fs.mkdirSync(out,{recursive:true});const data={batches:[],cams:[]},raw=fs.readFileSync(root+'/models/rx7.glb'),len=raw.readUInt32LE(12),j=JSON.parse(raw.slice(20,20+len)),bin=raw.subarray(28+len),bv=j.bufferViews[j.images[0].bufferView],tex=out+'/rx7-texture.jpg';fs.writeFileSync(tex,bin.subarray(bv.byteOffset||0,(bv.byteOffset||0)+bv.byteLength));
 for(const specimen of ['normal','identified','no-fd-seal','shell-only'])c.root.traverse(m=>{if(!m.isMesh||!m.geometry?.attributes.position||m.isInstancedMesh)return;for(let p=m;p;p=p.parent)if(!p.visible)return;if(specimen==='no-fd-seal'&&seal.includes(m)||specimen==='shell-only'&&m!==body)return;
 const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,uv=g.attributes.uv,idx=g.index?.array,limit=idx?.length||pp.count;
 const mats=Array.isArray(m.material)?m.material:[m.material],sections=Array.isArray(m.material)&&g.groups.length?g.groups:[{start:0,count:limit,materialIndex:0}];const norm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld),p=new THREE.Vector3(),n=new THREE.Vector3();
 for(const matIdx of new Set(sections.map(s=>s.materialIndex))){const mat=mats[matIdx],arr=[];if(!mat||!mat.visible||mat.transparent&&mat.opacity<.65||m.name==='GLB · апертуры')continue;
 const sh={uniforms:{},vertexShader:'',fragmentShader:''};mat.onBeforeCompile(sh);
 let color=m===body?[1,1,1]:sh.uniforms.uBodyCol?.value?.toArray()||mat.color?.toArray()||[.18,.18,.18];if(specimen==='identified'){if(seal.includes(m))color=[1,.02,.8];else if(dash.includes(m))color=m.name.includes('seal')?[.1,1,.1]:[.02,.75,1]}
 for(const sec of sections.filter(s=>s.materialIndex===matIdx)){const start=Math.max(sec.start,g.drawRange.start),end=Math.min(sec.start+sec.count,g.drawRange.start+g.drawRange.count,limit);
 for(let k=start;k<end;k++){const i=idx?idx[k]:k;p.fromBufferAttribute(pp,i).applyMatrix4(m.matrixWorld);if(nn)n.fromBufferAttribute(nn,i).applyMatrix3(norm).normalize();else n.set(0,1,0);arr.push(p.x,p.y,p.z,n.x,n.y,n.z,uv?uv.getX(i):0,uv?uv.getY(i):0,co&&mat.vertexColors&&m!==body?co.getX(i):1,co&&mat.vertexColors&&m!==body?co.getY(i):1,co&&mat.vertexColors&&m!==body?co.getZ(i):1,0,0,0,0)}}
 if(!arr.length)continue;const file=out+'/part-'+data.batches.length+'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(arr).buffer));data.batches.push({file,count:arr.length/15,name:m.name||'body',basic:false,map:m===body?{file:tex,flip:false,clampS:true}:null,color,alpha:0,normal:null,emit:null,specimen});
 }});
 for(const specimen of ['normal','identified','no-fd-seal','shell-only'])for(const from of [[.85,1.28,1.65],[1.30,1.02,1.08],[.02,1.75,1.45]])data.cams.push({from,target:[0,.83,.68],phase:[0,0,0,0],specimen});fs.writeFileSync(out+'/scene.json',JSON.stringify(data));fs.writeFileSync(out+'/samples.json',JSON.stringify(samples))}
 console.log('Actual RX7 player GLB/buildCar/applyCustom/restore37 passed');
})().catch(e=>{console.error(e);process.exit(1)});
