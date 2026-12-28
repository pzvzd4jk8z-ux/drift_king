const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),core=fs.readFileSync(path.join(__dirname,'../tools/neo177-core.js'),'utf8');
assert(src.includes(core.trim()),'actual runtime');
const pure=src.slice(src.indexOf('/*PURE-START*/'),src.indexOf('/*PURE-END*/'));
const a=vm.runInNewContext(pure+'\n'+core+'\n({Track,TRACKS,neoPlan177,neoPoint177,neoStartCore177,neoTickCore177,neoDiff177,neoWrap177,neoPace180,neoCurveLimit180})',{Math,console,performance});
const T=new a.Track(a.TRACKS.touge),M=a.neoPlan177(T);M.ready=true;T.neo177=M;
let dt=1/60,s=a.neoWrap177(M.a-210,T.len),v=15;
let q=a.neoPoint177(T,s,0);a.neoStartCore177(T,M,{...q,s,lat:0,speed:v,along:v});
let straight=[],sharp=[],all=[],passed=false,qualified=false;
for(let i=0;i<60*200;i++){
 if(M.phase==='follow'||M.phase==='qualified'){let c=M.cars[0],distance=a.neoDiff177(c.s,s,T.len);v=Math.max(9,Math.min(25,c.v+(distance-18)*.48))}
 if(M.phase==='exit')break;
 s=a.neoWrap177(s+v*dt,T.len);q=a.neoPoint177(T,s,0);
 const e=a.neoTickCore177(T,M,{...q,s,lat:0,speed:v,along:v,beta:22,onRoad:true},dt,true);if(e==='follow')passed=true;if(e==='qualified')qualified=true;
 for(const c of M.cars){const k=Math.abs(a.neoPoint177(T,c.s).k),speed=Math.hypot(c.vx,c.vz)*3.6;all.push(speed);if(k<.006&&a.neoPace180(T,c.s)>23.3)straight.push(speed);if(k>=.025)sharp.push(speed)}
}
const stats=b=>({samples:b.length,min:+Math.min(...b).toFixed(2),max:+Math.max(...b).toFixed(2),mean:+(b.reduce((a,b)=>a+b,0)/b.length).toFixed(2)});
console.log('actual Touge speed km/h',{all:stats(all),straight:stats(straight),sharp:stats(sharp)});
assert(passed&&qualified,'complete tandem progression');
assert(straight.length>100&&sharp.length>100);
assert(Math.max(...all)<90.002,'no 150 km/h boost');
assert(Math.max(...sharp)<=70.1,'sharp turn ceiling');
assert(Math.max(...straight)>85&&stats(straight).mean>79,'80–90 km/h straights');
