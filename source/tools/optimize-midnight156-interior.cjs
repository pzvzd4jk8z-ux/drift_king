/* V156 keeps every exterior indexed corner unchanged. Only clearly named
 * interior detail receives topology-checked simplification. Exterior covers,
 * shell, glass, all optics and external trim are explicitly excluded. */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto'),assert=require('assert'),{simplify}=require('./midnight154-simplify.cjs');
const bytes=x=>Buffer.from(x.buffer,x.byteOffset,x.byteLength),b64=x=>bytes(x).toString('base64'),sha=()=>crypto.createHash('sha256');
function array(b,T){const x=Buffer.from(b,'base64');return new T(x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength))}
function candidate(q){
 if(q.g!=='body'||Array.isArray(q.m)||q.instanceCount||q.t<320)return false;
 return /^(Batched OEM dashboard details|Continuous factory console moulding|Factory centre console inlay|Sculpted bucket (?:front|cushion)|Deformable door card hardware|Individual OEM control panel|Individual fitted shift boot|Leather rim|Dash upper continuous lower aperture)\b/.test(q.name) ||
 /^930 merged exact detail: 930 (?:continuous white leather front of lollipop bucket|horizontal sewn leather backrest channel|rolled gauge bezel|moulded padded dash cap|individual air-cooling cylinder fin|cream leather tailored door face|inner sill trim|ribbed footwell mat|white leather vertical pleat seam|dark door card substrate|inner bezel lip|shaped fixed-back leather covered shell|continuous side edge leather welt|small .* dashboard|instrument .*|gauge .*|pedal .*|leather .* seam)/.test(q.name);
}
function farTiny(q){
 return q.optimizedInterior&&/^(Batched OEM dashboard details|Individual OEM control panel|Individual fitted shift boot|Deformable door card hardware|930 merged exact detail: 930 (?:horizontal sewn leather backrest channel|rolled gauge bezel|individual air-cooling cylinder fin|ribbed footwell mat|white leather vertical pleat seam|inner bezel lip|continuous side edge leather welt|small .* dashboard|instrument .*|gauge .*|pedal .*|leather .* seam))/.test(q.name)
}
function processAsset(file){
 const model=JSON.parse(zlib.gunzipSync(fs.readFileSync(file)));assert.equal(model.method,'exact-player156');if(model.interior156)return;
 const original=model.near.map(q=>({...q})),newGeo=new Map(),protectedRefs=new Set();
 const resolve=q=>q.geoRef===undefined?q:original[q.geoRef];
 for(const q of original)if(!candidate(q)&&q.geoRef!==undefined)protectedRefs.add(q.geoRef);
 let reduced=0,count=0,omitted=0;
 for(let i=0;i<model.near.length;i++){
  const q=model.near[i],source=original[i];if(!candidate(q)||protectedRefs.has(i))continue;
  const g=resolve(source),cacheKey=g.geoHash;
  if(newGeo.has(cacheKey)){
   const ref=newGeo.get(cacheKey),own=model.near[ref];q.geoRef=ref;delete q.a;delete q.i;delete q.wide;
   q.t=own.t;q.groups=own.groups;q.draw=own.draw;q.nonIndexed=false;q.geoHash=own.geoHash;q.drawHash=own.drawHash;q.optimizedInterior=true;reduced+=source.t-q.t;count++;continue
  }
  if(!g.a||!g.i||g.nonIndexed)continue;
  const at=Object.keys(g.a).sort(),attrs={};for(const k of at){const [size,scale,b]=g.a[k];assert.equal(scale,0);attrs[k]={size,v:array(b,Float32Array)}}
  const index=array(g.i,g.wide?Uint32Array:Uint16Array),n=attrs.position.v.length/3,rows=Array.from({length:n},(_,i)=>{const r={};for(const k of at){const {size,v}=attrs[k];r[k]=Array.from(v.subarray(i*size,i*size+size))}return r});
  let result;try{result=simplify(rows,index,{ratio:.25,step:.055,err:.011,rounds:40})}catch(e){console.warn(model.id,q.name,'maintained original',e.message);continue}
  if(result.indices.length>=index.length*.92)continue;
  const ix=Uint32Array.from(result.indices),map=new Map(),unique=[];
  for(let k=0;k<ix.length;k++){const a=ix[k];if(!map.has(a)){map.set(a,unique.length);unique.push(a)}ix[k]=map.get(a)}
  const out={},hash=sha(),drawHash=sha(),groups=[],draw=[0,null];hash.update(JSON.stringify({groups,draw,nonIndexed:false,attrs:at}));drawHash.update(JSON.stringify({groups,draw,attrs:at}));
  for(const k of at){const {size,v}=attrs[k],b=new Float32Array(unique.length*size),e=new Uint32Array(ix.length*size);
   for(let j=0;j<unique.length;j++)b.set(v.subarray(unique[j]*size,unique[j]*size+size),j*size);
   const bits=new Uint32Array(b.buffer);for(let j=0;j<ix.length;j++)e.set(bits.subarray(ix[j]*size,ix[j]*size+size),j*size);
   hash.update(JSON.stringify([k,size,unique.length]));hash.update(bytes(b));drawHash.update(JSON.stringify([k,size,ix.length]));drawHash.update(bytes(e));out[k]=[size,0,b64(b)]
  }
  hash.update(bytes(ix));const wide=unique.length>65535;delete q.geoRef;q.a=out;q.i=b64(wide?ix:Uint16Array.from(ix));q.wide=wide;q.t=ix.length/3;q.groups=groups;q.draw=draw;q.nonIndexed=false;q.geoHash=hash.digest('hex');q.drawHash=drawHash.digest('hex');q.optimizedInterior=true;
  reduced+=source.t-q.t;count++;newGeo.set(cacheKey,i);
 }
 for(let i=0;i<model.far.length;i++){
  const q=model.near[i],f=model.far[i];if(farTiny(q)){omitted+=q.t;f.t=0;f.omittedInterior=true;f.optimizedInterior=true;continue}
  for(const k of ['t','groups','draw','nonIndexed','geoHash','drawHash','optimizedInterior']){if(q[k]!==undefined)f[k]=q[k];else delete f[k]}
 }
 model.interior156={reduced,meshes:count,omitted,originalTriangles:model.sourceTriangles};
 // Byte-identical exterior streams were not touched. Exterior lists that
 // reference optimized shared geometry would violate the rule.
 for(let i=0;i<model.near.length;i++){const q=model.near[i],o=original[i];if(q.optimizedInterior){assert(candidate(o));continue}
  assert.equal(q.geoHash,o.geoHash);assert.equal(q.t,o.t);assert.equal(q.sourceDrawHash,o.sourceDrawHash);
  assert(!candidate(q)&&q.geoRef!==undefined?model.near[q.geoRef].geoHash===q.geoHash:true);
 }
 const n=model.near.reduce((s,q)=>s+q.t*(q.instanceCount||1),0),f=model.far.reduce((s,q)=>s+q.t*(q.instanceCount||1),0),raw=Buffer.from(JSON.stringify(model));
 fs.writeFileSync(file,zlib.gzipSync(raw,{level:9}));console.log(model.id,'source',model.sourceTriangles,'near',n,'far',f,'interior simplified',count,'meshes,',reduced,'triangles, far-only omitted',omitted,'bytes',fs.statSync(file).size);
}
const root=path.resolve(__dirname,'../dist/midnight153');
for(const id of process.argv.slice(2))processAsset(root+'/'+id+'.bin');
