const fs=require('fs'),vm=require('vm'),crypto=require('crypto'),assert=require('assert');
const code=fs.readFileSync('dist/engine187-audition.js','utf8'),s=fs.readFileSync('dist/index.html','utf8'),html=fs.readFileSync('dist/engine187-audio.html','utf8'),bank=fs.readFileSync('dist/engine192-pops.js','utf8');
assert(s.includes('<script src="engine192-pops.js?v=192"></script>')&&html.includes('<script src="engine192-pops.js?v=192"></script>')&&html.includes('id="popTest"'));
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
assert.equal(code,s.slice(s.indexOf('// ---------- звук · combustion pulse synthesis V186'),s.indexOf('// ---------- HUD ----------')));
let starts=[];class Node{constructor(){for(const p of ['gain','frequency','Q','playbackRate','delayTime','pan','threshold','knee','ratio','attack','release'])this[p]={value:0,setTargetAtTime(v){this.value=v},setValueAtTime(v){this.value=v},linearRampToValueAtTime(v){this.value=v},exponentialRampToValueAtTime(v){this.value=v}}}connect(){}disconnect(){}start(){if(this.buffer)starts.push(this)}stop(){}}
class AC{constructor(){this.sampleRate=48000;this.state='running';this.destination=new Node;this.currentTime=1}resume(){return Promise.resolve()}createGain(){return new Node}createBiquadFilter(){return new Node}createOscillator(){return new Node}createBufferSource(){return new Node}createStereoPanner(){return new Node}createDynamicsCompressor(){return new Node}createDelay(){return new Node}createWaveShaper(){return new Node}createBuffer(ch,n,sr){const d=new Float32Array(n);return{sampleRate:sr,getChannelData(){return d}}}}
const ctx=vm.createContext({window:{AudioContext:AC},console,camMode:0,atob});
vm.runInContext(bank,ctx);const a=vm.runInContext(code+'\n({decodePop192,popChoice192,POP_BANK192,audio,MOTOR_SOUND186})',ctx);
const rawMeta=JSON.parse(fs.readFileSync('tools/audio-v192-pop-sources.json')),hashes=new Set,ac=new AC;
assert.equal(a.POP_BANK192.length,11);assert.equal(rawMeta.length,11);assert.equal(new Set(rawMeta.map(x=>x.source)).size,4);
for(let i=0;i<11;i++){const b=a.decodePop192(i,ac),w=b.getChannelData(0),n=w.length;assert.equal(b.sampleRate,24000);assert(n>=2000&&n<=5000);assert(w.every(Number.isFinite));const peak=Math.max(...w.map(Math.abs));assert(peak>.7&&peak<.93);assert(Math.abs(w[0])<.03&&Math.abs(w.at(-1))<.035);assert(rawMeta[i].license==='CC0'&&rawMeta[i].snr>13);hashes.add(crypto.createHash('sha256').update(Buffer.from(w.buffer)).digest('hex'));console.log(i,rawMeta[i].source,rawMeta[i].kind,n/24+'ms','peak',peak.toFixed(2),'ADPCM SNR',rawMeta[i].snr)}
assert.equal(hashes.size,11);
for(const k of Object.keys(a.MOTOR_SOUND186)){const ids=new Set;let last=-1;for(let i=0;i<50;i++){const e={engine:k,energy:i%3===0?.8:.25,loud:i%3===0?.55:.28,seed:(i*.137)%1};const q=a.popChoice192(k,e,last,()=>.5);assert(q.index!==last&&q.rate>=.78&&q.rate<=1.17);last=q.index;ids.add(q.index)}assert(ids.size>=3,k+' variants')}
const b=a.audio;b.init();const before=starts.length;const event={engine:'jz2',tone:510,loud:.58,energy:.93,seed:.3,dur:.09};b.afterfire70(event);
assert.equal(starts.length,before+1);assert(b.realPopCache192.size===1);const actual=[...b.realPopCache192.values()][0];assert.strictEqual(starts.at(-1).buffer,actual,'real sampled source actually played');
b.afterfire70(event);assert(b.realPopCache192.size===2,'different genuine sample on consecutive event');
b.solo190='bay';const prev=starts.length;b.afterfire70(event);assert.equal(starts.length,prev);
b.solo190='tail';b.compare191=true;b.afterfire70(event);assert(b.popCache191.size>0,'A/B actual prior synth');
console.log('11 true recorded transients, 12 engine profiles, no immediate repetition, recorded playback verified');
