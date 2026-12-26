const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
const code=s.slice(s.indexOf('let loading76Busy=false;'),s.indexOf('function mkSection('));
const order=[],el=new Map();
const $=id=>{if(!el.has(id))el.set(id,{style:{},textContent:'',classList:{hidden:true,add(k){if(k==='hidden')this.hidden=true},remove(k){if(k==='hidden')this.hidden=false}},setAttribute(k,v){this[k]=v}});return el.get(id)};
const context=vm.createContext({console,performance:{now:()=>400},setTimeout,clearTimeout,requestAnimationFrame:cb=>setImmediate(()=>{order.push('paint');cb(400)}),$,order});
const A=vm.runInContext(`
const TRACKS={touge:{name:'TOUGE'},wangan:{name:'HIGHWAY'},parking:{name:'PARKING'}};
const keys={a:true},document={body:{classList:{add(){},remove(){}}}};
const TOUCH=false,car={damage:0,root:{position:{}},inter:{},wheels:[],spots:[]},renderer={shadowMap:{}},scene={},camera={};
let state='menu',selTrack='wangan',track={},trafView=null,last=0,nextT=0,acc=4,needFresh=true,camInit=true,camMode=0,fleetTick68=7,damagePct=0;let sc_={},prog={},clipZones=[];
let resolveAsset;const composer={render(){order.push('render')}};const audio={init(){order.push('audio')}};
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
function stopShop27(){order.push('shop')}function revertPV(){}function leaveGarage(){order.push('leave')}
function resetCarToTrack(){order.push('reset')}function clearSkids(){}function setFront37(){}function setCabin(){}function applyOpts(){}function damageState36(){order.push('damage')}function initAttach72(){}
function updateStreetLights52(){}function updateCamera(){order.push('camera')}function updateLights(){}function showMsg(){order.push('go')}function toast(m){order.push('toast:'+m)}
function syncUI(){order.push('sync')}function saveSave(){order.push('save')}function buildTrack(id){order.push('build:'+id);track={};trafView=null}
function openMenu(){state='menu'}
`+code+`
({startRace,selectTrack76,beginLoading76,endLoading76,setBuilt(id){builtTrack80=id},setPending(){trafView={ready:false,readyPromise:new Promise(r=>resolveAsset=r),warm68(){order.push('warm')},update(){order.push('update')}}},resolve:v=>resolveAsset(v),get:()=>({state,loading76Busy,last,acc,nextT,selTrack,needFresh}),menu(){state='menu'}})`,context);
(async()=>{
 A.setBuilt('wangan');A.setPending();const race=A.startRace(true);assert(!$('loadTrack76').classList.hidden&&$('loadTrack76')['aria-busy']==='true');const duplicate=A.startRace(true);await duplicate;
 for(let j=0;j<12;j++)await new Promise(r=>setImmediate(r));
 assert(order.includes('paint')&&!order.includes('leave'),'paint and asset wait precede expensive work');
 A.resolve(true);await race;
 const st=A.get();assert.equal(st.state,'race');assert(!st.loading76Busy&&$('loadTrack76').classList.hidden);assert(st.last===400&&st.acc===0&&st.nextT===400);
 assert(order.indexOf('paint')<order.indexOf('leave')&&order.indexOf('damage')<order.indexOf('warm')&&order.indexOf('warm')<order.indexOf('render')&&order.indexOf('render')<order.indexOf('go'));
 assert(order.filter(x=>x==='leave').length===1);
 A.menu();order.length=0;A.selectTrack76('parking');A.selectTrack76('wangan');A.selectTrack76('touge');
 assert($('loadTrack76').classList.hidden&&!A.get().loading76Busy&&A.get().selTrack==='touge'&&A.get().needFresh);
 assert(!order.some(x=>x.startsWith('build:')||x==='paint'),'map taps are UI only');
 const newRace=A.startRace(false);assert(!$('loadTrack76').classList.hidden);await newRace;
 assert(order.indexOf('paint')<order.indexOf('build:touge')&&order.indexOf('build:touge')<order.indexOf('reset')&&A.get().state==='race');
 assert(!order.includes('build:parking')&&!order.includes('build:wangan'),'only final selection is built');
 A.menu();A.setPending();const fail=A.startRace(false);for(let j=0;j<12;j++)await new Promise(r=>setImmediate(r));A.resolve(false);await fail;
 assert(A.get().state==='menu'&&!A.get().loading76Busy&&$('loadTrack76').classList.hidden&&order.some(x=>x.startsWith('toast:')));
 assert(s.includes('if(loading76Busy){last=now;return}')&&s.includes('will-change:transform')&&s.includes('await yieldInstall76()'));
 console.log('V76 first paint, asynchronous assets, duplicate start prevention, phase ordering, first frame, failure recovery and start-clock reset passed.');
})().catch(err=>{console.error(err);process.exit(1)});
