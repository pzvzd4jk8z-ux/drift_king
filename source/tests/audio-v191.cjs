const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const s=fs.readFileSync('dist/index.html','utf8'),code=fs.readFileSync('dist/engine187-audition.js','utf8'),af=fs.readFileSync('dist/engine191-afterfire.js','utf8');
assert.equal(af,s.slice(s.indexOf('const BF70='),s.indexOf('function afterfireTick70(')),'Sound Lab and actual game use identical release logic');
const html=fs.readFileSync('dist/engine187-audio.html','utf8');for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
assert(html.includes('engine191-afterfire.js?v=192')&&html.includes('afterfireStep70(af191')&&html.includes('id="release"')&&!html.includes('last>L*.94'));
const ctx=vm.createContext({atob});vm.runInContext(fs.readFileSync('dist/engine187-bank.js','utf8'),ctx);
const a=vm.runInContext(code+'\nconst ENG_OF={};const clamp=soundClamp186,sstep=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)};\n'+af+'\n({decodeBank187,prepared189,prepared191,popWave191,phase191,rms189,MOTOR_SOUND186,afterfireProfile70,afterfireState70,afterfireStep70})',ctx);
const c={createBuffer(ch,n,sr){const d=new Float32Array(n);return{sampleRate:sr,getChannelData(){return d}}}},hash=x=>crypto.createHash('sha256').update(Buffer.from(x.buffer,x.byteOffset,x.byteLength)).digest('hex');
let popHashes=new Set,releaseCases=0;
for(const k of Object.keys(a.MOTOR_SOUND186)){
 const bank=a.decodeBank187(k,c);bank.real187=true;const original=a.prepared189(k,c,bank),t=performance.now(),p=a.prepared191(k,c,bank),ms=performance.now()-t;
 const count=a.MOTOR_SOUND186[k][0],phase=(data,rpm)=>a.phase191(data,Math.round(data.length*rpm/(120*16000)),count),angle=x=>Math.abs(Math.atan2(Math.sin(x),Math.cos(x)));
 for(const id of ['exhaust','engine']){
  const ref=phase(original[id][0].buffer.getChannelData(0),original[id][0].rpm);
  for(let i=0;i<4;i++){const old=original[id][i].buffer.getChannelData(0),newd=p[id][i].buffer.getChannelData(0);
   assert(newd.every(Number.isFinite));assert.equal(p[id][i].rpm,original[id][i].rpm);
   if(id==='exhaust'&&i<2){assert.strictEqual(hash(newd),hash(old));continue}
   assert.equal(newd.length,old.length*3);assert(Math.abs(newd[0]-newd.at(-1))<.5);
   assert(angle(phase(newd,p[id][i].rpm)-ref)<.13,k+' aligned firing phase');
   assert(a.rms189(newd)/a.rms189(old)>.7&&a.rms189(newd)/a.rms189(old)<1.17);
   assert.notEqual(hash(newd.subarray(0,old.length)),hash(newd.subarray(old.length,2*old.length)),'long loop is not a repeated identical slice');
  }
 }
 for(let v=0;v<3;v++){const wave=a.popWave191(k,a.afterfireProfile70('s15',{eng:k,exh:3}).tone,v);assert(wave.every(Number.isFinite));assert(Math.max(...wave.map(Math.abs))<=.921);assert(Math.abs(wave[0])<.001&&Math.abs(wave.at(-1))<.001);assert(a.rms189(wave.slice(0,500))>a.rms189(wave.slice(-500))*4);popHashes.add(hash(wave))}
 function scenario(ex,r,gradual,limiter,rng){
  const q=a.afterfireState70(a.afterfireProfile70('s15',{eng:k,exh:ex,ecu:ex,turbo:ex})),events=[];
  const step=(pedal,rpm,lim=false)=>{const e=a.afterfireStep70(q,{rpm:rpm*7500,redline:7500,pedal,shift:false,limiter:lim,rev:false},1/240,()=>rng);if(e)events.push(e)};
  for(let i=0;i<200;i++)step(1,r,limiter);
  if(gradual)for(let i=0;i<120;i++)step(1-i/119,r*(1-i*.001));
  for(let i=0;i<210;i++)step(0,Math.max(.4,r-i*.0015));
  return events.filter(e=>e.reason==='lift')
 }
 for(const ex of [0,1,3])for(const gradual of [false,true])for(const limiter of [false,true]){
  const hi=scenario(ex,.98,gradual,limiter,.94);assert(hi.length>=1,k+' high RPM release '+ex+gradual+limiter);releaseCases++;
  assert.equal(scenario(ex,.42,gradual,false,.1).length,0,'no artificial pops at low rpm')
 }
 console.log(k,'long phase-locked textures',ms.toFixed(1)+'ms / motor, pops verified');
}
assert.equal(popHashes.size,36);console.log(releaseCases,'high rpm releases (incl. limiter and gradual drops), 36 unique pressure transients');
