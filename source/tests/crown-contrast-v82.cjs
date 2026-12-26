const assert=require('assert'),path=require('path'),{loadImage,createCanvas}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'../dist');
async function load(file){const im=await loadImage(root+'/'+file),c=createCanvas(im.width,im.height),g=c.getContext('2d');g.drawImage(im,0,0);return {w:c.width,p:g.getImageData(0,0,c.width,c.height).data}}
function quantile(hist,total,q){let n=0;for(let i=0;i<256;i++){n+=hist[i];if(n>=total*q)return i}return 255}
(async()=>{
 const a=await load('realism81/branch-sprays.png'),b=await load('realism82/branch-sprays.png');assert(a.w===2048&&b.w===2048);
 const hist=Array.from({length:4},()=>[new Uint32Array(256),new Uint32Array(256),0]);
 for(let y=0;y<a.w;y++)for(let x=0;x<a.w;x++){
  const i=(y*a.w+x)*4;assert(a.p[i+3]===b.p[i+3]);if(a.p[i+3]<72)continue;
  const cell=(y>=1024?2:0)+(x>=1024?1:0),h=hist[cell];h[2]++;
  const v=p=>Math.round(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2]);h[0][v(a.p)]++;h[1][v(b.p)]++;
 }
 for(let k=0;k<4;k++){const [h0,h1,n]=hist[k],q=p=>[quantile(p,n,.10),quantile(p,n,.50),quantile(p,n,.90)],old=q(h0),now=q(h1);assert(now[0]>old[0]+9&&now[2]<old[2]-8&&now[2]-now[0]<(old[2]-old[0])*.78);console.log('species',k,'luminance q10/50/90',old,'->',now)}
 console.log('Same alpha and resolution, less harsh foliage highlights and shadows.')
})().catch(err=>{console.error(err);process.exit(1)});
