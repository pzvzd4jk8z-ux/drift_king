
function trafficRadius225(s,c,l,w,x,z){
return Math.abs(s*x+c*z)*l+Math.abs(c*x+(-s)*z)*w;
}
function trafficContact225(a,b){
const dx=a.x-b.x,dz=a.z-b.z;
if(dx*dx+dz*dz>((a.L+b.L)*.57)**2)return null;
const sa=Math.sin(a.h),ca=Math.cos(a.h),sb=Math.sin(b.h),cb=Math.cos(b.h),al=a.L*.5-.035,aw=a.W*.5-.025,bl=b.L*.5-.035,bw=b.W*.5-.025;
let pen=Infinity,nx=0,nz=0;
for(let k=0;k<4;k++){
const x=k===0?sa:k===1?ca:k===2?sb:cb,z=k===0?ca:k===1?-sa:k===2?cb:-sb;
const d=dx*x+dz*z,p=trafficRadius225(sa,ca,al,aw,x,z)+trafficRadius225(sb,cb,bl,bw,x,z)-Math.abs(d);
if(p<=0)return null;if(p<pen){pen=p;nx=d<0?-x:x;nz=d<0?-z:z}
}
const tx=nz,tz=-nx,ar=trafficRadius225(sa,ca,al,aw,tx,tz),br=trafficRadius225(sb,cb,bl,bw,tx,tz),ha=a.x*tx+a.z*tz,hb=b.x*tx+b.z*tz,t=(Math.max(ha-ar,hb-br)+Math.min(ha+ar,hb+br))*.5;
const nn=(a.x*nx+a.z*nz-trafficRadius225(sa,ca,al,aw,nx,nz)+b.x*nx+b.z*nz+trafficRadius225(sb,cb,bl,bw,nx,nz))*.5;
return {pen,nx,nz,px:t*tx+nn*nx,pz:t*tz+nn*nz};
}
function parkMeshBounds225(mesh,source){
if(!mesh||!source||mesh.count<=0)return false;
if(!source.boundingSphere)source.computeBoundingSphere();
const base=source.boundingSphere;if(!base||!Number.isFinite(base.radius))return false;
const box=new THREE.Box3(),m=new THREE.Matrix4(),sphere=new THREE.Sphere(),lo=new THREE.Vector3(),hi=new THREE.Vector3();box.makeEmpty();
for(let i=0;i<mesh.count;i++){
mesh.getMatrixAt(i,m);sphere.copy(base).applyMatrix4(m);
lo.copy(sphere.center).addScalar(-sphere.radius);hi.copy(sphere.center).addScalar(sphere.radius);box.expandByPoint(lo);box.expandByPoint(hi);
}
const bound=mesh.geometry.boundingSphere=new THREE.Sphere(box.getCenter(new THREE.Vector3()),0);
for(let i=0;i<mesh.count;i++){mesh.getMatrixAt(i,m);sphere.copy(base).applyMatrix4(m);bound.radius=Math.max(bound.radius,bound.center.distanceTo(sphere.center)+sphere.radius)}
bound.radius+=.35;
if(!Number.isFinite(bound.radius)){mesh.frustumCulled=false;return false}
mesh.frustumCulled=true;return true;
}
function warmParkTraffic225(T,renderer,scene){
const room=T?.parkedCells52||[],states=[],meshes=[],ranges=new Map();
const rt=new THREE.WebGLRenderTarget(96,64),old=renderer.getRenderTarget(),oldFace=renderer.getActiveCubeFace(),oldMip=renderer.getActiveMipmapLevel(),oldShadow=renderer.shadowMap.needsUpdate;
const camera=new THREE.PerspectiveCamera(88,1.5,.1,4000);camera.position.set(6,34,48);camera.lookAt(-150,15,45);camera.updateMatrixWorld(true);
try{
for(const c of room){
states.push([c,c.group.visible,c.near?.visible,c.far?.visible]);c.group.visible=true;if(c.near)c.near.visible=true;if(c.far)c.far.visible=true;
c.group.traverse(o=>{
if(!o.isInstancedMesh||!o.geometry||o.count<=0)return;
meshes.push([o,o.count,o.frustumCulled]);o.count=1;o.frustumCulled=false;
const g=o.geometry;if(!ranges.has(g)){
const r=g.drawRange,limit=g.index?.count||g.attributes.position?.count||0;const start=r.start,count=r.count;
ranges.set(g,[start,count]);g.setDrawRange(start,Math.min(3,count,Math.max(0,limit-start)));
}
});
}
renderer.compile(scene,camera);renderer.setRenderTarget(rt);renderer.shadowMap.needsUpdate=false;renderer.render(scene,camera);
return meshes.length;
}finally{
renderer.setRenderTarget(old,oldFace,oldMip);renderer.shadowMap.needsUpdate=oldShadow;rt.dispose();
for(const [g,[start,count]] of ranges)g.setDrawRange(start,count);
for(const [o,count,culled] of meshes){o.count=count;o.frustumCulled=culled}
for(const [c,visible,near,far] of states){c.group.visible=visible;if(c.near)c.near.visible=near;if(c.far)c.far.visible=far}
}
}
