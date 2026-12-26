const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const a=vm.runInNewContext(pure+'\n({Track,TRACKS,noroPrepare88,noroDirt134,noroDriveQuery88,noroGroundCover91})',{console});
const t=new a.Track(a.TRACKS.arena),rr=a.noroPrepare88(t);let center=0,dirt=0,heavy=0,clean=0,edge=0;
for(const R of rr)for(let i=0;i<R.N;i+=2){
 const cx=R.X[i],cz=R.Z[i];
 assert.equal(a.noroDirt134(t,cx,cz).amount,0,'intact racing line');center++;
 for(const sd of [-1,1])for(const offset of [0,.45,1.05,1.75,2.55,3.3]){
  const off=sd*(R.HW[i]-offset),x=cx+R.LX[i]*off,z=cz+R.LZ[i]*off,mask=a.noroDirt134(t,x,z),q=a.noroDriveQuery88(t,x,z,-1,{});
  assert(Number.isFinite(mask.amount)&&mask.amount>=0&&mask.amount<=.96);
  if(q.hw-Math.abs(q.lat)>3.1)assert.equal(mask.amount,0,'no deposits beyond outer strip');
  if(mask.amount>.10)dirt++;else clean++;
  if(mask.amount>.55)heavy++;edge++;
 }
}
assert(dirt>800&&heavy>250&&clean>edge*.45,'patchy exposed verge, not a continuous painted strip');
console.log({permanentRouteSamples:center,edgeSamples:edge,dirty:dirt,thickSediment:heavy,clean});
