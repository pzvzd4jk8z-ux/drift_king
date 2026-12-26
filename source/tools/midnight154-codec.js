// Lossless byte-plane and signed delta codecs; NPC files only.
// Exact original integer/float bit patterns after decoding.
function mnDecode154(b,T,shape,code,count){
 if(!code)return mnArray153(b,T);
 if(!Number.isSafeInteger(count)||count<=0||count>9e6||!Number.isInteger(shape)||shape<1||shape>4||count%shape)throw Error('Invalid NPC mesh codec');
 const x=mnArray153(b,Uint8Array),out=new T(count),width=T.BYTES_PER_ELEMENT,rows=count/shape;
 if(code==='s'||code==='ds'||code==='xs'){
  if(x.length!==count*width)throw Error('NPC mesh plane length');
  const bytes=new Uint8Array(out.buffer);
  for(let k=0;k<shape;k++)for(let w=0;w<width;w++)for(let r=0;r<rows;r++)bytes[(r*shape+k)*width+w]=x[(k*width+w)*rows+r];
  if(code==='ds')for(let i=shape;i<count;i++)out[i]+=out[i-shape];
  if(code==='xs'){if(width!==4)throw Error('NPC float codec width');const bits=new Uint32Array(out.buffer);for(let i=shape;i<count;i++)bits[i]^=bits[i-shape]}
  return out
 }
 if(code!=='dv'&&code!=='v'&&code!=='tri')throw Error('Unknown NPC mesh codec');
 const stride=code==='tri'?3:shape;
 let at=0;
 for(let i=0;i<count;i++){
  let u=0,shift=0,v;
  do{if(at>=x.length||shift>=35)throw Error('Truncated NPC mesh codec');v=x[at++];u+=(v&127)*2**shift;shift+=7}while(v&128);
  const n=u%2?-(Math.floor(u/2)+1):Math.floor(u/2);
  out[i]=n+(code==='v'||i<stride?0:out[i-stride])
 }
 if(at!==x.length)throw Error('NPC mesh codec trailing bytes');
 return out
}
