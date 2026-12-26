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
const mirrorSignature119=new Set();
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
(async()=>{for(const id of selected){
 assets[id]=await glb(id);const c=make(id);ctx.car=c;ctx.veh=new a.Vehicle(c.def);const {eye,lower,upper}=c.cabin114;
 assert(eye.x<0&&eye.y>lower.y&&eye.y<upper.y&&eye.z<upper.z-.30,id+' eye inside aperture');
 const cut=c.glbMesh.geometry.userData.cabinCut117;
 const sourceCounts={s15:126546,supra:28648,rx7:50125,ae86:42120,r34:42577,sx180:36581,s2000:39473,chaser:51230};
 const nativeCount129=(c.glbMesh.geometry.userData.panel133?.originalTriangles??c.glbMesh.geometry.index.count/3)-2*(c.glbMesh.geometry.userData.archSeam129?.records.length||0);
 if(id==='s2000')assert(nativeCount129<sourceCounts[id]&&nativeCount129>sourceCounts[id]*.86&&cut.apSeat125Count>700,id+' only local legacy seats and cockpit scraps removed');else assert.equal(nativeCount129,sourceCounts[id],id+' original body and mirror triangle count restored');
 const original=c.glbMesh.geometry;
 assert(c.flares38?.length===4&&c.flares38.every(f=>f.wd||f.parts[0].userData.arch130),id+' smoothly fitted full wheel arch covers');

 if(process.env.MIRROR_SURVEY_DIR&&id!=='s2000'){
  const prefix=process.env.MIRROR_SURVEY_DIR+'/'+id+'/'+id;
  const ix=new Uint32Array(original.index.array.slice(0,nativeCount129*3)),p=original.attributes.position.array.slice(0,(original.userData.archSeam129?.original||original.attributes.position.count)*3);
  assert(Buffer.from(ix.buffer).equals(fs.readFileSync(prefix+'.index')),id+' original index exactly identical');
  const originalBytes=fs.readFileSync(prefix+'.position'),old=new Float32Array(originalBytes.buffer,originalBytes.byteOffset,originalBytes.byteLength/4);
  for(let i=0;i<p.length/3;i++)if(!c.archUnderlay130?.has(i))for(let k=0;k<3;k++)assert(Math.abs(p[3*i+k]-old[3*i+k])<1e-6,id+' original non-arch positions preserved');
 }
 assert(c.mirrors118?.length===3&&c.mirrors118.filter(r=>r.native120&&r.lens.isGroup&&r.lens.children.length===0).length===2&&c.mirrors118.some(r=>r.center123&&r.lens.isMesh),id+' original side mirrors and one working central mirror');
 const lens=c.glbMesh.material.userData.mirror120;assert(lens&&lens.mask.value.image.width===256&&lens.mask.value.image.height===96,id+' source depth and coverage atlas');
 const ar=lens.mask.value.image.data,maskPoints=[],rimPoints=[];for(let i=0;i<ar.length;i+=4){if(ar[i]>220)maskPoints.push(i);if(ar[i+2]>180)rimPoints.push(i)}
 assert(maskPoints.length>6000&&maskPoints.length<22000&&rimPoints.length>500&&rimPoints.length<5000,id+' individual lens coverage and narrow gasket');
 const sig=Buffer.from(ar.buffer).toString('base64');assert(!mirrorSignature119.has(sig),id+' independent mirror surface atlas');mirrorSignature119.add(sig);
 assert(c.glbCabin.children.some(m=>m.name==='Sculpted grained dashboard '+id&&m.material.bumpMap),id+' grain on dash surface');
 assert(c.glbCabin.children.some(m=>m.name==='Individual OEM control panel '+id&&m.material.map),id+' individual control panel');
 const cs=c.console121;
 assert(cs&&cs.profile===id&&cs.shift.z>cs.tail.z&&cs.panelTop.y>cs.shift.y+.08&&cs.panelTop.z>cs.shift.z+.08,id+' continuous console joins dash and tunnel');
 assert(cs.wells===(id==='s15'?3:1)&&c.handbrake114.position.distanceTo(cs.handbrake)<1e-8,id+' actual recessed wells and mounted lever');
 const main=c.glbCabin.children.find(m=>m.name==='Continuous factory console moulding '+id);
 assert(main&&main.geometry.index.count>10000,id+' sculpted unbroken shell with real cutouts');
 assert(c.glbCabin.children.filter(m=>m.name.startsWith('Sculpted bucket front')).length===2,id+' two sculpted racing buckets');
 assert(c.glbCabin.children.some(m=>m.name.startsWith('Fitted OEM footwell carpet')),id+' fitted footwell carpet');
 assert(c.roof118&&c.roof118.open===(id==='s2000'),id+' actual roof type');
 assert(c.glbCabin.children.some(m=>m.name.startsWith('Fitted OEM fabric headliner'))===(id!=='s2000'),id+' no roof on open AP1');
 assert(cut&&Number.isInteger(cut.removed)&&cut.removed>0&&cut.remaining>cut.original*.55,id+' permanent scan furniture cleanup');
 if(id==='s2000'||id==='supra')assert(cut.removed>5000,id+' baked cockpit geometry actually cut');
 const rim=c.glbSw.children.find(m=>m.name==='Leather rim '+id),rr=rim.geometry.attributes.position;
 let rlo=Infinity,rhi=0;for(let i=0;i<rr.count;i++){const r=Math.hypot(rr.getX(i),rr.getY(i));rlo=Math.min(rlo,r);rhi=Math.max(rhi,r)}
 assert(rhi<.2&&rlo>.125&&rhi-rlo<.04,id+' realistic steering rim dimensions');
 if(id==='s2000')assert(rhi-rlo<.028,id+' thinner AP1 wheel rim');
 assert(c.cabinFollow101.some(r=>r.mesh.name.startsWith('Deformable door card hardware')),id+' fitted handle and speaker hardware');
 let deck123=null;c.glbCabin.traverse(m=>{if(m.userData.edge123)deck123=m});
 assert(deck123&&deck123.userData.edge123.edge.length===81,id+' continuous dashboard-to-windshield lower edge');
 const tubs=c.glbCabin.children.find(m=>m.name==='Fitted closed interior wheelhouses and rear trim '+id);
 assert(tubs&&c.wheelhouses124.length===4&&tubs.geometry.index.count>15000,id+' four physically modelled wheel housings and rear trim');
 const lower129=tubs.geometry.attributes.position;let min129=Infinity;for(let i=0;i<lower129.count;i++)min129=Math.min(min129,lower129.getY(i));
 assert(min129>=.114,id+' measured lower cabin panel '+min129);console.log(id,'wheelhouse lower edge',min129,'per wheel',c.wheelhouses124.map(w=>w.low));

 c.root.updateMatrixWorld(true);
 // Test the whole real tire, not only the upper middle silhouette.
 // Include both seat viewpoints and a lowered driver sightline, front/rear,
 // inner/outer tire shoulders and representative suspension travel.
 const eyes=[eye,new THREE.Vector3(-eye.x,eye.y,eye.z),new THREE.Vector3(eye.x,eye.y-.15,eye.z+.08)];
 let wheelRayCount=0,exteriorSightlines=0;
 function throughFrontGlass(from,target){
  const cfg=a.glazing[id],f=cfg.f,poly=a.windowLoops(cfg)[0].poly;
  const gap=t=>{const p=from.clone().lerp(target,t),X=p.x*100,Z=p.z*100-f[0];return p.y-(f[1]+Z*(f[2]+Z*f[3])-X*X*(f[4]+Z*f[5]))*.01};
  if(gap(0)>=0||gap(1)<=0)return false;let lo=0,hi=1;for(let i=0;i<24;i++){const m=(lo+hi)*.5;if(gap(m)>0)hi=m;else lo=m;}
  const q=from.clone().lerp(target,(lo+hi)*.5),x=q.x*100,z=q.z*100;let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [x0,z0]=poly[i],[x1,z1]=poly[j];if((z0>z)!=(z1>z)&&x<(x1-x0)*(z-z0)/(z1-z0)+x0)inside=!inside;}
  return inside;
 }
 for(const w of c.wheelhouses124){
  assert(w.outer>=w.inner&&w.r>.28&&w.r<.62,id+' measured wheelhouse dimensions');
  for(const from of eyes)for(const travel of [-.045,.055])for(const x of [w.xc-w.hw*.92,w.xc+w.hw*.92])for(const radial of [.35,.96])for(let t=0;t<12;t++){
   const ang=t/12*Math.PI*2,target=new THREE.Vector3(w.side*x,w.cy+travel+w.tyreR*radial*Math.sin(ang),w.cz+w.tyreR*radial*Math.cos(ang)),dir=target.clone().sub(from),dist=dir.length();
   const ray=new THREE.Raycaster(from,dir.normalize(),.025,dist+.001);wheelRayCount++;
   const blocked=ray.intersectObject(tubs,false).some(h=>h.distance<dist)||ray.intersectObject(c.glbCabin,true).some(h=>h.distance<dist)||ray.intersectObject(c.glbMesh,false).some(h=>h.distance<dist&&h.point.y<c.def.win.y0-.05);
   const throughGlass=!blocked&&w.front&&travel>0&&throughFrontGlass(from,target);if(throughGlass)exteriorSightlines++;
   assert(blocked||throughGlass,id+' unobstructed tyre ray '+JSON.stringify({side:w.side,front:w.front,travel,x,radial,t,eye:from.toArray(),target:target.toArray()}));
  }
  // The added trim may never close the outward wheel face.
  const outside=new THREE.Vector3(w.side*(w.xc+w.hw+.32),w.cy,w.cz),face=new THREE.Vector3(w.side*(w.xc+w.hw),w.cy,w.cz),rr=new THREE.Raycaster(outside,face.clone().sub(outside).normalize(),.001,outside.distanceTo(face)-.005);
  assert(!rr.intersectObject(tubs,false).length,id+' unobstructed outer tyre face');
 }
 assert.equal(wheelRayCount,1152,id+' full tyre envelope checked from three cabin viewpoints');console.log(id,'wheel rays',wheelRayCount,'external windshield sightlines at positive bump',exteriorSightlines);
 if(id==='s2000'){
  assert(deck123.userData.edge123.integratedAP124,'AP1 individual integrated scuttle ends');
  const cfg=a.glazing[id],f=cfg.f;
  for(const [x,y,z] of deck123.userData.edge123.edge){const X=x*100,Z=z*100-f[0],glassY=(f[1]+Z*(f[2]+Z*f[3])-X*X*(f[4]+Z*f[5]))*.01;assert(y<glassY-.005,'AP1 lip stays under windshield');}
  // the old stock seats are absent from actual body indexing, not hidden.
  const p=original.attributes.position,I=original.index;let head=0;
  for(let k=0;k<I.count;k+=3){const q=[I.getX(k),I.getX(k+1),I.getX(k+2)],x=q.reduce((n,i)=>n+p.getX(i),0)/3,y=q.reduce((n,i)=>n+p.getY(i),0)/3,z=q.reduce((n,i)=>n+p.getZ(i),0)/3;if(Math.abs(x)>.15&&Math.abs(x)<.51&&y>1.085&&z> -1.02&&z<-.70)head++;}
  assert(head<15,'AP1 original stock headrest triangles absent '+head);
  const hoops=c.glbCabin.children.filter(m=>m.name.startsWith('AP1 stock padded open roll hoop'));
  assert.equal(hoops.length,2,'AP1 stock separate open roll hoop garnishes');
  let cage127=0;c.glbCabin.traverse(m=>{if(m.isMesh&&m.material?.isMeshPhysicalMaterial&&Math.abs(m.material.metalness-.48)<.001)cage127++});
  assert.equal(cage127,0,'AP1 auxiliary racing cage not present');
  const tubP127=tubs.geometry.attributes.position;
  let low127=Infinity;for(let i=0;i<tubP127.count;i++)low127=Math.min(low127,tubP127.getY(i));
  assert(low127>=.217,'AP1 cabin wheelhouse no longer hangs below measured sill: '+low127);

  for(const hoop of hoops){const p=hoop.geometry.attributes.position;let min=Infinity,max=-Infinity,xlo=Infinity,xhi=-Infinity;for(let i=0;i<p.count;i++){min=Math.min(min,p.getY(i));max=Math.max(max,p.getY(i));xlo=Math.min(xlo,p.getX(i));xhi=Math.max(xhi,p.getX(i));}assert(min<.945&&max>1.17&&max<1.225&&xhi-xlo>.28&&xhi-xlo<.40,'AP1 stock hoop measured shape');}
  for(const r of c.cabinFollow101.filter(r=>r.mesh.name.includes('door card waist')||r.mesh.name.includes('door window felt seal'))){const pos=r.mesh.geometry.attributes.position;for(let i=0;i<pos.count;i++)assert(pos.getY(i)<.946&&pos.getZ(i)<=.214,'AP1 door upper trim remains low and behind pillar');}
  assert(!c.cabinFollow101.some(r=>r.mesh.name.startsWith('Deformable door mirror sail')),'AP1 no projecting sail past door');

 }
 const centerMirror=c.mirrors118.find(r=>r.center123);const cmShader={uniforms:{},vertexShader:THREE.ShaderLib.physical.vertexShader,fragmentShader:THREE.ShaderLib.physical.fragmentShader};centerMirror.lens.material.onBeforeCompile(cmShader);
 assert(cmShader.fragmentShader.includes('rearLookup123')&&cmShader.fragmentShader.includes('centerReady123'),id+' working central optical shader');
 if(process.env.CENTEROUT){fs.mkdirSync(process.env.CENTEROUT,{recursive:true});fs.writeFileSync(process.env.CENTEROUT+'/'+id+'.json',JSON.stringify({id,shader:cmShader.fragmentShader}))}
 const caps=c.cabinFollow101.filter(r=>r.mesh.userData.waist122);
 assert(caps.length===(id==='chaser'?4:2)&&caps.every(r=>r.mesh.userData.waist122.span>.055&&r.mesh.userData.doorTrim122),id+' full-width moulded waist covers the source metal');
 assert(c.cabinFollow101.filter(r=>r.mesh.name.startsWith('Deformable door window felt seal')).length===caps.length,id+' full original window lower seal');
 if(id==='s2000'||id==='s15')assert(c.cabinFollow101.filter(r=>r.mesh.name.startsWith('Deformable curved OEM door pull')).length===2,id+' shaped original pull handles');
 assert(c.cluster114===id&&c.clCtx&&c.clTex);assert(c.glbSw&&c.handbrake114);a.drawCluster114(c,93,4600,3,.6);
 const ray=new THREE.Raycaster(eye,new THREE.Vector3(0,-.035,1).normalize(),.035,1.8);const hit=ray.intersectObject(c.glbCabin,true);assert(!hit.length,id+' road sight obstructed by cabin '+(hit[0]?.object.name||'')+' '+(hit[0]?.distance||''));
 a.glassCabin93(c,true);assert(c.glbGlass.visible,'intact glass visible inside');const materials=new Set();c.glbGlass.traverse(m=>{if(m.material?.userData.break93)materials.add(m.material)});for(const mat of materials){assert.equal(mat.userData.cabin114.value,1);const sh={uniforms:{},vertexShader:THREE.ShaderLib.physical.vertexShader,fragmentShader:THREE.ShaderLib.physical.fragmentShader};mat.onBeforeCompile(sh);assert(sh.fragmentShader.includes('endGlass95')&&sh.fragmentShader.includes('uniform float cabin114'));if(process.env.SHADEROUT){fs.mkdirSync(process.env.SHADEROUT,{recursive:true});fs.writeFileSync(process.env.SHADEROUT+'/'+id+'.json',JSON.stringify({id,shader:sh.fragmentShader}))}}
 assert.equal(c.glbMesh.material.userData.cabinShell114.value,1);
 if(process.env.BODYOUT){const sh={uniforms:{},vertexShader:THREE.ShaderLib.physical.vertexShader,fragmentShader:THREE.ShaderLib.physical.fragmentShader};c.glbMesh.material.onBeforeCompile(sh);assert(sh.fragmentShader.includes('uniform float cabinShell114')&&sh.fragmentShader.includes('cabinCut114')&&sh.fragmentShader.includes('mirrorM120=nativeMirror120(vOP,vON)')&&sh.fragmentShader.includes('mirrorReady120')&&sh.fragmentShader.includes('mirrorRim122')&&sh.fragmentShader.includes('shellPaint122')&&sh.fragmentShader.includes('rearLookup123'));fs.mkdirSync(process.env.BODYOUT,{recursive:true});fs.writeFileSync(process.env.BODYOUT+'/'+id+'.json',JSON.stringify({id,shader:sh.fragmentShader}))}
 a.glassCabin93(c,false);assert.equal(c.glbMesh.material.userData.cabinShell114.value,0);for(const mat of materials)assert.equal(mat.userData.cabin114.value,0);
 const n=c.glbCabin.children.length;console.log(id,JSON.stringify({eye:eye.toArray().map(x=>+x.toFixed(3)),low:lower.toArray().map(x=>+x.toFixed(3)),high:upper.toArray().map(x=>+x.toFixed(3)),meshes:n,roadRay:'clear',glass:'switchable',profile:a.COCKPIT114[id].kind,removed:cut.removed,remaining:cut.remaining,rimThickness:+(rhi-rlo).toFixed(3),originalMirrorTriangles:c.glbMesh.geometry.index.count/3,waistCaps:caps.map(r=>+r.mesh.userData.waist122.span.toFixed(3)),rimPoints:rimPoints.length,console:{shift:cs.shift.toArray().map(x=>+x.toFixed(3)),handbrake:cs.handbrake.toArray().map(x=>+x.toFixed(3)),top:cs.panelTop.toArray().map(x=>+x.toFixed(3)),wells:cs.wells},roof:c.roof118.open?'open':'fitted'}));exportCabin(c);scene.remove(c.root)
}})().catch(e=>{console.error(e);process.exit(1)});
