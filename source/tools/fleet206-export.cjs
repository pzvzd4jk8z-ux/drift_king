/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function fakeCanvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const {createCanvas,Image}=require('@napi-rs/canvas');const canvas=(w=640,h=308)=>createCanvas(w,h);
const ctx=vm.createContext({THREE,atob,TextDecoder,TextEncoder,glowTex:()=>new THREE.Texture(),console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function interp(tab,u)','function buildGlbKit(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','function ensureRest72(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,buildCar,applyCustom,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
const instrument=code.replace(' ({CARS,buildCar',` const wrap115=(n,f)=>function(...args){const t=performance.now();try{return f(...args)}finally{console.log(n,Math.round(performance.now()-t),'ms')}};makeGlbMesh=wrap115('makeGlbMesh',makeGlbMesh);makeWheel=wrap115('makeWheel',makeWheel);buildGlbInterior=wrap115('buildGlbInterior',buildGlbInterior);bindCabinFurniture101=wrap115('bindCabinFurniture101',bindCabinFurniture101);cabinTrim101=wrap115('cabinTrim101',cabinTrim101);buildGlbKit=wrap115('buildGlbKit',buildGlbKit); ({CARS,buildCar`);vm.runInContext(fs.readFileSync(root+'/panels179.js','utf8'),ctx);const a=vm.runInContext(process.env.PROFILE115?instrument:code,ctx);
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
const OUT=process.env.OUT||'/tmp/fleet178-geo';fs.mkdirSync(OUT,{recursive:true});
const b64=x=>Buffer.from(x.buffer,x.byteOffset,x.byteLength).toString('base64');
async function renderSource(id){
 let def=a.CARS[id];Object.assign(cust,{body:def.defColor,rim:'#c9ced4',camF:.5,camR:.8,offF:0,offR:0,rimStyle:'classic',finish86:'factory',caliper86:'#d11111',spokes:5,stripeCol:'#ff2d95',kitCol:'body',lip:false,skirts:false,diffu:false,ride:0,neon:'off',wide:false,wing:'stock',sillW:0,sillDrop:0,archF:0,archR:0});
 if(id==='p930'){const source=require('../tests/porsche148-asset.cjs')(THREE,OUT+'/porsche');for(const m of source)for(const k of ['map','normalMap'])if(m.material[k]){const t=m.material[k];if(!t.image){const im=new Image();im.src=fs.readFileSync(t.userData.sourceFile);t.image=im;}t.encoding=k==='map'?THREE.sRGBEncoding:THREE.LinearEncoding}ctx.porscheSource148=source;Object.assign(cust,{rimStyle:'mn_bbs_lm',rim:'#c6a45e',porscheKit146:true,porscheWing146:true,porscheValance146:true});}
 else {assets[id]=await glb(id);const raw=fs.readFileSync(root+'/models/'+id+'.glb'),len=raw.readUInt32LE(12),j=JSON.parse(raw.slice(20,20+len)),bin=raw.subarray(28+len),bv=j.bufferViews[j.images[0].bufferView];const f=OUT+'/'+id+'-main.'+(j.images[0].mimeType==='image/png'?'png':'jpg');fs.writeFileSync(f,bin.subarray(bv.byteOffset||0,(bv.byteOffset||0)+bv.byteLength));assets[id].map.userData.fleetFile=f;}
 if(id==='rx7')vm.runInContext('rx7Fender160Data=rx7Fender160Decode(new Uint8Array('+JSON.stringify(Array.from(zlib.gunzipSync(fs.readFileSync(root+'/models/rx7-fender160.bin'))))+'))',ctx);
 ctx.veh=new a.Vehicle(def);ctx.selCar=id;ctx.save={};ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';
 let c=a.buildCar(def,cust);ctx.car=c;scene.add(c.root);a.applyCustom(c,cust);a.restore37(c);if(c.inter)c.inter.visible=false;for(const m of c.spots||[])m.visible=false;c.root.updateMatrixWorld(true);
 let mats=[],batches=[],mMap=new Map(),tMap=new Map();
 function tex(t){
  if(!t?.image||t===ctx.dynEnvRT.texture)return null;
  if(t.userData?.sourceFile&&fs.existsSync(t.userData.sourceFile))return {file:t.userData.sourceFile,flip:t.flipY};
  if(assets[id]?.map?.image===t.image&&assets[id]?.map?.userData.fleetFile)return {file:assets[id].map.userData.fleetFile,flip:t.flipY};
  if(!t.image.width||!t.image.height)return null;
  if(tMap.has(t))return tMap.get(t);
  try{const im=t.image,cv=canvas(im.width,im.height),ct=cv.getContext('2d');if(im.data){let d=ct.createImageData(im.width,im.height);if(d.data.length!==im.data.length)return null;d.data.set(im.data);ct.putImageData(d,0,0)}else ct.drawImage(im,0,0);const f=OUT+'/'+id+'-tex'+tMap.size+'.png';fs.writeFileSync(f,cv.toBuffer('image/png'));const o={file:f,flip:t.flipY};tMap.set(t,o);return o}catch(e){return null}
 }
 function mat(m,obj){if(mMap.has(m))return mMap.get(m);let col=m.color?.toArray()||[.25,.25,.25],map=tex(m.map),isBody=obj===c.glbMesh||m===c.glbMesh?.material,part=m.userData.uBodyCol?.value;
  if(part&&!isBody){col=part.toArray();if(!m.userData.uUseMap?.value)map=null}
  let q={name:m.name||obj.name,color:col,rough:m.roughness??.43,metal:m.metalness??.05,coat:m.clearcoat??0,opacity:m.opacity??1,trans:!!m.transparent,vertex:!!m.vertexColors,map,normal:tex(m.normalMap),isBody};
  if(isBody){q.rough=.30;q.coat=.5;q.metal=.24;}
  let i=mats.length;mats.push(q);mMap.set(m,i);return i
 }
 c.root.traverse(o=>{
  if(!o.isMesh||!o.geometry?.attributes.position)return;for(let p=o;p;p=p.parent)if(!p.visible)return;
  const g=o.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,uv=g.attributes.uv,ix=g.index?.array,limit=ix?.length||pp.count;
  let mlist=Array.isArray(o.material)?o.material:[o.material],groups=Array.isArray(o.material)?g.groups:[{start:0,count:limit,materialIndex:0}];
  for(const gr of groups){const m=mlist[gr.materialIndex];if(!m||m.visible===false||m.opacity<.045||m.isShaderMaterial)continue;
   const mi=mat(m,o),matQ=mats[mi],world=[];if(o.isInstancedMesh){for(let j=0;j<o.count;j++){let mx=new THREE.Matrix4();o.getMatrixAt(j,mx);world.push(o.matrixWorld.clone().multiply(mx))}}else world.push(o.matrixWorld);
   let points=[],normals=[],uvs=[],cols=[],indexes=[],v=new THREE.Vector3(),n=new THREE.Vector3(),tv=new THREE.Vector2();
   for(const mx of world){const nm=new THREE.Matrix3().getNormalMatrix(mx),seen=new Map();const start=Math.max(gr.start,g.drawRange.start),end=Math.min(gr.start+gr.count,g.drawRange.start+g.drawRange.count,limit);
    for(let k=start;k<end;k++){const j=ix?ix[k]:k;let z=seen.get(j);if(z===undefined){z=points.length/3;seen.set(j,z);v.fromBufferAttribute(pp,j).applyMatrix4(mx);points.push(v.x,-v.z,v.y);if(nn)n.fromBufferAttribute(nn,j).applyMatrix3(nm).normalize();else n.set(0,1,0);normals.push(n.x,-n.z,n.y);if(uv){tv.set(uv.getX(j),uv.getY(j));if(m.map){m.map.updateMatrix();tv.applyMatrix3(m.map.matrix)}uvs.push(tv.x,matQ.map?.flip?tv.y:1-tv.y)}else uvs.push(0,0);
     if(co&&m.vertexColors)cols.push(co.getX(j),co.getY(j),co.getZ(j),1);else cols.push(1,1,1,1)
    }indexes.push(z)}
   }
   if(indexes.length>=3&&indexes.length%3===0)batches.push({name:o.name||'actual game mesh',mat:mi,p:b64(Float32Array.from(points)),n:b64(Float32Array.from(normals)),uv:b64(Float32Array.from(uvs)),c:b64(Float32Array.from(cols)),i:b64(Uint32Array.from(indexes))});
  }
 });
 const data={id,L:def.L,W:def.W,mats,batches};fs.writeFileSync(OUT+'/'+id+'.json.gz',zlib.gzipSync(Buffer.from(JSON.stringify(data)),{level:4}));console.log(id,batches.length,'visible batches',mats.length,'materials');scene.remove(c.root);
}
(async()=>{for(const id of process.argv.slice(2))await renderSource(id)})().catch(e=>{console.error(e);process.exit(1)});
