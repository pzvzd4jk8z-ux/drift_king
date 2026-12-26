const fs=require('fs'),vm=require('vm'),T=require('../dist/vendor/three.min.js'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8'),chunk=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)+a.length));
const noop=()=>{},canvas=()=>({width:768,height:256,getContext:()=>new Proxy({measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})});
const C=h=>new T.Color(h).convertSRGBToLinear(),D={id:'p930',L:4.29,W:1.775,wb:2.272,a:1.35,R:.315,tw:1.39,wf:.225,wr:.285,defColor:'#671e34'};
const ctx=vm.createContext({THREE:T,C,HDR:(x,k)=>C(x).multiplyScalar(k),document:{createElement:canvas},dynEnvRT:{texture:new T.Texture()},finalPass:{uniforms:{showroom:{value:0}}},console,TAU:Math.PI*2});
const lib=chunk('function makeWheel(','// ---------- салон (вид от первого лица) ----------')+chunk('function tools27(','function view27(')+fs.readFileSync('tools/porsche146-module.js','utf8')+';({porscheVisual146,makeWheel})';
const {porscheVisual146,makeWheel}=vm.runInContext(lib,ctx);
const {porscheUpgrade148}=vm.runInContext(fs.readFileSync('tools/porsche148-upgrade.js','utf8')+';({porscheUpgrade148})',ctx);
const {porscheMechanical149,syncPorscheMechanical149,damagePorscheMechanical149,resetPorscheMechanical149}=vm.runInContext(fs.readFileSync('tools/porsche149-mechanical.js','utf8')+';({porscheMechanical149,syncPorscheMechanical149,damagePorscheMechanical149,resetPorscheMechanical149})',ctx);
ctx.clamp=(x,l,h)=>Math.max(l,Math.min(x,h));ctx.sstep=(a,b,x)=>{const t=ctx.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};const asset=require('./porsche148-asset.cjs')(T,process.env.OUT);
function create(kit,tail,valance){
 const root=new T.Group(),bodyG=new T.Group(),inter=new T.Group(),det=new T.Group();root.add(bodyG);bodyG.add(inter,det);
 const d={...D},cust={body:d.defColor,rim:'#18191b',rimStyle:'star5',porscheKit146:kit,porscheWing146:tail,porscheValance146:valance};
 const mat=new T.MeshPhysicalMaterial({color:C(d.defColor),roughness:.24,metalness:.45,side:T.DoubleSide}),car={def:d,root,bodyG,inter,lights:[],deform:[],partMat:mat,spots:[{position:new T.Vector3()},{position:new T.Vector3()}],wheels:[],flames:[]};
 for(const k of ['body','cabin','bumperF','bumperR']){const o=new T.Group();bodyG.add(o);car[k]=o}
 const mkMesh=(g,kind,pos)=>{const m=new T.Mesh(g,mat);m.userData.kind=kind;m.userData.orig=g.attributes.position.array.slice();m.userData.dmg=new Float32Array(g.attributes.position.count);m.castShadow=true;bodyG.add(m);car.deform.push(m);return m};
 porscheVisual146(car,d,cust,det,mkMesh,true);porscheUpgrade148(car,d,cust,mkMesh,asset);assert(car.porsche148);
 for(let i=0;i<4;i++){const w=makeWheel(d,i<2,i%2===0,cust);w.pivot.position.set((i%2===0?1:-1)*d.tw/2,d.R,i<2?d.a:-(d.wb-d.a));root.add(w.pivot);car.wheels.push(w)}
 porscheMechanical149(car,d,cust);assert(car.porscheMech149);const mech=car.porscheMech149;assert(mech.wheels.length===4);assert(mech.links.length>=50);assert(mech.joints.length>=20);assert(mech.engine===car.porscheEngine146);
 const rod=mech.links.find(l=>l.name.includes('front rack and pinion')),cv=mech.links.find(l=>l.name.includes('driven rear halfshaft'));assert(rod&&cv);
 const r0=rod.liveB.clone(),c0=cv.liveB.clone();car.wheels[0].pivot.rotation.y=.35;car.wheels[2].pivot.position.y+=.04;syncPorscheMechanical149(car,0,null,true);assert(rod.liveB.distanceTo(r0)>.015,'front tie rod follows steering');assert(cv.liveB.distanceTo(c0)>.035,'rear CV follows travel');car.wheels[0].pivot.rotation.y=0;car.wheels[2].pivot.position.y-=.04;syncPorscheMechanical149(car,0,null,true);
 damagePorscheMechanical149(car,new T.Vector3(0,.6,-1.7),new T.Vector3(0,0,1),35);assert(mech.engineShift.z>.02);assert(mech.powertrain.position.z===mech.engine.position.z);resetPorscheMechanical149(car);assert(mech.engineShift.length()===0);assert(mech.anchors.every(a=>a.delta.length()===0));console.log({links:mech.links.length,joints:mech.joints.length,batches:mech.batches.size});
 let meshN=0,tri=0;root.traverse(m=>{if(m.isMesh){const a=m.geometry.attributes.position;assert(a.array.every(Number.isFinite),m.name);meshN++;tri+=(m.geometry.index?.count||a.count)/3}});root.updateMatrixWorld(true);const bounds=new T.Box3(),temp=new T.Box3(),mx=new T.Matrix4(),global=new T.Matrix4();root.traverse(m=>{if(!m.isMesh)return;m.geometry.computeBoundingBox();if(m.isInstancedMesh){for(let i=0;i<m.count;i++){m.getMatrixAt(i,mx);global.multiplyMatrices(m.matrixWorld,mx);bounds.union(temp.copy(m.geometry.boundingBox).applyMatrix4(global))}}else bounds.union(temp.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld));});console.log({kit,tail,valance,meshN,tri,bounds:[bounds.min.toArray(),bounds.max.toArray()]});
 assert(car.deform.length>=12);assert(car.porsche148);assert(car.deform.every(m=>m.geometry.userData.meta?.length===m.geometry.attributes.position.count*2));
 assert(car.porsche146.kit===kit&&car.porsche146.tail===tail&&car.porsche146.valance===valance);assert(car.porscheEngine146.visible===false);car.porscheEngineView146(true);assert(car.porscheEngine146.visible&&car.porscheDeck146.rotation.x>.8);car.porscheEngineView146(false);
 return car;
}

