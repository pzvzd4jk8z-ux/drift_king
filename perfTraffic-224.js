
function trafficPartition224(geo,ty,panel,seams){
const T=THREE,src=geo.index.array,ap=geo.attributes.position,an=geo.attributes.normal,auv=geo.attributes.uv,tags=geo.userData.wheel69;
const direct=a=>a&&!a.normalized&&!a.isInterleavedBufferAttribute&&ArrayBuffer.isView(a.array);
const fast=direct(ap)&&direct(an)&&direct(auv),P=ap.array,N=an.array,U=auv.array;
const x=k=>fast?P[3*k]:ap.getX(k),y=k=>fast?P[3*k+1]:ap.getY(k),z=k=>fast?P[3*k+2]:ap.getZ(k),ny=k=>fast?N[3*k+1]:an.getY(k),ux=k=>fast?U[2*k]:auv.getX(k),uy=k=>fast?U[2*k+1]:auv.getY(k);
const buckets=Array.from({length:6},()=>[]),remap=new Int32Array(ap.count*6);remap.fill(-1);
const orig=new Uint32Array(src.length),panels=new Uint8Array(src.length),idx=new Uint32Array(src.length);let count=0;
function hardware(k){return !tags?.[k]&&ux(k)<-.5&&uy(k)>.70}
function map(k,id){const key=k*6+id;let j=remap[key];if(j<0){j=count++;remap[key]=j;orig[j]=k;panels[j]=id}return j}
for(let i=0;i<src.length;i+=3){
const a=src[i],b=src[i+1],c=src[i+2];
const wheel=tags?.[a]&&tags[a]===tags[b]&&tags[b]===tags[c];
const hw=hardware(a)&&hardware(b)&&hardware(c);
let id=wheel||hw||Math.min(y(a),y(b),y(c))<.10?0:panel(ty,(x(a)+x(b)+x(c))/3,(y(a)+y(b)+y(c))/3,(z(a)+z(b)+z(c))/3,(ny(a)+ny(b)+ny(c))/3);
if(id===5){const seam=seams[ty.asset];if(Math.min(z(a),z(b),z(c))<(seam[4]-.065)*ty.L*.5||Math.max(y(a),y(b),y(c))>seam[5]+.19)id=0}
buckets[id].push(a,b,c);idx[i]=map(a,id);idx[i+1]=map(b,id);idx[i+2]=map(c,id);
}
const out=new T.BufferGeometry();
for(let i=0;i<count;i++)if(buckets[panels[i]].length<9)panels[i]=0;
for(const [name,attr] of Object.entries(geo.attributes)){
const n=attr.itemSize,a=new Float32Array(count*n),source=attr.array;
for(let i=0;i<count;i++){const j=orig[i]*n,o=i*n;for(let k=0;k<n;k++)a[o+k]=source[j+k]}
out.setAttribute(name,new T.BufferAttribute(a,n));
}
const packed=new Float32Array(count*2);for(let i=0;i<count;i++){packed[2*i]=panels[i];packed[2*i+1]=tags?.[orig[i]]||0}
out.setAttribute('panel46',new T.Float32BufferAttribute(packed,2));out.setIndex(new T.BufferAttribute(count>=65536?idx:new Uint16Array(idx),1));out.computeBoundingSphere();
out.userData.panels46=buckets.map((list,id)=>id&&list.length>=9?list.map(k=>remap[k*6+id]):null);
return out;
}
const detachedTraffic224=new WeakMap();
function cacheTrafficPanels224(g,build){
let m=detachedTraffic224.get(g);if(m)return m;
m=new Map();for(let i=1;i<=5;i++){const q=build(g,i);if(q)m.set(i,q)}detachedTraffic224.set(g,m);return m;
}
function cloneTrafficPanel224(g,id,build){
const m=detachedTraffic224.get(g);return m?(m.get(id)?.clone()||null):build(g,id);
}
function trafficAttr224(a,j,x,y,z,w){
const p=a.array,i=j*4;
x=Math.fround(x);y=Math.fround(y);z=Math.fround(z);w=Math.fround(w);
if(Object.is(p[i],x)&&Object.is(p[i+1],y)&&Object.is(p[i+2],z)&&Object.is(p[i+3],w))return;
p[i]=x;p[i+1]=y;p[i+2]=z;p[i+3]=w;
const lo=a._dkDirtyLo224,hi=a._dkDirtyHi224;
a._dkDirtyLo224=lo===undefined?i:Math.min(lo,i);a._dkDirtyHi224=hi===undefined?i+4:Math.max(hi,i+4);
}
function trafficCommitAttr224(a){
let lo=a._dkDirtyLo224,hi=a._dkDirtyHi224;if(lo===undefined)return false;
const r=a.updateRange;if(r.count>=0){lo=Math.min(lo,r.offset);hi=Math.max(hi,r.offset+r.count)}
r.offset=lo;r.count=hi-lo;a.needsUpdate=true;a._dkDirtyLo224=a._dkDirtyHi224=undefined;return true;
}
async function trafficWarmFence224(renderer){
const gl=renderer.getContext?.();if(!gl?.fenceSync||!gl.clientWaitSync||!gl.deleteSync)return;
let sync=null;
try{
sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!sync)return;gl.flush?.();
for(let n=0;n<8;n++){if(gl.clientWaitSync(sync,0,0)!==gl.TIMEOUT_EXPIRED)break;if(n<7)await new Promise(r=>setTimeout(r,8))}
}catch(e){ }
finally{if(sync)try{gl.deleteSync(sync)}catch(e){}}
}
async function warmNeo224(T,renderer,scene,origin,paint){
const M=T?.neo177;if(!M?.visuals?.length||M.warmed224)return false;
const Three=THREE,rt=new Three.WebGLRenderTarget(64,48),old=renderer.getRenderTarget(),oldFace=renderer.getActiveCubeFace(),oldMip=renderer.getActiveMipmapLevel(),shadow=renderer.shadowMap.needsUpdate,
wc=new Three.PerspectiveCamera(60,4/3,.1,1000),states=M.visuals.map(v=>({v,visible:v.root.visible,pos:v.root.position.clone(),q:v.root.quaternion.clone(),nodes:[]}));
let fence=null;
try{
for(let i=0;i<states.length;i++){
const s=states[i],r=s.v.root;r.visible=true;r.position.copy(origin);r.position.x+=(i-.5)*3;r.quaternion.identity();
r.traverse(o=>{if(o.isMesh||o.isSprite){s.nodes.push([o,o.frustumCulled]);o.frustumCulled=false}});r.updateMatrixWorld(true);
}
wc.position.set(origin.x+7,origin.y+2.8,origin.z+8);wc.lookAt(origin.x,origin.y+.8,origin.z);wc.updateMatrixWorld(true);
renderer.compile(scene,wc);renderer.setRenderTarget(rt);renderer.shadowMap.needsUpdate=true;renderer.render(scene,wc);
fence=trafficWarmFence224(renderer);M.warmed224=true;return true;
}finally{
renderer.setRenderTarget(old,oldFace,oldMip);renderer.shadowMap.needsUpdate=shadow;rt.dispose();
for(const s of states){const r=s.v.root;r.visible=s.visible;r.position.copy(s.pos);r.quaternion.copy(s.q);for(const [o,c] of s.nodes)o.frustumCulled=c;r.updateMatrixWorld(true)}
if(fence)await fence;
if(typeof paint==='function')await paint();
}
}
