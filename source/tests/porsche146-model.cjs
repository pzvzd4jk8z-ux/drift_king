const fs=require('fs'),vm=require('vm'),T=require('../dist/vendor/three.min.js'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8'),chunk=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)+a.length));
const noop=()=>{},canvas=()=>({width:768,height:256,getContext:()=>new Proxy({measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})});
const C=h=>new T.Color(h).convertSRGBToLinear(),D={id:'p930',L:4.29,W:1.775,wb:2.272,a:1.35,R:.315,tw:1.39,wf:.205,wr:.245,defColor:'#671e34'};
const ctx=vm.createContext({THREE:T,C,HDR:(x,k)=>C(x).multiplyScalar(k),document:{createElement:canvas},dynEnvRT:{texture:new T.Texture()},finalPass:{uniforms:{showroom:{value:0}}},console,TAU:Math.PI*2});
const lib=chunk('function makeWheel(','// ---------- салон (вид от первого лица) ----------')+chunk('function tools27(','function view27(')+fs.readFileSync('tools/porsche146-module.js','utf8')+';({porscheVisual146,makeWheel})';
const {porscheVisual146,makeWheel}=vm.runInContext(lib,ctx);
const {porscheUpgrade148}=vm.runInContext(fs.readFileSync('tools/porsche148-upgrade.js','utf8')+';({porscheUpgrade148})',ctx);
ctx.clamp=(x,l,h)=>Math.max(l,Math.min(x,h));ctx.sstep=(a,b,x)=>{const t=ctx.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};const asset=require('./porsche148-asset.cjs')(T,process.env.OUT);
function create(kit,tail,valance){
 const root=new T.Group(),bodyG=new T.Group(),inter=new T.Group(),det=new T.Group();root.add(bodyG);bodyG.add(inter,det);
 const d={...D},cust={body:d.defColor,rim:'#18191b',rimStyle:'star5',porscheKit146:kit,porscheWing146:tail,porscheValance146:valance};
 const mat=new T.MeshPhysicalMaterial({color:C(d.defColor),roughness:.24,metalness:.45,side:T.DoubleSide}),car={def:d,root,bodyG,inter,lights:[],deform:[],partMat:mat,spots:[{position:new T.Vector3()},{position:new T.Vector3()}],wheels:[],flames:[]};
 for(const k of ['body','cabin','bumperF','bumperR']){const o=new T.Group();bodyG.add(o);car[k]=o}
 const mkMesh=(g,kind,pos)=>{const m=new T.Mesh(g,mat);m.userData.kind=kind;m.userData.orig=g.attributes.position.array.slice();m.userData.dmg=new Float32Array(g.attributes.position.count);m.castShadow=true;bodyG.add(m);car.deform.push(m);return m};
 porscheVisual146(car,d,cust,det,mkMesh,true);porscheUpgrade148(car,d,cust,mkMesh,asset);assert(car.porsche148);
 for(let i=0;i<4;i++){const w=makeWheel(d,i<2,i%2===0,cust);w.pivot.position.set((i%2===0?1:-1)*d.tw/2,d.R,i<2?d.a:-(d.wb-d.a));root.add(w.pivot);car.wheels.push(w)}
 let meshN=0,tri=0;root.traverse(m=>{if(m.isMesh){const a=m.geometry.attributes.position;assert(a.array.every(Number.isFinite),m.name);meshN++;tri+=(m.geometry.index?.count||a.count)/3}});const bounds=new T.Box3().setFromObject(root);console.log({kit,tail,valance,meshN,tri,bounds:[bounds.min.toArray(),bounds.max.toArray()]});
 assert(car.deform.length>=12);assert(car.porsche148);assert(car.deform.every(m=>m.geometry.userData.meta?.length===m.geometry.attributes.position.count*2));
 assert(car.porsche146.kit===kit&&car.porsche146.tail===tail&&car.porsche146.valance===valance);assert(car.porscheEngine146.visible===false);car.porscheEngineView146(true);assert(car.porscheEngine146.visible&&car.porscheDeck146.rotation.x>.8);car.porscheEngineView146(false);
 return car;
}
const full=create(true,true,true),stock=create(false,false,false),c=process.env.STOCK?stock:full;if(process.env.ENGINE)c.porscheEngineView146(true);
if(process.env.OUT){
 const folder=process.env.OUT;fs.mkdirSync(folder,{recursive:true});c.root.updateMatrixWorld(true);const batches=[];
 c.root.traverse(m=>{
  if(!m.isMesh||!m.geometry?.attributes.position||!m.visible||Array.isArray(m.material))return;for(let p=m.parent;p&&p!==c.root;p=p.parent)if(!p.visible)return;
  const mat=m.material;if(mat.transparent&&mat.opacity<.26)return; // offline program renders opaque only; skip glass so cabin is inspectable
  const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,idx=g.index?.array,limit=idx?.length||pp.count,v=new T.Vector3(),n=new T.Vector3(),arr=[],norm=new T.Matrix3().getNormalMatrix(m.matrixWorld);
  const c0=mat.color.clone();if(mat.transparent&&mat.opacity<.65)c0.multiplyScalar(.58);
  for(let k=0;k<limit;k++){let j=idx?idx[k]:k;v.fromBufferAttribute(pp,j).applyMatrix4(m.matrixWorld);if(nn)n.fromBufferAttribute(nn,j).applyMatrix3(norm).normalize();else n.set(0,1,0);const u=g.attributes.uv;arr.push(v.x,v.y,v.z,n.x,n.y,n.z,u?u.getX(j):0,u?u.getY(j):0,1,1,1,0,0,0,0)}
  if(!arr.length)return;const f=folder+'/part-'+batches.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));batches.push({file:f,count:arr.length/15,name:m.name||'actual geometry',basic:false,map:mat.map?.userData.sourceFile?{file:mat.map.userData.sourceFile,flip:false,clampS:false}:null,color:c0.toArray(),alpha:mat.alphaTest||0,normal:null,emit:null,body:false,specimen:'p930'});
 });
 const target=[0,.66,0],cams=[[3.4,1.9,4.48],[3.4,1.9,-4.48],[5.3,1.3,0],[0,1.2,5.3],[0,1.2,-5.3]].map(from=>({i:0,from,target,phase:[0,0,0,0],specimen:'p930'}));fs.writeFileSync(folder+'/scene.json',JSON.stringify({batches,cams}));
}
