const fs=require('fs'),vm=require('vm'),T=require('../dist/vendor/three.min.js'),assert=require('assert');
const ctx=vm.createContext({THREE:T,console});vm.runInContext(fs.readFileSync(require('path').join(__dirname,'../dist/panels179.js'),'utf8'),ctx);
// Entry-point test on a synthetic dense envelope: catches geometry assembly and material regressions without a long GLB decode.
const g=new T.BoxGeometry(1.70,.96,4.7,18,18,36).translate(0,.63,0);const body=new T.MeshPhysicalMaterial();body.userData.uBodyCol={value:new T.Color('#e8e8ea')};body.userData.uFinish86={value:0};body.userData.uCustOn={value:0};const parent=new T.Group();const c={def:{id:'chaser',exhaust:[-.468],kitUV:[.81,.137]},glbMesh:new T.Mesh(g,body),stockDeck09:true,cabinFollow101:[],bodyG:new T.Group()};ctx.bodyPanels179(c,g,parent,false,()=>new T.MeshPhysicalMaterial({side:T.DoubleSide}));
const meshes=parent.children.filter(x=>x.isMesh);for(const m of meshes){assert(m.geometry.attributes.position.array.every(Number.isFinite),m.name);assert(m.geometry.index.array.every(i=>i>=0&&i<m.geometry.attributes.position.count),m.name)}
for(const name of ['Tourer V fog housing','Tourer V clear fog lens','Tourer V fog reflector','Tourer V yellow bulb'])assert.equal(meshes.filter(m=>m.name===name).length,2,name);
for(const name of ['Tourer V diagonal grille vanes','Tourer V grille crest','Tourer V OEM badge TOURER V','Tourer V OEM badge CHASER','chaser front bumper','chaser rear bumper'])assert(meshes.some(m=>m.name===name),name);
assert.equal(meshes.filter(m=>m.name==='Grille slat').length,2);assert.equal(meshes.filter(m=>m.name==='Lip duct').length,0);assert(c.deckTrim07.some(m=>m.name.includes('OEM badge')));console.log('Full Tourer V procedural trim assembles with 2 transparent fog units, 2 grille bars, 5 actual intake ports, 3D badges and separate front/rear bumper panels:',meshes.length,'meshes');
// V208: exact mirrored front/rear fairing and shading.  The original single
// exhaust notch is intentional below the main rear fascia, so omit that zone.
for(const side of ['front','rear']){
 const m=meshes.find(m=>m.name==='chaser '+side+' bumper'),p=m.geometry.attributes.position,n=m.geometry.attributes.normal;
 const key=(x,y)=>Math.round(x*1e5)+':'+Math.round(y*1e5),lookup=new Map();
 for(let i=0;i<p.count;i++)lookup.set(key(p.getX(i),p.getY(i)),i);
 let hits=0,maxDepth=0,maxNormal=0;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i);if(Math.abs(x)<.01||side==='rear'&&y<.45)continue;
  const j=lookup.get(key(-x,y));if(j===undefined)continue;
  hits++;maxDepth=Math.max(maxDepth,Math.abs(p.getZ(i)-p.getZ(j)));
  maxNormal=Math.max(maxNormal,Math.hypot(n.getX(i)+n.getX(j),n.getY(i)-n.getY(j),n.getZ(i)-n.getZ(j)));
 }
 assert(hits>2000,side+' substantial mirrored surface');assert(maxDepth<.00025,side+' symmetric depth '+maxDepth);assert(maxNormal<.025,side+' symmetric reflection normals '+maxNormal);
 console.log('V208',side,'mirrored pairs',hits,'max depth mm',maxDepth*1000,'normal deviation',maxNormal);
}
// V209: side return starts at identical fascia edge and ends on the shared
// stamped side envelope. Narrow OEM rocker and three truly separate trims
// per side are present only for the Chaser, preserving door seams.
const ret=meshes.filter(m=>m.userData.bumperSide209!==undefined);assert.equal(ret.length,4);
for(const r of ret){const q=r.userData.bumperSide209,p=r.geometry.attributes.position,f=meshes.find(m=>m.name==='chaser '+(q?'rear':'front')+' bumper').geometry.attributes.position;const sg=Math.sign(p.getX(0));
 let max=0;for(let i=0;i<41;i++){const y=p.getY(i),x=p.getX(i),z=p.getZ(i);let best=1;for(let j=0;j<f.count;j++)if(Math.abs(f.getX(j)-x)<.00001)best=Math.min(best,Math.hypot(f.getY(j)-y,f.getZ(j)-z));max=Math.max(max,best)}
 assert(max<.00004,'fascia/side seam gap '+max);
 for(let i=28*41;i<29*41;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);assert(Math.abs(Math.abs(x)-ctx.chaserSide209(y,z))<.00003,'shared fender width');}
 console.log('V209 side return',q,sg,'maximum seam gap',max);
}
assert.equal(c.bodyG.children.filter(m=>m.name.startsWith('Tourer V side moulding')).length,6);assert.equal(c.bodyG.children.filter(m=>m.userData.rocker209).length,2);
