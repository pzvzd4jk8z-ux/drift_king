/* True Wangan fleet simulation, render cadence, deterministic old/new
 * comparison, and exact static geometry tile partition (no mesh reduction). */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js'),next=fs.readFileSync(process.env.NEXT152||root+'/index.html','utf8');
const before=process.env.BASE152?fs.readFileSync(process.env.BASE152,'utf8'):require('child_process').execFileSync('git',['show','063dd30f31e92aae5f369f38f72756787e2e2286:dist/index.html'],{encoding:'utf8',maxBuffer:12e6});
function compile(s){
 let rng=525152;const rndMath=Object.create(Math);rndMath.random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296);
 const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
 const traffic=s.slice(s.indexOf('function trafficTypes43()'),s.indexOf('// Individual panel seams'));
 const lights=s.slice(s.indexOf('function nearestLamps52('),s.indexOf('function updateStreetLights52('));
 const tiles=s.includes('function wanTiles152(')?s.slice(s.indexOf('function wanTiles152('),s.indexOf('function scenery41(')):'';
 const sweep=s.slice(s.indexOf('function sweep(tr,prof,o)'),s.indexOf('function disposeTree('));
 const api=vm.runInNewContext(pure+traffic+lights+tiles+sweep+'\n({Track,TRACKS,TrafficSim,trafficContact44,trafficImpulse44,resetTrafficDamage44,trafficRenderPose68,sweep,nearestLamps52,fleetOffset152:typeof fleetOffset152==="undefined"?null:fleetOffset152,trafficWheelAngle152:typeof trafficWheelAngle152==="undefined"?null:trafficWheelAngle152,wanTiles152:typeof wanTiles152==="undefined"?null:wanTiles152})',{Math:rndMath,THREE,console});
 return api;
}
function make(api){const T=new api.Track(api.TRACKS.wangan),sim=new api.TrafficSim(T,{n:52,no:19});sim.setDensity(52,19);sim.init(400);return {T,sim}}
const a=compile(before),b=compile(next),A=make(a),B=make(b);
const fields=['x','y','z','s','h','pitch','v','vd','vx','vz','lat','yaw','latV','lane','to','lcT','cool','wheel69','stun44','wreck44','spin44','angle44','jx','jz','jw44','fade','alive','sp','type'];
let collisions=0,compared=0,totalDiff=0;
for(let i=0;i<3600;i++){
 const ps=400+i/60*34,pl={lat:Math.sin(i/540)*7,vAlong66:34};
 for(const o of [A,B]){o.sim.update(1/60,ps%o.T.len,pl,34);o.sim.react()}
 for(let j=0;j<A.sim.cars.length;j++){
  const p=A.sim.cars[j],q=B.sim.cars[j];
  for(const key of fields){if(typeof p[key]==='number'&&typeof q[key]==='number'){assert(Math.abs(p[key]-q[key])<1e-8||Object.is(p[key],q[key]),'physics diverged at '+i+' '+j+' '+key+' '+p[key]+' != '+q[key]);totalDiff=Math.max(totalDiff,Math.abs(p[key]-q[key])||0)}else assert.strictEqual(p[key],q[key],key)}
  if(p.dmg44){assert.deepEqual(Array.from(p.dmg44),Array.from(q.dmg44));if(p.dmg44.some(x=>x>0))collisions++}
  compared++;
 }
}
console.log('Full 71-car traffic density / 60s: '+compared+' actor states compared; collision damage and route agree; max numeric delta '+totalDiff+'; damaged actor ticks '+collisions);
// Force a real NPC/NPC impact to ensure contact, reciprocity, damage is exact.
function impact(api){const p={x:0,z:0,L:4.5,W:1.8,mass:1450,h:0,vz:32,vx:0,cool:0,y:0},q={...p,z:4.2,vz:8};api.resetTrafficDamage44(p);api.resetTrafficDamage44(q);const c=api.trafficContact44(p,q),r=api.trafficImpulse44(p,q,c);assert(r.j>0&&p.dmg44.some(x=>x>0)&&q.dmg44.some(x=>x>0));return [r.j,p.jx,p.jz,q.jx,q.jz,...p.dmg44,...q.dmg44]}
assert.deepEqual(impact(a),impact(b));
// Arbitrary RAF cadence. Fleet updates at 60Hz, physics stays at 240Hz.
// Constant trajectory makes the adjacent-snapshot result exact over each
// variable frame, including phase 0 (previous code extrapolated off-route).
const fixed=1/240,V=30;for(const hz of [15,30,60,120,59,47,93]){
 let tick=0,acc=0,t=0,last=null,maxError=0,frames=0;
 let c={x:0,y:0,z:0,h:0,pitch:0,yaw:0,roll44:0,sp:1,vx:V,vz:0,wheel69:0,prev68:{x:-V/60,y:0,z:0,h:0,pitch:0,yaw:0,roll:0,sp:1,wheel:-V/60}};
 for(let f=0;f<hz*4;f++){
  // capped physics time from the actual render loop (15Hz has 50ms budget),
  // varying cadence offsets make 0 and non-zero accumulator paths tested.
  const real=1/hz*(1+.07*Math.sin(f*.41)),dt=Math.min(.05,real),t0=t;
  acc+=dt;let count=0;
  while(acc>=fixed&&count<12){
   if(tick===0){c.prev68={...c,prev68:undefined,wheel:c.wheel69,roll:c.roll44};c.x+=V/60;c.wheel69+=V/60}
   tick=(tick+1)%4;acc-=fixed;count++;t+=fixed;
  }
  if(count===12)acc=Math.min(acc,fixed);
  const o=b.fleetOffset152(tick,acc,fixed);assert(o<=0&&o>=-1/60);
  const pose=b.trafficRenderPose68({...c},o);const wheel=b.trafficWheelAngle152(c,o);assert(Math.abs(pose.x-wheel)<1e-9);
  if(last){const disp=pose.x-last.x,expected=V*((t+acc)-(last.sim));assert(disp>=-1e-10);maxError=Math.max(maxError,Math.abs(disp-expected));assert(Math.abs(disp-expected)<1e-8,'jitter at '+hz+' fps');frames++}
  last={x:pose.x,sim:t+acc};
 }
 console.log(hz+' Hz render: '+frames+' intervals; zero backward corrections, max position error '+maxError.toExponential(2)+' m');
}
const respawn={x:840,y:2,z:-300,h:0,pitch:0,sp:2,wheel69:1,prev68:{x:1,y:90,z:5,h:3,pitch:1,sp:1,wheel:500}};
const rr=b.trafficRenderPose68({...respawn},-1/60);assert.equal(rr.x,respawn.x);assert.equal(rr.z,respawn.z);assert.equal(b.trafficWheelAngle152(respawn,-1/60),1);
const wrap={x:1,y:0,z:1,h:-Math.PI+.01,pitch:0,sp:1,prev68:{x:0,y:0,z:0,h:Math.PI-.01,pitch:0,sp:1}};
assert(Math.abs(Math.cos(b.trafficRenderPose68({...wrap},-1/120).h)+1)<1e-10);
// Nearest-light stable selection identical on random points and ties, excludes
// lamps on other parking levels as before.
const points=Array.from({length:400},(_,i)=>({id:i,x:Math.sin(i*3.1)*90,y:Math.cos(i*.72)*5+4,z:Math.cos(i*2.7)*90}));
points.push({id:900,x:1,y:4,z:1},{id:901,x:-1,y:4,z:-1});
for(const map of ['parking','wangan'])for(let i=0;i<100;i++){
 const p={x:Math.sin(i*.18)*100,y:Math.sin(i*.36)*6,z:Math.cos(i*.21)*100};
 assert.equal(a.nearestLamps52(points,p,map).map(x=>x.id).join(','),b.nearestLamps52(points,p,map).map(x=>x.id).join(','));
}
// Exact triangles incl normal + UV from actual long barrier sweep. No
// decimation or normal recomputation. Probe frusta from real road positions.
const T=B.T,prof=[[-10.5,0,0],[-10.5,.85,0],[-11.2,1,0],[-13.3,1,0],[-14,.85,0],[-14,0,0]],wcol=(i,j)=>[.13+j*.07,.23+j*.06,.51-j*.03];
const g=b.sweep(T,prof,{colors:wcol}),mesh=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true}));mesh.castShadow=true;mesh.receiveShadow=true;
const group=new THREE.Group(),originalCount=g.index.count,orig={};
function counts(geo,map){const at=geo.attributes,idx=geo.index.array;for(let i=0;i<idx.length;i+=3){let key='';for(let j=0;j<3;j++){const v=idx[i+j];for(const k of Object.keys(at)){const a=at[k];for(let q=0;q<a.itemSize;q++)key+=a.array[v*a.itemSize+q]+','}}map[key]=(map[key]||0)+1}}
counts(g,orig);b.wanTiles152(mesh,group,620);assert(group.children.length>5);
const after={};let sum=0;for(const ch of group.children){sum+=ch.geometry.index.count;assert(ch.material===mesh.material&&ch.castShadow&&ch.receiveShadow);counts(ch.geometry,after)}
assert.equal(sum,originalCount);assert.deepEqual(after,orig);
const frus=new THREE.Frustum(),vp=new THREE.Matrix4();let submitted=0,shadowSubmitted=0,maxMain=0,maxShadow=0;
for(let i=0;i<T.N;i+=Math.max(1,Math.floor(T.N/24))){
 const p=new THREE.Vector3(T.X[i],T.Y[i]+2,T.Z[i]),cam=new THREE.PerspectiveCamera(63,1.9,.1,4000);cam.position.copy(p);cam.lookAt(p.clone().add(new THREE.Vector3(T.TX[i],-.02,T.TZ[i])));cam.updateMatrixWorld(true);
 frus.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));let n=0;for(const m of group.children)if(frus.intersectsSphere(m.geometry.boundingSphere))n+=m.geometry.index.count/3;submitted+=n;maxMain=Math.max(maxMain,n);
 const shadow=new THREE.OrthographicCamera(-34,34,34,-34,1,320);shadow.position.copy(p).add(new THREE.Vector3(-65,125,-55));shadow.lookAt(p);shadow.updateMatrixWorld(true);frus.setFromProjectionMatrix(vp.multiplyMatrices(shadow.projectionMatrix,shadow.matrixWorldInverse));let sh=0;for(const m of group.children)if(frus.intersectsSphere(m.geometry.boundingSphere))sh+=m.geometry.index.count/3;shadowSubmitted+=sh;maxShadow=Math.max(maxShadow,sh);
}
const samples=Math.ceil(T.N/Math.max(1,Math.floor(T.N/24))),origTris=originalCount/3;console.log('Actual barrier exact triangle/UV/normal/colour multiset: '+origTris+' triangles, '+group.children.length+' tiles. Main mean '+Math.round(submitted/samples)+' (‘before’ '+origTris+'), shadow mean '+Math.round(shadowSubmitted/samples)+', peak '+maxShadow+'.');
assert(submitted/samples<origTris*.7&&shadowSubmitted/samples<origTris*.4);
// Timed full traffic physics; no browser FPS claims.
function time(api){const o=make(api),ms=[];for(let i=0;i<1500;i++){const t=performance.now();o.sim.update(1/60,(i*34/60+400)%o.T.len,{lat:Math.sin(i/540)*7,vAlong66:34},34);o.sim.react();if(i>=100)ms.push(performance.now()-t)}ms.sort((a,b)=>a-b);return {mean:ms.reduce((s,n)=>s+n,0)/ms.length,p50:ms[Math.floor(ms.length*.5)],p95:ms[Math.floor(ms.length*.95)],max:ms.at(-1)}}
console.log('Actual traffic physics CPU ms/tick, 52+19 NPCs:',{before:time(a),after:time(b)});console.log('V152 fleet, physical contacts, arbitrary cadence, exact static batches: PASS');
