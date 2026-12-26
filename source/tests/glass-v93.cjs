/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts})`;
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

(async()=>{
 let states=0,shaders=0;const out=process.env.OUT||'/tmp/glass93';
 fs.mkdirSync(out,{recursive:true});
 ctx.gHeightFast=()=>0;
 for(const id of selected){
  assets[id]=await glb(id);
  const c=make(id),h=a.damageState36(c),d=c.def;
  const mats=new Set();c.glbGlass.traverse(o=>{if(o.material?.userData.break93)mats.add(o.material)});
  assert(mats.size,id+' real glazing material');
  const actual=[...mats][0],u=actual.userData.break93.value,sh={uniforms:{},vertexShader:THREE.ShaderLib.physical.vertexShader,fragmentShader:THREE.ShaderLib.physical.fragmentShader};
  actual.onBeforeCompile(sh);
  assert(sh.fragmentShader.includes('paneBreak93')&&sh.fragmentShader.includes('fracture93')&&sh.fragmentShader.includes('edge93'));
  assert(sh.vertexShader.includes('aRest93'));assert(sh.uniforms.break93===actual.userData.break93);shaders++;
  // Verify light collisions do not break glass. Distinct offset front impacts
  // are localized to the real model's opening and kept after massive load.
  a.glass36(c,0,6,new THREE.Vector3(.26,.55,d.L/2));assert(u.every(v=>v.z===0));
  const front=new THREE.Vector3(.26,.55,d.L/2);
  a.glass36(c,0,12,front);const initial=u[0].clone();assert(initial.z>.1&&initial.x>.04);
  a.glass36(c,0,36,front);assert.equal(u[0].z,1.25);assert.equal(u[0].x,initial.x);assert.equal(h.shards,0);
  assert(u.slice(1).every(v=>v.z===0));
  a.glass36(c,0,16,new THREE.Vector3(-.25,.78,d.L/2));assert(actual.userData.second95.value.z>0,id+' separate second windshield fracture');
  a.glassCabin93(c,true);assert(c.glbGlass.visible&&actual.side===THREE.BackSide);a.glassCabin93(c,false);assert(actual.side===THREE.FrontSide);
  const cfg=a.glazing[id],loops=a.windowLoops(cfg);
  if(id!=='s2000'){
   const rear=new THREE.Vector3(-.25,.55,-d.L/2);
   a.glass36(c,1,25,rear);assert.equal(u[1].z,1.55);assert.equal(h.shards,24);
   const p=h.fragments93[0];assert.equal(p.mesh.count,24);assert(p.bits.every(b=>b.p.y>.72&&b.p.z<-.65&&b.scale.x<.037));
   const doors=loops.filter(q=>q.s===1&&q.k>=2);
   const door=doors[doors.length-1],z=door.poly.reduce((s,p)=>s+p[0],0)/door.poly.length/100;
   a.glass36(c,2,25,new THREE.Vector3(d.W/2,.55,z));
   assert(u[2].z===1.55||u[3].z===1.55);assert.equal(u[4].z,0);assert.equal(u[5].z,0);assert.equal(h.shards,48);
   assert(h.fragments93[1].bits.every(b=>b.p.x>.4&&b.p.y>.78&&b.scale.y<=.005));
   const before=h.shards;a.glass36(c,2,35,new THREE.Vector3(d.W/2,.55,z));assert.equal(h.shards,before);
   for(let j=0;j<240;j++)a.updateGlass93(c,1/60);
   assert(h.fragments93.every(g=>!g.mesh.visible),'no permanent debris draws');
   const left=doors[0];
   if(doors.length>1){let z2=left.poly.reduce((s,p)=>s+p[0],0)/left.poly.length/100;
    a.glass36(c,2,25,new THREE.Vector3(d.W/2,.55,z2));assert(u[2].z>1.3&&u[3].z>1.3,'independent side glass');}
  }else{a.glass36(c,1,36,new THREE.Vector3(0,.5,-d.L/2));assert.equal(u[1].z,0);}
  // Export real GLB aperture geometry + exact material injection and mask for native review.
  if(['chaser','supra','rx7','s2000'].includes(id)){
   const meshes=[];c.glbGlass.traverse(m=>{if(!m.material?.userData.break93)return;
     const g=m.geometry,pp=g.attributes.position,rest=g.attributes.aRest93,pane=g.attributes.aPane,arr=[];
     for(let i=0;i<pp.count;i++)arr.push(pp.getX(i),pp.getY(i),pp.getZ(i),rest.getX(i),rest.getY(i),rest.getZ(i),pane?pane.getX(i):0,pane?pane.getY(i):0,pane?pane.getZ(i):0);
     const name=id+'-'+meshes.length;fs.writeFileSync(out+'/'+name+'.verts',Buffer.from(new Float32Array(arr).buffer));fs.writeFileSync(out+'/'+name+'.idx',Buffer.from(new Uint32Array(g.index.array).buffer));meshes.push({name,count:g.index.count})
   });
   fs.writeFileSync(out+'/'+id+'.json',JSON.stringify({id,loops,native:cfg.native||false,front:cfg.f,back:cfg.r||cfg.f,W:d.W,L:d.L,meshes,hit:u.map(v=>v.toArray()),second95:actual.userData.second95.value.toArray(),shader:sh.fragmentShader}));
  }
  // Repair resets fracture and removes debris, before any new collision.
  a.clear36(c);assert(u.every(v=>v.z===0));assert(!c.hit36);assert.equal(actual.userData.second95.value.z,0);a.glassCabin93(c,true);assert(!c.glbGlass.visible);a.glassCabin93(c,false);states++;
  c.replaying37=true;ctx.veh=null;a.damageState36(c);a.glass36(c,0,36,front);assert.equal(c.hit36.shards,0);assert.equal(u[0].z,1.25);a.clear36(c);c.replaying37=false;ctx.veh={vx:20,vz:3,speed:30,ayF:0,axF:0};
  if(process.env.PHYSICS94&&id!=='s2000'){
   // The game frame calls Vehicle.collide then handleImpacts. Preserve exactly
   // that path, including real body and window material, saved impact records.
   ctx.car=c;ctx.selCar=id;ctx.save={};ctx.displayQuote37=()=>{};ctx.audio={thud(){}};
   ctx.sc_={chain:0};ctx.shake=0;ctx.damagePct=0;ctx.spawnSpark=()=>{};ctx.showMsg=()=>{};
   const v=new a.Vehicle(d),track={N:1,query(x,z,i,q){return Object.assign(q,{idx:0,hw:6,lat:x,lx:1,lz:0,tx:0,tz:1,y:0,cx:0,cz:z})}};
   ctx.veh=v;ctx.state='race';const angle=-.4,edge=Math.abs(Math.sin(angle))*d.L*.5+Math.abs(Math.cos(angle))*d.W*.5;
   // Light brushing cannot crack glass. A series of rear corner contacts,
   // each below the V93 individual plate threshold, now accumulates.
   v.reset(6-d.W*.5+.02,0,0);v.vx=.45;v.vz=38;v.collide(track,1/240);a.handleImpacts(1/240);
   assert(u.every(v=>v.z===0),id+' brush preserved');
   for(let j=0;j<3;j++){
    v.reset(6-edge+.04,0,angle);v.vx=12;v.vz=25;v.w=0;v.collide(track,1/240);
    assert(v.events.length&&v.events[0].vn< -3);a.handleImpacts(1/240);
    if(j===0)assert(u.some(v=>v.z>.25),id+' first real impact cracks glass');
   }
   assert(u.slice(1).some(v=>v.z>=1.28),id+' actual repeated rear/side hits break glass');
   assert(c.hit36.shards>0&&ctx.save.damage37[id].hits.length>=3,id+' real handler emitted fragments and recorded hits');
   const history=ctx.save.damage37[id],before=u.map(v=>v.z);
   console.log(id,'real collision → handleImpacts → glass uniforms:',before.map(x=>+x.toFixed(3)),'fragments',c.hit36.shards);
   // Replay should be deterministic and should not throw on a cold startup.
   a.clear36(c);ctx.veh=null;ctx.state='menu';a.restore37(c);
   assert.deepEqual(u.map(v=>v.z),before);assert.equal(c.hit36.shards,0);
   a.clear36(c);ctx.veh={vx:20,vz:3,speed:30,ayF:0,axF:0};ctx.state='race';
  }
  if(id==='chaser'){
   ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';ctx.veh=null;
   ctx.save={damage37:{[id]:{damage:55,hits:[[.27,d.L/2-.06,0,-1,12.5,0]]}}};
   a.restore37(c);assert(c.hit36.panes[0]>.3);assert.equal(c.hit36.shards,0);assert.equal(c.damage,55);
   a.clear36(c);ctx.veh={vx:20,vz:3,speed:30,ayF:0,axF:0};ctx.state='race';
   console.log(id,'actual saved collision replay at cold startup passed');
  }
  scene.remove(c.root);console.log(id,'all pane state, break, repair, replay checks passed')
 }
 console.log(states,'real GLB vehicles,',shaders,'patched shaders');
})().catch(e=>{console.error(e);process.exit(1)});
