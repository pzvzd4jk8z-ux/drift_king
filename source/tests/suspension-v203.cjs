const fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const s=fs.readFileSync('dist/index.html','utf8'),chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const pure=chunk('/*PURE-START*/','/*PURE-END*/'),arch=chunk('// V203: wheel jounce stops','function syncCar(dt){');
const a=vm.runInNewContext(pure+arch+'\n({CARS,SUSP203,suspConfig203,suspState203,suspStep203,suspRoad203,crewTilt203,limitWheelJounce203,settleBodyJounce203,Vehicle})');
const rad=180/Math.PI;
function rollFor(id,tune={}){const v=new a.Vehicle(a.CARS[id]);v.susp203=a.suspConfig203(id,tune);v.ayF=9.81;v.axF=-5;let max=0;for(let i=0;i<720;i++){a.suspStep203(v,1/240);max=Math.max(max,Math.abs(v.suspState203.roll))}return {v,max:max*rad,steady:v.suspState203.roll*rad}}
const all={};
for(const id of Object.keys(a.CARS)){
 const stock=rollFor(id),sport=rollFor(id,{susp:1}),race=rollFor(id,{susp:2,suspF203:130,suspR203:130,suspDamp203:120});
 assert(stock.steady<3.1&&race.steady<sport.steady&&sport.steady<stock.steady);
 assert(stock.max<stock.steady*1.14&&race.max<race.steady*1.14);
 assert(a.suspConfig203(id,{suspF203:150,suspR203:75}).share>a.suspConfig203(id,{suspF203:75,suspR203:150}).share);
 const q=stock.v.suspState203;q.road=0;let maxHeave=0;
 for(let i=0;i<240;i++){const dy=a.suspRoad203(q,stock.v.susp203,i<20?.11:0,1/240,false);maxHeave=Math.max(maxHeave,Math.abs(dy))}
 assert(maxHeave<=.0650001);assert(Math.abs(q.road)<.001);
 all[id]=[+stock.steady.toFixed(2),+sport.steady.toFixed(2),+race.steady.toFixed(2)];
}
assert(all.chaser[0]>all.rx7[0]&&all.neo_blue[0]<all.s2000[0]&&all.p930[0]<all.supra[0]);
console.log('body roll degrees at 1g, base / coilover / stiff drift:',all);
// Integrate game simulation for real tire forces and compare two suspension settings.
const env={slopeF:0,slopeL:0,soil42:0,loose42:[0,0,0,0]};
function drive(id,stage){const v=new a.Vehicle(a.CARS[id]);v.susp203=a.suspConfig203(id,{susp:stage});v.vz=25;v.rpm=3500;v.gear=3;let peak=0;for(let i=0;i<720;i++){v.step(1/240,{throttle:.25,steer:.45,hb:0,brake:0},env);peak=Math.max(peak,Math.abs(v.suspState203.roll));assert(Number.isFinite(v.x)&&Number.isFinite(v.suspState203.roll)&&v.ws.every(w=>Number.isFinite(w.fz)))}return peak}
assert(drive('chaser',2)<drive('chaser',0));
console.log('Real Vehicle.step: Chaser drift setup reduces roll while actual forces remain finite.');
// Chassis-space limits across all actual car profiles and wheel radii, representative
// fitted stock and wide arches, plus no-aperture fallback on the secret cars.
let checks=0;
for(const [id,d] of Object.entries(a.CARS))for(const kind of ['stock','wide','fallback']){
 const c={def:d,wheels:[],bodyG:new THREE.Group(),flares38:[]};
 for(let j=0;j<4;j++){const r=d.R,w={pivot:new THREE.Group(),camber:new THREE.Group(),base:{r,y:r,z:j<2?d.a:d.a-d.wb},hw:(j<2?d.wf:d.wr)*.5};
  w.pivot.position.set(j%2?-d.tw/2:d.tw/2,r,w.base.z);c.wheels.push(w);
  const op={ri:r+.032,cy:r,cz:w.base.z};c.flares38.push({parts:[{userData:kind==='stock'?{arch130:op}:kind==='wide'?{jounceOpening203:op}:{}}]});
 }
 for(const ride of [0,.02,.06])for(const pitch of [-.04,0,.04])for(const roll of [-.075,0,.075])for(const steer of [-.6,0,.6])for(const camber of [-.18,0,.18]){
  c.bodyG.position.y=-ride;c.bodyG.rotation.set(pitch,0,roll);
  for(const w of c.wheels){w.pivot.rotation.y=steer;w.camber.rotation.z=camber}
  const yy=c.wheels.map(w=>w.base.y+.07);assert(a.settleBodyJounce203(c,yy)<=.065001);
  for(let i=0;i<4;i++){const w=c.wheels[i],cap=a.limitWheelJounce203(c,w,yy[i]);assert(Number.isFinite(cap)&&cap<=yy[i]);
   const center=new THREE.Vector3(w.pivot.position.x,cap,w.pivot.position.z).sub(c.bodyG.position).applyQuaternion(c.bodyG.quaternion.clone().invert());
   const axis=new THREE.Vector3(1,0,0).applyEuler(w.camber.rotation).applyEuler(w.pivot.rotation).applyQuaternion(c.bodyG.quaternion.clone().invert());
   const extent=w.base.r*Math.sqrt(1-axis.y*axis.y)+w.hw*Math.abs(axis.y),op=w.jounceOpening203;
   assert(center.y+extent<=op.cy+op.ri-.0059);checks++;
  }
 }
}
console.log(checks,'bounded wheel travel combinations; all model identities and steering/camber states');
assert(s.includes('settleBodyJounce203(car,targets203,.065)')&&s.includes("makeSuspSlider203('suspDamp203'")&&s.includes("suspF203:100,suspR203:100,suspDamp203:100"));
// Exercise the actual syncCar entry point with a diagonal pothole, roll,
// lowering, and a landing. The wheel constraints must run after all offsets.
const liveCtx=vm.createContext({THREE,console,syncFront102:()=>{},syncPorscheMechanical149:()=>{}});
const live=vm.runInContext(pure+arch+chunk('function syncCar(dt){','function setCabin(v){')+`
let wheelAng=[0,0,0,0],pitchV=0,rollV=0,fly={on:false,y:0,after:0,sl:0,sll:0},wheelH=[0,0,0,0],env={slopeF:0,slopeL:0},cust={ride:2},track={},veh=new Vehicle(CARS.chaser),car={def:CARS.chaser,root:new THREE.Group(),bodyG:new THREE.Group(),wheels:[],flares38:[],glb:true,glbWheelsOK:true};
for(let i=0;i<4;i++){const r=veh.base.R,w={pivot:new THREE.Group(),spin:new THREE.Group(),camber:new THREE.Group(),base:{r,y:r,z:i<2?veh.base.a:veh.base.a-veh.base.wb},hw:.12};w.pivot.position.set((i%2?-1:1)*.76,r,w.base.z);car.wheels.push(w);car.flares38.push({parts:[{userData:{arch130:{ri:r+.035,cy:r,cz:w.base.z}}}]});}
veh.ws.forEach(w=>{w.roadSpeed=23;w.spin=0;w.lock=0});
({car,veh,frame(n){wheelH=[n<15?.11:0,0,0,n<15?-.08:0];fly.after=n<15?1.4-n/60:0;fly.rebound68=1;veh.ayF=n<60?9.81:0;veh.axF=-2;veh.delta=.48;for(let i=0;i<4;i++)suspStep203(veh,1/240);syncCar(1/60);return car.wheels.map(w=>limitWheelJounce203(car,w,w.pivot.position.y));}})
`,liveCtx);
for(let f=0;f<120;f++){const cap=live.frame(f);for(let i=0;i<4;i++){assert(Number.isFinite(live.car.wheels[i].pivot.position.y));assert(Math.abs(cap[i]-live.car.wheels[i].pivot.position.y)<.002,'no jounce clipping after actual syncCar')}}
console.log('Real syncCar integrated landing, diagonal bump, roll and steering PASS');
