/* Race-only screen-size LOD. Retain the original near and far model records
 * byte-for-byte, and add an optional index-only stream for tiny projected
 * features. No position, normal, UV, material or painted shell is rewritten. */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),assert=require('assert');
const {geometry,bytes,b64}=require('./midnight157-arches.cjs');
const {simplify}=require('./midnight154-simplify.cjs');
const root=path.resolve(__dirname,'../dist/midnight153');
for(const id of process.argv.slice(2)){
 const file=path.join(root,id+'.bin'),model=JSON.parse(zlib.gunzipSync(fs.readFileSync(file))),cache=new Map(),eco={},runs=[];
 let original=0,reduced=0;
 for(let i=0;i<model.far.length;i++){
  const q=model.far[i];if(!q.t||q.t<1800||Array.isArray(q.m)||q.instanceCount||q.nonIndexed||q.groups?.length||!q.sameIndex||q.share===undefined)continue;
  // Do not touch the silhouette, body/arch seams, decals or tyre.
  const allowed=/^(Lamp internals|Headlight covers|Fitted closed interior wheelhouses|Deformable door card hardware|Batched OEM dashboard details|930 (?:front|rear) [LR]H stamped inner wheelhouse wall|930 merged exact detail: 930 (?:individual air-cooling cylinder fin|exhaust manifold flange|leather cross stitch|dished drilled aluminium spoke|tuning scale graduations))/.test(q.name)||/^(rx7|r34|supra)-(?:front|back|door|quarter)/.test(q.name)&&!q.name.endsWith('seal');
  if(!allowed)continue;
  const g=geometry(model,q.share,cache);if(g.idx.length!==q.t*3)continue;
  const at=Object.keys(g.attrs),v=Array.from({length:g.attrs.position.v.length/3},(_,i)=>{let r={};for(const k of at){const a=g.attrs[k];r[k]=Array.from(a.v.subarray(i*a.size,(i+1)*a.size))}return r});
  // Very conservative local edge radius and normal/UV/seam checks in the
  // shared manifold simplifier. All boundary edges remain exactly intact.
  let s;try{s=simplify(v,g.idx,{ratio:.38,step:.035,err:.006,rounds:16})}catch(e){console.warn(id,i,e.message);continue}
  if(s.indices.length>g.idx.length*.88)continue;
  const k=q.wide?Uint32Array:Uint16Array,ix=k.from(s.indices);
  assert(ix.every(x=>x<v.length));eco[i]={t:ix.length/3,i:b64(bytes(ix)),wide:q.wide===true};
  original+=q.t;reduced+=ix.length/3;runs.push([i,q.name,q.t,ix.length/3,s.protected]);
  console.log(id,i,q.name,q.t,'->',ix.length/3,'boundary',s.protected);
 }
 model.eco163=eco;const data=zlib.gzipSync(Buffer.from(JSON.stringify(model)),{level:9});fs.writeFileSync(file,data);
 console.log(id,'additional distant index only',original,'->',reduced,'saved',original-reduced,'bytes',data.length,JSON.stringify(runs));
}
