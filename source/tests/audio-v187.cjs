const assert=require('assert'),vm=require('vm'),fs=require('fs'),crypto=require('crypto');
const s=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8'),code=s.slice(s.indexOf('// ---------- звук · combustion pulse synthesis V186'),s.indexOf('// ---------- HUD ----------'));
let live=0,ended=0;
class Param{constructor(){this.value=0}setTargetAtTime(v){assert(Number.isFinite(v));this.value=v}setValueAtTime(v){this.setTargetAtTime(v)}linearRampToValueAtTime(v){this.setTargetAtTime(v)}exponentialRampToValueAtTime(v){assert(v>0);this.setTargetAtTime(v)}}
class Node{constructor(){for(const p of ['gain','frequency','Q','playbackRate','delayTime','pan','threshold','knee','ratio','attack','release'])this[p]=new Param()}connect(){}disconnect(){}start(){live++}stop(){ended++}}
class AudioContext{constructor(){this.sampleRate=48000;this.state='running';this.destination=new Node;this.currentTime=1}resume(){return Promise.resolve()}createGain(){return new Node}createBiquadFilter(){return new Node}createOscillator(){return new Node}createBufferSource(){return new Node}createStereoPanner(){return new Node}createDynamicsCompressor(){return new Node}createDelay(){return new Node}createWaveShaper(){return new Node}createBuffer(ch,n,sr){const data=new Float32Array(n);return{getChannelData(){return data}}}}
const veh={base:{id:'s15'},d:{redline:7200,Tboost:0},speed:20,rpm:3000,boost:0,shiftT:0,limiter:false,h:0,x:0,z:0};
const context=vm.createContext({window:{AudioContext},console,veh,cust:{tune:{eng:'sr20'}},engineKey86:(id,t)=>t.eng,camMode:0,tunF:0,wheelH:[0,0,0,0],atob});
vm.runInContext(fs.readFileSync(require('path').join(__dirname,'../dist/engine187-bank.js'),'utf8'),context);
vm.runInContext(fs.readFileSync(require('path').join(__dirname,'../dist/engine197-rotor.js'),'utf8'),context);
const a=vm.runInContext(code+'\n({MOTOR_SOUND186,enginePulse186,motorParams186,blockedHorn186,decodeBank187,bankMix187,ENGINE_BANK187,audio})',context),hashes=new Set;
const ac=new AudioContext(),anchors=[1000,2500,4500,6500];
for(const key of Object.keys(a.MOTOR_SOUND186)){
 const p=a.MOTOR_SOUND186[key],bank=a.decodeBank187(key,ac);assert.equal(bank.length,4);
 for(let i=0;i<bank.length;i++){
  const {buffer,rpm,nominal}=bank[i],d=buffer.getChannelData(0);assert.equal(nominal,anchors[i]);assert(Math.abs(nominal-rpm)<1,'phase aligned exact RPM');
  assert(d.every(Number.isFinite));let max=0,rms=0;for(const x of d){max=Math.max(max,Math.abs(x));rms+=x*x/d.length}
  assert(max<.81&&Math.sqrt(rms)>.19&&Math.sqrt(rms)<.42,key+' healthy wave peak/RMS');
  assert(Math.abs(d[0]-d.at(-1))<.32,key+' bounded loop seam');
  hashes.add(crypto.createHash('sha256').update(Buffer.from(d.buffer)).digest('hex'));
 }
 const stock=a.motorParams186(key,{},4000,.8,.7,24,false,false,false,false,false),tuned=a.motorParams186(key,{exh:3,intake:2,turbo:3,cams:2},4000,.8,.7,24,false,false,false,false,false);
 assert(tuned.level>stock.level&&tuned.cutoff>stock.cutoff&&tuned.bass>stock.bass&&tuned.res<stock.res&&tuned.mechanical>stock.mechanical);
 const low=a.motorParams186(key,{},1000,.2,0,1,false,false,false,false,false),high=a.motorParams186(key,{},5000,1,.8,40,false,false,false,true,false);
 assert(high.rate===5*low.rate&&high.level>low.level&&high.echo>0&&low.bass>=4);
 const stop=a.motorParams186(key,{},1000,1,1,1,false,false,false,false,true);assert(stop.level===0&&stop.whistle===0);
 console.log(key,bank.map(x=>Math.round(x.rpm)).join('/'),'RPM, stock bass EQ',stock.bass.toFixed(1)+' dB');
}
assert.equal(hashes.size,48,'48 distinct engine/RPM loops');
for(let r=700;r<=9000;r+=25){const w=a.bankMix187(r,anchors);assert(Math.abs(w.reduce((v,k)=>v+k,0)-1)<1e-8);assert(w.filter(x=>x>0).length<=2&&w.every(x=>x>=0&&x<=1))}
const sim={wrap:x=>x,free:()=>false},car={id:1,alive:true,onc:false,mass:1200,L:4.5,W:1.8,s:0,lat:0,lane:1,v:1};let horns=0;
for(let i=0;i<120;i++)if(a.blockedHorn186(car,sim,8,{lat:0},0,.05))horns++;
assert.equal(horns,1,'horn after waiting, cooldown');sim.free=()=>true;car.hornCool186=0;for(let i=0;i<120;i++)assert(!a.blockedHorn186(car,sim,8,{lat:0},0,.05));sim.free=()=>false;
for(let i=0;i<50;i++)assert(!a.blockedHorn186(car,sim,8,{lat:0},15,.05),'moving player no horn');
const b=a.audio;b.init();assert(b.ctx);for(let i=0;i<120;i++){b.ctx.currentTime+=.016;b.update(3000+i*10,.9,.2)}assert(b.voice.key==='sr20'&&b.voice.real&&b.voice.layers.length===4&&b.boost186>.2&&b.whGain.gain.value>.0005,'factory turbo audible');
const first=b.voice;context.cust.tune.eng='b13';b.update(5000,1,.2);assert(b.voice.key==='b13'&&b.voice!==first&&ended>=4,'swap switches voice without accumulating motors');
b.parkAlarm({x:4,y:0,z:0});assert(b.alarm186.left===7);const old=b.alarm186;for(let i=0;i<7;i++){b.ctx.currentTime+=.8;b.update(1500,.2,0)}assert.equal(b.alarm186,null);assert(old.left===0);
b.trafficHorn({id:1,x:0,z:-8,mass:1200});b.passVehicle({x:4,z:0,v:30,mass:1400},20,'flat930');assert(b.npcCache186.has('flat930'));b.afterfire70({tone:500,dur:.07,loud:.4});b.update(0,0,0,true);assert(b.g.gain.value===0&&b.whGain.gain.value===0);
b.quiet();assert.equal(b.wind.g.gain.value,0);assert.equal(b.alarm186,null);
assert(s.includes("kind==='parked'&&speed95>=2.5")&&s.includes('if(horn)audio.trafficHorn(horn)'),'actual collision and highway integration');
assert(b.lowShelf187.gain.value>=4,'bass shelving on real voice');
for(const rpm of [900,1800,2750,4000,5700,7900]){b.update(rpm,.8,0);const v=b.voice.layers;assert(v.filter(x=>x.g.gain.value>.001).length<=2);assert(v.every(x=>Math.abs(x.s.playbackRate.value*x.base-rpm)<.001))}
// V188 actual runtime: A/B toggles only the mix, not the motor or RPM.
const sameVoice=b.voice;
b.oldMix188=true;b.update(3000,.85,0);
const previousEQ=b.lowShelf187.gain.value;
assert.equal(b.body188.gain.value,0);assert.equal(b.width188.gain.value,0);assert.equal(b.depth188.gain.value,0);
b.oldMix188=false;b.update(3000,.85,0);
assert.strictEqual(b.voice,sameVoice);assert(b.lowShelf187.gain.value>previousEQ+3);assert(b.body188.gain.value>3&&b.width188.gain.value>0&&b.depth188.gain.value>0);
b.quiet();assert.equal(b.depth188.gain.value,0);assert.equal(b.width188.gain.value,0);
// V189 actual racing camera path: one clock, independently routed sources.
context.camMode=0;b.update(6500,.85,0);const rearTail=b.g.gain.value,rearBay=b.bayGain189.gain.value,voice189=b.voice;
assert(b.voice.motorLayers.length===4&&rearBay>0);
for(let i=0;i<4;i++){const t=b.voice.layers[i],m=b.voice.motorLayers[i];assert.equal(t.base,m.base);assert.equal(t.s.playbackRate.value,m.s.playbackRate.value);assert.equal(t.g.gain.value,m.g.gain.value)}
context.camMode=2;b.update(6500,.85,0);assert.strictEqual(b.voice,voice189,'camera switch must not restart engine');
assert(b.g.gain.value<rearTail*.36&&b.bayGain189.gain.value>rearBay*5);
context.camMode=1;b.update(6500,.85,0);assert(b.bayGain189.gain.value>rearBay*4);
b.compare188=true;b.update(6500,.85,0);assert.equal(b.voice.motorLayers.length,0);assert.equal(b.bayGain189.gain.value,0);
b.compare188=false;b.update(6500,.85,0);assert.equal(b.voice.motorLayers.length,4);
b.update(0,0,0,true);assert.equal(b.bayGain189.gain.value,0);assert.equal(b.g.gain.value,0);b.quiet();assert.equal(b.bayGain189.gain.value,0);
// V190: quiet post-compression cabin, independently occluded tailpipe,
 // loud direct rear exhaust, dominant hood engine, and isolated audition.
