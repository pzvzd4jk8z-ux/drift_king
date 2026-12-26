const fs=require('fs'),vm=require('vm'),zlib=require('zlib'),path=require('path'),assert=require('assert');
const code=fs.readFileSync(path.resolve(__dirname,'../tools/midnight154-codec.js'),'utf8');
const decode=vm.runInThisContext('function mnArray153(b,T){const bytes=Buffer.from(b,"base64"),a=new Uint8Array(bytes.length);a.set(bytes);return new T(a.buffer)}\n'+code+'\nmnDecode154');
const [before,after]=process.argv.slice(2);
if(!before||!after)throw Error('Provide baseline and encoded NPC folders');
for(const file of fs.readdirSync(before).filter(f=>f.endsWith('.bin'))){
 const a=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(before,file)))),b=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(after,file))));
 assert(b.codec154);let arrays=0,bytes=0;
 for(const lod of ['near','far'])for(let i=0;i<a[lod].length;i++){
  const p=a[lod][i],q=b[lod][i],T=q.wide?Uint32Array:Uint16Array;
  if(q.i!==undefined){const ix=decode(q.i,T,1,q.ic,q.t*3);assert(Buffer.from(ix.buffer).equals(Buffer.from(p.i,'base64')))}
  for(const [k,v] of Object.entries(q.a||{})){
   if(typeof v[3]==='string'||typeof v[3]==='number'){assert.deepEqual(v,p.a[k]);continue}
   const [size,scale,d,,c,n]=v,U=scale?Int16Array:Float32Array,r=decode(d,U,size,c,n);
   assert(Buffer.from(r.buffer).equals(Buffer.from(p.a[k][2],'base64')),file+' '+lod+' '+i+' '+k);
   arrays++;bytes+=r.byteLength;
  }
 }
 console.log(file,arrays,'arrays',bytes,'bytes decoded bit-exact')
}
