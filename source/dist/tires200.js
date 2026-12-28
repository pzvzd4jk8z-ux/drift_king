/* Drift King V200: per-wheel thermal and tread model. All wear is game-balanced
   against travelled distance and the selected course length; no physical
   claims about real-world tire failure. Pure functions are testable in Node. */
(function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)};
const compounds=Object.freeze([
 {name:'Комфорт',life:3.90,opt:62,window:17,heat:1.04,cold:.055,price:160,critical:114},
 {name:'Спорт',life:4.50,opt:72,window:18,heat:.98,cold:.064,price:205,critical:122},
 {name:'Полуслик',life:4.80,opt:82,window:18,heat:.95,cold:.079,price:300,critical:128},
 {name:'Слик',life:4.75,opt:91,window:17,heat:.96,cold:.102,price:465,critical:133},
 {name:'Drift',life:5.60,opt:75,window:23,heat:.89,cold:.046,price:280,critical:129}
].map(Object.freeze));
function type(k){return Number.isInteger(+k)&&+k>=0&&+k<compounds.length?+k:0}
function fresh(){return {life:[1,1,1,1],flat:0}}
function record(book,id,compound){
 const all=book.tyres200&&typeof book.tyres200==='object'&&!Array.isArray(book.tyres200)?book.tyres200:(book.tyres200={});
 const car=all[id]&&typeof all[id]==='object'&&!Array.isArray(all[id])?all[id]:(all[id]={});
 let s=car[type(compound)];if(!s||typeof s!=='object'||!Array.isArray(s.life)||s.life.length!==4)s=car[type(compound)]=fresh();
 for(let i=0;i<4;i++){s.life[i]=Number.isFinite(s.life[i])?clamp(s.life[i],0,1):1}
 s.flat=(Number.isInteger(s.flat)?s.flat:0)&15;
 for(let i=0;i<4;i++)if(s.flat&(1<<i))s.life[i]=0;return s
}
function activate(v,set,k,enabled=true){
 const changed=v.tireSet200!==set||v.tireType200!==type(k);
 v.tireSet200=set;v.tireType200=type(k);v.tireEnabled200=enabled;
 v.flatMask113=set.flat||0;
 if(changed)for(const w of v.ws){w.temp200=26;w.critical200=0}
 if(changed){v.tirePending200=0;v.tireWarn200=0}
}
function grip(v,i){
 if(!v.tireEnabled200||!v.tireSet200)return 1;
 const p=compounds[v.tireType200],w=v.ws[i],temp=w.temp200??26,r=v.tireSet200.life[i];
 // Preserve the approved fresh-tyre handling. Peak temperature is around
 // the compound optimum; both sides of the window are continuous.
 const cold=p.cold*(1-smooth(25,p.opt-5,temp));
 const hot=.17*smooth(p.opt+p.window*.52,p.opt+p.window+27,temp);
 const tread=.24*(1-smooth(.02,.72,r));
 return Math.max(.64,1-cold-hot-tread);
}
function tick(v,i,dt,work,speed,loose=0){
 if(!v.tireEnabled200||!v.tireSet200||dt<=0)return 0;
 const set=v.tireSet200,p=compounds[v.tireType200],w=v.ws[i],bit=1<<i;
 const rolling=smooth(0,30,speed),spin=i>=2?clamp((w.spin||0)/12,0,1):0,slide=clamp(w.sl||0,0,1);
 const workK=smooth(.3,8.5,work),effort=Math.max(workK,slide*.88,spin*.95),burn=spin*(1-smooth(2,9,speed));
 const target=26+13*rolling+(97*effort+22*burn)*p.heat;
 let temp=w.temp200??26;temp+=(target-temp)*(1-Math.exp(-dt/(target>temp?12:18+9*(1-rolling))));w.temp200=clamp(temp,24,164);
 if(set.flat&bit){w.critical200=0;return 0}
 // A complete, all-out drift has <=1.14 normalized tread consumption
 // per compound life. Even a stock set needs more than 3 maximum-severity
 // circuit laps, and a partial-grip lap uses a small fraction of that.
 const lap=Math.max(850,Number(v.tireLap200)||2600);
 const metres=(speed>=2?speed:Math.max(speed,Math.min(4,Math.max(0,w.spin||0)*.25)))*dt;
 const duty=.045+.955*effort,hot=1+.14*smooth(p.opt+p.window,p.critical+8,w.temp200);
 const rough=1+.03*clamp(loose,0,1);
 const loss=metres/lap*duty*hot*rough/p.life;
 set.life[i]=clamp(set.life[i]-loss,0,1);
 // Worn tyres do not spontaneously burst on a straight or at mild
 // temperatures. Only prolonged severe abuse of an already exhausted set
 // can burst, independent of the existing fire damage mechanic.
 const critical=set.life[i]<=.012&&w.temp200>=p.critical&&effort>.83&&(speed>5||spin>.85);
 w.critical200=critical?(w.critical200||0)+dt:Math.max(0,(w.critical200||0)-dt*2);
 if(w.critical200>=7.0+i*.6){set.flat|=bit;set.life[i]=0;v.flatMask113|=bit;v.tirePending200=(v.tirePending200||0)|bit;return bit}
 return 0
}
function cool(v,dt){if(!v?.ws)return;const d=1-Math.exp(-Math.max(0,dt)/15);for(const w of v.ws){w.temp200=(w.temp200??26)+(26-(w.temp200??26))*d;w.critical200=0}}
function flatten(set,mask){if(!set)return;set.flat|=mask&15;for(let i=0;i<4;i++)if(mask&(1<<i))set.life[i]=0}
function quote(set,compound,mask){const p=compounds[type(compound)];let n=0;for(let i=0;i<4;i++)if(mask&(1<<i))n++;return n*p.price}
function replace(set,mask){mask&=15;for(let i=0;i<4;i++)if(mask&(1<<i))set.life[i]=1;set.flat&=~mask;return set}
function axle(set,v,axle){const i=axle*2,a=set.life[i],b=set.life[i+1];return {life:Math.min(a,b),temp:Math.round(((v.ws[i].temp200??26)+(v.ws[i+1].temp200??26))/2),flat:!!(set.flat&(3<<i))}}
const api={compounds,type,fresh,record,activate,grip,tick,cool,flatten,quote,replace,axle};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DKTires200=api;
})(typeof globalThis==='undefined'?this:globalThis);
