const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),{Vehicle,CARS}=vm.runInContext(s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'))+'\n({Vehicle,CARS})',vm.createContext({console}));
const dt=1/240,e={slopeF:0,slopeL:0},inp={steer:0,throttle:1,hb:0,brake:0};
for(const [id,d] of Object.entries(CARS)){
 const v=new Vehicle(d),dead=new Vehicle(d);
 dead.engineSeized107=true;dead.coolantPower106=0;dead.reset(0,0,0);
 for(let i=0;i<720;i++){v.step(dt,inp,e);dead.step(dt,inp,e)}
 assert(v.speed>5,id+' normal acceleration');
 assert(dead.speed<.05&&dead.rpm<2,id+' seized engine must not propel vehicle');
 dead.vz=20;dead.speed=20;for(let i=0;i<720;i++)dead.step(dt,inp,e);
 assert(dead.speed<20&&dead.speed>3,id+' seized engine permits safe coast without synthetic braking');
 dead.engineSeized107=false;dead.coolantPower106=1;dead.reset(0,0,0);
 for(let i=0;i<720;i++)dead.step(dt,inp,e);
 assert(dead.speed>5,id+' engine repair restores drive');
 console.log(id,'normal',v.speed.toFixed(2),'restored',dead.speed.toFixed(2),'m/s');
}
