const fs=require('fs'),path=require('path'),assert=require('assert'),vm=require('vm');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js');
const s=fs.readFileSync(root+'/index.html','utf8');
const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const tr=s.slice(s.indexOf('function trafficTypes43()'),s.indexOf('function urbanFacade43('));
THREE.TextureLoader.prototype.loadAsync=async()=>new THREE.Texture();
const context={THREE,console,performance,fetch:async(url)=>({ok:true,arrayBuffer:async()=>{let b=fs.readFileSync(root+'/'+url);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}),MOB:true,C:x=>new THREE.Color(x),glowTex:()=>new THREE.Texture()};
vm.createContext(context);
const api=vm.runInContext(pure+'\n'+tr+'\n({Vehicle,CARS,trafficTypes43,Track,TRACKS,TrafficSim,trafficImpact44,trafficContact44,trafficImpulse44,resetTrafficDamage44,trafficGeometry44,partitionTraffic46,panelGeometry46,trafficMaterial44,makeTrafficView,trafficLampAnchors49})',context);
(async()=>{
 const types=api.trafficTypes43();
 for(const ty of types){
  for(const lod of ['near','far']){
   const g=await api.trafficGeometry44(ty.asset,lod),p=api.partitionTraffic46(g,ty);
   assert.equal(g.index.count,p.index.count); assert(p.attributes.position.count<g.attributes.position.count*1.6);
   const nums=p.userData.panels46.map(a=>a?a.length/3:0);
   if(ty.kind!=='bike')assert(nums[1]>=3&&nums[2]>=3,ty.asset+' '+lod+' missing bumper');
   if(lod==='near')console.log(ty.asset,nums.slice(1).join(', '),'vertex growth', (p.attributes.position.count/g.attributes.position.count).toFixed(2));
   for(let id=1;id<=5;id++){const panel=api.panelGeometry46(p,id);if(panel){assert.equal(panel.index.count,nums[id]*3);assert(panel.boundingBox.min.y>=0.0999);panel.dispose()}}
   if(api.trafficLampAnchors49){
    const anchors=api.trafficLampAnchors49(g,ty);assert.equal(anchors.length,4);g.computeBoundingBox();
    for(let i=0;i<4;i++){const a=anchors[i];assert(Number.isFinite(a.x+a.y+a.z));assert(a.z*(i<2?-1:1)>ty.L*.24);assert(a.z>=g.boundingBox.min.z-.04&&a.z<=g.boundingBox.max.z+.04)}
   }
   const m=api.trafficMaterial44(ty,new THREE.Texture()),shader={vertexShader:THREE.ShaderLib.standard.vertexShader,fragmentShader:THREE.ShaderLib.standard.fragmentShader};m.onBeforeCompile(shader);
   assert(shader.vertexShader.includes('stage46'));assert(shader.fragmentShader.includes('vHide46>.5'));
   if(lod==='near'&&process.env.DRIFT_SHADER_TEST_DIR)fs.writeFileSync(path.join(process.env.DRIFT_SHADER_TEST_DIR,'traffic46-'+ty.asset+'.json'),JSON.stringify(shader));
  }
 }
 const T=new api.Track(api.TRACKS.wangan),sim=new api.TrafficSim(T,{n:40,no:12});sim.init(0);
 let c=sim.cars[0];c.h=0;c.x=0;c.z=0;c.mass=1390;c.W=1.745;c.L=4.46;c.cool=0;c.vx=0;c.vz=0;
 api.resetTrafficDamage44(c);
 function hit(v,j,x,z,vt=0){api.trafficImpact44(c,x,z,c.mass*j,-v,vt)}
 hit(8,4,0,c.L/2);assert.equal(c.parts46[0],1);assert.equal(c.parts46[1],0);
 hit(15,9,0,c.L/2);assert.equal(c.parts46[0],2);assert.equal(c.release46.length,0);
 hit(25,18,0,c.L/2);assert.equal(c.parts46[0],3);assert(c.release46.some(x=>x.id===0));assert.equal(c.parts46[1],0);assert(c.panes46[0]>.4);console.log('progressive front',Array.from(c.parts46),Array.from(c.load46),Array.from(c.panes46));
 api.resetTrafficDamage44(c);hit(25,18,c.W/2,0,10);assert(c.dmg44[2]>0);assert(c.scratch44[2]>0);assert.equal(c.parts46[0],0);assert.equal(c.parts46[1],0);
 api.resetTrafficDamage44(c);hit(35,25,0,-c.L/2);assert.equal(c.parts46[1],3);assert.equal(c.parts46[0],0);
 // Real player collision entry and NPC-NPC impulse, contact side is preserved.
 const pl=new api.Vehicle(api.CARS.s15);pl.reset(0,0,0);pl.vz=40;
 const npc={x:0,z:pl.d.L/2+c.L/2-.15,h:0,L:c.L,W:c.W,mass:1390,vx:0,vz:0,cool:0,y:0};
 api.resetTrafficDamage44(npc);
 pl.resolve36(0,pl.d.L/2,0,-1,pl.d.L/2,0,npc);
 assert(pl.events.length===1);assert(npc.jz>0);assert(npc.dmg44[1]>.1);assert.equal(npc.parts46[0],0);
 console.log('player hit NPC rear',Array.from(npc.parts46),npc.jz.toFixed(1));
 const other={...npc,z:npc.z+npc.L-.2,vz:0};api.resetTrafficDamage44(other);api.resetTrafficDamage44(npc);npc.vz=35;
 const collision=api.trafficContact44(npc,other);assert(collision);
 const impulse=api.trafficImpulse44(npc,other,collision);assert(impulse.j>0);assert(npc.dmg44[0]>0);assert(other.dmg44[1]>0);assert(Math.abs(npc.jz+other.jz)<.00001);
 console.log('NPC-NPC reciprocal impulse',impulse.j.toFixed(1));
 sim.init(0);
 const scene=new THREE.Scene(),grp=new THREE.Group();scene.add(grp);
 const view=api.makeTrafficView(grp,sim);assert(await view.readyPromise);await new Promise(r=>setTimeout(r,150)); 
 c=sim.cars.find(c=>c.alive&&c.type===0);c.pr=0;c.h=0;c.cool=0;c.vx=0;c.vz=0;
 api.trafficImpact44(c,c.x,c.z+c.L/2,c.mass*35,-45,10);
 assert(c.parts46[0]===3);
 view.update();assert(grp.children.some(m=>m.isMesh&&!m.isInstancedMesh));assert(c.release46.length===0);console.log('view actual released pieces',grp.children.filter(m=>m.isMesh&&!m.isInstancedMesh).length);
 for(let i=0;i<1800;i++){sim.update(.05,(i*.05*26)%T.len,{lat:0},26);sim.react();if(i%10===0)view.update();for(const c of sim.cars)if(c.alive)assert(Number.isFinite(c.x+c.z+c.v+c.h));}
 console.log('90 seconds fleet simulation passed');
 if(s.includes('const frustum48=')){
  context.camera=new THREE.PerspectiveCamera(60,1.8,.1,4000);context.camera.position.set(0,2,0);context.camera.lookAt(0,2,1);context.state='race';
  for(const car of sim.cars)car.alive=false;
  for(let i=0;i<3;i++){
   const car=sim.cars[i];car.alive=true;car.type=0;car.x=0;car.y=0;car.z=[25,150,-150][i];car.pr=[400,20,20][i];car.h=0;car.pitch=0;car.v=0;car.vx=0;car.vz=0;api.resetTrafficDamage44(car);
  }
  view.update();const drawn=grp.children.filter(m=>m.isInstancedMesh&&m.geometry.attributes.hit44).reduce((a,m)=>a+m.count,0);
  assert.equal(drawn,2,'camera frustum should skip the distant hidden vehicle only');
  context.camera.lookAt(0,2,-1);view.update();
  assert.equal(grp.children.filter(m=>m.isInstancedMesh&&m.geometry.attributes.hit44).reduce((a,m)=>a+m.count,0),2,'reverse camera should show rear traffic');
  console.log('V48 camera direction and distant traffic culling passed');
  if(s.includes('rearVisible152')){
   context.camera.lookAt(0,2,1);context.veh={x:0,z:0,h:0};context.mirrorActive123=()=>true;
   view.update();assert.equal(grp.children.filter(m=>m.isInstancedMesh&&m.geometry.attributes.hit44).reduce((a,m)=>a+m.count,0),3,'actual rear mirror must retain rear traffic within capture range');
   sim.cars[2].z=-420;view.update();assert.equal(grp.children.filter(m=>m.isInstancedMesh&&m.geometry.attributes.hit44).reduce((a,m)=>a+m.count,0),2,'no outside-capture rear triangles');
   context.mirrorActive123=()=>false;
   console.log('V152 rear mirror view preserves rear traffic without submitting beyond its capture range')
  }
 }
})().catch(e=>{console.error(e);process.exit(1)});
