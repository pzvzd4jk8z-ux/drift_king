const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const pure=chunk('/*PURE-START*/','/*PURE-END*/'),defs=chunk('let state=\'menu\',veh=null,car=null,cust=','let selCar='),eng=chunk('const ENG={','const REBUILD='),hp=chunk('function calcHP(d){','function previewStats27('),chassis=chunk('const TUNE=','// ---------- тюнинг двигателя'),grip=chunk('function applyGrip(){','function groundUpdate(){');
const ctx={console,THREE,neoID177:id=>id==="neo_blue"||id==="neo_red",mnRimUnlocked158:()=>true,toast:()=>{},fmtY:v=>String(v),syncUI:()=>{},saveSave:()=>{},updateInfo:()=>{},view27:()=>{},drop27:()=>{}};vm.createContext(ctx);
const a=vm.runInContext(pure+defs+chassis+eng+hp+grip+`
let selCar='s15',PV=null;
let save={money:999999,cars:Object.fromEntries(Object.keys(CARS).map(k=>[k,1])),parts:{},motors28:{stock:{},installed:{}}};
veh=new Vehicle(CARS[selCar]);car={};
({CARS,ENG,PARTS,STAGES,engineCalc,calcHP,CREW_POWER185,crewAccel185,stageSet86,stageIndex86,partLabels86,compatiblePlan86,requirements86,pricePlan86,partKey86,commitTune86,rememberBuild86,initTuning86,migrateAE86Motor86,restoreEngine86,swap28,selectBuild86,safeCust86,stockEngine86,get:()=>({cust,save,selCar,veh}),setCar(id){selectBuild86(id,false);selCar=id;bind28();veh=new Vehicle(CARS[id]);applyGrip()},setTune(t){Object.assign(cust.tune,t);applyGrip()},setPV(v){PV=v},setColor(v){cust.body=v},init(){initTuning86();applyGrip()}})
`,ctx);
const calc=(base,t)=>{const E=a.engineCalc(base,base.id,t);return {E,hp:a.calcHP({...base,Tmax:E.Tmax,Tboost:E.Tboost,redline:E.rl,xp:E.xp})}};
let stages=0;
for(const [id,b] of Object.entries(a.CARS)){
 const stock={...a.stockEngine86(),eng:'stock'},v=[];
 for(let i=0;i<6;i++){
  const t=a.stageSet86(id,stock,i),{E,hp}=calc(b,t),req=a.requirements86(id,t);v.push(hp);
  assert(Object.keys(req).every(k=>t[k]>=req[k]));assert.equal(a.stageIndex86(id,t),i);
  if(i===0){assert.equal(E.Tmax,b.Tmax);assert.equal(E.Tboost,0);assert.equal(E.mass,b.mass);assert.equal(E.rl,b.redline)}
 }
 assert(v.every((x,i)=>i===0||x>v[i-1]),id+': '+v);
 console.log(id,v.join(' / '));stages+=6;
 for(const k of Object.keys(a.ENG)){
  const s={...stock,eng:k},hp=[];for(let i=0;i<6;i++){const t=a.stageSet86(id,s,i),r=calc(b,t);assert(Number.isFinite(r.hp)&&r.hp>0&&r.E.pen<=1.00001);hp.push(r.hp);if(!a.ENG[k].t)assert.equal(t.turbo,0);stages++}
  assert(hp.every((x,i)=>i===0||x>hp[i-1]),id+' '+k+': '+hp)
 }
}
console.log(stages,'stage profiles all increase power; NA presets never install turbo');
const s15={eng:'stock',...a.stockEngine86()},plan=a.compatiblePlan86('s15',s15,{...s15,turbo:3},'turbo');assert(plan.ok&&plan.next.ecu===3&&plan.next.ic===2&&plan.next.fuel===2&&plan.next.int===2&&plan.next.cool===2&&plan.next.exh===3);
assert(!a.compatiblePlan86('s15',plan.next,{...plan.next,fuel:0},'fuel').ok);
const ae={eng:'stock',...a.stockEngine86()},na=a.compatiblePlan86('ae86',ae,{...ae,turbo:1},'turbo');assert(na.ok&&na.next.ic===1&&na.next.ecu===2&&calc(a.CARS.ae86,na.next).hp>calc(a.CARS.ae86,ae).hp);
assert(a.partLabels86('rx7',{eng:'stock'},'int')[1].includes('УПЛОТНЕНИЯ'));assert(a.partLabels86('rx7',{eng:'stock'},'cams')[2]==='BRIDGE PORT');
const fuel={...s15,fuel:2};assert.equal(calc(a.CARS.s15,s15).hp,calc(a.CARS.s15,fuel).hp,'fuel supply alone is not power');assert.equal(calc(a.CARS.s15,{...s15,ic:2}).hp,calc(a.CARS.s15,s15).hp);
a.init();const state=a.get(),sum=a.pricePlan86('s15',state.cust.tune,plan.next,state.save.parts),money=state.save.money;
assert(a.commitTune86(plan.next));assert.equal(state.save.money,money-sum.cost);assert.equal(a.pricePlan86('s15',a.get().cust.tune,plan.next,state.save.parts).cost,0);
assert(a.commitTune86(plan.next));assert.equal(state.save.money,money-sum.cost);a.setColor('#993344');a.rememberBuild86();
a.setCar('ae86');assert.equal(a.get().cust.tune.turbo,0);assert.equal(a.get().cust.body,a.CARS.ae86.defColor);
a.setCar('s15');assert.equal(a.get().cust.tune.turbo,3);assert.equal(a.get().cust.body,'#993344');
const old=a.get().save.money;a.swap28('f20c');assert.equal(a.get().cust.tune.turbo,0);assert.equal(a.get().save.motors28.stock.sr20,1);assert.equal(a.get().save.money,old-a.ENG.f20c.pr);a.swap28('sr20');assert.equal(a.get().save.money,old-a.ENG.f20c.pr);assert.equal(a.get().cust.tune.turbo,3);assert.equal(a.get().save.motors28.stock.f20c,1);
a.setPV({pk:'body',prev:'#993344'});a.setColor('#00ff00');assert.equal(a.safeCust86().body,'#993344');a.setPV(null);
console.log('Requirements, engine-specific purchase, no double billing, car-specific style/parts, engine swap inventory and preview persistence verified');
const legacy=a.get();delete legacy.save.tuneVersion86;legacy.save.parts['turbo:3']=1;legacy.save.parts['ecu:3']=1;legacy.save.parts['int:2']=1;legacy.save.parts['fuel:2']=1;
Object.assign(legacy.cust.tune,{ecu:3,intake:2,exh:3,turbo:3,ic:2,fuel:2,int:2,cams:0,cool:0});
const before=legacy.save.money;a.init();const migrated=a.get();assert.equal(migrated.save.money,before);assert(migrated.cust.tune.cool===2&&migrated.cust.tune.cams===1);assert.equal(a.pricePlan86('s15',migrated.cust.tune,migrated.cust.tune,migrated.save.parts).cost,0);assert(migrated.save.parts['engine86:rb26:turbo:3']);assert.equal(migrated.save.motors28.stock.f20c,1);
console.log('V85 migration: previous paid hardware kept across engine families, necessary supports granted for active car, money and swapped motor retained.');

