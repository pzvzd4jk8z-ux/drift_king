const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),THREE=require('../dist/vendor/three.min.js');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const part=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
function el(id){return {id,handlers:{},style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},offsetWidth:350,offsetHeight:55,open:false,setAttribute(){},setPointerCapture(){},getBoundingClientRect(){return {height:112}},addEventListener(k,f){(this.handlers[k]??=[]).push(f)},fire(k,e){for(const f of this.handlers[k]||[])f(e)}}}
const els=new Map(),$=id=>id==='dkov'?null:els.get(id)||els.set(id,el(id)).get(id);const buttons=['tGas','tBr','tL','tR','tHB'].map((id,i)=>Object.assign($(id),{dataset:{k:['KeyW','KeyS','KeyA','KeyD','Space'][i]}}));const doc=el('doc');doc.body=el('body');doc.querySelectorAll=()=>buttons;doc.getElementById=$;doc.elementFromPoint=()=>null;doc.querySelector=()=>null;
const car={root:new THREE.Group(),bodyG:new THREE.Group(),cabin114:{eye:new THREE.Vector3(-.33,1.15,-.2)},def:{L:4.45},inter:new THREE.Group(),clT:0};car.root.add(car.bodyG);
const ctx=vm.createContext({console,THREE,$,document:doc,window:{},addEventListener(){},TOUCH:true,MOB:false,porscheLift149:false,state:'race',loading76Busy:false,camMode:0,selTrack:'touge',front37:false,car,veh:{speed:10,vx:0,vz:10,h:0,vf:10,vl:0,delta:0},camera:new THREE.PerspectiveCamera(),track:{N:10,TX:Array(10).fill(0),TZ:Array(10).fill(1),X:Array(10).fill(0),Z:Array.from({length:10},(_,i)=>i),Y:Array(10).fill(0),query(x,z,i,q){return Object.assign(q,{idx:0,y:0,lat:x,lx:1,lz:0})}},cHint:0,cq2:{},fly:{on:false,after:0},camY:null,finalPass:{uniforms:{blur:{},streak:{},center:{value:new THREE.Vector2()}}},gcam:{yaw:.93,pitch:.205,dist:6.5,outside:null,auto:false,fx:0,fy:.75,fz:0},GX:0,GZ:0,innerWidth:1000,innerHeight:500,bayWalls:[{},{},{},{}],bayRoof:{},shop27:{},keys:{},audio:{init(){}},doReset(){},toggleCam(){},frontView37(){},returnGarage77(){},garageExterior(){},garageInterior(){},garageSpin(){},drawCluster(){},glassCabin93(){},PK:{FLOOR:3.4},rnd:()=>0});
const code=pure+part('const camRig=','// ---------- игровой цикл ----------')+part('const mirrorView118=','const shadow85=')+part('let pedal31=1;','// ---------- звук ----------')+part('function bindGarage(){','function visual(key)')+'\n({updateCamera,viewMode116,viewDrag116,viewZoom116,viewResetCurrent116,resetView116,freeView116,gesture116,updateMirrors118,setShake:(s)=>{shake=s},bindGarage,bindTouch,getInput,resetCam:()=>{camInit=false;camSm=null;camRig.init=false;camY=null}})';
const a=vm.runInContext(code,ctx);
const tick=()=>{for(let i=0;i<60;i++)a.updateCamera(1/60)};
function event(id,x,y,t,type='touch'){return {pointerId:id,clientX:x,clientY:y,timeStamp:t,pointerType:type,button:0,preventDefault(){this.prevented=true}}}
// External orbit: default camera unchanged, one swipe can move to the side,
// pinch increases/decreases actual camera distance, not just 2D scaling.
a.updateCamera(1/60);assert(Math.abs(ctx.camera.position.z+4.85+.15*(3*((10-5)/(42-5))**2-2*((10-5)/(42-5))**3))<1e-6);const base=ctx.camera.position.clone();
a.viewDrag116('chase',220,60);tick();assert(Math.abs(ctx.camera.position.x)>2);assert(ctx.camera.position.y>base.y);
const radius0=ctx.camera.position.distanceTo(car.root.position);a.viewZoom116('chase',.72);tick();assert(ctx.camera.position.distanceTo(car.root.position)<radius0-.35);
a.viewResetCurrent116('chase');tick();assert(ctx.camera.position.distanceTo(base)<.001);
// Both cockpit views pivot at the measured eye, regardless of yaw and zoom.
ctx.camMode=2;a.resetCam();tick();const eye=ctx.camera.position.clone(),q=ctx.camera.quaternion.clone();a.viewDrag116('cabin',225,-30);a.viewZoom116('cabin',.72);tick();assert(ctx.camera.position.distanceTo(eye)<1e-9);assert(ctx.camera.quaternion.angleTo(q)>.9);assert(ctx.camera.fov<56);
ctx.state='menu';ctx.gcam.outside={yaw:1,pitch:.2,dist:6};a.resetView116('garageHead',true);tick();const ge=ctx.camera.position.clone(),gq=ctx.camera.quaternion.clone();a.viewDrag116('garageHead',-225,40);a.viewZoom116('garageHead',1.22);tick();assert(ctx.gcam.outside);assert(ctx.camera.position.distanceTo(ge)<1e-9&&ctx.camera.quaternion.angleTo(gq)>.9&&ctx.camera.fov>75);
// Bind the actual canvas and existing throttle handlers. A non-primary touch
// can orbit while the first finger is holding the accelerator. Pinch does not
// release that accelerator, and lifting the second finger is not a double tap.
ctx.state='race';ctx.camMode=0;ctx.gcam.outside=null;a.resetView116(null,true);a.bindTouch();a.bindGarage();const cv=$('gl'),gas=$('tGas');gas.fire('pointerdown',event(1,930,400,0));assert.equal(a.getInput().throttle,1);
cv.fire('pointerdown',event(2,450,180,4));cv.fire('pointermove',event(2,560,180,20));assert(Math.abs(a.freeView116.chase.yaw)>.5);assert.equal(a.getInput().throttle,1);
cv.fire('pointerdown',event(3,680,180,22));cv.fire('pointermove',event(3,740,180,40));assert(a.freeView116.chase.zoom<.85);assert.equal(a.getInput().throttle,1);
cv.fire('pointerup',event(3,740,180,50));cv.fire('pointerup',event(2,560,180,60));assert(a.freeView116.chase.zoom<.85&&a.getInput().throttle===1);
gas.fire('pointerup',event(1,930,400,80));assert.equal(a.getInput().throttle,0);
cv.fire('pointerdown',event(4,500,180,400));cv.fire('pointerup',event(4,500,180,450));cv.fire('pointerdown',event(5,502,182,550));cv.fire('pointerup',event(5,502,182,600));assert.equal(a.freeView116.chase.yaw,0);assert.equal(a.freeView116.chase.zoom,1);
// V121: after a chase orbit and pinch, the next real accelerator press
// returns angle and distance smoothly, but never locks out further swipes.
a.updateCamera(1/60);
a.viewDrag116('chase',225,50);a.viewZoom116('chase',.78);tick();const swung=ctx.camera.position.clone(),oldYaw=Math.abs(a.freeView116.chase.yawNow);
gas.fire('pointerdown',event(10,930,400,700));a.updateCamera(1/60);
assert(a.freeView116.chase.return121&&a.freeView116.chase.yaw===0&&a.freeView116.chase.pitch===0&&a.freeView116.chase.zoom===1);
assert(Math.abs(a.freeView116.chase.yawNow)>oldYaw*.75&&ctx.camera.position.distanceTo(swung)<1.5,'no instant camera snap');
for(let i=0;i<80;i++)a.updateCamera(1/60);
assert(Math.abs(a.freeView116.chase.yawNow)<.002&&Math.abs(a.freeView116.chase.pitchNow)<.002&&Math.abs(a.freeView116.chase.zoomNow-1)<.002,'camera returns to exact original chase');
a.viewDrag116('chase',80,0);a.updateCamera(1/60);assert(Math.abs(a.freeView116.chase.yaw)>.5,'manual swipe while gas held still works');
gas.fire('pointerup',event(10,930,400,900));a.updateCamera(1/60);
ctx.camMode=2;a.viewDrag116('cabin',85,0);const keep=a.freeView116.cabin.yaw;gas.fire('pointerdown',event(11,930,400,910));a.updateCamera(1/60);assert.equal(a.freeView116.cabin.yaw,keep,'gas must not reset driver view');
gas.fire('pointerup',event(11,930,400,930));a.updateCamera(1/60);ctx.camMode=0;a.resetView116(null,true);
console.log('V121 gas-driven chase recenter: actual pedal, smooth, exact, held-gas swipe, cockpit unchanged.');
// Verify garage interior gesture stays in that mode, wheel and pinch zoom only optics.
ctx.state='menu';ctx.gcam.outside={yaw:1,pitch:.2,dist:6};a.resetView116('garageHead',true);cv.fire('pointerdown',event(6,600,200,1000));cv.fire('pointermove',event(6,690,210,1016));cv.fire('pointerup',event(6,690,210,1030));assert(ctx.gcam.outside&&Math.abs(a.freeView116.garageHead.yaw)>.45);
console.log('V116 actual camera and gesture bindings: neutral chase, full orbit/zoom, fixed driver eye in both scenes, independent throttle, pinch, double-tap reset passed.');

