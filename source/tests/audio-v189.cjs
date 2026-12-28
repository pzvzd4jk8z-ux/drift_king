const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const s=fs.readFileSync('dist/engine187-audition.js','utf8'),ctx=vm.createContext({atob});
vm.runInContext(fs.readFileSync('dist/engine187-bank.js','utf8'),ctx);
const a=vm.runInContext(s+'\n({decodeBank187,prepared189,tailUpper189,engineBay189,cameraMix189,rms189,MOTOR_SOUND186})',ctx);
const c={createBuffer(ch,n,sr){const d=new Float32Array(n);return{sampleRate:sr,getChannelData(){return d}}}};
const digest=(a)=>crypto.createHash('sha256').update(Buffer.from(a.buffer)).digest('hex');
let unique=new Set(),topChanges=0;
function energy(a,rate,lo,hi){
 // Exact DFT on harmonic-free frequency bins, with Hann window.
 let p=0; const step=20,N=a.length;
 for(let f=lo;f<hi;f+=step){let x=0,y=0;for(let i=0;i<N;i++){const w=.5-.5*Math.cos(2*Math.PI*i/N),ang=2*Math.PI*f*i/rate;x+=a[i]*w*Math.cos(ang);y+=a[i]*w*Math.sin(ang)}p+=x*x+y*y}return p;
}
for(const key of Object.keys(a.MOTOR_SOUND186)){
 const bank=a.decodeBank187(key,c);bank.real187=true;const pair=a.prepared189(key,c,bank);
 for(let i=0;i<4;i++){const or=bank[i].buffer.getChannelData(0),ext=pair.exhaust[i].buffer.getChannelData(0),eng=pair.engine[i].buffer.getChannelData(0);
  assert(or.length===eng.length&&ext.length===or.length);
  assert.equal(bank[i].rpm,pair.engine[i].rpm);assert.equal(bank[i].rpm,pair.exhaust[i].rpm);
  if(i<2)assert.strictEqual(or,ext,'unchanged low exhaust buffer');else{
   assert.notEqual(digest(ext),digest(or),'upper exhaust actually remastered');topChanges++;
   const er=energy(ext,16000,1250,3500)/energy(ext,16000,150,900);
   const eo=energy(or,16000,1250,3500)/energy(or,16000,150,900);
   console.log(key,bank[i].nominal,'upper harmonic harshness contrast', (10*Math.log10(er/eo)).toFixed(1)+' dB');
  }
  assert.notEqual(digest(or),digest(eng),'separate mechanical waveform');unique.add(digest(eng));
  for(const x of [ext,eng]){assert(x.every(Number.isFinite));assert(Math.max(...x.map(Math.abs))<.88);assert(a.rms189(x)>.15&&a.rms189(x)<.43);assert(Math.abs(x[0]-x.at(-1))<.46, key+' seam '+i)}
 }
 for(const r of [1000,2200,4000,6500,8500]){
  const rear=a.cameraMix189(key,r,.85,0,3),cab=a.cameraMix189(key,r,.85,2,3),hood=a.cameraMix189(key,r,.85,1,3);
  assert(rear.tail>=.94&&rear.bay<.22);assert(cab.tail<.12&&cab.bay>1.6);assert(hood.tail===.22&&hood.bay>1.1);
  if(r<=2500)assert(rear.bay===0&&rear.upper===0&&rear.body===0,'approved low RPM intact from chase');
  const old=a.cameraMix189(key,r,.85,2,3,true);assert(old.tail===1&&old.bay===0&&old.cutoff===1);
 }
}
assert.equal(unique.size,48);assert.equal(topChanges,24);
console.log('48 independent engine-bay waves, 24 upper RPM remasters, 24 preserved low exhaust waves, synchronized timing, three camera mixes');
