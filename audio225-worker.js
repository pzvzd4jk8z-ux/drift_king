
'use strict';
const MOTOR_SOUND186=Object.freeze({
sr20:[4,[1,.87,.96,.91],.84,1.30,1.05, 480,950,.82],
jz1:[6,[1,.93,.87,1,.92,.89],1.09,.90,.80, 310,710,.85],
jz2:[6,[1,.81,.94,.87,1,.88],1.22,.75,.70, 260,620,.88],
jz3:[6,[1,.79,.96,.85,1,.85],1.33,.68,.66, 225,550,.95],
rb26:[6,[1,.95,.77,1,.88,.95],.90,1.18,1.26, 390,1100,.91],
b13:[4,[1,.97,.99,.96],.62,.63,1.66, 560,1450,1.0],
flat930:[6,[1,.73,1,.84,.97,.82],1.18,1.02,1.10, 290,810,.95],
vq35:[6,[1,.80,.95,.76,1,.86],1.13,1.05,.94, 355,840,.93],
a4ge16:[4,[1,.89,.97,.88],.69,1.07,1.15, 450,1320,.58],
a4ge:[4,[1,.96,.92,.96],.66,1.16,1.31, 530,1550,.60],
f20c:[4,[1,.97,.99,.95],.57,1.23,1.46, 630,1730,.63],
ls3:[8,[1,.55,.88,.58,.96,.70,.85,.66],1.48,.65,.76, 195,510,1.0]
});
const TRAFFIC_SOUND186=Object.freeze({
diesel4:[4,[1,.86,.97,.88],1.3,1.8,.72,210,630,.92],
diesel6:[6,[1,.77,.91,.85,1,.89],1.6,1.9,.55,145,410,.9],
boxer4:[4,[1,.64,.92,.72],1.11,1.12,.96,280,840,.74],
vfr4:[4,[1,.93,.87,1],.62,1.07,1.5,600,1590,.71]
});
const soundClamp186=(x,l,h)=>Math.max(l,Math.min(h,x));
function enginePulse186(key,load,rate=24000,cycles=32){
const p=MOTOR_SOUND186[key]||TRAFFIC_SOUND186[key]||MOTOR_SOUND186.sr20;
if(globalThis.DKAudioPerf224)return DKAudioPerf224.pulse(p,key,load,rate,cycles);
const [count,pattern,body,attack,shine,low,high]=p;
const cycle=rate*.05,N=Math.round(cycle*cycles),data=new Float32Array(N);
let seed=23+key.split('').reduce((n,c)=>n+c.charCodeAt(0),0);
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const rotary=key==='b13',v8=key==='ls3',flat=key==='flat930',dt=1/rate;
for(let j=0;j<cycles;j++){
const group=.97+.06*rand();
for(let k=0;k<count;k++){
const shift=(rand()-.5)*(rotary?.00014:load?.00022:.00036)+(v8?(k%2?-.00050:.00050):flat?(k%2?.00024:-.00024):0);
const start=Math.round((j*cycle+(k+.0)*cycle/count)+shift*rate),amp=pattern[k]*group*(.94+.12*rand())*(load?1:.8);
const lfo=low*(.95+.10*rand()),hfo=high*(.94+.12*rand());
const tail=(load?.024:.019)*(rotary?.70:body);
for(let q=0;q<rate*tail;q++){
const t=q*dt,edge=1-Math.exp(-t*(load?3100:1900)*attack);
const pressure=(Math.exp(-t/(.0036*body))-Math.exp(-t/.00030))*edge;
const ring=Math.sin(2*Math.PI*lfo*t)*Math.exp(-t/(.0082*body));
const bright=Math.sin(2*Math.PI*hfo*t+.12)*Math.exp(-t/(.0029*shine));
const fizz=(rand()*2-1)*Math.exp(-t/.0016)*.12*shine;
const v=(pressure*(load?.92:.69)+ring*(load?.48:.40)+bright*(load?.32:.20)*shine+fizz)*amp;
data[(start+q+N)%N]+=v
}
}
}
let mean=0;for(const x of data)mean+=x/N;let rms=0;for(let i=0;i<N;i++){data[i]-=mean;rms+=data[i]*data[i]/N}
const gain=.235/Math.max(.03,Math.sqrt(rms));for(let i=0;i<N;i++)data[i]=Math.tanh(data[i]*gain*1.6)*.77;
return data
}
const BANK_RATE187=16000;
function decodeBank187(key,c,anchor=null){
const bank=typeof ENGINE_BANK187!=='undefined'&&ENGINE_BANK187[key];if(!bank)return null;
const entries=anchor===null?bank:[bank[Math.max(0,Math.min(bank.length-1,anchor))]];
return entries.map(([r,cycles,encoded])=>{
const bytes=atob(encoded),b=c.createBuffer(1,bytes.length,BANK_RATE187),d=b.getChannelData(0),law=Math.log(256);
if(globalThis.DKAudioPerf224)DKAudioPerf224.decodeMulaw(bytes,d);else for(let i=0;i<bytes.length;i++){const v=(bytes.charCodeAt(i)-128)/127;d[i]=Math.sign(v)*Math.expm1(law*Math.abs(v))/255}
return {buffer:b,rpm:cycles*120*BANK_RATE187/bytes.length,nominal:r}
})
}
function smooth189(x,hz,sr){
const n=x.length,k=1-Math.exp(-2*Math.PI*hz/sr),out=new Float32Array(n);let z=x[n-1];
for(let i=-Math.min(n,256);i<n;i++){z+=k*(x[(i+n)%n]-z);if(i>=0)out[i]=z}
z=out[0];for(let i=n+255;i>=0;i--){z+=k*(out[i%n]-z);if(i<n)out[i]=z}return out
}
function rms189(x){let sum=0;for(const v of x)sum+=v*v;return Math.sqrt(sum/x.length)}
function normalize189(x,target){
let dc=0;for(const v of x)dc+=v/x.length;for(let i=0;i<x.length;i++)x[i]-=dc;
const g=target/Math.max(.0001,rms189(x));for(let i=0;i<x.length;i++)x[i]=.87*Math.tanh(x[i]*g/.87);return x
}
const BAY189=Object.freeze({
sr20:[.92,940,.58,.18,.84],jz1:[1.12,790,.60,.17,.93],jz2:[1.16,720,.58,.16,1.03],jz3:[1.23,680,.57,.16,1.09],
rb26:[1.02,1150,.68,.20,.88],b13:[.70,1180,.79,.055,.83],flat930:[1.17,1050,.61,.23,.95],
vq35:[1.06,985,.68,.17,.88],a4ge16:[.81,1220,.76,.26,.68],a4ge:[.78,1375,.80,.24,.70],
f20c:[.73,1480,.84,.29,.66],ls3:[1.36,725,.52,.18,1.12]
});
function seed189(key,rpm){let x=Math.round(rpm)*2654435761>>>0;for(const k of key)x=(Math.imul(x,31)+k.charCodeAt(0))>>>0;return ()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296)*2-1}
function tailUpper189(raw,key,rpm,sr){
if(rpm<3500)return raw;
const n=raw.length,p=MOTOR_SOUND186[key]||MOTOR_SOUND186.sr20,m=BAY189[key]||BAY189.sr20,count=p[0],cycle=Math.round(n*rpm/(120*sr)),fire=rpm*count/120;
const low=smooth189(raw,fire*1.35+55,sr),mid=smooth189(raw,Math.max(950,fire*2.7),sr);
const rng=seed189(key,rpm),noise=new Float32Array(n);
for(let i=0;i<n;i++)noise[i]=rng();
const nlo=smooth189(noise,190,sr),nhi=smooth189(noise,Math.min(1020,fire*1.6+320),sr);
for(let i=0;i<n;i++)noise[i]=nhi[i]-nlo[i];
const nr=Math.max(.015,rms189(noise)),out=new Float32Array(n),rr=rms189(raw),bright=m[2];
for(let i=0;i<n;i++){
const phase=i/n*cycle,angle=phase*count*2*Math.PI;
const breath=1+.09*Math.sin(2*Math.PI*i/n*3+.4)+.065*Math.sin(2*Math.PI*i/n*7+1.4);
const gate=.74+.26*Math.cos(angle+.65);
out[i]=(low[i]*1.12+(mid[i]-low[i])*(.90+bright*.15)+(raw[i]-mid[i])*(.27+bright*.11))*breath+noise[i]/nr*rr*(.23+bright*.075)*gate;
}
return normalize189(out,rr*1.08)
}
function engineBay189(raw,key,rpm,sr){
const n=raw.length,p=MOTOR_SOUND186[key]||MOTOR_SOUND186.sr20,m=BAY189[key]||BAY189.sr20,[count,pattern]=p,cycle=Math.round(n*rpm/(120*sr)),interval=120/(rpm*count),rng=seed189(key,rpm+421);
const lo=smooth189(raw,140,sr),hi=smooth189(raw,Math.min(3600,1100+rpm*.34),sr),noise=new Float32Array(n),out=new Float32Array(n);
for(let i=0;i<n;i++)noise[i]=rng();
const nu=smooth189(noise,Math.min(3200,900+rpm*.32),sr),nl=smooth189(noise,420,sr);
const rotary=key==='b13',vtec=key==='f20c'?soundClamp186((rpm-5000)/1800,0,1):key==='a4ge'?soundClamp186((rpm-4800)/1800,0,1)*.52:0;
for(let i=0;i<n;i++){
const f=i/n*cycle*count,k=Math.floor(f),part=f-k,dt=part*interval,a=pattern[k%count];
const gas=(Math.exp(-dt/(.0026*m[0]))-Math.exp(-dt/.00038))*a;
const body=Math.sin(part*2*Math.PI+.35)*(.44+.10*m[4])+Math.sin(part*4*Math.PI-.24)*(.15+.10*m[2]);
const valve=rotary?0:m[3]*Math.sin(dt*2*Math.PI*m[1]+.1)*Math.exp(-dt/.00135)*Math.sin(Math.PI*Math.min(1,part*3));
const breath=(nu[i]-nl[i])*(.63+.23*vtec)*(.72+.28*Math.sin(part*2*Math.PI+.5));
const pressure=(gas*.65+body+valve)*(.94+.06*Math.sin(2*Math.PI*i/n*5));
out[i]=pressure*.48+(hi[i]-lo[i]*(.52-.14*m[4]))*.82+breath*.45;
}
return normalize189(out,.32)
}
function prepared189(key,c,buffers){
const sr=buffers.real187?BANK_RATE187:24000,make=(data)=>{const b=c.createBuffer(1,data.length,sr);b.getChannelData(0).set(data);return b};
const exhaust=[],engine=[];
for(const a of buffers){const raw=a.buffer.getChannelData(0),upper=a.nominal>=3500;
exhaust.push({...a,buffer:upper?make(tailUpper189(raw,key,a.rpm,sr)):a.buffer});
engine.push({...a,buffer:make(engineBay189(raw,key,a.rpm,sr))});
}
return {exhaust,engine}
}
function phase191(x,cycles,count){
const angle=2*Math.PI*cycles*count/x.length,cs=Math.cos(angle),sn=Math.sin(angle);let c=1,z=0,re=0,im=0;
for(let i=0;i<x.length;i++){re+=x[i]*c;im-=x[i]*z;const t=c*cs-z*sn;z=z*cs+c*sn;c=t}
return Math.atan2(im,re)
}
function sampleCycle191(x,i){
const n=x.length,w=((i%n)+n)%n,j=Math.floor(w),f=w-j;
return x[j]*(1-f)+x[(j+1)%n]*f
}
function ungrain191(x,key,rpm,sr,ref,bay=false){
const n=x.length,count=(MOTOR_SOUND186[key]||MOTOR_SOUND186.sr20)[0],cycles=Math.round(n*rpm/(120*sr)),cycle=n/cycles;
const phi=phase191(x,cycles,count),delta=Math.atan2(Math.sin(ref-phi),Math.cos(ref-phi))*cycle/(2*Math.PI*count);
const repeats=3,N=n*repeats,out=new Float32Array(N),rng=seed189(key+(bay?'bay':'tail'),rpm+191);
const shiftA=Math.max(1,Math.floor(cycles*.37))*cycle,shiftB=Math.max(1,Math.floor(cycles*.71))*cycle;
const shifted=(offset)=>{const y=new Float32Array(n),off=((offset%n)+n)%n;let j=Math.floor(off),f=off-j;
for(let i=0;i<n;i++){let k=j+1;if(k===n)k=0;y[i]=x[j]+(x[k]-x[j])*f;j=k}return y};
const A=shifted(delta),B=shifted(delta+shiftA),C=shifted(delta+shiftB);
const countCtl=11,ctl=[],ctl2=[];for(let i=0;i<countCtl;i++){ctl.push(.18+.16*(rng()+1));ctl2.push(.30+.18*(rng()+1))}ctl.push(ctl[0]);ctl2.push(ctl2[0]);
let ss=0,j=0;
for(let seg=0;seg<countCtl;seg++){const begin=Math.round(N*seg/countCtl),end=Math.round(N*(seg+1)/countCtl),k=1/Math.max(1,end-begin),m=ctl[seg],dm=ctl[seg+1]-m,h=ctl2[seg],dh=ctl2[seg+1]-h;
for(let i=begin;i<end;i++){const f=(i-begin)*k,t=f*f*(3-2*f),mix=m+dm*t,mix2=h+dh*t,v=A[j]*(1-mix)+mix*(B[j]*(1-mix2)+C[j]*mix2);out[i]=v;ss+=v*v/N;if(++j===n)j=0}
}
const gain=Math.min(1.13,rms189(x)/Math.max(.0001,Math.sqrt(ss)));
for(let i=0;i<N;i++){const z=out[i]*gain;out[i]=z<-.86?-.86:z>.86?.86:z}
return out
}
function prepared191(key,c,buffers){
const old=prepared189(key,c,buffers),sr=buffers.real187?BANK_RATE187:24000,count=(MOTOR_SOUND186[key]||MOTOR_SOUND186.sr20)[0];
const process=(list,bay)=>{const f=list[0],x=f.buffer.getChannelData(0),cy=Math.round(x.length*f.rpm/(120*sr)),ref=phase191(x,cy,count);
return list.map(a=>{if(a.nominal<3500&&!bay)return a;
const d=ungrain191(a.buffer.getChannelData(0),key,a.rpm,sr,ref,bay),b=c.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);return {...a,buffer:b}})};
return {exhaust:process(old.exhaust,false),engine:process(old.engine,true)}
}
const TAIL197=Object.freeze({sr20:[1.65,1.42],jz1:[1.80,1.15],jz2:[1.86,1.12],jz3:[2.02,1.04],rb26:[1.42,1.66],flat930:[1.58,1.47],vq35:[1.48,1.62],a4ge16:[1.32,1.69],a4ge:[1.27,1.81],f20c:[1.24,1.95],ls3:[2.04,1.01],b13:[1.25,1.82]});
function tailDetail197(raw,old,key,rpm,sr,ref){
const high=rpm>=3500,a=high?ungrain191(raw,key,rpm,sr,ref):raw,n=old.length,[body,edge]=TAIL197[key]||TAIL197.sr20;
const sub=smooth189(old,145,sr),low=smooth189(old,450,sr),mid=smooth189(a,480,sr),open=smooth189(a,3300,sr),base=smooth189(a,1450,sr);
const out=new Float32Array(n),load=high?1:.59;
for(let i=0;i<n;i++){
const sourceMid=base[i]-mid[i],sourceTop=open[i]-base[i],tip=a[i]-open[i];
out[i]=old[i]+(low[i]-sub[i])*(body-1)*.92+sub[i]*.095+load*edge*(1.34*sourceMid+1.98*sourceTop+.68*tip);
}
const rr=rms189(old),nr=rms189(out),gain=Math.min(1.02,rr*1.16/Math.max(.0001,nr));
for(let i=0;i<n;i++){const v=out[i]*gain,ab=Math.abs(v);out[i]=ab<=.76?v:Math.sign(v)*(.76+.18*Math.tanh((ab-.76)/.18))}
return out;
}
function decodeRotor197(c){
if(typeof ROTOR_BANK197==='undefined')return null;
return ROTOR_BANK197.map(([nominal,cycles,n,encoded])=>{
const r=atob(encoded),b=c.createBuffer(1,n,BANK_RATE187),d=b.getChannelData(0);
let pred=r.charCodeAt(0)|(r.charCodeAt(1)<<8),index=r.charCodeAt(2);if(pred&32768)pred-=65536;d[0]=pred/32768;
for(let j=1;j<n;j++){const v=r.charCodeAt(3+((j-1)>>1)),code=((j-1)&1?v>>4:v)&15,step=POP_STEPS192[index];let diff=step>>3;
if(code&4)diff+=step;if(code&2)diff+=step>>1;if(code&1)diff+=step>>2;
pred=soundClamp186(pred+(code&8?-diff:diff),-32768,32767);index=soundClamp186(index+POP_ADJ192[code&7],0,88);d[j]=pred/32768;
}
return {buffer:b,rpm:cycles*120*BANK_RATE187/n,nominal};
});
}
function prepared197(key,c,buffers){
const old=prepared191(key,c,buffers),sr=buffers.real187?BANK_RATE187:24000;
if(key==='b13'&&buffers.real187){const real=decodeRotor197(c);if(real)return {exhaust:real,engine:old.engine}}
const f=buffers[0],x=f.buffer.getChannelData(0),cy=Math.round(x.length*f.rpm/(120*sr)),ref=phase191(x,cy,(MOTOR_SOUND186[key]||MOTOR_SOUND186.sr20)[0]);
const exhaust=old.exhaust.map((a,i)=>{const d=tailDetail197(buffers[i].buffer.getChannelData(0),a.buffer.getChannelData(0),key,a.rpm,sr,ref),b=c.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);return {...a,buffer:b}});
return {exhaust,engine:old.engine};
}
self.onmessage=({data})=>{try{const {key,variant,rows,real}=data;if(!Array.isArray(rows)||!rows.length||rows.length>20)throw Error('invalid legacy audio buffers');const ctx={createBuffer(ch,n,sr){const d=new Float32Array(n);return{sampleRate:sr,getChannelData(){return d}}}},buffers=rows.map(({nominal,rpm,sampleRate,pcm})=>{if(!(pcm instanceof Float32Array)||!Number.isFinite(rpm)||!Number.isFinite(nominal)||!Number.isFinite(sampleRate))throw Error('invalid legacy buffer');return{nominal,rpm,buffer:{sampleRate,getChannelData(){return pcm}}}});buffers.real187=!!real;const pair=variant==='197'?prepared197(key,ctx,buffers):variant==='191'?prepared191(key,ctx,buffers):prepared189(key,ctx,buffers),result={},transfer=new Set();for(const kind of ['exhaust','engine'])result[kind]=pair[kind].map(({nominal,rpm,buffer})=>{const pcm=buffer.getChannelData(0);transfer.add(pcm.buffer);return{nominal,rpm,sampleRate:buffer.sampleRate,pcm}});self.postMessage({ok:true,pair:result},[...transfer])}catch(e){self.postMessage({ok:false,error:String(e?.message||e)})}};
