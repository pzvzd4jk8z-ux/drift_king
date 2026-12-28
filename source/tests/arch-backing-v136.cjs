/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,archImpact38,applyBodyDent98})`;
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
 c.glbGlass=a.buildGlbGlass(c.glbMesh,def);bodyG.add(c.glbGlass);a.ensureRest72(c);root.updateMatrixWorld(true);return c
}
const chain=(m,ancestor)=>{for(let p=m;p;p=p.parent)if(p===ancestor)return true;return false};
(async()=>{
 for(const id of (process.env.ONLY?.split(',')||Object.keys(a.CARS))){
  assets[id]=await glb(id);
  for(const wide of [false,'bolt']){
   cust.wide=wide;const c=make(id),d=c.def;ctx.car=c;ctx.selCar=id;ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';ctx.save={};
   const all=c.archBacking136.flat();assert.equal(all.length,8);
   for(let q=0;q<4;q++){
    const f=c.flares38[q];assert(f.parts.includes(all[q*2])&&f.parts.includes(all[q*2+1]));
    assert(f.parts.every(m=>chain(m,c.kit)));
   }
   a.damageState36(c);a.initAttach72(c);
   const checkBolts=(f)=>{
    const bolts=f.boltMesh181,skin=f.skin181;assert(bolts&&skin&&bolts.parent===skin);assert.equal(bolts.count,11);
    const ps=skin.geometry.attributes.position,mat=new THREE.Matrix4(),center=new THREE.Vector3(),v=new THREE.Vector3();
    for(let i=0;i<bolts.count;i++){bolts.getMatrixAt(i,mat);center.setFromMatrixPosition(mat);v.fromBufferAttribute(ps,(2+4*i)*10+6);assert(Math.abs(center.distanceTo(v)-.004)<.00001,'rivet jumped off deformed skin')}
   };
   if(wide){
    for(const f of c.flares38)checkBolts(f);
    const f=c.flares38[0],p=f.skin181.geometry.attributes.position,before=new THREE.Vector3().fromBufferAttribute(p,226),dir=new THREE.Vector3(-1,0,0);
    const field=a.makeDent72(d,before.clone(),dir,7,0,c.glbMesh.userData.wheels);
    a.applyBodyDent98(c,field);const after=new THREE.Vector3().fromBufferAttribute(p,226);assert(before.distanceTo(after)>.001,'test impact must move rivet location');
    for(const f of c.flares38)checkBolts(f);
   }
   // Front and rear bumpers must not take any wheel arch's backing.
   for(const id of [0,1]){
    const sign=id===0?1:-1;const point=new THREE.Vector3(0,.35,sign*d.L*.5),dir=new THREE.Vector3(0,0,-sign);
    a.stress36(c,id,19,1,dir,point);assert(all.every(m=>chain(m,c.kit)),'bumper stole arch backing')
   }
   for(let q=0;q<4;q++){
    const f=c.flares38[q],side=q%2===0?1:-1,loc=c.glbMesh.userData.wheels[q],point=new THREE.Vector3(side*d.W*.48,.55,loc.cz),dir=new THREE.Vector3(-side,0,0);
    if(wide){
     a.archImpact38(c,point,dir,45);assert(c.hit36.arch38[q].stage===2);
     assert(f.parts.every(m=>chain(m,c.hit36.arch38[q].node)&&!chain(m,c.kit)));
     assert(chain(f.boltMesh181,c.hit36.arch38[q].node)&&!chain(f.boltMesh181,c.bodyG));checkBolts(f);
    }else{
     a.stress36(c,q+2,q<2?13.5:20.5,side,dir,point);assert.equal(c.hit36.parts[q+2].stage,2);
     assert(f.parts.every(m=>m.parent===c.hit36.parts[q+2].node));
     a.stress36(c,q+2,20,side,dir,point);assert.equal(c.hit36.parts[q+2].stage,3);
     assert(f.parts.every(m=>chain(m,c.hit36.parts[q+2].node)&&!chain(m,c.kit)));
    }
   }
   // Returning to garage/replay hides the detached assembly; repair returns
   // every piece to the original parent, without deleting its geometry.
   for(const m of all)assert(!chain(m,c.bodyG));
   a.clear36(c);assert(all.every(m=>chain(m,c.kit)&&m.visible&&m.geometry.attributes.position.count>0));
   if(wide)for(const f of c.flares38){checkBolts(f);assert(chain(f.boltMesh181,c.kit)&&f.boltMesh181.visible)}
   console.log(id,wide?'wide':'stock','all four backing/cover detach and repair OK; rivets attached to skin');
   scene.remove(c.root);
  }
 }
})().catch(e=>{console.error(e);process.exit(1)});
