/* Generate the local player RX7 repair from exact stock prepared source
 * and the approved V159 mesh. No raw GLB is changed or repacked.
 * BASE160 and PLAYER160 are V156 NPC source and pre-stock-arch prepared
 * player geometry snapshot respectively. V159 source is shipped RX7 NPC.
 */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),assert=require('assert');
const {geometry,modelRead,archIndices}=require('./midnight157-arches.cjs');
const base=process.env.BASE160||'/tmp/mn160/base156.bin',player=process.env.PLAYER160||'/tmp/mn160/playerbase.json',out=process.env.OUT160||path.resolve(__dirname,'../dist/models/rx7-fender160.bin');
const b=JSON.parse(zlib.gunzipSync(fs.readFileSync(base))),p=JSON.parse(fs.readFileSync(player)),g=geometry(b,0),m=process.env.FORMED160?JSON.parse(zlib.gunzipSync(fs.readFileSync(process.env.FORMED160))):modelRead('rx7'),f=geometry(m,0),keys=['position','normal','uv','aTop','aExt','color'];
assert.equal(g.idx.length,p.idx.length);
const key=(g,i)=>{let a=[];for(let j=0;j<3;j++){const v=g.idx[3*i+j];for(const k of keys){const r=g.attrs[k],o=v*r.size;for(let l=0;l<r.size;l++)a.push(r.v[o+l])}}return a.join(',')};
const map=new Map();for(let i=0;i<f.idx.length/3;i++){let k=key(f,i),a=map.get(k)||[];a.push(i);map.set(k,a)}
const remove=[],add=[],claimed=new Set();
for(let i=0;i<g.idx.length/3;i++){let k=key(g,i),a=map.get(k),match=a?.pop(),diff=false;
 for(let j=0;j<3;j++){const u=g.idx[i*3+j],v=p.idx[i*3+j];for(const k of ['uv','position']){const A=g.attrs[k],B=p.attrs[k];for(let z=k==='position'?1:0;z<A.size;z++)assert(Math.abs(A.v[u*A.size+z]-B.v[v*B.size+z])<1e-6,'source face ordinal mismatch')}
  for(const k of ['position','normal']){const A=g.attrs[k],B=p.attrs[k];for(let z=0;z<3;z++)if(Math.abs(A.v[u*3+z]-B.v[v*3+z])>1e-5)diff=true}}
 if(match===undefined){remove.push(i)}else{claimed.add(match);if(diff){remove.push(i);add.push(match)}}
}
for(let i=0;i<f.idx.length/3;i++)if(!claimed.has(i))add.push(i);
assert.equal(g.idx.length/3-remove.length+add.length,f.idx.length/3);
const b64=x=>Buffer.from(x.buffer,x.byteOffset,x.byteLength).toString('base64');
function shuffle(a,N){const raw=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),n=a.length/N,b=a.BYTES_PER_ELEMENT,o=new Uint8Array(raw.length);for(let k=0;k<N;k++)for(let j=0;j<b;j++)for(let i=0;i<n;i++)o[(k*b+j)*n+i]=raw[(i*N+k)*b+j];return o}
let bits=new Uint8Array(Math.ceil(g.idx.length/24));for(const i of remove)bits[i>>3]|=1<<(i%8);
function pack(g,indices,groups){const seen=new Map(),vertices=[],ix=[];for(const i of indices){let v=seen.get(i);if(v===undefined){v=vertices.length;vertices.push(i);seen.set(i,v)}ix.push(v)}
 const attrs={};for(const k of keys){const a=g.attrs[k],n=a.size,v=[];for(const i of vertices)for(let j=0;j<n;j++)v.push(a.v[i*n+j]);const common=v.every((x,j)=>x===v[j%n]);if(common){attrs[k]=[n,0,v.slice(0,n)];continue}
  // Quantization is confined to the repaired local geometry: <=50 microns
  // positions/UV, 1/32768 normal components. Original retained faces exact.
  const sc=k==='position'?10000:k==='normal'?16384:k==='uv'?10000:8192,buf=Int16Array.from(v,x=>Math.round(x*sc));assert(v.every(x=>Math.abs(x*sc)<=32767),k+' overflow');attrs[k]=[n,sc,b64(shuffle(buf,n))]
 }
 const idx=Uint16Array.from(ix),d=new Uint16Array(idx.length);assert(vertices.length<65536);for(let i=0;i<idx.length;i++)d[i]=idx[i]-(i>2?idx[i-3]:0);return {n:vertices.length,a:attrs,i:b64(shuffle(d,3)),t:idx.length/3,groups}
}
const anchors=Array.from({length:48},(_,k)=>{const i=remove[Math.floor(k*(remove.length-1)/47)],v=[];for(let j=0;j<3;j++){const q=p.idx[3*i+j];v.push(...p.attrs.position.v.slice(3*q,3*q+3).map(x=>Math.round(x*10000)))}return [i,v]});
const data={version:160,srcFaces:g.idx.length/3,srcVertices:p.attrs.position.v.length/3,removed:remove.length,rm:b64(bits),anchors,meshes:[pack(f,add.flatMap(i=>Array.from(f.idx.subarray(i*3,i*3+3))),[])],wheels:m.archRepair158.wheels};
for(const i of archIndices(m)){const gg=geometry(m,i);data.meshes.push(pack(gg,gg.idx,m.near[i].groups))}
fs.writeFileSync(out,zlib.gzipSync(Buffer.from(JSON.stringify(data)),{level:9}));console.log('RX7 player repair:',remove.length,'removed source faces,',add.length,'formed local body faces,',data.meshes.map(q=>q.n),'vertices; compressed',fs.statSync(out).size,'bytes')
