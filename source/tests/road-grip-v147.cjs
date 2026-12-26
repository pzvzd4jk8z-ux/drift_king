const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const file=process.env.SOURCE||path.resolve(__dirname,'../dist/index.html');
function extract(file){
 const s=fs.readFileSync(file,'utf8'),chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
 return vm.runInNewContext(chunk('/*PURE-START*/','/*PURE-END*/')+chunk("let state='menu',veh=null,car=null,cust=",'let selCar=')+chunk('const TUNE=','// ---------- тюнинг двигателя')+chunk('const ENG={','const REBUILD=')+chunk('function applyGrip(){','function groundUpdate(){')+`
 let selCar='s15',PV=null;
 ({Vehicle,CARS,Track,TRACKS,preset(id,stage,tires){
 selCar=id;cust=JSON.parse(JSON.stringify(DEFAULT_CUST86));cust.tune={...cust.tune,...stageSet86(id,{...stockEngine86(),eng:'stock'},stage),tires};
 veh=new Vehicle(CARS[id]);applyGrip();return veh;
 }})
 `,{console,updateInfo:()=>{}});
}
const a=extract(file),old=process.env.BASELINE?extract(process.env.BASELINE):null;
const DT=1/240,ENV={slopeF:0,slopeL:0,soil42:0,loose42:[0,0,0,0]},rad=180/Math.PI;
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x)),clamp=(x,l,h)=>Math.max(l,Math.min(x,h));
const beta=v=>Math.abs(Math.atan2(v.vl,Math.max(v.vf,1.5)))*rad;
function prime(v,kph){v.vx=Math.sin(v.h)*kph/3.6;v.vz=Math.cos(v.h)*kph/3.6;
 const d=v.d,ratio=d.redline*.64/9.5493*d.R/(kph/3.6)/d.fd;
 v.gear=d.gears.reduce((i,x,j)=>Math.abs(x-ratio)<Math.abs(d.gears[i]-ratio)?j:i,0)+1;
 v.rpm=kph/3.6/d.R*d.gears[v.gear-1]*d.fd*9.5493;
}
function steady(lib,id,kph,{stage=0,tires=1,steer=1,gas=1,hb=0,hold=4,release=2}={}){
 const v=lib.preset(id,stage,tires);prime(v,kph);let peak=0,yaw=0,lat=0,spin=0;
 for(let i=0;i<240*(hold+release);i++){
  const t=i*DT;v.step(DT,{steer:t<hold?steer:0,throttle:t<hold?gas:.1,hb:t<.3?hb:0,brake:0},ENV);
  peak=Math.max(peak,beta(v));yaw=Math.max(yaw,Math.abs(v.w)*rad);lat=Math.max(lat,Math.abs(v.ayF));spin=Math.max(spin,v.spin);
  assert(Number.isFinite(v.h)&&Number.isFinite(v.x)&&Number.isFinite(v.z)&&Number.isFinite(v.delta));
 }
 return {peak,yaw,lat,spin,recovered:beta(v),heading:Math.abs(v.h)*rad};
}
// Drive the actual Wangan map. Start at a sampled 400-500m radius arc,
// hold only binary touch steer, adjusting with an ordinary digital pulse cadence.
// The route follower merely presses buttons; actual Vehicle.step updates pose.
function bend(lib,id,kph,stage=0,tires=1){
 const T=new lib.Track(lib.TRACKS.wangan);
 const N=T.N;let i=-1;
 for(let n=100;n<N-100;n++){
  let ok=true;for(let j=0;j<90;j++){const k=Math.abs(T.K[n+j]);if(k<.0017||k>.0030){ok=false;break}}
  if(ok){i=n;break}
 }
 if(i<0){let best=0;for(let n=1;n<N-80;n++){let sum=0;for(let j=0;j<80;j++)if(Math.abs(T.K[n+j])>.0015&&Math.abs(T.K[n+j])<.0035)sum++;if(sum>best){i=n;best=sum}}}
 assert(i>=0,'real gentle Wangan arc');
 const v=lib.preset(id,stage,tires);v.reset(T.X[i],T.Z[i],Math.atan2(T.TX[i],T.TZ[i]));prime(v,kph);
 let q={},hint=i,peak=0,maxDev=0,pulses=0,steadySpeed=kph/3.6,gas=0,brake=0,steer=0,prevSteer=0;
 for(let n=0;n<Math.round(240*5);n++){
   if(n%4===0){
    T.query(v.x,v.z,hint,q);hint=q.idx;maxDev=Math.max(maxDev,Math.abs(q.lat));
    const look=Math.round(clamp(steadySpeed*.55,12,35)/T.ds),j=(q.idx+look)%N;
    const target=Math.atan2(T.X[j]-v.x,T.Z[j]-v.z),err=wrap(target-Math.atan2(v.vx,v.vz));
    const cmd=clamp(-err*4.8, -1, 1);const phase=(n/4%12)/12;
    steer=Math.abs(cmd)>phase?Math.sign(cmd):0;if(steer!==prevSteer){pulses++;prevSteer=steer}
    const e=steadySpeed-v.speed;gas=clamp(.17+e*.19,0,1);brake=clamp(-e*.17-.08,0,1);
   }
   v.step(DT,{steer,throttle:gas,brake,hb:0},ENV);
   peak=Math.max(peak,beta(v));
  }
  return {peak,maxDev,pulses,index:i,speed:v.speed*3.6};
}
let comparisons=[],max=0,failures=[];
for(const id of Object.keys(a.CARS)){
 for(const speed of [100,150,200]){
  const n=steady(a,id,speed),prior=old?steady(old,id,speed):null;
  comparisons.push([prior?.peak,n.peak]);max=Math.max(max,n.peak);
  if(n.peak>4||n.recovered>1||n.heading<10||n.lat<2)failures.push([id,speed,n]);
 }
 for(const speed of [130,180]){
  const n=steady(a,id,speed,{stage:5,tires:4}),prior=old?steady(old,id,speed,{stage:5,tires:4}):null;
  console.log(id,'Stage 3 drift tyres, binary full steering',speed,prior?.peak.toFixed(1),'->',n.peak.toFixed(1));
  if(n.peak>7||n.recovered>2)failures.push(['tuned',id,speed,n]);
 }
 for(const speed of [120,150,180]){
  const road=bend(a,id,speed),prior=old?bend(old,id,speed):null;
  console.log(id,'Wangan real arc at '+speed+' km/h, digital pulse',prior||'',road);
  if(road.peak>4||road.maxDev>8.5||road.pulses<4)failures.push(['bend',id,speed,road]);
 }
 const power=steady(a,id,54,{stage:5,tires:4,hold:1.6});
 console.log(id,'low-speed deliberately sustained boosted throttle',power.peak.toFixed(1),power.spin.toFixed(1));
 if(power.peak<13||power.spin<1)failures.push(['power drift',id,power]);
 const hb=steady(a,id,65,{hb:1,gas:.7,hold:.8});
 if(hb.peak<13||hb.peak>60)failures.push(['handbrake',id,hb]);
}
console.log('Maximum ordinary full-turn slip',max,'vs prior maximum',old?Math.max(...comparisons.map(x=>x[0])):'not requested','failure cases',failures);
assert(!failures.length,JSON.stringify(failures,null,2))
