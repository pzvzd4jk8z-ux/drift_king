const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8');
const parts=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const THREE=require(root+'/vendor/three.min.js');global.THREE=THREE;global.self=global;global.Image=class {set src(v){this.height=1;setImmediate(()=>this.onload?.())}};global.createImageBitmap=async blob=>require('@napi-rs/canvas').loadImage(Buffer.from(await blob.arrayBuffer()));require(root+'/vendor/GLTFLoader.js');
const MeshoptDecoder=require(root+'/vendor/meshopt_decoder.js');
const order=[],els=new Map();const $=id=>{if(!els.has(id))els.set(id,{style:{},textContent:'',classList:{hidden:true,add(k){if(k==='hidden')this.hidden=true},remove(k){if(k==='hidden')this.hidden=false}},setAttribute(k,v){this[k]=v},remove(){order.push('remove:'+id)}});return els.get(id)};
const context=vm.createContext({THREE,MeshoptDecoder,Image:class {decode(){return Promise.resolve()}},console,AbortController,Uint8Array,Float32Array,DataView,TextDecoder,Map,Promise,setTimeout,clearTimeout,performance:{now:()=>performance.now()},requestAnimationFrame:cb=>setImmediate(()=>{order.push('paint');cb(performance.now())}),$:id=>$ (id),fetch:async(url)=>{order.push('fetch:'+url);const b=fs.readFileSync(path.join(root,url));return{ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}},order});
const glb=parts('const GLB_MODELS=','function glbTex(');
const code=parts('let loading76Busy=false;','function mkSection(');
const boot=parts('async function bootCore(){','async function boot(){');
const select=parts('function selectCar(id,keep,deferReplay115=false){','function cycleCar(');
const A=vm.runInContext(`
const TRACKS={touge:{name:'TOUGE'},wangan:{name:'HIGHWAY'},parking:{name:'PARKING'}};
const keys={a:true},document={body:{classList:{add(){},remove(){}}},querySelector:()=>null};
const TOUCH=false,car={damage:0,root:{position:{}},inter:{},wheels:[],spots:[]},renderer={shadowMap:{}},scene={},camera={};
let veh=null;const CARS={s15:{id:'s15',L:4.4,defColor:'#fff'}};class Vehicle{constructor(def){this.base=def;this.speed=0}}
const cust={},shop27={},gcam={};function selectBuild86(){}function bind28(){}function drop27(){}function garageExterior(){}function applyGrip(){}
let state='menu',selCar='s15',selTrack='wangan',track={},trafView=null,last=0,nextT=0,acc=4,needFresh=true,camInit=true,camMode=0,fleetTick68=7,damagePct=0;let sc_={},prog={},clipZones=[];
const glbAssets={};let pendingGlb=false;
const composer={render(){order.push('render')}};const audio={init(){order.push('audio')}};
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
function glassTexture93(){order.push('glassTexture93');assertGlass93()}function glassFacetTexture96(){order.push('glassFacetTexture96')}function assertGlass93(){}function loadSave(){order.push('saveLoad')}function devMode(){}function initMenu(){}function bindTouch(){}function bindGarage(){}function buildGarage(){order.push('buildGarage')}function rebuildCar(){assertModels();if(!veh||veh.base!==CARS[selCar])throw Error('Missing matching physics vehicle before damage replay');order.push('selectCar')}
function assertModels(){if(!glbAssets[selCar])throw Error('selected model not loaded')}async function restore37Async115(){order.push('restore57')}
function stopShop27(){order.push('shop')}function revertPV(){}function leaveGarage(){order.push('leave')}
function resetCarToTrack(){order.push('reset')}function clearSkids(){}function setFront37(){}function setCabin(){}function applyOpts(){}function damageState36(){order.push('damage')}function initAttach72(){}
function updateStreetLights52(){}function updateCamera(){order.push('camera')}function updateLights(){}function showMsg(){order.push('go')}function toast(m){order.push('toast:'+m)}
function syncUI(){}function buildTrack(id){order.push('build:'+id);track={};trafView=null}
function openMenu(){state='menu';order.push('openMenu')}function saveSave(){order.push('save')}function garageUpdate(){order.push('garageUpdate')}function enterGarage(){order.push('enterGarage')}function frame(){}
`+glb+code+select+boot+`
({bootCore,startRace,returnGarage77,preloadOtherModels115,get:()=>({state,loading76Busy,last,acc,nextT,selTrack,needFresh,assets:Object.keys(glbAssets),glbAssets}),race(){state='race'}})`,context);
(async()=>{
 assert(await A.bootCore());const result=A.get();
 assert.equal(result.assets.length,1);assert(result.assets.includes('s15'));for(const id of result.assets){const a=result.glbAssets[id];assert(a.pos.length>1000&&a.nor.length===a.pos.length&&a.map.image.width>0&&a.map.image.height>0)}
 assert(order.filter(x=>x.startsWith('fetch:')).length>=1);assert(order.includes('glassTexture93'));assert(order.includes('glassFacetTexture96'));assert(fs.statSync(root+'/realism95/glass-fracture.png').size>10000);assert(fs.statSync(root+'/realism96/glass-facets.png').size>10000);
 assert(order.indexOf('paint')<order.indexOf('fetch:models/s15.glb'));
 assert(order.indexOf('buildGarage')>order.indexOf('fetch:models/s15.glb'));assert(order.indexOf('restore57')<order.indexOf('render'));
 assert(!order.some(x=>x.startsWith('build:')||x==='reset'),'V85 initial garage must not build or spawn race scene');
 assert(order.indexOf('selectCar')<order.indexOf('render')&&order.indexOf('render')<order.indexOf('remove:loading'));
 assert(!$('loadTrack76')['aria-busy']||$('loadTrack76')['aria-busy']==='false');
 order.length=0;A.race();const leaving=A.returnGarage77();await A.returnGarage77();assert.equal($('loadTrack76')['data-location'],'garage');await leaving;
 assert.equal(A.get().state,'menu');assert(order.indexOf('paint')<order.indexOf('save')&&order.indexOf('save')<order.indexOf('openMenu')&&order.indexOf('openMenu')<order.indexOf('garageUpdate')&&order.indexOf('garageUpdate')<order.indexOf('render'));assert.equal(order.filter(x=>x==='openMenu').length,1);assert.equal(A.get().acc,0);
 for(const map of ['garage','wangan','parking','touge','arena']){assert(fs.statSync(root+'/loading77/'+map+'.webp').size>10000);assert(s.includes('loading77/'+map+'.webp'))}
 assert(s.includes("tap('tMenu',returnGarage77)")&&s.includes('aria-label="Выход в гараж"')&&s.includes('id="loadTrack76" data-location="garage"'));
 await A.preloadOtherModels115();for(let i=0;i<100&&A.get().assets.length<8;i++)await new Promise(r=>setTimeout(r,100));assert.equal(A.get().assets.length,8);for(const asset of Object.values(A.get().glbAssets))assert(asset.map.image.width>0);console.log('Selected GLB first garage frame, deferred background load, return and images passed.');
})().catch(err=>{console.error(err);process.exit(1)});
