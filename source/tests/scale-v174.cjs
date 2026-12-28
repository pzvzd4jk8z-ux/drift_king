const vm=require('vm'),assert=require('assert');
module.exports=function(s){
 const src=s.slice(s.indexOf('function graphicsScales51('),s.indexOf('let gfxMode51='))+
  s.slice(s.indexOf('function adjust174('),s.indexOf('// Mobile Touge: distribute'));
 function scenario(mode,fps=60){
  const cv={MOB:true,window:{devicePixelRatio:3},document:{hidden:false},innerWidth:844,innerHeight:390,PR:2,
    activeScene51:2,gfxMode51:mode,emaMs:1000/fps,opts:()=>({fps}),quality174:{key:'test',scales:new Map(),warm:1800,good:0,bad:0},
    resize(){cv.activeScene51=cv.gfxAdaptive51}};
  vm.runInNewContext(src,cv);
  return (dt,n)=>{for(let i=0;i<n;i++)cv.adaptRes(dt,i*dt);return cv.activeScene51}
 }
 const auto=scenario('auto');
 assert.equal(auto(16.67,130),2);
 assert.equal(auto(125,1),2);
 const high=auto(16.67,580);assert(high>2&&high<=2.6);
 const low=auto(30,460);assert(low===1.52);
 assert(auto(16.67,670)>low);
 for(const fps of [30,60,90,120]){
  const sim=scenario('auto',fps);
  assert(sim(1000/fps,1200)>2);
  assert(sim(2000/fps,1100)===1.52);
 }
 const dyn=scenario('dyn')(33,800);assert(dyn>=.83&&dyn<.848);
 for(const mode of ['high','native','mid','low'])assert.equal(scenario(mode)(80,250),2);
 console.log('Auto scale',high,'→',low,'→ recovered, fixed modes unchanged, 30/60/90/120 PASS')
}
