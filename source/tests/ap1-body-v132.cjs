/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,drawCluster114,screenEdges114,COCKPIT114,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
const a=vm.runInContext(code,ctx);
const selected=process.env.ONLY?.split(',')||['s2000'],corner=Number(process.env.CORNER||2),front=corner<2,sign=front?1:-1;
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
function make(id){const def=a.CARS[id];cust.body=def.defColor;cust.wide=process.env.WIDE||false;cust.wing='stock';cust.lip=null;cust.skirts=null;cust.diffu=null;const root=new THREE.Group(),bodyG=new THREE.Group();root.add(bodyG);scene.add(root);
 const c={def,root,bodyG,glb:true,deform:[],debris:[],trim36:[],flames:[]};c.glbMesh=a.makeGlbMesh(def);bodyG.add(c.glbMesh);
 if(process.env.OUT){root.updateMatrixWorld(true);exportMesh(c,c.glbMesh,'body before arch',[.55,.29,.26],null);data.batches.at(-1).specimen='pre-'+id}
 a.buildGlbKit(c,def,cust,c.glbMesh,bodyG,a.makeAutoPartMat({side:THREE.DoubleSide}),new THREE.MeshStandardMaterial({color:0x101010}));
 root.updateMatrixWorld(true);return c}

const OUT=process.env.OUT, data={batches:[],cams:[]};
function exportMesh(c,m,name,material,tex){
 const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,uv=g.attributes.uv,mat=m.material,arr=[],v=new THREE.Vector3(),n=new THREE.Vector3(),normal=new THREE.Matrix3().getNormalMatrix(m.matrixWorld),max=g.index?.count||pp.count;
 for(let k=0;k<max;k++){const i=g.index?g.index.getX(k):k;v.fromBufferAttribute(pp,i).applyMatrix4(m.matrixWorld);n.fromBufferAttribute(nn,i).applyMatrix3(normal).normalize();arr.push(v.x,v.y,v.z,n.x,n.y,n.z,uv?uv.getX(i):0,uv?uv.getY(i):0,1,1,1,0,0,0,0)}
 const file=OUT+'/'+c.def.id+'-'+data.batches.length+'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(arr).buffer));data.batches.push({file,count:arr.length/15,name,basic:false,map:tex?{file:tex,flip:true,clampS:true}:null,color:material,alpha:0,normal:null,emit:null,specimen:c.def.id});
}
(async()=>{if(OUT)fs.mkdirSync(OUT,{recursive:true});for(const id of selected){
 assets[id]=await glb(id);const c=make(id), g=c.glbMesh.geometry, raw=fs.readFileSync(root+'/models/'+id+'.glb'),len=raw.readUInt32LE(12),j=JSON.parse(raw.slice(20,20+len)),bin=raw.subarray(28+len),bv=j.bufferViews[j.images[0].bufferView];
 if(OUT){fs.writeFileSync(OUT+'/verts.bin',Buffer.from(c.glbMesh.geometry.attributes.position.array.buffer));fs.writeFileSync(OUT+'/norms.bin',Buffer.from(c.glbMesh.geometry.attributes.normal.array.buffer));fs.writeFileSync(OUT+'/indices.bin',Buffer.from(Uint32Array.from(c.glbMesh.geometry.index.array).buffer));fs.writeFileSync(OUT+'/wheels.json',JSON.stringify(c.glbMesh.userData.wheels))}
 if(id==='s2000'){const m=c.glbMesh.geometry.userData;console.log('AP1 repair',m.fair132,'sealed triangles',m.sealed132);if(process.env.CHECK)assert(m.fair132?.adjusted>1000&&m.sealed132>=0);}
 const ray=new THREE.Raycaster(new THREE.Vector3(),new THREE.Vector3(-1,0,0));const results=[];
 assert.equal(c.flares38.length,4);for(let q=0;q<4;q++){const f=c.flares38[q],m=f.parts.find(x=>!x.isInstancedMesh),p=m.geometry.attributes.position,H=c.glbMesh.userData.wheels[q],sign=f.sx;assert(p.array.every(Number.isFinite));
 let n=0,protrusions=[],gaps=0;const row=m.userData.arch130?.row||10,N=m.userData.arch130?.N||44,M=m.userData.arch130?.M||8;assert(m.geometry.index.count>300,id+' functional arch patch '+q);
 if(!process.env.META_ONLY)for(let i=0;i<=N;i+=2) for(let j=0;j<=M;j+=2){const v=i*row+j;if(m.userData.arch130?.rows.length&&!m.userData.arch130.rows[i].ok)continue;const x=p.getX(v),y=p.getY(v),z=p.getZ(v);ray.ray.origin.set(sign*2,y,z);ray.ray.direction.set(-sign,0,0);const hit=ray.intersectObject(c.glbMesh,false).find(h=>h.point.x*sign>Math.max(.42,H.xc-(H.hw||.11)*.85));if(hit){n++;protrusions.push(sign*(x-hit.point.x));}else gaps++;}
 protrusions.sort((a,b)=>a-b);const log={q,wheel:H,low:Math.min(...Array.from({length:p.count},(_,i)=>p.getY(i))),ok:m.userData.arch130.rows.map(r=>+r.ok).join(''),n,gaps,max:protrusions.at(-1),p95:protrusions[Math.floor(n*.95)],min:protrusions[0],stock:!cust.wide};results.push(log);
 if(process.env.CHECK&&!cust.wide){const meta=m.userData.arch130;assert(meta.rows.filter(r=>r.ok).length>=N*.8,id+' continuous full arch');assert(m.geometry.index.count>2500,id+' full cover');if(!process.env.META_ONLY)assert(protrusions.filter(v=>v<-.012).length<n*.12,id+' excessive underlap '+JSON.stringify(log));}

 if(process.env.CHECK&&!cust.wide){
  const A=m.userData.arch130;assert(A.rows.every(r=>r.ok));assert(m.geometry.groups.length===2);
  for(let i=0;i<=A.N;i++){let j=i*A.row;assert(Math.abs(Math.hypot(p.getY(j)-H.cyv,p.getZ(j)-H.cz)-A.ri)<.0001);assert(A.ri-H.rv*1.02>.030);}
  for(let i of [0,A.N])for(let j=0;j<A.row;j++)assert(Math.abs(p.getY(i*A.row+j)-A.limits[i?1:0])<.0001);
 }
 if(OUT){if(m.geometry.groups.length===2){for(const [i,group] of m.geometry.groups.entries()){const g=m.geometry.clone();g.setIndex(Array.from(m.geometry.index.array.slice(group.start,group.start+group.count)));const n=new THREE.Mesh(g);n.matrixWorld.copy(m.matrixWorld);exportMesh(c,n,'arch '+q+' '+i,i?[.045,.045,.045]:[.55,.29,.26],null)}}else exportMesh(c,m,'arch '+q,[.75,.12,.10],null);}
 }
 if(cust.wide){const m=c.flares38[0].parts.find(x=>!x.isInstancedMesh),attr=m.geometry.attributes.position,k=22*10,x0=attr.getX(k);cust.archF+=40;c.arch28.forEach(f=>f());assert(attr.getX(k)>x0+.025,id+' widening remains adjustable');cust.archF-=40;c.arch28.forEach(f=>f());assert(Math.abs(attr.getX(k)-x0)<.001);console.log(id,'wide arch slider passed');}
 console.log(id,JSON.stringify(results));
 if(OUT){const tex=OUT+'/'+id+'.tex';fs.writeFileSync(tex,bin.subarray(bv.byteOffset||0,(bv.byteOffset||0)+bv.byteLength));exportMesh(c,c.glbMesh,'body',[.55,.29,.26],null); for(const m of c.kit.children.slice(0,8))if(m.isMesh)exportMesh(c,m,'liner',[.04,.04,.04],null);
 const W=c.glbMesh.userData.wheels;
 for(let q=0;q<4;q++){const w=W[q],s=q%2===0?1:-1;const g=new THREE.CylinderGeometry(w.rv*1.02,w.rv*1.02,w.hw*2,64).rotateZ(Math.PI/2),m=new THREE.Mesh(g);m.position.set(s*w.xc,w.cyv,w.cz);m.updateMatrixWorld(true);exportMesh(c,m,'tire dummy',[.055,.055,.055],null)}
 for(let q=0;q<4;q++){const w=W[q],s=q%2===0?1:-1,z=w.cz,front=q<2?1:-1;data.cams.push({i:data.cams.length,from:[s*1.9,.92,z+front*.72],target:[s*.65,.64,z],phase:[0,0,0,0],specimen:id});}}
 for(const v of data.cams.slice(-4))data.cams.push({...v,i:data.cams.length,specimen:'pre-'+id});
 scene.remove(c.root);
 }if(OUT)fs.writeFileSync(OUT+'/scene.json',JSON.stringify(data))})().catch(e=>{console.error(e);process.exit(1)});
