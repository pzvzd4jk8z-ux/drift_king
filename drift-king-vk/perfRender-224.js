
(function(root){
'use strict';
function withMatrices(scene,inactive,draw){
if(!scene.matrixWorldAutoUpdate)return draw(false);
const previous=scene.matrixWorldAutoUpdate;
try{
if(inactive&&inactive.parent===scene&&inactive.visible===false){
scene.updateWorldMatrix(false,false);scene.matrixWorldNeedsUpdate=false;
for(const child of scene.children)if(child!==inactive)child.updateMatrixWorld(true);
}else scene.updateMatrixWorld();
scene.matrixWorldAutoUpdate=false;
return draw(true);
}finally{scene.matrixWorldAutoUpdate=previous;}
}
function makeParticleUpload(T,geo,entries,cap){
const slots=new Uint32Array(cap),channels=entries.map(([key,source,size])=>{
const target=new source.constructor(source.length);
const a=new T.InstancedBufferAttribute(target,size).setUsage(T.DynamicDrawUsage);
geo.setAttribute(key,a);return {source,target,size,a};
});
geo.instanceCount=0;let count=0;
return {
begin(){count=0},
mark(slot){slots[count++]=slot},
end(){
geo.instanceCount=count;
if(count===0)return false;
for(const {source,target,size,a} of channels){
if(count===cap)target.set(source);
else if(size===1){for(let i=0;i<count;i++)target[i]=source[slots[i]];}
else if(size===3){for(let i=0;i<count;i++){const j=3*slots[i],k=3*i;target[k]=source[j];target[k+1]=source[j+1];target[k+2]=source[j+2];}}
else for(let i=0;i<count;i++){const j=slots[i]*size,k=i*size;for(let n=0;n<size;n++)target[k+n]=source[j+n]}
a.updateRange.offset=0;a.updateRange.count=count*size;a.needsUpdate=true;
}
return true;
},
clear(){count=geo.instanceCount=0;},
get count(){return count;}
};
}
const api={withMatrices,makeParticleUpload};
root.DKPerfRender224=api;
if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis==='object'?globalThis:this);
