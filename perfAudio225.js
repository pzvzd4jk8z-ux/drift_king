
(function(root){'use strict';
async function workerPrepare(c,key,variant,buffers,makeWorker=()=>new root.Worker('audio225-worker.js?v=225')){
if(key==='b13'||!buffers?.length)return null;
let worker,timeout;
try{
worker=makeWorker();if(!worker)return null;
const rows=buffers.map(({nominal,rpm,buffer})=>({nominal,rpm,sampleRate:buffer.sampleRate,pcm:buffer.getChannelData(0).slice()}));
const result=await new Promise(resolve=>{
const finish=v=>resolve(v);worker.onmessage=e=>finish(e.data?.ok?e.data.pair:null);worker.onerror=()=>finish(null);worker.onmessageerror=()=>finish(null);
timeout=setTimeout(()=>finish(null),9000);
worker.postMessage({key,variant,rows,real:!!buffers.real187},rows.map(r=>r.pcm.buffer));
});
if(!result)return null;
const pair={exhaust:[],engine:[]};for(const kind of ['exhaust','engine']){
if(!Array.isArray(result[kind])||result[kind].length!==buffers.length)return null;
for(let i=0;i<buffers.length;i++){const r=result[kind][i],a=buffers[i],src=a.buffer.getChannelData(0);
if(r.nominal!==a.nominal||r.rpm!==a.rpm||r.sampleRate!==a.buffer.sampleRate||!(r.pcm instanceof Float32Array)||!r.pcm.length||r.pcm.length>src.length*3||!r.pcm.every(Number.isFinite))return null;
const n=variant==='190'?src.length:kind==='engine'||a.nominal>=3500?src.length*3:src.length;if(r.pcm.length!==n)return null;
const b=c.createBuffer(1,r.pcm.length,r.sampleRate);b.getChannelData(0).set(r.pcm);pair[kind].push({...a,buffer:b});
}
}
return pair
}catch{return null}finally{clearTimeout(timeout);worker?.terminate()}
}
function budget(now=()=>performance.now(),yieldTask=()=>new Promise(r=>setTimeout(r,0)),ms=5){let deadline=now()+ms;return async()=>{if(now()>=deadline){await yieldTask();deadline=now()+ms}}}
root.DKAudioPerf225={workerPrepare,budget};
})(typeof globalThis==='undefined'?this:globalThis);
