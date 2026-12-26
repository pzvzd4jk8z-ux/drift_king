/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function fakeCanvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const {createCanvas,Image}=require('@napi-rs/canvas');const canvas=(w=640,h=308)=>createCanvas(w,h);
const ctx=vm.createContext({THREE,glowTex:()=>new THREE.Texture(),console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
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

const zlib=require('zlib'),crypto=require('crypto');
const configs={
 rx7:{body:'#254b90',rim:'#bd995d',rimStyle:'forged6',spokes:6,lip:'race',skirts:'gt',diffu:'race',wing:'stock'},
 supra:{body:'#bcc4ca',rim:'#686c74',rimStyle:'star5',spokes:5,lip:'race',skirts:'gt',diffu:'gt',wing:'gt'},
 r34:{body:'#393f49',rim:'#9fa5ad',rimStyle:'mesh',spokes:10,lip:'race',skirts:'gt',diffu:'gt',wing:'stock'},
 p930:{body:'#682338',rim:'#c9bfb1',rimStyle:'star5',spokes:5,porscheKit146:true,porscheWing146:true,porscheValance146:true}
};
const b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const defaults={position:3,normal:3,uv:2,color:3,aRest72:3,aDent98:2,aExt:1,aTop:1,aOP:3,aPart:1,aRest93:3,aPane:1};
const textureKeys=['map','normalMap','alphaMap','emissiveMap','roughnessMap','metalnessMap','bumpMap','aoMap','lightMap','envMap','clearcoatMap','clearcoatNormalMap','clearcoatRoughnessMap','transmissionMap','thicknessMap','specularColorMap','specularIntensityMap'];
const props=['roughness','metalness','clearcoat','clearcoatRoughness','ior','reflectivity','envMapIntensity','side','transparent','opacity','depthWrite','depthTest','premultipliedAlpha','alphaTest','vertexColors','emissiveIntensity','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','blending','toneMapped','flatShading','normalMapType','bumpScale','transmission','thickness','visible','fog','dithering','colorWrite','depthFunc','alphaToCoverage','wireframe','blendSrc','blendDst','blendEquation','blendSrcAlpha','blendDstAlpha','blendEquationAlpha','forceSinglePass','lightMapIntensity','aoMapIntensity','specularIntensity','attenuationDistance'];
async function bake(id){
 const def=a.CARS[id];Object.assign(cust,{body:def.defColor,rim:'#c9ced4',camF:.5,camR:.8,offF:0,offR:0,rimStyle:'classic',finish86:'factory',caliper86:'#d11111',spokes:6,stripeCol:'#ff2d95',kitCol:'body',lip:false,skirts:false,diffu:false,ride:0,neon:'off',wide:false,wing:'stock',sillW:0,sillDrop:0,archF:0,archR:0},configs[id]);
 if(id==='p930'){
  const source=require('../tests/porsche148-asset.cjs')(THREE,'/tmp/mn153-porsche');
  for(const m of source)for(const k of ['map','normalMap'])if(m.material[k]){const t=m.material[k];t.userData.source='porsche:'+m.name+':'+k;if(!t.image){const im=new Image();im.src=fs.readFileSync(t.userData.sourceFile);t.image=im;}t.encoding=k==='map'?THREE.sRGBEncoding:THREE.LinearEncoding}
  ctx.porscheSource148=source;
 }else assets[id]=await glb(id);
 ctx.veh=new a.Vehicle(def);ctx.selCar=id;ctx.save={};ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';
 const car=a.buildCar(def,cust);ctx.car=car;scene.add(car.root);a.applyCustom(car,cust);a.restore37(car);
 if(car.inter)car.inter.visible=false;for(const m of car.spots||[])m.visible=false;if(car.bfLight)car.bfLight.visible=false;car.root.updateMatrixWorld(true);
 const textures=[],materials=[],texMap=new Map(),matMap=new Map(),geometries=new Map();
 function tex(t,key=''){
  if(!t?.isTexture)return null;if(t===ctx.dynEnvRT.texture)return 'env';
  if(texMap.has(t))return texMap.get(t);
  const x={flipY:t.flipY,encoding:t.encoding,wrapS:t.wrapS,wrapT:t.wrapT,repeat:t.repeat.toArray(),offset:t.offset.toArray(),rotation:t.rotation,center:t.center.toArray(),matrixAutoUpdate:t.matrixAutoUpdate,matrix:t.matrix.toArray(),minFilter:t.minFilter,magFilter:t.magFilter,generateMipmaps:t.generateMipmaps,anisotropy:t.anisotropy,premultiplyAlpha:t.premultiplyAlpha,unpackAlignment:t.unpackAlignment};
  if(t.userData.source)x.source=t.userData.source;
  else if(/openingMap/.test(key))x.special='opening';
  else if(/fractureMap93/.test(key))x.special='fracture';
  else if(/facetMap/.test(key))x.special='facet';
  else if(t.image?.toBuffer)x.png=t.image.toBuffer('image/png').toString('base64');
  else if(t.image?.data){x.data=b64(t.image.data);x.w=t.image.width;x.h=t.image.height;x.format=t.format;x.type=t.type}
  else {return null}
  const i=textures.length;textures.push(x);texMap.set(t,i);return i;
 }
 function value(v,k){if(v?.isTexture)return {t:tex(v,k)};if(v?.isColor)return {c:v.toArray()};if(v?.isVector2||v?.isVector3||v?.isVector4||v?.isMatrix3||v?.isMatrix4)return {v:v.toArray(),kind:v.isVector2?'Vector2':v.isVector3?'Vector3':v.isVector4?'Vector4':v.isMatrix3?'Matrix3':'Matrix4'};if(Array.isArray(v)||ArrayBuffer.isView(v))return Array.from(v,u=>value(u,k));if(v===null||typeof v==='number'||typeof v==='boolean')return v;return null;}
 function material(m){if(matMap.has(m))return matMap.get(m);const q={type:m.type,props:{},tex:{},color:m.color?.toArray(),emissive:m.emissive?.toArray(),defines:m.defines||undefined};
 for(const k of props)if(m[k]!==undefined&&typeof m[k]!=='object'&&!(typeof m[k]==='number'&&!Number.isFinite(m[k])))q.props[k]=m[k];for(const k of textureKeys)if(m[k])q.tex[k]=tex(m[k],k);if(m.normalScale)q.normalScale=m.normalScale.toArray();if(m.clearcoatNormalScale)q.clearcoatNormalScale=m.clearcoatNormalScale.toArray();if(m.specularColor)q.specularColor=m.specularColor.toArray();if(m.attenuationColor)q.attenuationColor=m.attenuationColor.toArray();
 const shader=THREE.ShaderLib[m.isMeshPhysicalMaterial?'physical':m.isMeshStandardMaterial?'standard':'basic'];if(m.isShaderMaterial){q.rawShader=true;q.vs=m.vertexShader;q.fs=m.fragmentShader;q.u={};for(const [k,v] of Object.entries(m.uniforms||{}))q.u[k]=value(v.value,k)}else if(shader){
  const sh={uniforms:{},vertexShader:shader.vertexShader,fragmentShader:shader.fragmentShader};try{m.onBeforeCompile(sh);if(sh.vertexShader!==shader.vertexShader||sh.fragmentShader!==shader.fragmentShader){q.vs=sh.vertexShader;q.fs=sh.fragmentShader;q.u={};for(const [k,v] of Object.entries(sh.uniforms))q.u[k]=value(v.value,k)}}catch(e){console.warn('shader',m.name,e.message)}
 }
 const k=JSON.stringify(q),same=materials.findIndex(o=>o.key===k),i=same>=0?same:materials.length;if(same<0)materials.push({key:k,...q});matMap.set(m,i);return i;
 }
 const rootMat=car.root.matrixWorld.clone().invert(),wheels=car.wheels.map(w=>({pivot:w.pivot.position.toArray(),R:w.base?.r||w.radius113||def.R,front:w.front,wm:w.pivot.matrixWorld.clone().invert(),cam:w.camber?.rotation.z||0}));
 // V156 — exact local-space player geometry. Never weld, move a vertex,
 // decimate an exterior, or silently drop a multi-material mesh. The old
 // baker's array-material exclusion removed ALL fitted stock arch covers.
 let tris=0,drawTris=0,instanced=0,multi=0,archCovers=0,rawShaders=0,nonFloat=0;
 const near=[],far=[],sourceManifest=[];
 const bytes=x=>Buffer.from(x.buffer,x.byteOffset,x.byteLength),sha=()=>crypto.createHash('sha256');
 function add(mesh,group,base,instances=null){
  const g=mesh.geometry,materialList=Array.isArray(mesh.material)?mesh.material:[mesh.material];
  if(!g?.attributes.position||!materialList.some(mat=>mat&&mat.opacity!==0&&mat.visible!==false)||/^(Gold Mid Night badge|Mid Night foil sticker 154|Mid Night foil sticker 156)/.test(mesh.name))return;
  const mats=materialList.map(mat=>material(mat)),mi=Array.isArray(mesh.material)?mats:mats[0],matrix=base.clone().multiply(mesh.matrixWorld),at=Object.keys(g.attributes).sort(),attributes={},hash=sha();
  const groups=g.groups.map(q=>({start:q.start,count:q.count,materialIndex:q.materialIndex})),draw=[g.drawRange.start,Number.isFinite(g.drawRange.count)?g.drawRange.count:null],sourceCount=g.attributes.position.count;
  const len=g.index?.count||sourceCount,sourceIndex=g.index?Uint32Array.from(g.index.array):Uint32Array.from({length:len},(_,i)=>i),srcAttrs={};
  // Remove only UNREFERENCED vertices or bit-identical full-attribute copies.
  // This is lossless rendering-stream compaction, not geometric decimation.
  // Every triangle remains present in the original order, and every shader
  // attribute is exactly the same per indexed corner, including boundaries.
  for(const k of at){const attr=g.attributes[k];let raw;
   if(attr.isBufferAttribute&&Object.prototype.toString.call(attr.array)==='[object Float32Array]'&&!attr.normalized)raw=attr.array;
   else {nonFloat++;const a=attr;raw=Float32Array.from({length:a.count*a.itemSize},(_,i)=>{const j=Math.floor(i/a.itemSize),c=i%a.itemSize;return c===0?a.getX(j):c===1?a.getY(j):c===2?a.getZ(j):a.getW(j)})}
   srcAttrs[k]={size:attr.itemSize,raw,bits:new Uint32Array(raw.buffer,raw.byteOffset,raw.length)};
  }
  const unique=[],vertexMap=new Int32Array(sourceCount),same=new Map(),ix=new Uint32Array(len);vertexMap.fill(-1);
  // Non-indexed vertices are not deduplicated because drawArrays groups
  // and shader attribute stream remain strictly as authored.
  for(let i=0;i<len;i++){const k=sourceIndex[i];let n=vertexMap[k];
   if(n<0){const key=g.index?at.map(a=>{const x=srcAttrs[a],st=k*x.size;let kk='';for(let j=0;j<x.size;j++)kk+=x.bits[st+j].toString(36)+',';return kk}).join('/'):''+k;n=same.get(key);
    if(n===undefined){n=unique.length;unique.push(k);same.set(key,n)}vertexMap[k]=n}
   ix[i]=n
  }
  hash.update(JSON.stringify({groups,draw,nonIndexed:!g.index,attrs:at}));
  const drawBefore=sha(),drawAfter=sha();drawBefore.update(JSON.stringify({groups,draw,attrs:at}));drawAfter.update(JSON.stringify({groups,draw,attrs:at}));
  for(const k of at){
   const {size,raw,bits}=srcAttrs[k],newBits=new Uint32Array(unique.length*size);
   for(let j=0;j<unique.length;j++)newBits.set(bits.subarray(unique[j]*size,unique[j]*size+size),j*size);
   const compact=new Float32Array(newBits.buffer),expandedSrc=new Uint32Array(len*size),expandedDst=new Uint32Array(len*size);
   for(let j=0;j<len;j++){expandedSrc.set(bits.subarray(sourceIndex[j]*size,sourceIndex[j]*size+size),j*size);expandedDst.set(newBits.subarray(ix[j]*size,ix[j]*size+size),j*size)}
   drawBefore.update(JSON.stringify([k,size,len]));drawBefore.update(bytes(expandedSrc));drawAfter.update(JSON.stringify([k,size,len]));drawAfter.update(bytes(expandedDst));
   hash.update(JSON.stringify([k,size,unique.length]));hash.update(bytes(compact));attributes[k]=[size,0,b64(compact)];
  }
  const sourceDrawHash=drawBefore.digest('hex'),drawHash=drawAfter.digest('hex');assert.equal(drawHash,sourceDrawHash,mesh.name+' exact indexed shader attribute stream');
  hash.update(bytes(ix));const geoHash=hash.digest('hex'),srcHash=sha().update(sourceDrawHash).update(bytes(Float64Array.from(matrix.elements))).update(JSON.stringify([mesh.renderOrder,mesh.castShadow,mesh.receiveShadow,mesh.name])).digest('hex');
  const q={g:group,m:mi,matrix:matrix.elements.slice(),groups,draw,nonIndexed:!g.index,t:len/3,shadow:mesh.castShadow,receive:mesh.receiveShadow,order:mesh.renderOrder,name:mesh.name,geoHash,srcHash,sourceDrawHash,source:len/3};
  let ref=geometries.get(geoHash);
  if(ref!==undefined)q.geoRef=ref;else{
   const width=unique.length>65535;const index=width?ix:Uint16Array.from(ix);q.a=attributes;q.i=b64(index);q.wide=width;geometries.set(geoHash,near.length)
  }
  if(instances){q.instances=b64(instances);q.instanceCount=instances.length/16;instanced+=q.instanceCount;if(mesh.instanceColor)q.instanceColor=b64(mesh.instanceColor.array.slice(0,q.instanceCount*3))}
  if(Array.isArray(mesh.material)){multi++;if(/^Fitted smooth stock arch cover/.test(mesh.name))archCovers++}
  if(materialList.some(mat=>mat.isShaderMaterial))rawShaders++;
  // Additional groups only control draw ranges; the complete original index
  // stream and untouched float attributes remain present for verification.
  tris+=len/3*(q.instanceCount||1);drawTris+=len/3;
  sourceManifest.push({name:mesh.name,group,triangles:q.t,instances:q.instanceCount||1,geoHash,srcHash,sourceDrawHash,multi:Array.isArray(mesh.material),groups,draw,attributes:at});
  const i=near.length;near.push(q);
  const {a,i:ii,geoRef,wide,...rest}=q;far.push({...rest,share:i,sameIndex:true});
 }
 function visit(obj,group,base,visible){visible=visible&&obj.visible;if(!visible)return;const w=car.wheels.findIndex(w=>w.pivot===obj);if(w>=0){group='w'+w;base=wheels[w].wm;}const si=car.wheels.findIndex(w=>w.spin===obj);if(si>=0)group='s'+si;
  if(obj.isInstancedMesh)add(obj,group,base,obj.instanceMatrix.array.slice(0,obj.count*16));else if(obj.isMesh)add(obj,group,base);
  for(const child of obj.children)visit(child,group,base,visible)
 }
 visit(car.root,'body',rootMat,true);
 if(id!=='p930')assert(archCovers===4,id+' missing actual four multi-material fitted arch covers');
 console.log(id,'exact source',near.length,'mesh objects',geometries.size,'unique geometries',multi,'multi-material',archCovers,'original arches',instanced,'visible instances',rawShaders,'raw shaders',nonFloat,'converted non-Float32 attribute types');
 const out={id,method:'exact-player156',sourceTriangles:tris,drawTriangles:drawTris,sourceManifest,archCovers,textures,materials:materials.map(({key,...m})=>m),wheels:wheels.map(({wm,...w})=>w),near,far};const raw=Buffer.from(JSON.stringify(out));const gzip=zlib.gzipSync(raw,{level:9});fs.mkdirSync(root+'/midnight153',{recursive:true});fs.writeFileSync(root+'/midnight153/'+id+'.bin',gzip);console.log(id,tris,near.reduce((s,b)=>s+b.t*(b.instanceCount||1),0),far.reduce((s,b)=>s+b.t*(b.instanceCount||1),0),'draws',near.length,'asset bytes',gzip.length,'raw',raw.length,'material',materials.length,'textures',textures.length);
}
(async()=>{for(const id of process.argv.slice(2))await bake(id)})().catch(e=>{console.error(e);process.exit(1)});
