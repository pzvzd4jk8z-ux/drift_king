const fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
function run(s,emaMs){
 const start=s.indexOf('const probe64='),end=s.indexOf('const mirrorView118=',start);
 const cubeRT=new THREE.WebGLCubeRenderTarget(128,{generateMipmaps:true}),cubeCam=new THREE.CubeCamera(.4,3500,cubeRT),car={root:new THREE.Object3D()},scene=new THREE.Scene();
 let face=0,filter=0,target=null;
 const renderer={toneMapping:0,xr:{enabled:false},shadowMap:{needsUpdate:false},getRenderTarget:()=>target,getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,setRenderTarget:t=>target=t,render:()=>{assert(target===cubeRT&&!car.root.visible);face++}};
 const ctx={THREE,MOB:true,state:'race',selTrack:'arena',car,cubeCam,cubeRT,renderer,pmrem:{fromCubemap(){filter++}},dynEnvRT:{},scene,bayWalls:[],bayRoof:new THREE.Object3D(),emaMs};
 const f=vm.runInNewContext(s.slice(start,end)+'\n({updateReflection64,probe64})',ctx);
 // Reproduce all actual face + filter calls during the first loading screen.
 for(let i=0;i<7;i++){f.probe64.next=0;f.updateReflection64(100+i*16.7)}
 assert.equal(face,6);assert.equal(filter,1);assert.equal(f.probe64.face,-1);
 face=filter=0;
 const t0=500;for(let t=t0;t<t0+60000;t+=1000/60){car.root.position.x=(t-t0)*.023;f.updateReflection64(t)}
 return {face,filter}
}
const old=fs.readFileSync(process.env.BASE,'utf8'),now=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8');
for(const ema of [16.7,36]){const a=run(old,ema),b=run(now,ema);assert(b.face<a.face*.55&&b.filter<a.filter*.60);console.log({ema,old:a,new:b})}
