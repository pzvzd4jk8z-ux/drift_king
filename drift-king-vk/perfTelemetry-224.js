
(function(root){'use strict';
const PHASES=['physics','particles','camera','fleet','lights','hud','aux','render'];
const PCT=(a,p)=>{if(!a.length)return 0;const b=a.slice().sort((x,y)=>x-y);return b[Math.min(b.length-1,Math.ceil(p*b.length)-1)]};
const GPU_BITS245={WORLD:1,PLAYER:2,CUBE:4,PMREM:8,MIRROR:16,MAIN:32,BLOOM:64,PRESENT:128,AA:256};
function makeGpuTimer228(limit=768){
limit=Math.max(48,Math.min(2048,Number.isFinite(limit)?Math.floor(limit):768));
let gl=null,ext=null,active=null,state='waiting',frame=0,next=1,seed=0x245,
pending=[],rows=new Array(limit),head=0,count=0,epoch=0,opportunities=0,started=0,
missed=0,discarded=0,disjoint=0,lost=0,errors=0;
const isLost=()=>{try{return !!gl?.isContextLost?.()}catch(_){return true}};
const dropRows=()=>{rows.fill(undefined);head=count=0};
const schedule=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;next=frame+7+2*Math.floor(seed/4294967296*6)};
function dropQueries(canGL){
if(active){
if(canGL)try{gl.endQuery(ext.TIME_ELAPSED_EXT)}catch(_){}
if(canGL)try{gl.deleteQuery(active.q)}catch(_){}
active=null;discarded++;
}
for(const p of pending){if(canGL)try{gl.deleteQuery(p.q)}catch(_){}discarded++}
pending.length=0;
}
function invalidate(canGL){
dropQueries(canGL);discarded+=count;dropRows();epoch++;
}
function contextLost(){
if(state!=='lost'){invalidate(false);lost++;state='lost';ext=null}
}
function fail(){
errors++;invalidate(!!gl&&!isLost());state='unavailable';
}
function init(g,changed){
if(changed){invalidate(!!gl&&!isLost());gl=g;frame=0;next=1;seed=0x245}
if(!gl){ext=null;state='unsupported';return false}
if(isLost()){contextLost();return false}
ext=gl.getExtension?.('EXT_disjoint_timer_query_webgl2');
state=ext&&gl.createQuery&&gl.beginQuery&&gl.endQuery&&gl.getParameter&&gl.getQueryParameter&&gl.deleteQuery?'ready':'unsupported';
return state==='ready';
}
function store(p,ns){
if(!Number.isFinite(ns)||ns<0){discarded++;return}
rows[head]={frameId:p.frameId,mask:p.mask,cubeFace:p.cubeFace,gpuMs:ns/1e6,
epoch:p.epoch,lagFrames:Math.max(0,frame-p.frame)};
head=(head+1)%limit;count=Math.min(limit,count+1);
}
function poll(){
if(state!=='ready'||active)return false;
try{
if(isLost()){contextLost();return false}
if(gl.getParameter(ext.GPU_DISJOINT_EXT)){disjoint++;invalidate(true);return false}
let harvested=false;
for(let i=0;i<pending.length;){
const p=pending[i];
if(!gl.getQueryParameter(p.q,gl.QUERY_RESULT_AVAILABLE)){i++;continue}
const ns=gl.getQueryParameter(p.q,gl.QUERY_RESULT);
gl.deleteQuery(p.q);pending.splice(i,1);harvested=true;store(p,ns);
}
if(harvested&&gl.getParameter(ext.GPU_DISJOINT_EXT)){disjoint++;invalidate(true);return false}
return true;
}catch(_){fail();return false}
}
function begin(renderer,frameId){
let q=null;
try{
const g=renderer.getContext();
if(g!==gl||state==='waiting'){if(!init(g,true))return false}
else if(state==='lost'){if(!init(g,false))return false}
if(state!=='ready'||active)return false;
if(isLost()){contextLost();return false}
frame++;if(frame<next)return false;
opportunities++;schedule();
if(!poll()||pending.length>=4){missed++;return false}
q=gl.createQuery();if(!q){missed++;return false}
gl.beginQuery(ext.TIME_ELAPSED_EXT,q);
active={q,frame,frameId:Number.isSafeInteger(frameId)?frameId:frame,epoch,mask:0,cubeFace:-1};started++;return true;
}catch(_){
if(q&&!active)try{gl.deleteQuery(q)}catch(_){}
fail();return false;
}
}
function end(mask=0,cubeFace=-1,valid=true){
if(!active)return;
try{
if(isLost()){contextLost();return}
const p=active;
gl.endQuery(ext.TIME_ELAPSED_EXT);active=null;
if(!valid){gl.deleteQuery(p.q);discarded++;return}
p.mask=Number.isSafeInteger(mask)&&mask>=0?mask:0;
p.cubeFace=(p.mask&GPU_BITS245.CUBE)&&Number.isInteger(cubeFace)&&cubeFace>=0&&cubeFace<=5?cubeFace:-1;
pending.push(p);
}catch(_){fail()}
}
function collect(recent){
const out=[];
for(let i=0;i<count;i++)out.push(rows[(head-count+limit+i)%limit]);
out.sort((a,b)=>a.epoch-b.epoch||a.frameId-b.frameId);
if(recent&&out.length>48)return out.slice(-48);return out;
}
function summarize(rs){
const v=rs.map(r=>r.gpuMs),one=rs.filter(r=>r.mask&GPU_BITS245.MAIN&&r.mask&GPU_BITS245.WORLD),zero=rs.filter(r=>r.mask&GPU_BITS245.MAIN&&!(r.mask&GPU_BITS245.WORLD)),unknown=rs.length-one.length-zero.length;
const group=a=>({samples:a.length,p95:a.length?PCT(a.map(r=>r.gpuMs),.95):null}),masks={};
for(const r of rs)masks[r.mask]=(masks[r.mask]||0)+1;
return {state,p95:v.length?PCT(v,.95):null,samples:v.length,retained:count,world:group(one),noWorld:group(zero),unknown,masks,pending:pending.length,active:!!active,epoch,opportunities,started,missed,discarded,disjoint,lost,errors};
}
return {begin,end,poll,reset(){
invalidate(!!gl&&!isLost());frame=0;next=1;seed=0x245;
opportunities=started=missed=discarded=disjoint=lost=errors=0;
state=isLost()||state==='lost'?'lost':ext?'ready':gl?'unsupported':'waiting';
},stats(){return summarize(collect(true))},snapshot(){const a=collect(false);return {...summarize(a),rows:a.map(r=>({...r}))}}};
}
function createFrameProbe229(cb, warm=900, sample=2400,phases=['full-a','no-bloom','present-only','clear','small-scene','full-b']){
let running=false,start=null,i=0,prev=null,ms=[],results=[];
const summary=a=>({fps:a.length?1000*a.length/a.reduce((x,y)=>x+y,0):0,p95:PCT(a,.95),samples:a.length});
function reset(){running=false;start=prev=null;ms=[]}
function stop(done){if(!running)return;reset();try{cb.restore()}finally{cb.finish(done?results.slice():null)}}
return {
start(){if(running)return false;i=0;results=[];start=prev=null;ms=[];running=true;try{cb.enter(phases[0]);return true}catch(e){stop(false);return false}},
active(){return running},cancel(){stop(false)},
tick(now){
if(!running)return false;
try{
if(start===null){start=now;prev=now}
if(now-start>=warm&&prev>=start+warm&&now>prev)ms.push(now-prev);
prev=now;
if(now-start>=warm+sample){
results.push({phase:phases[i],...summary(ms)});
i++;if(i===phases.length){stop(true);return true}
start=prev=now;ms=[];cb.enter(phases[i])
}
cb.draw(phases[i]);return true
}catch(e){stop(false);return true}
}
};
}
function create(clock,limit=240){
const frames=[],stages=[],latest={},startup=[],impacts=[],raf=[],gpu=makeGpuTimer228();let f=null,load=null,context=null,lastReport=null,startupLeft=0,previousImpact=null,rafLast=null,rafMode=null,rafCap=0,skipCount=0,previousFrame231=null,spikes231=[],worst232=null;
const cap=(a,n)=>{if(a.length>n)a.splice(0,a.length-n)};
const closeStage=(now)=>{if(load?.stage){stages.push({map:load.id,label:load.stage.label,pct:load.stage.pct,ms:Math.max(0,now-load.stage.start)});cap(stages,100)}};
function detail(a){const raw=a.map(x=>x.raw),mean=raw.reduce((s,n)=>s+n,0)/(raw.length||1);return {samples:a.length,fps:mean?1000/mean:0,p95:PCT(raw,.95),max:Math.max(0,...raw),over50:raw.filter(x=>x>50).length,phase95:Object.fromEntries(PHASES.map(k=>[k,PCT(a.map(x=>x.phase[k]||0),.95)]))}}
function stats(){const a=frames.map(x=>x.raw),mean=a.reduce((s,n)=>s+n,0)/(a.length||1),summary={samples:a.length,fps:mean?1000/mean:0,p50:PCT(a,.5),p95:PCT(a,.95),p99:PCT(a,.99),max:Math.max(0,...a),over33:a.filter(x=>x>33.4).length,over50:a.filter(x=>x>50).length,over100:a.filter(x=>x>100).length,cpu95:PCT(frames.map(x=>x.cpu),.95),context,...latest.physical,spikes231:spikes231.slice(),worst232,phase95:{},load:lastReport,stages:stages.slice(),start:detail(startup),speedKmh:latest.speedKmh||0,high:detail(frames.filter(x=>x.speedKmh>=100)),impact:{samples:impacts.length,physics95:PCT(impacts.map(x=>x.phase.physics||0),.95),cpu95:PCT(impacts.map(x=>x.cpu),.95),next95:PCT(impacts.filter(x=>Number.isFinite(x.nextRaw)).map(x=>x.nextRaw),.95),nextMax:Math.max(0,...impacts.map(x=>x.nextRaw||0))},raf:{hz:raf.length?1000/(raf.reduce((a,b)=>a+b.ms,0)/raf.length):0,p95:PCT(raf.map(r=>r.ms),.95),cap:rafCap,skips:raf.reduce((n,r)=>n+(r.skip?1:0),0),samples:raf.length},gpu:gpu.stats()};for(const k of PHASES)summary.phase95[k]=PCT(frames.map(x=>x.phase[k]||0),.95);return summary}
return {noteRaf(now,limit,mode){if(mode!==rafMode){raf.length=0;rafLast=null;rafMode=mode}rafCap=limit;if(rafLast!==null&&now>rafLast){raf.push({ms:now-rafLast,skip:false});cap(raf,240)}rafLast=now},skipRaf(){if(raf.length)raf[raf.length-1].skip=true},pauseRaf(){rafLast=null;previousFrame231=null;previousImpact=null},gpuBegin:gpu.begin,gpuEnd:gpu.end,beginFrame(raw,where){if(context!==where){context=where;frames.length=0;impacts.length=0;previousImpact=null;previousFrame231=null;spikes231=[];worst232=null}if(previousFrame231&&raw>=50&&raw<=10000){const spike={ms:raw,cpu:previousFrame231.cpu,aux:previousFrame231.aux||'main',hit:previousFrame231.hit,speed:previousFrame231.speed,hot:previousFrame231.hot};spikes231.push(spike);cap(spikes231,24);if(!worst232||spike.ms>worst232.ms)worst232=spike}if(previousImpact){previousImpact.nextRaw=Math.max(0,raw);previousImpact=null}f={raw:Math.max(0,raw),start:clock(),last:0,phase:{}};f.last=f.start},noteImpact(events){if(f&&events?.some(e=>e.vn< -1.2))f.impact=true},mark(key){if(!f)return;const now=clock();f.phase[key]=(f.phase[key]||0)+Math.max(0,now-f.last);f.last=now},endFrame(physical){if(!f)return;f.cpu=Math.max(0,clock()-f.start);f.speedKmh=Number(physical.speedKmh)||0;latest.speedKmh=f.speedKmh;frames.push(f);cap(frames,limit);if(f.impact){impacts.push(f);cap(impacts,60);previousImpact=f}if(startupLeft>0){if(context?.startsWith('race:')){startup.push(f);cap(startup,600);startupLeft-=f.raw}else startupLeft=0}previousFrame231={cpu:f.cpu,aux:physical.aux,hit:!!f.impact,speed:f.speedKmh,hot:Object.entries(f.phase).sort((a,b)=>b[1]-a[1]).slice(0,2)};f=null;latest.physical=physical},beginLoad(id){const now=clock();if(load)closeStage(now);load={id,start:now,stage:null};frames.length=0;startup.length=0;impacts.length=0;previousImpact=null;raf.length=0;rafLast=null;gpu.reset();startupLeft=0;f=null;previousFrame231=null;spikes231=[];worst232=null},stage(label,pct){if(!load)return;const now=clock();if(load.stage?.label===label)return;closeStage(now);load.stage={label,pct,start:now}},endLoad(){if(!load)return;const now=clock();closeStage(now);lastReport={map:load.id,ms:Math.max(0,now-load.start)};startupLeft=load.id==='garage'?0:5000;load=null;frames.length=0;f=null},stats};
}
function createFrameProbe230(cb,warm=1100,sample=3000){return createFrameProbe229(cb,warm,sample,['full-a','idle','full-b','refresh','small-scene','full-d'])}
if(typeof module==='object'&&module.exports)module.exports={create,makeGpuTimer228,GPU_BITS245,createFrameProbe229,createFrameProbe230};
if(root.document&&/(?:\?|&)tracegpu=1(?:&|$)/.test(root.location?.search||''))root.DriftKingMakeGpuTimer245=makeGpuTimer228;
if(!root.document||!root.location||!/(?:\?|&)perf=1(?:&|$)/.test(root.location.search||'')){root.DriftKingPerf224=null;return}
const perf=create(()=>root.performance.now()),baseEnd=perf.endFrame.bind(perf);let last=-Infinity,lastLive234=-1,el=null;
function paint(){if(!root.document.body)return;const s=perf.stats();if(el){el.hidden=false;el.dataset.paused234='0'}if(!el){el=root.document.createElement('div');el.id='perf224-debug';el.setAttribute('aria-hidden','true');el.style.cssText='position:fixed;right:6px;top:6px;z-index:101;pointer-events:none;background:#10131ee8;color:#c2fdf6;border:1px solid #487e88;border-radius:4px;padding:5px 8px;font:11px/1.35 ui-monospace,monospace;text-align:left;white-space:pre';root.document.body.appendChild(el)}const fmt=n=>Number.isFinite(n)?n.toFixed(1):'–';let hot=Object.entries(s.phase95).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>k+' '+fmt(v)).join('  ');el.textContent=`DK PERF · ${s.context||'load'}\n${s.liveFPS234?.frames?fmt(s.liveFPS234.fps):'—'} FPS (1с) · P95 ${s.liveFPS234?.frames?fmt(s.liveFPS234.p95):'—'}ms\n>50ms ${s.over50}/${s.samples} · >100ms ${s.over100}\n${s.w||0}×${s.h||0}${s.sceneW&&s.sceneH?' (3D '+s.sceneW+'×'+s.sceneH+')':''} · CPU P95(240) ${fmt(s.cpu95)}ms\nRAF callbacks ${fmt(s.raf.hz)}Hz · cap ${s.raf.cap||'∞'} · skip ${s.raf.skips}/${s.raf.samples}\nGPU P95 ${s.gpu.samples?fmt(s.gpu.p95)+'ms · n '+s.gpu.samples+' (мир '+s.gpu.world.samples+' / нет '+s.gpu.noWorld.samples+' / ? '+s.gpu.unknown+')':'нет данных ('+s.gpu.state+')'}\nGPU objects G/T/P ${s.geometries??'–'}/${s.textures??'–'}/${s.programs??'–'} · ${s.postFormat233||'–'}${s.context==='garage'?' cache '+(s.shadowCache233||0):''}\n${hot}${s.context?.startsWith('race:')?'\n'+fmt(s.speedKmh)+' km/h · 100+ P95 '+(s.high.samples?fmt(s.high.p95)+'ms':'–'):' '}${s.impact.samples?'\nHit '+s.impact.samples+' · physics P95 '+fmt(s.impact.physics95)+'ms · next max '+fmt(s.impact.nextMax)+'ms':''}${s.start.samples?'\nStart 5s max '+fmt(s.start.max)+'ms · >50ms '+s.start.over50:''}${s.load?'\nLoad '+s.load.map+' '+fmt(s.load.ms/1000)+'s':''}${s.worst232?'\nSpike '+(()=>{const w=s.worst232;return fmt(w.ms)+'ms after '+w.aux+(w.hit?'+hit':'')+' CPU '+fmt(w.cpu)+'ms'+(w.hot?.length?'\nPeak CPU '+w.hot.map(([k,v])=>k+' '+fmt(v)).join(' / '):'')})():''}`}
perf.endFrame=function(physical){baseEnd(physical);const now=root.performance.now(),rev=physical.liveFPS234?.revision;if(rev!==undefined?rev!==lastLive234:now-last>750){last=now;lastLive234=rev;paint()}};
const basePause=perf.pauseRaf.bind(perf);perf.pauseRaf=function(){basePause();if(el&&el.dataset.paused234!=='1'){el.dataset.paused234='1';el.hidden=true}};
root.DriftKingPerf224=perf;root.DriftKingCreateProbe229=createFrameProbe229;root.DriftKingCreateProbe230=createFrameProbe230;
})(typeof globalThis==='object'?globalThis:this);
