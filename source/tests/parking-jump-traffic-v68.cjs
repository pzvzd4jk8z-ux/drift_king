/* V68 real implementation: per-floor maps, airborne state and fleet sub-frame pose. */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const context=vm.createContext({console,Path2D:class{constructor(){this.commands=[]}moveTo(x,z){this.commands.push(['M',x,z])}lineTo(x,z){this.commands.push(['L',x,z])}closePath(){this.commands.push(['Z'])}}});
const A=vm.runInContext(pure+chunk('function trafficTypes43(){','// Individual panel seams')+chunk('function pkSpawnAt(','let nmCool=0;')+chunk('let full30=false;','$(\'mini\').onclick')+`
 let track=new Track(TRACKS.parking),veh=new Vehicle(CARS.s15),fly={on:false,t:0,after:0,sl:0,sll:0},env={slopeF:.10,slopeL:0},wheelH=[27.9,27.9,27.9,27.9],skid={last:[null,null,null,null]},wh=[-1,-1,-1,-1],cHint=-1,gHint=-1,shake=0,cust={ride:2},camY=null,camInit=false;
 let sparks=[],messages=[],score=0,miniCtx=new Proxy({},{get:(o,k)=>k in o?o[k]:(...a)=>{},set:(o,k,v)=>(o[k]=v,true)}),clipZones=[],cq={},audio={thud(){}};
 function spawnSpark(...a){sparks.push(a)}function showMsg(m){messages.push(m)}function addScore(n){score+=n}function groundUpdate(){}function syncCar(){}
 track.jump={i0:track.parkLip67,i1:track.parkLand67,vmin:13,tx:track.TX[track.parkLip67],tz:track.TZ[track.parkLip67],lx:track.LX[track.parkLip67],lz:track.LZ[track.parkLip67]};track.start={idx:10,x:track.X[10],z:track.Z[10],h:0};buildMini();
 ({track,veh,fly,env,wheelH,sparks,messages,pkTakeoff,pkFlight,drawMini,trafficRenderPose68,TrafficSim,TRACKS,Track,PK,score:()=>score})`,context);
assert.equal(A.track.mm.decks68.length,11);
const T=A.track,J=T.jump,V=A.veh;
for(let k=0;k<11;k++){
 const ids=T.mm.decks68[k].ids;
 assert(ids.length>5);assert(ids.every(i=>i<J.i0||i>=J.i1),'fake gap cannot appear on minimap');
 T.parkBranch67=k;A.drawMini();
}
assert.notDeepEqual(T.mm.decks68[1].route.commands,T.mm.decks68[3].route.commands);
for(const [side,yaw,fps] of [[0,0,60],[7,.72,120],[-7,-.72,30],[10,-.5,60],[-10,.5,90]]){
 T.setParkingRoute67(J.i0-2);V.reset(T.X[J.i0],T.Z[J.i0],Math.atan2(J.tx,J.tz)+.5);
 const startX=V.x,startZ=V.z,startH=V.h;
 V.vx=J.tx*28+J.lx*side;V.vz=J.tz*28+J.lz*side;V.w=yaw;V.speed=Math.hypot(V.vx,V.vz);V.vl=side;
 A.sparks.length=0;A.fly.after=0;A.pkTakeoff();assert(A.fly.on);
 let n=0,maxHeadingStep=0,last=V.h;
 while(A.fly.on&&n++<1000){A.pkFlight(1/fps,{steer:1});maxHeadingStep=Math.max(maxHeadingStep,Math.abs(V.h-last));last=V.h}
 assert(!A.fly.on&&T.parkBranch67===0,'real landing on ground');
 const lat=(V.x-startX)*J.lx+(V.z-startZ)*J.lz;
 if(side)assert(Math.sign(lat)===Math.sign(side)&&Math.abs(lat)>Math.abs(side)*1.6,'retain lateral momentum');
 else assert(Math.abs(lat)<.001,'air steering may not push vehicle sideways');
 if(yaw)assert(Math.sign(V.h-startH)===Math.sign(yaw)&&Math.abs(V.h-startH)>.55,'keep angular momentum');
 else assert(Math.abs(V.h-startH)<.001,'no forced alignment in air');
 assert(maxHeadingStep<.04&&A.sparks.length>=12&&A.sparks.every(a=>a.every(Number.isFinite)));
 console.log('jump',side,yaw,fps,'lateral',lat.toFixed(2),'yaw delta',(V.h-startH).toFixed(2),'metal streaks',A.sparks.length,'landing v',Math.hypot(V.vx,V.vz).toFixed(2))
}
// Actual fleet snapshots follow continuous path with interpolation at 120 Hz.
const W=new A.Track(A.TRACKS.wangan),sim=new A.TrafficSim(W,{n:1,no:0});sim.init(400);const c=sim.cars[0];assert(c.alive);
let worst=0,ratio=0,count=0,previous=null;
for(let i=0;i<720;i++){
 sim.update(1/60,400,{lat:99,vAlong66:0},0);sim.react();
 const old={x:c.x,y:c.y,z:c.z,h:c.h,pitch:c.pitch};
 const valid=c.prev68.sp===c.sp,expected=Math.hypot(c.x-c.prev68.x,c.z-c.prev68.z)/2;
 for(const t of [-1/120,0]){
   const pose=A.trafficRenderPose68({...c},t);
   if(valid&&previous&&previous.sp===pose.sp){
     const dist=Math.hypot(pose.x-previous.x,pose.z-previous.z);
     worst=Math.max(worst,dist);if(expected>0.001){ratio=Math.max(ratio,dist/expected);assert(Math.abs(dist/expected-1)<.00001,'uniform halfway interpolation along actual fleet path')}
     count++;
   }
   previous=pose;
 }assert.deepEqual({x:c.x,y:c.y,z:c.z,h:c.h,pitch:c.pitch},old);
}
assert(count>1000);
console.log('120Hz fleet render intervals',count,'max step',worst.toFixed(3),'max actual displacement ratio',ratio.toFixed(3));
assert(s.includes('l.visible=active;if(!a){l.intensity=0;continue;}'));
assert(s.includes('lot.position.set(-160,-0.18,0)')&&s.includes('const offset of [26.1,43.0]'));
assert(s.includes('InstancedBufferGeometry')&&s.includes('sparkPts=new THREE.Mesh'));
console.log('maps, actual airborne physics, snapshots, constant light count, layered lot and spark mesh passed');
