const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),zlib=require('zlib'),cp=require('child_process');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),mod=fs.readFileSync(path.resolve(__dirname,'../tools/midnight146-module.js'),'utf8');
assert(s.includes(mod),'inline actual runtime');const start=mod.indexOf('function mnLod163('),end=mod.indexOf('function mnLamps146(',start);
const a=vm.runInNewContext(mod.slice(start,end)+'\n({mnLod163,mnPass163,mnWarm163})',{THREE,console});
const scene=new THREE.Scene(),M={visuals:[]},T={midnight146:M};
for(let i=0;i<4;i++){const root=new THREE.Group(),near=new THREE.Group(),far=new THREE.Group();near.add(new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial()));far.add(new THREE.Mesh(new THREE.SphereGeometry(),new THREE.MeshStandardMaterial()));far.visible=false;root.add(near,far);root.position.set(1+i,0,-12-i*10);root.rotation.y=i*.2;root.visible=i!==3;scene.add(root);const q={root,mnLOD153:{body:[near,far]},mnFar153:false,mnSignal:[new THREE.Sprite(new THREE.SpriteMaterial())]};q.mnSignal[0].visible=false;root.add(q.mnSignal[0]);M.visuals.push(q)}
const first=M.visuals[0],cap=new THREE.PerspectiveCamera(60,1.8,.1,300);cap.position.set(0,1.5,0);cap.lookAt(0,1.5,-100);
M.visuals[1].root.position.z=45;M.visuals[2].root.position.x=100;M.visuals[2].root.position.z=5;
const orig=M.visuals.map(v=>v.root.visible);
a.mnPass163(T,cap,()=>assert.deepEqual(M.visuals.map(v=>v.root.visible),[true,false,false,false]));
assert.deepEqual(M.visuals.map(v=>v.root.visible),orig);
cap.lookAt(0,1.5,100);a.mnPass163(T,cap,()=>assert.deepEqual(M.visuals.map(v=>v.root.visible),[false,true,false,false]));
assert.deepEqual(M.visuals.map(v=>v.root.visible),orig);
assert(a.mnLod163(first,120,760,false));assert(!a.mnLod163(first,30,760,false));
assert(!a.mnLod163(first,100,1800,false));assert(a.mnLod163(first,100,1800,true));
first.mnFar153=true;assert(a.mnLod163(first,60,1000,false));assert(!a.mnLod163(first,35,1000,true));first.mnFar153=false;
const snapshot=()=>M.visuals.map(v=>({p:v.root.position.toArray(),q:v.root.quaternion.toArray(),visible:v.root.visible,lod:v.mnLOD153.body.map(x=>x.visible),signal:v.mnSignal.map(x=>x.visible),cull:v.mnLOD153.body.map(x=>x.children[0].frustumCulled)}));
const before=snapshot(),oldTarget={},passes=[],painted=[],compiled=[];let target=oldTarget,finished=0;
const r={getContext:()=>({finish:()=>finished++}),shadowMap:{needsUpdate:true},getRenderTarget:()=>target,getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,setRenderTarget:t=>target=t,compile:(s,c)=>{assert(s===scene&&target.width===64);compiled.push(c)},render:(s,c)=>{assert(s===scene&&target.width===64);const visible=M.visuals.filter(v=>v.root.visible);assert.equal(visible.length,1);const v=visible[0],lod=v.mnLOD153.body[1].visible?1:0;assert.equal(v.mnLOD153.body[0].visible,lod===0);assert(v.mnSignal[0].visible&&!v.mnLOD153.body[lod].children[0].frustumCulled);assert.equal(r.shadowMap.needsUpdate,lod===0);passes.push([M.visuals.indexOf(v),lod])}};
(async()=>{await a.mnWarm163(T,r,scene,new THREE.Vector3(5,0,10),async()=>{},(i,n)=>painted.push([i,n]));assert.deepEqual(passes,[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1]]);assert.equal(compiled.length,8);assert.equal(finished,1);assert.equal(painted.length,8);assert.deepEqual(snapshot(),before);assert(target===oldTarget&&r.shadowMap.needsUpdate&&M.warmed163);
 await a.mnWarm163(T,r,scene,new THREE.Vector3(),async()=>{});assert.equal(passes.length,8);
 // A failed GPU pass also restores visibility/pose/LOD and renderer state.
 M.warmed163=false;const old=r.render;r.render=()=>{throw Error('GPU stub')};await assert.rejects(a.mnWarm163(T,r,scene,new THREE.Vector3(),async()=>{}));assert.deepEqual(snapshot(),before);assert(target===oldTarget&&r.shadowMap.needsUpdate&&!M.warmed163);r.render=old;
 // Verify all original loaded source attributes and material streams are exactly
 // those of the previous release, with only optional extra indices for distance.
 for(const id of ['p930','rx7','supra','r34']){
  const now=JSON.parse(zlib.gunzipSync(fs.readFileSync(root+'/midnight153/'+id+'.bin'))),eco=now.eco163;delete now.eco163;
  const prior=JSON.parse(zlib.gunzipSync(cp.execFileSync('git',['show','65d49fca382502c6bf2720ce40f8649a488d2ea3:dist/midnight153/'+id+'.bin'],{cwd:path.resolve(__dirname,'..'),maxBuffer:20e6})));
  assert.deepEqual(now,prior,id+' V162 models fully preserved');assert(Object.keys(eco).length>0);
  for(const [i,q] of Object.entries(eco)){const base=now.far[i];assert(q.t<base.t&&q.t>0);assert.equal(Buffer.from(q.i,'base64').length,q.t*3*(q.wide?4:2))}
 }
 assert(s.indexOf('await mnWarm163(track,renderer,scene')>s.indexOf('async function startRace(fresh)'));
 assert(s.indexOf('await mnWarm163(track,renderer,scene')<s.indexOf("await stage76('Всё готово',100)",s.indexOf('async function startRace(fresh)')));
 console.log('All 8 near/far prewarm passes, shadow variants, state/failure restoration, camera-specific culling, pixel-aware LOD, unchanged V162 source model streams: PASS');
})().catch(e=>{console.error(e);process.exit(1)});
