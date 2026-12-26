const fs=require('fs'),vm=require('vm'),T=require('../dist/vendor/three.min.js'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8'),chunk=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)+a.length));
const noop=()=>{},canvas=()=>({width:768,height:256,getContext:()=>new Proxy({measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})});
const C=h=>new T.Color(h).convertSRGBToLinear(),D={id:'p930',L:4.29,W:1.775,wb:2.272,a:1.35,R:.315,tw:1.39,wf:.205,wr:.245,defColor:'#671e34'};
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
const full=create(true,true,true),stock=create(false,false,false),c=process.env.STOCK?stock:full;if(process.env.ENGINE)c.porscheEngineView146(true);
if(process.env.ISOLATE){for(const node of c.bodyG.children)if(node!==c.porscheMech149.under&&node!==c.porscheMech149.engine)node.visible=false;c.porscheMech149.engine.visible=true}
if(process.env.OUT){
 const folder=process.env.OUT;fs.mkdirSync(folder,{recursive:true});c.root.updateMatrixWorld(true);const batches=[];
 c.root.traverse(m=>{
  if(!m.isMesh||!m.geometry?.attributes.position||!m.visible||Array.isArray(m.material))return;for(let p=m.parent;p&&p!==c.root;p=p.parent)if(!p.visible)return;
  const mat=m.material;if(mat.transparent&&mat.opacity<.26)return; // offline program renders opaque only; skip glass so cabin is inspectable
  const matrices=[];if(m.isInstancedMesh){for(let i=0;i<m.count;i++){const mx=new T.Matrix4();m.getMatrixAt(i,mx);matrices.push(new T.Matrix4().multiplyMatrices(m.matrixWorld,mx));}}else matrices.push(m.matrixWorld);
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,idx=g.index?.array,limit=idx?.length||pp.count,v=new T.Vector3(),n=new T.Vector3(),arr=[],norm=new T.Matrix3();
  const c0=mat.color.clone();if(mat.transparent&&mat.opacity<.65)c0.multiplyScalar(.58);
  for(const mx of matrices){norm.getNormalMatrix(mx);for(let k=0;k<limit;k++){let j=idx?idx[k]:k;v.fromBufferAttribute(pp,j).applyMatrix4(mx);if(nn)n.fromBufferAttribute(nn,j).applyMatrix3(norm).normalize();else n.set(0,1,0);const u=g.attributes.uv;arr.push(v.x,v.y,v.z,n.x,n.y,n.z,u?u.getX(j):0,u?u.getY(j):0,1,1,1,0,0,0,0)}}
  if(!arr.length)return;const f=folder+'/part-'+batches.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));batches.push({file:f,count:arr.length/15,name:m.name||'actual geometry',basic:false,map:mat.map?.userData.sourceFile?{file:mat.map.userData.sourceFile,flip:false,clampS:false}:null,color:c0.toArray(),alpha:mat.alphaTest||0,normal:null,emit:null,body:false,specimen:'p930'});
 });
 const cams=[[[1.8,1.9,-3.15],[0,.65,-1.55]],[[2.4,-1.5,-1.2],[0,.27,-.55]],[[2.4,-.7,1.2],[0,.3,1.1]],[[3.5,1.5,3],[0,.56,0]]].map(([from,target])=>({i:0,from,target,phase:[0,0,0,0],specimen:'p930'}));fs.writeFileSync(folder+'/scene.json',JSON.stringify({batches,cams}));
}
