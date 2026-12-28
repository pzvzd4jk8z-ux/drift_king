// ---------- звук · combustion pulse synthesis V186 ----------
// Original synthesized vehicle SFX, not music or a recording. Each voice is
// a combustion cycle with cylinder count, exhaust-pulse spacing, resonant
// pipe/body modes and mechanical texture. A pair of phase-locked loops
// represents closed throttle and loaded combustion; RPM drives both.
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
 const p=MOTOR_SOUND186[key]||TRAFFIC_SOUND186[key]||MOTOR_SOUND186.sr20,[count,pattern,body,attack,shine,low,high]=p;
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
    // pressure front + exhaust resonances, then a short alternating gas/metallic ring.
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
  for(let i=0;i<bytes.length;i++){const v=(bytes.charCodeAt(i)-128)/127;d[i]=Math.sign(v)*Math.expm1(law*Math.abs(v))/255}
  return {buffer:b,rpm:cycles*120*BANK_RATE187/bytes.length,nominal:r}
 })
}
// V189: engine bay and tailpipe have separate pressure paths, but originate
// from the same 720-degree clock. Keep original approved low-rpm tailpipe.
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
 // The old upper range was dominated by narrow periodic harmonics. Keep
 // the pressure fundamental/identifying firing order and reduce the thin
 // upper overtone comb. Add cyclic gas texture rather than a new pitch.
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
  // Short pressure front and distinct, damped mechanical/induction response;
  // no valve train on the rotary. Preserve reference texture in the mix.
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
 // Resample each phase-locked source only once. The longer blend uses
 // inexpensive, irregular smoothly interpolated weights, no per-sample
 // transcendental math or modulo in the main loop.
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
 // Keep the accepted lower exterior anchors exactly. Align and lengthen
 // upper-range exhaust and bay material, so RPM interpolation is smoother.
 const process=(list,bay)=>{const f=list[0],x=f.buffer.getChannelData(0),cy=Math.round(x.length*f.rpm/(120*sr)),ref=phase191(x,cy,count);
  return list.map(a=>{if(a.nominal<3500&&!bay)return a;
   const d=ungrain191(a.buffer.getChannelData(0),key,a.rpm,sr,ref,bay),b=c.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);return {...a,buffer:b}})};
 return {exhaust:process(old.exhaust,false),engine:process(old.engine,true)}
}
// V197: real external rotary recording; all other families restore the
// pressure-front detail lost in the earlier upper-range smoothing.
const TAIL197=Object.freeze({sr20:[1.65,1.42],jz1:[1.80,1.15],jz2:[1.86,1.12],jz3:[2.02,1.04],rb26:[1.42,1.66],flat930:[1.58,1.47],vq35:[1.48,1.62],a4ge16:[1.32,1.69],a4ge:[1.27,1.81],f20c:[1.24,1.95],ls3:[2.04,1.01],b13:[1.25,1.82]});
function tailDetail197(raw,old,key,rpm,sr,ref){
 const high=rpm>=3500,a=high?ungrain191(raw,key,rpm,sr,ref):raw,n=old.length,[body,edge]=TAIL197[key]||TAIL197.sr20;
 const sub=smooth189(old,145,sr),low=smooth189(old,450,sr),mid=smooth189(a,480,sr),open=smooth189(a,3300,sr),base=smooth189(a,1450,sr);
 const out=new Float32Array(n),load=high?1:.59;
 for(let i=0;i<n;i++){
  // The old stabilized pressure and the original family-specific harmonic
  // fronts occupy separate bands. Avoid a broadband gain or white fizz.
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
function cameraMix189(key,rpm,thr,mode,ex,prior=false){
 if(prior)return {tail:1,bay:0,upper:0,body:0,cutoff:1,depth:1,whistle:1,bayHz:1600};
 const u=soundClamp186((rpm-2600)/2900,0,1),high=u*u*(3-2*u),load=soundClamp186(thr,0,1),cab=mode===2,hood=mode===1;
 const m=BAY189[key]||BAY189.sr20;
 return {tail:cab?.10+load*.014:hood?.22:1-high*.06,bay:cab?(1.40+.32*load):hood?1.06+.20*load:high*(.13+.075*load),
  upper:high,body:-high*(2.15+.45*m[2]),cutoff:1+high*.18,depth:1-high*.36,whistle:1-high*.52,bayHz:Math.min(cab?3350:3900,950+rpm*.30+load*480+(key==='f20c'||key==='a4ge'?high*320:0))};
}
// V190 listens at a physical location, rather than equalizing a single
// master engine sound. Tailpipe, engine bay and cabin transmission are
// independent. Cabin attenuation is after the compressor, so AGC cannot
// undo the audible distance / insulation difference.
const CAMERA_TRIM190=Object.freeze({sr20:1.04,jz1:1.08,jz2:1.14,jz3:1.18,rb26:1.06,b13:.76,flat930:1.13,vq35:.98,a4ge16:.94,a4ge:.93,f20c:.80,ls3:1.08});
function perspective190(key,rpm,thr,mode,ex,old=false,solo='',old188=false){
 const base=cameraMix189(key,rpm,thr,mode,ex,old188);
 if(old||old188)return {...base,listener:1,listenerHz:20000,tailHz:20000,pressure:0,bayHz:base.bayHz,engineExtras:1};
 const l=soundClamp186(thr,0,1),e=soundClamp186(ex,0,3),cab=mode===2,hood=mode===1,trim=CAMERA_TRIM190[key]||1;
 // Direct exhaust is much louder than a bare engine from the back.
 let o={...base,tail:cab?.235+.025*l+.14*base.upper:hood?.075:1.11+.17*l,
  bay:cab?(1.05+.24*l)*trim:hood?(1.30+.25*l)*trim:.008+.011*l,
  tailHz:cab?690+110*l:hood?1250+220*l:15000,
  bayHz:cab?Math.min(1420,740+rpm*.10+155*l):hood?Math.min(4400,1350+rpm*.31+450*l):base.bayHz,
  listener:cab?.64:hood?.91:1,listenerHz:cab?1810+180*l:hood?12000:20000,
  // Short, gritty exhaust-pressure transients, not valve/train noise or
  // a generic oscillator. Open pipes become louder under load and tuning.
  pressure:(.10+.32*l+.065*e)*(cab?.24:hood?.13:1),engineExtras:cab?.56:hood?1:.27};
 if(solo==='tail'){o={...perspective190(key,rpm,thr,0,ex,false),bay:0,engineExtras:0}}
 if(solo==='bay'){o={...perspective190(key,rpm,thr,1,ex,false),tail:0,pressure:0}}
 return o
}
const POP_STEPS192=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767];
const POP_ADJ192=[-1,-1,-1,-1,2,4,6,8];
function decodePop192(i,c){
 const row=typeof POP_BANK192!=='undefined'&&POP_BANK192[i];if(!row)return null;
 const [kind,n,encoded]=row,r=atob(encoded),b=c.createBuffer(1,n,24000),d=b.getChannelData(0);
 let pred=r.charCodeAt(0)|(r.charCodeAt(1)<<8),index=r.charCodeAt(2);if(pred&32768)pred-=65536;d[0]=pred/32768;
 for(let j=1;j<n;j++){const v=r.charCodeAt(3+((j-1)>>1)),code=((j-1)&1?v>>4:v)&15,step=POP_STEPS192[index];
  let diff=step>>3;if(code&4)diff+=step;if(code&2)diff+=step>>1;if(code&1)diff+=step>>2;
  pred=soundClamp186(pred+(code&8?-diff:diff),-32768,32767);index=soundClamp186(index+POP_ADJ192[code&7],0,88);d[j]=pred/32768}
 let pk=0;for(const x of d)pk=Math.max(pk,Math.abs(x));if(pk>.92)for(let j=0;j<n;j++)d[j]*=.92/pk;
 return b
}
function popChoice192(key,e,last=-1,random=Math.random){
 const hard=(e.energy??e.loud??.4)>.58||(e.loud??0)>.44,soft=(e.loud??.4)<.31&&!(e.energy>.55);
 const deep=['jz1','jz2','jz3','flat930','ls3','vq35'].includes(key),rotary=key==='b13',na=['a4ge16','a4ge','f20c'].includes(key);
 // These are actual different recorded transients, not a claim that the
 // recording is the exact named model. Adapt selection/pitch to engine.
 const pool=soft?(na?[0,1,7]:deep?[0,1,4,10]:[0,1,2,7]):hard?(deep?[4,6,8,10]:rotary?[3,5,6,8,9]:[2,3,5,6,8,9]):deep?[0,4,8,10]:rotary?[2,3,5,7,9]:[0,2,4,7,9];
 const seed=soundClamp186(e.seed??random(),0,.999999);let at=Math.floor(seed*pool.length);
 if(pool[at]===last)at=(at+1)%pool.length;
 const rate=(key==='ls3'?.83:key==='jz3'?.89:key==='jz1'||key==='jz2'||key==='flat930'?.91:rotary?1.09:na?1.04:key==='rb26'?1.01:.97)*(.96+.08*random());
 return {index:pool[at],rate,soft,hard}
}
function popWave191(key,tone,variant,sr=24000){
 const p=MOTOR_SOUND186[key]||MOTOR_SOUND186.sr20,m=BAY189[key]||BAY189.sr20;
 const n=Math.round(sr*(.16+.027*m[0])),x=new Float32Array(n),rng=seed189(key+'pop'+variant,tone);
 const base=soundClamp186(p[5]*.59,86,216)*(1+.045*variant),ring=soundClamp186(tone*.55,185,920);
 const twopi=2*Math.PI;let low=0,mid=0,hi=0;
 for(let i=0;i<n;i++){
  const t=i/sr,v=rng();low+=.087*(v-low);mid+=.36*(v-mid);hi=v-mid;
  const edge=(1-Math.exp(-t*4800)),hit=Math.exp(-t/.0048),gas=Math.exp(-t/(.024+.008*m[0]));
  const pressure=Math.sin(twopi*base*t+.26)*gas*.58+Math.sin(twopi*ring*t+.1)*Math.exp(-t/.010)*.29;
  const body=(mid-low)*Math.exp(-t/.018)*.62+low*Math.exp(-t/.047)*.74;
  const crack=hi*hit*(.66+.20*m[2]);
  x[i]=edge*(pressure+body+crack);
 }
 let max=0;for(const z of x)max=Math.max(max,Math.abs(z));const gain=.92/Math.max(.001,max);
 for(let i=0;i<n;i++)x[i]=x[i]*gain*Math.min(1,(n-i-1)/(sr*.008));return x
}
function bankMix187(rpm,anchors){
 const weights=anchors.map(()=>0);if(!anchors.length)return weights;
 if(rpm<=anchors[0]){weights[0]=1;return weights}
 const last=anchors.length-1;if(rpm>=anchors[last]){weights[last]=1;return weights}
 for(let i=0;i<last;i++)if(rpm<=anchors[i+1]){const u=(Math.log(rpm)-Math.log(anchors[i]))/(Math.log(anchors[i+1])-Math.log(anchors[i])),k=u*u*(3-2*u);
  // Linear power-conserving phase-aligned crossfade, never two full voices.
  weights[i]=1-k;weights[i+1]=k;return weights}
 return weights
}
function motorParams186(key,t,rpm,thr,boost,speed,shift,limiter,cabin,tunnel,seized){
 const p=MOTOR_SOUND186[key]||MOTOR_SOUND186.sr20,ex=soundClamp186(+t.exh||0,0,3),inlet=soundClamp186(+t.intake||0,0,2),cams=soundClamp186(+t.cams||0,0,2),turb=soundClamp186(+t.turbo||0,0,3);
 const supercharger=!!t.sc86||(key==='vq35'&&turb<=1),forced=supercharger||turb>0||['sr20','jz1','jz2','jz3','rb26','b13','flat930'].includes(key);
 const R=soundClamp186(rpm/2400,.25,4.35),pedal=soundClamp186(thr,0,1),B=soundClamp186(boost,0,1);
 const load=pedal*(shift?.19:1)*(limiter?.72:1),volume=seized?0:(.65+.12*ex)*(cabin?.82:1);
 const vtec=key==='f20c'?soundClamp186((rpm-5500)/850,0,1):key==='a4ge'?soundClamp186((rpm-5000)/1000,0,1)*.45:0;
 const bassFamily=({jz1:1.6,jz2:2.0,jz3:2.3,flat930:1.7,ls3:2.6,sr20:1.3,rb26:1.1,vq35:.8,b13:.1,f20c:-.3,a4ge16:.4,a4ge:.2})[key]||0;
 return {rate:R,coast:(.36-.19*load)*volume,power:(.13+.66*load)*volume,level:seized?0:(.34+.67*load+.055*vtec+.045*soundClamp186(rpm/6500,0,1))*(1+.12*ex)*(cabin?.85:1),
 cutoff:(520+rpm*(.17+.022*ex)+load*(1120+ex*410)+inlet*220+vtec*980)*(cabin?.70:1),
 bass:4.5+bassFamily+ex*.82+load*.75+(cabin?.8:0),res:({jz1:145,jz2:125,jz3:112,flat930:135,ls3:112,sr20:185,rb26:165,vq35:185,b13:235,a4ge16:215,a4ge:218,f20c:245})[key]*(1-.052*ex),
 bite:p[6]*(.88+.09*inlet),resGain:1.2+ex*.35,mechanical:seized?0:(.005+R*.005+cams*.004+inlet*.002)*(cabin?1.25:1),
 whistle:seized||!forced?0:(supercharger?.014:.016)*(B*.78+load*.22)*(1+turb*.18+inlet*.10)*(cabin?.65:1),whistleHz:supercharger?260+rpm*(.22+turb*.017):620+rpm*.09+B*(850+turb*180),hiss:seized||!forced?0:B*(.017+turb*.008+inlet*.005),
 wind:soundClamp186(speed/65,0,1)*.052*(cabin?.31:1),echo:tunnel?.15:0,supercharger,forced}
}
// V188: dry exhaust pressure, low-mid pipe resonance, and short reflected
// sound. The latter is band-limited and stereo, never widening the true bass.
function exhaustMix188(key,p,thr,ex,cabin,old=false){
 const l=soundClamp186(thr,0,1),e=soundClamp186(ex,0,3);
 const family=({sr20:1.0,jz1:1.25,jz2:1.35,jz3:1.45,rb26:1.15,b13:.72,flat930:1.3,vq35:1.15,a4ge16:.82,a4ge:.74,f20c:.68,ls3:1.5})[key]||1;
 if(old)return {bass:p.bass,body:0,bodyHz:330,bassHz:290,level:1,depth:0,room:0,cutoff:p.cutoff,ratio:5,threshold:-16};
 return {bass:p.bass+3.1+family*.65+l*.7+e*.27,
  body:2.7+family*1.3+l*.8+e*.25,bodyHz:320+(p.res-170)*.30,
  bassHz:285+family*14,level:.72,depth:(.23+.065*family+.095*l+.025*e)*(cabin?1.10:1),
  room:(.10+l*.035+e*.013)*(cabin?.46:1),cutoff:p.cutoff*(cabin?.96:.92),
  ratio:3.5,threshold:-13};
}
// V196: retain the V191 long, phase-aligned pressure waves and approved V192
// recorded afterfires. The rear listening position no longer inherits the
// narrow, bass-heavy muffler EQ: open the direct pipe and restore its own
// upper partials, with broad rather than sharp/whistling resonances.
function mixPosition196(key,p,rpm,thr,ex,cam,solo='',flags={}){
 const mode=solo==='tail'?0:solo==='bay'?1:cam;
 const mix=exhaustMix188(key,p,thr,ex,mode===2,!!flags.old188);
 const space=perspective190(key,rpm,thr,cam,ex,!!flags.old189,solo,!!flags.oldVoice188);
 const modern=!flags.old190&&!flags.old189&&!flags.oldVoice188&&!flags.old188;
 const e=soundClamp186(ex,0,3),load=soundClamp186(thr,0,1);
 if(modern){
  const open=mode===2?.35:mode===1?.50:1;
  mix.bass+=open*(1.55+thr*.65+e*.15);mix.body+=open*(1.15+thr*.65);mix.resGain=p.resGain;
  mix.cutoff*=1-space.upper*.065;mix.room*=.78;mix.depth*=1.08;space.pressure*=.72;
  space.whistle*=.83;
 }
 const eq={bite:.65,air:0,airHz:2200,roomHP:235,roomLP:1650};
 if(modern&&mode===0&&!flags.compare192){
  // Leave the low-end fundamentals intact, but stop the shelf and saturators
  // from swallowing the midrange on a phone speaker. Actual engine-family
  // firing partials carry the ring; no additional oscillator or noise.
  mix.cutoff=Math.min(8600,3500+rpm*.54+load*950+e*390);
  space.cutoff=1;
  mix.bass-=2.0+load*.25;
  mix.body-=1.4+load*.35;
  space.tail*=1.15;
  mix.depth*=.83;space.pressure*=.72;
  const bright=(MOTOR_SOUND186[key]||MOTOR_SOUND186.sr20)[4];
  eq.bite=3.0+1.50*load+.28*e+.44*bright;
  eq.air=2.7+1.75*load+.25*e;
  eq.airHz=Math.max(1380,Math.min(2390,p.bite*1.63+550));
  mix.room*=1.22;
  eq.roomHP=310;eq.roomLP=3350;
  if(!flags.compare196&&!flags.compare192){
   // Wider direct outlet; remove artificial parallel saturators that
   // smothered the recorded pressure and make the early reflections audible.
   eq.bite+=1.15+.50*load;eq.air+=1.50;
   mix.cutoff=Math.min(9500,mix.cutoff*1.13);
   mix.bass+=.65;mix.body+=.50;mix.room*=1.24;eq.roomHP=260;eq.roomLP=4400;
   mix.depth*=.81;space.pressure*=.76;
   // At idle one pronounced combustion impulse can otherwise overload
   // mobile speakers; leave extra peak room without squashing high revs.
   const idle=1-soundClamp186((rpm-1000)/1500,0,1);
   mix.threshold-=idle*1.65;
   if(key==='b13'){
    eq.bite+=.80+idle*2.7;eq.air+=.9+idle*3.0;eq.airHz-=idle*360;
    const high=soundClamp186((rpm-4000)/2500,0,1);
    mix.bass+=high*3.5;mix.bassHz+=high*50;mix.body+=high*1.1;
    space.tail*=1.04;
   }
  }
 }
 return {mix,space,eq,mode}
}

function blockedHorn186(c,sim,ps,pl,pv,dt){
 c.hornCool186=Math.max(0,(c.hornCool186||0)-dt);
 const gap=sim.wrap(ps-c.s)-(c.L+4.5)/2,overlap=Math.abs(c.lat-pl.lat)<(c.W+1.9)*.54;
 const blocked=c.alive&&!c.onc&&!c.wreck44&&!c.stun44&&!c.lcT&&overlap&&gap>-.4&&gap<17&&pv<2.8&&c.v<4.2;
 if(!blocked){c.hornWait186=0;return false}
 // A clear adjacent lane should be used, not a gratuitous horn.
 for(const d of [-1,1]){const k=c.lane+d;if(k>=0&&k<=4&&!(c.mass>4000&&k<3)&&sim.free(c,k,c.s,ps,pl,8)) {c.hornWait186=0;return false}}
 c.hornWait186=(c.hornWait186||0)+dt;
 if(c.hornWait186<1.6||c.hornCool186>0)return false;
 c.hornCool186=7.5+c.id%4;c.hornWait186=0;return true
}
const audio={ctx:null,muted:false,voice:null,cache:new Map(),init(){
 if(this.ctx){if(this.ctx.state==='suspended'&&!this.muted)this.ctx.resume().catch(()=>{});return}
 try{
 const c=this.ctx=new (window.AudioContext||window.webkitAudioContext)();
 this.master=c.createGain();this.master.gain.value=this.muted?0:.5;
 const comp=this.comp188=c.createDynamicsCompressor();comp.threshold.value=-13;comp.knee.value=18;comp.ratio.value=3.5;comp.attack.value=.008;comp.release.value=.15;this.master.connect(comp);
 this.listenerLP190=c.createBiquadFilter();this.listenerLP190.type='lowpass';this.listenerLP190.frequency.value=Math.min(20000,c.sampleRate*.45);this.listenerLP190.Q.value=.707;
 this.listenerGain190=c.createGain();this.listenerGain190.gain.value=1;comp.connect(this.listenerLP190);this.listenerLP190.connect(this.listenerGain190);this.listenerGain190.connect(c.destination);
 this.g=c.createGain();this.g.gain.value=0;this.f=c.createBiquadFilter();this.f.type='lowpass';this.f.Q.value=.55;
 this.res=c.createBiquadFilter();this.res.type='peaking';this.res.Q.value=.85;this.bite=c.createBiquadFilter();this.bite.type='peaking';this.bite.Q.value=1.2;this.bite.gain.value=.65;
 this.lowShelf187=c.createBiquadFilter();this.lowShelf187.type='lowshelf';this.lowShelf187.frequency.value=290;this.lowShelf187.gain.value=6;
 this.highpass187=c.createBiquadFilter();this.highpass187.type='highpass';this.highpass187.frequency.value=34;this.highpass187.Q.value=.65;
 this.body188=c.createBiquadFilter();this.body188.type='peaking';this.body188.frequency.value=320;this.body188.Q.value=.82;this.body188.gain.value=0;
 this.airShelf196=c.createBiquadFilter();this.airShelf196.type='highshelf';this.airShelf196.frequency.value=2200;this.airShelf196.gain.value=0;
 this.res.connect(this.bite);this.bite.connect(this.f);this.f.connect(this.lowShelf187);this.lowShelf187.connect(this.body188);this.body188.connect(this.airShelf196);this.airShelf196.connect(this.highpass187);this.tailOcclusion190=c.createBiquadFilter();this.tailOcclusion190.type='lowpass';this.tailOcclusion190.frequency.value=Math.min(20000,c.sampleRate*.45);this.tailOcclusion190.Q.value=.707;this.highpass187.connect(this.tailOcclusion190);this.tailOcclusion190.connect(this.g);this.g.connect(this.master);
 // Exhaust outlet turbulence / resonant pressure. Separately filtered
 // from the engine bay; no extra continuous oscillator or downloaded file.
 this.pressureBP190=c.createBiquadFilter();this.pressureBP190.type='bandpass';this.pressureBP190.frequency.value=460;this.pressureBP190.Q.value=.66;
 const pressSat=typeof c.createWaveShaper==='function'?c.createWaveShaper():null;
 if(pressSat){const curve=new Float32Array(1025);for(let i=0;i<curve.length;i++){const u=i/512-1;curve[i]=.47*Math.tanh(3.2*u+.38*u*u)}pressSat.curve=curve;pressSat.oversample='2x'}
 const pressHP=c.createBiquadFilter(),pressLP=c.createBiquadFilter();pressHP.type='highpass';pressHP.frequency.value=155;pressHP.Q.value=.65;pressLP.type='lowpass';pressLP.frequency.value=1120;pressLP.Q.value=.63;
 this.pressureGain190=c.createGain();this.pressureGain190.gain.value=0;this.g.connect(this.pressureBP190);
 if(pressSat){this.pressureBP190.connect(pressSat);pressSat.connect(pressHP)}else this.pressureBP190.connect(pressHP);
 pressHP.connect(pressLP);pressLP.connect(this.pressureGain190);this.pressureGain190.connect(this.master);this.pressureLP190=pressLP;
 // Parallel pressure texture: derive upper bass harmonics from the motor,
 // rather than adding an unrelated sine oscillator. Still audible on a phone.
 const bf=c.createBiquadFilter();bf.type='bandpass';bf.frequency.value=180;bf.Q.value=.70;
 const sat=typeof c.createWaveShaper==='function'?c.createWaveShaper():null;
 if(sat){const curve=new Float32Array(1025);for(let i=0;i<curve.length;i++){const x=i/512-1;curve[i]=.49*Math.tanh(x*2.7+.17*x*x)}sat.curve=curve;sat.oversample='2x'}
 const hp=c.createBiquadFilter(),lp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=108;hp.Q.value=.58;lp.type='lowpass';lp.frequency.value=770;lp.Q.value=.62;
 this.depth188=c.createGain();this.depth188.gain.value=0;this.g.connect(bf);if(sat){bf.connect(sat);sat.connect(hp)}else bf.connect(hp);hp.connect(lp);lp.connect(this.depth188);this.depth188.connect(this.master);this.depthFilter188=bf;
 // A closely spaced stereo reflection pair, no long/metallic room tail.
 // Low frequencies remain in the centred dry signal; mono speakers still
 // receive the same full exhaust. All nodes are allocated once.
 const rh=c.createBiquadFilter(),rl=c.createBiquadFilter();rh.type='highpass';rh.frequency.value=235;rh.Q.value=.6;rl.type='lowpass';rl.frequency.value=1650;rl.Q.value=.65;this.roomHP196=rh;this.roomLP196=rl;this.g.connect(rh);rh.connect(rl);
 this.width188=c.createGain();this.width188.gain.value=0;rl.connect(this.width188);
 for(const [seconds,pan,level] of [[.013,-.69,1],[.024,.69,.79]]){const d=c.createDelay(.06),w=c.createGain();d.delayTime.value=seconds;w.gain.value=level;this.width188.connect(d);d.connect(w);if(c.createStereoPanner){const st=c.createStereoPanner();st.pan.value=pan;w.connect(st);st.connect(this.master)}else w.connect(this.master)}

 // Front/engine-bay path, independent of the rear exhaust EQ and reflection.
 this.bayHP189=c.createBiquadFilter();this.bayHP189.type='highpass';this.bayHP189.frequency.value=82;this.bayHP189.Q.value=.65;
 this.bayTone189=c.createBiquadFilter();this.bayTone189.type='peaking';this.bayTone189.frequency.value=640;this.bayTone189.Q.value=.85;this.bayTone189.gain.value=1.9;
 this.bayLP189=c.createBiquadFilter();this.bayLP189.type='lowpass';this.bayLP189.frequency.value=2300;this.bayLP189.Q.value=.68;
 this.bayGain189=c.createGain();this.bayGain189.gain.value=0;this.bayHP189.connect(this.bayTone189);this.bayTone189.connect(this.bayLP189);this.bayLP189.connect(this.bayGain189);this.bayGain189.connect(this.master);
 this.prepared189=new Map();
 const delay=c.createDelay(.24),feedback=c.createGain();delay.delayTime.value=.093;feedback.gain.value=.29;this.echo=c.createGain();this.echo.gain.value=0;
 this.g.connect(delay);delay.connect(feedback);feedback.connect(delay);delay.connect(this.echo);this.echo.connect(this.master);
 const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);let r=0;for(let i=0;i<d.length;i++){r=.22*r+.78*(Math.random()*2-1);d[i]=r}this.nb=nb;
 const noise=(type,freq,Q,gain=0)=>{const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=nb;s.loop=true;f.type=type;f.frequency.value=freq;f.Q.value=Q;g.gain.value=gain;s.connect(f);f.connect(g);g.connect(this.master);s.start();return {s,f,g}};
 const tyres=noise('bandpass',2200,1.25);this.sg=tyres.g;this.bp=tyres.f;
 this.mech=noise('bandpass',1400,1.0);this.air=noise('bandpass',4700,.48);this.wind=noise('lowpass',700,.65);
 this.wh=c.createOscillator();this.wh.type='sine';this.whGain=c.createGain();this.whGain.gain.value=0;this.wh.connect(this.whGain);this.whGain.connect(this.master);this.wh.start();
 if(typeof DKAudio198!=='undefined')DKAudio198.attach(this);
 this.npcCache186=new Map();this.lastPass186=-1;this.lastBoost=0;this.boost186=0;this.lastPedal=0;this.lastRate=1;this.bovT=0;this.alarmUntil=0;this.alarm186=null;this.hornUntil=0;
 c.resume().catch(()=>{});
 }catch(e){this.ctx=null;console.warn('Vehicle audio',e)}
 },
 select(key){
 const prior=!!this.compare188,recorded=!!(this.live198&&typeof AUDIO_ENGINES198!=='undefined'&&AUDIO_ENGINES198[key]&&!this.compare188&&!this.compare189&&!this.compare190&&!this.compare196&&!this.legacy198);
 const variant=recorded?'198':prior?'188':this.compare190||this.compare189?'190':this.compare196?'191':'197',cacheKey=key+':'+variant;
 if(this.voice?.key===key&&this.voice.variant===variant)return;const c=this.ctx,t=c.currentTime;
 if(this.voice){for(const v of [...this.voice.layers,...(this.voice.motorLayers||[])]){v.g.gain.setTargetAtTime(0,t,.025);v.s.stop(t+.13)}}
 if(recorded){
  const pair=this.live198.bank(key),rpm=Math.max(700,this.lastRPM187||veh?.rpm||900);
  this.voice={key,variant,recorded198:true,real:true,motorLayers:[],layers:pair.map(({buffer,rpm:base,nominal})=>{
   const s=c.createBufferSource(),g=c.createGain();s.buffer=buffer;s.loop=true;s.playbackRate.value=rpm/base;g.gain.value=0;s.connect(g);g.connect(this.live198.input);s.start(t+.005);s.onended=()=>{s.disconnect();g.disconnect()};return{s,g,base,nominal}
  })};return
 }
 let buffers=this.cache.get(key),real=true;
 if(!buffers){buffers=decodeBank187(key,c);if(!buffers){real=false;buffers=[0,1].map(load=>{const data=enginePulse186(key,load),b=c.createBuffer(1,data.length,24000);b.getChannelData(0).set(data);return {buffer:b,rpm:2400,nominal:2400}})}buffers.real187=real;this.cache.set(key,buffers);if(this.cache.size>3)this.cache.delete(this.cache.keys().next().value)}
 const rpm=Math.max(700,this.lastRPM187||veh?.rpm||900);
 let pair=this.prepared189.get(cacheKey);
 if(!prior&&!pair){pair=variant==='197'?prepared197(key,c,buffers):variant==='191'?prepared191(key,c,buffers):prepared189(key,c,buffers);this.prepared189.set(cacheKey,pair);if(this.prepared189.size>2)this.prepared189.delete(this.prepared189.keys().next().value)}
 const make=(bank,dst)=>bank.map(({buffer,rpm:base,nominal})=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=buffer;s.loop=true;s.playbackRate.value=soundClamp186(rpm/base,.15,9);g.gain.value=0;s.connect(g);g.connect(dst);s.start(t+.005);s.onended=()=>{s.disconnect();g.disconnect()};return{s,g,base,nominal}});
 this.voice={key,prior,variant,real:buffers.real187,layers:make(prior?buffers:pair.exhaust,this.res),motorLayers:prior?[]:make(pair.engine,this.bayHP189)};
 },
 update(rpm,thr,slip,seized=false){
 if(!this.ctx)return;const c=this.ctx,t=c.currentTime,build=cust?.tune||{},key=engineKey86(veh.base.id,build)||'sr20';
 // A stock turbo is already included in the engine's factory torque.
 // That does not make the turbo silent when there is no *extra* tuned boost.
 const factorySpool=soundClamp186((rpm/(veh.d.redline||7000)-.22)/.48,0,1)*thr;
 const desired=seized?0:veh.d.Tboost>0?veh.boost||0:factorySpool;
 const elapsed=soundClamp186(t-(this.lastUpdate186??t-.016),.002,.10);this.lastUpdate186=t;
 this.boost186+=(desired-this.boost186)*(1-Math.exp(-elapsed/(desired>this.boost186?.18:.12)));
 const audioMode190=this.solo190==='tail'?0:this.solo190==='bay'?1:camMode;
 const p=motorParams186(key,build,rpm,thr,this.boost186,veh.speed,veh.shiftT>0,veh.limiter,audioMode190===2,typeof tunF!=='undefined'&&tunF>.6,seized);
 this.select(key);const set=(a,v,tau=.055)=>a.setTargetAtTime(v,t,tau);
 this.lastRate=p.rate;this.lastRPM187=Math.max(600,rpm);
 if(this.live198){
  const co=typeof car!=='undefined'?car?.hit36?.cooling105:null,leak=!!(co?.holes?.length&&co.cool106&&!co.cool106.seized&&((co.cool106.main||0)+(co.cool106.reserve||0)+(co.cool106.film||0)>.001));
  DKAudio198.frame(this,key,this.lastRPM187,seized?0:thr*(veh.shiftT>0?.19:veh.limiter?.72:1),this.solo190?0:slip,veh.d.redline||7000,+build.exh||0,audioMode190,p.forced&&!p.supercharger,this.boost186,seized,veh.speed,leak,typeof env!=='undefined'&&env.loose42?Math.max(...env.loose42):0);
 }
 if(this.voice.recorded198){
  for(const g of [this.g,this.sg,this.whGain,this.mech.g,this.air.g,this.echo,this.depth188,this.width188,this.bayGain189,this.pressureGain190])set(g.gain,0,.035);
  set(this.listenerGain190.gain,1,.05);set(this.listenerLP190.frequency,Math.min(20000,c.sampleRate*.45),.06);
  set(this.comp188.threshold,-5,.08);set(this.comp188.ratio,1.8,.08);
  set(this.wind.g.gain,this.solo190?0:p.wind*.60,.10);
  this.lastBoost=p.forced?this.boost186:0;this.lastPedal=thr;this.tickAlarm186();return
 }
 const {mix,space,eq}=mixPosition196(key,p,rpm,thr,+build.exh||0,camMode,this.solo190||'',{
  old188:this.oldMix188,old189:this.compare189,old190:this.compare190,oldVoice188:this.compare188,compare192:this.compare192,compare196:this.compare196});
 set(this.bite.gain,eq.bite,.075);set(this.airShelf196.frequency,eq.airHz,.075);set(this.airShelf196.gain,eq.air,.075);
 set(this.roomHP196.frequency,eq.roomHP,.09);set(this.roomLP196.frequency,eq.roomLP,.09);

 set(this.listenerGain190.gain,space.listener,.08);set(this.listenerLP190.frequency,Math.min(c.sampleRate*.45,space.listenerHz),.08);
 set(this.tailOcclusion190.frequency,Math.min(c.sampleRate*.45,space.tailHz),.075);
 set(this.pressureBP190.frequency,soundClamp186(p.res*1.95+rpm*.023,285,620),.075);
 set(this.pressureLP190.frequency,camMode===2&&!this.solo190?680:Math.min(1450,900+rpm*.066),.075);
 set(this.pressureGain190.gain,seized?0:space.pressure,.06);
 set(this.bayLP189.frequency,space.bayHz,.075);set(this.bayTone189.frequency,(BAY189[key]?.[1]||940)*.59,.075);
 set(this.bayGain189.gain,seized?0:space.bay*p.level,.065);
 set(this.comp188.threshold,mix.threshold,.12);set(this.comp188.ratio,mix.ratio,.12);
 set(this.body188.frequency,mix.bodyHz);set(this.body188.gain,mix.body+(this.oldMix188?0:space.body));set(this.lowShelf187.frequency,mix.bassHz);
 set(this.depthFilter188.frequency,soundClamp186(p.res*1.02,116,260));set(this.depth188.gain,mix.depth*space.depth);set(this.width188.gain,mix.room);
 const layers=this.voice.layers;
 if(this.voice.real){const weights=bankMix187(this.lastRPM187,layers.map(v=>v.nominal));for(let i=0;i<layers.length;i++){const v=layers[i];set(v.s.playbackRate,soundClamp186(this.lastRPM187/v.base,.12,10),.026);set(v.g.gain,weights[i],.047)}set(this.g.gain,p.level*mix.level*space.tail,.05)}
 else{for(const v of layers)set(v.s.playbackRate,p.rate,.035);set(layers[0].g.gain,p.coast);set(layers[1].g.gain,p.power);set(this.g.gain,seized?0:mix.level*space.tail,.06)}
 // Apply precisely the same anchor weights and pitch clock to the bay.
 const motor=this.voice.motorLayers;
 if(motor.length){const weights=this.voice.real?bankMix187(this.lastRPM187,motor.map(v=>v.nominal)):[.43,.57];for(let i=0;i<motor.length;i++){const v=motor[i];set(v.s.playbackRate,soundClamp186(this.voice.real?this.lastRPM187/v.base:p.rate,.12,10),.026);set(v.g.gain,weights[i],.047)}}
 set(this.f.frequency,Math.min(c.sampleRate*.42,mix.cutoff*space.cutoff));set(this.res.frequency,p.res);set(this.res.gain,p.resGain);set(this.bite.frequency,p.bite);set(this.lowShelf187.gain,mix.bass);
 set(this.mech.g.gain,p.mechanical*space.engineExtras);set(this.mech.f.frequency,950+rpm*.17);set(this.wh.frequency,p.whistleHz,.10);set(this.whGain.gain,p.whistle*space.whistle*space.engineExtras,.12);set(this.air.g.gain,p.hiss*space.engineExtras);set(this.wind.g.gain,this.solo190?0:p.wind);set(this.echo.gain,this.solo190?0:p.echo*(this.oldMix188?1:.8));
 set(this.sg.gain,this.live198||this.solo190?0:Math.min(1,slip)*.16);set(this.bp.frequency,1700+slip*1250);
 if(this.solo190!=='tail'&&!seized&&!p.supercharger&&p.whistle>0&&this.lastBoost>.36&&this.lastPedal>.45&&thr<.23&&t>this.bovT){this.bovT=t+.6;this.blowoff(this.lastBoost)}
 this.lastBoost=p.forced?this.boost186:0;this.lastPedal=thr;this.tickAlarm186();
 },
 quiet(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const g of [this.g,this.sg,this.whGain,this.mech?.g,this.air?.g,this.wind?.g,this.echo,this.depth188,this.width188,this.bayGain189,this.pressureGain190])g?.gain.setTargetAtTime(0,t,.05);this.lastBoost=0;this.boost186=0;this.lastPedal=0;this.alarm186=null;
 if(this.live198){const r=this.live198;for(const g of [r.gain,r.turbo.g,r.tire.g,r.hiss.g,r.gravel.g,r.fire?.g].filter(Boolean))g.gain.setTargetAtTime(0,t,.045);r.stopOne();r.duck.gain.cancelScheduledValues(t);r.duck.gain.setTargetAtTime(1,t,.03);r.boost=0;r.lastPedal=0}
 },
 noiseBurst(dur,peak,lo,hi,type='bandpass',q=.8,attack=.003,pan=0){
 if(!this.ctx||this.muted)return;const c=this.ctx,t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
 s.buffer=this.nb;f.type=type;f.frequency.setValueAtTime(lo,t);f.frequency.exponentialRampToValueAtTime(Math.max(20,hi),t+dur*.91);f.Q.value=q;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.001,peak),t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 s.connect(f);f.connect(g);this.spatial(g,pan);s.start(t,Math.random()*.7);s.stop(t+dur+.02);s.onended=()=>{s.disconnect();f.disconnect();g.disconnect()}
 },
 spatial(g,pan=0){if(this.ctx.createStereoPanner){const p=this.ctx.createStereoPanner();p.pan.value=soundClamp186(pan,-.88,.88);g.connect(p);p.connect(this.master)}else g.connect(this.master)},
 blowoff(k){this.noiseBurst(.31,.075*k,5600,1500,'bandpass',.72,.012)},
 fireSound200(level){if(!this.ctx||!this.live198?.fire)return;this.live198.fire.g.gain.setTargetAtTime(this.muted?0:Math.min(.34,Math.max(0,level)*.32)*(camMode===2?.55:1),this.ctx.currentTime,.12)},
 effect198(id,vol=.7,cool=.35){if(!this.ctx||!this.live198||this.muted)return false;const r=this.live198,t=this.ctx.currentTime;if(t-(r.lastFx.get(id)??-10)<cool)return false;r.lastFx.set(id,t);return r.play(id,vol,0,0,camMode===2?1700:11000)},
 thud(k,dv=k*43.2,mass=1400){if(!this.ctx||this.muted||this.ctx.currentTime-(this.lastThud187??-1)<(this.live198?.24:.075))return;this.lastThud187=this.ctx.currentTime;
 if(this.live198){const tier=DKAudio198.tier(dv,mass),v=(this.lastImpact198??-1)+1;this.lastImpact198=v%3;this.live198.play('impact-'+tier+'-'+(v%3),tier==='light'?.38+.20*Math.min(1,dv/15):tier==='medium'?.72:.90,0,0,camMode===2?2200:11000);return}
 this.noiseBurst(.29,Math.min(.6,k*.56),980,150,'lowpass',.75);this.noiseBurst(.11,Math.min(.22,k*.18),2500,790,'bandpass',1.0)},
 pop(){this.noiseBurst(.10,.12,1200,380)},
 afterfire70(e){
  if(this.solo190==='bay'||!this.ctx||this.muted)return;
  const mode=this.solo190==='tail'?0:camMode;
  if(this.compare190||this.compare189||this.compare188){
   const t=e.tone*(.9+Math.random()*.22),peak=Math.min(.54,e.loud*.88)*(this.compare188?1:this.compare189?(mode===2?.40:1):mode===2?.51:mode===1?.26:1.12);
   this.noiseBurst(soundClamp186(e.dur*1.8,.075,.22),peak,Math.max(300,t*1.15),95,'lowpass',.78,.0015);this.noiseBurst(.065,peak*.42,Math.min(3900,t*3.1),340,'bandpass',.71,.001);return
  }
  const c=this.ctx,t=c.currentTime,key=e.engine||this.voice?.key||'sr20';
  if(!this.compare191&&typeof POP_BANK192!=='undefined'){
   const q=popChoice192(key,e,this.lastPop192??-1);this.lastPop192=q.index;this.realPopCache192??=new Map();
   let b=this.realPopCache192.get(q.index);if(!b){b=decodePop192(q.index,c);if(b)this.realPopCache192.set(q.index,b)}
   if(b){
    const src=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();src.buffer=b;src.playbackRate.value=q.rate;
    f.type='lowpass';f.frequency.value=mode===2?1100:mode===1?1500:10400;f.Q.value=.7;
    // A real recorded pressure transient, not noise or a generated bang.
    // Increase its headroom on high-load release; rear/cabin/hood attenuation
    // remains consistent with the tailpipe mix.
    g.gain.value=Math.min(1.05,.31+(e.loud||.25)*1.38)*(mode===2?.55:mode===1?.24:1);
    if(this.live198&&!this.compare191&&!this.legacy198){
     const stage=DKAudio198.stage(+cust?.tune?.exh||0),st=DKStages.tone(key,stage,0,(veh?.rpm||900)/(veh?.d?.redline||7000));
     g.gain.value=(.93+.07*Math.min(1,e.energy||.3))*st.pop*(mode===2?.56:mode===1?.28:1);
     if(this.voice?.recorded198){const duck=this.live198.duck.gain;duck.cancelScheduledValues(t);duck.setTargetAtTime(st.duck/.62,t,.004);duck.setTargetAtTime(1,t+b.duration/q.rate+.024,.06)}
    }
    src.connect(f);f.connect(g);g.connect(this.master);this.live198?.ones.add(src);src.start(t);src.onended=()=>{this.live198?.ones.delete(src);src.disconnect();f.disconnect();g.disconnect()};return
   }
  }
  const tone=Math.round((e.tone||650)/80)*80,variant=Math.floor((e.seed??Math.random())*3)%3,k=key+':'+tone+':'+variant;
  this.popCache191??=new Map();let b=this.popCache191.get(k);
  if(!b){const data=popWave191(key,tone,variant);b=c.createBuffer(1,data.length,24000);b.getChannelData(0).set(data);this.popCache191.set(k,b);if(this.popCache191.size>16)this.popCache191.delete(this.popCache191.keys().next().value)}
  const src=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();src.buffer=b;src.playbackRate.value=.93+Math.random()*.14;
  f.type='lowpass';f.frequency.value=mode===2?1120:mode===1?1450:6300;f.Q.value=.65;
  // Sharp front and deep pipe pressure tail follow the same camera as the
  // exhaust. Make releases heard over the engine, but not like gunshots.
  g.gain.value=Math.min(1.04,.34+(e.loud||.25)*1.23)*(mode===2?.55:mode===1?.24:1);
  src.connect(f);f.connect(g);g.connect(this.master);src.start(t);src.onended=()=>{src.disconnect();f.disconnect();g.disconnect()}
 },
 whoosh(k){this.noiseBurst(.63,Math.min(.19,k*.24),1500,240,'bandpass',.72,.11)},
 passVehicle(o,relative,key){
  if(!this.ctx||this.muted)return;const c=this.ctx,t=c.currentTime,dx=o.x-veh.x,dz=o.z-veh.z,dist=Math.hypot(dx,dz);
  if(dist>48||t-this.lastPass186<.14)return;this.lastPass186=t;
  const ty=typeof traffic!=='undefined'?traffic?.types?.[o.type]:null,name=ty?.asset,heavy=o.mass>4000,bike=ty?.kind==='bike';
  const base=key||((heavy||['hilux','hiace','isuzu2'].includes(name))?(o.mass>6000?'diesel6':'diesel4'):bike?'vfr4':name==='subaru'?'boxer4':'a4ge16');
  if(name==='prius'&&!key){this.whoosh(Math.min(.7,relative/55));return}
  let entry=this.cache.get(base)?.[1]||this.npcCache186.get(base);
  if(!entry&&this.live198&&AUDIO_ENGINES198[base]){const rows=AUDIO_ENGINES198[base],q=rows[Math.floor(rows.length/2)];entry={buffer:this.live198.get(q[2]),rpm:q[1]}}
  if(!entry){entry=decodeBank187(base,c,1)?.[0];if(!entry){const data=enginePulse186(base,1,24000,8),b=c.createBuffer(1,data.length,24000);b.getChannelData(0).set(data);entry={buffer:b,rpm:2400}}this.npcCache186.set(base,entry);if(this.npcCache186.size>8)this.npcCache186.delete(this.npcCache186.keys().next().value)}
  const src=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();src.buffer=entry.buffer;src.loop=true;
  const rate=soundClamp186((key?3200+o.v*42:heavy?1100+o.v*27:bike?2300+o.v*65:1300+o.v*44)/entry.rpm,.46,3.8),dop=soundClamp186(relative/340,.02,.22),dur=soundClamp186(.70+7/(Math.max(4,relative)),.78,1.65);
  src.playbackRate.setValueAtTime(rate*(1+dop),t);src.playbackRate.exponentialRampToValueAtTime(rate*(1-dop),t+dur*.65);
  f.type='lowpass';f.frequency.value=key?3300:heavy?1250:2200;f.Q.value=.7;
  const amp=(key?.30:heavy?.22:.16)/(1+dist*.09),pan=(dx*Math.cos(veh.h)-dz*Math.sin(veh.h))/14;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+.075);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  src.connect(f);let body=null;
  if(key&&!this.oldMix188){body=c.createBiquadFilter();body.type='lowshelf';body.frequency.value=310;body.gain.value=5.0;f.connect(body);body.connect(g)}else f.connect(g);
  this.spatial(g,pan);src.start(t);src.stop(t+dur+.02);src.onended=()=>{src.disconnect();f.disconnect();body?.disconnect();g.disconnect()};
  this.whoosh(Math.min(1,relative/55));
 },
 horn(freq,dur,volume,pan=0,offset=0){
 if(!this.ctx||this.muted)return;const c=this.ctx,t=c.currentTime+offset,g=c.createGain(),f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=freq*5.2;f.Q.value=.8;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(volume,t+.025);g.gain.setValueAtTime(volume*.89,t+dur-.043);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 f.connect(g);this.spatial(g,pan);const voices=[];
 for(const a of [1,1.26,2,2.52,3]){const o=c.createOscillator(),v=c.createGain();o.type='sine';o.frequency.value=freq*a;v.gain.value=a<1.3?.39:a<2.1?.13:.075;o.connect(v);v.connect(f);o.start(t);o.stop(t+dur+.008);voices.push(o);o.onended=()=>{o.disconnect();v.disconnect();if(o===voices.at(-1)){f.disconnect();g.disconnect()}}}
 },
 trafficHorn(c){if(!this.ctx||this.muted||this.ctx.currentTime<this.hornUntil)return;this.hornUntil=this.ctx.currentTime+2.2;
 const dx=c.x-veh.x,dz=c.z-veh.z,dist=Math.hypot(dx,dz),pan=(dx*Math.cos(veh.h)-dz*Math.sin(veh.h))/14,heavy=c.mass>4000,f=heavy?182:367+(c.id%5)*12;
 if(dist<34){const key=typeof traffic!=='undefined'?traffic?.types?.[c.type]?.asset:null;
  if(this.live198&&DKAudio198.asset(key)){const r=this.live198,cut=camMode===2?1700:Math.max(4200,16000-250*dist),vol=.82/(1+dist*.075);r.play('horn-'+key+(heavy?'-long':'-short'),vol,pan,0,cut);return}
  this.horn(f,heavy?.52:.32,.22/(1+dist*.055),pan)}
 
 },
 parkAlarm(o){if(!this.ctx||this.muted||this.ctx.currentTime<this.alarmUntil)return;
 if(!this.live198){const t=this.ctx.currentTime;this.alarmUntil=t+6.6;this.alarm186={x:o.x,z:o.z,y:o.y,left:8,next:t};this.tickAlarm186();return}
 const t=this.ctx.currentTime,profile=this.live198&&DKAudio198.asset(o.asset)?AUDIO_PROFILES198[o.asset]:null,period=profile?.[5]==='siren'?2.8:profile?.[5]==='combo'?4:profile?.[6]||.76;
 this.alarmUntil=t+7.5;this.alarm186={x:o.x,z:o.z,y:o.y,asset:o.asset||null,left:Math.ceil(6.5/period),period,next:t+.65};
 },
 tickAlarm186(){
 const a=this.alarm186;if(!a||!this.ctx||this.ctx.currentTime<a.next)return;
 const dx=a.x-veh.x,dz=a.z-veh.z,dist=Math.hypot(dx,dz),level=typeof wheelH!=='undefined'?wheelH.reduce((v,h)=>v+h,0)/4:a.y;
 const profile=this.live198&&DKAudio198.asset(a.asset)?AUDIO_PROFILES198[a.asset]:null;
 if(dist<45&&Math.abs(level-a.y)<5&&!this.muted){const pan=(dx*Math.cos(veh.h)-dz*Math.sin(veh.h))/12;
  if(profile)this.live198.play(profile[5]==='siren'?'siren':profile[5]==='combo'?'alarm-combo':'horn-'+a.asset+'-short',.76/(1+dist*.08),pan,0,camMode===2?1700:Math.max(4200,16000-250*dist));
  else this.horn(a.left%2?480:437,.30,.15/(1+dist*.08),pan);
 }
 a.next=this.ctx.currentTime+(a.period||.76);if(--a.left<=0||dist>80)this.alarm186=null
 }
};

