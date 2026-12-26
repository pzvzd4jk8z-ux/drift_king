/* Actual production Vehicle.step at the game's fixed 240 Hz tick. */
const assert=require('assert'),fs=require('fs'),vm=require('vm'),path=require('path');
const index=path.resolve(__dirname,'../dist/index.html');
function extract(file){const s=fs.readFileSync(file,'utf8');return vm.runInContext(s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'))+'\n({CARS,Vehicle})',vm.createContext({console}))}
const a=extract(index),old=process.env.BASELINE?extract(process.env.BASELINE):null;
function drive(lib,id,speed,steer,gas,hb,t=.6,hold=1.2,boost=1,brk=0){
 const car=new lib.Vehicle(lib.CARS[id]);car.camF=1.0176;car.camR=.988;car.d.Tmax*=boost;car.vz=speed/3.6;
 const ratio=car.d.redline*.64/9.5493*car.d.R/car.vz/car.d.fd;
 car.gear=car.d.gears.reduce((i,x,j)=>Math.abs(x-ratio)<Math.abs(car.d.gears[i]-ratio)?j:i,0)+1;
 car.rpm=car.vz/car.d.R*car.d.gears[car.gear-1]*car.d.fd*9.5493;
 const dt=1/240,env={slopeF:0,slopeL:0};let peak=0,heading=0,spin=0,latG=0;
 for(let i=0;i<Math.round((t+hold)*240);i++){
  const time=i*dt;car.step(dt,{steer:time<t?steer:0,throttle:time<t?gas:.1,hb:time<Math.min(.3,t)?hb:0,brake:time<t?brk:0},env);
  const beta=Math.abs(Math.atan2(car.vl,Math.max(1.5,car.vf)))*180/Math.PI;
  peak=Math.max(peak,beta);heading=Math.max(heading,Math.abs(car.h)*180/Math.PI);spin=Math.max(spin,car.spin);latG=Math.max(latG,Math.abs(car.ayF)/9.81);
  assert(Number.isFinite(car.speed)&&Number.isFinite(car.h)&&car.ws.every(w=>Number.isFinite(w.lat)&&Number.isFinite(w.spin)));
 }
 return {peak,heading,spin,final:Math.abs(Math.atan2(car.vl,Math.max(1.5,car.vf)))*180/Math.PI,latG,speed:car.speed*3.6};
}
let oldSum=0,newSum=0,count=0,powerSum=0,hbSum=0;
for(const id of Object.keys(a.CARS)){
 const moderate=drive(a,id,70,.45,.6,0),full=drive(a,id,70,1,1,0),fast=drive(a,id,110,1,1,0),lane=drive(a,id,142,1,.6,0,.24),tight=drive(a,id,40,1,.4,0),hb=drive(a,id,70,1,.7,1),long=drive(a,id,70,1,1,0,1.4),tuned=drive(a,id,60,1,1,0,1.1,1.2,1.8);
 assert(moderate.peak<5,id+' normal steering');assert(full.peak<14&&full.final<2,id+' gas plus ordinary turn');assert(fast.peak<13&&fast.final<2,id+' high speed short turn');
 assert(lane.peak<5.5&&lane.final<1.6,id+' highway lane adjustment');assert(tight.heading>15,id+' retains low speed steering');
 assert(hb.peak>13&&hb.peak>full.peak+5,id+' handbrake initiates distinct drift');// V147 explicitly supersedes V79's automatic sustained stock-power oversteer. Handbrake and genuine high-power low-speed slides remain.
 assert(long.peak<14,id+' sustained stock steering stays planted');if(id!=='p930')assert(tuned.peak>25,id+' boosted car can break traction');
 if(old){for(const [v,u,g,h,t] of [[70,.45,.6,0,.6],[70,1,1,0,.6],[110,1,1,0,.6],[142,1,.6,0,.24]]){oldSum+=drive(old,id,v,u,g,h,t).peak;newSum+=drive(a,id,v,u,g,h,t).peak;count++}}
 powerSum+=full.peak;hbSum+=hb.peak;
 console.log(id,'normal',moderate.peak.toFixed(1),'full gas',full.peak.toFixed(1),'fast',fast.peak.toFixed(1),'lane',lane.peak.toFixed(1),'handbrake',hb.peak.toFixed(1),'sustained gas',long.peak.toFixed(1),'tuned',tuned.peak.toFixed(1));
}
if(old){assert(newSum<oldSum*.5,'normal manoeuvres should be less drift-prone');console.log('mean peak body slip degrees over',count,'maneuvers:',(oldSum/count).toFixed(2),'->',(newSum/count).toFixed(2))}
const n=Object.keys(a.CARS).length;console.log('All '+n+' cars: ordinary full throttle/steering mean peak', (powerSum/n).toFixed(1),'deg, handbrake mean',(hbSum/n).toFixed(1),'deg');
