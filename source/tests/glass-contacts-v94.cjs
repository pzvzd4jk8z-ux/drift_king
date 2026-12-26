/* Actual collision solver events, not synthetic fracture doses. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const s=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const A=vm.runInNewContext(pure+'\n({Vehicle,CARS,Track,TRACKS,glassLoads94,glassShock94,resetTrafficDamage44})',{console});
const SS=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const W=new A.Track(A.TRACKS.wangan),i=W.K.findIndex((k,i)=>i>50&&Math.abs(k)<.00001&&W.X[i]<200);
assert(i>0);
const speed=25;let cases=0,oldZero=0,newVisible=0,glances=0,npc=0;
function loads(v){
 return v.events.flatMap(e=>{
  const dir={x:e.nx*Math.cos(v.h)-e.nz*Math.sin(v.h),z:e.nx*Math.sin(v.h)+e.nz*Math.cos(v.h)},point={x:e.ll,z:e.lx},imp=-e.vn,energy=Math.min(36,imp*(1+.14*SS(5,26,e.vts)));
  const end=SS(v.d.L*.5-.72,v.d.L*.5-.14,Math.abs(point.z)),lat=Math.abs(dir.x),flank=SS(.25,.85,Math.abs(point.x)/(v.d.W*.5)),old=[energy*end*(1-.43*lat)*.84,flank>.1?energy*lat*(1-.53*end):0];
  return [{e,energy,old,loads:A.glassLoads94(v.d,point,dir,energy)}]
 })
}
for(const [id,d] of Object.entries(A.CARS))for(const side of [-1,1])for(const direction of [-1,1])for(const angle of [0,.15,.4,.8,Math.PI/2,Math.PI-.4])for(const approach of [4,8,12,20]){
 const lx=W.LX[i],lz=W.LZ[i],tx=W.TX[i],tz=W.TZ[i],h=Math.atan2(tx*direction,tz*direction)+side*angle;
 const fx=Math.sin(h),fz=Math.cos(h),px=Math.cos(h),pz=-Math.sin(h),extent=Math.abs(fx*lx+fz*lz)*d.L*.5+Math.abs(px*lx+pz*lz)*d.W*.5;
 const x=W.X[i]+side*lx*(W.HW[i]+.125-extent),z=W.Z[i]+side*lz*(W.HW[i]+.125-extent);
 const v=new A.Vehicle(d);v.reset(x,z,h);v.vx=tx*speed*direction+lx*side*approach;v.vz=tz*speed*direction+lz*side*approach;v.hint.fill(i);
 v.collide(W,1/240);
 assert(v.events.length,[id,side,direction,angle,approach]);
 for(const r of loads(v)){
  cases++;
  if(r.energy>=4&&d.id!=='s2000'){
   assert(r.loads.length&&Math.max(...r.loads.map(a=>a[1]))>=.20,[id,angle,approach,r]);
   if(r.old.every(q=>q<7)){oldZero++;newVisible++}
  }
  for(const [zone,dose] of r.loads){assert(Number.isFinite(dose)&&dose>0&&dose<=1.95);if(id==='s2000')assert.equal(zone,0)}
 }
}
for(const id of Object.keys(A.CARS)){
 const d=A.CARS[id];
 for(const side of [-1,1]){
  const h=0,v=new A.Vehicle(d);v.reset(side*(6-d.W*.5+.02),0,h);v.vx=side*.45;v.vz=38;
  const T={N:1,query(x,z,i,q){return Object.assign(q,{idx:0,hw:6,lat:x,lx:1,lz:0,tx:0,tz:1,y:0,cx:0,cz:z})}};
  v.collide(T,1/240);assert(v.events.length);for(const r of loads(v))assert.equal(r.loads.length,0);glances++;
 }
 // Real SAT player vs traffic impacts. The two cars contain actual mass/inertia.
 for(const rel of [8,14,24]){
  const v=new A.Vehicle(d),o={x:0,z:d.L*.5+2.25-.18,h:0,L:4.5,W:1.75,mass:1420,vx:0,vz:6,cool:0,y:0};
  v.reset(0,0,0);v.vz=o.vz+rel;A.resetTrafficDamage44(o);assert(v.bump(o));assert(v.events.length);
  const a=loads(v).flatMap(r=>r.loads);assert(a.some(q=>q[0]===0&&q[1]>.10),[id,rel,a]);npc++;
 }
}
assert(oldZero>100&&oldZero===newVisible);
console.log({realWanganImpulses:cases,previouslyZeroAfterAnyNumberOfHits:oldZero,nowWindowShock:newVisible,harmlessRailScrapes:glances,realTrafficCollisions:npc});
