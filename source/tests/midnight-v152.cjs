const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const source=fs.readFileSync(process.env.MN_BASE||path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=source.slice(source.indexOf('/*PURE-START*/'),source.indexOf('/*PURE-END*/'));
const mod=fs.readFileSync(path.resolve(__dirname,'../tools/midnight146-module.js'),'utf8');assert(source.includes(mod));
const types=source.slice(source.indexOf('function trafficTypes43()'),source.indexOf('// Per-asset axle positions, measured'));
const math=Object.create(Math);let seed=146;math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
// Exact runtime core, map and collision functions.
const x=vm.runInNewContext(pure+'\n'+types+'\n'+mod+'\nlet traffic,tutorial143=false,QS=new URLSearchParams(""),VK={on:false},save={},audio={whoosh(){}};let unlocked=0;function midnightUnlock146(){unlocked++}({Track,TRACKS,CARS,Vehicle,TrafficSim,mnPlan146,mnPoint146,mnSelectSite152,mnDriveQuery146,mnReveal146,mnTickCore146,mnTick146,mnAfter146,mnStart146,mnMakeCar146,mnPose146,mnMap152,mnDiff146,mnWrap146,mnOrder152,mnFollowPace152,mnSpacing152,setTraffic:t=>traffic=t,unlocked:()=>unlocked})',{console,Math:math,URLSearchParams});
const make=()=>{const t=new x.Track(x.TRACKS.wangan),m=x.mnPlan146(t);m.ready=true;return[t,m]};
const p=(t,s,lat,v)=>({...x.mnPoint146(t,s,lat),id:-1,s,lat,v,speed:v,L:4.45,W:1.75,to:99,alive:true});
const [T,M]=make();assert(M.sites.length===5);
let probes=0,vehicle=0,maxY=0;
for(const site of M.sites){
 x.mnReveal146(T,false);x.mnSelectSite152(T,M,site);x.mnReveal146(T,true);
 const initialY=x.mnPoint146(T,M.a).y;
 // Real entrance is physical across all sampled curves/elevations.
 for(let s=M.a+12;s<M.a+240;s+=1){
  const lat=M.pathLat(s),der=(M.pathLat(s+1)-M.pathLat(s-1))*.5,fp=x.mnPoint146(T,s,lat),h=fp.h+Math.atan(der);
  const q=x.mnDriveQuery146(T,T.query(fp.x,fp.z,-1,{}),fp.x,fp.z);
  assert(q.mn146&&q.lat<=q.hw+.001,'route discontinuity '+site.a+':'+s+' '+lat+' '+JSON.stringify(q));assert(Math.abs(q.y-initialY)<.025);maxY=Math.max(maxY,q.y);probes++;
  // Collision uses the same noroDriveQuery88 -> actual selected branch union.
  const c=new x.Vehicle(x.CARS.s15);c.reset(fp.x,fp.z,h);c.vx=Math.sin(h)*8;c.vz=Math.cos(h)*8;c.collide(T,1/240);
  assert(!c.events.length,'phantom ramp collision '+site.a+' '+s+' '+lat+' '+JSON.stringify(c.events[0]));vehicle++;
 }
 for(const other of M.sites)if(other!==site){const pt=x.mnPoint146(T,other.a+180,49),q=x.mnDriveQuery146(T,T.query(pt.x,pt.z,-1,{}),pt.x,pt.z);assert(!q.mn146&&q.lat>q.hw,'unselected road should remain gated')}
}
assert(maxY>13.9);console.log('all 5 physical service entrances verified:',probes,'query probes',vehicle,'actual vehicle collision-path probes, raised deck y',maxY);
x.mnReveal146(T,false);
// Exact any-member beacon and clock scaling under 15 FPS. Simulate a driver
// beside each member, far from the other three; hold within 70m for one tick.
M.cars=[0,1,2,3].map(i=>x.mnMakeCar146(T,{id:'s15',accel:8,brake:9,grip:1.1,gap:30,lane:2},i,350+i*160,i%5,25));
for(const c of M.cars)c.passed=true;
M.phase='follow';M.clockScale152=4/3;M.follow=0;M.exitBase=null;
const fleet=new x.TrafficSim(T,{n:0,no:0});
for(let i=0;i<4;i++){const c=M.cars[i],old=M.follow;
 const player=p(T,x.mnWrap146(c.s-59,T.len),c.lat,25);
 x.mnTickCore146(T,M,fleet,player,1/60,false);
 assert(M.near152&&Math.abs(M.follow-old-4/180)<1e-8,'member '+i+' beacon/real clock');
}
const old=M.follow;x.mnTickCore146(T,M,fleet,p(T,2000,0,30),1/60,false);assert(M.follow===old,'beyond radius pauses, no reset');
console.log('all four individual 59m beacons and foreground low-FPS timer PASS');
// All four markers (on/off-screen), and explicit progress text, plus exit diamond.
const calls=[],ctx=new Proxy({arc:(...a)=>calls.push(['arc',...a]),fillText:t=>calls.push(['text',t]),moveTo:(...a)=>calls.push(['move',...a])},{get:(o,k)=>k in o?o[k]:(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
x.mnMap152(ctx,T,2,0,M.cars[0].x,M.cars[0].z,53,false);assert(calls.filter(c=>c[0]==='arc').length===4&&calls.some(c=>c[1].includes?.('MID NIGHT')));
M.phase='exit';x.mnReveal146(T,true);x.mnMap152(ctx,T,2,0,M.cars[0].x,M.cars[0].z,53,false);assert(calls.some(c=>c[0]==='move')&&calls.some(c=>c[1]==='MID NIGHT · СЪЕЗД'));
console.log('4 numbered minimap markers, timer, offscreen and exit marker PASS');
// Normal-length proximity-to-exit at three different points around the REAL lap,
// with player riding beside leader, middle or tail. No shortcut flag.
for(const [start,member] of [[290,0],[2210,1],[4380,2],[5350,3]]){
 const [t,m]=make(),fleet=new x.TrafficSim(t,{n:0,no:0});
 m.cars=[0,1,2,3].map(i=>x.mnMakeCar146(t,{id:'s15',accel:8,brake:9,grip:1.13,gap:40,lane:2},i,x.mnWrap146(start-i*34,t.len),2,30));
 for(const c of m.cars)c.passed=true;
 m.phase='follow';m.follow=0;
 const tracked=m.cars[member].id;
 let s=x.mnWrap146(m.cars[member].s-35,t.len),v=30,lat=0,dt=1/60,first=-1,all=-1,earned=-1,span=0,followTime=0;
 for(let k=0;k<200*60;k++){
  const car=m.cars.find(c=>c.id===tracked),tail=m.cars.at(-1),ref=m.phase==='exit'?(tail||car):car;
  let target=clamp((ref?.v||30)+(x.mnDiff146(ref.s,s,t.len)-35)*.19,7,44),latGoal=0;
  if(m.cars.some(c=>c.branch)&&m.phase!=='follow'){
   const d=x.mnDiff146(m.a,s,t.len);
   if(d<100&&d> -240){const rem=m.a+177-s;target=Math.min(target,Math.sqrt(Math.max(0,2.4*rem)),Math.max(0,rem*.85),17);latGoal=s<m.a+30?8.35:s<m.a+138?m.pathLat(s+4):37}
  }
  lat+=clamp((latGoal-lat)*2*dt,-4*dt,4*dt);v+=clamp((target-v)*1.6*dt,-7*dt,4*dt);s=x.mnWrap146(s+v*dt,t.len);
  x.mnTickCore146(t,m,fleet,p(t,s,lat,v),dt,false);
  if(m.phase==='follow'){followTime+=dt;span=Math.max(span,Math.abs(x.mnDiff146(m.cars[0].s,m.cars.at(-1).s,t.len)))}
  if(earned<0&&m.phase==='exit')earned=k*dt;
  if(first<0&&m.cars.some(c=>c.branch))first=k*dt;
  if(m.cars.every(c=>c.branch)){all=k*dt;break}
 }
 console.log('normal route',start,'member',member,'earned',earned.toFixed(1),'first exit',first.toFixed(1),'all exit',all.toFixed(1),'max span',span.toFixed(1));
 assert(earned>=74.9&&earned<100,'genuine proximity timer did not qualify on schedule');
 assert(first>=earned&&first-earned<30,'first convoy car did not take prompt real exit');
 assert(all>=first&&all-earned<42,'whole convoy did not take prompt real exit');
 assert(span<190,'group dispersed under unobstructed following');
}
function clamp(v,a,b){return Math.max(a,Math.min(v,b))}
// One half-frame pose interpolates two committed simulation snapshots,
// including the heading's ±pi seam, not a velocity extrapolation.
const visual={root:{position:{set(x,y,z){this.xyz=[x,y,z]}},rotation:{set(...a){this.xyz=a}}},bodyG:{rotation:{}},wheels:[{spin:{rotation:{}},R:.3,front:true,pivot:{rotation:{}}}]};
const actor={id:1000,alive:true,x:12,y:14,z:20,h:-Math.PI+.04,roadPitch:.04,pitch:.10,roll44:.03,wheel69:9,latA:1,v:30,
 prev152:{x:10,y:12,z:18,h:Math.PI-.04,roadPitch:0,pitch:.04,roll:0,wheel:6,steer:0}};
const optics=mod.slice(mod.indexOf('function mnSetOptics171('),mod.indexOf('async function mnLoad153('));
visual.mnLights171={head:{value:0},signal:{value:0}};
vm.runInNewContext(optics+mod.slice(mod.indexOf('function mnLod163('),mod.indexOf('// Per-pass whole-group cull'))+mod.slice(mod.indexOf('function mnRender146('))+'\nmnRender146(T,1/60,-1/120)',{clamp,T:{midnight146:{visuals:[visual],cars:[actor]}},veh:{x:0,z:0}});
assert.equal(visual.mnLights171.head.value,1);
assert.deepEqual(visual.root.position.xyz,[11,13.015,19]);assert(Math.abs(visual.root.rotation.xyz[1]-Math.PI)<1e-8);assert(Math.abs(visual.wheels[0].spin.rotation.x-25)<1e-8);
console.log('Mid Night half-frame committed pose and ±pi wrap interpolation PASS');
