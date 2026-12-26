const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const current=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),base=process.env.BASELINE?fs.readFileSync(process.env.BASELINE,'utf8'):current.replace('SMOKE_SPREAD72=1.25','SMOKE_SPREAD72=1.0').replace('smoke.a0[k]=.94*','smoke.a0[k]=');
function run(src){
 const chunk=src.slice(src.indexOf('const trails31='),src.indexOf('const NSP=',src.indexOf('const trails31=')));
 const pure=src.slice(src.indexOf('/*PURE-START*/'),src.indexOf('/*PURE-END*/'));
 const a=vm.runInNewContext(pure+chunk+`
 const NS=480,SMOKE_SPREAD72=${src.includes('SMOKE_SPREAD72=1.25')?1.25:1},f=(n=1)=>new Float32Array(NS*n),smoke={pos:f(3),size:f(),alpha:f(),vel:f(3),age:f(),life:f(),a0:f(),s0:f(),gr:f(),turn:f(),fleck:f(),angle:f(),i:0};
 const ENV={arena:{},touge:{}},curEnv=ENV.touge,fly={on:false},env={slopeF:0,slopeL:0},veh={ws:[{}, {},{heat:.85,scrubSmoke:.9,afterSmoke:.75,spin:14,slipSide:7},{heat:.85,scrubSmoke:.9,afterSmoke:.75,spin:14,slipSide:7}]};
 let seed=8391;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<80;i++)for(let j of [2,3])rearTrail31(j,i*.11+(j===2?.76:-.76),0,i*.22,1/60,0,1,1,0);
 smoke`,{});
 return a;
}
const a=run(base),b=run(current);assert.equal(a.i,b.i);let count=0,maxGrowth=0,ratio=0;
for(let i=0;i<480;i++){
 if(!a.life[i])continue;count++;
 assert.equal(a.life[i],b.life[i]);assert.equal(a.s0[i],b.s0[i]);for(let k=0;k<3;k++)assert.equal(a.pos[i*3+k],b.pos[i*3+k]);
 ratio+=b.gr[i]/a.gr[i];maxGrowth=Math.max(maxGrowth,Math.abs(b.gr[i]/a.gr[i]-1.25));
 const dx=.11, dz=.22,len=Math.hypot(dx,dz);const along=p=>(p.vel[i*3]*dx+p.vel[i*3+2]*dz)/len;
 assert(Math.abs(along(a)-along(b))<.00001);
}
assert(count>100&&maxGrowth<.00001);
console.log('Real rear-wheel trail',count,'identical spawn origins/lifetimes; particle growth ratio',(ratio/count).toFixed(2),'; longitudinal movement unchanged.')
