const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),THREE=require('../dist/vendor/three.min.js');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const pure=chunk('/*PURE-START*/','/*PURE-END*/'),defs=chunk("let state='menu',veh=null,car=null,cust=",'let selCar='),eng=chunk('const ENG={','const REBUILD='),chassis=chunk('const TUNE=','// ---------- тюнинг двигателя'),grip=chunk('function applyGrip(){','function groundUpdate(){');
const persistence=chunk("const SAVE_KEY='driftking_chaser_preview_v1';",'const QSs=');
const tutorial=chunk('function tutorialShouldOffer143(','function tutorialOffer143(')+chunk('const tutorialSteps143=','function tutorialCoach143(')+chunk('function tutorialBounds143(','function buildTraining143(');
const code=pure+defs+chassis+eng+grip+persistence+tutorial+`
let selCar='s15',selTrack='tutorial',tutorialOwner143='local',tutorial143={};
const env={slopeF:0,slopeL:0,loose42:[0,0,0,0],soil42:0};
let save={money:0,cars:{s15:1},parts:{},motors28:{stock:{},installed:{}}};
let PV=null;
cust.tune={...cust.tune,tires:4,diff:2,angle:1,gear:0,ecu:1,intake:1,exh:1};veh=new Vehicle(CARS.s15);applyGrip();
const track=new Track(TRACKS.tutorial),q0=track.query.bind(track);track.query=(x,z,hint,out)=>{const q=q0(x,z,hint,out),b=tutorialBounds143(x,z);q.hw=60;q.lat=60+b.pen;q.lx=b.nx;q.lz=b.nz;q.tx=-b.nz;q.tz=b.nx;q.cx=x-q.lat*b.nx;q.cz=z-q.lat*b.nz;q.y=0;return q};
const sc_={total:0,chain:0,ang:0,idle:0,driftT:0,wall:0},prog={t:0};
let cHint=-1,cq={},clipZones=[];
function addScore(v){sc_.total+=v}
`+chunk('function updateScoring(dt){','// ---------- эффекты и повреждения')+`
({migrateLocal143,tutorialShouldOffer143,tutorialMark143,tutorialAdvance143,tutorialBounds143,track,TRACKS,Vehicle,CARS,get:()=>({veh,cust,save,score:sc_}),step(inp){for(let i=0;i<4;i++){veh.step(1/240,inp,env);veh.collide(track,1/240)}updateScoring(1/60)},reset(){veh.reset(0,-25,0)},migrateBuild(old){save=old;cust={...DEFAULT_CUST86,...old.cust,tune:{...DEFAULT_CUST86.tune,...old.cust.tune}};selCar=old.car;init28();migrateAE86Motor86();initTuning86();return {save,cust}}})
`;
const a=vm.runInNewContext(code,{THREE,console,toast:()=>{},fmtY:String,syncUI:()=>{},saveSave:()=>{},updateInfo:()=>{},view27:()=>{},drop27:()=>{},showMsg:()=>{}});
assert(!Object.keys(a.TRACKS).includes('tutorial'),'practice must not appear in map selection');
function storage(initial){const m=new Map(Object.entries(initial));return{getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),m}}
const legacy={money:43210,ts:123456,car:'s15',track:'arena',cars:{s15:1,ae86:1},parts:{'ecu:3':1,'turbo:3':1,'int:2':1,'eng:jz2':1,'wing:gt':1,'tires:2':1},cust:{body:'#ae1234',wing:'gt',tune:{eng:'jz2',ecu:3,intake:2,exh:3,turbo:3,ic:2,fuel:2,int:2,tires:2,diff:2,weight:1,gear:1,angle:2}}};
let st=storage({driftking_save_v1:JSON.stringify(legacy)});assert(a.migrateLocal143(st));assert.equal(st.getItem('driftking_chaser_preview_v1'),JSON.stringify(legacy));assert(!a.migrateLocal143(st));
st=storage({driftking_save_v1:JSON.stringify(legacy),driftking_chaser_preview_v1:JSON.stringify({...legacy,money:999})});assert(!a.migrateLocal143(st));assert.equal(JSON.parse(st.getItem('driftking_chaser_preview_v1')).money,999);
st=storage({driftking_save_v1:'broken',driftking_chaser_preview_v1:'broken'});assert(!a.migrateLocal143(st));
let profile={};assert(a.tutorialShouldOffer143(profile,false,'1'));a.tutorialMark143(profile,'skipped',false,'1');assert(!a.tutorialShouldOffer143(profile,false,'1'));assert(a.tutorialShouldOffer143(profile,true,'1'));assert(a.tutorialShouldOffer143(profile,false,'2'));a.tutorialMark143(profile,'done',true,'1');assert.equal(profile.tutorial143,'skipped');a.tutorialMark143(profile,'done',false,'2');assert(!a.tutorialShouldOffer143(profile,false,'2'));
const t=a.track;
for(let x=-52;x<=52;x+=4)for(let z=-38;z<=38;z+=4){const v=new a.Vehicle(a.CARS.s15);v.reset(x,z,.8);v.collide(t,1/240);assert.equal(v.events.length,0,'phantom collision');}
for(const [x,z,h] of [[55,0,Math.PI/2],[-55,0,-Math.PI/2],[0,41,0],[0,-41,Math.PI]]){const v=new a.Vehicle(a.CARS.s15);v.reset(x,z,h);v.vx=Math.sin(h)*13;v.vz=Math.cos(h)*13;v.collide(t,1/240);assert(v.events.length,'physical boundary missing');}
const lesson={step:0,age:0,left:0,right:0,hand:false,slid:false,braked:false,earned:false,scoreBase:0};a.reset();
const v=a.get().veh,score=a.get().score;
function drive(t,controls,stop){const p={throttle:0,brake:0,steer:0,hb:0,...controls};for(let i=0;i<Math.round(t*60);i++){a.step(p);a.tutorialAdvance143(lesson,v,p,1/60,score);if(stop&&stop())break}}
drive(8,{throttle:1},()=>lesson.step>=1);assert.equal(lesson.step,1);drive(7,{brake:1},()=>lesson.step>=2);assert.equal(lesson.step,2);
drive(2,{throttle:1,steer:-1},()=>lesson.left>.17);drive(2,{throttle:1,steer:1},()=>lesson.step>=3);assert.equal(lesson.step,3);
a.reset();drive(7,{throttle:1},()=>v.speed*3.6>=44);drive(.25,{throttle:1,steer:1});drive(.55,{throttle:.65,steer:1,hb:1},()=>lesson.slid);drive(.5,{throttle:.8,steer:-1},()=>lesson.step>=4);
console.log('lesson state after turn and handbrake',lesson,'speed',v.speed*3.6,'angle',score.ang,'chain',score.chain);
assert.equal(lesson.step,4,'actual handbrake maneuver must start a slide');
for(let tries=0;tries<4&&lesson.step<5;tries++){
 drive(1,{throttle:.6,steer:-1});drive(3,{brake:.6});
 if(lesson.step<5){a.reset();drive(6,{throttle:1},()=>v.speed*3.6>=46);drive(.25,{throttle:1,steer:1});drive(.4,{steer:1,hb:1,throttle:.7});drive(.7,{steer:-1,throttle:1});drive(3,{brake:1});}
}
console.log('lesson result',lesson,score);assert.equal(lesson.step,5,'physical drift award should finish lesson');
const migrated=a.migrateBuild(JSON.parse(JSON.stringify(legacy)));
assert.equal(migrated.save.money,legacy.money);assert.equal(migrated.cust.body,legacy.cust.body);assert.equal(migrated.cust.wing,'gt');assert.equal(migrated.cust.tune.eng,'jz2');assert.equal(migrated.cust.tune.turbo,3);assert.equal(migrated.cust.tune.cool,2);assert(migrated.save.parts['engine86:jz2:cool:2']);assert(migrated.save.parts['wing:gt']);assert(migrated.save.cars.ae86);
assert(s.includes('if(wiping||tutorial143)return;')&&s.includes('if(veh.events.length&&!tutorial143)handleImpacts')&&s.includes("if(!consentOK())showConsent(tutorialOffer143);else tutorialOffer143()"));
console.log('V143: legacy local migration, per player onboarding, test override, actual physical boundaries, five driving exercises and old paid tuning PASS');
// Exercise the real session entry/exit functions in an isolated runtime with a
// saved, damaged, tuned vehicle and a disposable loaner. Rendering is mocked.
const life=vm.runInNewContext(chunk('function tutorialShouldOffer143(','function tutorialOffer143(')+chunk('async function beginTutorial143()','function afterBoot(){')+`
let tutorial143=null,tutorialTest143=false,tutorialOwner143='local',state='menu',loading76Busy=false;
let selCar='chaser',selTrack='arena',needFresh=true,damagePct=87,builtTrack80='arena';
let save={money:4581,cars:{s15:1,chaser:1},parts:{'wing:gt':1},opts:{sound:false},damage37:{chaser:{damage:87}},cust:{body:'#123456'}};
const originalSave=save;
let cust={body:'#123456'},car={root:{id:'original'},debris:[{mesh:{id:'original-debris'}}]},veh={id:'original-physics'};
const originalCar=car,originalCust=cust,originalVeh=veh;
let track={def:{id:'arena'}},trackGroup={},clipZones=[],gateMeshes=[],destroyed=0,saved=0,localRaw='';
const SAVE_KEY='save',localStorage={setItem(k,v){localRaw=v}},vkQueue=()=>{};
const scene={add(){},remove(){}},CARS={s15:{defColor:'#ffffff'}},DEFAULT_CUST86={tune:{}};
class Vehicle{constructor(){this.id='loaner'}}
const buildCar=()=>({root:{id:'loaner'},debris:[]}),applyCustom=()=>{},applyGrip=()=>{},revertPV=()=>{},stopShop27=()=>{},saveSave=()=>{saved++},disposeCar=()=>{destroyed++},disposeTree=()=>{},clearSkids=()=>{},resetSmoke31=()=>{};
const elem={hidden:false,classList:{add(){},remove(){}}},$=()=>elem,document={body:{classList:{add(){},remove(){}}},querySelectorAll:()=>[]};
const startRace=async()=>{state='race';track={def:{id:'tutorial'}};trackGroup={};return true};
const tutorialSteps143=Array(5).fill(null),tutorialCoach143=()=>{},openMenu=()=>{state='menu'},returnGarage77=async()=>{state='menu';saveSave()},toast=()=>{},tutorialOffer143=()=>{};
({start:beginTutorial143,finish:finishTutorial143,complete(){tutorial143.step=5;persistTutorialOutcome143(tutorial143,'done')},force(v){tutorialTest143=v},get:()=>({save,cust,car,veh,selCar,selTrack,track,damagePct,destroyed,saved,localRaw,same:save===originalSave&&car===originalCar&&cust===originalCust&&veh===originalVeh})})
`,{console});
(async()=>{
 const saved=JSON.stringify(life.get().save);await life.start();assert.equal(life.get().selCar,'s15');assert.equal(life.get().save.money,0);life.get().save.money=999999;life.get().save.damage37={};life.complete();assert.equal(JSON.parse(life.get().localRaw).money,4581);assert.equal(JSON.parse(life.get().localRaw).tutorial143,'done');await life.finish('skipped');const r=life.get();assert(r.same&&r.track===null);assert.equal(r.damagePct,87);assert.equal(r.save.money,4581);assert.equal(r.save.damage37.chaser.damage,87);assert.equal(r.selTrack,'arena');assert.equal(r.save.tutorial143,'done');assert.equal(r.destroyed,1);
 life.force(true);await life.start();await life.finish('skipped');assert.equal(life.get().save.tutorial143,'done');assert(life.get().same);
 console.log('actual tutorial entry, completion before exit, temporary vehicle teardown and original progress restoration PASS');
})().catch(e=>{console.error(e);process.exit(1)});
