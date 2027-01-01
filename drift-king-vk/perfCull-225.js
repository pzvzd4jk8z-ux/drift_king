
(function(root){
'use strict';
const tags=new WeakMap(),installed=new WeakSet();
function install(T){
const proto=T.Frustum.prototype;if(installed.has(proto))return;installed.add(proto);
const original=proto.intersectsObject;
proto.intersectsObject=function(o){
const rec=tags.get(o);if(!rec)return original.call(this,o);
if(o.geometry!==rec.geo||o.geometry.attributes.position!==rec.pos||rec.pos.version!==rec.posVersion||o.material!==rec.mat||o.material.onBeforeCompile!==rec.shader||o.material.displacementMap!==rec.displacement||rec.instances&&(o.instanceMatrix!==rec.instanceMatrix||o.instanceMatrix.version!==rec.matrixVersion||o.count!==rec.count))return true;
if(!rec.instances&&!original.call(this,o))return false;
const e=o.matrixWorld.elements,last=rec.last;let changed=!rec.valid;
if(!changed)for(let i=0;i<16;i++)if(e[i]!==last[i]){changed=true;break;}
if(changed){for(let i=0;i<16;i++)if(!Number.isFinite(e[i]))return true;rec.box.copy(rec.local).applyMatrix4(o.matrixWorld);for(let i=0;i<16;i++)last[i]=e[i];rec.valid=true;}
return this.intersectsBox(rec.box);
};
}
function register(T,o,local,instances){
if(local.isEmpty()||![local.min.x,local.min.y,local.min.z,local.max.x,local.max.y,local.max.z].every(Number.isFinite))return false;
install(T);const geo=o.geometry,pos=geo.attributes.position;
tags.set(o,{geo,pos,posVersion:pos.version,mat:o.material,shader:o.material.onBeforeCompile,displacement:o.material.displacementMap,instances,instanceMatrix:o.instanceMatrix,matrixVersion:o.instanceMatrix?.version,count:o.count,local,box:new T.Box3(),last:new Float64Array(16),valid:false});
if(instances)o.frustumCulled=true;return true;
}
function mesh(T,o){
if(!o?.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.material||Array.isArray(o.material)||o.material.displacementMap||!o.geometry?.attributes.position||o.geometry.morphAttributes.position?.length)return false;
const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const local=g.boundingBox.clone();local.expandByScalar(.025);return register(T,o,local,false);
}
function instances(T,o){
if(!o?.isInstancedMesh||o.count<1||Array.isArray(o.material)||!(o.material.isMeshStandardMaterial||o.material.isMeshBasicMaterial)||o.material.transparent||o.material.onBeforeCompile!==T.Material.prototype.onBeforeCompile||o.material.displacementMap||o.geometry.morphAttributes.position?.length)return false;
const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const local=new T.Box3(),b=new T.Box3(),m=new T.Matrix4();
for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);local.union(b.copy(g.boundingBox).applyMatrix4(m));}
local.expandByScalar(.025);return register(T,o,local,true);
}
const api={mesh,instances,record:o=>tags.get(o)};root.DKPerfCull225=api;
if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis==='object'?globalThis:this);
