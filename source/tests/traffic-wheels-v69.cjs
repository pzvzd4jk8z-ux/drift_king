const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/')),tr=s.slice(s.indexOf('function trafficTypes43()'),s.indexOf('function urbanFacade43('));
THREE.TextureLoader.prototype.loadAsync=async(file)=>{assert(fs.existsSync(path.join(root,file)));return new THREE.Texture()};
const ctx={THREE,console,performance,MOB:true,C:x=>new THREE.Color(x),glowTex:()=>new THREE.Texture(),fetch:async(url)=>({ok:true,arrayBuffer:async()=>{const b=fs.readFileSync(root+'/'+url);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}})};vm.createContext(ctx);
const a=vm.runInContext(pure+tr+'\n({Track,TRACKS,TrafficSim,trafficTypes43,trafficGeometry44,partitionTraffic46,wheelRotate69,wheelAxis69,FUSED69,makeTrafficView,trafficRenderPose68,trafficMaterial44})',ctx);
(async()=>{
 const types=a.trafficTypes43();const out=process.env.OUT;if(out)fs.mkdirSync(out,{recursive:true});
 for(const ty of types){
  for(const lod of ['near','far']){
   const g=await a.trafficGeometry44(ty.asset,lod),geo=a.partitionTraffic46(g,ty),p=geo.attributes.position,pa=geo.attributes.panel46;
   assert.equal(pa.itemSize,2);const tags=new Set();let vertices=0;
   for(let i=0;i<p.count;i++){
    const tag=pa.getY(i),axis=a.wheelAxis69(ty,tag),xyz=[p.getX(i),p.getY(i),p.getZ(i)];
    const xyz2=a.wheelRotate69(...xyz,axis,.8);
    if(!tag){assert.deepEqual(xyz2,xyz);const u=geo.attributes.uv;if(u.getX(i)<-.5&&u.getY(i)>.7)assert.equal(pa.getX(i),0,'static chassis cannot detach with a bumper');continue}
    assert(axis&&pa.getX(i)===0);tags.add(tag);vertices++;
    const [cy,cz,ry,rz]=axis;const r=p=>Math.hypot((p[1]-cy)/ry,(p[2]-cz)/rz);
    assert(Math.abs(r(xyz)-r(xyz2))<1e-6&&xyz[0]===xyz2[0]);assert(r(xyz)<1.015,'wheel remains within true circular radius');
   }
   for(let j=0;j<geo.index.count;j+=3){const v=geo.index.array;const t=pa.getY(v[j]);assert(t===pa.getY(v[j+1])&&t===pa.getY(v[j+2]),'no body/wheel vertex tearing')}
   assert.equal(tags.size,ty.asset==='scania-semi'?5:2,ty.asset+' '+lod);
   if(out&&lod===(process.env.QA164_LOD||'near')){
    const shader={vertexShader:THREE.ShaderLib.standard.vertexShader,fragmentShader:THREE.ShaderLib.standard.fragmentShader,uniforms:{}};a.trafficMaterial44(ty,new THREE.Texture()).onBeforeCompile(shader);
    fs.writeFileSync(out+'/'+ty.asset+'.json',JSON.stringify({ty,vs:shader.vertexShader,fs:shader.fragmentShader,fused:false}));
    const data=new Float32Array(p.count*10);
    for(let i=0;i<p.count;i++)data.set([p.getX(i),p.getY(i),p.getZ(i),geo.attributes.normal.getX(i),geo.attributes.normal.getY(i),geo.attributes.normal.getZ(i),geo.attributes.uv.getX(i),geo.attributes.uv.getY(i),pa.getX(i),pa.getY(i)],i*10);
    fs.writeFileSync(out+'/'+ty.asset+'.vertices',Buffer.from(data.buffer));fs.writeFileSync(out+'/'+ty.asset+'.indices',Buffer.from(new Uint32Array(geo.index.array).buffer))
   }
   if(lod==='near')console.log(ty.asset,vertices+' circular 3D wheel vertices / '+tags.size+' axles')
  }
 }
 const T=new a.Track(a.TRACKS.wangan),sim=new a.TrafficSim(T,{n:52,no:19});sim.setDensity(38,14);
 for(const speed of [38,-38,0]){
  let s0=220;sim.init(s0);let sums=[0,0,0,0],active=0,min=99,max=0,steps=0,t0=performance.now();
  for(let i=0;i<60*90;i++){
   s0=(s0+speed/60+T.len)%T.len;sim.update(1/60,s0,{lat:99,vAlong66:speed},Math.abs(speed));sim.react();
   if(i%60===0){
    const c=sim.cars.filter(c=>c.alive);active+=c.length;steps++;min=Math.min(min,c.length);max=Math.max(max,c.length);
    for(const o of c){const d=sim.wrap(o.s-s0);sums[(o.onc?2:0)+(d<0?1:0)]++;assert(Number.isFinite(o.wheel69+o.x+o.z));}
   }
  }
  assert(active/steps>=47&&max<=52&&sums.every(n=>n/steps>3));console.log('default dense flow speed',speed,'average active',(active/steps).toFixed(1),'min/max',min,max,'quadrants',sums.map(n=>(n/steps).toFixed(1)),'CPU ms/tick',((performance.now()-t0)/(60*90)).toFixed(3));
 }
 sim.setDensity(52,19);sim.init(400);assert(sim.cars.filter(c=>c.alive).length>=65);
 const G=new THREE.Group(),scene=new THREE.Scene();scene.add(G);const v=a.makeTrafficView(G,sim);assert(await v.readyPromise);v.update();
 const c=sim.cars.find(c=>c.alive&&c.v>10);const before=c.wheel69;sim.update(1/60,400,{lat:99},0);assert(c.wheel69>before);v.update(-1/120);
 for(const o of G.children.filter(o=>o.isInstancedMesh&&o.geometry.attributes.tint44)){assert.equal(o.geometry.attributes.tint44.itemSize,4);assert.equal(o.geometry.attributes.panel46.itemSize,2);assert(o.count<=71)}
 console.log('Both LODs, 13 independent original cars, physical rotation distance and density checked');
})().catch(e=>{console.error(e);process.exit(1)});