const sc=a.compatiblePlan86('s2000',{eng:'stock',...a.stockEngine86()},{eng:'stock',...a.stockEngine86(),sc86:2},'sc86');
assert(sc.ok&&sc.next.turbo===0&&sc.next.ecu===3&&calc(a.CARS.s2000,sc.next).E.lag<.1);
const converted=a.compatiblePlan86('s2000',sc.next,{...sc.next,turbo:2},'turbo');assert(converted.ok&&converted.next.sc86===0);
assert(!a.compatiblePlan86('s15',s15,{...s15,sc86:1},'sc86').ok);
assert(a.partLabels86('rx7',{eng:'stock'},'turbo')[3]==='SINGLE BIG');
const save86=a.get().save;delete save86.ae86Motor86;delete save86.motors28.installed.ae86;a.migrateAE86Motor86();assert.equal(save86.motors28.installed.ae86,'a4ge');assert(save86.motors28.stock.a4ge16>=1);
console.log('16V AE86 factory and preserved legacy 20V swap, RX-7 single conversion and exclusive supercharger path verified');

// V185: actual engine output, individual engine budgets and no free power from support hardware.
const stage=(id,k,i)=>calc(a.CARS[id],a.stageSet86(id,{eng:k},i));
const prior={s15:238,supra:313,rx7:318,ae86:123,r34:391,sx180:217,s2000:231,chaser:281};
for(const [id,p] of Object.entries(prior))assert.equal(stage(id,'stock',0).hp,p);
assert.equal(stage('neo_blue','stock',0).hp,400);
assert.equal(stage('p930','stock',0).hp,610);
const jz=a.stageSet86('chaser',{eng:'stock'},5),max={...jz,cams:2,fuel:3};
assert(stage('chaser','stock',5).hp>=840&&stage('chaser','stock',5).hp<=870);
assert(calc(a.CARS.chaser,max).hp>=880&&calc(a.CARS.chaser,max).hp<=935);
assert(calc(a.CARS.chaser,{...max,fuel:0}).hp<600,'fuel caps big turbo');
assert(calc(a.CARS.chaser,{...max,int:0}).hp<700,'internals cap big turbo');
assert(calc(a.CARS.chaser,{...max,ic:0}).hp<600,'intercooler caps big turbo');
for(const [id,b] of Object.entries(a.CARS)){
 const t=a.stageSet86(id,{eng:'stock'},5),q=a.compatiblePlan86(id,t,{...t,cams:2,fuel:3,turbo:3},'turbo').next;
 const E=calc(b,q);console.log('full built',id,E.hp,'PS');
 assert(E.hp>=calc(b,t).hp&&Number.isFinite(E.E.Tboost));
}
assert.deepEqual(JSON.parse(JSON.stringify(a.CREW_POWER185)),{p930:610,rx7:500,supra:650,r34:650,neo_red:390,neo_blue:400});
assert(a.crewAccel185(650,1500,60,8)>a.crewAccel185(500,1500,60,8));
assert(a.crewAccel185(500,1500,75,8)<a.crewAccel185(500,1500,45,8));
assert(a.crewAccel185(400,1460,25,5.2,.72)<=5.2);
console.log('Power rating, bottlenecks, real-world crew profiles and power-dependent acceleration PASS');
a.setCar('chaser');a.setTune({...a.stockEngine86(),eng:'stock'});
function pull(t){a.setTune(t);const v=a.get().veh;v.reset(0,0,0);v.vz=100/3.6;v.rpm=4800;v.gear=3;let elapsed=0;
 for(;elapsed<12;elapsed+=1/240){v.step(1/240,{throttle:1,brake:0,hb:0,steer:0},{slopeF:0,slopeL:0});assert(Number.isFinite(v.speed));if(v.speed>160/3.6)break}
 return elapsed;
}
const oldPull=pull({...a.stockEngine86(),eng:'stock'}),newPull=pull(jz);
assert(newPull<oldPull*.85,[oldPull,newPull]);
console.log('Actual Chaser Vehicle acceleration 100–160 km/h',oldPull.toFixed(2),'→',newPull.toFixed(2),'seconds');
