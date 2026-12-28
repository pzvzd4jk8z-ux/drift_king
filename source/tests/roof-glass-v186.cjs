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
vm.runInContext(fs.readFileSync(root+'/panels179.js','utf8'),ctx);const a=vm.runInContext(code,ctx);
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

function exportCabin(c){
 const OUT=process.env.OUT;if(!OUT)return;fs.mkdirSync(OUT,{recursive:true});let sceneFile=OUT+'/scene.json',data=fs.existsSync(sceneFile)?JSON.parse(fs.readFileSync(sceneFile,'utf8')):{batches:[],cams:[]};
 c.root.updateMatrixWorld(true);const eye=c.cabin114.eye,aim=eye.clone().add(new THREE.Vector3(0,-.10,1.0));
 data.cams.push({i:data.cams.length,from:eye.toArray(),target:aim.toArray(),phase:[0,0,0,0],specimen:c.def.id});
 c.glbCabin.traverse(m=>{if(!m.isMesh||!m.visible||!m.geometry?.attributes.position)return;const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,uv=g.attributes.uv,mat=m.material,arr=[],v=new THREE.Vector3(),n=new THREE.Vector3(),normal=new THREE.Matrix3().getNormalMatrix(m.matrixWorld),max=g.index?.count||pp.count;
  for(let k=0;k<max;k++){const i=g.index?g.index.getX(k):k;v.fromBufferAttribute(pp,i).applyMatrix4(m.matrixWorld);n.fromBufferAttribute(nn,i).applyMatrix3(normal).normalize();arr.push(v.x,v.y,v.z,n.x,n.y,n.z,uv?uv.getX(i):0,uv?uv.getY(i):0,co&&mat.vertexColors?co.getX(i):1,co&&mat.vertexColors?co.getY(i):1,co&&mat.vertexColors?co.getZ(i):1,0,0,0,0)}
  const file=OUT+'/'+c.def.id+'-'+data.batches.length+'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(arr).buffer));data.batches.push({file,count:arr.length/15,name:m.name||'actual cabin',basic:!!mat.isMeshBasicMaterial,map:null,color:(mat.color||new THREE.Color(.4,.4,.4)).toArray(),alpha:0,normal:null,emit:null,specimen:c.def.id});
 });fs.writeFileSync(sceneFile,JSON.stringify(data))
}


(async()=>{for(const id of selected.filter(id=>a.glazing[id])){
 assets[id]=await glb(id);const c=make(id),g=c.glbMesh.geometry,def=c.def;
 const h=a.damageState36(c);a.initAttach72(c);
 const roof=[];c.glbCabin.traverse(m=>{if(m.userData.roof186&&m.isMesh)roof.push(m)});
 assert(roof.length>=1,id+' roof fittings present');assert(roof.every(m=>h.attach72.has(m)),id+' overhead follows chassis');
 const liner=roof.find(m=>m.name.startsWith('Fitted OEM fabric headliner'));
 if(id!=='s2000'){assert(liner&&liner.material.side===THREE.FrontSide,id+' cannot see liner from outside');const na=liner.geometry.attributes.normal;
  const ny=Array.from({length:na.count},(_,i)=>na.getY(i)).reduce((x,y)=>x+y,0)/na.count;assert(ny<-.7,id+' inward headlining normal '+ny)}
 const rest=g.attributes.aRestNormal186.array.slice();assert.equal(rest.length,g.attributes.normal.array.length);
 // Severe real side and rear impacts. Paint classification remains anchored
 // to the undamaged mesh independently of its new surface normal.
 ctx.car=c;ctx.selCar=id;ctx.veh={speed:12,vf:12,vx:3,vz:12};ctx.state='race';ctx.save={};
 a.impact36(c,new THREE.Vector3(def.W*.48,.86,-.35),new THREE.Vector3(-1,0,0),20,4);
 a.flushAttach72(c);
 assert(rest.every((v,i)=>v===g.attributes.aRestNormal186.array[i]),id+' immutable paint identity');
 const side=[];c.glbGlass.traverse(m=>{if(m.material?.userData.break93&&/(?:door|quarter)_(-?1)$/.test(m.name))side.push(m)});
 const loops=a.windowLoops(a.glazing[id]).filter(q=>q.k>=2);
 assert.equal(side.length,loops.length,id+' each aperture has a dedicated full pane');
 for(const q of loops){
  const label=id+'-'+['front','back','quarter','door'][q.k]+'_'+q.s,p=side.find(m=>m.name===label);assert(p,label+' missing');
  const v=p.geometry.attributes.aRest93,N=q.poly.length,restP=v.array;
  assert(v.count>1000&&restP.every(Number.isFinite),label+' real full surface');
  for(let i=0;i<N;i++){const j=v.count-N+i,[z,y]=q.poly[i],dist=Math.hypot(v.getZ(j)-z*.01,v.getY(j)-y*.01);assert(dist<.008&&dist>.005,label+' seating overlap '+dist);assert(Math.abs(v.getX(j))>.39&&Math.abs(v.getX(j))<.84,label+' body depth')}
 }
 const sm={uniforms:{},vertexShader:THREE.ShaderLib.physical.vertexShader,fragmentShader:THREE.ShaderLib.physical.fragmentShader};c.glbMesh.material.onBeforeCompile(sm);
 assert(sm.vertexShader.includes('aRestNormal186'));if(id!=='s2000')assert(sm.fragmentShader.includes('roof186'));
 a.clear36(c);console.log(id,'roof:',roof.length,'panes:',side.length,'impact and repair OK');
 // Export each material independently (native ends plus fitted side).
 const out=process.env.OUT||'/tmp/glass186check';fs.mkdirSync(out,{recursive:true});
 for(const m of side){const raw=m.geometry.attributes.aRest93.array;fs.writeFileSync(out+'/'+m.name+'.pos',Buffer.from(new Float32Array(raw).buffer));fs.writeFileSync(out+'/'+m.name+'.idx',Buffer.from(new Uint32Array(m.geometry.index.array).buffer))}
 fs.writeFileSync(out+'/'+id+'.json',JSON.stringify({id,loops,front:a.glazing[id].f,back:a.glazing[id].r,shader:sm.fragmentShader}));
 scene.remove(c.root)
}})().catch(e=>{console.error(e);process.exit(1)});
