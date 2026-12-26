// V160: repair the PLAYER RX-7's original scan locally, before creating
// deformation rest buffers, cabin anchors or paint overlays. All original
// retained triangles stay bit-exact. The small independent repair asset
// contains only the replaced metal and four formed arches.
var rx7Fender160Data=null,rx7Fender160Promise=null;
function rx7Fender160Bytes(s){
 const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a;
}
function rx7Fender160Unshuffle(s,T,shape,count){
 const b=rx7Fender160Bytes(s),out=new T(count),v=new Uint8Array(out.buffer),w=T.BYTES_PER_ELEMENT,n=count/shape;
 if(!Number.isInteger(n)||b.length!==v.length)throw Error('RX7 fender stream length');
 for(let k=0;k<shape;k++)for(let j=0;j<w;j++)for(let i=0;i<n;i++)v[(i*shape+k)*w+j]=b[(k*w+j)*n+i];
 return out;
}
function rx7Fender160Decode(raw){
 const q=JSON.parse(new TextDecoder().decode(raw));
 if(q.version!==160||q.srcFaces!==51807||q.meshes?.length!==5||q.wheels?.length!==4||q.anchors?.length!==48)throw Error('RX7 fender repair schema');
 const rm=rx7Fender160Bytes(q.rm);if(rm.length!==Math.ceil(q.srcFaces/8))throw Error('RX7 fender source mask');
 let removed=0;for(let i=0;i<q.srcFaces;i++)removed+=(rm[i>>3]>>(i&7))&1;if(removed!==q.removed)throw Error('RX7 fender mask count');
 const meshes=q.meshes.map(m=>{
  if(!Number.isInteger(m.n)||m.n<3||m.n>=65536||!Number.isInteger(m.t)||m.t<1||m.t>22000)throw Error('RX7 fender geometry limit');
  const a={};for(const [k,size] of Object.entries({position:3,normal:3,uv:2,aTop:1,aExt:1,color:3})){
   const r=m.a[k];if(!r||r[0]!==size)throw Error('RX7 fender attribute '+k);
   let v;if(r[1]){if(!Number.isFinite(r[1])||r[1]<1||r[1]>20000)throw Error('RX7 fender scale');v=Float32Array.from(rx7Fender160Unshuffle(r[2],Int16Array,size,m.n*size),x=>x/r[1])}
   else{if(!Array.isArray(r[2])||r[2].length!==size||!r[2].every(Number.isFinite))throw Error('RX7 fender constant');v=new Float32Array(m.n*size);for(let i=0;i<m.n;i++)v.set(r[2],i*size)}
   a[k]={size,v}
  }
  const i=rx7Fender160Unshuffle(m.i,Uint16Array,3,m.t*3);for(let k=3;k<i.length;k++)i[k]+=i[k-3];if(i.some(k=>k>=m.n))throw Error('RX7 fender invalid index');
  return {a,i,n:m.n,t:m.t,groups:m.groups||[]};
 });
 return {...q,rm,meshes};
}
async function loadRx7Fender160(){
 if(rx7Fender160Data)return rx7Fender160Data;if(rx7Fender160Promise)return rx7Fender160Promise;
 rx7Fender160Promise=(async()=>{const r=await fetch('models/rx7-fender160.bin?v=160');if(!r.ok)throw Error('RX7 fender '+r.status);const b=new Uint8Array(await r.arrayBuffer()),raw=b[0]===31&&b[1]===139?await vkGzip140(b,true,3*1024*1024):b;rx7Fender160Data=rx7Fender160Decode(raw);return rx7Fender160Data})();
 try{return await rx7Fender160Promise}catch(e){console.warn('RX7 fender repair unavailable',e);return null}finally{rx7Fender160Promise=null}
}
function rx7Fender160Install(g,d,wheels,wide=false){
 const r=rx7Fender160Data;if(d.id!=='rx7'||!r||!wheels?.every(Boolean)||g.index.count!==r.srcFaces*3||g.attributes.position.count!==r.srcVertices)return false;
 const P=g.attributes.position.array,I=g.index.array;
 // Validate the actual prepared source around the replaced region before
 // applying the ordinal recipe. A flipped/alternate wheel scan uses
 // the old fitting code, never an incompatible cut.
 for(const [t,v] of r.anchors){for(let j=0;j<3;j++){const k=I[3*t+j]*3;for(let z=0;z<3;z++)if(Math.abs(P[k+z]-v[3*j+z]/10000)>.0015)return false}}
 const old=g.attributes,keep=new Int32Array(old.position.count).fill(-1),used=[],indices=[];
 for(let t=0;t<r.srcFaces;t++){
  if((r.rm[t>>3]>>(t&7))&1)continue;
  for(let j=0;j<3;j++){const i=I[3*t+j];if(keep[i]<0){keep[i]=used.length;used.push(i)}indices.push(keep[i])}
 }
 // Preserve original source attribute values and exact retained triangle
 // corners; omit only unreferenced vertices. This also keeps collisions
 // from seeing stale, removed pieces of the old wheel openings.
 const attrs={};for(const [k,a] of Object.entries(old)){const size=a.itemSize,v=[];for(const i of used)for(let j=0;j<size;j++)v.push(a.array[i*size+j]);attrs[k]={size,v,normalized:a.normalized}}
 let count=used.length;
 const append=(a,index)=>{
  const remap=new Int32Array(a.n).fill(-1);
  for(const z of index){let i=remap[z];if(i<0){i=count++;remap[z]=i;
    for(const [k,b] of Object.entries(attrs)){const c=a.a[k];for(let j=0;j<b.size;j++)b.v.push(c?c.v[z*c.size+j]:0)}
   }indices.push(i)}
 };
 append(r.meshes[0],r.meshes[0].i);
 // Stock covers are separate detachable metal parts. Wide arches keep the
 // same smooth base metal under the adjustable flare: merge only the
 // painted skin into the body, not the inner liner.
 if(wide)for(const m of r.meshes.slice(1))append(m,m.i.subarray(0,m.groups[0].count));
 for(const [k,a] of Object.entries(attrs))g.setAttribute(k,new THREE.BufferAttribute(Float32Array.from(a.v),a.size,a.normalized));
 g.setIndex(indices);g.userData.rx7Fender160={wide:!!wide,originalFaces:r.srcFaces,removed:r.removed,formed:r.meshes[0].t,retained:r.srcFaces-r.removed};g.computeBoundingSphere();g.computeBoundingBox();return true;
}
function rx7Fender160Prepare(g,d,wheels,wide=false){
 // The ordinal recipe was measured on the stock bumper/trunk split. Hold
 // the factory wing state for this synchronous geometry step only.
 const wing=cust.wing;
 if(d.id==='rx7'&&rx7Fender160Data&&wheels?.every(Boolean)){
  try{cust.wing='stock';splitBumperSeams137(g,d,wheels)}finally{cust.wing=wing}
  const good=rx7Fender160Install(g,d,wheels,wide);
  if(wing!=='stock'&&deck29[d.id])removeWing29(d.id,g);
  // Rebuild every bumper/trunk seam mask against the final geometry,
  // including newly formed metal and the current spoiler configuration.
  splitBumperSeams137(g,d,wheels);
  return good
 }
 if(wing!=='stock'&&deck29[d.id])removeWing29(d.id,g);
 splitBumperSeams137(g,d,wheels);return false;
}
function rx7Fender160Cover(car,d,gm,kit,blk,q){
 if(!gm.geometry.userData.rx7Fender160||!rx7Fender160Data)return false;
 const r=rx7Fender160Data,m=r.meshes[q+1],w=r.wheels[q],g=new THREE.BufferGeometry();
 for(const [k,a] of Object.entries(m.a))g.setAttribute(k,new THREE.BufferAttribute(a.v.slice(),a.size));
 g.setAttribute('aRest72',new THREE.BufferAttribute(g.attributes.position.array.slice(),3));g.setAttribute('aDent98',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
 g.setIndex(new THREE.BufferAttribute(m.i.slice(),1));for(const a of m.groups)g.addGroup(a.start,a.count,a.materialIndex);
 g.computeBoundingSphere();g.computeBoundingBox();
 const lining=blk.clone();lining.side=THREE.DoubleSide;
 const mesh=new THREE.Mesh(g,[gm.material,lining]);mesh.name='Fitted smooth stock arch cover rx7 '+q;mesh.castShadow=true;mesh.receiveShadow=true;kit.add(mesh);
 const sx=q%2===0?1:-1;mesh.userData.arch160={q,sx,ri:w.radius,tyre:w.tireRadius,cy:w.center[0],cz:w.center[1],seamSamples:w.seamSamples};
 (car.flares38??=[])[q]={sx,cz:w.center[1],wd:false,parts:[mesh,...(car.archBacking136?.[q]||[])]};return true;
}
