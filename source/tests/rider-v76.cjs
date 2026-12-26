const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const A=vm.runInNewContext(pure+chunk('function trafficTypes43(){','// Individual panel seams')+chunk('function makeRiderGeometry76(','function makeTrafficView(')+'\n({Track,TRACKS,TrafficSim,Vehicle,CARS,trafficImpact44,trafficImpulse44,resetTrafficDamage44,ejectRider76,stepRider76,bikeGround76,makeRiderGeometry76,makeRiders76})',{THREE,console});
const T=new A.Track(A.TRACKS.wangan);
const sim=new A.TrafficSim(T,{n:1,no:0}),bike=sim.cars[0],ty=sim.types.findIndex(t=>t.kind==='bike');
const position=(c)=>{Object.assign(c,{type:ty,mass:285,L:1.985,W:.70,h:0,alive:true,s:200,v:25,vd:25,lat:0,lane:2,to:2,lcT:0,onc:false,fade:1,pr:100});sim.pose(c);A.resetTrafficDamage44(c)}
position(bike);A.trafficImpact44(bike,bike.x+.3,bike.z,285*.8,1.1,10,1,0);assert(!bike.rider76&&!bike.wreck44,'gentle scrape must not eject');
A.trafficImpact44(bike,bike.x+.3,bike.z,285*4.2,5.4,8,1,0);assert(bike.rider76&&bike.wreck44);
const r=bike.rider76,ix=r.x,iz=r.z;assert(r.phase===0);
A.trafficImpact44(bike,bike.x+.3,bike.z,285*9,13,6,1,0);assert.strictEqual(bike.rider76,r,'no duplication on repeated hit');
let landed=0,maxY=0;
for(let j=0;j<600;j++){A.stepRider76(r,T,1/60);assert(Number.isFinite(r.x+r.y+r.z+r.h+r.vx));if(r.phase===1)landed++;maxY=Math.max(maxY,r.y)}
assert(r.phase===2&&landed>10&&r.vx===0&&r.vz===0&&Math.hypot(r.x-ix,r.z-iz)>8,'ballistic flight and finite road slide');
assert(Math.abs(r.y-T.query(r.x,r.z,r.idx,{}).y-.15)<.12);
console.log('biker landed, slid, stopped after real road queries. travel',Math.hypot(r.x-ix,r.z-iz).toFixed(1),'m; max y',maxY.toFixed(2));
A.resetTrafficDamage44(bike);assert(!bike.rider76&&!bike.wreck44);
position(bike);A.trafficImpact44(bike,bike.x,bike.z-.7,285*2,2.4,0,0,-1);assert(!bike.rider76);
A.trafficImpact44(bike,bike.x,bike.z-.7,285*6,7,0,0,-1);assert(bike.rider76);
// Player collision passes exactly the same impulse into the bike state.
for(const speed of [1.1,10]){
 position(bike);bike.h=0;bike.x=0;bike.z=0;bike.y=0;bike.vx=0;bike.vz=25;
 const player=new A.Vehicle(A.CARS.rx7);player.reset(-((player.d.W+bike.W)*.5-.12),0,0);player.vx=speed;player.vz=25;
 assert(player.bump(bike));assert.equal(!!bike.rider76,speed>5);
}
const group=new THREE.Group(),V=A.makeRiders76(group,8),q=new THREE.Quaternion();
V.begin();V.add(bike,bike.y,q,12);V.add(bike,bike.y,q,160);V.end();assert.equal(V.seated.count,1);assert.equal(V.distant.count,1);
V.begin();V.falls(bike,20,0);V.end();assert.equal(V.seated.count,0);let m=V.pool.get(bike.id);assert(m.visible&&m.morphTargetInfluences.length===2);
bike.rider76.air=.4;bike.rider76.phase=1;bike.rider76.settle=.5;V.falls(bike,20,0);assert(m.morphTargetInfluences[1]>.99&&m.morphTargetInfluences[0]<.001);
A.resetTrafficDamage44(bike);V.begin();V.end();assert(!m.visible);
const near=A.makeRiderGeometry76(0),air=A.makeRiderGeometry76(1),down=A.makeRiderGeometry76(2);
assert(near.attributes.position.count===air.attributes.position.count&&air.attributes.position.count===down.attributes.position.count);
for(const g of [near,air,down]){g.computeBoundingBox();assert(g.attributes.position.array.every(Number.isFinite)&&g.attributes.normal.array.every(Number.isFinite));console.log('rider',g.attributes.position.count/3,'tris bounds',g.boundingBox.min.toArray().map(x=>x.toFixed(2)),g.boundingBox.max.toArray().map(x=>x.toFixed(2)))}
assert(V.distant.geometry.attributes.position.count<near.attributes.position.count*.66);
for(const lod of ['near','far']){
 const orig=fs.readFileSync(root+(lod==='near'?'/traffic45/vfr-near.bin':'/traffic48/vfr-far.bin')),b=fs.readFileSync(root+'/traffic76/vfr-'+lod+'.bin');
 const n=b.readUInt32LE(0),k=b.readUInt32LE(4);assert(n===orig.readUInt32LE(0)&&k<orig.readUInt32LE(4));assert.equal(b.length,8+n*32+k*4);
 const p=new Float32Array(b.buffer,b.byteOffset+8,n*3),idx=new Uint32Array(b.buffer,b.byteOffset+8+n*32,k);assert(idx.every(i=>i<n&&p[i*3+1]<1.11),'no baked rider');console.log(lod,'clean bike',k/3,'triangles, retained original wheel indexing');
}
if(process.env.OUT){
 const out=process.env.OUT;fs.mkdirSync(out,{recursive:true});let index=0,batches=[],cams=[];
 function add(g,translation,rotation,specimen,name,texture){
  const pos=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv,col=g.attributes.color,ids=g.index?.array||Array.from({length:pos.count},(_,i)=>i),buf=[],v=new THREE.Vector3(),nv=new THREE.Vector3();
  for(const i of ids){v.fromBufferAttribute(pos,i).applyQuaternion(rotation).add(translation);nv.fromBufferAttribute(n,i).applyQuaternion(rotation);buf.push(v.x,v.y,v.z,nv.x,nv.y,nv.z,uv?.getX(i)||0,uv?.getY(i)||0,col?.getX(i)??1,col?.getY(i)??1,col?.getZ(i)??1,0,0,0,0)}
  const file=out+'/m'+index+++'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(buf).buffer));batches.push({file,count:ids.length,name,specimen,basic:false,alpha:0,map:texture?{file:root+'/traffic45/vfr.jpg',flip:true,clampS:true}:null,normal:null,color:[1,1,1]});
 }
 const b=fs.readFileSync(root+'/traffic76/vfr-near.bin'),n=b.readUInt32LE(0),k=b.readUInt32LE(4),g=new THREE.BufferGeometry();
 for(const [name,off,m] of [['position',8,3],['normal',8+n*12,3],['uv',8+n*24,2]])g.setAttribute(name,new THREE.BufferAttribute(new Float32Array(b.buffer,b.byteOffset+off,n*m),m));g.setIndex(new THREE.BufferAttribute(new Uint32Array(b.buffer,b.byteOffset+8+n*32,k),1));
 add(g,new THREE.Vector3(),q,'sit','VFR',true);add(near,new THREE.Vector3(0,.92,-.22),q,'sit','rider',false);
 const lean=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,1.46));add(g,new THREE.Vector3(0,A.bikeGround76(1.46),0),lean,'fall','VFR',true);add(down,new THREE.Vector3(1.25,.15,-.2),q,'fall','rider lying',false);
 add(air,new THREE.Vector3(0,1.0,0),q,'air','airborne rider',false);
 for(const [specimen,from,target] of [['sit',[3,1.85,2.5],[0,.8,0]],['sit',[3,1.3,-1.7],[0,.8,0]],['sit',[3.8,1.2,.25],[0,.8,0]],['fall',[3.8,2.8,3.8],[.6,.38,0]],['air',[3,1.9,1.5],[0,1.1,0]]])cams.push({specimen,from,target,phase:[0,0,0,0]});
 fs.writeFileSync(out+'/scene.json',JSON.stringify({batches,cams}));
}
console.log('V76 rider geometry, actual crash trigger, flight, rest and LOD checks passed');
