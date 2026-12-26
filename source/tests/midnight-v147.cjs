const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const source=fs.readFileSync(process.env.MN_BASE||path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=source.slice(source.indexOf('/*PURE-START*/'),source.indexOf('/*PURE-END*/'));
const mod=fs.readFileSync(path.resolve(__dirname,'../tools/midnight146-module.js'),'utf8');
assert(source.includes(mod),"inlined Mid Night runtime must match tested module");
const types=source.slice(source.indexOf('function trafficTypes43()'),source.indexOf('// Per-asset axle positions, measured'));
const stress=process.env.MN_STRESS==='1';let seed=Number(process.env.MN_SEED||146);const math=Object.create(Math);math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const x=vm.runInNewContext(pure+'\n'+types+'\n'+mod+'\nlet traffic,tutorial143=false,QS=new URLSearchParams("midnight=test"),VK={on:false},save={},audio={whoosh(){}},unlocks=0;function midnightUnlock146(){unlocks++}\n({Track,TRACKS,CARS,Vehicle,TrafficSim,mnPlan146,mnPoint146,mnDriveQuery146,mnReveal146,mnTickCore146,mnStart146,mnDiff146,mnWrap146,trafficContact44,mnSteer146,mnHeadway146,mnSafeLane146,mnTick146,mnAfter146,mnPlayer146,resetTrafficDamage44,setTraffic:t=>traffic=t,setQA:t=>QS=new URLSearchParams(t?"midnight=test":""),unlocks:()=>unlocks})',{console,Math:math,URLSearchParams});
const t=new x.Track(x.TRACKS.wangan),m=x.mnPlan146(t);m.ready=true;
const fleet=new x.TrafficSim(t,{n:36,no:16});x.setTraffic(fleet);x.setQA(false);
const dt=1/60;let s=x.mnWrap146(m.a-Number(process.env.MN_OFFSET||2050),t.len),v=34,lat=0,stage='',finished=false,claimed=false,parkS=m.a+177,contact=false,farthest=0,followNear=0,minGap=Infinity,maxGap=0,resetCount=0;
fleet.init(s);let earned152=-1,first152=-1,all152=-1;
for(let k=0;k<30*60*60;k++){
 let target=34,latGoal=0;parkS=m.a+177;
 const tail=m.cars.at(-1),delta=tail?x.mnDiff146(tail.s,s,t.len):100;
 const i=Math.floor(s/t.ds),kap=Math.max(...Array.from({length:15},(_,j)=>Math.abs(t.K[(i+j*2)%t.N])));
 if(kap>1e-6)target=Math.min(target,Math.sqrt(9.81*.8/kap));
 if(m.phase==='follow'||m.phase==='exit'){
   // Player varies pace and stays ~60m behind the tail, not 10m.
   const wanted=60+4*Math.sin(k*dt*.36);
   target=Math.max(9,Math.min(46,(tail?.v||34)+(delta-wanted)*.19,target));
 }
 if(m.open&&m.cars.at(-1)?.branch&&x.mnDiff146(m.a,s,t.len)<105&&x.mnDiff146(m.a,s,t.len)>-240){
  const rem=parkS-s;target=Math.min(target,Math.sqrt(Math.max(0,2*3.1*rem)),Math.max(0,rem*.85),17);
  latGoal=s<m.a+30?8.35:s<m.a+138?m.pathLat(s+4):37;
 }else if(m.phase==='park'){
  target=Math.min(target,Math.sqrt(Math.max(0,2.4*Math.max(0,parkS-s))),Math.max(0,(parkS-s)*.8));latGoal=37;
 }
 lat+=Math.max(-4*dt,Math.min(4*dt,(latGoal-lat)*2*dt));v+=Math.max(-7*dt,Math.min(4*dt,(target-v)*1.6*dt));s=x.mnWrap146(s+v*dt,t.len);
 const wp=x.mnPoint146(t,s,lat),p={...wp,id:-1,s,lat,v,speed:v,L:4.45,W:1.75,to:99,alive:true};
 // actual runtime adapters, including projected raw lane and speed
 const car={x:wp.x,z:wp.z,h:wp.h,vx:wp.tx*v,vz:wp.tz*v,speed:v,d:x.CARS.s15,events:[]};
 fleet.midnight146=m;const q=t.query(wp.x,wp.z,-1,{});fleet.update(dt,q.s,{lat:q.lat,vAlong66:v},v);x.mnTick146(t,car,q,dt);
 if(m.phase==='follow'&&m.follow>5&&!contact){
  // Real Vehicle contact solver, ordinary civilian moving alongside.
  const a=new x.Vehicle(x.CARS.s15);a.reset(0,0,0);a.vx=2.5;a.vz=25;
  const civilian={id:44,x:1.55,z:0,h:0,vx:0,vz:25,L:4.5,W:1.8,mass:1450,alive:true,jx:0,jz:0,jw44:0,dmg44:[0,0,0,0],scratch44:[0,0,0,0],lamp44:[0,0,0,0],scrape44:0};
  x.resetTrafficDamage44(civilian);a.bump(civilian);assert(a.events.length>0&&a.events[0].kind70==='traffic'&&Math.abs(a.events[0].vn)<5.5,JSON.stringify(a.events));
  car.events=a.events;const old=m.follow;x.mnAfter146(t,car,dt);assert(!m.bad&&m.follow===old,'minor traffic contact marked as failure');contact=true;console.log('real civilian scrape',a.events[0].vn.toFixed(2),'progress',old.toFixed(2));
 }else x.mnAfter146(t,car,dt);
 fleet.react();
 if(earned152<0&&m.phase==='exit')earned152=k*dt;if(first152<0&&m.cars.some(c=>c.branch))first152=k*dt;if(all152<0&&m.cars.length===4&&m.cars.every(c=>c.branch))all152=k*dt;
 if(m.phase==='follow'&&m.cars.length){
  const near=Math.min(...m.cars.map(c=>Math.hypot(c.x-wp.x,c.z-wp.z)));
  if(near>=50&&near<=70)followNear+=dt;
  minGap=Math.min(minGap,near);maxGap=Math.max(maxGap,near)
 }
 if(m.phase!==stage){stage=m.phase;console.log('normal sequence',Math.round(k*dt),stage,'player s',Math.round(s),'lat',lat.toFixed(1),'follow',m.follow.toFixed(1),'retries',m.retries,m.cars.map(c=>[c.profile.id,Math.round(c.s),Math.round(c.lat)]))}
 if(x.unlocks()){claimed=true;break}
 if(k%3600===0)console.log('status',Math.round(k*dt),m.phase,'follow',m.follow.toFixed(2),'s',Math.round(s),'nearest',Math.round(Math.min(...m.cars.map(c=>Math.hypot(c.x-wp.x,c.z-wp.z)))),'base',m.exitBase?.distance?.toFixed(1),'branch',m.cars.map(c=>c.branch))
}
assert(contact,'minor contact scenario exercised');
assert(followNear>(stress?0:20),'must accept extended 50–70m following');
assert(claimed,'normal event with ordinary traffic did not unlock');
assert(earned152>=0&&first152>=earned152&&all152>=first152&&first152-earned152<(stress?95:30)&&all152-earned152<(stress?95:42));console.log('normal traffic: from 75s earned to first/all exit', (first152-earned152).toFixed(2),(all152-earned152).toFixed(2),'seconds');
assert(m.cars.every(c=>c.parked&&m.inParking(c.s,c.lat)));
console.log('normal full entry complete, good 50–70m seconds',followNear.toFixed(1),'near range',minGap,maxGap,'retries',m.retries);
// Actual renderer must preserve car identities when the lineup sorts by road position.
const sorted=[3,0,2,1].map(n=>({id:1000+n,alive:true,x:n*5,y:0,z:0,vx:0,vz:0,h:0,v:0,latA:0}));
const visuals=Array.from({length:4},()=>({root:{position:{set(x,y,z){this.x=x}},rotation:{set(){}}},wheels:[]}));
vm.runInNewContext(mod.slice(mod.indexOf('function mnLod163('),mod.indexOf('// Per-pass whole-group cull'))+mod.slice(mod.indexOf('function mnRender146('))+'\nmnRender146(T,1/60)',{clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),T:{midnight146:{visuals,cars:sorted}},veh:{x:0,z:0}});
assert.deepEqual(visuals.map(v=>v.root.position.x),[0,5,10,15],'sorted convoy must never swap car models');
console.log('Stable rendered identity across convoy formation reordering: PASS');
