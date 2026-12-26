const fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');const s=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8'),chunk=s.slice(s.indexOf('const NSP=MOB?'),s.indexOf('// следы шин'));
const ctx=vm.createContext({THREE,MOB:true,scene:new THREE.Scene(),track:null,cq:{idx:0},rnd:(a,b)=>a+(b-a)*.42,clamp:(x,a,b)=>Math.max(a,Math.min(x,b))});
const a=vm.runInContext(chunk+'\n({spark,sparkGeo,sparkPts,spawnSpark,NSP})',ctx);
assert(a.NSP===720&&a.sparkGeo.instanceCount===720&&a.sparkGeo.attributes.aStyle.itemSize===3);
let localL=0,localW=0,localLife=0;
for(let i=0;i<240;i++){const k=a.spark.i;a.spawnSpark(0,.43,0,12,2,-1,i%2?'scrape':'impact');assert.equal(a.spark.style[k*3+2],1);assert(a.spark.style[k*3]>=.91&&a.spark.style[k*3+1]>=.62);assert(a.spark.life[k]>=.15&&a.spark.life[k]<=.39);localL+=a.spark.style[k*3+1];localW+=a.spark.style[k*3];localLife+=a.spark.life[k]}
for(let i=0;i<20;i++){const k=a.spark.i;a.spawnSpark(0,.43,0,12,2,-1,'general');assert.equal(a.spark.style[k*3+2],0)}
const vs=a.sparkPts.material.vertexShader;assert(vs.includes('aStyle.z>.5?.64:.95')&&vs.includes('-head.z*.118')&&vs.includes('head.z>-.20'));
console.log('720 pooled sparks, real scrape/impact style and lifetime, general effect unchanged. Average samples:',localL/240,localW/240,localLife/240)
