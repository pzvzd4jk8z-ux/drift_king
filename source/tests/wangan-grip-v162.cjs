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
function bend(lib,id,kph,stage=0,tires=1,selected){
 const T=new lib.Track(lib.TRACKS.wangan);
 const N=T.N;let i=-1;
 for(let n=100;n<N-100;n++){
  let ok=true;for(let j=0;j<90;j++){const k=Math.abs(T.K[n+j]);if(k<.0017||k>.0030){ok=false;break}}
  if(ok){i=n;break}
 }
 if(i<0){let best=0;for(let n=1;n<N-80;n++){let sum=0;for(let j=0;j<80;j++)if(Math.abs(T.K[n+j])>.0015&&Math.abs(T.K[n+j])<.0035)sum++;if(sum>best){i=n;best=sum}}}
 if(selected!==undefined)i=selected;assert(i>=0,'real Wangan arc');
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

const t=new a.Track(a.TRACKS.wangan),arcs=[];
for(let i=0;i<t.N-105;i+=20){
 const kk=Array.from({length:105},(_,j)=>Math.abs(t.K[i+j]));
 const avg=kk.reduce((x,y)=>x+y,0)/kk.length,peak=Math.max(...kk);
 if(avg>.0016&&peak<.006&&arcs.every(x=>Math.abs(x.i-i)>180))arcs.push({i,avg,peak});
}
let oldDev=0,newDev=0,count=0,maxSlip=0,fail=[];
for(const arc of arcs)for(const id of Object.keys(a.CARS))for(const speed of [110,150,180]){
 // Keep a physically feasible grip envelope, no requirement to corner at >1g.
 if(arc.peak*(speed/3.6)**2>9.81*.80)continue;
 const r=bend(a,id,speed,0,1,arc.i),p=old?bend(old,id,speed,0,1,arc.i):null;
 if(p)oldDev+=p.maxDev;newDev+=r.maxDev;count++;maxSlip=Math.max(maxSlip,r.peak);
 if(r.peak>5.0||r.maxDev>8.5)fail.push({id,speed,arc,r});
}
console.log('Real Wangan segments:',arcs,'scenarios',count,'mean deviation',oldDev/count,'->',newDev/count,'max slip',maxSlip,'failures',fail);
assert(count>=30&&fail.length===0);if(old)assert(newDev<oldDev*.86);
