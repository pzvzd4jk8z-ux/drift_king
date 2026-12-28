const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),core=fs.readFileSync(path.join(__dirname,'../tools/neo177-core.js'),'utf8');
assert(src.includes(core.trim()),'Test the actual runtime implementation');
const pure=src.slice(src.indexOf('/*PURE-START*/'),src.indexOf('/*PURE-END*/'));
const a=vm.runInNewContext(pure+'\n'+core+'\n({Track,TRACKS,neoPlan177,neoPoint177,neoDiff177,neoWrap177,neoStartCore177,neoTickCore177})',{console,Math,performance});
const T=new a.Track(a.TRACKS.touge);let dt=1/60;
function hit(p,c){
 const axes=h=>[[Math.sin(h),Math.cos(h)],[Math.cos(h),-Math.sin(h)]],A=axes(p.h),B=axes(c.h),dx=p.x-c.x,dz=p.z-c.z;
 const r=(basis,l,w,x,z)=>Math.abs(basis[0][0]*x+basis[0][1]*z)*l*.5+Math.abs(basis[1][0]*x+basis[1][1]*z)*w*.5;
 return [...A,...B].every(([x,z])=>Math.abs(dx*x+dz*z)<r(A,p.L,p.W,x,z)+r(B,c.L,c.W,x,z)-.06)
}
const specs=[
 ['slow center',t=>15,t=>0,0],
 ['normal center',t=>18,t=>0,0],
 ['at speed ceiling',t=>25,t=>0,0,false],
 ['faster than ceiling',t=>32,t=>0,0,false],
 ['brake while approaching',t=>t<3?18:t<4.6?18-(t-3)*10:2,t=>.5,0],
 ['left lane',t=>17.5,t=>-1.6,0],
 ['right lane',t=>17.5,t=>1.6,0],
 ['gentle lane change',t=>17.5,t=>.75*Math.sin(t*.65),8]
];
for(const [name,vf,lf,beta,shouldPass=true] of specs){
 const M=a.neoPlan177(T);M.ready=true;T.neo177=M;let s=a.neoWrap177(M.a-210,T.len),lat=lf(0),v=vf(0),p;
 const pt=a.neoPoint177(T,s,lat);a.neoStartCore177(T,M,{...pt,s,lat,speed:v,along:v});
 let overlaps=0,passed=false,peak=0,lowest=Infinity,minGap=Infinity;
 for(let n=0;n<60*70;n++){
  const t=n*dt,v=vf(t),next=lf(t),latV=(next-lat)/dt;lat=next;s=a.neoWrap177(s+v*dt,T.len);
  const pos=a.neoPoint177(T,s,lat);p={...pos,s,lat,speed:v,along:v,latV,beta,W:1.85,L:4.5,h:pos.h+beta*Math.PI/180,onRoad:true};
  const result=a.neoTickCore177(T,M,p,dt,true);
  for(const c of M.cars){peak=Math.max(peak,c.v*3.6);if(hit(p,c))overlaps++;minGap=Math.min(minGap,Math.hypot(p.x-c.x,p.z-c.z));}
  if(M.cars.length===2&&hit(M.cars[0],M.cars[1]))overlaps++;
  if(result==='follow'){passed=true;break;}
 }
 console.log(name,{passed,overlaps,peak:Math.round(peak),minGap:minGap.toFixed(2)});assert.equal(passed,shouldPass,name+' passing expectation under 90 km/h ceiling');assert.equal(overlaps,0,name+' collision');assert(peak<=90.001,name+' absolute speed cap');
}
// Approaching in a bend, then braking late when the pair is already nearby:
for (const [label,offset,beta] of [['late brake',0,0],['right curve',-240,12],['left curve',420,12]]){
 const M=a.neoPlan177(T);T.neo177=M;M.ready=true;let s=a.neoWrap177(M.a-210+offset,T.len),lat=.35,brakeStart=null,v=18.5,crashes=0,passed=false;
 a.neoStartCore177(T,M,{...a.neoPoint177(T,s,lat),s,lat,speed:v,along:v});
 for(let n=0;n<60*70;n++){
  let t=n*dt;const nearest=M.cars[0]&&-a.neoDiff177(M.cars[0].s,s,T.len);if(label==='late brake'&&brakeStart===null&&nearest>0&&nearest<17)brakeStart=t;
  if(brakeStart!==null)v=Math.max(2,18.5-(t-brakeStart)*10);
  s=a.neoWrap177(s+v*dt,T.len);let q=a.neoPoint177(T,s,lat),p={...q,s,lat,speed:v,along:v,beta,W:1.85,L:4.5,h:q.h+beta*Math.PI/180,onRoad:true,latV:0};
  const r=a.neoTickCore177(T,M,p,dt,true);for(const c of M.cars)if(hit(p,c))crashes++;
  if(r==='follow'){passed=true;break;}
 }
 console.log(label,{passed,crashes,brakeStart});assert(passed);assert.equal(crashes,0);
}
