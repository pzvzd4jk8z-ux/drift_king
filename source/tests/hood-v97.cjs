/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,stress36,hoodContact97,hoodFold97,hoodGlass97,record37,profile27})`;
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
 const c={def,root,bodyG,glb:true,deform:[],debris:[],trim36:[],flames:[],spots:[{intensity:5},{intensity:5}],dmgF:0,dmgR:0,damage:0};
 c.glbMesh=a.makeGlbMesh(def);bodyG.add(c.glbMesh);c.deform.push(c.glbMesh);
 c.optics40=a.buildLamps19(id,c.glbMesh.material.userData.uBrake,c.glbMesh.material.userData.lamp37);bodyG.add(c.optics40);
 const trim=id==='s2000'?a.bumperAP23(c.glbMesh.material):id==='sx180'?a.valance20(c.glbMesh.material):id==='ae86'?a.trueno21(c.glbMesh.material):id==='supra'||id==='r34'?a.pocket21(id,c.glbMesh.material):null;
 if(trim){bodyG.add(trim);c.trim36.push(trim)}
 a.buildGlbKit(c,def,cust,c.glbMesh,bodyG,a.makeAutoPartMat({side:THREE.DoubleSide}),new THREE.MeshStandardMaterial({color:0x101010}));
 c.exhaustPos=def.exhaust.map(x=>new THREE.Vector3(x,.25,-def.L*.5));c.flames=c.exhaustPos.map(p=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.05,1,6),a.flameMaterial70());m.visible=false;root.add(m);return m});c.bfLight=new THREE.PointLight();root.add(c.bfLight);a.mountExhaust22(c,def,bodyG);
 c.glbGlass=a.buildGlbGlass(c.glbMesh,def);bodyG.add(c.glbGlass);a.ensureRest72(c);root.updateMatrixWorld(true);return c
}
function exportVisual(c,name){
 const folder=process.env.VISUAL;if(!folder)return;fs.mkdirSync(folder,{recursive:true});const list=[],cam=[c.def.W*1.65,1.35,sign*(c.def.L*.5+4.0)],target=[0,.63,sign*c.def.L*.29];
 c.root.updateMatrixWorld(true);
 c.bodyG.traverse(m=>{
  if(!m.isMesh||!a.belongs72(c,m)&&m.parent!==c.bodyG&&!m.parent?.userData.hinged72||m.material?.transparent||Array.isArray(m.material)||!m.geometry?.index||!m.visible)return;
  for(let o=m.parent;o&&o!==c.bodyG;o=o.parent)if(!o.visible)return;
  if(m===c.glbMesh||m.material===c.glbMesh.material||c.optics40.children.includes(m)||m.parent?.name?.startsWith('Lamp mount')||m.parent===c.kit||c.trim36.some(x=>x===m||m.parent===x)){
   const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,uv=g.attributes.uv,col=g.attributes.color,arr=[],v=new THREE.Vector3(),n=new THREE.Vector3(),norm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
   const max=Math.min(g.index.count,g.drawRange.count),mat=m.material,body=(m===c.glbMesh||mat===c.glbMesh.material),color=body?new THREE.Color(c.def.defColor).convertSRGBToLinear():mat.color||new THREE.Color(1,1,1);
   const r=c.optics40.children[1].geometry.attributes.aRest72,u=getUnit(c,corner),[,lo,,hi]=u.spans[1],bb=new THREE.Box3();
   for(let j=lo;j<hi;j++)bb.expandByPoint(new THREE.Vector3().fromBufferAttribute(r,j));
   for(let k=0;k<max;k+=3){const ia=g.index.array,i=ia[k],j=ia[k+1],l=ia[k+2];if(i===j||j===l||i===l)continue;
     // Approximate lamp aperture for native simplified display, using the SAME rest-space points.
     if(body&&g.attributes.aRest72){const r0=g.attributes.aRest72,mid=new THREE.Vector3((r0.getX(i)+r0.getX(j)+r0.getX(l))/3,(r0.getY(i)+r0.getY(j)+r0.getY(l))/3,(r0.getZ(i)+r0.getZ(j)+r0.getZ(l))/3);if(bb.containsPoint(mid))continue}
     for(const z of [i,j,l]){v.fromBufferAttribute(pp,z).applyMatrix4(m.matrixWorld);n.fromBufferAttribute(nn,z).applyMatrix3(norm).normalize();arr.push(v.x,v.y,v.z,n.x,n.y,n.z,uv?uv.getX(z):0,uv?uv.getY(z):0,col&&!body?col.getX(z):1,col&&!body?col.getY(z):1,col&&!body?col.getZ(z):1,0,0,0,0)}
   }
   if(!arr.length)return;const f=folder+'/'+name+'-'+list.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));list.push({file:f,count:arr.length/15,name:m.name||'actual geometry',basic:mat.isMeshBasicMaterial,map:null,color:color.toArray(),alpha:0,normal:null,emit:null,specimen:name,front:false});
  }
 });
 const file=folder+'/scene.json',d=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{batches:[],cams:[]};d.batches.push(...list);d.cams.push({i:0,from:cam,target,phase:[0,0,0,0],specimen:name});fs.writeFileSync(file,JSON.stringify(d));
}
function maxDiff(p,q){let v=0;for(let i=0;i<p.length;i+=3)v=Math.max(v,Math.hypot(p[i]-q[i],p[i+1]-q[i+1],p[i+2]-q[i+2]));return v}
function getUnit(c,corner){return c.optics40.userData.units.find(u=>u.corner===corner&&u.main)||c.optics40.userData.units.find(u=>u.corner===corner)}
function center(c,u){const g=c.optics40.children[1].geometry.attributes.aRest72,[,lo,,hi]=u.spans[1],v=new THREE.Vector3();for(let i=lo;i<hi;i++){v.x+=g.getX(i);v.y+=g.getY(i);v.z+=g.getZ(i)}return v.divideScalar(hi-lo)}



function hoodVisual(c,p,label){
 const folder=process.env.HOODOUT;if(!folder)return;fs.mkdirSync(folder,{recursive:true});
 c.root.updateMatrixWorld(true);const batches=[],specimen=c.def.id+'-'+label;
 for(const m of p.node.children){
  if(!m.isMesh||!m.geometry?.index)continue;
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,col=g.attributes.color,arr=[],v=new THREE.Vector3(),n=new THREE.Vector3(),norm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
  const color=m.material.color||new THREE.Color(1,1,1);
  for(const z of g.index.array){v.fromBufferAttribute(pp,z).applyMatrix4(m.matrixWorld);n.fromBufferAttribute(nn,z).applyMatrix3(norm).normalize();arr.push(v.x,v.y,v.z,n.x,n.y,n.z,0,0,col?col.getX(z):1,col?col.getY(z):1,col?col.getZ(z):1,0,0,0,0)}
  const file=folder+'/'+specimen+'-'+batches.length+'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(arr).buffer));batches.push({file,count:arr.length/15,name:'actual hood grid and reinforcing ribs',basic:false,map:null,color:color.toArray(),alpha:0,normal:null,emit:null,specimen,front:false});
 }
 const mid=new THREE.Box3().setFromObject(p.node).getCenter(new THREE.Vector3()),pos=mid.toArray();
 const file=folder+'/scene.json',d=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{batches:[],cams:[]};d.batches.push(...batches);
 for(const offset of [[2.3,1.6,2.3],[-1.8,1.2,-2.1]])d.cams.push({i:d.cams.length,from:offset.map((v,i)=>v+pos[i]),target:pos,phase:[0,0,0,0],specimen});
 fs.writeFileSync(file,JSON.stringify(d));
}

(async()=>{
 for(const id of selected){
  assets[id]=await glb(id);
  const c=make(id),d=c.def;ctx.car=c;ctx.state='race';ctx.veh={vx:0,vz:0,speed:0,vf:0};ctx.save={};ctx.damagePct=0;ctx.displayQuote37=()=>{};ctx.paintCar=()=>{};
  const pt=new THREE.Vector3(.13,.62,d.L*.5-.035),dir=new THREE.Vector3(0,0,-1);
  a.impact36(c,pt,dir,15,0);a.record37(c,pt,dir,15,0);
  const h=c.hit36,p=h.parts[6];assert.equal(p.stage,2,id+' real front collision unlatched hood');
  assert(p.node?.visible&&c.glbMesh.material.userData.open27.value===1);
  for(let i=0;i<100;i++)a.animate36(c,1/60,0);
  assert(p.angle<.8&&!p.fold97&&p.stage===2);hoodVisual(c,p,'open');
  const orig=p.node.children[0].geometry.attributes.position.array.slice();
  ctx.veh.vz=13;ctx.veh.speed=13;ctx.veh.vf=13;
  for(let i=0;i<360;i++)a.animate36(c,1/60,13);
  assert(p.stage===2,id+' city speed no detachment');
  ctx.veh.vz=-22.3;ctx.veh.speed=22.3;ctx.veh.vf=-22.3;for(let i=0;i<120;i++)a.animate36(c,1/60,22.3);assert(p.stage===2&&p.angle<.8,id+' reverse airflow cannot rip hood');
  const glassBefore=[];c.glbGlass.traverse(o=>{if(o.material?.userData.break93)glassBefore.push([o,o.geometry.attributes.position.array.slice()])});
  ctx.veh.vz=22.3;ctx.veh.speed=22.3;ctx.veh.vf=22.3;
  let frames=0,shown=false;while(p.stage<3&&frames++<180){a.animate36(c,1/60,22.3);if(p.fold97&&!shown&&p.stage===2){hoodVisual(c,p,'folded');shown=true}}
  assert(p.stage===3&&p.fold97,id+' wind rips hood near 80');
  assert(p.node.children[0].geometry.attributes.position.count===31*28,'torn seam duplicated');
  assert(c.debris.some(b=>b.mesh.children.includes(p.node)));
  const log=ctx.save.damage37[id];assert(log.hood97.off&&log.hood97.fold);
  console.log(id,'detached after',frames,'frames at 80.3 km/h; angle',p.angle.toFixed(2),'windshield contact',h.hoodContact97,'glass',h.panes[0],'fold points',p.node.children[0].geometry.attributes.position.count);
  if(h.hoodContact97){assert(h.panes[0]>.4);assert(log.hood97.contact);const flex=Math.max(...glassBefore.map(([o,old])=>maxDiff(o.geometry.attributes.position.array,old)));assert(flex>.001&&flex<.024,id+' bounded local glass flex '+flex);console.log(id,'glass flex m',flex.toFixed(5))}
  const hContact=h.hoodContact97;
  a.repairCar(c);assert(!c.hit36&&c.debris.length===0&&c.glbMesh.material.userData.open27.value===0,'repair restores');
  ctx.state='menu';ctx.veh=null;a.restore37(c);
  assert(c.hit36.parts[6].stage===3&&!c.hit36.parts[6].node.visible&&c.debris.length===0,'saved detached hood stays off on cold launch');
  if(hContact)assert.deepEqual(c.hit36.hoodContact97,hContact,'saved glass contact reproduced');
  a.repairCar(c);scene.remove(c.root);
 }
})().catch(err=>{console.error(err);process.exit(1)});
