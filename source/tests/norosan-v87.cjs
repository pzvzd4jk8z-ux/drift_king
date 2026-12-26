const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const {Vehicle,CARS,Track,TRACKS}=vm.runInNewContext(pure+'\n({Vehicle,CARS,Track,TRACKS})',{console});
const t=new Track(TRACKS.arena),N=t.N,dt=1/240;
assert.equal(t.def.name,'NOROSAN SPEED PARK');assert(Math.abs(t.len-1380)<.1);
assert(Math.min(...Array.from(t.K,(k,i)=>1/Math.max(1e-6,Math.abs(k))-t.HW[i]))>2.5&&Math.max(...t.Y)-Math.min(...t.Y)>29);
let minSep=Infinity,maxGrade=0,projections=0,collisions=0;
for(let i=0;i<N;i++){
 const j=(i+1)%N;maxGrade=Math.max(maxGrade,Math.abs((t.Y[j]-t.Y[i])/t.ds));
 for(let k=i+1;k<N;k++)if(Math.min(k-i,N-(k-i))*t.ds>55)minSep=Math.min(minSep,Math.hypot(t.X[i]-t.X[k],t.Z[i]-t.Z[k]));
 for(const d of [-.85,-.4,0,.4,.85].map(v=>v*t.HW[i])){
  const q=t.query(t.X[i]+d*t.LX[i],t.Z[i]+d*t.LZ[i],-1,{});
  assert(Math.min(Math.abs(q.idx-i),N-Math.abs(q.idx-i))<5);
  assert(Math.abs(q.lat-d)<.25);projections++;
 }
 if(i%5!==0)continue;
 const heading=Math.atan2(t.TX[i],t.TZ[i]),v=new Vehicle(CARS.s15);
 v.reset(t.X[i],t.Z[i],heading);v.vx=t.TX[i]*18;v.vz=t.TZ[i]*18;v.hint.fill(i);
 v.collide(t,dt);assert.equal(v.events.length,0,'clear racing line had impact at '+i);
 for(const side of [-1,1]){
  const x=t.X[i]+side*(t.HW[i]-.72)*t.LX[i],z=t.Z[i]+side*(t.HW[i]-.72)*t.LZ[i];
  v.reset(x,z,heading);v.vx=t.TX[i]*16+side*t.LX[i]*2;v.vz=t.TZ[i]*16+side*t.LZ[i]*2;v.hint.fill(i);
  v.collide(t,dt);assert(v.events.some(e=>e.kind70==='rail'),'physical guardrail did not collide '+i+' '+side);collisions++;
 }
}
assert(minSep>t.def.width+3&&maxGrade<.17);
const tools=s.match(/<div id="tTools">([\s\S]*?)<\/div>/)[1],ids=[...tools.matchAll(/<button id="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(ids,['tCam','tFront37','tRes','tSnd','tMenu']);assert(!s.includes('deviceorientation')&&!s.includes('tTilt'));
console.log({length:t.len,minRadius:t.minR,verticalRange:Math.max(...t.Y)-Math.min(...t.Y),maxGrade,minSep,projections,collisions,ids});
