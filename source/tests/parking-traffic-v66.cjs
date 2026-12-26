/* All four real track builders, garage and local light selection; actual production car mesh binaries. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js');
const s=fs.readFileSync(root+'/index.html','utf8');
const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
function chunk(a,b){const x=s.indexOf(a),y=s.indexOf(b,x+a.length);assert(x>=0&&y>x,[a,b]);return s.slice(x,y)}
function mkCanvas(w,h){return {width:w,height:h,getContext(){const noop=()=>{},grad={addColorStop:noop};return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const scene=new THREE.Scene(),garage=new THREE.Group();scene.add(garage);
THREE.TextureLoader.prototype.loadAsync=async(file)=>{assert(fs.existsSync(path.join(root,file)),file);return new THREE.Texture()};
const ctx={THREE,console,MOB:true,C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas,renderer:{capabilities:{getMaxAnisotropy:()=>8}},state:'menu',terrainH:null,traffic:null,trafView:null,trafDens:1,tunF:0,applyEnv:()=>{},buildMini:()=>{},makeTrafficView:()=>({update(){}}),scene,garage,garageFootprint:{value:new THREE.Vector2()},garageTires:{value:Array.from({length:4},()=>new THREE.Vector2())},brn:s=>s,Image:class {set src(p){assert(fs.existsSync(path.join(root,p)),p);this.file=path.join(root,p);this.width=p.startsWith('realism65/')?512:16;this.height=p.includes('facade-')?1024:p.includes('container.jpg')?256:this.width;if(this.onload)setTimeout(()=>this.onload(),5)}},fetch:async(file)=>{const b=fs.readFileSync(path.join(root,file));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}};
vm.createContext(ctx);
const code=pure+
 chunk('function asphaltPixels52(','const smokeTexC=')+
 chunk('function sweep(tr,prof,o){','// ---------- WANGAN HIGHWAY: сцена ----------')+
 chunk('const WAN_DENS=','function wanLightsTex(')+
 chunk('function trafficTypes43(){','// Individual panel seams')+
 chunk('const trafficAsset44=new Map();','// Position glowing lamps')+
 chunk('function trafficShadow49(){','function trafficMaterial44(')+
 chunk('function urbanFacade43(style)','// ---------- автомобиль (процедурная 3D-модель)')+
 chunk('const ENV={','const skyMat=')+
 chunk('function nearestLamps52(','function updateStreetLights52(')+
 chunk('const FinalShader={','const finalPass=')+
 chunk('const bayWalls=[],bayRoof=','function enterGarage()')+
 '\n({Track,TRACKS,ENV,SKY_FS,FinalShader,asphaltPixels52,mineralPixels52,nearestLamps52,buildTrack,buildParking,buildWangan,buildGarage,updateParked52,forestLOD54,foliageMips59,forestWind60,updateForestWind60,patchTreeWind60,forestWindPhase60,getTrack:()=>track,getGroup:()=>trackGroup,Vehicle,CARS,TrafficSim,PK,offHeight42,trafficContact44})';
const a=vm.runInContext(code,ctx);
(async()=>{
 const baseline=process.env.BASELINE&&fs.readFileSync(process.env.BASELINE,'utf8');
 if(baseline){
  const old=vm.runInNewContext(baseline.slice(baseline.indexOf('/*PURE-START*/'),baseline.indexOf('/*PURE-END*/'))+'\nnew Track(TRACKS.parking)',{});
  const cur=new a.Track(a.TRACKS.parking);
  console.log('parking lap length',old.len.toFixed(1),'->',cur.len.toFixed(1));
  assert(cur.len<old.len*.88);
  for(const k of [1,2,3,4]){
   const len=t=>t.Y.reduce((n,y,i)=>n+(Math.abs(y-k*5.4)<.22&&t.X[i]<50?t.ds:0),0);
   console.log('deck',k+1,'road',len(old).toFixed(1),'->',len(cur).toFixed(1),'ratio',(len(cur)/len(old)).toFixed(3));assert(len(cur)<len(old)*.85);
  }
 }
 a.buildTrack('parking');
 const t=a.getTrack(),G=a.getGroup();
 // Test placeholder dimensions before asynchronous load and after texture update.
 for(const [f,v] of G.userData.urban65){const h=f.startsWith('facade-')?1024:f==='container.jpg'?256:512;assert.equal(v.tex.image.width,512,f);assert.equal(v.tex.image.height,h,f)}
 assert(await t.cityPromise65);
 for(const [f,v] of G.userData.urban65){assert(v.tex.image.file?.endsWith(f));assert.equal(v.tex.image.width,512);assert(v.tex.version>=2)}
 const maps=[...G.userData.urban65];assert(maps.length>=9);
 const uniq=[...new Set([...t.parkGrid66.values()].flat())];
 const parked=uniq.filter(x=>x.kind==='car');
 assert(parked.length>=200&&parked.length<650,parked.length);
 const oldRail=t.N*2,newRail=t.parkingEdges66[1].reduce((a,b)=>a+b,0)+t.parkingEdges66[-1].reduce((a,b)=>a+b,0);
 console.log('parking physical cars',parked.length,'rail length fraction',newRail/oldRail,'obstacle batches',t.parkGrid66.size);assert(newRail<oldRail*.62);
 const q={};
 // An open stretch that has no actual wall or parked car: cross the old invisible boundary.
 let open=0;
 for(let i=12;i<t.N-12;i++){
  if(Math.abs(t.Y[i]-5.4)>.12||Math.abs(t.K[i])>.003||t.X[i]<-50||t.X[i]>30)continue;
  for(const sd of [-1,1]){
   if(t.parkingEdges66[sd][i])continue;
   const o=t.HW[i]+1.2,x=t.X[i]+sd*t.LX[i]*o,z=t.Z[i]+sd*t.LZ[i]*o;
   if(uniq.some(c=>Math.abs(c.y-t.Y[i])<1.3&&a.trafficContact44({x,z,h:Math.atan2(t.TX[i],t.TZ[i]),L:4.7,W:1.9},c)))continue;
   const v=new a.Vehicle(a.CARS.s15);v.reset(x,z,Math.atan2(t.TX[i],t.TZ[i]));v.hint.fill(i);
   v.vx=sd*t.LX[i]*3;v.vz=sd*t.LZ[i]*3;
   v.collide(t,1/240);assert.equal(v.events.length,0);assert(Math.hypot(v.x-x,v.z-z)<.001);open++;break
  }
  if(open>3)break;
 }
 assert(open>0,'open deck must allow driving off marked lane');
 // A real parked car is an actual oriented obstacle on its own level only.
 let checks=0;
 for(const o of parked.filter(c=>c.y>5&&c.y<23)){
  let i=0,dist=Infinity;
  for(let j=0;j<t.N;j++)if(Math.abs(t.Y[j]-o.y)<.22){const d=Math.hypot(o.x-t.X[j],o.z-t.Z[j]);if(d<dist){dist=d;i=j}}
  if(!Number.isFinite(dist))continue;
  const v=new a.Vehicle(a.CARS.s15),h=o.h,delta=o.L/2+v.d.L/2-.23;
  const x=o.x-Math.sin(h)*delta,z=o.z-Math.cos(h)*delta;
  v.reset(x,z,h);v.hint.fill(i);v.vx=Math.sin(h)*8;v.vz=Math.cos(h)*8;
  const events=v.collide(t,1/240);if(events.length&&v.vx*Math.sin(h)+v.vz*Math.cos(h)<7.99)checks++;
  if(checks>=20)break;
 }
 assert(checks>=20,'tested physical parking car contacts');console.log('crossed open road edge and struck',checks,'individual parked vehicles');
 await new Promise(r=>setTimeout(r,350));assert(t.parkedCells52.length>0);
 let max=0,maxDraws=0;
 for(let i=0;i<t.N;i+=5){a.updateParked52({x:t.X[i],y:t.Y[i],z:t.Z[i]},t);let count=0,draws=0;for(const c of t.parkedCells52)if(c.group.visible)for(const m of c.group.children)if(m.material?.isMeshPhysicalMaterial){count+=m.count*m.geometry.index.count/3;draws++}max=Math.max(max,count);maxDraws=Math.max(maxDraws,draws)}
 console.log('parked vehicles active max triangles',max,'draw calls',maxDraws);
 assert(max<280000&&maxDraws<70);
 const w=new a.Track(a.TRACKS.wangan),sim=new a.TrafficSim(w,{n:38,no:14});
 sim.setDensity(26,10);
 for(const speed of [38,-38,0]){
  let s=120;sim.init(s);
  function buckets(){const out=[0,0,0,0];for(const c of sim.cars)if(c.alive){
   const d=sim.wrap(c.s-s);if(Math.abs(d)<520)out[(c.onc?2:0)+(d<0?1:0)]++;
  }return out}
  const initial=buckets();assert(initial.every(n=>n>1),'cars in front/rear from beginning');
  const sums=[0,0,0,0],min=[100,100,100,100];let aliveMax=0,samples=0;
  for(let f=0;f<3600;f++){
   s=(s+speed*.05+w.len)%w.len;sim.update(.05,s,{lat:0,vAlong66:speed},Math.abs(speed));sim.react();
   if(f%20===0){const c=buckets();for(let j=0;j<4;j++){sums[j]+=c[j];min[j]=Math.min(min[j],c[j])}samples++;aliveMax=Math.max(aliveMax,sim.cars.filter(c=>c.alive).length)}
  }
  console.log('traffic speed',speed,'initial',initial,'mean ± each carriageway',sums.map(n=>(n/samples).toFixed(1)),'min',min,'max active',aliveMax);
  assert(sums[0]/samples>3&&sums[1]/samples>3&&sums[2]/samples>1&&sums[3]/samples>1&&aliveMax<=36);
 }
 console.log('V66 bidirectional relative traffic, road and true parking collisions passed');
})().catch(e=>{console.error(e);process.exit(1)});
