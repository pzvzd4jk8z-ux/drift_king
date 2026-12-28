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
vm.runInContext(fs.readFileSync(root+'/panels179.js','utf8'),ctx);const a=vm.runInContext(code,ctx);
const selected=process.env.ONLY?.split(',')||['chaser','rx7','supra','s2000'],corner=Number(process.env.CORNER||2),front=corner<2,sign=front?1:-1;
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
 c.glbGlass=a.buildGlbGlass(c.glbMesh,def);bodyG.add(c.glbGlass);const panels=new THREE.Group();c.trim36.push(panels);bodyG.add(panels);
 c.wheels=[{pivot:{position:{z:def.a}}}];ctx.formWings179(c,[c.glbMesh.geometry]);ctx.bodyPanels179(c,c.glbMesh.geometry,panels,false,a.makeAutoPartMat);
 c.glbMesh.userData.orig.set(c.glbMesh.geometry.attributes.position.array);
 panels.traverse(m=>{if(m.isMesh)assert(m.geometry.attributes.position.array.every(Number.isFinite))});
 a.ensureRest72(c);root.updateMatrixWorld(true);return c
}


const lim=vm.runInNewContext(chunk('// V203: wheel jounce stops','function syncCar(dt){')+'\n({limitWheelJounce203,settleBodyJounce203})');
(async()=>{assets.chaser=await glb('chaser');const c=make('chaser'),W=c.glbMesh.userData.wheels,D=c.def;
assert.equal(W.length,4);let checked=0;
c.wheels=W.map((k,j)=>{const r=(k.rv||k.r)*1.02,w={pivot:new THREE.Group(),camber:new THREE.Group(),base:{x:k.xc,y:k.cyv||k.cy,z:k.cz,r},hw:(j<2?D.wf:D.wr)/2};w.pivot.position.set((j%2?-1:1)*(k.xc+.012),w.base.y,k.cz);w.pivot.scale.setScalar(r/D.R);return w});
assert.equal(c.flares38.length,4);for(let i=0;i<4;i++){const w=c.wheels[i];lim.limitWheelJounce203(c,w,w.base.y);console.log('Chaser actual wheel',i,'radius',w.base.r.toFixed(3),'arch',w.jounceOpening203.ri.toFixed(3));assert(w.jounceOpening203.ri>=w.base.r*.85)}
for(const ride of [.0,.02,.05])for(const roll of [-.055,0,.055])for(const pitch of [-.04,0,.04])for(const steer of [-.50,0,.50]){
 c.bodyG.position.y=-ride;c.bodyG.rotation.set(pitch,0,roll);const targets=c.wheels.map(w=>w.base.y+.055);c.wheels.forEach((w,i)=>{w.pivot.rotation.y=i<2?steer:0;w.camber.rotation.z=.10});
 lim.settleBodyJounce203(c,targets,.065);
 c.wheels.forEach((w,i)=>{const y=lim.limitWheelJounce203(c,w,targets[i]);assert(Number.isFinite(y)&&y<=targets[i]);const loc=new THREE.Vector3(w.pivot.position.x,y,w.pivot.position.z).sub(c.bodyG.position).applyQuaternion(c.bodyG.quaternion.clone().invert());const axis=new THREE.Vector3(1,0,0).applyEuler(w.camber.rotation).applyEuler(w.pivot.rotation).applyQuaternion(c.bodyG.quaternion.clone().invert());const extent=w.base.r*Math.sqrt(1-axis.y**2)+w.hw*w.pivot.scale.x*Math.abs(axis.y);assert(loc.y+extent<=w.jounceOpening203.cy+w.jounceOpening203.ri-.0059);checked++});
}
console.log(checked,'real prepared Chaser aperture and measured wheel radius combinations PASS');
})().catch(err=>{console.error(err);process.exit(1)});
