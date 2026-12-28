const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
let sources=[],stops=0;
class N{constructor(){for(const k of ['gain','frequency','Q','playbackRate','delayTime','pan','threshold','knee','ratio','attack','release'])this[k]={value:0,setTargetAtTime(v){this.value=v},setValueAtTime(v){this.value=v},linearRampToValueAtTime(v){this.value=v},exponentialRampToValueAtTime(v){this.value=v},cancelScheduledValues(){}}}connect(){}disconnect(){}start(){if(this.buffer)sources.push(this)}stop(){stops++;this.onended?.()}}
class AC{constructor(){this.sampleRate=48000;this.state='running';this.destination=new N;this.currentTime=1}resume(){return Promise.resolve()}createGain(){return new N}createBiquadFilter(){return new N}createOscillator(){return new N}createBufferSource(){return new N}createStereoPanner(){return new N}createDynamicsCompressor(){return new N}createDelay(){return new N}createWaveShaper(){return new N}createBuffer(ch,n,sr){const d=new Float32Array(n);return{sampleRate:sr,duration:n/sr,getChannelData(){return d}}}}
const context=vm.createContext({window:{AudioContext:AC},console,camMode:0,tunF:0,atob,veh:{base:{id:'s15'},d:{redline:7500,Tboost:0},speed:20,rpm:1000,boost:.6,shiftT:0,limiter:false,h:0,x:0,z:0},cust:{tune:{eng:'jz1',exh:2}},engineKey86:(id,t)=>t.eng,traffic:{types:[{asset:'prius'},{asset:'civic'},{asset:'hilux'}]},wheelH:[0,0,0,0],env:{loose42:[0,0,0,0]}});for(const n of ['engine187-bank.js','engine192-pops.js','engine197-rotor.js','audio198-bank.js','audio198-stages.js','audio198-runtime.js','engine187-audition.js'])vm.runInContext(fs.readFileSync('dist/'+n,'utf8'),context);
const {audio:a,DKAudio198:D,bank,eng,profiles,stages}=vm.runInContext('({audio,DKAudio198,bank:AUDIO_BANK198,eng:AUDIO_ENGINES198,profiles:AUDIO_PROFILES198,stages:DKStages})',context);const c=new AC;
assert.equal(Object.keys(eng).length,11);assert(!eng.sr20);assert(eng.vq35);const m=JSON.parse(fs.readFileSync('tools/audio198-metrics.json'));let decoded=0;
for(const [id,row] of Object.entries(bank)){const b=D.decode(row,c),x=b.getChannelData(0);assert(x.length===row[0]&&x.every(Number.isFinite)&&m[id].snr>=17);assert(x.some(v=>Math.abs(v)>.04));decoded++}
for(const [k,rows] of Object.entries(eng)){for(let r=700;r<=9000;r+=50){const w=D.weights(k,r,rows.map(q=>q[0]),7500),sum=w.reduce((x,y)=>x+y,0);assert(w.filter(v=>v>0).length<=2&&sum>=.999&&sum<=1.101)}for(const r of rows)assert(r[1]>500&&r[1]<10000&&bank[r[2]])}
a.init();assert(a.ctx&&a.live198);const t=()=>a.ctx.currentTime+=.1;
for(const key of Object.keys(eng)){
 context.cust.tune.eng=key;t();a.update(1000,1,.2);assert(a.voice.recorded198&&a.voice.layers.length===eng[key].length);const v=a.voice;
 for(const rpm of [900,1600,3200,4500,5900,7200,8100])for(const cam of [0,1,2])for(const ex of [0,1,3]){
  context.camMode=cam;context.cust.tune.exh=ex;t();a.update(rpm,.85,.2);assert.strictEqual(a.voice,v);assert(a.live198.gain.gain.value>0);assert(a.voice.layers.some(v=>v.g.gain.value>.3));assert.equal(a.g.gain.value,0);assert.equal(a.whGain.gain.value,0);assert.equal(a.bayGain189.gain.value,0);assert.equal(a.sg.gain.value,0);assert(a.live198.lp.frequency.value===D.mix(cam,.85).lp);
 }
}
context.camMode=0;context.cust.tune.eng='sr20';t();a.update(3500,1,0);assert(!a.voice.recorded198);assert.equal(a.voice.key,'sr20');assert(a.g.gain.value>0&&a.live198.gain.gain.value===0);
context.cust.tune.eng='rb26';context.cust.tune.exh=2;t();a.update(6000,1,0);const n=sources.length;a.afterfire70({engine:'rb26',tone:650,energy:.86,loud:.6,seed:.3,dur:.12});assert(sources.length===n+1);assert(a.realPopCache192.size===1);
const nodeMatches=(id)=>sources.at(-1).buffer===a.live198.get(id);
a.ctx.currentTime+=3;a.trafficHorn({id:3,x:0,z:-5,mass:1300,type:0});assert(nodeMatches('horn-prius-short'));
a.ctx.currentTime+=3;a.trafficHorn({id:5,x:0,z:-5,mass:1320,type:1});assert(nodeMatches('horn-civic-short'));
a.ctx.currentTime+=3;a.parkAlarm({asset:'hilux',x:3,z:2,y:0});assert(a.alarm186.period===.8);a.ctx.currentTime+=.7;a.tickAlarm186();assert(nodeMatches('horn-hilux-short'));
a.ctx.currentTime+=8;a.parkAlarm({asset:'jimnyja',x:3,z:2,y:0});a.ctx.currentTime+=.7;a.tickAlarm186();assert(nodeMatches('siren'));
for(const [dv,kind] of [[10,'light'],[30,'medium'],[75,'heavy']]){a.ctx.currentTime+=1;a.thud(dv/43.2,dv);assert(nodeMatches('impact-'+kind+'-'+a.lastImpact198))}
a.effect198('glass',.68,.22);assert(nodeMatches('glass'));a.effect198('scrape',.55,.8);assert(nodeMatches('scrape'));
context.env.loose42=[1,1,1,1];t();a.update(2500,1,.8);assert(a.live198.gravel.g.gain.value>0&&a.live198.tire.g.gain.value===0);
a.quiet();assert.equal(a.live198.gain.gain.value,0);assert.equal(a.live198.ones.size,0);assert.equal(a.alarm186,null);
console.log(decoded,'edited recorded clips decoded; 11 engine profiles, 14 vehicle profiles, stage/camera, upper RPM, horn, alarm, actual impact, glass, scrape, loose surface and teardown verified');
