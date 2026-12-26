const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8');
const code=s.slice(s.indexOf('function foliageMips59('),s.indexOf('function treeTexture59('));
const run=vm.runInNewContext('const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));'+code+';foliageMips59');
function coverage(level,threshold){
 const w=level.width,h=w/2,k=Math.ceil(threshold*255),result=[0,0,0,0];
 for(let y=0;y<w;y++)for(let x=0;x<w;x++)if(level.data[(y*w+x)*4+3]>=k)result[(y>=h?2:0)+(x>=h?1:0)]++;
 return result.map(n=>n/(h*h));
}
const size=256,data=new Uint8Array(size*size*4);
for(let y=0;y<size;y++)for(let x=0;x<size;x++){
 const i=(y*size+x)*4,dx=(x%128)-64,dy=(y%128)-64;
 data[i]=188;data[i+1]=133;data[i+2]=73;const edge=Math.max(0,Math.min(1,(49-Math.hypot(dx,dy))/8));const random=(Math.sin(x*53.819+y*83.294)*43758.5453)%1;data[i+3]=Math.round(255*edge*(.40+.60*Math.abs(random)));
}
const m=run(data,size,.28);assert.equal(m.length,9);assert.equal(m[0].width,256);assert.equal(m.at(-1).width,1);
const base=coverage(m[0],.28);
for(const q of m.filter(q=>q.width>=64))assert(coverage(q,.28).every((v,i)=>Math.abs(v-base[i])<.08));
for(const q of m.slice(1))for(let i=0;i<q.data.length;i+=4)if(q.data[i+3]>0)assert(q.data[i]>=185,'no dark transparent RGB bleed');
if(process.env.DRIFT_ALPHA_FIXTURE_DIR){
 for(const [file,th] of [['branch-sprays.png',.28],['undergrowth.png',.31]]){
  const a=run(new Uint8Array(fs.readFileSync(path.join(process.env.DRIFT_ALPHA_FIXTURE_DIR,file+'.rgba'))),Math.sqrt(fs.statSync(path.join(process.env.DRIFT_ALPHA_FIXTURE_DIR,file+'.rgba')).size/4),th),b=coverage(a[0],th);
  for(const l of a.filter(l=>l.width>=64))assert(coverage(l,th).every((v,i)=>Math.abs(v-b[i])<.035),file+' '+l.width);
  console.log(file,'actual RGBA coverage stable in 1024..64 mips');
 }
}
assert(!s.includes('forestDetailLOD58')&&!s.includes('Full-tree distant silhouette')&&!s.includes('forestLOD54(track,camera.position,MOB)'));
assert(s.includes('forestStatic59(T,layout,G,under.ready)')&&s.includes("pending.push([t.forestPromise59,'Лес'])")&&s.includes('tx.generateMipmaps=false'));
console.log('V59: alpha coverage preserved, no whole-tree cards or runtime swaps, assets gated before race');
