const assert=require('assert'),fs=require('fs'),vm=require('vm'),T=require('../dist/tires200.js');
const html=fs.readFileSync('dist/index.html','utf8');
const pure=html.slice(html.indexOf('/*PURE-START*/'),html.indexOf('/*PURE-END*/'));
const {Vehicle,CARS}=vm.runInNewContext(pure+'\n;({Vehicle,CARS})',{DKTires200:T,console});
function testWear(life,temp){
 const v=new Vehicle(CARS.s15),set=T.fresh();set.life.fill(life);T.activate(v,set,0,true);v.tireLap200=1380;
 v.ws.forEach(w=>w.temp200=temp);v.vz=23;v.rpm=3500;v.gear=3;
 for(let i=0;i<240*5;i++)v.step(1/240,{steer:.6,throttle:.95,brake:0,hb:i<60?.85:0},{slopeF:0,slopeL:0,soil42:0,loose42:[0,0,0,0]});
 assert(set.life.some(x=>x<life));assert(v.ws.some(w=>w.temp200!==temp));assert(Number.isFinite(v.h)&&Number.isFinite(v.speed));return v
}
const fresh=testWear(1,62),worn=testWear(.09,130);assert(Math.abs(fresh.h-worn.h)>.001);
for(const s of ['tireBind200()','DKTires200.grip(this,j)','DKTires200.tick(this,j','beginTireService200','DKTires200.replace','tirepop200','ignition200','explosion200','fireSound200'])assert(html.includes(s),s)
console.log('Real Vehicle.step responds to temperature/tread and consumes wear; service/fire wiring present.');
