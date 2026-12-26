const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const a=vm.runInContext(pure+s.slice(s.indexOf('function fireCandidate110('),s.indexOf('function stressFire110('))+'\n({Vehicle,CARS,resetTrafficDamage44,fireCandidate110,advanceFire112,sstep})',vm.createContext({console}));
const road={N:1,query(x,z,i,q){return Object.assign(q,{idx:0,hw:6,lat:x,lx:1,lz:0,tx:0,tz:1,y:0,cx:0,cz:z})}};
function field(v,e){const sh=Math.sin(v.h),ch=Math.cos(v.h),dx=e.nx*ch-e.nz*sh,dz=e.nx*sh+e.nz*ch;return {x:e.ll,z:e.lx,w:v.d.W*.5,l:v.d.L*.5,dx,dz,energy:Math.min(36,-e.vn*(1+.14*a.sstep(5,26,e.vts)))}}
function front(d,speed,angle=.24){const v=new a.Vehicle(d),h=Math.PI/2-angle,extent=Math.sin(h)*d.L/2+Math.abs(Math.cos(h))*d.W/2;v.reset(6-extent+.02,0,h);v.vx=speed*Math.sin(h);v.vz=speed*Math.cos(h);v.collide(road,1/240);return field(v,v.events[0])}
function side(d,speed){const v=new a.Vehicle(d),o={x:d.W/2+1.75/2-.17,z:-d.L*.37,h:0,L:4.4,W:1.75,H:1.42,mass:1400,kind95:'car',vx:0,vz:0,cool:0,y:0};v.reset(0,0,0);v.vx=speed;a.resetTrafficDamage44(o);assert(v.bump(o));return field(v,v.events[0])}
for(const [id,d] of Object.entries(a.CARS)){
 assert(!a.fireCandidate110(front(d,5))&&!a.fireCandidate110(front(d,14))&&!a.fireCandidate110(side(d,12)),id+' ordinary contact excluded');
 const ff=a.fireCandidate110(front(d,39)),sf=a.fireCandidate110(side(d,66));
 assert(ff?.zone==='front'&&sf?.zone==='rearSide',id+' actual game collision candidates');console.log(id,ff.zone,sf.zone)
}

// Sanity-check the actual gameplay collision score for every car, at the
// highest possible saved random threshold (test only). No lucky roll needed.
for(const [id,d] of Object.entries(a.CARS)){
 for(const field of [front(d,20),side(d,40)]){
  const candidate=a.fireCandidate110(field);assert(candidate,id+' major collision');
  let q={},count=0,active=false;
  while(!active&&count<5){active=a.advanceFire112(q,candidate.severity,()=>.999);q=JSON.parse(JSON.stringify(q));count++}
  assert(active&&count<=4,id+' reliable finite accumulation');
  console.log(id,candidate.zone,'bounded attempts',count);
 }
}
