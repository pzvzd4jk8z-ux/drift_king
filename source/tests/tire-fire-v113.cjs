const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),code=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'))+s.slice(s.indexOf('function fireSnapshot111('),s.indexOf('function fireMaterial110('))+'\n({Vehicle,CARS,advanceBurnTires113,fireProgram111,fireLevels111})';
const a=vm.runInContext(code,vm.createContext({console}));
const f={zone:'front',x:.3,age:0,active:true,strength:1};a.fireProgram111(f,.07);let changes=0,mask=0;
while(f.age<f.duration){f.age+=.08;const levels=a.fireLevels111(f);for(let i=0;i<7;i++)f.burn111[i]=Math.min(.92,f.burn111[i]+.08*.015*levels[i]);const added=a.advanceBurnTires113(f);assert(!(mask&added));if(added){mask|=added;changes++}if(f.age<20)assert(!mask)}assert.equal(mask,15);assert(changes>=2);assert.equal(a.advanceBurnTires113(f),0);
const dt=1/240,e={slopeF:0,slopeL:0},inp={steer:0,throttle:0,hb:0,brake:0};
for(const [id,d] of Object.entries(a.CARS)){
 const states=[0,1,2,15].map(mask=>{const v=new a.Vehicle(d);v.flatMask113=mask;v.reset(0,0,0);assert.equal(v.flatMask113,mask);v.vz=12;v.speed=12;for(let i=0;i<480;i++)v.step(dt,inp,e);return v});
 const [normal,left,right,all]=states;assert(all.speed<normal.speed);assert(left.speed<normal.speed&&right.speed<normal.speed);assert(Math.abs(left.x+right.x)<1e-5&&Math.abs(left.x)>.001);assert(Math.abs(all.x)<1e-8);console.log(id,'normal',normal.speed.toFixed(2),'four flat',all.speed.toFixed(2),'mirrored',left.x.toFixed(3));
}
