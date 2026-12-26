/* Test actual prepared GLB shell and authored lamp assemblies, recesses and kit.
   CPU geometry is real. Native optional render uses simplified material lighting. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),MeshoptDecoder=require('../dist/vendor/meshopt_decoder.js'),{performance}=require('perf_hooks');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const scene=new THREE.Scene(),assets={},cust={body:'#dedede',carbon:false,wing:'stock',livery:'none',wide:false,lip:'race',skirts:'gt',diffu:'gt',sillW:50,sillDrop:30,archF:45,archR:55,archHeight:0,tune:{eng:'stock',turbo:0,ic:0,intake:0}},option={wheels:true,tex:'high',chaserClassic:false};
function canvas(w=640,h=308){const noop=()=>{},grad={addColorStop:noop};return {width:w,height:h,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx=vm.createContext({THREE,glowTex:()=>new THREE.Texture(),console,performance,scene,glbAssets:assets,glbFlips:{},opts:()=>option,cust,renderer:{capabilities:{getMaxAnisotropy:()=>8}},dynEnvRT:{texture:new THREE.Texture()},finalPass:{uniforms:{showroom:{value:0}}},C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas:canvas,document:{createElement:()=>canvas()},VK:{on:false},state:'race',veh:{vx:20,vz:3,speed:30,ayF:0,axF:0}});
ctx.porscheSource148=require('./porsche148-asset.cjs')(THREE);
const code=pure+chunk('function interp(tab,u)','function buildGlbKit(')+chunk('function glbTex(','function buildGlbInterior(')+chunk('function buildGlbInterior(','const TUNE=')+chunk('function buildGlbKit(','function ensureRest72(')+chunk('function ensureRest72(','// ---------- частицы ----------')+chunk('function tools27(','function view27(')+chunk('const ENG={','const REBUILD=')+chunk('function record37(','function mark40(')+chunk('const tmpV=new THREE.Vector3(),tmpD','function updateDebris(')+chunk('function mark40(','function quote37(')+`
 ({CARS,buildCar,applyCustom,initPorscheDamage149,savePorschePose149,restorePorschePose149,impactPorsche149,impactPorsche146,porscheCrack146,porscheGlass146,drawPorscheCluster146,makeGlbMesh,buildLamps19,pocket21,bumperAP23,valance20,trueno21,buildGlbKit,makeAutoPartMat,mountExhaust22,flameMaterial70,ensureRest72,damageState36,initAttach72,registerAttachment72,dentDelta72,makeDent72,bendAttachment72,impact36,animate36,clear36,flushAttach72,bodyMatrix72,eject40,repairCar,belongs72,restore37,buildGlbGlass,glass36,glassImpact93,glassState93,glassPoint93,windowLoops,glazing,glassV6,updateGlass93,glassCabin93,Vehicle,handleImpacts,resetTrafficDamage44,makeDent72,dentDelta72,stress36,record37,inner39,buildGlbInterior,followCabin101,cabinSkin101,detailing})`;
const instrument=code.replace(' ({CARS,buildCar',` const wrap115=(n,f)=>function(...args){const t=performance.now();try{return f(...args)}finally{console.log(n,Math.round(performance.now()-t),'ms')}};makeGlbMesh=wrap115('makeGlbMesh',makeGlbMesh);makeWheel=wrap115('makeWheel',makeWheel);buildGlbInterior=wrap115('buildGlbInterior',buildGlbInterior);bindCabinFurniture101=wrap115('bindCabinFurniture101',bindCabinFurniture101);cabinTrim101=wrap115('cabinTrim101',cabinTrim101);buildGlbKit=wrap115('buildGlbKit',buildGlbKit); ({CARS,buildCar`);const a=vm.runInContext(process.env.PROFILE115?instrument:code,ctx);

const def=a.CARS.p930;Object.assign(cust,{body:def.defColor,rim:'#c9bfb1',camF:.5,camR:.8,offF:0,offR:0,rimStyle:'star5',finish86:'factory',caliper86:'#d11111',spokes:5,stripeCol:'#ff2d95',kitCol:'body',lip:false,skirts:false,diffu:false,ride:0,neon:'off',porscheKit146:true,porscheWing146:true,porscheValance146:true});
ctx.veh=new a.Vehicle(def);ctx.selCar='p930';ctx.save={};ctx.displayQuote37=()=>{};ctx.damagePct=0;ctx.state='menu';
const c=a.buildCar(def,cust);ctx.car=c;scene.add(c.root);a.applyCustom(c,cust);a.restore37(c);c.root.updateMatrixWorld(true);
assert(c.porsche146.kit&&c.porsche146.tail&&c.porsche146.valance);assert(c.cabin114.eye.x>0);assert(c.porsche148);assert(c.porschePanes146.length>=4);assert(c.wheels.length===4);
for(const mesh of c.deform){assert(mesh.geometry.attributes.position.array.every(Number.isFinite));assert(mesh.geometry.attributes.color);assert(mesh.userData.orig)}

const V=THREE.Vector3;const hit=(c,p,d,e)=>a.impact36(c,new V(...p),new V(...d),e,0);
const snap=m=>m.geometry.attributes.position.array.slice(),different=(p,q,axis)=>p.some((x,i)=>(axis===undefined||i%3===axis)&&Math.abs(x-q[i])>.005);
const q=a.initPorscheDamage149(c),door=c.deform.find(m=>m.name==='930 door right'),shell=c.body,ds=snap(door),ss=snap(shell),bs=snap(c.bumperR);
assert(snap(c.bumperR).every((x,i)=>x===bs[i]));assert(door.parent===q.parts.doorR.node);
hit(c,[.84,.57,.02],[-1,0,0],32);assert(different(ds,snap(door),0));assert(different(ds,snap(door),1));assert(different(ds,snap(door),2));assert(different(ss,snap(shell)));assert(!q.parts.doorR.gone);
hit(c,[.84,.57,.02],[-1,0,0],32);hit(c,[.84,.57,.02],[-1,0,0],32);assert(q.parts.doorR.gone);assert(!door.visible);
hit(c,[-.25,.78,-2.05],[0,0,1],36);hit(c,[-.25,.78,-2.05],[0,0,1],36);assert(different(bs,snap(c.bumperR)));assert(q.parts.deck.stage>=2);assert(c.porscheEngine146.visible);assert(q.parts.wing.stage>=2);
const pp=q.parts.deck.node.position.clone(),qq=q.parts.deck.node.quaternion.clone();for(let i=0;i<120;i++)a.animate36(c,1/60,0);const final=q.parts.deck.node.quaternion.clone();for(let i=0;i<120;i++)a.animate36(c,1/60,0);assert(final.equals(q.parts.deck.node.quaternion),'garage hinge stable');
c.porscheEngineView146(false);assert(c.porscheEngine146.visible,'damaged open deck must not close during menu redraw');
a.repairCar(c);assert(snap(door).every((x,i)=>x===ds[i]));assert(snap(shell).every((x,i)=>x===ss[i]));assert(snap(c.bumperR).every((x,i)=>x===bs[i]));assert(door.visible&&c.bumperR.visible);assert(q.parts.deck.stage===0);assert(!c.porscheEngine146.visible);
c.replaying37=true;hit(c,[.18,.72,2.1],[0,0,-1],36);hit(c,[.18,.72,2.1],[0,0,-1],36);c.replaying37=false;assert(q.parts.bonnet.stage>=2);
ctx.save.damage37={p930:{hits:[],damage:0}};ctx.state='race';for(let i=0;i<240;i++)a.animate36(c,1/60,30);assert(q.parts.bonnet.gone);assert(ctx.save.damage37.p930.pose149.bonnet.stage===3);a.repairCar(c);assert(!q.parts.bonnet.gone);
ctx.state='menu';c.replaying37=true;a.restorePorschePose149(c,ctx.save.damage37.p930);c.replaying37=false;assert(q.parts.bonnet.gone);
a.repairCar(c);
console.log('P930 V149 actual source: three-axis local deformation, shell propagation, doors/bumper/deck/wing stages, exact repair, garage hinge stability, wind detachment + persistent pose PASS');
ctx.save.damage37={};ctx.state='menu';const points=[[[.79,.50,.1],[-1,0,0],18],[[-.25,.78,-2.05],[0,0,1],36],[[.02,.52,2.1],[0,0,-1],16]];
for(const [pt,dir,e] of points){hit(c,pt,dir,e);a.record37(c,new V(...pt),new V(...dir),e,0)}
const expected=snap(c.body),expectedDoor=snap(door),expectedPanes=c.porschePanes146.map(p=>p.hit.toArray());const log=JSON.parse(JSON.stringify(ctx.save.damage37.p930));a.repairCar(c);ctx.save.damage37.p930=log;a.restore37(c);
assert(snap(c.body).every((x,i)=>Math.abs(x-expected[i])<1e-6));assert(snap(door).every((x,i)=>Math.abs(x-expectedDoor[i])<1e-6));assert.deepStrictEqual(c.porschePanes146.map(p=>p.hit.toArray()),expectedPanes);
a.repairCar(c);console.log('P930 V149 saved impact-log replay reproduces shell, door and crack state exactly: PASS');
const fenders=c.deform.filter(m=>m.name.startsWith('930 detachable front fender '));assert.equal(fenders.length,2);
const source=ctx.porscheSource148.find(n=>n.name==='paint_shell__9').geometry;
const count=c.body.geometry.index.count+fenders.reduce((n,m)=>n+m.geometry.index.count,0);assert.equal(count,source.index.count,'no source triangles lost or duplicated');
for(const m of fenders){const mp=m.userData.normalMap149,ap=m.geometry.attributes;for(let i=0;i<mp.length;i++){assert.deepStrictEqual([ap.position.getX(i),ap.position.getY(i),ap.position.getZ(i)],[source.attributes.position.getX(mp[i]),source.attributes.position.getY(mp[i]),source.attributes.position.getZ(mp[i])]);assert.deepStrictEqual([ap.normal.getX(i),ap.normal.getY(i),ap.normal.getZ(i)],[source.attributes.normal.getX(mp[i]),source.attributes.normal.getY(mp[i]),source.attributes.normal.getZ(mp[i])])}}
const frontR=fenders.find(m=>m.name.endsWith('R')),frontL=fenders.find(m=>m.name.endsWith('L'));const good=snap(frontR);
const liners152=q.records.filter(r=>r.m.userData.archLiner152);assert(liners152.length===4,'separate inner arch liner all four wheels');
const linerR152=liners152.find(r=>r.m.userData.wheelhouseFront151&&r.m.userData.wheelhouseSide151>0),linerL152=liners152.find(r=>r.m.userData.wheelhouseFront151&&r.m.userData.wheelhouseSide151<0);
assert(linerR152.part===q.parts.fenderR&&linerL152.part===q.parts.fenderL);
assert(liners152.filter(r=>!r.m.userData.wheelhouseFront151).every(r=>!r.part),'rear welded liners remain structural');
const linerGood152=snap(linerR152.m);

ctx.save.damage37={};ctx.state='menu';for(let i=0;i<4;i++){const pt=new V(.82,.58,1.35),dir=new V(-1,0,0);a.impact36(c,pt,dir,36,0);a.record37(c,pt,dir,36,0)}
assert(q.parts.fenderR.gone&&!frontR.visible);assert(!q.parts.fenderL.gone&&frontL.visible);assert.equal(c.hit36.parts[2].stage,3);assert(q.parts.fenderR.node.children.some(n=>n.name==='930 right headlamp rim'&&!n.visible));assert(q.parts.fenderR.node.children.some(n=>n.name.includes('fender optics')&&!n.visible));
assert(linerR152.m.userData.gone&&!linerR152.m.visible&&linerL152.m.visible);assert(c.porscheWheelhouses151.every(m=>m.visible),'inner stamped walls remain attached after fender drop');
const flog=JSON.parse(JSON.stringify(ctx.save.damage37.p930));a.repairCar(c);assert(linerR152.m.visible&&snap(linerR152.m).every((x,i)=>x===linerGood152[i]));assert(frontR.visible&&snap(frontR).every((x,i)=>x===good[i]));ctx.save.damage37.p930=flog;a.restore37(c);assert(q.parts.fenderR.gone&&!frontR.visible&&!linerR152.m.visible);a.repairCar(c);assert(linerR152.m.visible);
console.log('P930 V149 fender triangle partition exactly covers original source, intact source positions/normals exact, right-only collision detaches ring and optical assembly, repair and replay PASS');
