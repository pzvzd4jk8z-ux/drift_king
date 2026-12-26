/* V85 exact closest segment equivalence; no physics or placement change. */
const assert=require('assert'),path=require('path'),fs=require('fs'),vm=require('vm');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const {Track,TRACKS}=vm.runInNewContext(pure+'\n({Track,TRACKS})',{});
let baseCalls=0,fastCalls=0,baseMs=0,fastMs=0,seed=85244,tests=0;const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
for(const id of ['touge','arena','wangan']){
 const a=new Track(TRACKS[id]),b=new Track(TRACKS[id]),orig=a._seg;
 a._seg=function(i,x,z){fastCalls++;return orig.call(this,i,x,z)};
 b._seg=function(i,x,z){baseCalls++;return orig.call(this,i,x,z)};
 b.exactNearest85=function(x,z){let best=1e18,idx=0,t=0;for(let i=0;i<this.N;i++){const d=this._seg(i,x,z);if(d<best){best=d;idx=i;t=this._t}}return {idx,t}};
 const pts=[];for(let i=0;i<a.N;i+=2){pts.push([a.X[i],a.Z[i],-1]);for(const of of [-50,-18,-5,5,18,50])pts.push([a.X[i]+a.LX[i]*of,a.Z[i]+a.LZ[i]*of,-1])}
 for(let i=0;i<8000;i++){const k=Math.floor(r()*a.N),d=(r()-.5)*140;pts.push([a.X[k]+a.LX[k]*d+(r()-.5)*30,a.Z[k]+a.LZ[k]*d+(r()-.5)*30,i%3?-1:k])}
 const expected=[];let t0=performance.now();for(const [x,z,h] of pts)expected.push(b.query(x,z,h,{}));baseMs+=performance.now()-t0;
 t0=performance.now();const actual=pts.map(([x,z,h])=>a.query(x,z,h,{}));fastMs+=performance.now()-t0;
 for(let i=0;i<pts.length;i++)assert.deepStrictEqual(actual[i],expected[i],id+' sample '+i);tests+=pts.length
}
assert(fastCalls<baseCalls*.10);console.log('Exact route query:',tests,'identical projections;',baseCalls,'->',fastCalls,'segment checks;',baseMs.toFixed(1),'->',fastMs.toFixed(1),'ms in Node; actual phone not measured');
for(const [id,key,label] of [['tHB','Space','Ручник'],['tBr','KeyS','Тормоз'],['tGas','KeyW','Газ']]){
 const m=s.match(new RegExp('<button id="'+id+'" data-k="'+key+'" aria-label="'+label+'">([\\s\\S]*?)</button>'));assert(m&&!m[1].includes('<text'),'pedal label removed, keyboard and accessibility unchanged')
}
console.log('Pedal controls: SVG labels removed, accessible names and input keys retained.');
const THREE=require(root85()+'/vendor/three.min.js');function root85(){return path.resolve(__dirname,'../dist')}
function chunk85(a,b){const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)}
// Actual skid buffers: only populated triangles, partial updates, safe reset and wrap.
const skidCtx={THREE,scene:new THREE.Scene(),clamp:(v,a,b)=>Math.max(a,Math.min(b,v))};
const sk=vm.runInNewContext(chunk85('const MAXSEG=','function updateParticles(dt){')+'\n({skid,addSkid,clearSkids,flushSkids85,MAXSEG})',skidCtx);
assert.equal(sk.skid.geo.drawRange.count,0);
for(let i=0;i<11;i++)sk.addSkid(2,i*.25,0,0,1,0,.8,.12);
sk.flushSkids85();assert.equal(sk.skid.geo.drawRange.count,60);assert.equal(sk.skid.geo.attributes.position.updateRange.count,120);
sk.addSkid(2,2.75,0,0,1,0,.8,.12);sk.flushSkids85();assert.equal(sk.skid.geo.attributes.position.updateRange.offset,120);assert.equal(sk.skid.geo.attributes.position.updateRange.count,12);
for(let i=12;i<sk.MAXSEG+5;i++)sk.addSkid(2,i*.25,0,0,1,0,.8,.12);
sk.flushSkids85();assert.equal(sk.skid.geo.drawRange.count,sk.MAXSEG*6);
sk.clearSkids();assert.equal(sk.skid.geo.drawRange.count,0);assert.equal(sk.skid.i,0);assert(!sk.skid.mesh.visible);
sk.addSkid(2,0,0,0,1,0,.8,.12);sk.addSkid(2,.25,0,0,1,0,.8,.12);sk.flushSkids85();assert.equal(sk.skid.geo.drawRange.count,6);assert.equal(sk.skid.geo.attributes.position.updateRange.offset,0);console.log('Skids: actual buffers draw only written segments; partial GPU uploads and ring reset verified.');
// Empty traffic effects do not upload/draw their large preallocated arrays.
const instFn=vm.runInNewContext(chunk85('function trafficInstances85(','function makeRiders76(')+'\ntrafficInstances85',{});
const im=new THREE.InstancedMesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial(),1600),ver=im.instanceMatrix.version;
instFn(im,0);assert(!im.visible&&im.instanceMatrix.version===ver);instFn(im,3);assert(im.visible&&im.count===3&&im.instanceMatrix.updateRange.count===48&&im.instanceMatrix.version===ver+1);
instFn(im,0);assert(!im.visible&&im.instanceMatrix.version===ver+1);console.log('Traffic internals/fragment instance upload: 25,600 floats -> only active slots, zero when empty.');
// Real reflection scheduling, including garage. At most one auxiliary operation per frame.
const cubeRT=new THREE.WebGLCubeRenderTarget(128,{generateMipmaps:true}),cubeCam=new THREE.CubeCamera(.4,3500,cubeRT),car={root:new THREE.Object3D()},scene=new THREE.Scene(),oldTarget={},dynEnvRT={},bayWalls=[new THREE.Object3D(),new THREE.Object3D()],bayRoof=new THREE.Object3D();
bayWalls[0].visible=false;let target=oldTarget,face=3,mip=2,reflect=0,filter=0,shadowN=0,shadowOnRef=0;
const renderer={toneMapping:THREE.ACESFilmicToneMapping,xr:{enabled:true},shadowMap:{needsUpdate:true},
 getRenderTarget:()=>target,getActiveCubeFace:()=>face,getActiveMipmapLevel:()=>mip,setRenderTarget:(t,f=0,m=0)=>{target=t;face=f;mip=m},
 render:()=>{assert(target===cubeRT&&!car.root.visible&&!renderer.shadowMap.needsUpdate);reflect++}};
