/* Reproduce V66 wrong-deck selection, then exercise the production route resolver,
   wheel height function, physics collision queries and roof takeoff gate. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8');
const pure=src=>src.slice(src.indexOf('/*PURE-START*/'),src.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
const c=vm.createContext({console});
const api=vm.runInContext(pure(s)+chunk('function offHeight42(','// V57 photo')+chunk('function groundUpdate(){','let pitchV=')+`
 let track=new Track(TRACKS.parking),veh=new Vehicle(CARS.s15),fly={on:false},wheelH=[0,0,0,0],wq=[{},{},{},{}],wh=[-1,-1,-1,-1],env={soil42:0,loose42:[0,0,0,0]};
 let car={wheels:[{pivot:{position:{x:-veh.tw/2,z:veh.d.a}}},{pivot:{position:{x:veh.tw/2,z:veh.d.a}}},{pivot:{position:{x:-veh.tw/2,z:veh.d.a-veh.d.wb}}},{pivot:{position:{x:veh.tw/2,z:veh.d.a-veh.d.wb}}}]};
 ({track,veh,groundUpdate,wheelH,wq,wh,env,parkingTakeoffGate67,PK})
`,c);
const T=api.track, V=api.veh,H=api.PK.H, N=T.N;T.jump={i0:T.parkLip67,i1:T.parkLand67,tx:T.TX[T.parkLip67],tz:T.TZ[T.parkLip67],lx:T.LX[T.parkLip67],lz:T.LZ[T.parkLip67]};
function closestDeck(t,k,x,z){let idx=-1,b=1e9;for(let i=0;i<t.N;i++){let score=Math.hypot(t.X[i]-x,t.Z[i]-z)+100*Math.abs(t.Y[i]-H[k]);if(score<b){idx=i;b=score}}return idx}
function trace(pts,step,visit){
 for(let j=0;j<pts.length-1;j++){
  const [a,b]=pts[j],[d,e]=pts[j+1],n=Math.max(1,Math.ceil(Math.hypot(d-a,e-b)/step));
  for(let i=0;i<=n;i++){const f=i/n;visit(a+(d-a)*f,b+(e-b)*f,Math.atan2(d-a,e-b),j)}
 }
}
const shortcut=[[45,45],[-80,45],[-80,-45],[55,-45],[85,-20],[85,20],[55,45],[45,45]];
if(process.env.BASELINE){
 const old=vm.runInNewContext(pure(fs.readFileSync(process.env.BASELINE,'utf8'))+'\nnew Track(TRACKS.parking)',{});
 let hint=closestDeck(old,1,45,45),last=5.4,max=0;
 trace(shortcut,.34,(x,z)=>{const q=old.query(x,z,hint,{});hint=q.idx;max=Math.max(max,Math.abs(q.y-last));last=q.y});
 assert(max>15,'baseline failure should reproduce');console.log('V66 reproduced instantaneous height jump:',max.toFixed(2),'m');
}
let total=0,maxDelta=0,maxWheel=0,maxCam=0;
function drive(pts,start,expectedStart,expectedEnd){
 T.setParkingRoute67(start);V.reset(pts[0][0],pts[0][1],0);V.hint.fill(start);
 // Deliberately stale wheel and centre hints from the *virtual* roof jump.
 api.wh.fill(T.parkLip67+4);
 let hint=T.parkLip67+4,last=expectedStart,branch=T.parkBranch67;
 trace(pts,.30,(x,z,h)=>{
  V.x=x;V.z=z;V.h=h;T.advanceParking67(x,z);
  if(branch!==T.parkBranch67){
   assert(Math.abs(branch-T.parkBranch67)===6||Math.abs(branch-T.parkBranch67)===5,'must transition only through adjacent ramp');
   branch=T.parkBranch67;
  }
  api.groundUpdate();const q=T.query(x,z,hint,{});hint=q.idx;
  assert(q.idx<T.parkLip67||q.idx>=T.parkLand67,'cannot select fake jump surface');
  for(const w of api.wq){assert(w.parkBranch67===branch,'all four wheels share car physical layer');assert(w.idx<T.parkLip67||w.idx>=T.parkLand67)}
  assert(q.y>=Math.min(expectedStart,expectedEnd)-.35&&q.y<=Math.max(expectedStart,expectedEnd)+.35,'wrong level');
  maxDelta=Math.max(maxDelta,Math.abs(q.y-last));last=q.y;
  maxWheel=Math.max(maxWheel,Math.max(...api.wheelH)-Math.min(...api.wheelH));
  const camera=T.query(x-Math.sin(h)*5,z-Math.cos(h)*5,T.parkLip67+4,{});
  maxCam=Math.max(maxCam,Math.abs(camera.y-q.y));assert.equal(camera.parkBranch67,branch);
  // Real collision resolver uses the same branch with stale hints and no synthetic road layer.
  V.collide(T,1/240);for(const i of V.hint)assert(i<T.parkLip67||i>=T.parkLand67);
  assert(!api.parkingTakeoffGate67(T,x,z),'never launch on an ordinary deck or ramp');
  total++;
 });
 assert(Math.abs(last-expectedEnd)<.35,'final deck not correct');
}
for(let k=1;k<5;k++)for(const x of [-80,-44,0,40]){
 const pts=shortcut.map((p,i)=>i===1?[x,45]:i===2?[x,-45]:p);
 drive(pts,closestDeck(T,k,45,45),H[k],H[k+1]);
}
const shortcutDelta=maxDelta,shortcutWheel=maxWheel,shortcutCam=maxCam;maxDelta=maxWheel=maxCam=0;
const ramps=[];
for(let i=0;i<N;i++)if(T.parkIndex67[i]>=6){const k=T.parkIndex67[i]-6;(ramps[k]||(ramps[k]=[])).push(i)}
for(let k=0;k<5;k++){
 const ids=ramps[k],a=ids[0]-7,b=ids.at(-1)+7;
 const pts=[];for(let i=a;i<=b;i++)pts.push([T.X[i],T.Z[i]]);
 drive(pts,a,H[k],H[k+1]);drive([...pts].reverse(),b,H[k+1],H[k]);
}
assert(shortcutDelta<.45&&shortcutWheel<1&&shortcutCam<1.2,'even cutting across a ramp turn cannot select a different floor');
assert(maxDelta<.20,'no instantaneous height jumps on actual ramp: '+maxDelta);
assert(maxWheel<.35,'no mixed-floor wheel heights on actual ramp: '+maxWheel);
assert(maxCam<.5,'camera must remain on connected layer on actual ramp: '+maxCam);
for(let k=0;k<5;k++){
 T.setParkingRoute67(closestDeck(T,k,45,45));
 assert(!api.parkingTakeoffGate67(T,T.X[T.parkLip67],T.Z[T.parkLip67]),'lower deck cannot trigger roof jump even at same X/Z');
}
T.setParkingRoute67(T.parkLip67-3);
assert(api.parkingTakeoffGate67(T,T.X[T.parkLip67],T.Z[T.parkLip67]),'roof jump still triggers at real lip');
assert(!api.parkingTakeoffGate67(T,T.X[T.parkLip67],T.Z[T.parkLip67]+40),'outside launch mouth');
T.setParkingRoute67(T.parkLand67);assert.equal(T.parkBranch67,0,'landing explicitly returns to ground');
console.log('V67',total,'driven frames; centreline max height step',maxDelta.toFixed(3),'m, axle difference',maxWheel.toFixed(3),'m, camera vs centre',maxCam.toFixed(3),'m; shortcut max step',shortcutDelta.toFixed(3),'m.');
console.log('5 ramps in both directions, 16 open-deck shortcuts, lower-floor launch exclusion and genuine roof jump passed.');
