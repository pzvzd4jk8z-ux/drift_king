/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE105||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function makeWheel(','// ---------- салон (вид от первого лица) ----------')+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({coolingState105:typeof coolingState105==='undefined'?null:coolingState105,updateCoolant105:typeof updateCoolant105==='undefined'?null:updateCoolant105,radPoint105:typeof radPoint105==='undefined'?null:radPoint105,CARS,deck29,deckY29,profile27,stressSpoiler104,frontCarrier104,bindWindow104,followWindow104,makeWheel,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,frontLinks102,syncFront102,stressDoor102,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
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
function exportVisual(c,name){
 const folder=process.env.VISUAL;if(!folder)return;fs.mkdirSync(folder,{recursive:true});const list=[],cam=[c.def.W*1.65,1.35,sign*(c.def.L*.5+4.0)],target=[0,.63,sign*c.def.L*.29];
 c.root.updateMatrixWorld(true);
 c.bodyG.traverse(m=>{
  if(!m.isMesh||!a.belongs72(c,m)&&m.parent!==c.bodyG&&!m.parent?.userData.hinged72||m.material?.transparent||Array.isArray(m.material)||!m.geometry?.attributes.position||!m.visible)return;
  for(let o=m.parent;o&&o!==c.bodyG;o=o.parent)if(!o.visible)return;
  if(m===c.glbMesh||m.material===c.glbMesh.material||c.optics40.children.includes(m)||m.parent?.name?.startsWith('Lamp mount')||m.parent===c.kit||c.trim36.some(x=>x===m||m.parent===x)){
   const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,uv=g.attributes.uv,col=g.attributes.color,arr=[],v=new THREE.Vector3(),n=new THREE.Vector3(),norm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
   const max=Math.min(g.index?.count??g.attributes.position.count,g.drawRange.count),mat=m.material,body=(m===c.glbMesh||mat===c.glbMesh.material),color=body?new THREE.Color(c.def.defColor).convertSRGBToLinear():mat.color||new THREE.Color(1,1,1);
   const r=c.optics40.children[1].geometry.attributes.aRest72,u=getUnit(c,corner),[,lo,,hi]=u.spans[1],bb=new THREE.Box3();
   for(let j=lo;j<hi;j++)bb.expandByPoint(new THREE.Vector3().fromBufferAttribute(r,j));
   for(let k=0;k<max;k+=3){const ia=g.index?.array,i=ia?ia[k]:k,j=ia?ia[k+1]:k+1,l=ia?ia[k+2]:k+2;if(i===j||j===l||i===l)continue;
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


function export95(c,name,mode){
 const folder=process.env.OUT;if(!folder)return;fs.mkdirSync(folder,{recursive:true});
 c.root.updateMatrixWorld(true);const list=[],sign=mode==='rear'?-1:1;
 const cam=mode==="front"?[1.0,1.13,4.0]:[3.4,1.13,.05],target=mode==="front"?[0,.55,1.35]:[0,.65,.0];
 (process.env.WHEELS102?c.root:c.bodyG).traverse(m=>{
  if(!m.isMesh||!m.geometry?.attributes.position||!m.visible||Array.isArray(m.material)||m.material.transparent||m.userData.gone)return;
  for(let o=m.parent;o&&o!==c.bodyG;o=o.parent)if(!o.visible)return;
  // include actual exposed suspension and bay geometry
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,arr=[],v=new THREE.Vector3(),n=new THREE.Vector3(),norm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld),max=Math.min(g.index?.count??g.attributes.position.count,g.drawRange.count),mat=m.material;
  const body=m===c.glbMesh||mat===c.glbMesh.material;let color=body?new THREE.Color('#245aa8').convertSRGBToLinear():mat.color||new THREE.Color(.4,.4,.4);
  if(process.env.BASELINE100&&m.parent?.name?.startsWith('Inner wheelhouse'))color=color.clone().multiplyScalar(.255);
  for(let k=0;k<max;k+=3){const ia=g.index?.array,i=ia?ia[k]:k,j=ia?ia[k+1]:k+1,l=ia?ia[k+2]:k+2;if(i===j||j===l||i===l)continue;
   if(m===c.glbMesh&&m.material.userData.open27.value>.5){
    const r=g.attributes.aRest72,x=(r.getX(i)+r.getX(j)+r.getX(l))/3,y=(r.getY(i)+r.getY(j)+r.getY(l))/3,z=(r.getZ(i)+r.getZ(j)+r.getZ(l))/3,pr=a.profile27(c.def.id);
    // Approximate the real hood-opening shader using the same rest-space cut.
    if(z>pr.start&&z<pr.end-pr.arc*x*x&&y>.28&&Math.abs(x)<pr.width(z))continue
   }
   for(const z of [i,j,l]){v.fromBufferAttribute(pp,z).applyMatrix4(m.matrixWorld);n.fromBufferAttribute(nn,z).applyMatrix3(norm).normalize();
    const dd=g.attributes.aDent98,rr=g.attributes.aRest72||pp;const side=Math.abs(nn.getX(z))>.50;arr.push(v.x,v.y,v.z,n.x,n.y,n.z,0,0,co&&m.material.vertexColors?co.getX(z):1,co&&m.material.vertexColors?co.getY(z):1,co&&m.material.vertexColors?co.getZ(z):1,dd?dd.getX(z):0,dd?dd.getY(z):0,side?rr.getZ(z):rr.getX(z),rr.getY(z))}
  }
  if(!arr.length)return;const f=folder+'/'+name+'-'+list.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));list.push({file:f,count:arr.length/15,name:m.name||'actual geometry',basic:false,map:null,color:color.toArray(),alpha:0,normal:null,emit:null,specimen:name,front:false});
 });
 const file=folder+'/scene.json',d=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{batches:[],cams:[]};d.batches.push(...list);d.cams.push({i:0,from:cam,target,phase:[0,0,0,0],specimen:name});fs.writeFileSync(file,JSON.stringify(d))
}
function frameCollision(d,kind,goal=10.4,rear=false){
 const mass=kind==='truck'?8500:1400,H=kind==='truck'?3.25:1.45,L=kind==='truck'?8.1:4.4,W=kind==='truck'?2.43:1.75;
 let speed=16,result=null;
 for(let i=0;i<5;i++){
  const v=new a.Vehicle(d),o={x:rear?0:d.W/2+W/2-.17,z:rear?-d.L/2-L/2+.17:-.36,h:0,L,W,H,mass,kind95:kind,vx:0,vz:0,cool:0,y:0};
  v.reset(0,0,0);if(rear)v.vz=-speed;else v.vx=speed;a.resetTrafficDamage44(o);assert(v.bump(o));assert(v.events.length);
  const event=v.events[0];result={v,event};speed*=goal/(-event.vn);
 }
 assert(Math.abs(-result.event.vn-goal)<.02);return result
}
function reset(c){
 a.clear36(c);const g=c.glbMesh.geometry;g.attributes.position.array.set(c.glbMesh.userData.orig);g.attributes.position.needsUpdate=true;
 g.attributes.normal.array.set(c.glbMesh.userData.origNor||g.attributes.normal.array);g.computeVertexNormals();c.glbMesh.userData.dmg.fill(0);c.glbMesh.material.userData.lamp37.value.set(0,0,0,0);
 c.damage=0;c.debris=[];ctx.save={};
}
function summary(c,rest,region){
 const pp=c.glbMesh.geometry.attributes.position.array;let max=0,mean=0,n=0,vertical=0;
 for(let i=0;i<pp.length;i+=3){if(!region(rest[i],rest[i+1],rest[i+2]))continue;
  const delta=Math.hypot(pp[i]-rest[i],pp[i+1]-rest[i+1],pp[i+2]-rest[i+2]);max=Math.max(max,delta);mean+=delta;vertical=Math.max(vertical,Math.abs(pp[i+1]-rest[i+1]));n++;
 }
 return {max,mean:mean/n,vertical,n}
}


function anchorAt(t,p){const v=[0,0,0];for(let k=0;k<3;k++)for(let j=0;j<3;j++)v[j]+=t.weights[k]*p[t.ids[k]*3+j];return v}
function oldWall(c){
 const d=c.def,wn=d.win,ws=c.glbMesh.material.userData.fitGlass?.ws?.c0,conv=!!wn.conv;if(conv)return [];
 const w=Math.max(.46,Math.min(wn.xMax-.14,d.W*.41)),yb=Math.min(wn.y0-.03,ws?ws.y-.05:wn.y0-.03),yf=Math.max(.34,yb-.52);
 const zr=Math.max(wn.z0+.12,wn.rz0-.25),zd=Math.min(wn.z1-.14,wn.rz1+.44,ws?ws.z-.20:9),len=Math.max(.9,zd-zr+.32);
 const list=[];for(const s of [-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(.05,yb-yf+.04,len),new THREE.MeshStandardMaterial({color:new THREE.Color('#14161d').convertSRGBToLinear()}));m.position.set(s*w,(yf+yb)*.5,(zr+zd)*.5);c.glbCabin.add(m);list.push(m)}return list
}


function stats104(c,rest,nor,kind){
 const d=c.def,p=c.glbMesh.geometry.attributes.position.array,m=[];
 for(let i=0;i<rest.length;i+=3){
  const [x,y,z]=rest.subarray(i,i+3),r=a.deck29[d.id];
  if(kind==='deck'){
   if(z>-d.L*.5+.81||Math.abs(x)>d.W*.32||nor[i+1]<.5||y<.65||y>1.16)continue;
   if(r&&Math.abs(y-a.deckY29(d.id,x,z))>.048)continue;
  }else if(kind==='far'){if(z<d.L*.25||y<.35)continue}
  else if(kind==='roof'){if(y<1.10||Math.abs(z)>.75)continue}
  m.push([p[i]-x,p[i+1]-y,p[i+2]-z]);
 }
 if(!m.length)return {n:0,max:0,vertical:0,spread:0};
 return {n:m.length,max:Math.max(...m.map(v=>Math.hypot(...v))),vertical:Math.max(...m.map(v=>Math.abs(v[1]))),spread:Math.max(...m.map(v=>v[1]))-Math.min(...m.map(v=>v[1]))};
}

function section105(c,rest,which){
 const d=c.def,[F,B,bot,belt]=a.detailing[d.id][0],p=c.glbMesh.geometry.attributes.position.array,w=d.W*.5,values=[];
 for(let i=0;i<rest.length;i+=3){
  const [x,y,z]=rest.subarray(i,i+3);
  if(x<w*.67||z<B+.18||z>F-.12)continue;
  if(which==='upper'&&Math.abs(y-belt)>.075||which==='lower'&&(y<bot-.13||y>bot+.055))continue;
  values.push([rest[i]-p[i],p[i+1]-y,p[i+2]-z]);
 }
 assert(values.length>12,d.id+' rail vertices '+which);
 const a0=values.map(v=>v[0]),mean=a0.reduce((s,v)=>s+v,0)/a0.length;
 return {n:a0.length,mean,max:Math.max(...a0),spread:Math.max(...a0)-Math.min(...a0),vertical:Math.max(...values.map(v=>Math.abs(v[1]))),longitudinal:Math.max(...values.map(v=>Math.abs(v[2])))};
}
function kitStats105(c){
 const [F,B,bot]=a.detailing[c.def.id][0],w=c.def.W*.5,vals=[];
 for(const r of c.hit36.attach72.values())if(r.m.parent===c.kit){
  for(let i=0;i<r.body.length;i+=3){
   const [x,y,z]=r.body.subarray(i,i+3);if(x<w*.70||y<bot-.17||y>bot+.07||z<B+.18||z>F-.12)continue;
   vals.push([-r.delta[i],r.delta[i+1],r.delta[i+2]])
  }
 }
 if(!vals.length)return {n:0,mean:0,vertical:0};return {n:vals.length,mean:vals.reduce((s,v)=>s+v[0],0)/vals.length,vertical:Math.max(...vals.map(v=>Math.abs(v[1])))}
}
(async()=>{
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def,rest=c.glbMesh.userData.orig.slice(),w=d.W*.5,l=d.L*.5,[F,B,bot,belt]=a.detailing[id][0],z=id==='chaser'?.26:(F+B)*.5;
  ctx.car=c;ctx.selCar=id;ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.showMsg=()=>{};ctx.gHeightFast=()=>0;ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';ctx.save={};
  function hit(x,y,z,dx,dz,energy){const pt=new THREE.Vector3(x,y,z),dir=new THREE.Vector3(dx,0,dz).normalize();pt.half95=.26;a.impact36(c,pt,dir,energy,0);a.record37(c,pt,dir,energy,0);a.flushAttach72(c)}
  const base=!!process.env.BASE105;
  for(let i=0;i<3;i++)hit(w*.95,(bot+belt)*.53,z,-1,0,12.5);
  const upper=section105(c,rest,'upper'),lower=section105(c,rest,'lower'),kit=kitStats105(c);
  assert(!Object.values(c.hit36.doors102||{}).some(p=>p.off),'moderate side dents do not simply detach door');
  if(!base){assert(upper.max>.075&&upper.vertical>.027&&upper.longitudinal>.014,id+' upper beltline actually folds '+JSON.stringify(upper));assert(lower.max>.06&&lower.vertical>.025,id+' lower rail actually folds '+JSON.stringify(lower));assert(kit.n>10&&kit.mean>.025,id+' attached skirt follows sill '+JSON.stringify(kit));}
  export95(c,id+'-side','rear');
  let log=ctx.save.damage37[id],snap=c.glbMesh.geometry.attributes.position.array.slice();reset(c);ctx.save={damage37:{[id]:log}};ctx.veh=null;ctx.state='menu';a.restore37(c);a.flushAttach72(c);assert(maxDiff(snap,c.glbMesh.geometry.attributes.position.array)<1e-5,'side replay');
  if(base){console.log(id,JSON.stringify({upper,lower,kit}));reset(c);scene.remove(c.root);continue}
  reset(c);ctx.veh={speed:0,vf:0,vx:0,vz:0};ctx.state='race';
  // A low-energy nose tap creates neither puncture nor engine displacement.
  hit(.02,.42,l-.06,0,-1,4.0);assert(!c.hit36.cooling105?.holes.length);assert((c.hit36.cooling105?.engine.back||0)<.0001);
  // A medium impact crushes the core, but does not puncture it.
  hit(.02,.41,l-.06,0,-1,10.5);let q=c.hit36.cooling105;assert(q.dents.length&&q.holes.length===0,id+' moderate radiator deformation only');
  // A hard offset hit tears the core, displaces the rigid engine and spills coolant.
  hit(.12,.43,l-.06,-.12,-.992,23);q=c.hit36.cooling105;assert(q.holes.length&&q.engine.back>.025&&q.engine.back<.17,id+' genuine puncture and engine movement');
  assert(q.group&&q.engineObject&&q.engineObject.position.z<-.015);
  const core=q.group.children.find(m=>m.name==='Real radiator tube core'),fins=q.group.children.find(m=>m.name.includes('Corrugated'));
  assert(core&&fins&&core.geometry.drawRange.count<core.geometry.index.count&&fins.geometry.drawRange.count<fins.geometry.index.count);
  const crush=maxDiff(core.geometry.attributes.position.array,core.userData.cooling105.rest);assert(crush>.075&&crush<.40,id+' physical radiator crush '+crush);
  ctx.state='menu';a.animate36(c,1/60,0);export95(c,id+'-crushed-radiator','front');
  ctx.state='race';for(let i=0;i<180;i++)a.updateCoolant105(c,1/60);
  assert(q.fluid<.98&&q.fluid>.5,id+' coolant drains gradually '+q.fluid);
  assert(q.fx.drops.count>0&&q.fx.drops.count<=64&&q.fx.wet.count<=48&&q.fx.wet.count>0);
  const source=a.radPoint105(c,q.holes[0].x,q.holes[0].y,q.profile.z+.052);assert(source.z<q.profile.z+.045);
  const fluid=q.fluid,coreSnap=core.geometry.attributes.position.array.slice(),finsSnap=fins.geometry.attributes.position.array.slice(),coreCount=core.geometry.drawRange.count;
  log=ctx.save.damage37[id];snap=c.glbMesh.geometry.attributes.position.array.slice();const drops=q.fx.drops,wet=q.fx.wet;
  reset(c);assert(!drops.parent&&!wet.parent&&maxDiff(rest,c.glbMesh.geometry.attributes.position.array)<1e-6,'repair removes coolant visual, resets body');
  ctx.save={damage37:{[id]:log}};ctx.veh=null;ctx.state='menu';a.restore37(c);a.flushAttach72(c);const replay=c.hit36.cooling105;
  assert.equal(replay.fluid,fluid);assert(!replay.fx,'do not replay old particle emissions');assert.equal(replay.holes.length,q.holes.length);assert.equal(replay.engine.back,q.engine.back);
  const core2=replay.group.children.find(m=>m.name==='Real radiator tube core'),fins2=replay.group.children.find(m=>m.name.includes('Corrugated'));
  assert.equal(core2.geometry.drawRange.count,coreCount);assert(maxDiff(core2.geometry.attributes.position.array,coreSnap)<1e-6&&maxDiff(fins2.geometry.attributes.position.array,finsSnap)<1e-6,'cooling geometry exact replay');assert(maxDiff(snap,c.glbMesh.geometry.attributes.position.array)<1e-5);
  if(id==='s15'&&process.env.DRAIN105){ctx.veh={speed:0,vx:0,vz:0};ctx.state='race';for(let i=0;i<3600;i++)a.updateCoolant105(c,1/30);assert.equal(replay.cool106.main,0);assert.equal(replay.cool106.reserve,.06);assert.equal(replay.fx.drops.count,0);ctx.state='menu';for(let i=0;i<1200;i++)a.updateCoolant105(c,1/30);assert.equal(replay.cool106.reserve,0);assert.equal(replay.fluid,0)}
  console.log(id,JSON.stringify({upper,lower,kit,engineBack:q.engine.back,radiatorCrush:crush,holes:q.holes.length,removedTriangles:(core.geometry.index.count-core.geometry.drawRange.count)/3,fluidAfter3s:fluid,particles:q.fx.drops.count}));
  reset(c);scene.remove(c.root)
 }
})().catch(e=>{console.error(e);process.exit(1)});