const pmrem={fromCubemap:()=>{filter++}};
const refCtx={THREE,MOB:true,state:'menu',selTrack:'touge',car,cubeCam,cubeRT,renderer,pmrem,dynEnvRT,scene,bayWalls,bayRoof,emaMs:16.7};
const ref=vm.runInNewContext(chunk85('const probe64=','function frame(now){')+'\n({updateReflection64,shadowDue85})',refCtx);
let shadowAt=-Infinity,maxGap=0;
for(let t=0;t<60000;t+=1000/60){const op=ref.updateReflection64(t);if(ref.shadowDue85(t,op)){shadowN++;if(op)shadowOnRef++;if(Number.isFinite(shadowAt))maxGap=Math.max(maxGap,t-shadowAt);shadowAt=t}}
assert.equal(reflect,6);assert.equal(filter,1);assert(!bayWalls[0].visible&&bayWalls[1].visible&&bayRoof.visible);assert(shadowN<1900&&shadowN>1700&&shadowOnRef<4&&maxGap<101);
console.log('60s static garage: 6 total cube faces / 1 PMREM;',shadowN,'shadow frames; shadow-reflection overlap',shadowOnRef);
refCtx.state='race';refCtx.emaMs=36;reflect=filter=shadowN=shadowOnRef=0;
for(let t=60000;t<120000;t+=1000/40){car.root.position.x=(t-60000)*.026;const op=ref.updateReflection64(t);if(ref.shadowDue85(t,op)){shadowN++;if(op)shadowOnRef++}}
assert(reflect<190&&filter>10&&shadowN<1300&&shadowOnRef<15);
console.log('60s slow race: auxiliary cube faces',reflect,'PMREM filters',filter,'shadow frames',shadowN,'overlaps',shadowOnRef);
// Actual HUD update logic: map/dial throttled only, immediate floor transition and theme change.
let dial=0,map=0;const els=new Map(),$=id=>{if(!els.has(id))els.set(id,{style:{},dataset:{}});return els.get(id)};
const hudCtx={MOB:true,car:{},$,sc_:{total:0,chain:0,ang:0},save:{money:0},fmtY:n=>'¥'+n,fmtT:n=>String(n),prog:{lap:0,lapT:0,best:0},damagePct:0,track:{parkGroups67:true,parkBranch67:0},fly:{on:false},cyberTheme72:true,instruments30:()=>dial++,drawMini:()=>map++,msgTimer:0,performance};
const hud=vm.runInNewContext(chunk85('let lastHud=','// ---------- очки, круги, зоны ----------')+'\nupdateHUD',hudCtx);
for(let i=0;i<120;i++)hud(1/60,i*1000/60);assert(dial>=59&&dial<=61&&map>=39&&map<=41);
const was=map;hudCtx.track.parkBranch67=1;hud(1/60,1990);assert.equal(map,was+1);console.log('HUD: 120 rendered frames ->',dial,'dial and',map,'minimap paints, immediate parking level update.');
// Warm actual forest attributes batch by batch, without touching live visibility/scene geometry.
(async()=>{
 const realScene=new THREE.Scene(),mats=new THREE.MeshBasicMaterial(),meshes=Array.from({length:29},()=>new THREE.Mesh(new THREE.BoxGeometry(),mats));meshes.forEach(m=>realScene.add(m));
 const T={forestReady59:true,forestTiles59:meshes.slice(0,13).map(wood=>({wood})),individualLeafTiles83:meshes.slice(13,20),forestGroundTiles54:meshes.slice(20)};
 let old={},active=old,seen=new Set(),paints=0,rendered=0;
 const ren={shadowMap:{needsUpdate:true},getRenderTarget:()=>active,getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,setRenderTarget:t=>active=t,render:(tmp,c)=>{assert(tmp!==realScene&&active.width===32&&!ren.shadowMap.needsUpdate);const batch=tmp.children.filter(m=>m.isMesh);assert(batch.length<=12);for(const m of batch){assert(!m.frustumCulled&&meshes.some(orig=>orig.geometry===m.geometry&&orig.material===m.material));seen.add(m.geometry)}rendered++}};
 const warm=vm.runInNewContext(chunk85('async function warmForest85(','async function startRace(fresh){')+'\nwarmForest85',{THREE,track:T,scene:realScene,renderer:ren,progress77(){},paint76:async()=>paints++,console});
 await warm(T);assert.equal(seen.size,29);assert.equal(rendered,3);assert.equal(paints,3);assert(T.warmedForest85&&active===old&&ren.shadowMap.needsUpdate&&realScene.children.length===29&&meshes.every(m=>m.visible));
 await warm(T);assert.equal(rendered,3);console.log('Forest prewarm: all 29 fixture geometry buffers submitted in 3 bounded offscreen batches; repeat skipped, live scene unchanged.')
})().catch(err=>{console.error(err);process.exit(1)});
