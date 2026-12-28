/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
const realCanvas151=process.env.REALCANVAS151?require('@napi-rs/canvas'):null;
function canvas(w=640,h=308){if(realCanvas151)return realCanvas151.createCanvas(w,h);const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,glowTex:()=>new THREE.Texture(),console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
ctx.porscheSource148=require('./porsche148-asset.cjs')(THREE,process.env.OUT);
const code=pure+chunk('function interp(tab,u)','function buildGlbKit(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','function ensureRest72(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+chunk('function repairSeparate107(','function doReset(){')+`
 ({CARS,buildCar,applyCustom,repairSeparate107,porscheMechanicalSnapshot149,restorePorscheMechanicalSnapshot149,syncPorscheMechanical149,tickOil149,saveOil149,initPorscheDamage149,savePorschePose149,restorePorschePose149,impactPorsche149,impactPorsche146,porscheCrack146,porscheGlass146,drawPorscheCluster146,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
const instrument=code.replace(' ({CARS,buildCar',` const wrap115=(n,f)=>function(...args){const t=performance.now();try{return f(...args)}finally{console.log(n,Math.round(performance.now()-t),'ms')}};makeGlbMesh=wrap115('makeGlbMesh',makeGlbMesh);makeWheel=wrap115('makeWheel',makeWheel);buildGlbInterior=wrap115('buildGlbInterior',buildGlbInterior);bindCabinFurniture101=wrap115('bindCabinFurniture101',bindCabinFurniture101);cabinTrim101=wrap115('cabinTrim101',cabinTrim101);buildGlbKit=wrap115('buildGlbKit',buildGlbKit); ({CARS,buildCar`);const a=vm.runInContext(process.env.PROFILE115?instrument:code,ctx);

const def=a.CARS.p930;Object.assign(cust,{body:def.defColor,rim:'#c6a45e',camF:.5,camR:.8,offF:0,offR:0,rimStyle:'mn_bbs_lm',finish86:'factory',caliper86:'#d11111',spokes:5,stripeCol:'#ff2d95',kitCol:'body',lip:false,skirts:false,diffu:false,ride:0,neon:'off',porscheKit146:true,porscheWing146:true,porscheValance146:true});
ctx.veh=new a.Vehicle(def);ctx.selCar='p930';ctx.save={};ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';
const c=a.buildCar(def,cust);ctx.car=c;scene.add(c.root);a.applyCustom(c,cust);a.restore37(c);c.root.updateMatrixWorld(true);
if(process.env.SCAN_FLOOR175){for(const z of [-1.4,-1.15,-.95,-.70,-.4,0,.4,.8,1.15,1.4,1.6]){let row=[];for(const x of [0,.25,.43,.57,.65]){let r=new THREE.Raycaster(new THREE.Vector3(x,-.25,z),new THREE.Vector3(0,1,0),0,.8);let h=r.intersectObject(c.root,true).find(h=>h.object.visible);row.push([x,h?.object.name,h?.point.y.toFixed(3)])}console.log('FLOOR175',z,JSON.stringify(row))}}
if(process.env.SCAN_ARCH176){
 const rearZ=def.a-def.wb;for(const f of [true,false]){
 const z0=f?def.a:rearZ;console.log('ARCH176',f?'front':'rear');
 for(const dy of [.02,.12,.22,.29,.34]){let row=[];for(const dz of [-.26,-.13,0,.13,.26]){
 const r=new THREE.Raycaster(new THREE.Vector3(1.05,def.R+dy,z0+dz),new THREE.Vector3(-1,0,0),0,.9);
 const hs=r.intersectObject(c.root,true).filter(h=>{let p=h.object;while(p){if(!p.visible)return false;if(c.wheels.some(w=>w.pivot===p))return false;p=p.parent}return true});
 const h=hs[0];row.push([dz,h?.object.name,h?.point.x.toFixed(3),h?.object.material?.name]);
 }console.log('ARCH176ROW',dy,JSON.stringify(row));}
 }} 
assert(c.porsche148&&c.porscheCabin149&&c.porscheMech149&&c.porscheDamage149);assert(c.cabin114.eye.x>0);assert.equal(c.porscheMech149.links.length,78);assert(c.porscheCenterMirror149&&c.mirrors118.length===3);assert(c.porscheDamage149.records.every(r=>!r.m.isInstancedMesh));
// V175: exact tail-pipe ray, no near disk; live customized parts share the articulated rig.
const exhaust175=c.porscheMech149.powertrain.getObjectByName('930 fabricated TIG stainless exhaust');
assert(exhaust175);const pipe175=exhaust175.children.find(m=>m.name.includes('open inner exhaust walls'));assert(pipe175);
assert(!c.bodyG.getObjectByName('930 exhaust interior'));
const hits175=[];
for(const dx of [0,-.013,.013])for(const dy of [0,-.01,.01]){
 const point=new THREE.Vector3(.55+dx,.235+dy,-2.035);const ray=new THREE.Raycaster(point,new THREE.Vector3(0,0,1),0,.40);
 const hit=ray.intersectObject(c.root,true).find(h=>h.object.visible);
 hits175.push(hit?{distance:hit.distance,name:hit.object.name}:null);
}
console.log('P930 custom exhaust ray depths',hits175);assert(hits175.every(h=>!h||h.distance>.11),'an early flat cap obstructs the pipe');
const customLinks=c.porscheMech149.links.filter(x=>/adjust|collar|locknut|lock screw|eccentric/.test(x.name));
assert(customLinks.length>=18);
const animated=customLinks.find(x=>x.name.includes('turbo tie-rod adjustment sleeve'));assert(animated?.liveA&&animated.liveB);
const before=animated.liveB.clone();c.wheels[0].pivot.rotation.y=.35;a.syncPorscheMechanical149(c,0,null,true);assert(animated.liveB.distanceTo(before)>.005);c.wheels[0].pivot.rotation.y=0;a.syncPorscheMechanical149(c,0,null,true);
console.log('P930 V175 custom adjustable suspension remains live; exhaust pipe is not capped');
for(const side of [-1,1]){const r=c.porscheMirrorGlass149[side],src=ctx.porscheSource148.find(o=>o.name===`mirrorGlass${side<0?'L':'R'}__8`);assert(r.surface.geometry.attributes.position.array.every((x,i)=>x===src.geometry.attributes.position.array[i]));const sh={uniforms:{},vertexShader:THREE.ShaderLib.physical.vertexShader,fragmentShader:THREE.ShaderLib.physical.fragmentShader};r.surface.material.onBeforeCompile(sh);assert(sh.fragmentShader.includes('rearLookup123'));assert(sh.uniforms.p149Ready===r.record.center123.ready)}
// V153: real optical textures, independent head/brake controls and lid-mounted locks.
const lamps153=[],locks153=[];
c.bodyG.traverse(m=>{if(m.material?.customProgramCacheKey?.().startsWith('930-')&&m.geometry?.attributes.aLampRest153)lamps153.push(m);if(m.userData.bonnetLock153)locks153.push(m)});
assert(lamps153.length>=4);assert.equal(locks153.length,16);
for(const m of lamps153){
 const sh={uniforms:{},vertexShader:THREE.ShaderLib.standard.vertexShader,fragmentShader:THREE.ShaderLib.standard.fragmentShader};m.material.onBeforeCompile(sh);
 if(process.env.P153_SHADER_OUT)fs.writeFileSync(process.env.P153_SHADER_OUT,JSON.stringify({id:'porsche-optics153',shader:sh.fragmentShader}));assert(sh.vertexShader.includes('aLampRest153'));assert(sh.fragmentShader.includes('pigment153'));assert(sh.fragmentShader.includes('fluted153'));assert(sh.fragmentShader.includes('stop148'));assert.strictEqual(sh.uniforms.uPorscheBrake148,c.porscheBrake148);assert.strictEqual(sh.uniforms.uPorscheHead153,c.porscheHead153);
 assert(m.geometry.attributes.aLampRest153.count===m.geometry.attributes.position.count);assert(m.material.map,'original fluted atlas retained');
}
c.porscheHead153.value.set(.8,0);c.porscheBrake148.value=1;assert.equal(c.porscheHead153.value.x,.8);assert.equal(c.porscheHead153.value.y,0);c.porscheHead153.value.set(0,0);c.porscheBrake148.value=0;
const lidPart153=c.porscheDamage149.parts.bonnet;
for(const m of locks153){assert.strictEqual(m.parent,c.porscheBonnet146);assert(c.porscheDamage149.records.some(r=>r.m===m&&r.part===lidPart153));}
const lockRest153=locks153.map(m=>m.geometry.attributes.position.array.slice());
const lockWorld153=locks153[0].getWorldPosition(new THREE.Vector3());
c.replaying37=true;
a.impactPorsche149(c,new THREE.Vector3(.30,.60,2.1),new THREE.Vector3(0,0,-1),95,0);
c.replaying37=false;c.root.updateMatrixWorld(true);
assert(lidPart153.gone||lidPart153.angle>0||lidPart153.stage>0);assert(locks153.some((m,k)=>m.geometry.attributes.position.array.some((x,i)=>Math.abs(x-lockRest153[k][i])>.002))||locks153[0].getWorldPosition(new THREE.Vector3()).distanceTo(lockWorld153)>.002);
a.repairCar(c);c.root.updateMatrixWorld(true);assert(!lidPart153.gone&&lidPart153.stage===0);for(let k=0;k<locks153.length;k++)assert(locks153[k].geometry.attributes.position.array.every((x,i)=>Math.abs(x-lockRest153[k][i])<1e-6));
console.log('Porsche V153 source optics and paired lid locks: shader, damage and repair PASS');
const foil154=[];c.bodyG.traverse(m=>{if(m.userData.mnSticker154)foil154.push(m)});
assert.equal(foil154.length,2,'player Porsche front and rear gold foil');
for(const m of foil154){const q=m.userData.mnSticker154;assert.strictEqual(m.parent,q.top?c.porscheBonnet146:q.front?c.bumperF:c.bumperR);assert(m.geometry.attributes.position.count===65);assert(c.porscheDamage149.records.some(r=>r.m===m),'foil follows its bumper damage');assert.equal(m.material.map.image.width,640);assert.equal(m.material.map.image.height,192);assert(m.material.transparent&&m.material.alphaTest>0&&!m.material.depthWrite);assert(q.w>=.30)}
console.log('Porsche V156 transparent lettering attached to deforming bonnet and rear bumper PASS');
const wh151=c.porscheWheelhouses151;assert(wh151?.length===4&&new Set(wh151.map(m=>m.name)).size===4);
for(const m of wh151){assert(m.userData.wheelhouse151&&m.parent.parent===c.bodyG);const rec=c.porscheDamage149.records.find(r=>r.m===m);assert(rec&&!rec.part,'pressed inner steel stays structural behind detached fender');assert(m.geometry.attributes.position.array.every(Number.isFinite));}
const whRest151=wh151.map(m=>m.geometry.attributes.position.array.slice()),whState151=()=>wh151.map(m=>m.geometry.attributes.position.array.slice()),whEqual151=(q,r)=>q.every((a,k)=>a.every((v,i)=>Math.abs(v-r[k][i])<1e-6));
const sw=c.sw; assert(sw.parent===c.porscheCabin149); assert(!c.glbSw);
const ray=new THREE.Raycaster();sw.updateWorldMatrix(true,true);
let holes=0;
for(const a of [0,Math.PI,-Math.PI/2])for(const x of [.064,.098,.128]){
 const p=sw.localToWorld(new THREE.Vector3(x*Math.cos(a),x*Math.sin(a),-.13));
 const q=sw.localToWorld(new THREE.Vector3(x*Math.cos(a),x*Math.sin(a),.13));
 ray.set(p,q.sub(p).normalize()); assert(!ray.intersectObject(sw,true).length,'actual through spoke hole');holes++;
}
const center=sw.getWorldPosition(new THREE.Vector3()),axis=sw.localToWorld(new THREE.Vector3(0,0,1)).sub(center).normalize();
for(const spin of [-4.8,-Math.PI/2,0,Math.PI/2,4.8]){sw.rotation.z=spin;sw.updateWorldMatrix(true,true);assert(sw.getWorldPosition(new THREE.Vector3()).distanceTo(center)<1e-8);assert(sw.localToWorld(new THREE.Vector3(0,0,1)).sub(center).normalize().distanceTo(axis)<1e-7)}
sw.rotation.z=0;sw.updateWorldMatrix(true,true);
const rim=sw.children.find(m=>m.name.includes('350mm leather steering rim'));const bb=rim.geometry.boundingBox||(rim.geometry.computeBoundingBox(),rim.geometry.boundingBox);assert(Math.abs(bb.max.x-bb.min.x-.3496)<.0001);
const cam=new THREE.PerspectiveCamera(67,900/475,.1,1000);cam.position.copy(c.bodyG.localToWorld(c.cabin114.eye.clone()));const tgt=c.bodyG.localToWorld(c.cabin114.eye.clone().add(new THREE.Vector3(0,-.075,1)));cam.lookAt(tgt);cam.updateMatrixWorld(true);
const projected=center.clone().project(cam);assert(projected.y>-.95&&projected.y<-.4,'visible wheel centre '+projected.y);
console.log('Unique 349.6mm wheel, '+holes+' real spoke bores, fixed axis across full live steering angles, normal camera wheel center y='+projected.y.toFixed(3));
console.log('Integrated cabin, source-exact three live mirror surfaces and separate mechanical rig PASS');
if(process.env.METRICS151){const counts=g=>{let draws=0,triangles=0,tex=new Set();g.traverse(m=>{if(!m.isMesh)return;for(let p=m;p&&p!==g;p=p.parent)if(!p.visible)return;if(!m.geometry?.attributes.position)return;draws++;triangles+=(m.geometry.index?.count||m.geometry.attributes.position.count)/3*(m.isInstancedMesh?m.count:1);for(const mat of Array.isArray(m.material)?m.material:[m.material])if(mat?.map)tex.add(mat.map)});return {draws,triangles,textures:tex.size}};console.log('P930 metrics',JSON.stringify({root:counts(c.root),cabin:counts(c.porscheCabin149),under:counts(c.porscheUnder146)}))}
if(process.env.OUT){const T=THREE,folder=process.env.OUT;fs.mkdirSync(folder,{recursive:true});if(process.env.ENGINE)c.porscheEngineView146(true);if(process.env.ISOLATE){for(const node of c.bodyG.children)if(node!==c.porscheMech149.under&&node!==c.porscheMech149.engine)node.visible=false;c.porscheMech149.engine.visible=true}c.root.updateMatrixWorld(true);const batches=[],textureFiles151=new Map();
 function nativeMap151(tex){
   if(!tex)return null;if(tex.userData?.sourceFile)return{file:tex.userData.sourceFile,flip:false,clampS:false};
   if(!realCanvas151||!tex.image)return null;if(textureFiles151.has(tex))return textureFiles151.get(tex);
   let im=tex.image;if(!im.toBuffer&&im.data&&im.width&&im.height){const cv=canvas(im.width,im.height),ct=cv.getContext('2d'),d=ct.createImageData(im.width,im.height);if(im.data.length!==d.data.length)return null;d.data.set(im.data);ct.putImageData(d,0,0);im=cv}
   if(!im.toBuffer)return null;const f=folder+'/canvas151-'+textureFiles151.size+'.png';fs.writeFileSync(f,im.toBuffer('image/png'));const v={file:f,flip:!!tex.flipY,clampS:false};textureFiles151.set(tex,v);return v;
 }
 c.root.traverse(m=>{if(!m.isMesh||!m.geometry?.attributes.position||!m.visible||Array.isArray(m.material))return;for(let p=m.parent;p&&p!==c.root;p=p.parent)if(!p.visible)return;const mat=m.material;if(mat.transparent&&mat.opacity<.26)return;
 const matrices=[];if(m.isInstancedMesh){for(let i=0;i<m.count;i++){const mx=new T.Matrix4();m.getMatrixAt(i,mx);matrices.push(new T.Matrix4().multiplyMatrices(m.matrixWorld,mx));}}else matrices.push(m.matrixWorld);
 const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,uv=g.attributes.uv,idx=g.index?.array,limit=idx?.length||pp.count,v=new T.Vector3(),n=new T.Vector3(),arr=[],norm=new T.Matrix3();const c0=mat.color?.clone()||new T.Color('#555');const uvVec151=new T.Vector2(),uvMat151=realCanvas151&&mat.map?.matrix;mat.map?.updateMatrix?.();
 for(const mx of matrices){norm.getNormalMatrix(mx);for(let k=0;k<limit;k++){let j=idx?idx[k]:k;v.fromBufferAttribute(pp,j).applyMatrix4(mx);if(nn)n.fromBufferAttribute(nn,j).applyMatrix3(norm).normalize();else n.set(0,1,0);uvVec151.set(uv?uv.getX(j):0,uv?uv.getY(j):0);if(uvMat151)uvVec151.applyMatrix3(uvMat151);arr.push(v.x,v.y,v.z,n.x,n.y,n.z,uvVec151.x,uvVec151.y,co&&mat.vertexColors?co.getX(j):1,co&&mat.vertexColors?co.getY(j):1,co&&mat.vertexColors?co.getZ(j):1,0,0,0,0)}}
 if(!arr.length)return;let wheelIndex=-1;for(let p=m;p&&p!==c.root;p=p.parent){const j=c.wheels.findIndex(w=>w.pivot===p);if(j>=0){wheelIndex=j;break}}const f=folder+'/part-'+batches.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));batches.push({file:f,count:arr.length/15,name:m.name||'actual geometry',basic:!!mat.isMeshBasicMaterial,map:nativeMap151(mat.map),color:c0.toArray(),alpha:mat.alphaTest||0,normal:null,emit:null,body:false,roughness:mat.roughness,metalness:mat.metalness,wheelIndex,specimen:'p930'});
 });const eye=c.cabin114.eye.toArray(),cams=[[[3.4,1.9,4.48],[0,.66,0]],[[1.8,1.9,-3.15],[0,.65,-1.55]],[[2.4,-1.5,-1.2],[0,.27,-.55]],[[2.4,-.7,1.2],[0,.3,1.1]],[eye,[.23,.87,.75]],[[.05,1.15,.202],[0,.72,-.8]]].map(([from,target])=>({i:0,from,target,phase:[0,0,0,0],specimen:'p930'}));if(realCanvas151){const eyeW=c.bodyG.localToWorld(c.cabin114.eye.clone()),v=(x,y,z)=>eyeW.clone().add(new T.Vector3(x,y,z)).toArray();cams.push(...[[eyeW.toArray(),v(0,-.075,1)],[eyeW.toArray(),v(-.12,-.50,1)],[eyeW.toArray(),v(.95,-.30,.26)],[eyeW.toArray(),v(-.9,-.35,.03)],[eyeW.toArray(),v(-.18,-.21,-1)]].map(([from,target])=>({i:0,from,target,fov:67,phase:[0,0,0,0],specimen:'p930'})))}
 fs.writeFileSync(folder+'/scene.json',JSON.stringify({batches,cams}));}
const hit=(point,dir,energy)=>{const p=new THREE.Vector3(...point),n=new THREE.Vector3(...dir);a.impactPorsche149(c,p,n,energy,0);c.damage+=20;a.record37(c,p,n,energy,0)};
ctx.saveSave=()=>{};hit([.55,.47,1.87],[-1,0,0],32);assert(c.hit36.oil146.leak149>0&&c.hit36.oil146.hole149[2]>1.7);hit([.12,.62,-2.05],[0,0,1],36);assert(c.porscheMech149.engineShift.z>.02);const whHit151=whState151();assert(!whEqual151(whHit151,whRest151),'wheelhouses must bend after substantial collision');const oldOil={...c.hit36.oil146};ctx.state='menu';for(let i=0;i<60;i++)a.tickOil149(c,.04);assert(c.hit36.oil146.loss>oldOil.loss);assert(c.oilFX149?.drops);assert(c.porscheMech149.anchors.some(x=>x.delta.length()>0));
const bodyRest=c.body.geometry.attributes.position.array.slice(),anchors=c.porscheMech149.anchors.map(x=>x.delta.toArray());a.repairSeparate107(c,'engine');assert(whEqual151(whState151(),whHit151),'engine repair must leave damaged wheelhouses');assert(!c.hit36.oil146&&!c.oilFX149);assert(c.porscheMech149.engineShift.length()===0);assert(c.body.geometry.attributes.position.array.every((x,i)=>x===bodyRest[i]));assert.deepEqual(c.porscheMech149.anchors.map(x=>x.delta.toArray()),anchors);const log1=JSON.parse(JSON.stringify(ctx.save.damage37.p930));a.repairCar(c);ctx.save.damage37.p930=log1;a.restore37(c);assert(whEqual151(whState151(),whHit151),'wheelhouse damage survives reload');assert(!c.hit36.oil146);assert(c.porscheMech149.engineShift.length()===0);assert(c.body.geometry.attributes.position.array.every((x,i)=>Math.abs(x-bodyRest[i])<1e-6));
hit([.11,.62,-2.05],[0,0,1],36);const shift=c.porscheMech149.engineShift.toArray(),loss=c.hit36.oil146.loss;a.repairSeparate107(c,'body');assert(whEqual151(whState151(),whRest151),'body repair restores original four housings without engine repair');assert(c.damage===0);assert.deepEqual(c.porscheMech149.engineShift.toArray(),shift);assert.equal(c.hit36.oil146.loss,loss);assert(c.porscheMech149.anchors.every(x=>x.delta.length()===0));const log2=JSON.parse(JSON.stringify(ctx.save.damage37.p930));a.repairCar(c);ctx.save.damage37.p930=log2;a.restore37(c);assert.deepEqual(c.porscheMech149.engineShift.toArray(),shift);assert(c.hit36.oil146);assert(c.porscheMech149.anchors.every(x=>x.delta.length()===0));
console.log('Four inner wheelhouses: structural damage, engine-only persistence, exact body-only repair PASS');
console.log('Integrated rear and front oil system damage, visible finite garage residue, engine-only and body-only repairs remain separate after reload PASS');
