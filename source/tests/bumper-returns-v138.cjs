/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,archImpact38})`;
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
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def,g=c.glbMesh.geometry,orig=g.index.array.slice(),mask=g.userData.bumper137,stats=g.userData.bumperStats137;
  ctx.car=c;ctx.selCar=id;ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';ctx.save={};
  assert(stats.cuts.every(n=>n>20),id+' valid fitted seam');
  assert(stats.after/stats.before<1.035,id+' modest vertex growth '+JSON.stringify(stats));
  assert(Object.values(g.attributes).every(x=>x.count===stats.after));
  const counts=[0,0],bounds=[0,0];for(let q=0;q<2;q++){
   const f=mask[q];for(let i=0;i<orig.length;i+=3){const v=[f[orig[i]],f[orig[i+1]],f[orig[i+2]]];assert(!(Math.min(...v)<-1e-7&&Math.max(...v)>1e-7),id+' straddling seam');if(v.reduce((a,b)=>a+b,0)>1e-8)counts[q]++;if(v.filter(x=>Math.abs(x)<1e-7).length===2)bounds[q]++}
  }
  assert(counts.every(x=>x>200)&&bounds.every(x=>x>20),id+' bumper faces and seam edges');
  a.damageState36(c);a.initAttach72(c);
  // Expose one corner first on alternating cars: the bumper must take the
  // already-existing plate, not create/leave a separate fixed copy.
  let previous=null;if(['s15','s2000','r34','ae86'].includes(id)){
   const z=c.glbMesh.userData.wheels[2].cz;
   a.stress36(c,4,21,1,new THREE.Vector3(-1,0,0),new THREE.Vector3(d.W*.5,.50,z));
   previous=c.hit36.rearReturn109[1];assert(previous&&chain(previous,c.bodyG));
  }
  const all=c.archBacking136.flat(),backParents=all.map(m=>m.parent);
  for(let q=0;q<2;q++){
   const s=q===0?1:-1,point=new THREE.Vector3(.26,.39,s*d.L*.5),dir=new THREE.Vector3(0,0,-s);
   a.stress36(c,q,10,1,dir,point);const part=c.hit36.parts[q];assert.equal(part.stage,2);assert(part.sheet99?.geometry.index.count/3===counts[q],id+' exact panel count');
   assert(all.every((m,i)=>m.parent===backParents[i]),'bumper stole arch backing');
   if(q===1){
    const rr=c.hit36.rearReturn109,plates=[rr[-1],rr[1]];
    assert(plates.every(m=>m.parent===part.node&&m.userData.bumperReturn138),id+' returns share rear bumper hinge');
    if(previous)assert.equal(rr[1],previous,id+' preserves pre-exposed return');
    assert.equal(part.returns138.length,2);
    assert(part.returns138.every(r=>r.anchors.filter(a=>a.length).length>=8),id+' genuine nearby outer rim anchors');
    assert.equal(c.hit36.rear109.group.parent,c.bodyG,id+' rear suspension remains attached');
   }
   a.stress36(c,q,15,1,dir,point);assert.equal(part.stage,3);assert(!chain(part.node,c.bodyG));
   if(q===1){
    const rr=c.hit36.rearReturn109;assert([-1,1].every(s=>chain(rr[s],part.node)&&!chain(rr[s],c.bodyG)),id+' both returns leave with debris');
    assert.equal(c.hit36.rear109.group.parent,c.bodyG);
   }
   assert.equal(c.glbMesh.material.userData.splits36.value[q].w,0);
  }
  a.clear36(c);assert.equal(g.index.array.length,orig.length);assert(g.index.array.every((v,i)=>v===orig[i]),id+' repair restores intact mesh');
  console.log(id,JSON.stringify({stats,counts,bounds}));
  scene.remove(c.root);
 }
})().catch(e=>{console.error(e);process.exit(1)});
