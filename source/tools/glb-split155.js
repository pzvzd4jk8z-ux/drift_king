// Transport-only split GLBs. Original bytes are restored before GLTF parsing.
async function playerImageBytes155(id,signal){
 const list=Object.values(SPLIT155[id]?.images||{});
 return Promise.all(list.map(async q=>{const r=await fetch(q.file,{signal});if(!r.ok)throw Error('GLB texture HTTP '+r.status);const a=new Uint8Array(await r.arrayBuffer());if(a.length!==q.size)throw Error('GLB texture length');return [q.offset,a]}))
}
async function decodePlayerGlb154(ab,id,images){
 const a=new Uint8Array(ab);
 if(a[0]===68&&a[1]===75&&a[2]===83&&a[3]===49&&a[4]===53&&a[5]===53){
  const cfg=SPLIT155[id];if(!cfg)throw Error('Unexpected split GLB');
  const raw=await vkGzip140(a.subarray(8),true,12*1024*1024);
  if(raw.length!==cfg.size)throw Error('Split GLB length');
  const chunks=images?await images:await playerImageBytes155(id);
  if(!chunks||chunks.length!==Object.keys(cfg.images).length)throw Error('Split GLB images missing');
  for(const [offset,v] of chunks)raw.set(v,offset);
  return raw.byteOffset===0&&raw.byteLength===raw.buffer.byteLength?raw.buffer:raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)
 }
 if(a[0]!==31||a[1]!==139)return ab;
 const raw=await vkGzip140(a,true,12*1024*1024);
 return raw.byteOffset===0&&raw.byteLength===raw.buffer.byteLength?raw.buffer:raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)
}
async function fetchPlayerGLB155(id,path,signal){
 // Concurrent byte fetches, no texture decode or geometry duplication.
 const images=SPLIT155[id]?playerImageBytes155(id,signal).catch(()=>null):null;
 const r=await fetch(path,{signal});if(!r.ok)throw Error('HTTP '+r.status);
 return decodePlayerGlb154(await r.arrayBuffer(),id,images)
}
