const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const {Vehicle,CARS,Track,TRACKS,noroPrepare88,noroDriveQuery88,noroLapTick88,noroSurface88,noroPlane88,noroResetLap88}=vm.runInNewContext(pure+'\n({Vehicle,CARS,Track,TRACKS,noroPrepare88,noroDriveQuery88,noroLapTick88,noroSurface88,noroPlane88,noroResetLap88})',{console});
const t=new Track(TRACKS.arena),rr=noroPrepare88(t);
assert.equal(rr.length,3);assert(rr[1].len>rr[0].len+125&&rr[2].len<rr[0].len-350);
assert(t.noroBreaks88.length>=4&&t.noroHoles88.length>=35);
const saved=rr.map(R=>[R.X.slice(),R.Y.slice(),R.Z.slice(),R.drawRail88[-1].slice(),R.drawRail88[1].slice()]);
let center=0,rail=0,missing=0;
for(let k=0;k<3;k++){
 const R=rr[k];for(let i=0;i<R.N;i+=2){
  const v=new Vehicle(CARS.s15),h=Math.atan2(R.TX[i],R.TZ[i]);v.reset(R.X[i],R.Z[i],h);v.vx=R.TX[i]*18;v.vz=R.TZ[i]*18;v.collide(t,1/240);
  assert(!v.events.length,'phantom collision on route '+k+' index '+i);center++;
  for(const sd of [-1,1]){
   const x=R.X[i]+sd*(R.HW[i]+.23)*R.LX[i],z=R.Z[i]+sd*(R.HW[i]+.23)*R.LZ[i],q=noroDriveQuery88(t,x,z,-1,{});
   if(q.rail88&&Math.abs(q.lat)>q.hw)rail++;
   if(!q.rail88)missing++;
  }
 }
}
console.log({rail,missing,center});assert(rail>500&&missing>60);assert(rr.every(R=>R.railMask88[-1].length===R.N));
for(const [id,expected] of [[0,0],[1,1],[2,2],[2,2],[1,1],[0,0]]){
 const R=rr[id],results=[];for(let i=3;i<R.N+15;i++){const k=i%R.N,hit=noroLapTick88(t,R.X[k],R.Z[k],R.TX[k]*19,R.TZ[k]*19);if(hit>=0)results.push(hit)}
 assert.deepEqual(results,[expected],id+' alternate lap not correctly identified');assert.equal(t.noroNav88,(id+1)%3)
}
for(let i=0;i<rr.length;i++){const R=rr[i];assert.deepEqual([R.X,R.Y,R.Z,R.drawRail88[-1],R.drawRail88[1]],saved[i],'route geometry changed on lap')}
noroResetLap88(t);
const R=rr[0];for(let i=0;i<R.N;i+=3){const k=(R.N-i)%R.N,q=noroLapTick88(t,R.X[k],R.Z[k],-R.TX[k]*20,-R.TZ[k]*20);assert(q<0,'reverse should not count forward lap')}
for(const h of t.noroHoles88){const d=noroPlane88(t,h.x,h.z)-noroSurface88(t,h.x,h.z);assert(d>=.114&&d<=.231,'pothole physical surface height')}
const q=noroDriveQuery88(t,R.X[0],R.Z[0],-1,{});assert(q.noro88);noroDriveQuery88(new Track(TRACKS.touge),0,0,-1,q);assert(!q.noro88,'network-specific marker leaked to other map');
assert(s.includes('m.network88')&&s.includes('const nav=T.noroRoutes88')&&s.includes('noroLapTick88(T,v.x,v.z'));
console.log({lengths:rr.map(R=>R.len.toFixed(1)),center,rail,missing,holes:t.noroHoles88.length,breaks:t.noroBreaks88.length});
