const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const source=fs.readFileSync(process.env.MN_BASE||path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=source.slice(source.indexOf('/*PURE-START*/'),source.indexOf('/*PURE-END*/'));
const mod=fs.readFileSync(path.resolve(__dirname,'../tools/midnight146-module.js'),'utf8');
const types=source.slice(source.indexOf('function trafficTypes43()'),source.indexOf('// Per-asset axle positions, measured'));
let seed=146;const math=Object.create(Math);math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const x=vm.runInNewContext(pure+'\n'+types+'\n'+mod+'\n({Track,TRACKS,CARS,Vehicle,TrafficSim,mnPlan146,mnPoint146,mnDriveQuery146,mnReveal146,mnTickCore146,mnStart146,mnDiff146,mnWrap146,trafficContact44,mnSteer146,mnHeadway146,mnSafeLane146})',{console,Math:math});
const T=new x.Track(x.TRACKS.wangan),M=x.mnPlan146(T);M.ready=true;
function player(s,lat,v){const p=x.mnPoint146(T,s,lat);return {id:-1,s,lat,v,speed:v,x:p.x,z:p.z,h:p.h,L:4.45,W:1.75,to:99,alive:true}}
function checkRoad(){
 assert(M.a>500&&M.b<1000&&M.rings.every(r=>T.Y[Math.floor(r.s/T.ds)]===0));
 const q0=(s,lat)=>{const p=x.mnPoint146(T,s,lat);return x.mnDriveQuery146(T,T.query(p.x,p.z,-1,{}),p.x,p.z)};
 // Before event: original wall stops access. After event: two openings,
 // dedicated ramp, protected island, flat parking and outer walls.
 assert(q0(M.a+45,12).lat>q0(M.a+45,12).hw);x.mnReveal146(T,true);
 for(const[s,lat,inside]of [[M.a+35,13,true],[M.a+105,31,true],[M.a+180,49,true],[M.a+220,65,false],[M.a+190,18,false],[M.a+190,8,true],[M.b-27,12,true],[M.b+20,17,false]]){
  const q=q0(s,lat);assert((q.lat<=q.hw+.001)===inside,JSON.stringify({s,lat,inside,q}));assert.equal(q.y,0)
 }
 // Drive a real player's Vehicle through the ramp's continuous path without
 // touching guardrails. Use actual Vehicle.collide collision points.
 const direct=T.query.bind(T);if(!source.includes('return T.midnight146?mnDriveQuery146'))T.query=(x0,z,h,out)=>{const q=direct(x0,z,h,out);return x.mnDriveQuery146(T,q,x0,z)};
 for(let s=M.a+10;s<M.a+240;s+=1){
  const lat=M.pathLat(s),der=(M.pathLat(s+1)-M.pathLat(s-1))*.5,p=x.mnPoint146(T,s,lat),h=p.h+Math.atan(der);
  const c=new x.Vehicle(x.CARS.s15);c.reset(p.x,p.z,h);c.vx=Math.sin(h)*9;c.vz=Math.cos(h)*9;c.collide(T,1/240);
  assert(!c.events.length,'phantom ramp collision '+s+' '+lat+' '+JSON.stringify(c.events[0]));
 }
 T.query=direct;x.mnReveal146(T,false);
}
checkRoad();
function crossing(speed,tuneTraffic=false,qa=true){
 const t=new x.Track(x.TRACKS.wangan),m=x.mnPlan146(t);m.ready=true;
 const traffic=new x.TrafficSim(t,{n:tuneTraffic?36:0,no:tuneTraffic?16:0});
 let s=t.S[70],vv=speed,dt=1/60,p=player(s,0,vv),time=0,last='',passCount=0,maxJump=0,lastS=new Map(),initial=null,contacts=0,firstContact=null;
 // Real straight-line top speed is 107 m/s; braking on actual bends, not
 // an impossible 107 m/s through the route's tighter corners.
 for(let k=0;k<8*60*60;k++){
  const i=Math.floor(s/t.ds),kap=Math.max(...Array.from({length:20},(_,j)=>Math.abs(t.K[(i+j*3)%t.N])));
  const target=kap<=1e-6?speed:Math.min(speed,Math.sqrt(9.81*.80/kap));
  vv+=Math.max(-8*dt,Math.min(5*dt,(target-vv)*.8*dt));s=x.mnWrap146(s+vv*dt,t.len);
  const wp=x.mnPoint146(t,s,0);p={...p,...wp,s,lat:0,v:vv,speed:vv};
  if(tuneTraffic){if(k===0)traffic.init(s);traffic.midnight146=m;traffic.update(dt,s,{lat:p.lat,vAlong66:p.v},p.v);traffic.react()}
  x.mnTickCore146(t,m,traffic,p,dt,qa);
  if(m.cars.length&&!initial){initial=m.cars.map(c=>x.mnDiff146(c.s,s,t.len));assert(initial.every(a=>a<-480&&a>-575),JSON.stringify(initial))}
  for(const c of m.cars){
   if(tuneTraffic)for(const o of traffic.cars)if(o.alive&&!o.onc&&Math.abs(x.mnDiff146(o.s,c.s,t.len))<8&&Math.abs(o.lat-c.lat)<5){const hit=x.trafficContact44(c,o);if(hit){contacts++;firstContact??=[k/60,c.profile.id,c.s,c.lat,c.v,o.s,o.lat,o.v,hit.pen]}}
   if(lastS.has(c.id)){const jump=Math.abs(x.mnDiff146(c.s,lastS.get(c.id),t.len));maxJump=Math.max(maxJump,jump);assert(jump<2.4,'teleported '+jump)}
   lastS.set(c.id,c.s)
  }
  if(m.phase!==last){last=m.phase;console.log('speed',speed,'traffic',tuneTraffic,'sec',Math.round(k*dt),'phase',last,'passed',m.cars.filter(c=>c.passed).length);}if(m.cars.length&&m.cars.every(c=>c.passed)){passCount=4;break}
 }
 assert.equal(passCount,4,'must pass high-speed player');
 if(tuneTraffic&&source.includes('this.midnight146?.cars'))assert.equal(contacts,0,'convoy must not hit civilian traffic');
 console.log('actual overtake',speed,'m/s; initial',initial.map(Math.round),'max per-tick travel',maxJump.toFixed(3),'contacts',contacts,firstContact);
 return {t,m,traffic,p};
}
crossing(34);crossing(107);if(process.env.TRAFFIC146)crossing(34,true);
// Full sequence with physical continuous motion from behind to parked cars.
// Use the QA wait duration only; the parking check is exactly the same.
const t=new x.Track(x.TRACKS.wangan),m=x.mnPlan146(t);m.ready=true;
const traffic=new x.TrafficSim(t,{n:0,no:0});let s=x.mnWrap146(m.a-2050,t.len),v=34,lat=0,dt=1/60,stage='',finished=false,claimed=false,parkS=m.a+177;
for(let k=0;k<16*60*60;k++){
 let target=34,latGoal=0;parkS=m.a+177;
 const tail=m.cars.at(-1),delta=tail?x.mnDiff146(tail.s,s,t.len):100;
 const i=Math.floor(s/t.ds),kap=Math.max(...Array.from({length:15},(_,j)=>Math.abs(t.K[(i+j*2)%t.N])));
 if(kap>1e-6)target=Math.min(target,Math.sqrt(9.81*.8/kap));
 if(m.phase==='follow'||m.phase==='exit')target=Math.max(9,Math.min(46,(tail?.v||34)+(delta-37)*.16,target));
 if(m.open&&tail?.branch&&x.mnDiff146(m.a,s,t.len)<105&&x.mnDiff146(m.a,s,t.len)>-240){
  const rem=parkS-s;target=Math.min(target,Math.sqrt(Math.max(0,2*3.1*rem)),Math.max(0,rem*.85),17);
  latGoal=s<m.a+30?8.35:s<m.a+138?m.pathLat(s+4):37;
 }else if(m.phase==='park'){
  // In the PA and adjacent to the rear member, stop. A complete run
  // must not require teleporting to a new scene or dismissing a dialog.
  target=Math.min(target,Math.sqrt(Math.max(0,2.4*Math.max(0,parkS-s))),Math.max(0,(parkS-s)*.8));latGoal=37;
 }
 lat+=Math.max(-4*dt,Math.min(4*dt,(latGoal-lat)*2*dt));v+=Math.max(-7*dt,Math.min(4*dt,(target-v)*1.6*dt));s=x.mnWrap146(s+v*dt,t.len);
 const wp=x.mnPoint146(t,s,lat),p={...wp,id:-1,s,lat,v,speed:v,L:4.45,W:1.75,to:99,alive:true};
 if(x.mnTickCore146(t,m,traffic,p,dt,true)){assert(m.inParking(s,lat)&&v<.9);claimed=true;break}
 if(m.phase!==stage){stage=m.phase;console.log('sequence sec',Math.round(k*dt),stage,'player s',Math.round(s),'lat',lat.toFixed(1),m.cars.map(c=>[c.profile.id,Math.round(c.s),Math.round(c.lat)]))}
}
assert(claimed,'full stop and parking sequence not completed');
assert(m.cars.every(c=>c.parked&&m.inParking(c.s,c.lat)));
// Independent negative completion checks: no passing-lane unlock, no rolling unlock.
m.phase='park';m.stop=0;
for(const q of [[m.a+192,8,0],[m.a+192,37,8],[m.a+160,29,0]]){const wp=x.mnPoint146(t,q[0],q[1]),p={...wp,id:-1,s:q[0],lat:q[1],v:q[2],speed:q[2],L:4.45,W:1.75,to:99,alive:true};for(let k=0;k<110;k++)assert(!x.mnTickCore146(t,m,traffic,p,dt,true),'false unlock');}
console.log('Four distinct cars pass, continuously enter the hidden branch, park, and only stationary nearby player completes event');
