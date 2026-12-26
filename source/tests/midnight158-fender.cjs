const fs=require('fs'),path=require('path'),zlib=require('zlib'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const {geometry,position,shellIndices,archIndices}=require('../tools/midnight157-arches.cjs');
const {projection,project}=require('../tools/midnight158-fender.cjs');
const base=process.env.MN158_ASSETS||path.resolve(__dirname,'../dist/midnight153');
for(const id of ['rx7','supra','r34']){
 const m=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(base,id+'.bin')))),cache=new Map(),shells=shellIndices(m),ids=archIndices(m);
 assert(m.archRepair158.singleSurface158&&m.archRepair158.playerUntouched);assert.equal(ids.length,4);
 let total=0,protrusions=0,worst=0;
 for(const i of ids){const q=m.near[i],a=q.arch158,n=a.wheel,w=m.archRepair158.wheels.find(w=>w.wheel===n),s=Math.sign(m.wheels[n].pivot[0]),cz=w.center[1],g=geometry(m,i,cache),p=projection(m,shells,s,cz,cache),M=new THREE.Matrix4().fromArray(q.matrix);
  assert(a.singleSurface&&a.seamDropouts===0&&a.originalSeamPoints>100);assert(w.radius-w.swept>=.030);
  assert.equal(q.m[0],m.near[shells[0]].m);assert.deepEqual(q.m,m.far[i].m);
  let local=0,over=0;
  // Face-centred samples on the painted replacement, not the inner liner.
  for(let j=0;j<q.groups[0].count;j+=3){const v=new THREE.Vector3();for(let k=0;k<3;k++)v.add(new THREE.Vector3(...position(g,g.idx[j+k])));v.divideScalar(3).applyMatrix4(M);const [u,t,h]=project(v.toArray(),s),hit=p.hit(u,t);if(hit){const d=hit.h-h;worst=Math.max(worst,d);if(d>.004)over++}local++}
  total+=local;protrusions+=over;console.log(id,'wheel',n,'seam',a.originalSeamPoints,'clearance',+(w.radius-w.swept).toFixed(4),'samples',local,'source above formed skin >4mm',over)
 }
 assert(protrusions<=Math.ceil(total*.007),id+' protruding source faces '+protrusions+'/'+total+' worst '+worst);console.log(id,'all four formed arches verified',total,protrusions,'maximum source protrusion',worst.toFixed(5))
}