// V118: fixed exact local pose even across 360-degree yaw, moving chassis,
// severe changes of pitch/roll, speed and collision shake. Test production path.
ctx.state='race';ctx.camMode=2;a.resetView116(null,true);a.resetCam();
ctx.rnd=()=>1;a.setShake(1);
for(let f=0;f<360;f++){
 car.root.position.set(Math.sin(f*.05)*40,.04+Math.sin(f*.13)*2,f*.7);
 car.root.rotation.set(.21*Math.sin(f*.02),f*.04,.13*Math.cos(f*.05),'YXZ');
 car.bodyG.position.y=-.065;car.bodyG.rotation.set(.11*Math.sin(f*.06),0,.09*Math.cos(f*.08));
 ctx.veh.h=car.root.rotation.y;ctx.veh.speed=30+20*Math.sin(f*.023);ctx.veh.vx=Math.sin(ctx.veh.h)*ctx.veh.speed;ctx.veh.vz=Math.cos(ctx.veh.h)*ctx.veh.speed;
 if(f===100){a.viewDrag116('cabin',145,70);a.viewZoom116('cabin',.76)}
 if(f===210)a.resetView116('cabin',true);
 a.updateCamera(1/60);
 const q=car.bodyG.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(ctx.camera.quaternion),look=a.freeView116.cabin;
 const want=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.max(-1.02,Math.min(.92,-.075+look.pitchNow)),Math.PI+look.yawNow,0,'YXZ'));
 assert(car.bodyG.worldToLocal(ctx.camera.position.clone()).distanceTo(car.cabin114.eye)<1e-8,'seat stationkeeping');
 assert(q.angleTo(want)<1e-6,'local orientation must not lag behind chassis')
}
// V123: a SINGLE actual rear panorama feeds three distinct optical rays.
// Test live render state, depth, sky, camera update between captures.
car.root.position.set(0,0,0);car.root.rotation.set(0,0,0);car.bodyG.rotation.set(0,0,0);car.bodyG.position.set(0,0,0);a.resetView116(null,true);ctx.camMode=2;ctx.state='race';a.resetCam();a.updateCamera(1/60);
const maskTex=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);
function rearU(){return {picture:{value:maskTex},depth:{value:maskTex},ready:{value:0},projection:{value:new THREE.Matrix3()},origin:{value:new THREE.Vector3()},tanHalf:{value:new THREE.Vector2()},nearFar:{value:new THREE.Vector2()},hasDepth:{value:0}}}
const native={mask:{value:maskTex},left:{value:maskTex},right:{value:maskTex},ready:{value:new THREE.Vector2()},rearL:rearU(),rearR:rearU()},center=rearU();
const left=new THREE.Group(),right=new THREE.Group(),middle=new THREE.Group();
left.position.set(-.81,.98,.40);right.position.set(.82,.98,.40);middle.position.set(0,1.26,.06);
left.rotation.y=-.33;right.rotation.y=.33;car.bodyG.add(left,right,middle);
car.mirrors118=[{grp:left,lens:left,slot:0,native120:native,fov:54},{grp:right,lens:right,slot:1,native120:native,fov:54},{grp:middle,lens:middle,slot:2,center123:center,fov:47,aspect:4.7}];
ctx.camera.lookAt(left.getWorldPosition(new THREE.Vector3()));ctx.camera.updateMatrixWorld(true);
ctx.emaMs=16;ctx.scene=new THREE.Scene();ctx.scene.add(car.root);
ctx.skyMesh=new THREE.Mesh(new THREE.SphereGeometry(3000,6,6),new THREE.MeshBasicMaterial());ctx.skyMesh.position.set(5,6,7);ctx.scene.add(ctx.skyMesh);
let target=null,calls=0,ray;
ctx.renderer={capabilities:{isWebGL2:true},shadowMap:{needsUpdate:true,autoUpdate:true},xr:{enabled:true},getRenderTarget:()=>target,getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,setRenderTarget:t=>{target=t},render:(scene,cam)=>{
 assert(target&&target.width===416&&target.height===144&&target.depthTexture,'single color/depth capture');
 assert(!car.root.visible&&native.left.value===maskTex&&native.right.value===maskTex&&native.ready.value.length()===0&&center.ready.value===0,'no own-car occlusion or target feedback');
 assert(ctx.skyMesh.scale.x<.1&&ctx.skyMesh.position.distanceTo(cam.position)<1e-8,'same real sky moved inside mirror clip distance');
 calls++;ray=cam.getWorldDirection(new THREE.Vector3())
}};
assert(a.updateMirrors118(1000));assert(calls===1&&ray.z<-.9&&target===null&&car.root.visible&&native.ready.value.x===1&&native.ready.value.y===1&&center.ready.value===1);
assert(native.left.value===native.right.value&&center.picture.value===native.left.value&&native.rearL.hasDepth.value===1,'all 3 share same real scene capture');
assert(native.rearL.projection.value.elements.some((x,i)=>Math.abs(x-native.rearR.projection.value.elements[i])>.05),'side mirror rays differ');
assert(ctx.skyMesh.scale.x===1&&ctx.skyMesh.position.x===5&&ctx.renderer.shadowMap.needsUpdate&&ctx.renderer.shadowMap.autoUpdate&&ctx.renderer.xr.enabled,'render state and sky restored');
const origin=native.rearL.origin.value.clone();car.root.position.z+=.24;
assert(!a.updateMirrors118(1001)&&calls===1&&native.rearL.origin.value.distanceTo(origin)>.1,'depth-aware rays update between captures');
assert(a.updateMirrors118(1036)&&calls===2,'all three reflections refresh together');
ctx.camMode=0;assert(!a.updateMirrors118(1100)&&native.ready.value.length()===0&&center.ready.value===0,'no extra reflection pass in chase');
console.log('V123 single rear camera, three separate optical directions, shared live depth, sky/restoration and per-frame reprojection passed.');
console.log('V118 360 moving/rolling frames: fixed seat, no rotation lag or translation shake; mirror rear ray, actual render target budget and render state restored.');
