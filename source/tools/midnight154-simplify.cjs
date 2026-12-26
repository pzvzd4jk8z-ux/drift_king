/* Offline, topology-preserving endpoint QEM decimator.
 * Unlike V153 spatial clustering, every collapse follows an EXISTING
 * manifold edge. Open boundaries, UV/material seams, hard creases and
 * authored shader masks are locked. Never bridge different surfaces.
 * Vertices remain exact source positions/attributes, and all boundary
 * edges remain byte-identical. Symmetric link and inversion checks reject
 * collapses that would tear, self-fold or invent a hole.
 */
const assert=require('assert');
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]};
const dist2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
const orient2=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const masks=['aExt','aTop','aPart','aPane','aKind93','aGType'];
function equalMasks(a,b){return masks.every(k=>!a[k]||!b[k]||a[k].every((v,i)=>Math.abs(v-b[k][i])<.20))}
function planeCost(q,i,x,y,z){return q[i]*x*x+2*q[i+1]*x*y+2*q[i+2]*x*z+2*q[i+3]*x+q[i+4]*y*y+2*q[i+5]*y*z+2*q[i+6]*y+q[i+7]*z*z+2*q[i+8]*z+q[i+9]}
function topology(vs,ix){
 const n=vs.length,edges=new Map(),incident=Array.from({length:n},()=>[]),adj=Array.from({length:n},()=>new Set()),normal=[],locked=new Uint8Array(n),q=new Float64Array(n*10);
 const edge=(a,b,f)=>{if(a===b)return;const lo=Math.min(a,b),hi=Math.max(a,b),key=lo*n+hi;let e=edges.get(key);if(!e)edges.set(key,e={a:lo,b:hi,faces:[]});e.faces.push(f);adj[a].add(b);adj[b].add(a)};
 for(let f=0;f<ix.length/3;f++){
  const a=ix[3*f],b=ix[3*f+1],c=ix[3*f+2],x=vs[a].position,y=vs[b].position,z=vs[c].position;
  const cr=cross(x,y,z),l=Math.hypot(...cr);normal.push([cr[0],cr[1],cr[2],l]);
  for(const k of [a,b,c])incident[k].push(f);
  edge(a,b,f);edge(b,c,f);edge(c,a,f);
  if(l<1e-12){locked[a]=locked[b]=locked[c]=1;continue}
  const [u,v,w]=cr.map(t=>t/l),d=-(u*x[0]+v*x[1]+w*x[2]),qq=[u*u,u*v,u*w,u*d,v*v,v*w,v*d,w*w,w*d,d*d],weight=Math.max(.00002,Math.min(.01,l));
  for(const k of [a,b,c])for(let j=0;j<10;j++)q[k*10+j]+=qq[j]*weight;
 }
 const boundary=new Set();
 for(const [k,e] of edges){if(e.faces.length!==2){locked[e.a]=locked[e.b]=1;boundary.add(k);continue}
  const x=normal[e.faces[0]],y=normal[e.faces[1]];
  // A hard corner/sill/door seam is not eligible for collapse.
  if(dot(x,y)<.50*x[3]*y[3]||!equalMasks(vs[e.a],vs[e.b]))locked[e.a]=locked[e.b]=1;
 }
 return {n,edges,incident,adj,normal,locked,q,boundary};
}
function simplify(vs,original,options={}){
 const ratio=options.ratio??.65,step=options.step??.06,err=options.err??.008,rounds=options.rounds??44;
 let ix=Array.from(original),target=Math.ceil(ix.length/3*ratio),old=topology(vs,ix),boundary=old.boundary,flips=0,accepted=0;
 const stable=new Uint8Array(old.locked); // source seams remain immovable through every LOD
 for(let round=0;round<rounds&&ix.length/3>target;round++){
  const T=round===0?old:topology(vs,ix),{n,edges,incident,adj,normal,locked,q}=T,candidates=[],best=[];
  for(const e of edges.values()){
    const a=e.a,b=e.b,A=vs[a],B=vs[b];if(e.faces.length!==2||!equalMasks(A,B))continue;
    const la=locked[a]||stable[a],lb=locked[b]||stable[b];if(la&&lb)continue;
    const ds=dist2(A.position,B.position);if(ds>step*step||ds<1e-16||A.normal&&B.normal&&dot(A.normal,B.normal)<.50)continue;
    if(A.uv&&B.uv&&Math.hypot(A.uv[0]-B.uv[0],A.uv[1]-B.uv[1])>.10)continue;
    // Link condition: exactly the two opposite vertices; no fold, duplicate
    // polygon or disconnected vertex fan can be merged by this operation.
    let num=0;for(const x of adj[a])if(adj[b].has(x))num++;
    if(num!==2)continue;
    const cost=k=>{const p=vs[k].position;return Math.max(0,planeCost(q,a*10,...p)+planeCost(q,b*10,...p))};
    const cA=cost(a),cB=cost(b),keep=la?a:lb?b:cA<cB?a:cA>cB?b:a,drop=keep===a?b:a,c=keep===a?cA:cB;
    // QEM is area-weighted; limit deviations as well as local edge length.
    if(c>err*err*.012)continue;
    candidates.push([c+ds*.000003,keep,drop]);
  }
  candidates.sort((a,b)=>a[0]-b[0]);
  const blocked=new Uint8Array(n),remap=new Int32Array(n);remap.fill(-1);
  for(const [,keep,drop] of candidates){
    if(blocked[keep]||blocked[drop])continue;
    let valid=true;const P=vs[keep].position;
    for(const f of incident[drop]){
      const a=ix[f*3],b=ix[f*3+1],c=ix[f*3+2];if(a===keep||b===keep||c===keep)continue;
      const tri=[a,b,c],p=tri.map(i=>i===drop?P:vs[i].position),nn=cross(...p),l=Math.hypot(...nn),oldn=normal[f];
      if(l<Math.max(1e-12,oldn[3]*.04)||dot(nn,oldn)<.35*l*oldn[3]){valid=false;break}
      if(vs[a].uv&&vs[b].uv&&vs[c].uv){
        const src=tri.map(i=>vs[i].uv),dst=tri.map(i=>i===drop?vs[keep].uv:vs[i].uv),s=orient2(...src),t=orient2(...dst);
        if(Math.abs(s)>1e-8&&(s*t<0||Math.abs(t)<Math.abs(s)*.025)){valid=false;break}
      }
    }
    if(!valid){flips++;continue}
    remap[drop]=keep;best.push([keep,drop]);
    // No adjacent simultaneous collapse can invalidate the checks above.
    blocked[keep]=blocked[drop]=1;for(const x of adj[keep])blocked[x]=1;for(const x of adj[drop])blocked[x]=1;
    if(ix.length/3-best.length*2<=target)break;
  }
  if(!best.length)break;
  accepted+=best.length;const next=[];
  for(let f=0;f<ix.length;f+=3){const a=remap[ix[f]]<0?ix[f]:remap[ix[f]],b=remap[ix[f+1]]<0?ix[f+1]:remap[ix[f+1]],c=remap[ix[f+2]]<0?ix[f+2]:remap[ix[f+2]];if(a!==b&&b!==c&&c!==a)next.push(a,b,c)}
  ix=next;
 }
 const final=topology(vs,ix);
 assert.equal(final.boundary.size,boundary.size,'new open/nonmanifold edges');
 for(const edge of boundary)assert(final.boundary.has(edge),'source open edge altered');
 return {indices:ix,accepted,protected:boundary.size,rejected:flips};
}
module.exports={simplify,topology};
