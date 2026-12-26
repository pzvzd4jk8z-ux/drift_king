/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,applyBodyDent98,stress36,record37,detailing})`;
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


function export95(c,name,mode){
 const folder=process.env.OUT;if(!folder)return;fs.mkdirSync(folder,{recursive:true});
 c.root.updateMatrixWorld(true);const list=[],sign=mode==='rear'?-1:1;
 const cam=mode==='rear'?[3.4,1.8,-4.8]:[4.75,1.7,-.82],target=[0,.68,mode==='rear'?-1.35:-.43];
 c.bodyG.traverse(m=>{
  if(!m.isMesh||!m.geometry?.index||!m.visible||Array.isArray(m.material)||m.material.transparent||m.userData.gone)return;
  for(let o=m.parent;o&&o!==c.bodyG;o=o.parent)if(!o.visible)return;
  if(m!==c.glbMesh&&m.material!==c.glbMesh.material&&!a.belongs72(c,m))return;
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,arr=[],v=new THREE.Vector3(),n=new THREE.Vector3(),norm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld),max=Math.min(g.index.count,g.drawRange.count),mat=m.material;
  const body=m===c.glbMesh||mat===c.glbMesh.material,color=body?new THREE.Color('#a9aeb3').convertSRGBToLinear():mat.color||new THREE.Color(.4,.4,.4);
  for(let k=0;k<max;k+=3){const ia=g.index.array,i=ia[k],j=ia[k+1],l=ia[k+2];if(i===j||j===l||i===l)continue;
   for(const z of [i,j,l]){v.fromBufferAttribute(pp,z).applyMatrix4(m.matrixWorld);n.fromBufferAttribute(nn,z).applyMatrix3(norm).normalize();
    const dd=g.attributes.aDent98,rr=g.attributes.aRest72||pp;const side=Math.abs(nn.getX(z))>.50;arr.push(v.x,v.y,v.z,n.x,n.y,n.z,0,0,1,1,1,dd?dd.getX(z):0,dd?dd.getY(z):0,side?rr.getZ(z):rr.getX(z),rr.getY(z))}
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

function diff(a0,b0){const v=[0,0,0];for(let i=0;i<a0.length;i++)v[i%3]=Math.max(v[i%3],Math.abs(a0[i]-b0[i]));return v}
function localMetrics(c,base,region){
 let n=0,p=[0,0,0],min=[0,0,0],max=[0,0,0],avg=[0,0,0];const a=c.glbMesh.geometry.attributes.position.array;
 for(let i=0;i<a.length;i+=3){if(!region(base[i],base[i+1],base[i+2]))continue;n++;for(let j=0;j<3;j++){const v=a[i+j]-base[i+j];p[j]=Math.max(p[j],Math.abs(v));min[j]=Math.min(min[j],v);max[j]=Math.max(max[j],v);avg[j]+=Math.abs(v)}}
 return {n,p,min,max,avg:avg.map(v=>v/Math.max(1,n))}
}
(async()=>{
 for(const id of selected){
  assets[id]=await glb(id);const c=make(id),d=c.def,rest=c.glbMesh.userData.orig.slice();
  ctx.car=c;ctx.selCar=id;ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.showMsg=()=>{};ctx.gHeightFast=()=>0;
  ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';ctx.save={};
  const wheels=c.glbMesh.userData.wheels,profile=a.detailing[id][0],quarter=wheels[2],axle=quarter.cz,cy=quarter.cyv??quarter.cy,rad=quarter.rv??quarter.r;
  const [F,B,bot,belt]=profile,doorZ=id==='chaser'?.29:(F+B)*.5,doorY=(bot+belt)*.5;
  const dir=new THREE.Vector3(-1,0,0),point=new THREE.Vector3(d.W*.5,doorY,doorZ);point.half95=.23;
  const doorField=a.makeDent72(d,point,dir,12,0,wheels);assert(doorField.doorLoad>.3);
  a.damageState36(c);a.applyBodyDent98(c,{...doorField,doorLoad:0,quarter99:[]});
  const baseline=c.glbMesh.geometry.attributes.position.array.slice();reset(c);ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';
  a.impact36(c,point,dir,12,0);a.record37(c,point,dir,12,0);a.flushAttach72(c);
  const a1=c.glbMesh.geometry.attributes.position.array,doorExtra=diff(a1,baseline);
  assert(doorExtra[0]>.025&&doorExtra[1]>.005,id+' genuine additional door deformation '+doorExtra);
  const door=localMetrics(c,rest,(x,y,z)=>x>d.W*.4&&y>bot+.07&&y<belt-.07&&Math.abs(z-doorZ)<.39);
  assert(door.n>15&&door.p[0]>.13,id+' door skin intrusion '+JSON.stringify(door));
  assert(localMetrics(c,rest,(x)=>x<-d.W*.3).p[0]<.002);
  if(id==='chaser'){
   let far=0;for(let i=0;i<rest.length;i+=3)if(rest[i]>.57&&rest[i+2]<-.31&&rest[i+2]>-1.10&&rest[i+1]>.36&&rest[i+1]<.90)far=Math.max(far,Math.abs(a1[i]-baseline[i]));
   assert(far<.003,'new door-specific force cannot bend the second door '+far);
  }
  export95(c,id+'-door','side');
  let log=ctx.save.damage37[id],saved=a1.slice();reset(c);ctx.save={damage37:{[id]:log}};ctx.veh=null;ctx.state='menu';a.restore37(c);a.flushAttach72(c);assert(maxDiff(saved,c.glbMesh.geometry.attributes.position.array)<1e-5,'door replay');
  const results=[];
  for(const [label,h,dz,dx,dirZ] of [['low',.51,.03,-1,0],['high',.86,.11,-.94,.34],['rear',.65,-.66,-.32,.947]]){
   reset(c);ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';
   const p=new THREE.Vector3(d.W*.47,h,Math.max(-d.L*.5+.07,axle+dz)),n=new THREE.Vector3(dx,0,dirZ).normalize();p.half95=.23;
   if(label==='rear')p.z=-d.L*.5+.11;
   const field=a.makeDent72(d,p,n,12,0,wheels);assert(field.quarter99[0].load>.13,JSON.stringify(field));
   a.damageState36(c);a.applyBodyDent98(c,{...field,doorLoad:0,quarter99:[]});
   const base=c.glbMesh.geometry.attributes.position.array.slice();reset(c);ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';
   a.impact36(c,p,n,12,0);a.record37(c,p,n,12,0);a.flushAttach72(c);
   const full=c.glbMesh.geometry.attributes.position.array,region=(x,y,z)=>x>d.W*.36&&y>.20&&y<1.10&&Math.abs(z-axle)<.78;
   const total=localMetrics(c,rest,region),extra=localMetrics(c,base,region); // base is deformed but spatial selection remains comparable
   const added=diff(full,base);
   assert(added[0]>.015&&added[1]>.010&&added[2]>.009,id+' volume '+label+' '+added);
   assert(total.n>20&&total.p[0]>.07&&total.p[1]>.018&&total.p[2]>.012,id+' quarter deformation '+JSON.stringify(total));
   if(label!=='rear')assert(localMetrics(c,rest,x=>x<-d.W*.3).p[0]<.004,'opposite flank protected');
   if(label==='low')export95(c,id+'-quarter-low','rear');
   if(label==='high')export95(c,id+'-quarter-high','rear');
   if(label==='rear')export95(c,id+'-quarter-rear','rear');
   results.push({label,added,p:total.p,avg:total.avg,outward:total.max[0]});
  }
  // Real loosened panel receives a further dent, rather than only swinging as rigid geometry.
  reset(c);ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';
  const p=new THREE.Vector3(d.W*.49,.56,axle),n=new THREE.Vector3(-1,0,0);p.half95=.23;
  for(let i=0;i<3&&c.hit36?.parts[4].stage!==2;i++){a.impact36(c,p,n,9,0);a.record37(c,p,n,9,0)}
  assert(c.hit36.parts[4].stage===2,id+' stage2');const wing=c.hit36.parts[4].sheet99;assert(wing);
  const old=wing.geometry.attributes.position.array.slice(),p2=new THREE.Vector3(d.W*.48,.74,axle+.11);p2.half95=.20;
  a.impact36(c,p2,new THREE.Vector3(-.94,0,.341).normalize(),5.3,0);a.record37(c,p2,new THREE.Vector3(-.94,0,.341).normalize(),5.3,0);
  assert(c.hit36.parts[4].stage===2,'still attached on weak subsequent impact');
  const after=wing.geometry.attributes.position.array.slice();const extra=diff(old,after);assert(extra[1]>.001&&extra[2]>.001,id+' hanging sheet still crushes '+extra);
  log=ctx.save.damage37[id];reset(c);ctx.save={damage37:{[id]:log}};ctx.veh=null;ctx.state='menu';a.restore37(c);a.flushAttach72(c);
  const r=c.hit36.parts[4];assert(r.stage===2);assert(maxDiff(after,r.sheet99.geometry.attributes.position.array)<1e-5,id+' exact hanging replay');
  a.animate36(c,1/60,22);const pose=r.node.position.toArray().concat(r.node.quaternion.toArray());for(let i=0;i<90;i++)a.animate36(c,1/60,22);assert.deepEqual(r.node.position.toArray().concat(r.node.quaternion.toArray()),pose);
  reset(c);assert(c.glbMesh.geometry.attributes.aDent98.array.every(x=>x===0));console.log(id,JSON.stringify({doorExtra,door:door.p,quarter:results,loose:extra}));scene.remove(c.root);
 }
})().catch(e=>{console.error(e);process.exit(1)});
