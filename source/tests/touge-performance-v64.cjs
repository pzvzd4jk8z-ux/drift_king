const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const s=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),chunk=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
const cubeRT=new THREE.WebGLCubeRenderTarget(128,{generateMipmaps:true}),cubeCam=new THREE.CubeCamera(.4,3500,cubeRT),car={root:new THREE.Object3D()},scene=new THREE.Scene(),oldTarget={},dynEnvRT={};
let target=oldTarget,face=3,mip=2,perFrame=0,allFaces=0,filtered=0,seq=[];
const renderer={
 toneMapping:THREE.ACESFilmicToneMapping,xr:{enabled:true},shadowMap:{needsUpdate:true},
 getRenderTarget:()=>target,getActiveCubeFace:()=>face,getActiveMipmapLevel:()=>mip,
 setRenderTarget:(t,f=0,m=0)=>{target=t;face=f;mip=m},
 render:(sc,cam)=>{assert.equal(sc,scene);assert.equal(target,cubeRT);assert.equal(cam,cubeCam.children[face]);assert(!car.root.visible&&!renderer.xr.enabled&&!renderer.shadowMap.needsUpdate);assert.equal(cubeRT.texture.generateMipmaps,face===5);assert.equal(face,seq.length%6);seq.push(face);perFrame++;allFaces++}
};
const pmrem={fromCubemap:(t,out)=>{assert.equal(t,cubeRT.texture);assert.equal(out,dynEnvRT);assert(seq.length%6===0&&seq.length===6*(filtered+1));filtered++;perFrame++}};
const c={THREE,MOB:true,state:'race',selTrack:'touge',car,cubeCam,cubeRT,renderer,pmrem,dynEnvRT,scene,frameN:0,emaMs:16.7};vm.createContext(c);const a=vm.runInContext(chunk('const probe64=','function frame(now){')+'\n({updateReflection64,probe64})',c);
let n=0;
function run(now,x){c.frameN++;perFrame=0;car.root.position.x=x;a.updateReflection64(now);assert(perFrame<=1,'never six cube renders in a single frame');assert(car.root.visible&&renderer.xr.enabled&&renderer.shadowMap.needsUpdate&&cubeRT.texture.generateMipmaps);assert.equal(target,oldTarget);assert.equal(face,3);assert.equal(mip,2);assert.equal(renderer.toneMapping,THREE.ACESFilmicToneMapping);n++}
for(let t=0;t<60000;t+=1000/60)run(t,t*.025);
const driveFaces=allFaces;const driveFiltered=filtered;assert(driveFaces<360&&driveFiltered>20&&driveFiltered<=60); // old policy: 3,600 cube-face renders, 600 PMREMs in 60 sec
for(let t=60000;t<72000;t+=1000/60)run(t,1500);
assert(allFaces-driveFaces<=6,'stopped car no repeated reflection renders');
console.log('60s 90km/h: old 3600 cube faces / 600 filters; V64',driveFaces,'faces /',driveFiltered,'filters; at most 1 extra operation per frame');
assert(s.includes("bloom.enabled=!(MOB&&id==='touge')")&&s.includes('c.shadow&&!MOB'));
const cv={MOB:true,window:{devicePixelRatio:3},state:'race',selTrack:'touge',PR:2,frameN:100,autoPR:2,autoWan50:2,autoTouge64:2,emaMs:16.7,adaptAt:0,goodMs:0,opts:()=>({res:'auto',fps:60}),applyOpts:()=>{}};vm.createContext(cv);vm.runInContext(chunk('function adaptRes(raw,now){','// Mobile Touge: distribute'),cv);
for(let f=0;f<1700;f++)cv.adaptRes(45,f*45);
assert(cv.autoTouge64===2&&cv.autoPR===2&&cv.autoWan50===2);
const prev=cv.autoTouge64;cv.opts=()=>({res:'native',fps:60});for(let f=0;f<200;f++)cv.adaptRes(100,80000+f*100);assert.equal(cv.autoTouge64,prev);
console.log('V66 severe sustained slowdown no longer reduces automatic 3D resolution, native/high unchanged');
