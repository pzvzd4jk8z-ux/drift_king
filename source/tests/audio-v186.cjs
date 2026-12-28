const assert=require('assert'),vm=require('vm'),fs=require('fs'),crypto=require('crypto');
const s=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8'),code=s.slice(s.indexOf('// ---------- звук · combustion pulse synthesis V186'),s.indexOf('// ---------- HUD ----------'));
let live=0,ended=0;
class Param{constructor(){this.value=0}setTargetAtTime(v){assert(Number.isFinite(v));this.value=v}setValueAtTime(v){this.setTargetAtTime(v)}linearRampToValueAtTime(v){this.setTargetAtTime(v)}exponentialRampToValueAtTime(v){assert(v>0);this.setTargetAtTime(v)}}
class Node{constructor(){for(const p of ['gain','frequency','Q','playbackRate','delayTime','pan','threshold','knee','ratio','attack','release'])this[p]=new Param()}connect(){}disconnect(){}start(){live++}stop(){ended++}}
class AudioContext{constructor(){this.sampleRate=48000;this.state='running';this.destination=new Node;this.currentTime=1}resume(){return Promise.resolve()}createGain(){return new Node}createBiquadFilter(){return new Node}createOscillator(){return new Node}createBufferSource(){return new Node}createStereoPanner(){return new Node}createDynamicsCompressor(){return new Node}createDelay(){return new Node}createBuffer(ch,n,sr){const data=new Float32Array(n);return{getChannelData(){return data}}}}
const veh={base:{id:'s15'},d:{redline:7200,Tboost:0},speed:20,rpm:3000,boost:0,shiftT:0,limiter:false,h:0,x:0,z:0};
const context=vm.createContext({window:{AudioContext},console,veh,cust:{tune:{eng:'sr20'}},engineKey86:(id,t)=>t.eng,camMode:0,tunF:0,wheelH:[0,0,0,0]});
const a=vm.runInContext(code+'\n({MOTOR_SOUND186,enginePulse186,motorParams186,blockedHorn186,audio})',context),hashes=new Set;
for(const key of Object.keys(a.MOTOR_SOUND186)){
 const p=a.MOTOR_SOUND186[key],closed=a.enginePulse186(key,0),open=a.enginePulse186(key,1);
 for(const d of [closed,open]){
  assert(d.every(Number.isFinite));let max=0,rms=0;for(const x of d){max=Math.max(max,Math.abs(x));rms+=x*x/d.length}
  assert(max<.78&&Math.sqrt(rms)>.10&&Math.sqrt(rms)<.55,key+' normalized dynamics');
  hashes.add(crypto.createHash('sha256').update(Buffer.from(d.buffer)).digest('hex'));
 }
 assert.notDeepEqual(open,closed,key+' distinct load waveform');
 const stock=a.motorParams186(key,{},4000,.8,.7,24,false,false,false,false,false),tuned=a.motorParams186(key,{exh:3,intake:2,turbo:3,cams:2},4000,.8,.7,24,false,false,false,false,false);
 assert(tuned.power>stock.power&&tuned.cutoff>stock.cutoff&&tuned.whistle>=stock.whistle&&tuned.mechanical>stock.mechanical);
 const low=a.motorParams186(key,{},1000,.2,0,1,false,false,false,false,false),high=a.motorParams186(key,{},5000,1,.8,40,false,false,false,true,false);
 assert(high.rate===5*low.rate&&high.power>low.power&&high.echo>0);
 const stop=a.motorParams186(key,{},1000,1,1,1,false,false,false,false,true);assert(stop.coast===0&&stop.power===0&&stop.whistle===0);
 console.log(key,p[0]+' pulses / 720°,',Math.round(stock.whistleHz)+' Hz induction');
}
assert.equal(hashes.size,24,'all engine/load samples differ');
const sim={wrap:x=>x,free:()=>false},car={id:1,alive:true,onc:false,mass:1200,L:4.5,W:1.8,s:0,lat:0,lane:1,v:1};let horns=0;
for(let i=0;i<120;i++)if(a.blockedHorn186(car,sim,8,{lat:0},0,.05))horns++;
assert.equal(horns,1,'horn after waiting, cooldown');sim.free=()=>true;car.hornCool186=0;for(let i=0;i<120;i++)assert(!a.blockedHorn186(car,sim,8,{lat:0},0,.05));sim.free=()=>false;
for(let i=0;i<50;i++)assert(!a.blockedHorn186(car,sim,8,{lat:0},15,.05),'moving player no horn');
const b=a.audio;b.init();assert(b.ctx);for(let i=0;i<120;i++){b.ctx.currentTime+=.016;b.update(3000+i*10,.9,.2)}assert(b.voice.key==='sr20'&&b.voice.layers.length===2&&b.boost186>.2&&b.whGain.gain.value>.0005,'factory turbo audible');
const first=b.voice;context.cust.tune.eng='b13';b.update(5000,1,.2);assert(b.voice.key==='b13'&&b.voice!==first&&ended>=2,'swap switches voice without accumulating motors');
b.parkAlarm({x:4,y:0,z:0});assert(b.alarm186.left===7);const old=b.alarm186;for(let i=0;i<7;i++){b.ctx.currentTime+=.8;b.update(1500,.2,0)}assert.equal(b.alarm186,null);assert(old.left===0);
b.trafficHorn({id:1,x:0,z:-8,mass:1200});b.passVehicle({x:4,z:0,v:30,mass:1400},20,'flat930');assert(b.npcCache186.has('flat930'));b.afterfire70({tone:500,dur:.07,loud:.4});b.update(0,0,0,true);assert(b.g.gain.value===0&&b.whGain.gain.value===0);
b.quiet();assert.equal(b.wind.g.gain.value,0);assert.equal(b.alarm186,null);
assert(s.includes("kind==='parked'&&speed95>1.8")&&s.includes('if(horn)audio.trafficHorn(horn)'),'actual collision and highway integration');
console.log('24 distinct loops; controls, factory/tuned boost, swaps, horns, collision alarm and shutdown checked');