const c=create(true,true,true),D0=c.def,R=D0.R,hw0=D0.tw/2;
assert.equal(c.porscheWheelhouses151.length,4);let min=Infinity,collisions=0,all=0,peak=[];const m1=new T.Matrix4(),m2=new T.Matrix4(),m3=new T.Matrix4(),q=new T.Matrix4(),v=new T.Vector3(),e=new T.Euler();
for(const wall of c.porscheWheelhouses151){
 const f=wall.userData.wheelhouseFront151,s=wall.userData.wheelhouseSide151,w=f?D0.wf/2:D0.wr/2,z=f?D0.a:D0.a-D0.wb;
 const p=wall.geometry.attributes.position,ix=wall.geometry.index.array,points=[];assert(wall.parent.parent===c.bodyG);wall.geometry.computeBoundingBox();const b=wall.geometry.boundingBox;assert(b.min.y>=.179&&b.max.y<.85);assert(Math.max(Math.abs(b.min.x),Math.abs(b.max.x))<.70);
 for(let i=0;i<p.count;i++)points.push([p.getX(i),p.getY(i),p.getZ(i)]);
 for(let i=0;i<ix.length;i+=3){const a=ix[i],b=ix[i+1],d=ix[i+2];points.push([(p.getX(a)+p.getX(b)+p.getX(d))/3,(p.getY(a)+p.getY(b)+p.getY(d))/3,(p.getZ(a)+p.getZ(b)+p.getZ(d))/3]);}
 let bad=0,total=0,mind=Infinity,worst=null;
 // Transform every wall surface probe to the actual wheel's local frame.
 // Sweep the game's intended steering travel, full camber settings, offset,
 // height and regular sprung roll/pitch; wheel spin does not affect envelope.
 for(const delta of f?[-.85,-.65,-.40,0,.40,.65,.85]:[0])for(const camber of [0,.070,.140])for(const sag of [-.05,0,.05])for(const ride of [0,.06])for(const off of [0,.06])for(const pitch of [-.035,0,.035])for(const roll of [-.065,0,.065]){
  m1.makeRotationFromEuler(e.set(pitch,0,roll));m1.setPosition(0,-ride,0);
  m2.makeRotationY(delta);m2.setPosition(s*(hw0+off),R+sag,z);
  m3.makeRotationZ(s*camber);q.multiplyMatrices(m2,m3).invert().multiply(m1);
  // Conservative signed distance to the real tyre profile incl. bevelled
  // shoulder. Ignore wheel spin because the envelope is axisymmetric.
  for(const a of points){v.set(...a).applyMatrix4(q);const ax=Math.abs(v.x),rr=Math.hypot(v.y,v.z),t=ax/w;
   const rad=t<=.4?R:t<=.8?R-.008*(t-.4)/.4:R-.008-.027*(t-.8)/.2;
   const d=Math.max(ax-w,rr-rad);if(d<mind){mind=d;worst={a,d,delta,camber,sag,ride,off,pitch,roll,local:v.toArray()}}
   if(d<-.001)bad++;total++;
  }
 }
 console.log(wall.name,'wheel geometry samples',total,'bad',bad,'min',mind.toFixed(5),worst);
 min=Math.min(min,mind);collisions+=bad;all+=total;peak.push(worst);
 const ray=new T.Raycaster(),o=new T.Vector3(),dir=new T.Vector3(-s,0,0);let closed=0,casts=0;
 c.root.updateMatrixWorld(true);
 // Paths just outside nominal tyre envelope through the actual opening.
 // The cap/return must stop sight through the car and prevent a floating
 // wall: all measured rays from top/side arch project into chassis metal.
 for(let k=0;k<=24;k++){const a=Math.PI*k/24;
  for(const r of [.295,.325,.355]){ray.set(o.set(s*1.6,R+r*Math.sin(a),z+r*Math.cos(a)),dir);casts++;if(ray.intersectObject(wall,false).length)closed++;}
 }
 console.log('wheel opening sight rays',closed,'/',casts);
 assert(closed>=70,'wheelhouse cap must cover almost entire visible aperture');
}
console.log('wheelhouse clearance summary', {collisions,all,min,peak});
assert(collisions===0,'new wheelhouse must not intersect swept tyre volume');
const shell=asset.filter(o=>/^paint_/.test(o.name)),roofRay=new T.Raycaster(),ro=new T.Vector3(),rd=new T.Vector3(0,-1,0);let roofSamples=0;
for(const m of c.porscheWheelhouses151){const p=m.geometry.attributes.position;
 for(let i=0;i<p.count;i+=3){if(p.getY(i)<.50)continue;roofRay.set(ro.set(p.getX(i),1.6,p.getZ(i)),rd);const h=roofRay.intersectObjects(shell,false)[0];if(h){roofSamples++;assert(p.getY(i)<=h.point.y+.005,'wheelhouse crown cannot protrude through original outer shell')}}}
assert(roofSamples>=400);console.log('Roof clearance: '+roofSamples+' source-geometry vertical ray probes, no protrusion.');
const oldTrim=c.bodyG.children.find(o=>o.name==='trim__11');assert(oldTrim&&oldTrim.geometry.attributes.uv);
const trimP=oldTrim.geometry.attributes.position,trimI=oldTrim.geometry.index?.array;
for(let i=0;i<(trimI?.length||trimP.count);i+=3){const j=[trimI?.[i]??i,trimI?.[i+1]??i+1,trimI?.[i+2]??i+2];
 const vals=k=>(trimP.getComponent?j.reduce((v,n)=>v+trimP.getComponent(n,k),0)/3:j.reduce((v,n)=>v+trimP.array[3*n+k],0)/3);
 const x=Math.abs(vals(0)),y=vals(1),z=vals(2);
 for(const f of [true,false])assert(!(x>(f?.36:.445)+1e-5&&x<.712-1e-5&&y>.17001&&y<(f?.755:.778)-1e-5&&Math.abs(z-(f?D0.a:D0.a-D0.wb))<.43799),'old opaque inner filler would occlude the new well')
}
console.log('Old trim filler removed only from four enclosed source volumes; remaining trim UVs intact.');
