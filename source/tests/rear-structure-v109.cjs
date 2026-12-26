/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE106||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function makeWheel(','// ---------- салон (вид от первого лица) ----------')+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function paintCar(','function applyCustom(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+chunk('function quote37(','function doReset(')+chunk('function updateDebris(','// эффекты шин, дым, выхлоп')+`
 ({rearDriveline109,syncRear109,mechanicalSnapshot107,mechanicalDamage107,mechanicalRestore107,repairSeparate107,quote37,buildRadiator105,coolantThermal106:typeof coolantThermal106==='undefined'?null:coolantThermal106,updateDebris,coolingState105:typeof coolingState105==='undefined'?null:coolingState105,updateCoolant105:typeof updateCoolant105==='undefined'?null:updateCoolant105,radPoint105:typeof radPoint105==='undefined'?null:radPoint105,CARS,deck29,deckY29,profile27,stressSpoiler104,frontCarrier104,bindWindow104,followWindow104,makeWheel,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,frontLinks102,syncFront102,stressDoor102,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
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

function rearHit(c,spd=19,angle=.34){
 const d=c.def,v=new a.Vehicle(d),h=-Math.PI/2+angle,extent=Math.abs(Math.sin(h))*d.L/2+Math.abs(Math.cos(h))*d.W/2;
 v.reset(6-extent+.02,0,h);v.vx=spd;v.vz=0;v.collide(road,1/240);ctx.veh=v;ctx.track=road;ctx.state='race';ctx.car=c;
 assert(v.events.some(e=>e.kind70==='rail'&&e.lx<0));a.handleImpacts(1/240);a.flushAttach72(c);return v.events[0]
}
function sideHit(c,spd=15){
 const d=c.def,v=new a.Vehicle(d),o={x:d.W/2+1.75/2-.17,z:-.27,h:0,L:4.4,W:1.75,H:1.42,mass:1400,kind95:'car',vx:0,vz:0,cool:0,y:0};
 v.reset(0,0,0);v.vx=spd;a.resetTrafficDamage44(o);assert(v.bump(o));ctx.veh=v;a.handleImpacts(1/240);a.flushAttach72(c);return v.events[0]
}
function stats(r,filter){
 let n=0,dx=0,dy=0,dz=0,minY=Infinity,maxY=-Infinity;
 for(let i=0;i<r.body.length;i+=3){const [x,y,z]=r.body.subarray(i,i+3);if(!filter(x,y,z))continue;
  n++;dx=Math.max(dx,Math.abs(r.delta[i]));dy=Math.max(dy,Math.abs(r.delta[i+1]));dz=Math.max(dz,Math.abs(r.delta[i+2]));minY=Math.min(minY,r.delta[i+1]);maxY=Math.max(maxY,r.delta[i+1])
 }return {n,dx,dy,dz,spread:maxY-minY}
}
function exportRear(c){
 const folder=process.env.OUT;if(!folder)return;fs.mkdirSync(folder,{recursive:true});c.root.updateMatrixWorld(true);
 const list=[],batches=[],cam=[3.4,.86,-4.7],target=[0,.42,-1.30];
 c.root.traverse(m=>{
  if(!m.isMesh||!m.geometry?.attributes.position||m.material?.transparent||Array.isArray(m.material)||!m.visible)return;
  for(let o=m.parent;o&&o!==c.root;o=o.parent)if(!o.visible)return;
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,idx=g.index?.array,limit=Math.min(idx?.length??pp.count,g.drawRange.count),mat=m.material;
  const body=m===c.glbMesh||mat===c.glbMesh.material,color=body?new THREE.Color('#245aa8').convertSRGBToLinear():mat.color||new THREE.Color(.4,.4,.4),v=new THREE.Vector3(),n=new THREE.Vector3(),arr=[];
  const matrices=[];if(m.isInstancedMesh){for(let j=0;j<m.count;j++){const im=new THREE.Matrix4();m.getMatrixAt(j,im);matrices.push(m.matrixWorld.clone().multiply(im))}}else matrices.push(m.matrixWorld);
  for(const matrix of matrices){const norm=new THREE.Matrix3().getNormalMatrix(matrix);
   for(let k=0;k<limit;k+=3){const i=idx?idx[k]:k,j=idx?idx[k+1]:k+1,l=idx?idx[k+2]:k+2;if(i===j||j===l||i===l)continue;
    for(const z of [i,j,l]){v.fromBufferAttribute(pp,z).applyMatrix4(matrix);if(nn)n.fromBufferAttribute(nn,z).applyMatrix3(norm).normalize();else n.set(0,1,0);arr.push(v.x,v.y,v.z,n.x,n.y,n.z,0,0,co&&mat.vertexColors?co.getX(z):1,co&&mat.vertexColors?co.getY(z):1,co&&mat.vertexColors?co.getZ(z):1,0,0,body?1:0,0)}
   }
  }
  if(!arr.length)return;const f=folder+'/rear-'+list.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));list.push({file:f,count:arr.length/15,name:m.name||'actual geometry',basic:false,map:null,color:color.toArray(),alpha:0,normal:null,emit:null,body,specimen:'rear109'})
 });
 fs.writeFileSync(folder+'/scene.json',JSON.stringify({batches:list,cams:[{i:0,from:cam,target,phase:[0,0,0,0],specimen:'rear109'},{i:0,from:[0,.60,-5.7],target:[0,.40,-1.25],phase:[0,0,0,0],specimen:'rear109'}]}))
}
(async()=>{
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def;c.lights=[];
  c.wheels=c.glbMesh.userData.wheels.map((k,i)=>{const visual=process.env.OUT?(cust.rim='#aeb5bf',a.makeWheel(d,i<2,i%2===0,cust)):null,pivot=visual?.pivot||new THREE.Group(),camber=visual?.camber||new THREE.Group();if(!visual)pivot.add(camber);c.root.add(pivot);pivot.position.set((i%2?-1:1)*k.xc,k.cyv||k.cy,k.cz);pivot.scale.setScalar((k.rv||k.r)/d.R*1.02);return {...visual,pivot,camber,base:{x:k.xc,y:k.cyv||k.cy,z:k.cz},rimMat:visual?.rimMat||new THREE.MeshBasicMaterial()}})
  ctx.car=c;ctx.selCar=id;ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.showMsg=()=>{};ctx.gHeightFast=()=>0;ctx.state='race';ctx.save={};ctx.track=road;c.damage=0;ctx.saveSave=()=>{};
  assert(!c.hit36?.rear109);
  let e=rearHit(c,19);const side=Math.sign(e.ll)||1;
  for(let i=0;i<2;i++)rearHit(c,18);
  const h=c.hit36,r=h.rear109;assert(r&&r.group.parent===c.bodyG,id+' rear axle created by collision');assert(r.batches.size<=15);
  const plats=[...h.attach72.values()].filter(q=>q.m.name==='Pressed lower rear corner return 109');
  assert(plats.length,id+' actual lower stamped return created');
  const st=plats.map(p=>stats(p,(x,y,z)=>x*side>0)).filter(a=>a.n>0);
  assert(st.some(a=>a.dx>.045&&a.dy>.025&&a.dz>.045&&a.spread>.018),id+' lower return 3D folds '+JSON.stringify(st));
  // CV and axle ends follow actual inboard hub, and do not float when the
  // wheel travels, changes camber or the shell has permanent deformation.
  const shafts=r.links.filter(l=>l.name===(id==='ae86'?'Solid rear axle tube':'Rear half shaft'));
  assert.equal(shafts.length,2,id+' two drive axle connections');
  if(id==='ae86')assert(r.links.some(l=>l.name==='Panhard lateral rod')&&!r.links.some(l=>l.name.includes('CV joint')));
  else assert(r.links.filter(l=>l.name.includes('CV joint boot')).length===4);
  const a0=shafts[0].liveB.clone();c.wheels[2].pivot.position.y+=.085;c.wheels[2].camber.rotation.z=.055;a.syncRear109(c);assert(shafts[0].liveB.distanceTo(a0)>.055,id+' cut-away axle follows wheel travel');
  const p2=c.wheels[2].pivot.position;assert(Math.abs(shafts[0].liveB.x-p2.x)<d.wr*.68&&Math.abs(shafts[0].liveB.y-p2.y)<.12,id+' half-shaft stays inboard of real wheel');
  for(const l of r.links)assert(l.liveA?.toArray().every(Number.isFinite)&&l.liveB?.toArray().every(Number.isFinite));
  // Side strike with genuine SAT contact at sedan height; the actual low
  // styling skirt and its lower lip must not survive as a flat straight step.
  for(let i=0;i<2;i++)sideHit(c,14);
  const kits=[...h.attach72.values()].filter(q=>q.m.parent===c.kit);
  const rocker=kits.map(p=>stats(p,(x,y,z)=>x>d.W*.30&&y<.34&&z>r.wheel[0].z+.45&&z<d.a-.45)).filter(a=>a.n>=10);
  assert(rocker.some(a=>a.dx>.08&&a.dy>.028&&a.dz>.018&&a.spread>.034),id+' styling rocker bends downward/upward and lengthwise '+JSON.stringify(rocker));
  exportRear(c);const owned=r.group;a.clear36(c);assert(!owned.parent&&!c.hit36);
  console.log(id,JSON.stringify({style:r.style,links:r.links.length,batches:r.batches.size,corner:st,rocker}));
  scene.remove(c.root)
 }
})().catch(e=>{console.error(e);process.exit(1)});
