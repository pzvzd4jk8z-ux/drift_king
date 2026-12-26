'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
function foliageMips59(data,size,threshold){
 const cutoff=Math.ceil(threshold*255),targets=[0,0,0,0],n0=size/2;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(data[(y*size+x)*4+3]>=cutoff)targets[(y>=n0?2:0)+(x>=n0?1:0)]++;
 for(let i=0;i<4;i++)targets[i]/=n0*n0;
 const out=[];let source=data,w=size;
 for(;;){
  const copy=w<size&&w>=8?new Uint8Array(source):source,half=w/2;
  if(w<size&&w>=8){
   const hist=Array.from({length:4},()=>new Uint32Array(256));for(let y=0;y<w;y++)for(let x=0;x<w;x++)hist[(y>=half?2:0)+(x>=half?1:0)][source[(y*w+x)*4+3]]++;
   const gains=hist.map((hs,i)=>{const wanted=targets[i]*half*half;let sum=0,k=255;while(k>1&&sum<wanted){sum+=hs[k];k--}return clamp(cutoff/(k+1),.74,3.8)});
   for(let y=0;y<w;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4+3;copy[i]=Math.min(255,Math.round(source[i]*gains[(y>=half?2:0)+(x>=half?1:0)]))}
  }
  const flipped=new Uint8Array(copy.length);for(let y=0;y<w;y++)flipped.set(copy.subarray(y*w*4,(y+1)*w*4),(w-1-y)*w*4);
  out.push({data:flipped,width:w,height:w});if(w===1)break;
  const nextW=w/2,next=new Uint8Array(nextW*nextW*4);
  for(let y=0;y<nextW;y++)for(let x=0;x<nextW;x++){
   const q=(y*2*w+x*2)*4,k=(y*nextW+x)*4,q1=q+4,q2=q+w*4,q3=q2+4;
   const a0=source[q+3],a1=source[q1+3],a2=source[q2+3],a3=source[q3+3],A=a0+a1+a2+a3;
   const R=source[q]*a0+source[q1]*a1+source[q2]*a2+source[q3]*a3;
   const G=source[q+1]*a0+source[q1+1]*a1+source[q2+1]*a2+source[q3+1]*a3;
   const B=source[q+2]*a0+source[q1+2]*a1+source[q2+2]*a2+source[q3+2]*a3;
   next[k]=A?Math.round(R/A):0;next[k+1]=A?Math.round(G/A):0;next[k+2]=A?Math.round(B/A):0;next[k+3]=Math.round(A*.25)
  }source=next;w=nextW
 }
 return out
}
self.onmessage=({data:{data,size,threshold}})=>{
 try{const levels=foliageMips59(data,size,threshold);self.postMessage({levels},levels.map(l=>l.data.buffer))}
 catch(e){self.postMessage({error:String(e.message||e)})}
};
