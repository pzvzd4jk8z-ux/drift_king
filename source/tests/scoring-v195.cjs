const fs=require('fs'),vm=require('vm'),assert=require('assert');
const s=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8');
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const code=chunk('const CASH_PER_POINT195=','// ---------- эффекты и повреждения')+chunk('function addScore(v){','function noticeKind144(');
const h=vm.runInNewContext(`
const sc_={total:0,chain:0,idle:0,driftT:0,ang:0,wall:0},prog={};
const save={money:25000};let car={damage:0};let tutorial143=false,track,veh,cHint=-1,hudNextMap85=0,holder=0,rec=[],messages=[],clipZones=[],persist=0;
const cq={},C=x=>x,audio={pop(){}},clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmtY=n=>'¥'+Math.round(n),fmtT=n=>n.toFixed(2),setT=()=>{},showMsg=(...a)=>messages.push(a),saveSave=()=>persist++,recScore=()=>{},recLap=(t,route)=>rec.push([t,route]);
const els={};const $=id=>els[id]||(els[id]={hidden:true,dataset:{},textContent:''});
function noroDriveQuery88(T,x,z,hint,out){Object.assign(out,{s:((holder%T.len)+T.len)%T.len,idx:0,hw:6,lat:0,tx:0,tz:1});if(T.noroRoutes88){out.noro88=true;out.route88=0;out.rail88=false}}
const NORO_LABEL88=['A','B','C'];function noroLapTick88(T){if(holder>=T.len){holder-=T.len;return 0}return -1}
function resetCarToTrack(){scoreReset195()}
`+code+`
function start(id='touge',oldDamage=0,noro=false){
 tutorial143=false;holder=0;car.damage=oldDamage;save.money=25000;rec=[];messages=[];persist=0;
 Object.assign(sc_,{total:0,chain:0,idle:0,driftT:0,ang:0,wall:0});
 Object.assign(prog,{s:0,prog:0,lap:0,cp:0,cpMax195:0,t:0,lapT:0,best:0,first:true});
 track={def:{id},len:1000};if(noro)Object.assign(track,{noroRoutes88:[{len:1000}],noroNav88:0,noroBest88:[0],noroLap88:[{next:1}]});
 veh={d:{W:1.75},speed:0,vf:0,vl:0,vx:0,vz:0,h:0,rev:false,x:0,z:0};
 scoreStart195();updateScoring(0)
}
function step(dt,angle=0,along=16,speed=18,side=1){veh.speed=speed;veh.vf=speed*Math.cos(angle*Math.PI/180);veh.vl=side*speed*Math.sin(angle*Math.PI/180);veh.vz=along;holder+=along*dt;updateScoring(dt)}
function progress(len,angle=0,along=16,speed=18,hz=60){const dt=1/hz;for(let left=len;left>1e-8;){const t=Math.min(dt,left/along);step(t,angle,along,speed);left-=t*along}}
function get(){return {score:sc_.total,chain:sc_.chain,time:sc_.driftT,l:sc_.lap195,lap:prog.lap,money:save.money,result:sc_.result195,rec,persist,els}}
({start,step,progress,get,scoreFactors195,scoreGrade195,newScoreLap195,scoreDrift195,scoreContact195,scoreReset195,scoreBank195,scoreResultHud195,damage(v){car.damage=v;scoreDamage195(sc_.lap195,v)},tutorial(){tutorial143=true}})
`);
for(const t of [0,5,10,20,60])console.log('duration',t,h.scoreFactors195(45,t).time);
assert.equal(h.scoreFactors195(45,0).time,1);assert.equal(h.scoreFactors195(45,20).time,3);
assert(h.scoreFactors195(35,5).angle>h.scoreFactors195(15,5).angle);
assert(h.scoreFactors195(52,5).angle>h.scoreFactors195(80,5).angle);
function cleanExpert(hz=60,id='touge',noro=false){h.start(id,0,noro);h.progress(445,42,16,18,hz);h.progress(557,0,16,18,hz);return h.get()}
const expert=cleanExpert(),lowHz=cleanExpert(30),hiHz=cleanExpert(120);
assert.equal(expert.lap,1);assert.equal(expert.result.grade,'S');assert.equal(expert.result.clean,850);assert.equal(expert.result.undamaged,550);
assert(Math.abs(expert.money-lowHz.money)<20&&Math.abs(expert.money-hiHz.money)<20);
assert(Math.abs(expert.money-25000-expert.score*.65)<1e-7);
assert.equal(expert.result.points,expert.score);console.log('expert lap',JSON.stringify(expert.result));
for(const [id,noro] of [['arena',true],['parking',false],['wangan',false]]){const r=cleanExpert(60,id,noro);assert.equal(r.lap,1);assert(r.result.style>0);assert.equal(r.result.clean,850);console.log(id,r.result.grade,r.money-25000)}
h.start('touge',12);h.progress(1002);let r=h.get();assert.equal(r.result.grade,'D');assert.equal(r.result.style,0);assert.equal(r.result.clean,850);assert.equal(r.result.undamaged,550);assert.equal(r.result.points,3600);assert.equal(r.money-25000,2340);
h.scoreResultHud195(.016);assert.equal(h.get().els.lapResult195.hidden,false);assert.equal(h.get().els.lapGrade195.textContent,'D');h.scoreResultHud195(6);assert(h.get().els.lapResult195.hidden);
h.start();h.progress(200,40);for(let n=0;n<100;n++)h.scoreContact195(.5);assert.equal(h.get().l.contacts,1);h.progress(802,0);r=h.get();assert.equal(r.result.clean,0);assert.equal(r.result.undamaged,550);
h.start();h.progress(250,40);h.scoreContact195(10);const first=h.get().chain;h.scoreContact195(10);assert.equal(h.get().chain,first);assert.equal(h.get().time,0);h.damage(15);h.damage(0);h.progress(752);r=h.get();assert.equal(r.result.clean,0);assert.equal(r.result.undamaged,0);
h.start();h.progress(180,40);h.scoreReset195();assert.equal(h.get().chain,0);h.progress(822);r=h.get();assert.equal(r.result.clean,0);assert.equal(r.result.undamaged,0);
h.start();h.progress(995,40);const t=h.get().time;h.progress(8,40);r=h.get();assert.equal(r.lap,1);assert(r.time>=t);assert(r.chain>0);h.progress(1000,40);assert.equal(h.get().lap,2);assert.equal(h.get().rec.length,2);
h.start();h.progress(260);const cp=h.get().score;for(let i=0;i<20;i++){h.step(1,0,-20);h.step(1,0,20)}assert.equal(h.get().score,cp,'checkpoint can only pay once');
h.start();h.progress(80,40);h.step(.5,0);h.step(.5,40);assert(h.get().time>5);h.step(.6,0);h.step(.6,0);assert.equal(h.get().chain,0);assert.equal(h.get().time,0);
h.start();h.progress(160,0);assert.equal(h.get().chain,0);
h.start();h.progress(80,43);h.scoreBank195();const bank=h.get().score;h.scoreBank195();assert.equal(h.get().score,bank);
h.start();h.tutorial();h.progress(80,35);h.step(2,0);assert.equal(h.get().money,25000);assert.equal(h.get().lap,0);
assert(s.includes("if(typeof scoreContact195==='function')scoreContact195(0)")&&s.includes('scoreContact195(maxImp)')&&s.includes('scoreFinish195(prog.lap,t,T.noroRoutes88[result].len')&&s.includes('scoreFinish195(lap,prog.lapT,T.len'));
console.log('V195: duration/angle, all routes, grades, clean/repair/reset, 30/60/120 Hz, checkpoints, carry-over, tutorial, bank and HUD PASS');
