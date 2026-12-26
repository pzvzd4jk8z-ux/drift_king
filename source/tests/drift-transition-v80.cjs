const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
function lib(file){const s=fs.readFileSync(file,'utf8');return vm.runInContext(s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'))+'\n({Vehicle,CARS})',vm.createContext({console}))}
const a=lib(path.join(__dirname,'../dist/index.html')),old=process.env.BASELINE?lib(process.env.BASELINE):null;
function scenario(lib,id,sign=1,newest=true){
 const car=new lib.Vehicle(lib.CARS[id]);car.camF=1.0176;car.camR=.988;car.vz=65/3.6;car.gear=2;car.rpm=car.vz/car.d.R*car.d.gears[1]*car.d.fd*9.5493;
 const dt=1/240,e={slopeF:0,slopeL:0};let alpha=0,peak=0,previous=0,steerRate=0,lastay=0,jerk=0,lockPrev=0,lockRate=0,maxDelta=0,maxW=0,earlyRack=0,returned=0,peakRack=0;
 for(let n=0;n<960;n++){
  let t=n*dt,steer=sign*(t<.8?1:t<1.45?-.7:0),gas=t<.85?.8:t<1.45?.25:0;
  car.step(dt,{steer,throttle:gas,hb:t<.3?1:0,brake:0},e);
  alpha=Math.atan2(car.vl,Math.max(1.5,car.vf))*180/Math.PI;
  peak=Math.max(peak,Math.abs(alpha));steerRate=Math.max(steerRate,Math.abs(car.delta-previous)/dt);jerk=Math.max(jerk,Math.abs(car.ayF-lastay)/dt);lockRate=Math.max(lockRate,Math.abs(car.hbRel-lockPrev)/dt);maxDelta=Math.max(maxDelta,Math.abs(car.delta));maxW=Math.max(maxW,Math.abs(car.w));previous=car.delta;lastay=car.ayF;lockPrev=car.hbRel;
  if(n<192)earlyRack=Math.max(earlyRack,car.rack80||0);peakRack=Math.max(peakRack,car.rack80||0);if(n===575)returned=Math.abs(alpha);
  if(newest){assert(Number.isFinite(car.delta)&&Number.isFinite(car.h)&&car.ws.every(w=>Number.isFinite(w.lat)&&Number.isFinite(w.spin)));assert(Math.abs(car.delta)<=car.d.steer+1e-8);}
 }
 return {peak,steerRate:steerRate*180/Math.PI,jerk,lockRate,maxDelta,maxW,earlyRack,peakRack,recovered:Math.abs(alpha),returned};
}
let rateSum=0,oldSum=0,oldJerk=0,newJerk=0,lock=0;
for(const id of Object.keys(a.CARS)){
 const left=scenario(a,id,1),right=scenario(a,id,-1);
 assert(Math.abs(left.peak-right.peak)<1e-8,id+' symmetric left and right');
 assert(left.peak>24&&left.peak<56,id+' intentional slide but no spin');
 assert(left.steerRate<320,id+' smooth rack speed');
 assert(left.earlyRack<.27,id+' same-direction steering authority does not unlock with yaw');
 assert(left.peakRack>left.earlyRack,id+' driver countersteer gets adequate authority');
 assert(left.lockRate<12.1,id+' lock memory grows/recedes continuously');
 assert(left.recovered<1&&left.returned<10,id+' controlled return to grip');
 rateSum+=left.steerRate;newJerk+=left.jerk;lock+=left.lockRate;
 if(old){const before=scenario(old,id,1,false);oldSum+=before.steerRate;oldJerk+=before.jerk}
 console.log(id,'intentional slip',left.peak.toFixed(1),'deg, steering peak deg/s',left.steerRate.toFixed(0),'lateral jerk',left.jerk.toFixed(1),'after countersteer',left.returned.toFixed(1),'recovered',left.recovered.toFixed(2));
}
if(old){assert(rateSum<oldSum*.60);console.log('Mean steering peak:',(oldSum/8).toFixed(0),'->',(rateSum/8).toFixed(0),'deg/s. Mean lateral jerk:',(oldJerk/8).toFixed(1),'->',(newJerk/8).toFixed(1),'m/s^3')}
console.log('16 real mirrored manoeuvres at 240 Hz; gradual handbrake, real rack limit, controlled countersteer and regrip.');
