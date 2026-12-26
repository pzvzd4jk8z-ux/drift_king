/* GitHub main reference index.html blob SHA c20d7c5e34ef05c2d680c4d47cda2e06e52bb005.
   Compare the actual V53 tone-curve parameters against the original and the neutral V52 profile. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8');
const env=vm.runInNewContext(s.slice(s.indexOf('const ENV={'),s.indexOf('const SKY_VS='))+'\nENV');
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);const clamp=v=>Math.min(1,Math.max(0,v));const mix=(a,b,t)=>a+(b-a)*t;
const aces=x=>clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14));const lum=x=>x[0]*.2126+x[1]*.7152+x[2]*.0722;
function film(x){const y=Math.max(lum(x),.00001),f=clamp(y*(2.05*y+.065)/(y*(2.05*y+.62)+.19)),c=x.map(v=>v*f/y),hi=Math.max(...c),k=hi>1?Math.min(1,(1-f)/Math.max(.00001,hi-f)):1;return c.map(v=>clamp(mix(f,v,k)))}
function display(v){return v<.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055}
function original(c){c=c.map(v=>Math.pow(aces(v),1/2.2));let y=lum(c);return c.map(v=>mix(y,v,1.18)).map(v=>mix(v,v*v*(3-2*v),.26))}
function v53(c,p){const f=film(c);c=c.map((v,i)=>display(mix(f[i],aces(v),p.grade)));const y=lum(c);return c.map(v=>clamp(mix(mix(y,v,p.sat),Math.pow(mix(y,v,p.sat),2)*(3-2*mix(y,v,p.sat)),p.contrast)))}
const ref={touge:['#16183f','#a8456a','#ff9a3c'],wangan:['#04060f','#0c1430','#4a2c4a'],parking:['#04070f','#0a1a2e','#24516c'],arena:['#1d3260','#5d72a2','#e9a874']};
const old52={touge:['#6686a4','#a9c1d0','#d8ded8'],wangan:['#10151b','#252a31','#414144'],parking:['#111820','#2a3036','#464849'],arena:['#718da8','#bdc6c6','#e2bc99']};
const dist=(a,b)=>a.reduce((n,x,i)=>n+(x-b[i])**2,0);
for(const [id,target] of Object.entries(ref)){const a=env[id],refD=target.reduce((s,c,i)=>s+dist(rgb(c),rgb([a.top,a.mid,a.hor][i])),0),oldD=target.reduce((s,c,i)=>s+dist(rgb(c),rgb(old52[id][i])),0);if(id==='touge'){assert(a.top==='#5380a9'&&a.hor==='#efd8a7','Haruna late-afternoon sky profile');}else assert(refD<oldD,id+' sky further from original');assert(a.bloom>0&&a.bloom<.45);console.log(id,'sky distance vs V52', (refD/oldD).toFixed(2));}
const samples=[[.045,.075,.22],[.36,.18,.07],[.03,.02,.018],[1.6,.6,.22],[.18,.25,.34],[.7,.73,.77],[.18,.032,.018]];let oldErr=0,newErr=0;for(const x of samples){const t=original(x);oldErr+=dist(t,film(x).map(display));newErr+=dist(t,v53(x,env.wangan));}assert(newErr<oldErr*.5);console.log('tone-curve reference distance:',(newErr/oldErr).toFixed(3));
assert(s.includes('data-k="KeyW"')&&s.includes('data-k="KeyS"')&&s.includes('data-k="Space"')&&s.includes('data-k="KeyA"')&&s.includes('data-k="KeyD"'));
assert(s.includes('id="raceTiming53"')&&s.includes('id="dmgv"')&&s.includes('Повреждения')&&s.includes('id="tMenu"')&&s.includes('id="tRes"'));
assert(s.includes('finalPass.uniforms.blur.value=0;finalPass.uniforms.streak.value=0'));
console.log('V53 original-inspired artistic grade, controls + no motion smear passed.');
