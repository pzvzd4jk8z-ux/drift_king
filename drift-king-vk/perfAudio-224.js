
(function(root){'use strict';
const targets=new WeakMap(),anchors=new WeakMap(),hud=new Map(),phase=Object.freeze({approach:'Два Z33 приближаются',follow:'Парный дрифт',qualified:'Следуй за парой',exit:'Заезжай на парковку'});
function set(owner,p,value,time,tau){
let cache=targets.get(owner);if(!cache){cache=new WeakMap();targets.set(owner,cache)}
let q=cache.get(p);if(q&&q.value===value&&q.tau===tau&&time>=q.time)return;
p.setTargetAtTime(value,time,tau);
if(q){q.value=value;q.tau=tau;q.time=time}else cache.set(p,{value,tau,time});
}
function invalidate(owner){targets.delete(owner)}
function voiceScratch(layers){let q=anchors.get(layers);if(!q){q={nominal:layers.map(v=>v.nominal),weights:Array(layers.length).fill(0)};anchors.set(layers,q)}return q}
const mulaw=new Float32Array(256),law=Math.log(256);for(let i=0;i<256;i++){const v=(i-128)/127;mulaw[i]=Math.sign(v)*Math.expm1(law*Math.abs(v))/255}
function decodeMulaw(bytes,d){for(let i=0;i<bytes.length;i++)d[i]=mulaw[bytes.charCodeAt(i)]}
const imaTables=new WeakMap();function decodeIma(bytes,d,n,steps,adj){
let table=imaTables.get(steps);if(!table){const delta=new Int32Array(89*16),next=new Uint8Array(89*16);
for(let j=0;j<89;j++)for(let v=0;v<16;v++){const s=steps[j],q=(s>>3)+(v&4?s:0)+(v&2?s>>1:0)+(v&1?s>>2:0),k=(j<<4)|v;delta[k]=v&8?-q:q;next[k]=Math.max(0,Math.min(88,j+adj[v&7]))}table={delta,next};imaTables.set(steps,table)}
let p=bytes.charCodeAt(0)|(bytes.charCodeAt(1)<<8),j=bytes.charCodeAt(2);if(p>=32768)p-=65536;d[0]=p/32768;
if(j>88||!Number.isInteger(j)||bytes.length<3+Math.ceil((n-1)/2))return false;
for(let i=1;i<n;i++){const raw=bytes.charCodeAt(3+((i-1)>>1)),v=((i-1)&1?raw>>4:raw)&15,k=(j<<4)|v,x=p+table.delta[k];p=x>32767?32767:x< -32768?-32768:x;j=table.next[k];d[i]=p/32768}
return true
}
function pulse(profile,key,load,rate=24000,cycles=32){
const [count,pattern,body,attack,shine,low,high]=profile,cycle=rate*.05,N=Math.round(cycle*cycles),data=new Float32Array(N);
let seed=23+key.split('').reduce((n,c)=>n+c.charCodeAt(0),0);
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const rotary=key==='b13',v8=key==='ls3',flat=key==='flat930',dt=1/rate,tail=(load?.024:.019)*(rotary?.70:body),n=Math.ceil(rate*tail);
const tm=new Float64Array(n),press=new Float64Array(n),ringD=new Float64Array(n),brightD=new Float64Array(n),fizzD=new Float64Array(n);
for(let q=0;q<n;q++){const t=tm[q]=q*dt,edge=1-Math.exp(-t*(load?3100:1900)*attack);press[q]=(Math.exp(-t/(.0036*body))-Math.exp(-t/.00030))*edge;ringD[q]=Math.exp(-t/(.0082*body));brightD[q]=Math.exp(-t/(.0029*shine));fizzD[q]=Math.exp(-t/.0016)}
for(let j=0;j<cycles;j++){
const group=.97+.06*rand();
for(let k=0;k<count;k++){
const shift=(rand()-.5)*(rotary?.00014:load?.00022:.00036)+(v8?(k%2?-.00050:.00050):flat?(k%2?.00024:-.00024):0);
const start=Math.round((j*cycle+(k+.0)*cycle/count)+shift*rate),amp=pattern[k]*group*(.94+.12*rand())*(load?1:.8);
const lfo=low*(.95+.10*rand()),hfo=high*(.94+.12*rand());
for(let q=0;q<n;q++){
const t=tm[q],pressure=press[q],ring=Math.sin(2*Math.PI*lfo*t)*ringD[q],bright=Math.sin(2*Math.PI*hfo*t+.12)*brightD[q],fizz=(rand()*2-1)*fizzD[q]*.12*shine;
const v=(pressure*(load?.92:.69)+ring*(load?.48:.40)+bright*(load?.32:.20)*shine+fizz)*amp;
data[(start+q+N)%N]+=v;
}
}
}
let mean=0;for(const x of data)mean+=x/N;let rms=0;for(let i=0;i<N;i++){data[i]-=mean;rms+=data[i]*data[i]/N}
const gain=.235/Math.max(.03,Math.sqrt(rms));for(let i=0;i<N;i++)data[i]=Math.tanh(data[i]*gain*1.6)*.77;
return data
}
function number(slot,v){let a=hud.get(slot);if(!a||!Object.is(a.value,v)){a={value:v,text:v.toLocaleString('ru')};hud.set(slot,a)}return a.text}
const neoCache=new WeakMap();function neoHud(el,M,visible,len,clamp){
visible=!!visible;if(el.hidden===visible)el.hidden=!visible;if(!visible)return;
let q=neoCache.get(el);if(!q){q={s:el.querySelector('span'),p:el.querySelector('b'),k:el.querySelector('i')};neoCache.set(el,q)}
const n=phase[M.phase]||'',txt=M.phase==='follow'?Math.floor(100*clamp(M.progress/len,0,1))+'% круга · дрифт '+Math.floor(100*clamp(M.drift/(len*.16),0,1))+'%':M.phase==='exit'?'Остановись рядом с машиной':'NEO PROJECT',width=(100*clamp(M.progress/len,0,1))+'%';
if(q.s.textContent!==n)q.s.textContent=n;if(q.p.textContent!==txt)q.p.textContent=txt;if(q.width!==width){q.k.style.width=width;q.width=width}
}
const effects=['impact-light-0','impact-light-1','impact-light-2','impact-medium-0','impact-medium-1','impact-medium-2','impact-heavy-0','impact-heavy-1','impact-heavy-2','glass','scrape','tirepop200','turbo-bov'];
async function warm(audio,map,yieldTask=()=>new Promise(r=>setTimeout(r,0)),now=()=>performance.now()){
const r=audio.live198;if(!r||audio.muted)return;let deadline=now()+5;
try{
for(const id of effects){if(audio.live198!==r)return;r.get(id);if(now()>deadline){await yieldTask();deadline=now()+5}}
if(map==='wangan'&&typeof audio.passEntry224==='function')for(const key of ['diesel4','diesel6','boxer4','vfr4','a4ge16']){if(audio.live198!==r)return;if(!audio.npcCache186?.has(key))audio.passEntry224(key);if(now()>deadline){await yieldTask();deadline=now()+5}}
}catch(error){console.warn('Audio prewarm skipped',error)}
}
root.DKAudioPerf224={set,invalidate,voiceScratch,decodeMulaw,decodeIma,pulse,number,neoHud,warm};
})(typeof globalThis==='undefined'?this:globalThis);
