/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE162||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({warmDamage162:typeof warmDamage162==='function'?warmDamage162:null,benchCounts:()=>({...bench162}),CARS,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,scrape39,stress36,record37,applyBodyDent98})`;
const benchCode=code.replace(" ({warmDamage162:",` let bench162={field:0,limit:0};const df162=dentDelta72,dl162=dentLimit95;
 dentDelta72=function(...args){bench162.field++;return df162(...args)};dentLimit95=function(...args){bench162.limit++;return dl162(...args)};
 ({warmDamage162:`);
const a=vm.runInContext(process.env.PERF162?benchCode:code.replace("benchCounts:()=>({...bench162}),",""),ctx);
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
    arr.push(v.x,v.y,v.z,n.x,n.y,n.z,0,0,1,1,1,0,0,0,0)}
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
  ctx.car=c;ctx.selCar=id;ctx.veh={speed:28,vf:28,vx:0,vz:28};ctx.state='race';ctx.displayQuote37=()=>{};ctx.audio={thud(){}};ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.showMsg=()=>{};ctx.gHeightFast=()=>0;ctx.save={};
  if(process.env.PERF162){
   a.damageState36(c);a.initAttach72(c);if(a.warmDamage162)a.warmDamage162(c);
   const times=[],samples=[],startCounts=a.benchCounts();
   for(const [x,y,z,dx,dz,e] of [[d.W*.48,.45,.12,-1,0,9],[0,.43,d.L*.48,0,-1,12],[d.W*.41,.55,-d.L*.47,-.6,.8,17],[-d.W*.48,.45,-.08,1,0,8]]){
    const t=performance.now(),p=new THREE.Vector3(x,y,z),dir=new THREE.Vector3(dx,0,dz).normalize();a.impact36(c,p,dir,e,3);a.flushAttach72(c);times.push(performance.now()-t);
    const hash=require('crypto').createHash('sha256');c.root.traverse(m=>{if(!m.isMesh)return;for(const k of ['position','normal','aDent98','color']){const a=m.geometry.attributes[k]?.array;if(a)hash.update(Buffer.from(a.buffer,a.byteOffset,a.byteLength))}const ix=m.geometry.index?.array;if(ix)hash.update(Buffer.from(ix.buffer,ix.byteOffset,ix.byteLength))});
    samples.push(hash.digest('hex'));
   }
   const endCounts=a.benchCounts();console.log(JSON.stringify({id,times,samples,field:endCounts.field-startCounts.field,limit:endCounts.limit-startCounts.limit,vertices:c.glbMesh.geometry.attributes.position.count}));continue;
  }
  const sh={uniforms:{},vertexShader:THREE.ShaderLib.physical.vertexShader,fragmentShader:THREE.ShaderLib.physical.fragmentShader};
  c.glbMesh.material.onBeforeCompile(sh);
  assert(sh.fragmentShader.includes('vDent98')&&sh.fragmentShader.includes('abrasion98')&&sh.fragmentShader.includes('chip98'));
  if(process.env.SHADEROUT){fs.mkdirSync(process.env.SHADEROUT,{recursive:true});fs.writeFileSync(process.env.SHADEROUT+'/'+id+'.json',JSON.stringify({id,shader:sh.fragmentShader}))}
  // Real loaded side scrape produces controlled body-only dents twice over
  // a prolonged contact; zero-load grazing cannot break glazing or alter geometry.
  const pristine=c.glbMesh.geometry.attributes.position.array.slice(),glass=c.hit36;
  for(let i=0;i<60;i++)a.scrape39(c,{side:1,z:0,speed:14,press98:0,height98:.43},1/60);
  assert.deepEqual(c.glbMesh.geometry.attributes.position.array,pristine);
  const track98={N:1,query(x,z,i,q){return Object.assign(q,{idx:0,hw:6,lat:x,lx:1,lz:0,tx:0,tz:1,y:0,cx:0,cz:z})}};
  const driver=new a.Vehicle(d);
  for(let i=0;i<180;i++){
   driver.reset(6-d.W*.5+.025,0,0);driver.vx=.8;driver.vz=14;
   driver.collide(track98,1/60);assert(driver.rub39?.press98>.003);
   a.scrape39(c,driver.rub39,1/60)
  }
  const log=ctx.save.damage37[id],rubOnly=log.hits.filter(h=>h[8]==='rub98');
  assert.equal(rubOnly.length,2,id+' two limited rail dents');assert(c.hit36.panes.every(v=>v===0));
  const result=c.glbMesh.geometry.attributes.position.array.slice(),da=c.glbMesh.geometry.attributes.aDent98;
  assert(maxDiff(pristine,result)>.05);assert(da.array.some(x=>x>.1));
  assert(summary(c,rest,(x,y,z)=>x<-d.W*.3).max<.001,'opposite side unaffected');
  // Replay body-only scrapes with no accidental window shattering.
  reset(c);ctx.save={damage37:{[id]:log}};ctx.veh=null;ctx.state='menu';a.restore37(c);a.flushAttach72(c);
  assert(maxDiff(result,c.glbMesh.geometry.attributes.position.array)<1e-5);assert(c.hit36.panes.every(v=>v===0));
  reset(c);ctx.veh={speed:29,vf:29,vx:0,vz:29};ctx.state='race';
  // Real side contacts around axle locations put the attached fender into
  // phase 2. Verify stable garage position despite stale last-race speed.
  const dir=new THREE.Vector3(-1,0,0),ids=[];
  for(const [z,wing] of [[d.a,2],[-(d.wb-d.a),4]]){
   const pt=new THREE.Vector3(d.W*.5-.025,.53,z);
   a.impact36(c,pt,dir,11.9,0);
   const p=c.hit36.parts[wing];assert(p.stage<=2);
   if(p.stage!==2){a.stress36(c,wing,Math.max(.5,(wing>=4?20.2:13.2)-p.load),1,dir,pt)}
   assert(p.stage===2&&p.node,id+' partially detached real fender '+wing);ids.push(wing)
  }
  ctx.state='menu';a.animate36(c,1/60,29);
  const pose=ids.map(i=>{const p=c.hit36.parts[i];return [...p.node.position.toArray(),...p.node.quaternion.toArray()]});
  for(let i=0;i<240;i++)a.animate36(c,1/60,29);
  assert.deepEqual(ids.map(i=>{const p=c.hit36.parts[i];return [...p.node.position.toArray(),...p.node.quaternion.toArray()]}),pose,'no garage jitter');
  ctx.state='race';const before=c.hit36.parts[ids[0]].node.position.y;
  for(let i=0;i<40;i++)a.animate36(c,1/60,29);
  assert(Math.abs(c.hit36.parts[ids[0]].node.position.y-before)>.0001,'race panels still move');
  // Actual geometry of the hanging panels included in native review.
  export95(c,id+'-wing-race','side');
  ctx.state='menu';a.animate36(c,1/60,29);export95(c,id+'-wing-garage','side');
  for(const i of ids){const p=c.hit36.parts[i];ctx.state='race';a.stress36(c,i,(i>=4?34.2:22.2)-p.load,1,dir,new THREE.Vector3(d.W*.5,.53,i>=4?-(d.wb-d.a):d.a));assert(p.stage===3,'fender phase 3 '+i)}
  reset(c);assert(c.glbMesh.geometry.attributes.aDent98.array.every(x=>x===0));scene.remove(c.root);
  console.log(id,'body-only rail scrape + exact replay, stable front and rear fenders in garage, racing motion, shader and reset passed');
 }
})().catch(e=>{console.error(e);process.exit(1)});
