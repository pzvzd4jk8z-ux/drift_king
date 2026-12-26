/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39})`;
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
 const cam=mode==='rear'?[3.5,1.55,-4.5]:mode==='front'?[3.55,1.5,4.55]:[4.75,1.7,-.82],target=[0,.65,mode==='rear'?-1.35:mode==='front'?1.1:-.43];
 c.bodyG.traverse(m=>{
  if(!m.isMesh||!m.geometry?.attributes.position||!m.visible||Array.isArray(m.material)||m.material.transparent||m.userData.gone)return;
  for(let o=m.parent;o&&o!==c.bodyG;o=o.parent)if(!o.visible)return;
  if(m!==c.glbMesh&&m.material!==c.glbMesh.material&&!a.belongs72(c,m))return;
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,arr=[],v=new THREE.Vector3(),n=new THREE.Vector3(),norm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld),max=Math.min(g.index?.count??g.attributes.position.count,g.drawRange.count),mat=m.material;
  const body=m===c.glbMesh||mat===c.glbMesh.material;let color=body?new THREE.Color('#245aa8').convertSRGBToLinear():mat.color||new THREE.Color(.4,.4,.4);
  if(process.env.BASELINE100&&m.parent?.name?.startsWith('Inner wheelhouse'))color=color.clone().multiplyScalar(.255);
  for(let k=0;k<max;k+=3){const ia=g.index?.array,i=ia?ia[k]:k,j=ia?ia[k+1]:k+1,l=ia?ia[k+2]:k+2;if(i===j||j===l||i===l)continue;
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

(async()=>{
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def,rest=c.glbMesh.userData.orig.slice();
  ctx.car=c;ctx.selCar=id;ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.showMsg=()=>{};ctx.gHeightFast=()=>0;ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';ctx.save={};
  // This is the actual GLB extraction, not a proxy standalone wheelhouse.
  const sides=[2,4];const n=new THREE.Vector3(-1,0,0);cust.body='#245aa8';
  for(const wing of sides){
   const loc=c.glbMesh.userData.wheels[wing-2],point=new THREE.Vector3(d.W*.47,.55,loc.cz);
   point.half95=.23;
   if(process.env.REPLAY100){
    for(let i=0;i<6&&c.hit36?.parts[wing].stage!==3;i++){a.impact36(c,point,n,10,0);a.record37(c,point,n,10,0)}
   }else{
    a.impact36(c,point,n,10,0);a.record37(c,point,n,10,0);
    const p=c.hit36.parts[wing];if(p.stage<2)a.stress36(c,wing,(wing===2?13.1:20.1)-p.load,1,n,point);
    if(p.stage<3)a.stress36(c,wing,(wing===2?22.1:34.1)-p.load,1,n,point);
   }
   assert.equal(c.hit36.parts[wing].stage,3);
   const arch=c.flares38?.[wing-2];if(arch&&!arch.wd)assert(arch.parts.every(m=>m.parent===c.hit36.parts[wing].node),id+' stock arch remains on detached wing');

  }
  ctx.state='menu';a.flushAttach72(c);c.root.updateMatrixWorld(true);
  for(const p of c.hit36.parts)if(p.stage===3&&p.node)p.node.visible=false;
  export95(c,id+'-front','front');export95(c,id+'-rear','rear');
  const i=c.bodyG.children.filter(v=>v.name.startsWith('Inner wheelhouse'));
  assert.equal(i.length,2);
  const stats=i.map(g=>{const b=new THREE.Box3().setFromObject(g),out=g.children.filter(m=>m.isMesh);return {id:g.name,draw:out.length,tri:out.reduce((t,m)=>t+(m.geometry.index?.count||m.geometry.attributes.position.count)/3,0),min:b.min.toArray(),max:b.max.toArray()}});
  assert(stats.every(x=>x.draw<=9&&x.tri<13000));
  if(!process.env.BASELINE100){
   for(const g of i){
    assert(g.userData.structure100&&g.children.some(o=>o.name==='Curved wheel tub and rolled flange'));
    assert(g.children.some(o=>o.name.includes('Pressed'))&&g.children.some(o=>o.name.includes('perforated')));
    for(const m of g.children){const p=m.geometry.attributes.position.array;assert(p.every(Number.isFinite));assert(m.material.envMapIntensity>=.46)}
   }
   const rim=c.bodyG.children.filter(v=>v.name.startsWith('Torn seam '));assert(rim.length===2&&rim.every(m=>m.geometry.index.count>0));
  }
  if(process.env.REPLAY100){
    const snapshots=i.map(g=>g.children.map(m=>m.geometry.attributes.position.array.slice())),log=ctx.save.damage37[id];
    for(const g of i)for(const m of g.children)assert(c.hit36.attach72.get(m)?.stiff100===.72);
    reset(c);ctx.save={damage37:{[id]:log}};ctx.veh=null;ctx.state='menu';a.restore37(c);a.flushAttach72(c);
    const inner=c.bodyG.children.filter(v=>v.name.startsWith('Inner wheelhouse'));
    assert.equal(inner.length,2);
    for(let j=0;j<inner.length;j++)for(let k=0;k<inner[j].children.length;k++)assert(maxDiff(inner[j].children[k].geometry.attributes.position.array,snapshots[j][k])<1e-5,'deterministic inner repair restoration');
  }
  console.log(id,JSON.stringify(stats));reset(c);assert(!c.bodyG.children.some(o=>o.name.startsWith('Inner wheelhouse')||o.name.startsWith('Torn seam ')));scene.remove(c.root);
 }
})().catch(e=>{console.error(e);process.exit(1)});
