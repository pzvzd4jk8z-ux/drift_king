/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE106||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('function makeWheel(','// ---------- салон (вид от первого лица) ----------')+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+chunk('function updateDebris(','// эффекты шин, дым, выхлоп')+`
 ({coolantThermal106:typeof coolantThermal106==='undefined'?null:coolantThermal106,updateDebris,coolingState105:typeof coolingState105==='undefined'?null:coolingState105,updateCoolant105:typeof updateCoolant105==='undefined'?null:updateCoolant105,radPoint105:typeof radPoint105==='undefined'?null:radPoint105,CARS,deck29,deckY29,profile27,stressSpoiler104,frontCarrier104,bindWindow104,followWindow104,makeWheel,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,frontLinks102,syncFront102,stressDoor102,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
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


function export105Fx(c,r,label){
 const folder=process.env.OUT;if(!folder)return;fs.mkdirSync(folder,{recursive:true});
 // Native verification of actual world positions and geometry: use camera
 // translated with the car, not a separately imagined effect.
 const list=[],specimen=c.def.id+'-'+label,root=c.root.position;
 c.root.updateMatrixWorld(true);
 function mesh(m,matrix,mat,name){
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,arr=[],v=new THREE.Vector3(),n=new THREE.Vector3(),norm=new THREE.Matrix3().getNormalMatrix(matrix),max=Math.min(g.index?.count??pp.count,g.drawRange.count),base=mat.color||new THREE.Color(.4,.4,.4);
  for(let k=0;k<max;k+=3){const ia=g.index?.array,i=ia?ia[k]:k,j=ia?ia[k+1]:k+1,l=ia?ia[k+2]:k+2;if(i===j||j===l||i===l)continue;
   if(m===c.glbMesh&&m.material.userData.open27.value>.5){const r=g.attributes.aRest72,x=(r.getX(i)+r.getX(j)+r.getX(l))/3,y=(r.getY(i)+r.getY(j)+r.getY(l))/3,z=(r.getZ(i)+r.getZ(j)+r.getZ(l))/3,pr=a.profile27(c.def.id);if(z>pr.start&&z<pr.end-pr.arc*x*x&&y>.28&&Math.abs(x)<pr.width(z))continue}
   for(const z of [i,j,l]){v.fromBufferAttribute(pp,z).applyMatrix4(matrix).sub(root);if(nn)n.fromBufferAttribute(nn,z).applyMatrix3(norm).normalize();else n.set(0,1,0);arr.push(v.x,v.y,v.z,n.x,n.y,n.z,0,0,co&&mat.vertexColors?co.getX(z):1,co&&mat.vertexColors?co.getY(z):1,co&&mat.vertexColors?co.getZ(z):1,0,0,0,0)}
  }
  if(!arr.length)return;const f=folder+'/'+specimen+'-'+list.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));list.push({file:f,count:arr.length/15,name,basic:false,map:null,color:(m===c.glbMesh||mat===c.glbMesh.material?new THREE.Color('#245aa8').convertSRGBToLinear():base).toArray(),alpha:0,normal:null,emit:null,specimen,front:false});
 }
 c.bodyG.traverse(m=>{if(!m.isMesh||!m.visible||!m.geometry?.attributes.position||m.material.transparent||Array.isArray(m.material))return;for(let p=m.parent;p&&p!==c.bodyG;p=p.parent)if(!p.visible)return;mesh(m,m.matrixWorld,m.material,m.name)});
 const fx=r.fx,mat4=new THREE.Matrix4();
 if(fx?.jet.visible)mesh(fx.jet,fx.jet.matrixWorld,fx.jet.material,'Actual coolant jet');
 for(const m of [fx?.drops,fx?.wet,fx?.steam])if(m?.visible)for(let i=0;i<m.count;i++){m.getMatrixAt(i,mat4);mesh(m,mat4,m.material,m.name)}
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(34,24).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:new THREE.Color('#45494b').convertSRGBToLinear()}));floor.position.set(root.x,label==='garage'?.12:0,root.z);floor.updateMatrix();mesh(floor,floor.matrix,floor.material,'Actual floor height');
 const file=folder+'/scene.json',d=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{batches:[],cams:[]};d.batches.push(...list);
 const cam=label==='garage'?[3.5,1.8,3.8]:[2.9,1.8,-5.7];d.cams.push({i:d.cams.length,from:cam,target:[0,.48,0],phase:[0,0,0,0],specimen});fs.writeFileSync(file,JSON.stringify(d))
}

const road={N:1,query(x,z,i,q){return Object.assign(q,{idx:0,hw:6,lat:x,lx:1,lz:0,tx:0,tz:1,y:0,cx:0,cz:z})}};
function actualHit(c,spd,ang){
 const d=c.def,v=new a.Vehicle(d),h=Math.PI/2-ang,front=Math.sin(h)*d.L/2+Math.abs(Math.cos(h))*d.W/2;
 v.reset(6-front+.02,0,h);v.vx=spd*Math.sin(h);v.vz=spd*Math.cos(h);v.collide(road,1/240);
 assert(v.events.some(e=>e.kind70==='rail'));ctx.veh=v;ctx.track=road;ctx.state='race';ctx.car=c;
 a.handleImpacts(1/240);a.flushAttach72(c);
 return v.events[0]
}
function close(a,b,t=.00001){return Math.abs(a-b)<t}
(async()=>{
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def,rest=c.glbMesh.userData.orig.slice();
  ctx.car=c;ctx.selCar=id;ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};const messages=[];ctx.showMsg=(s)=>messages.push(s);ctx.gHeightFast=()=>0;ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';ctx.save={};ctx.track=road;c.damage=0;let checkpoints=0;ctx.saveSave=()=>{checkpoints++};
  if(process.env.TRAFFIC_ONLY106){
   let count=0,last=null;for(let j=0;j<4;j++){
    const v=new a.Vehicle(d),other={x:1.3,z:d.L*.5+2.2-.17,h:0,L:4.4,W:1.75,H:1.42,mass:1400,kind95:'car',vx:0,vz:0,cool:0,y:0};
    v.reset(0,0,0);v.vz=35;a.resetTrafficDamage44(other);assert(v.bump(other));last=v.events[0];ctx.veh=v;a.handleImpacts(1/240);count++;
    if(c.hit36?.cooling105?.holes.length)break
   }
   assert(c.hit36.cooling105.holes.length,'repeated actual offset highway traffic crashes puncture core');console.log(id,'actual traffic punctured after',count,'offset hits, severity',-last.vn);reset(c);scene.remove(c.root);continue
  }

  // Actual physics support point, mild head-on collision cannot puncture.
  actualHit(c,4.0,0);assert(!c.hit36?.cooling105?.holes.length);
  reset(c);c.dmgF=c.dmgR=0;
  // Test exact old failing case: a glancing frontal hit selects the OUTER
  // front corner despite a nearly longitudinal normal.
  const e=actualHit(c,21,.28),offset=Math.abs(e.ll),old=!!process.env.BASE106;
  assert(offset>d.W*.45&&e.lx>d.L*.45&&-e.vn>13,id+' real outer corner event');
  const r=c.hit36.cooling105;
  if(old){assert(!r?.holes.length);console.log(id,'V105 failed real corner hit',JSON.stringify({offset,energy:-e.vn,holes:r?.holes.length||0}));reset(c);scene.remove(c.root);continue}
  assert(r?.holes.length,id+' actual severe angled frontal collision must rupture cooling tube');
  assert(r.cool106&&r.cool106.main===.92);
  if(process.env.EARLYGARAGE106){
   // Garage can have a full/partly filled radiator, not only trapped residual.
   ctx.state='menu';ctx.track=null;ctx.gHeightFast=()=>{throw new Error('garage must not query race height')};c.root.position.set(1500,.12,1500);c.root.rotation.set(0,0,0);
   for(let i=0;i<90;i++)a.updateDebris(1/30);
   assert(r.cool106.main<.92&&r.cool106.reserve===.06&&r.fx.garagePool&&r.fx.wet.count>0);
   const main=r.cool106.main;
   ctx.state='race';ctx.track=road;ctx.gHeightFast=()=>0;c.root.position.set(0,.02,0);
   a.updateDebris(1/30);assert(r.cool106.main<main&&!r.fx.garagePool,'return to track continues the same inventory')
  }

  // Start driving: actual updateDebris entry point, track and world transforms.
  ctx.veh.speed=26;ctx.veh.vx=0;ctx.veh.vz=26;ctx.veh.thr=.88;ctx.veh.rpm=d.redline*.86;
  c.root.position.set(0,.02,0);c.root.rotation.set(0,0,0);
  let emitted=0,wet=0,jet=false,vapor=false,firstBoil=-1,empty=-1,peakTemp=90,power=1,log=null;
  const dt=1/30,secs=id==='s15'?120:65;
  for(let i=0;i<secs/dt;i++){
   c.root.position.z+=ctx.veh.vz*dt;
   // Actual scene update, including particles and state. No direct calls to the visual helper.
   a.updateDebris(dt);
   const fx=r.fx;if(fx){emitted=Math.max(emitted,fx.drops.count);wet=Math.max(wet,fx.wet.count);jet=jet||fx.jet.visible;vapor=vapor||fx.steam.count>0}
   const q=r.cool106;peakTemp=Math.max(peakTemp,q.temp);power=Math.min(power,ctx.veh.coolantPower106??1);
   if(q.temp>=108&&firstBoil<0)firstBoil=i*dt;if(q.main===0&&empty<0)empty=i*dt;
   if(i===90&&process.env.OUT)export105Fx(c,r,'race');if(firstBoil>=0&&i===Math.floor(firstBoil/dt)+55&&process.env.OUT)export105Fx(c,r,'boiling');
  }
  assert(jet&&emitted>0&&wet>0&&wet<=48&&emitted<=64,'visible jet, droplets and road trail');
  assert(firstBoil>5&&vapor&&peakTemp>112&&power<.78,id+' actual overheat with steam and torque reduction');
  assert.equal(r.cool106.main,0);assert.equal(r.cool106.reserve,.06,'trapped garage residual never evaporates/drains on track');
  assert(messages.some(s=>s.includes('УТЕЧКА'))&&messages.some(s=>s.includes('ПЕРЕГРЕВ')));
  // Cold restore of a car that has exhausted the main reservoir still has
  // exactly the retained liquid in the low hoses.
  log=ctx.save.damage37[id];const saved={...log.coolant106},snap=c.glbMesh.geometry.attributes.position.array.slice(),holes=r.holes.map(h=>({...h})),raceFx=r.fx;
  reset(c);assert(!raceFx.jet.parent&&!raceFx.drops.parent&&!raceFx.wet.parent&&!raceFx.steam.parent,'repair disposes world particle objects');ctx.save={damage37:{[id]:log}};
  ctx.veh=null;ctx.state='menu';ctx.track=null;ctx.gHeightFast=()=>{throw new Error('garage must not query race height')};a.restore37(c);
  const g=c.hit36.cooling105;assert.deepEqual(g.cool106,saved);assert(!g.fx);assert.deepEqual(g.holes,holes);assert(maxDiff(snap,c.glbMesh.geometry.attributes.position.array)<1e-5);
  // Actual garage update entry point works even with no track at all.
  c.root.position.set(1500,.12,1500);c.root.rotation.set(0,0,0);
  for(let i=0;i<150;i++){a.updateDebris(dt);if(i===90&&process.env.OUT)export105Fx(c,g,'garage')}
  assert(g.cool106.reserve<.06&&g.cool106.reserve>=0&&g.fx.garagePool&&g.fx.wet.count>0,'residual garage leak accumulates pool');
  assert(g.fx.garagePool.p.y>.12&&g.fx.garagePool.p.y<.14,'garage wet spot exactly on floor');
  const poolBefore=g.fx.garagePool.volume;
  for(let i=0;i<1200;i++)a.updateDebris(dt);
  assert.equal(g.cool106.main,0);assert.equal(g.cool106.reserve,0);assert.equal(g.cool106.film,0);assert.equal(g.fluid,0);assert(!g.fx.jet.visible&&g.fx.drops.count===0,'finite garage liquid stops, wet pool remains');
  assert(g.fx.garagePool.volume>=poolBefore&&g.fx.garagePool.volume<=saved.reserve+saved.film+.001);
  assert(checkpoints>=2&&checkpoints<12,'garage depletion is periodically checkpointed, not saved per frame');
  const cleared=ctx.save.damage37[id];reset(c);ctx.save={damage37:{[id]:cleared}};ctx.veh=null;ctx.state='menu';ctx.track=null;a.restore37(c);
  for(let i=0;i<90;i++)a.updateDebris(dt);assert.equal(c.hit36.cooling105.fluid,0);assert(!c.hit36.cooling105.fx||!c.hit36.cooling105.fx.jet.visible&&c.hit36.cooling105.fx.drops.count===0,'reload does not magically refill');
  // Repair resets temperature/power as well as all visible effects.
  ctx.veh=new a.Vehicle(d);ctx.veh.coolantPower106=.44;ctx.car=c;a.clear36(c);assert.equal(ctx.veh.coolantPower106,1);
  if(process.env.TRAFFIC106){
   reset(c);ctx.save={};ctx.state='race';ctx.track=road;ctx.gHeightFast=()=>0;c.damage=0;
   // Actual offset SAT frontal traffic hits, not a synthetic severity.
   for(let j=0;j<4;j++){
    const v=new a.Vehicle(d),other={x:1.3,z:d.L*.5+2.2-.17,h:0,L:4.4,W:1.75,H:1.42,mass:1400,kind95:'car',vx:0,vz:0,cool:0,y:0};
    v.reset(0,0,0);v.vz=35;a.resetTrafficDamage44(other);assert(v.bump(other));ctx.veh=v;a.handleImpacts(1/240);
    if(c.hit36?.cooling105?.holes.length)break
   }
   assert(c.hit36.cooling105.holes.length,'repeated actual offset highway traffic crashes puncture core')
  }

  console.log(id,JSON.stringify({offset,impactEnergy:-e.vn,wet,emitted,firstBoil,empty,peakTemp,power,garageResidual:poolBefore,grade:'pass'}));scene.remove(c.root)
 }
})().catch(e=>{console.error(e);process.exit(1)});
