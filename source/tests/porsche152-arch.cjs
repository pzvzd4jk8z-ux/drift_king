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

const liners=c.porscheArchLiners152;assert.equal(liners.length,4);
const pointRay=new T.Raycaster(),o=new T.Vector3(),v=new T.Vector3(),m1=new T.Matrix4(),m2=new T.Matrix4(),m3=new T.Matrix4(),q=new T.Matrix4(),e=new T.Euler();
let all=0,bad=0,peak=Infinity,roofChecks=0,roofFail=0,outerChecks=0,outerFail=0;
const shell=asset.filter(o=>/^paint_/.test(o.name)),roof=new T.Vector3(0,-1,0),sideRay=new T.Vector3();
for(const liner of liners){
 const f=liner.userData.wheelhouseFront151,s=liner.userData.wheelhouseSide151,w=f?D0.wf/2:D0.wr/2,z=f?D0.a:D0.a-D0.wb;
 const p=liner.geometry.attributes.position,ix=liner.geometry.index.array,points=[];
 liner.geometry.computeBoundingBox();const b=liner.geometry.boundingBox;assert(b.min.y>=.179&&b.max.y<.85);assert(Math.max(Math.abs(b.min.x),Math.abs(b.max.x))<.879);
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
assert(leaks0>100&&blockedByLiner>100);assert.equal(leaks1,0,'intact new liner must block every sampled aperture-to-cabin ray');

if(process.env.CUT){c.wheels[0].pivot.visible=false;c.wheels[2].pivot.visible=false;}
if(process.env.BASELINE)c.porscheArchLiners152.forEach(m=>m.visible=false);
if(process.env.OUT){
 const folder=process.env.OUT;fs.mkdirSync(folder,{recursive:true});c.root.updateMatrixWorld(true);const batches=[];
 c.root.traverse(m=>{
  if(!m.isMesh||!m.geometry?.attributes.position||!m.visible||Array.isArray(m.material))return;for(let p=m.parent;p&&p!==c.root;p=p.parent)if(!p.visible)return;
  const mat=m.material;if(mat.transparent&&mat.opacity<.26)return; // offline program renders opaque only; skip glass so cabin is inspectable
  const matrices=[];if(m.isInstancedMesh){for(let i=0;i<m.count;i++){const mx=new T.Matrix4();m.getMatrixAt(i,mx);matrices.push(new T.Matrix4().multiplyMatrices(m.matrixWorld,mx));}}else matrices.push(m.matrixWorld);
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,idx=g.index?.array,limit=idx?.length||pp.count,v=new T.Vector3(),n=new T.Vector3(),arr=[],norm=new T.Matrix3();
  const c0=mat.color.clone();if(mat.transparent&&mat.opacity<.65)c0.multiplyScalar(.58);
  for(const mx of matrices){norm.getNormalMatrix(mx);for(let k=0;k<limit;k++){let j=idx?idx[k]:k;v.fromBufferAttribute(pp,j).applyMatrix4(mx);if(nn)n.fromBufferAttribute(nn,j).applyMatrix3(norm).normalize();else n.set(0,1,0);const u=g.attributes.uv;arr.push(v.x,v.y,v.z,n.x,n.y,n.z,u?u.getX(j):0,u?u.getY(j):0,co&&mat.vertexColors?co.getX(j):1,co&&mat.vertexColors?co.getY(j):1,co&&mat.vertexColors?co.getZ(j):1,0,0,0,0)}}
  if(!arr.length)return;const f=folder+'/part-'+batches.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));batches.push({file:f,count:arr.length/15,name:m.name||'actual geometry',basic:false,map:mat.map?.userData.sourceFile?{file:mat.map.userData.sourceFile,flip:false,clampS:false}:null,color:c0.toArray(),alpha:mat.alphaTest||0,normal:null,emit:null,body:false,specimen:'p930'});
 });
 const cams=[[[2.2,.64,1.6],[.62,.45,1.35],35],[[2.1,.35,1.92],[.73,.45,1.35],45],[[2.2,.64,-.8],[.66,.47,-.922],35],[[2.1,.40,-1.43],[.69,.45,-.922],45],[[2,-.25,2.1],[.5,.4,1.35],45],[[2,-.25,-1.7],[.52,.40,-.922],45]].map(([from,target,fov])=>({i:0,from,target,fov,phase:[0,0,0,0],specimen:'p930'}));fs.writeFileSync(folder+'/scene.json',JSON.stringify({batches,cams}));
}
// The same actual exterior mesh is intentionally unchanged. Extreme
// show-car settings can already force tyre through factory steel arches;
// compare that existing interference instead of pretending impossible
// 60 mm stance changes are collision-free.
let outerExtreme=Infinity,linerExtreme=Infinity,outerExtremeHits=0,linerExtremeHits=0;
for(const liner of liners){
 const f=liner.userData.wheelhouseFront151,s=liner.userData.wheelhouseSide151,w=f?D0.wf/2:D0.wr/2,z=f?D0.a:D0.a-D0.wb;
 const sets=[[],[]], sample=(arr,m)=>{
  const p=m.geometry.attributes.position,idx=m.geometry.index?.array;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),zz=p.getZ(i);if(x*s>.29&&y>.16&&y<.94&&Math.abs(zz-z)<.64)arr.push([x,y,zz])}
  for(let i=0;i<(idx?.length||p.count);i+=3){const a=idx?.[i]??i,b=idx?.[i+1]??i+1,d=idx?.[i+2]??i+2,x=(p.getX(a)+p.getX(b)+p.getX(d))/3,y=(p.getY(a)+p.getY(b)+p.getY(d))/3,zz=(p.getZ(a)+p.getZ(b)+p.getZ(d))/3;
   if(x*s>.29&&y>.16&&y<.94&&Math.abs(zz-z)<.64)arr.push([x,y,zz])}
 };
 for(const m of painted)sample(sets[0],m);sample(sets[1],liner);
 for(const delta of f?[-.85,0,.85]:[0])for(const camber of [0,.140])for(const off of [0,.06])for(const sag of [0,.05])for(const roll of [-.04,.04]){
  m1.makeRotationFromEuler(e.set(.025,0,roll));m1.setPosition(0,-.06,0);
  m2.makeRotationY(delta);m2.setPosition(s*(hw0+off),R+sag,z);m3.makeRotationZ(s*camber);q.multiplyMatrices(m2,m3).invert().multiply(m1);
  for(let k=0;k<2;k++)for(const p of sets[k]){v.set(...p).applyMatrix4(q);const ax=Math.abs(v.x),rr=Math.hypot(v.y,v.z),t=ax/w;
   const rad=t<=.4?R:t<=.8?R-.008*(t-.4)/.4:R-.008-.027*(t-.8)/.2;
   const d=Math.max(ax-w,rr-rad);if(k){linerExtreme=Math.min(linerExtreme,d);if(d<-.001)linerExtremeHits++}else{outerExtreme=Math.min(outerExtreme,d);if(d<-.001)outerExtremeHits++}
  }
 }
}
console.log('Extreme show-car lowering vs untouched outer skin', {outerExtreme,outerExtremeHits,linerExtreme,linerExtremeHits});
assert(outerExtremeHits>0,'unmodified outer skin already intersects tyre on extreme stance');
