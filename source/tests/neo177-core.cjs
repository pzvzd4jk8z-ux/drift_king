const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),core=fs.readFileSync(path.join(__dirname,'../tools/neo177-core.js'),'utf8');
const pure=src.slice(src.indexOf('/*PURE-START*/'),src.indexOf('/*PURE-END*/'));
const ctx=vm.createContext({console,Math,performance});const a=vm.runInContext(pure+'\n'+core+'\n({Track,TRACKS,neoPlan177,neoPoint177,neoDiff177,neoWrap177,neoTickCore177,neoResetCore177,neoDriveQuery177})',ctx);
const T=new a.Track(a.TRACKS.touge),M=a.neoPlan177(T);T.neo177=M;M.ready=true;
console.log('TOUGE',T.len,T.N,'parking',M.a,M.b,M.side,M.score);
for(let s=M.a+4;s<M.b-4;s+=4){const w=M.width(s),p=a.neoPoint177(T,s,M.side*(w-.2)),q=T.query(p.x,p.z,-1,{});assert(Math.abs(a.neoDiff177(q.s,s,T.len))<8);assert(q.lat*M.side>0);}
let s=a.neoWrap177(M.a-330,T.len),lat=0,v=17,dt=1/30,t=0,events=[],start=null,followAt=null,progressAt=null;
for(let i=0;i<18000;i++){
 if(M.phase==='approach')v=15;
 if(M.phase==='follow'||M.phase==='qualified'){const lead=M.cars[0],distance=a.neoDiff177(lead.s,s,T.len);v=Math.max(9,Math.min(25,lead.v+(distance-18)*.48));}
 if(M.phase==='exit'){
  const lead=M.cars[0],distance=a.neoDiff177(lead.s,s,T.len);v=Math.max(0,Math.min(15,lead.v+(distance-12)*.4));
  const at=a.neoDiff177(s,M.a,T.len);if(at>=0&&at<M.b-M.a){const target=M.side*Math.min(M.hw+9,M.width(s)-2.5);lat+=(target-lat)*.07;}
  if(M.cars.every(c=>c.parked)){v=0;lat=M.parkLat;s=M.a+44}
 }
 s=a.neoWrap177(s+v*dt,T.len);
 const q=a.neoPoint177(T,s,lat),p={s,lat,x:q.x,z:q.z,speed:v,along:v,beta:22,onRoad:true};const r=a.neoTickCore177(T,M,p,dt,true);t+=dt;
 if(r){events.push([r,t,M.progress,M.drift]);console.log('EVENT',r,t.toFixed(1),M.progress.toFixed(1),M.drift.toFixed(1),M.cars.map(c=>[c.s.toFixed(1),c.lat.toFixed(1),c.v.toFixed(1)]))}
 if(M.done)break;
}
assert(events.some(e=>e[0]==='follow'));assert(events.some(e=>e[0]==='qualified'));assert(events.some(e=>e[0]==='exit'));assert(M.done,'escort must finish in parking');assert(M.progress>=T.len);
console.log('PASS real route tandem loop, exit, stop, unlock', events.map(e=>e[0]));
// Legitimate closure and no coasting unlock: stationary and straight-only never qualify.
a.neoResetCore177(M);M.ready=true;M.phase='follow';M.cars=[{...a.neoPoint177(T,0),s:0,lat:0,latV:0,v:0,accel:0,yaw:0,steer:0,parked:true},{...a.neoPoint177(T,10),s:10,lat:0,latV:0,v:0,accel:0,yaw:0,steer:0,parked:true}];M.lastS=0;
for(let n=0;n<100;n++)a.neoTickCore177(T,M,{...a.neoPoint177(T,0),s:0,lat:0,speed:0,beta:70,onRoad:true,along:0},dt,true);assert.equal(M.progress,0);assert.equal(M.drift,0);
console.log('PASS no idle/parking exploit');
