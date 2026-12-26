/* Exercise the actual VK implementation without sending any live API request. */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),bundle=fs.readFileSync(path.join(__dirname,'../dist/vendor/pako140.js'),'utf8');
const section=src.slice(src.indexOf('const vkSend='),src.indexOf('function legalOpts()'));
class MockVK{
 constructor(map=new Map()){this.map=map;this.calls=[];this.writing=0;this.maxWriting=0;this.failKey=null;this.truncateKey=null;this.available=true;this.adResult=true;this.adHang=false;this.getFail=false}
 async send(m,p={}){
  this.calls.push([m,p]);
  if(m==='VKWebAppStorageGet'){
   assert(p.keys.length<=24);if(this.getFail)throw Error('offline');
   return {keys:p.keys.map(key=>({key,value:this.map.get(key)||''}))}
  }
  if(m==='VKWebAppStorageSet'){
   assert(Buffer.byteLength(p.value)<=4096,'per-key wire size');
   this.maxWriting=Math.max(this.maxWriting,++this.writing);
   await new Promise(r=>setImmediate(r));this.writing--;
   if(this.failKey===p.key)throw Error('injected write failure');
   this.map.set(p.key,this.truncateKey===p.key?p.value.slice(0,20):p.value);return {result:true}
  }
  if(m==='VKWebAppCheckNativeAds')return {result:this.available};
  if(m==='VKWebAppShowNativeAds'){if(this.adHang)return new Promise(()=>{});return {result:this.adResult}}
  return {result:true}
 }
 subscribe(fn){this.listener=fn}
}
function fixture(bridge,{local=new Map(),vk=true,native=true,clock=1000000}={}){
 let time=clock,menus=0,pauses=0,reloads=0,saves=0,started=0,alerts=[],queued=0;const controls=new Map(),element=id=>{if(!controls.has(id))controls.set(id,{disabled:false,textContent:'',style:{}});return controls.get(id)};
 const ctx=vm.createContext({console:{warn(){},log(){}},window:{vkBridge:bridge},document:{getElementById:element,head:{appendChild(s){vm.runInContext(bundle,ctx);s.onload()}},createElement(){return {remove(){}}}},
  location:{search:vk?'?vk_app_id=123&vk_user_id=456&vk_platform=mobile_iphone':'',reload(){reloads++}},
  localStorage:{getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,String(v)),removeItem:k=>local.delete(k)},
  setTimeout:(f,n)=>{if(String(f).includes('vkPush(false)')){queued++;return {queued:true}}return setTimeout(f,Math.min(n,100))},clearTimeout:t=>{if(!t?.queued)clearTimeout(t)},
  Date:{now:()=>time},TextEncoder,TextDecoder,Blob,CompressionStream:native?CompressionStream:undefined,DecompressionStream:native?DecompressionStream:undefined,btoa,atob,
  $:element,audio:{ctx:{state:'running',suspend(){pauses++},resume(){pauses--}}},openMenu(){menus++},saveSave(){saves++},toast:t=>alerts.push(t),syncUI(){},fmtY:n=>'¥'+n,state:'race',save:{money:25000}});
 const setup=src.slice(src.indexOf('const SAVE_KEY='),src.indexOf('const OPT_DEF='));
 const code=setup+`\nconst VKCFG={adBonus:5000},CONSENT_KEY='dk_consent_v1',T0=0;let vkHidden=false,audSusp=false,lastAd=0,adAt=0,vkTm=0,vkLast=0,wiping=false,memOK=false;\n`+section+`\n({VK,SAVE_KEY,vkPush,vkLoad,vkInit,vkBeforeStart,vkRewarded,wipeData,vkCloud140,vkSet,vkGzip140,vkB64140})`;
 const a=vm.runInContext(code,ctx);
 return {a,ctx,local,controls,alerts,element,advance:t=>{time+=t},get menus(){return menus},get pauses(){return pauses},get reloads(){return reloads},get queued(){return queued},start(){started++},get started(){return started}};
}
const plain=(ts=10000)=>({ts,money:77777,car:'s15',cars:{s15:1,chaser:1},parts:{'tune:2':1},opts:{theme72:'cyber'},note:'Игровой прогресс 日本 🏁'});
function huge(ts,n=2500){const s=plain(ts),hits=[];for(let i=0;i<n;i++){const t=i*.037;hits.push([Math.sin(t)*.77,-2.2+Math.cos(t)*.1,Math.sin(t),Math.cos(t),17+Math.sin(t)*8,10+Math.cos(t)*6,.3+Math.sin(t)*.12,.26])}s.damage37={s15:{damage:100,hits},chaser:{damage:81,hits:hits.slice(0,200)}};return s}
const raw=s=>JSON.stringify(s),set=(f,s)=>f.local.set(f.a.SAVE_KEY,raw(s));
const clone=m=>new Map(m);
(async()=>{
 const bridge=new MockVK(),f=fixture(bridge);assert(f.a.VK.on&&f.a.VK.mob);await f.a.vkInit();assert(f.a.vkCloud140.ready);
 const large=huge(10001);assert(raw(large).length>300000);set(f,large);await f.a.vkPush(true);
 const meta=JSON.parse(bridge.map.get('dk2_meta'));assert(meta.active.n>16,'past former 16-chunk limit');assert(f.a.vkCloud140.interval>45000,'large saves budget periodic sync');assert.equal(meta.active.ts,10001);assert(bridge.maxWriting===1,'sequential VK writes only');
 // New device with no native compression APIs must decode identical save.
 const other=fixture(bridge,{native:false});await other.a.vkInit();assert.equal(other.local.get(other.a.SAVE_KEY),raw(large));assert(other.a.vkCloud140.ready);
 // Pako fallback creates a cross-compatible gzip stream too.
 const next=huge(10002,1000);set(other,next);await other.a.vkPush(true);const modern=fixture(bridge);await modern.a.vkInit();assert.equal(modern.local.get(modern.a.SAVE_KEY),raw(next));
 console.log('large exact progress, Unicode, two codecs, cross-device restore: PASS',raw(large).length,'chars',meta.active.n,'chunks');
 // Partial write into inactive bank must not publish metadata or lose old cloud save.
 const previous=bridge.map.get('dk2_meta'),old=JSON.parse(previous).active;
 set(modern,huge(10003,2000));bridge.failKey='dk2_'+(old.bank==='a'?'b':'a')+'_1';
 await modern.a.vkPush(true);assert.equal(bridge.map.get('dk2_meta'),previous);assert(modern.queued>0);assert.equal(modern.local.get(modern.a.SAVE_KEY),raw(huge(10003,2000)));
 bridge.failKey=null;const oldDevice=fixture(bridge);await oldDevice.a.vkInit();assert.equal(oldDevice.local.get(oldDevice.a.SAVE_KEY),raw(next));
 await modern.a.vkPush(true);assert.equal(JSON.parse(bridge.map.get('dk2_meta')).ts,10003);
 // A client may acknowledge a truncated value. Read-back must prevent commit.
 const testBridge=new MockVK(clone(bridge.map)),testClient=fixture(testBridge);await testClient.a.vkInit();
 const saved=testBridge.map.get('dk2_meta'),bank=JSON.parse(saved).active.bank==='a'?'b':'a';
 set(testClient,huge(10004,1800));testBridge.truncateKey='dk2_'+bank+'_0';await testClient.a.vkPush(true);
 assert.equal(testBridge.map.get('dk2_meta'),saved);testBridge.truncateKey=null;
 // corrupt most recent committed bank -> recover previous intact bank, never accept torn JSON.
 const manifest=JSON.parse(bridge.map.get('dk2_meta'));bridge.map.set('dk2_'+manifest.active.bank+'_0','corrupted');
 const recovery=fixture(bridge);await recovery.a.vkInit();assert.equal(recovery.local.get(recovery.a.SAVE_KEY),raw(next));
 assert.equal(recovery.a.vkCloud140.meta.active.bank,manifest.prev.bank);
 set(recovery,huge(10005,1800));bridge.failKey='dk2_'+manifest.active.bank+'_0';await recovery.a.vkPush(true);bridge.failKey=null;
 const recoveredAgain=fixture(bridge);await recoveredAgain.a.vkInit();assert.equal(recoveredAgain.local.get(recoveredAgain.a.SAVE_KEY),raw(next));
 await recovery.a.vkPush(true);assert.equal(JSON.parse(bridge.map.get('dk2_meta')).ts,10005);
 console.log('interrupted write, retry, checksum, previous snapshot: PASS');
 // Existing old VK keys load with no migration loss, and newer local data wins.
 const oldSave=plain(777),oldMap=new Map([['dk_n','1'],['dk_ts','777'],['dk_ok','1'],['dk_0',raw(oldSave)]]);
 const legacy=fixture(new MockVK(oldMap));await legacy.a.vkInit();assert.equal(legacy.local.get(legacy.a.SAVE_KEY),raw(oldSave));assert.equal(legacy.local.get('dk_consent_v1'),'1');
 const localNew=fixture(new MockVK(oldMap),{local:new Map([[legacy.a.SAVE_KEY,raw(plain(778))]])});await localNew.a.vkInit();assert.equal(localNew.local.get(legacy.a.SAVE_KEY),raw(plain(778)));
 const offlineBridge=new MockVK();offlineBridge.getFail=true;const offline=fixture(offlineBridge);set(offline,plain(100));await offline.a.vkInit();assert(!offline.a.vkCloud140.ready);await offline.a.vkPush(true);assert(!offlineBridge.calls.some(([m])=>m==='VKWebAppStorageSet'));
 console.log('legacy restore, newer local wins, startup failure protects stored cloud: PASS');
 // Reward button always unlocks, payout only for successful video.
 const ads=new MockVK(),ad=fixture(ads);ads.available=false;await ad.a.vkRewarded();assert(!ad.element('adBtn').disabled);assert.equal(ad.ctx.save.money,25000);
 ad.advance(31000);ads.available=true;ads.adResult=false;await ad.a.vkRewarded();assert(!ad.element('adBtn').disabled);assert.equal(ad.ctx.save.money,25000);
 ad.advance(61000);ads.adResult=true;await ad.a.vkRewarded();assert.equal(ad.ctx.save.money,30000);assert(!ad.element('adBtn').disabled);
 ad.advance(61000);ads.adHang=true;await ad.a.vkRewarded();assert(!ad.element('adBtn').disabled);assert.equal(ad.ctx.save.money,30000);
 const inter=fixture(ads);inter.a.vkBeforeStart(()=>inter.start());await new Promise(r=>setTimeout(r,150));assert.equal(inter.started,1);assert(!inter.element('goBtn').disabled);
 console.log('ads unavailable, skipped, rewarded, timeout and interstitial continuation: PASS');
 // Confirmed deletion clears both banks and legacy values; a tombstone guards
 // an old client snapshot and prevents resurrection after reload.
 const delBridge=new MockVK(clone(bridge.map)),del=fixture(delBridge);await del.a.vkInit();await del.a.wipeData();assert.equal(del.reloads,1);assert.equal(JSON.parse(delBridge.map.get('dk2_meta')).deleted,true);assert.equal(del.local.get(del.a.SAVE_KEY),undefined);
 assert([...delBridge.map].filter(([k])=>/^dk2_[ab]_\d+$|^dk_\d+$/.test(k)).every(([,v])=>v===''));
 const wiped=fixture(delBridge,{local:new Map([[del.a.SAVE_KEY,raw(large)]])});await wiped.a.vkInit();assert(!wiped.local.has(del.a.SAVE_KEY));
 console.log('confirmed deletion clears both cloud banks and legacy keys: PASS');
 const standalone=fixture(new MockVK(),{vk:false});await standalone.a.vkPush(true);assert(!standalone.a.VK.on);console.log('normal website unchanged: PASS');
})().catch(e=>{console.error(e);process.exit(1)});
