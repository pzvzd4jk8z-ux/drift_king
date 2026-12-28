const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8');
const start=src.indexOf('function crewPlan181('),end=src.indexOf('async function startRace(',start);assert(start>=0&&end>start);
const a=vm.runInNewContext(src.slice(start,end)+'\n({crewPlan181,crewCommit181})');
let book={money:35000,cars:{s15:1}};
for(const id of ['touge','wangan']){
 const seq=[];let n=0;const rand=()=>((n++)%2===0?.1:.9);
 for(let k=0;k<50;k++){
   const before=JSON.stringify(book),p=a.crewPlan181(book,id,false,rand);assert.equal(JSON.stringify(book),before,'failed starts do not consume cadence');
   assert(a.crewCommit181(book,p));seq.push(p.allowed);book=JSON.parse(JSON.stringify(book));
   const snapshot=JSON.stringify(book),test=a.crewPlan181(book,id,true,rand);assert(test.allowed);assert(!a.crewCommit181(book,test));assert.equal(JSON.stringify(book),snapshot,'test race does not consume normal cadence');
 }
 const events=seq.flatMap((v,i)=>v?[i]:[]);assert(events.length>10);const gaps=events.slice(1).map((v,i)=>v-events[i]);assert(gaps.every(i=>i===2||i===3));assert(gaps.includes(2)&&gaps.includes(3));console.log(id,seq.map(v=>v?'●':'·').join(''),gaps.length,'gaps of 1–2 skipped eligible runs');
}
assert(a.crewPlan181(book,'arena')===null);assert(book.money===35000);
// Unlocking either crew does not affect the other one, even across reload.
book.crew181={touge:0,wangan:0};book.neo177=true;
assert(!a.crewPlan181(book,'touge').allowed);assert(a.crewPlan181(book,'wangan').allowed);
book.midnight146=true;book=JSON.parse(JSON.stringify(book));const old=JSON.stringify(book);
for(let run=0;run<100;run++)for(const id of ['touge','wangan']){
 const p=a.crewPlan181(book,id);assert(!p.allowed);assert(!a.crewCommit181(book,p));
 const qa=a.crewPlan181(book,id,true);assert(qa.allowed);assert(!a.crewCommit181(book,qa));
}assert.equal(JSON.stringify(book),old);
assert(src.includes('fresh&&crew&&!tutorial143?crewPlan181'));assert(src.includes('if(crewPlan&&(!crewPlan.allowed||crew?.ready)&&crewCommit181'));
assert(src.includes("if((M.run181===false||save.midnight146===true)&&!test&&M.phase==='wait')return;"));assert(src.includes("if((M.run181===false||save.neo177===true)&&!test&&M.phase==='wait')return;"));
assert(src.includes('if((M.run181===false||save.midnight146===true)&&!test)return;'));assert(src.includes('if((M.run181===false||save.neo177===true)&&!test)return;'));
assert(src.includes('modalOpen181()&&state===\'race\''));assert(src.includes('data-dismiss181'));
console.log('PASS independent persistent schedules, no encounters after unlock, explicit QA bypass, no other-map/save effects, nonmodal reward');
// Exercise the actual normal-play adapters with stale run permission from V181.
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+a.length);assert(i>=0&&j>i);return src.slice(i,j)};
const locked=vm.runInNewContext(cut('function mnTick146(','function mnLamps146(')+cut('function neoPlayerTick177(','function neoContact177(')+`\n({mnTick146,neoPlayerTick177})`,{save:{neo177:true,midnight146:true},QS:new URLSearchParams(''),VK:{on:false},tutorial143:false});
// Anything beyond these guards would try to query missing route/vehicle data.
locked.mnTick146({midnight146:{ready:true,run181:true,phase:'wait'}},null,null,1/60);
locked.neoPlayerTick177({neo177:{ready:true,run181:true,phase:'wait'}},null,1/60);
console.log('Actual tick adapters block stale enabled-run state after unlock: PASS');
