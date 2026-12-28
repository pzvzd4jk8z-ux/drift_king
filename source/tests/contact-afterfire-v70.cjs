const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const context=vm.createContext({console,THREE});
const A=vm.runInContext(pure+chunk('const ENG_OF=','const PARTS=')+chunk('function contactSpark70(','function handleImpacts(')+chunk('const BF70=','function afterfireTick70(')+chunk('function flameMaterial70(','function mountExhaust22(')+`
 let emitted=[];function spawnSpark(...a){emitted.push(a)}
 ({Track,TRACKS,Vehicle,CARS,BF70,afterfireProfile70,afterfireState70,afterfireStep70,contactSpark70,emitScrape70,flameMaterial70,emitted})`,context);
const T=new A.Track(A.TRACKS.wangan),speed=142/3.6;
const indices=T.K.map((k,i)=>Math.abs(k)<.0008&&T.X[i]<200?i:-1).filter(i=>i>0&&i<T.N-100);
assert(indices.length>40);const start=indices[20];let total=0,maxDist=0,maxRail=0;
for(const side of [-1,1])for(const slip of [-.08,0,.08]){
 const V=new A.Vehicle(A.CARS.rx7);let selected=0,n=0;A.emitted.length=0;
 for(let tick=0;tick<240;tick++){
   const i=(start+Math.floor(tick/240*speed/T.ds))%T.N,tx=T.TX[i],tz=T.TZ[i],lx=T.LX[i],lz=T.LZ[i],h=Math.atan2(tx,tz)+slip;
   const o=T.HW[i]-V.d.W*.5+.075,z=T.Z[i]+side*lz*o,x=T.X[i]+side*lx*o;
   // Actual production contact solver, with a prescribed parallel scrape at the photographed speed.
   V.x=x;V.z=z;V.h=h;V.vx=tx*speed;V.vz=tz*speed;V.w=0;V.hint.fill(i);
   V.collide(T,1/240);const cp=V.sparkContact70,prev=A.emitted.length;A.emitScrape70(V,1/240);
   if(cp){selected++;const q=T.query(cp.x,cp.z,i,{});assert(Math.sign(q.lat)===side);maxRail=Math.max(maxRail,Math.abs(Math.abs(q.lat)-q.hw));
    for(const e of A.emitted.slice(prev)){assert.equal(e[6],'scrape');const d=Math.hypot(e[0]-cp.x,e[2]-cp.z);maxDist=Math.max(maxDist,d);assert(d<.085&&Math.abs(e[1]-cp.y)<.04);assert(Math.hypot(e[3],e[5])<19);n++}}
   for(const e of V.events)if(e.kind70==='rail')assert(e.point70&&Number.isFinite(e.point70.x+e.point70.z));
 }
 assert(selected>200&&n>=80&&n<=118,[side,slip,selected,n]);total+=n;console.log('actual 142 km/h scrape',side,slip,'sparks/second',n)
}
assert(maxRail<.12);console.log('Guardrail emission max distance from single selected support:',maxDist.toFixed(3),'m, from inner rail face',maxRail.toFixed(3),'m, total',total);
function scenario(id,tune,rpm,{lift=true,shift=false,limiter=false,gradual=false,rng=.40}={}){
 const b=A.afterfireState70(A.afterfireProfile70(id,tune)),redline=A.CARS[id].redline,events=[];let tick=0;
 const step=(pedal,r,extra={})=>{const e=A.afterfireStep70(b,{rpm:r*redline,redline,pedal,shift:false,limiter:false,rev:false,...extra},1/240,()=>rng);if(e)events.push({...e,t:tick/240});tick++};
 for(let i=0;i<240;i++)step(.94,rpm,{limiter});
 if(shift)step(.94,rpm,{shift:true});
 if(lift){
  if(gradual)for(let i=0;i<=30;i++)step(.94*(1-i/30),rpm-i*.0015);else step(0,rpm);
  for(let i=0;i<220;i++)step(0,Math.max(.25,rpm-i*.0021));
 }
 return {events,p:b.profile}
}
const ids=Object.keys(A.CARS);
for(const id of ids){
 const h=scenario(id,{},.96),g=scenario(id,{ecu:3,exh:3,turbo:2,fuel:1},.96),l=scenario(id,{},.44);
 assert.equal(l.events.length,0);assert(g.events.length>=h.events.length);
 assert(g.events.every(e=>e.length>=0&&e.length<=.66&&e.dur<=.115&&e.engine===g.p.key));console.log(id,h.p.key,'stock lift threshold',Math.round(h.p.lift*A.CARS[id].redline),'RPM; stock/tuned events',h.events.length,g.events.length)
}
const rotary=scenario('rx7',{},.92,{gradual:true,rng:.24});assert(rotary.events.length>=2&&rotary.events.every(e=>e.reason==='lift'));
const na=scenario('ae86',{},.92,{rng:.4});assert(na.events.length<=1&&na.events.every(e=>e.length===0),'stock NA: soft audible crack without visible flame');
const swapped=scenario('ae86',{eng:'b13',exh:3,ecu:2},.92,{rng:.2});assert(swapped.p.key==='b13'&&swapped.events.length>=2);
const shifted=scenario('supra',{ecu:3,exh:3},.94,{lift:false,shift:true,rng:.15});assert(shifted.events.length&&shifted.events[0].reason==='shift');
const lim=scenario('rx7',{ecu:3,exh:3},1.01,{lift:false,limiter:true,rng:.15});assert(lim.events.length>=1&&lim.events.length<8&&lim.events.every(e=>e.reason==='limiter'));
const mat=A.flameMaterial70();assert(mat.isShaderMaterial);
if(process.env.OUT){
 const fg=vm.runInContext(chunk('const fg=new THREE.LatheGeometry','car.exhaustPos.forEach(p=>{const f=new THREE.Mesh(fg')+'fg',context);
 assert(fg.attributes.position.array.every((v,i)=>i%3!==2||v<=.00001),'actual jet extends outwards -Z');
 fs.writeFileSync(process.env.OUT,JSON.stringify({vs:mat.vertexShader,fs:mat.fragmentShader,geometry:{p:Array.from(fg.attributes.position.array),n:Array.from(fg.attributes.normal.array),idx:Array.from(fg.index.array)},events:rotary.events,stock:scenario('supra',{},.92,{rng:.15}).events,tuned:scenario('rx7',{ecu:3,exh:3,turbo:3,fuel:2},.96,{rng:.15}).events}))
}
assert(s.includes('flame.rotation.y=0')&&!s.includes("function fireBackfire(){"));assert(!s.slice(s.indexOf('function fireBackfire70('),s.indexOf('// ---------- камера ----------')).includes('spawnSpark'));
console.log('All 8 cars, swaps, gradual lift, shift, limiter, real tailpipe direction, no exhaust metal particles passed');
