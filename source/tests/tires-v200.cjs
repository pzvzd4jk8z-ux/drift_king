const assert=require('assert'),T=require('../dist/tires200.js');
function make(k,lap){const book={},set=T.record(book,'s15',k),v={ws:Array.from({length:4},()=>({sl:1,spin:14})),tireLap200:lap};T.activate(v,set,k,true);return{book,set,v}}
function distance(k,lap,laps,speed=22,work=20,slide=1,spin=14){const {set,v}=make(k,lap),dt=1/60,n=Math.ceil(laps*lap/speed/dt);v.ws.forEach(w=>{w.sl=slide;w.spin=spin});for(let i=0;i<n;i++)for(let j=0;j<4;j++)T.tick(v,j,dt,work,speed,1);return{set,v}}
for(const size of [950,1380,1540,2400,4800,9000]){
 const full=distance(0,size,3);
 assert(Math.min(...full.set.life)>.0,'stock must survive at least three severe laps');
 assert.equal(full.set.flat,0,'no early puncture');
 const partial=distance(0,size,3,22,1,.05,0);
 assert(Math.min(...partial.set.life)>.7,'gentle driving conserves rubber');
 for(let k=1;k<5;k++)assert(distance(k,size,3).set.life[2]>full.set.life[2],T.compounds[k].name+' durability');
 console.log('track',size,'m stock at 3 laps',Math.round(full.set.life[2]*100)+'%', 'grip-driving',Math.round(partial.set.life[2]*100)+'%')
}
assert(Math.min(...distance(0,1380,3,5,20,1,16).set.life)>0,"slow tight drift survives three laps");
for(let k=2;k<5;k++)assert(T.compounds[k].life>T.compounds[1].life);
const {book,set,v}=make(0,1400);
const cold=T.grip(v,0);v.ws[0].temp200=62;assert(T.grip(v,0)>cold);v.ws[0].temp200=150;assert(T.grip(v,0)<cold);set.life[0]=.08;assert(T.grip(v,0)<.8);
for(let j=0;j<4;j++){set.life[j]=0;v.ws[j].temp200=145;v.ws[j].sl=0;v.ws[j].spin=0}
for(let n=0;n<200;n++)for(let j=0;j<4;j++)T.tick(v,j,.05,0,15,0);assert.equal(set.flat,0,'worn but gentle tires do not burst'); // spin remains high on the rear; 10s insufficient after cooling
v.ws.forEach(w=>{w.temp200=149;w.sl=1;w.spin=16});
for(let n=0;n<8*60;n++)T.tick(v,0,1/60,20,20,0);
assert(set.flat&1,'critically hot exhausted tyre may burst after sustained abuse');assert(v.flatMask113&1);
T.flatten(set,4);assert(set.flat&4);
const restored=T.record(JSON.parse(JSON.stringify(book)),'s15',0);assert.deepEqual(restored,set);
assert.equal(T.quote(set,0,3),320);T.replace(set,1);assert.equal(set.life[0],1);assert.equal(set.flat&1,0);assert(set.flat&4);
const another=T.record(book,'s15',4);assert.equal(another.life[2],1);assert.notStrictEqual(another,set);
const old=T.record(book,'s15',0);assert.strictEqual(old,set);
const x=make(3,1200);const rec=x.set;T.activate(x.v,rec,3,false);for(let n=0;n<100;n++)T.tick(x.v,0,1,30,30,0);assert.equal(rec.life[0],1);assert.equal(T.grip(x.v,0),1);
console.log('thermal grip, independent sets, wear persistence, replacement mask and tutorial exclusion pass');
