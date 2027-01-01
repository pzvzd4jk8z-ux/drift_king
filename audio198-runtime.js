
(function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const steps=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],adj=[-1,-1,-1,-1,2,4,6,8];
function decode(row,c){
const [n,codec,data]=row,r=atob(data),b=c.createBuffer(1,n,24000),d=b.getChannelData(0);
if(codec==='pcm'){for(let i=0;i<n;i++){let p=r.charCodeAt(2*i)|(r.charCodeAt(2*i+1)<<8);d[i]=(p>=32768?p-65536:p)/32768}return b}
if(globalThis.DKAudioPerf224?.decodeIma(r,d,n,steps,adj))return b;
let p=r.charCodeAt(0)|(r.charCodeAt(1)<<8),j=r.charCodeAt(2);if(p>=32768)p-=65536;d[0]=p/32768;
for(let i=1;i<n;i++){const raw=r.charCodeAt(3+((i-1)>>1)),v=((i-1)&1?raw>>4:raw)&15,s=steps[j];let q=(s>>3)+(v&4?s:0)+(v&2?s>>1:0)+(v&1?s>>2:0);p=clamp(p+(v&8?-q:q),-32768,32767);j=clamp(j+adj[v&7],0,88);d[i]=p/32768}
return b
}
function weights(key,r,anchors,redline,out=null){
const a=anchors,ws=out||a.map(()=>0);if(out)ws.fill(0);if(!a.length)return ws;
if(r<=a[0]){ws[0]=1;return ws}if(r>=a.at(-1)){ws[ws.length-1]=1;return ws}
let i=0;while(i<a.length-2&&r>a[i+1])i++;
const t=clamp((r-a[i])/(a[i+1]-a[i]),0,1),q=r<4200&&['jz1','jz2','jz3','a4ge16','a4ge','ls3'].includes(key)?clamp((t-.30)/.40,0,1):t,u=q*q*(3-2*q);
if(['a4ge16','a4ge'].includes(key)||r>redline*.72){const aa=Math.cos(u*Math.PI/2),bb=Math.sin(u*Math.PI/2),scale=Math.min(1,1.10/(aa+bb));ws[i]=aa*scale;ws[i+1]=bb*scale}else{ws[i]=1-u;ws[i+1]=u}
return ws
}
function stage(exh){return exh>=3?3:exh>=1?2:0}
function mix(mode,load,open249=false){return mode===2&&open249?{gain:.73,lp:7400,loc:-2.7,hi:-1.3,bay:2.4}:mode===2?{gain:.43,lp:1850,loc:-2.2,hi:-6.6,bay:2.7}:mode===1?{gain:.70,lp:7800,loc:-4.8,hi:1.9,bay:2.4}:{gain:1,lp:11800,loc:0,hi:0,bay:0}}
function tier(dv,mass=1400){const energy=dv*Math.pow(clamp(mass/1400,.42,5),.13);return dv<16?'light':energy<45?'medium':'heavy'}
function asset(key){return AUDIO_PROFILES198[key]?key:null}
function attach(a){
const c=a.ctx, make=(type,q=.78)=>{const f=c.createBiquadFilter();f.type=type;f.Q.value=q;return f};
const low=make('lowshelf'),mid=make('peaking'),high=make('highshelf'),trim=c.createGain(),loc=make('lowshelf'),presence=make('peaking'),air=make('highshelf'),lp=make('lowpass',.707),gain=c.createGain(),duck=c.createGain();
low.connect(mid);mid.connect(high);high.connect(trim);trim.connect(loc);loc.connect(presence);presence.connect(air);air.connect(lp);lp.connect(gain);gain.connect(duck);duck.connect(a.master);
loc.frequency.value=205;presence.frequency.value=670;air.frequency.value=2600;gain.gain.value=0;duck.gain.value=1;
const r=a.live198={low,mid,high,trim,loc,presence,air,lp,gain,duck,cache:new Map(),ones:new Set(),boost:0,lastFx:new Map(),input:low};
r.get=id=>{let b=r.cache.get(id);if(b){r.cache.delete(id);r.cache.set(id,b);return b}const row=AUDIO_BANK198[id];if(!row)return null;b=decode(row,c);r.cache.set(id,b);if(r.cache.size>48)r.cache.delete(r.cache.keys().next().value);return b};
r.bank=key=>(AUDIO_ENGINES198[key]||[]).map(([nominal,rpm,id])=>({nominal,rpm,buffer:r.get(id)}));
r.stopOne=()=>{for(const n of r.ones){try{n.stop()}catch{}}r.ones.clear()};
r.play=(id,volume=1,pan=0,delay=0,cutoff=11000,rate=1)=>{
if(a.muted||volume<=0||r.ones.size>=16)return false;
const b=r.get(id);if(!b)return false;
const s=c.createBufferSource(),g=c.createGain(),f=make('lowpass',.707);s.buffer=b;s.playbackRate.value=rate;g.gain.value=volume;f.frequency.value=cutoff;s.connect(f);f.connect(g);let p=null;
if(c.createStereoPanner){p=c.createStereoPanner();p.pan.value=clamp(pan,-.88,.88);g.connect(p);p.connect(a.master)}else g.connect(a.master);
r.ones.add(s);s.onended=()=>{r.ones.delete(s);s.disconnect();g.disconnect();f.disconnect();p?.disconnect()};s.start(c.currentTime+delay);return true
};
r.loop=(id)=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=r.get(id);s.loop=true;g.gain.value=0;s.connect(g);g.connect(a.master);s.start();return {s,g}};
r.turbo=r.loop('turbo-spool');r.tire=r.loop('tire');r.hiss=r.loop('hiss');r.gravel=r.loop('gravel');if(AUDIO_BANK198.fire200)r.fire=r.loop('fire200');return r
}
function frame(a,key,rpm,thr,slip,redline,exh,mode,forced,boost,seized,speed,leaking,loose=0,open249=false){
const r=a.live198,c=a.ctx,t=c.currentTime,perf=globalThis.DKAudioPerf224,set=(q,v,d=.065)=>perf?perf.set(a,q,v,t,d):q.setTargetAtTime(v,t,d),rec=!!a.voice?.recorded198,load=clamp(thr,0,1),ratio=rpm/redline,st=DKStages.tone(key,stage(exh),load,ratio),m=mix(mode,load,open249);
set(r.tire.g.gain,a.muted?0:clamp((slip-.18)*.33,0,.24)*clamp(speed/4,0,1)*(1-clamp(loose,0,1)),.08);
set(r.gravel.g.gain,a.muted?0:clamp(loose,0,1)*clamp(speed/12,0,1)*(.08+.18*clamp(slip,0,1)),.12);
set(r.tire.s.playbackRate,.82+clamp(slip,0,1)*.23,.12);
set(r.hiss.g.gain,leaking&&!a.muted?.065:0,.12);
if(!rec){set(r.gain.gain,0,.055);set(r.turbo.g.gain,0,.06);return}
const layers=a.voice.layers,q=perf?.voiceScratch(layers),ws=weights(key,rpm,q?q.nominal:layers.map(v=>v.nominal),redline,q?.weights);
for(let i=0;i<a.voice.layers.length;i++){const v=a.voice.layers[i];set(v.s.playbackRate,clamp(rpm/v.base,.12,10),.025);set(v.g.gain,ws[i]*(.23+.77*load+.12*(1-load)*clamp((ratio-.65)/.18,0,1))*(key==='jz3'?1.10:1),.043)}
set(r.low.frequency,st.bass);set(r.low.gain,st.lo);set(r.mid.frequency,st.mid);set(r.mid.gain,st.body);set(r.high.frequency,st.air);set(r.high.gain,st.hi);set(r.trim.gain,st.gain);set(r.loc.gain,m.loc);set(r.presence.gain,m.bay);set(r.air.gain,m.hi);set(r.lp.frequency,m.lp);
set(r.gain.gain,seized?0:.62*m.gain,.05);
const jz=['jz1','jz2','jz3'].includes(key),target=forced&&!seized?(jz?clamp((rpm-2450)/2300,0,1):clamp((ratio-.26)/.46,0,1))*load:0;
r.boost+=(target-r.boost)*.075;
const sg=jz&&rpm<4000?.10+.12*clamp((rpm-3000)/1000,0,1):.22;
set(r.turbo.g.gain,sg*r.boost*r.boost*(key==='jz1'?.62:1)*st.spool*(mode===2?(open249?.85:.52):1),.08);
set(r.turbo.s.playbackRate,.75+.48*r.boost+.07*ratio,.12);
if(forced&&r.lastPedal>.58&&load<.23&&r.boost>.22&&r.lastLift!==undefined&&t-r.lastLift>.45){r.lastLift=t;r.play('turbo-bov',.075*st.bov*(mode===2?(open249?.85:.52):1),0,.012,mode===2?(open249?7600:1800):11000)}
r.lastPedal=load;r.lastLift??=-10
}
root.DKAudio198={decode,weights,mix,stage,tier,asset,attach,frame};
})(globalThis);
