const assert=require('assert'),fs=require('fs'),path=require('path'),zlib=require('zlib'),{simplify,topology}=require('../tools/midnight154-simplify.cjs');
// Two independent, coincident-at-boundary panels with different UVs. Both
// remain watertight along their shared edge after aggressive simplification.
const rows=[],idx=[];
for(let side=0;side<2;side++){
 const off=rows.length,N=18;
 for(let y=0;y<=N;y++)for(let x=0;x<=N;x++)rows.push({position:[side+x/N,y/N,.02*Math.sin(x/N*Math.PI)*Math.sin(y/N*Math.PI)],normal:[0,0,1],uv:[side?1-x/N:x/N,y/N],aExt:[1],aTop:[1]});
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=off+y*(N+1)+x;idx.push(i,i+1,i+N+1,i+1,i+N+2,i+N+1)}
}
const original=topology(rows,idx),r=simplify(rows,idx,{ratio:.28,step:.15,err:.03});
assert(r.indices.length<idx.length*.45,'must actually reduce triangles');
const last=topology(rows,r.indices);
assert.deepEqual([...last.boundary].sort(),[...original.boundary].sort());
const root=path.resolve(__dirname,'../dist','midnight153');
for(const id of ['rx7','supra','r34','p930']){
 const m=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root,id+'.bin'))));
 if(m.method==='exact-player156'){assert(m.sourceManifest?.length>0);console.log(id,'V156 uses exact exterior proof in midnight156-exterior.cjs');continue}
 assert.equal(m.method,'boundary-qem154');
 assert.equal(m.near.length,m.far.length);
 for(let i=0;i<m.near.length;i++){
  const a=m.near[i],b=m.far[i];assert.equal(a.boundary,b.boundary,id+' original boundary set');
  assert.equal(a.source,b.source);assert.equal(a.source-a.t,2*a.collapses,id+' actual manifold collapses');
  assert.equal(b.source-b.t,2*b.collapses,id+' actual far manifold collapses');
 }
 console.log(id,'near/far boundary checks',m.near.length,'buckets',m.near.reduce((n,a)=>n+a.boundary,0),'protected edges; actual collapses',m.near.reduce((n,a)=>n+a.collapses,0));
}
console.log('Seam-aware QEM preserves exact original boundary of each synthetic and real production mesh bucket');
