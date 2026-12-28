/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
const code=pure+chunk('const AUTO_GLSL_COMMON=','function buildCar(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbKit(','// «Наклейки»')+chunk('const LIVERY86=','function rebuildOverlay(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,archImpact38})`;
vm.runInContext(fs.readFileSync(root+'/panels179.js','utf8'),ctx);const a=vm.runInContext(code,ctx);
for(const id of ['rx7','supra','s2000','chaser']){
 const body=new THREE.MeshPhysicalMaterial({map:new THREE.Texture(),envMapIntensity:1.46});
 body.userData={uBodyCol:{value:new THREE.Color('red')},uFinish86:{value:0},uCustOn:{value:0}};
 const c={def:a.CARS[id],glbMesh:{material:body}},parent=new THREE.Group();
 ctx.bodyPanels179(c,new THREE.BoxGeometry(),parent,false,a.makeAutoPartMat);
 const sh={...THREE.ShaderLib.physical,uniforms:{}};
 c.paint179.onBeforeCompile(sh);
 for(const key of ['uBodyCol','uFinish86','uCustOn'])assert.strictEqual(sh.uniforms[key],body.userData[key]);
 for(const token of ['if(uCustOn<0.5)','mix(.215,.272','pM=.50','clamp(pM,0.12','dkShowroom'])assert(sh.fragmentShader.includes(token),token);
 assert.equal(c.paint179.envMapIntensity,body.envMapIntensity);
 for(const o of parent.children)if(o.material===c.paint179){
  const uv=o.geometry.attributes.uv;assert(uv.count===o.geometry.attributes.position.count);
  assert(Math.abs(uv.getX(0)-c.def.kitUV[0])<1e-6);
  assert(uv.array.every(Number.isFinite));
 }
 console.log(id,'shared colour, finish, stock UV and clear coat OK')
}
