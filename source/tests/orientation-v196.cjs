const fs=require('fs'),vm=require('vm'),assert=require('assert'),s=fs.readFileSync('dist/index.html','utf8');
const x=s.slice(s.indexOf('function rotationGate196('),s.indexOf('const vkEarly196=initVkBeforeTurn196('));
const gate=vm.runInNewContext(x+'\nrotationGate196',{URLSearchParams,setTimeout,clearTimeout});
function fixture(w,h,coarse,touch=false){
 const listeners={},mq={},vlisteners={},attrs={};
 const el={setAttribute(k,v){attrs[k]=v}},doc={documentElement:{dataset:{}},getElementById:()=>el};
 const win={innerWidth:w,innerHeight:h,navigator:{maxTouchPoints:touch?5:0},addEventListener(e,fn){(listeners[e]??=[]).push(fn)},visualViewport:{addEventListener(e,fn){(vlisteners[e]??=[]).push(fn)}},matchMedia(q){return mq[q]??={matches:q.includes('coarse')?coarse:h>w,addEventListener(e,fn){this.callback=fn}}}};
 if(touch)win.ontouchstart=null;
 function rotate(w,h,evt='resize'){win.innerWidth=w;win.innerHeight=h;mq['(orientation:portrait)'].matches=h>w;for(const f of listeners[evt]||[])f();for(const f of vlisteners.resize||[])f();mq['(orientation:portrait)'].callback?.()}
 return {win,doc,attrs,rotate,a:gate(win,doc)};
}
(async()=>{
 for(const [w,h] of [[390,844],[375,667],[430,932],[768,1024]]){
  const f=fixture(w,h,true);assert(f.a.blocked());assert.equal(f.doc.documentElement.dataset.portrait196,'true');assert.equal(f.attrs['aria-hidden'],'false');
  let garage=0;const p=f.a.ready().then(()=>garage++),p2=f.a.ready();await Promise.resolve();assert.equal(garage,0,'no garage loading or animation before turn');
  f.rotate(w,h,'orientationchange');await Promise.resolve();assert.equal(garage,0,'orientationchange before layout cannot release gate');
  f.rotate(h,w);await p;await p2;assert.equal(garage,1);assert(!f.a.blocked());assert.equal(f.doc.documentElement.dataset.portrait196,'false');
  f.rotate(w,h);assert(f.a.blocked());let resumed=false;const ready=f.a.ready().then(()=>resumed=true);await Promise.resolve();assert(!resumed);
  f.rotate(h,w,'pageshow');await ready;assert(resumed);
 }
 const early=vm.runInNewContext(x+'\ninitVkBeforeTurn196',{URLSearchParams,setTimeout,clearTimeout});let calls=0;
 const bridge={send(m){assert.equal(m,'VKWebAppInit');calls++;return Promise.resolve({result:true})}};
 const vk=fixture(390,844,true);const opened=early({location:{search:'?vk_app_id=1'},vkBridge:bridge});assert(vk.a.blocked());assert(await opened);assert.equal(calls,1);
 assert.equal(early({location:{search:''},vkBridge:bridge}),null);
 assert(s.includes("if(typeof vkEarly196==='undefined'||!vkEarly196||!(await vkEarly196))await vkTimed140('VKWebAppInit',{},6000)"));
 const desktop=fixture(500,900,false);assert(!desktop.a.blocked());await desktop.a.ready();
 const legacyTouch=fixture(390,844,false,true);assert(legacyTouch.a.blocked());legacyTouch.rotate(844,390);await legacyTouch.a.ready();
 const landscape=fixture(844,390,true);assert(!landscape.a.blocked());await landscape.a.ready();
 // Before vendor/WebGL, not only after loading; look at HTML order too.
 assert(s.indexOf('<div id="rotate"')<s.indexOf('<div id="loadTrack76"'));
 assert(s.indexOf('await rotation196.ready();')<s.indexOf("c.getContext('webgl2')"));
 assert(s.includes('html[data-portrait196=true] #rotate{display:flex}')&&s.includes('animation-play-state:paused!important'));
 assert(s.includes("await stage76('Подготовка мастерской',74);buildGarage()")&&s.includes("if(typeof rotation196!=='undefined')await rotation196.ready();\n    await stage76('Подготовка мастерской',74)"));
 assert(s.includes("if(typeof rotation196!=='undefined')await rotation196.ready();\n    enterGarage();"));
 const fcode=s.slice(s.indexOf('let portraitPause196=false;'),s.indexOf('// ---------- меню ----------',s.indexOf('let portraitPause196=false;')));
 // The real frame returns before any sim, garage or render while blocked.
 let callbacks=0,quiet=0,reset=0,updates=0;
 const fctx=vm.createContext({rotation196:{blocked:()=>true},requestAnimationFrame:()=>callbacks++,audio:{quiet:()=>quiet++},$:()=>({resetKeys(){reset++}}),keys:{a:true},last:0,nextT:0,acc:5,opts:()=>{updates++;throw Error('must not render portrait')}});
 const frame=vm.runInContext(fcode+'\nframe',fctx);
 frame(100);frame(120);assert.equal(callbacks,2);assert.equal(quiet,1);assert.equal(reset,1);assert.equal(updates,0);assert.equal(fctx.keys.a,false);assert.equal(fctx.acc,0);assert.equal(fctx.last,120);
 console.log('V196 portrait starts blocked, gate before WebGL, garage load waits, reorientation, desktop and touch fallback, real frame pause PASS');
})().catch(e=>{console.error(e);process.exit(1)});