b.compare190=true;context.camMode=0;b.update(6500,.85,0);const rTail190=b.g.gain.value,rBay190=b.bayGain189.gain.value;
assert(rTail190>rBay190*30&&b.pressureGain190.gain.value>.3&&b.listenerGain190.gain.value===1);
context.camMode=2;b.update(6500,.85,0);assert(b.listenerGain190.gain.value<.7&&b.listenerLP190.frequency.value<2100&&b.tailOcclusion190.frequency.value<900&&b.bayGain189.gain.value>0&&b.g.gain.value>0);
context.camMode=1;b.update(6500,.85,0);assert(b.bayGain189.gain.value>b.g.gain.value*8&&b.listenerGain190.gain.value>.85);
b.solo190='tail';b.update(6500,.85,0);assert.equal(b.bayGain189.gain.value,0);assert.equal(b.whGain.gain.value,0);assert(b.g.gain.value>0);
b.solo190='bay';b.update(6500,.85,0);assert.equal(b.g.gain.value,0);assert.equal(b.pressureGain190.gain.value,0);assert(b.bayGain189.gain.value>0);
b.solo190='';b.compare189=true;b.update(6500,.85,0);assert.equal(b.listenerGain190.gain.value,1);assert.equal(b.pressureGain190.gain.value,0);
b.compare189=false;b.compare190=false;context.camMode=0;b.update(6500,.85,0);
assert.equal(b.voice.variant,'197');assert(b.pressureGain190.gain.value>0&&b.pressureGain190.gain.value<.40);
// The old V191/V192 bass-heavy voicing is retained in the explicit A/B mode.
b.compare192=true;b.update(6500,.85,0);const currentBass=b.lowShelf187.gain.value;b.compare190=true;b.update(6500,.85,0);assert(currentBass>b.lowShelf187.gain.value+1);
b.compare192=false;
b.compare190=false;b.update(6500,.85,0);b.afterfire70({engine:'b13',tone:900,dur:.07,loud:.4,seed:.3});assert(b.popCache191.size>0);
b.update(0,0,0,true);assert.equal(b.pressureGain190.gain.value,0);b.quiet();
// V196 rear-only presence. Camera and A/B toggles reuse the same four
// engine and four exhaust layers (no new nodes/sources per frame).
b.compare196=true;
const params=()=>[b.f.frequency.value,b.bite.gain.value,b.airShelf196.gain.value,b.roomHP196.frequency.value,b.roomLP196.frequency.value,b.lowShelf187.gain.value,b.body188.gain.value,b.g.gain.value,b.bayGain189.gain.value,b.listenerLP190.frequency.value,b.listenerGain190.gain.value,b.pressureGain190.gain.value];
for(const k of Object.keys(a.MOTOR_SOUND186)){
 context.cust.tune.eng=k;
 for(const rpm of [1000,2500,4500,6500])for(const ex of [0,3]){
  context.cust.tune.exh=ex;
  context.camMode=0;b.compare192=true;b.update(rpm,.8,0);const old=params(),voice=b.voice,count=live;
  b.compare192=false;b.update(rpm,.8,0);const open=params();
  assert.strictEqual(b.voice,voice);assert.equal(live,count,'no source restarts during A/B');
  assert(open[0]>old[0]&&open[1]>old[1]&&open[2]>3&&open[4]>old[4]);assert(open[5]>5&&open[7]>old[7]);
  for(const cam of [1,2]){context.camMode=cam;b.compare192=true;b.update(rpm,.8,0);const v=params();b.compare192=false;b.update(rpm,.8,0);assert.deepStrictEqual(params(),v,'same cabin/hood actual parameters')}
 }
}
console.log('96 rear A/B settings, 192 cabin/hood equality checks, shared engines and loop clocks verified');
const bench=fs.readFileSync(require('path').join(__dirname,'../dist/engine187-audition.js'),'utf8');assert.equal(bench,code,'Sound Lab uses actual game audio code');
console.log('48 unique RPM-synchronous loops, stock/tuned bass, phase crossfade, shifts, turbo, horns, alarm and teardown checked');
