// Real V161 encounter state machine: collision/recovery, offscreen navigation,
// an unpassed trailing member and a missed physical exit.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(process.env.MN_BASE||path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=src.slice(src.indexOf('/*PURE-START*/'),src.indexOf('/*PURE-END*/'));
const mod=fs.readFileSync(path.resolve(__dirname,'../tools/midnight146-module.js'),'utf8');assert(src.includes(mod));
const types=src.slice(src.indexOf('function trafficTypes43()'),src.indexOf('// Per-asset axle positions, measured'));
const math=Object.create(Math);let seed=161;math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const x=vm.runInNewContext(pure+'\n'+types+'\n'+mod+'\nlet traffic,tutorial143=false,QS=new URLSearchParams(""),VK={on:false},save={},audio={whoosh(){}};let unlocked=0;function midnightUnlock146(){unlocked++}({Track,TRACKS,CARS,Vehicle,TrafficSim,MN146_PROFILES,mnPlan146,mnPoint146,mnSelectSite152,mnDriveQuery146,mnReveal146,mnTickCore146,mnTick146,mnAfter146,mnStart146,mnMakeCar146,mnPose146,mnMap152,mnDiff146,mnWrap146,mnReset146,setTraffic:t=>traffic=t,unlocked:()=>unlocked})',{console,Math:math,URLSearchParams});
const dt=1/60,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function make(s=2200,space=32,speed=30){const t=new x.Track(x.TRACKS.wangan),m=x.mnPlan146(t),f=new x.TrafficSim(t,{n:0,no:0});m.ready=true;m.cars=x.MN146_PROFILES.map((profile,i)=>x.mnMakeCar146(t,profile,i,x.mnWrap146(s-i*space,t.len),2,speed));m.cars.forEach(c=>c.passed=true);m.phase='follow';x.setTraffic(f);return[t,m,f]}
function p(t,s,lat,v){s=x.mnWrap146(s,t.len);return {...x.mnPoint146(t,s,lat),id:-1,s,lat,v,speed:v,L:4.45,W:1.75,to:99,alive:true}}
function markers(t,m,player,full=false){const arcs=[],texts=[],ctx=new Proxy({arc:(...a)=>arcs.push(a),fillText:a=>texts.push(String(a))},{get:(o,k)=>k in o?o[k]:(()=>{}),set:(o,k,v)=>(o[k]=v,true)});x.mnMap152(ctx,t,full?.08:2,0,player.x,player.z,full?0:53,full);assert.equal(arcs.length,4,'all four real markers');assert(['1','2','3','4'].every(v=>texts.includes(v)));for(const [a,b] of arcs)assert(a>=-137&&a<=137&&b>=-88&&b<=136,'marker hidden by navigation header or clipping');for(let i=0;i<arcs.length;i++)for(let j=i+1;j<arcs.length;j++)assert(Math.hypot(arcs[i][0]-arcs[j][0],arcs[i][1]-arcs[j][1])>=17,'overlapping crew markers '+JSON.stringify(arcs));return texts}
{
 const [t,m,f]=make();m.follow=54;const ids=m.cars.slice(),before=m.cars.map(c=>[c.x,c.z]);
 x.mnReset146(t,false);assert.equal(m.phase,'follow');assert.equal(m.follow,54);assert(ids.every(c=>m.cars.includes(c)));assert.deepEqual(m.cars.map(c=>[c.x,c.z]),before);
 const far=p(t,m.cars[0].s+1200,0,0);for(let i=0;i<80*60;i++)x.mnTickCore146(t,m,f,far,dt,false);
 assert.equal(m.phase,'follow');assert.equal(m.follow,54);assert(ids.every(c=>m.cars.includes(c)));markers(t,m,far);markers(t,m,far,true);
 const near=p(t,m.cars[0].s-35,0,25);x.mnTickCore146(t,m,f,near,dt,false);assert(m.follow>54,'rejoin resumes same timer');
 console.log('80 seconds away and real partial reset: same four actors, progress preserved, local/full navigation visible');
 m.cars[0].jx=11*m.cars[0].mass;m.cars[0].jz=0;x.mnAfter146(t,{events:[]},dt);assert(!m.bad,'AI-to-crew collision is not player misconduct');
 x.mnAfter146(t,{events:[{kind70:'traffic',vn:-7}]},dt);assert(!m.bad,'moderate scrape not failed');
 x.mnAfter146(t,{events:[{kind70:'traffic',vn:-15}]},dt);assert(m.bad,'severe crash recognized');x.mnTickCore146(t,m,f,near,dt,false);assert(m.follow<.1&&m.phase==='follow'&&ids.every(c=>m.cars.includes(c)));markers(t,m,near);console.log('strong crash resets qualification only; minor and moderate impacts never erase convoy');
 x.mnReset146(t,true);assert.equal(m.phase,'wait');assert.equal(m.cars.length,0);console.log('intentional new race still resets the event');
}
{
 const [t,m,f]=make(500,24,0);m.follow=74.995;m.approach152=true;x.mnSelectSite152(t,m,m.sites[0]);m.exitBase={distance:m.a-m.cars[0].s,last:m.cars[0].s};
 x.mnTickCore146(t,m,f,p(t,m.cars[0].s-35,0,0),dt,false);assert.equal(m.phase,'exit','stopped merge queue must finish qualification');
 console.log('standing in a real near-convoy queue at reserved exit finishes final earned seconds');
}
{
 // A lagging driver cannot hold completed proximity time hostage. Even with
 // one member not yet marked as having overtaken, the group can choose a site.
 const [t,m,f]=make(2200,36,32);m.cars[3].passed=false;m.follow=74.995;const ids=m.cars.slice();
 x.mnTickCore146(t,m,f,p(t,m.cars[0].s-35,0,32),dt,false);
 assert.equal(m.phase,'exit');assert(m.exitBase);assert(m.cars[3].parkSlot161===undefined);assert(ids.every(c=>m.cars.includes(c)));
 console.log('completed proximity with one unpassed driver: exit starts immediately');
 // Real dynamic player drives behind the last member, occasionally loses
 // contact/uses repair. No fixed coordinates of the convoy are modified.
 let s=m.cars.at(-1).s-48,v=30,lat=0,all=-1,park=-1,done=-1,reset=false,earned=m.follow;
 for(let k=0;k<200*60;k++){
  const tail=m.cars.at(-1),delta=x.mnDiff146(tail.s,s,t.len);let target=clamp(tail.v+(delta-52)*.19,7,48),latGoal=0;
  if(m.open&&m.cars.some(c=>c.branch)&&x.mnDiff146(m.a,s,t.len)<105&&x.mnDiff146(m.a,s,t.len)>-240){const rem=m.a+177-s;target=Math.min(target,Math.sqrt(Math.max(0,2.4*rem)),Math.max(0,rem*.85),17);latGoal=s<m.a+30?8.35:s<m.a+138?m.pathLat(s+4):37;}
  if(m.phase==='park'){target=Math.min(target,Math.max(0,(m.a+177-s)*.8));latGoal=37}
  if(!reset&&m.open){const before=m.cars.slice();x.mnReset146(t,false);assert(m.open&&m.cars.every(c=>before.includes(c)));reset=true;}
  const old=m.phase;lat+=clamp((latGoal-lat)*2*dt,-4*dt,4*dt);v+=clamp((target-v)*1.6*dt,-7*dt,4*dt);s=x.mnWrap146(s+v*dt,t.len);
  const player=p(t,s,lat,v);const win=x.mnTickCore146(t,m,f,player,dt,false);
  if(k%300===0)markers(t,m,player,k%600===0);
  assert(m.cars.length===4&&m.follow===earned);
  if(all<0&&m.cars.every(c=>c.branch))all=k*dt;
  if(park<0&&m.phase==='park')park=k*dt;
  if(win){done=k*dt;break;}
 }
 assert(reset&&all>=0&&park>=all&&done>=park,JSON.stringify({all,park,done,phase:m.phase,member:m.cars.map(c=>[c.s,c.branch,c.parked])}));
 assert.equal(new Set(m.cars.map(c=>c.parkSlot161)).size,4);console.log('qualified event, unpassed member, recovery while exit open: all exit',all.toFixed(1),'park',park.toFixed(1),'unlock',done.toFixed(1));
}
{
 // A single missed turn after the others entered recovers to the SAME lot.
 const [t,m,f]=make(2200,32,28);x.mnReveal146(t,false);x.mnSelectSite152(t,m,m.sites[0]);x.mnReveal146(t,true);m.phase='exit';m.follow=75;m.exitBase={distance:0,last:m.a};
 for(let i=0;i<4;i++){const c=m.cars[i];c.parkSlot161=i;if(i<3){c.s=m.a+218-i*12;c.lat=49;c.v=0;c.latV=0;c.branch=c.parked=true;c.parkS=c.s;}else{c.s=m.a+85;c.lat=0;c.lane=c.to=2;c.v=25;}x.mnPose146(t,c)}
 const player=p(t,m.a+177,37,0),site=m.selected152;let entered=-1,won=-1;
 for(let k=0;k<300*60;k++){const win=x.mnTickCore146(t,m,f,player,dt,false);assert(m.cars.length===4&&m.selected152===site&&m.open);if(k%600===0)markers(t,m,player,k%1200===0);if(entered<0&&m.cars[3].branch)entered=k*dt;if(win){won=k*dt;break;}}
 assert(entered>=0&&won>=entered,'missed ramp not recovered '+JSON.stringify({entered,won,phase:m.phase,last:m.cars[3]}));console.log('missed turn after first three parked: same lot, no vanish, late driver enters',entered.toFixed(1),'win',won.toFixed(1));
}
console.log('Mid Night V161 recovery and persistent navigation PASS');
