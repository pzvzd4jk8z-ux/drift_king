/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
const realCanvas151=process.env.REALCANVAS151?require('@napi-rs/canvas'):null;
function canvas(w=640,h=308){if(realCanvas151)return realCanvas151.createCanvas(w,h);const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,glowTex:()=>new THREE.Texture(),console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
ctx.porscheSource148=require('./porsche148-asset.cjs')(THREE,process.env.OUT);
const code=pure+chunk('function interp(tab,u)','function buildGlbKit(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','function ensureRest72(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+chunk('function repairSeparate107(','function doReset(){')+`
 ({CARS,buildCar,applyCustom,repairSeparate107,porscheMechanicalSnapshot149,restorePorscheMechanicalSnapshot149,syncPorscheMechanical149,tickOil149,saveOil149,initPorscheDamage149,savePorschePose149,restorePorschePose149,impactPorsche149,impactPorsche146,porscheCrack146,porscheGlass146,drawPorscheCluster146,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
const instrument=code.replace(' ({CARS,buildCar',` const wrap115=(n,f)=>function(...args){const t=performance.now();try{return f(...args)}finally{console.log(n,Math.round(performance.now()-t),'ms')}};makeGlbMesh=wrap115('makeGlbMesh',makeGlbMesh);makeWheel=wrap115('makeWheel',makeWheel);buildGlbInterior=wrap115('buildGlbInterior',buildGlbInterior);bindCabinFurniture101=wrap115('bindCabinFurniture101',bindCabinFurniture101);cabinTrim101=wrap115('cabinTrim101',cabinTrim101);buildGlbKit=wrap115('buildGlbKit',buildGlbKit); ({CARS,buildCar`);const a=vm.runInContext(process.env.PROFILE115?instrument:code,ctx);

const def=a.CARS.p930;Object.assign(cust,{body:def.defColor,rim:'#c9bfb1',camF:.5,camR:.8,offF:0,offR:0,rimStyle:'star5',finish86:'factory',caliper86:'#d11111',spokes:5,stripeCol:'#ff2d95',kitCol:'body',lip:false,skirts:false,diffu:false,ride:0,neon:'off',porscheKit146:true,porscheWing146:true,porscheValance146:true});
ctx.veh=new a.Vehicle(def);ctx.selCar='p930';ctx.save={};ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';
const c=a.buildCar(def,cust);ctx.car=c;scene.add(c.root);a.applyCustom(c,cust);a.restore37(c);c.root.updateMatrixWorld(true);
const T=THREE,D0=c.def,R=D0.R,hw0=D0.tw/2;
const liners=c.porscheArchLiners152;assert.equal(liners.length,4);
const pointRay=new T.Raycaster(),o=new T.Vector3(),v=new T.Vector3(),m1=new T.Matrix4(),m2=new T.Matrix4(),m3=new T.Matrix4(),q=new T.Matrix4(),e=new T.Euler();
let all=0,bad=0,peak=Infinity,roofChecks=0,roofFail=0,outerChecks=0,outerFail=0;
const shell=ctx.porscheSource148.filter(o=>/^paint_/.test(o.name)),roof=new T.Vector3(0,-1,0),sideRay=new T.Vector3();
for(const liner of [...liners,...c.porscheWheelhouses151]){
 const f=liner.userData.wheelhouseFront151,s=liner.userData.wheelhouseSide151,w=f?D0.wf/2:D0.wr/2,z=f?D0.a:D0.a-D0.wb;
 const p=liner.geometry.attributes.position,ix=liner.geometry.index.array,points=[];
 liner.geometry.computeBoundingBox();const b=liner.geometry.boundingBox;assert(b.min.y>=.178&&b.max.y<.85);assert(Math.max(Math.abs(b.min.x),Math.abs(b.max.x))<.879);
 for(let i=0;i<p.count;i++)points.push([p.getX(i),p.getY(i),p.getZ(i)]);
 for(let i=0;i<ix.length;i+=3){const a=ix[i],b=ix[i+1],d=ix[i+2];points.push([(p.getX(a)+p.getX(b)+p.getX(d))/3,(p.getY(a)+p.getY(b)+p.getY(d))/3,(p.getZ(a)+p.getZ(b)+p.getZ(d))/3]);}
 let count=0,coll=0,min=Infinity,worst=null;
 // Real stock wheel position, camber .5/0.8°, steering ±.85,
 // suspension heave ±.025m and typical lean/pitch ±.025/.018 rad.
 // The source outer steel arch itself clips tyres at extreme show-car drop
 // and full offset; the V151 deep steel backing independently passes that
 // entire range. Here the new rolled liner must clear normal running poses.
 for(const delta of f?[-.85,-.65,-.4,0,.4,.65,.85]:[0])for(const camber of [0,(f?.5:.8)*Math.PI/180])for(const sag of [-.025,0,.025])for(const pitch of [-.018,0,.018])for(const roll of [-.025,0,.025]){
  m1.makeRotationFromEuler(e.set(pitch,0,roll));m1.setPosition(0,0,0);
  m2.makeRotationY(delta);m2.setPosition(s*hw0,R+sag,z);
  m3.makeRotationZ(s*camber);q.multiplyMatrices(m2,m3).invert().multiply(m1);
  for(const a of points){v.set(...a).applyMatrix4(q);const ax=Math.abs(v.x),rr=Math.hypot(v.y,v.z),t=ax/w;
   const rad=t<=.4?R:t<=.8?R-.008*(t-.4)/.4:R-.008-.027*(t-.8)/.2;
   const d=Math.max(ax-w,rr-rad);if(d<min){min=d;worst={a,d,delta,camber,sag,pitch,roll,local:v.toArray()}}
   if(d<-.001)coll++;count++;
  }
 }
 console.log(liner.name,'samples',count,'bad',coll,'min',min,worst);
 peak=Math.min(peak,min);all+=count;bad+=coll;
 for(let i=0;i<p.count;i+=3){if(p.getY(i)<.52)continue;pointRay.set(o.set(p.getX(i),1.6,p.getZ(i)),roof);const h=pointRay.intersectObjects(shell,false)[0];if(h){roofChecks++;if(p.getY(i)>h.point.y+.005){roofFail++;console.log('roofFail',liner.name,p.getX(i),p.getY(i),p.getZ(i),'paint',h.point.y,h.object.name)}}
  sideRay.set(-s,0,0);pointRay.set(o.set(s*1.6,p.getY(i),p.getZ(i)),sideRay);const h2=pointRay.intersectObjects(shell,false)[0];if(h2&&s*h2.point.x>.60){outerChecks++;if(s*p.getX(i)>s*h2.point.x+.005)outerFail++}
 }
}
console.log({all,bad,peak,roofChecks,roofFail,outerChecks,outerFail});
assert.equal(bad,0);assert(peak>0);assert.equal(roofFail,0);assert.equal(outerFail,0);
// Every ray aims from just outside the intact painted wheel-opening seam
// toward the actual cabin occupied volume, not simply straight inward.
const sight=new T.Raycaster(),gap=new T.Vector3(),target=new T.Vector3(),origin=new T.Vector3(),dr=new T.Vector3();
const painted=c.deform.filter(m=>m.isMesh),tires=c.wheels.map(w=>w.tire113);
c.root.updateMatrixWorld(true);
const baseline=[...painted,...tires,...c.porscheWheelhouses151];
let leaks0=0,leaks1=0,rays=0,blockedByLiner=0,examples=[];
for(const liner of liners){
 const f=liner.userData.wheelhouseFront151,s=liner.userData.wheelhouseSide151,zc=f?D0.a:D0.a-D0.wb;
 const p=liner.geometry.attributes.position;
 // Use exact measured outer rim points (last column on every arch strip).
 for(let i=2;i<47;i+=2){
  const k=i*11+10,ex=p.getX(k),ey=p.getY(k),ez=p.getZ(k),rad=Math.hypot(ey-R,ez-zc);
  for(const inset of [.008,.025,.048])for(const yy of [.60,.83,1.03])for(const zz of f?[.10,.65]:[-.60,.05]){
   const rr=rad-inset;gap.set(ex+.003*s,R+(ey-R)*rr/rad,zc+(ez-zc)*rr/rad);
   target.set(s*.20,yy,zz);dr.copy(target).sub(gap).normalize();if(Math.abs(dr.x)<.22)continue;
   origin.copy(gap).addScaledVector(dr,-.85);sight.set(origin,dr);sight.far=origin.distanceTo(target)-.008;
   const h=sight.intersectObjects(baseline,false);if(h.length===0)leaks0++;
   const n=sight.intersectObjects(liners,false);if(n.length>0&&(!h.length||n[0].distance<h[0].distance))blockedByLiner++;
   if(!h.length&&!n.length){leaks1++;if(examples.length<8)examples.push({f,s,gap:gap.toArray(),target:target.toArray()})}
   rays++;
  }
 }
}
console.log('Oblique wheel-gap sightlines', {rays,leaks0,leaks1,blockedByLiner,examples});
assert(blockedByLiner>0);assert.equal(leaks1,0,'intact new liner must block every sampled aperture-to-cabin ray');

