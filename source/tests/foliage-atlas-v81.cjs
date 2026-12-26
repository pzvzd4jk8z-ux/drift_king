const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),{loadImage,createCanvas}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),code=s.slice(s.indexOf('function foliageMips59('),s.indexOf('function treeTexture59('));
const mips=vm.runInNewContext('const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));'+code+';foliageMips59');
const workerCode=fs.readFileSync(root+'/realism81/foliage-mips.js','utf8');
assert(workerCode.includes(code.slice(0,code.indexOf('async function treeMips81('))),'worker uses the exact same mip algorithm');
const workerCtx=vm.createContext({self:{postMessage(o){workerCtx.result=o}}});vm.runInContext(workerCode,workerCtx);const fixture=new Uint8Array(16*16*4).fill(127);workerCtx.self.onmessage({data:{data:fixture,size:16,threshold:.28}});assert.deepEqual(Buffer.from(workerCtx.result.levels.at(-1).data),Buffer.from(mips(fixture,16,.28).at(-1).data));
function coverage(l,th){const w=l.width,half=w/2,k=Math.ceil(th*255),out=[0,0,0,0];for(let y=0;y<w;y++)for(let x=0;x<w;x++)if(l.data[(y*w+x)*4+3]>=k)out[(y>=half?2:0)+(x>=half?1:0)]++;return out.map(n=>n/(half*half))}
(async()=>{
 for(const [name,size,th] of [['foliage-and-leaves.png',2048,.28],['undergrowth.png',1024,.31]]){
  const img=await loadImage(root+(name==='foliage-and-leaves.png'?'/realism83/':'/realism81/')+name);assert(img.width===size&&img.height===size);const c=createCanvas(size,size),g=c.getContext('2d');g.drawImage(img,0,0);const data=g.getImageData(0,0,size,size).data;
  const start=performance.now(),levels=mips(data,size,th),elapsed=performance.now()-start,b=coverage(levels[0],th);let err=0;assert.equal(levels.at(-1).width,1);
  for(const l of levels.filter(l=>l.width>=64))err=Math.max(err,...coverage(l,th).map((v,i)=>Math.abs(v-b[i])));
  assert(err<.045,name+' stable alpha '+err);assert(b.every(x=>x>.18&&x<.80));
  const memory=levels.reduce((n,x)=>n+x.data.byteLength,0);console.log(name,size,'px max mip coverage drift',err.toFixed(3),'RGBA mip MB',(memory/1048576).toFixed(2),'preparation ms',elapsed.toFixed(0));
 }
 assert(s.includes('...(T.photoReady81||[])')&&s.includes('tx.generateMipmaps=false'));
 const env=vm.runInNewContext(s.slice(s.indexOf('const ENV={'),s.indexOf('const SKY_VS='))+'\nENV');
 assert(env.touge.sunI<1.9&&env.touge.exp<.95&&env.touge.sunK<.26&&env.touge.bloom<.1);
 console.log('Touge-only softer exposure, newly loaded textures gate race start.');
})().catch(e=>{console.error(e);process.exit(1)});
