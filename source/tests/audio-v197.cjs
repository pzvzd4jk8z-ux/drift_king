const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const s=fs.readFileSync('dist/index.html','utf8'),code=fs.readFileSync('dist/engine187-audition.js','utf8'),lab=fs.readFileSync('dist/engine187-audio.html','utf8');
assert.equal(code,s.slice(s.indexOf('// ---------- звук · combustion pulse synthesis V186'),s.indexOf('// ---------- HUD ----------')));
assert(lab.includes('engine197-rotor.js?v=197')&&lab.includes('data-rear="197"')&&lab.includes('data-rear="198" class="on"')&&lab.includes("audio.legacy198=e.target.dataset.rear!=='198'"));
const ctx=vm.createContext({atob});for(const name of ['engine187-bank.js','engine192-pops.js','engine197-rotor.js'])vm.runInContext(fs.readFileSync('dist/'+name,'utf8'),ctx);
const a=vm.runInContext(code+'\n({decodeBank187,decodeRotor197,prepared191,prepared197,MOTOR_SOUND186,phase191,rms189,motorParams186,mixPosition196})',ctx);
const c={createBuffer(ch,n,sr){const d=new Float32Array(n);return{sampleRate:sr,getChannelData(){return d}}}},hash=x=>crypto.createHash('sha256').update(Buffer.from(x.buffer,x.byteOffset,x.byteLength)).digest('hex');
const rotor=a.decodeRotor197(c),meta=JSON.parse(fs.readFileSync('tools/audio-v197-rotor.json','utf8'));
assert.equal(rotor.length,4);assert(meta.crc32===1719789594);assert(meta.anchors.every(x=>x.codec_snr_db>29));
const phase=[];
for(const k of Object.keys(a.MOTOR_SOUND186)){
 const bank=a.decodeBank187(k,c);bank.real187=true;const old=a.prepared191(k,c,bank),fresh=a.prepared197(k,c,bank);
 for(let i=0;i<4;i++){
  const t=fresh.exhaust[i],d=t.buffer.getChannelData(0),pr=old.exhaust[i].buffer.getChannelData(0);
  assert(t.rpm===old.exhaust[i].rpm&&t.nominal===old.exhaust[i].nominal);
  assert.equal(hash(old.engine[i].buffer.getChannelData(0)),hash(fresh.engine[i].buffer.getChannelData(0)));
  assert.notEqual(hash(d),hash(pr));assert(d.every(Number.isFinite));
  assert(Math.max(...d.map(Math.abs))<=.941&&a.rms189(d)>.14&&a.rms189(d)<.48);
  assert(Math.abs(d[0]-d.at(-1))<.32,k+' loop seam');
  if(k==='b13'){assert.equal(hash(d),hash(rotor[i].buffer.getChannelData(0)));phase.push(a.phase191(d,meta.anchors[i].cycles,4));}
 }
}
assert(phase.every(x=>Math.abs(x+.45)<.25),JSON.stringify(phase));
console.log('48 changed exterior loops, 48 identical engine-bay loops, exact RPM clock; four recorded 13B loops with phase-aligned seamless boundaries',phase);
