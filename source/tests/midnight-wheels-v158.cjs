const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const {createCanvas}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8');
const chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const pure=chunk('/*PURE-START*/','/*PURE-END*/'),wheelSource=fs.readFileSync(path.resolve(__dirname,'../tools/midnight158-wheels.js'),'utf8').trim();
assert(pure.includes(wheelSource),'shared actual game wheel generator');
const messages=[],uiRefresh=[];let changes=0,saves=0;
function element(tag){return {tagName:tag.toUpperCase(),children:[],dataset:{},style:{},classList:{flags:new Map(),toggle(k,v){this.flags.set(k,!!v)}},appendChild(o){this.children.push(o)},addEventListener(){},querySelector(){return this.i||(this.i={textContent:''})}}}
const ctx=vm.createContext({THREE,console,mkCanvas:createCanvas,C:x=>new THREE.Color(x).convertSRGBToLinear(),dynEnvRT:{texture:new THREE.Texture()},document:{createElement:element},
 save:{parts:{},cars:{s15:1},money:44000,garageBuild86:{rx7:{rimStyle:'forged6',rim:'#777777',tune:{eng:'stock'}}}},selCar:'s15',cust:{rimStyle:'classic',rim:'#c9ced4'},car:null,DEFAULT_CUST86:{rimStyle:'classic',rim:'#c9ced4',tune:{eng:'stock'}},
 restoreEngine86(){},installed28(){return 'stock'},rememberBuild86(){},view27(){},syncUI(){uiRefresh.forEach(f=>f())},uiRefresh,revertPV(){},toast(t){messages.push(t)},saveSave(){saves++},fmtY:n=>'¥'+n,
 PV:null,VK:{on:false},QS:{get:()=>null},keys:{throttle:1},$(){return {resetKeys(){}}},vkOverlay(){return [element('div'),element('div')]},dkDialogHeader144(){return element('header')},vkBtn(){return element('button')},returnGarage77:async()=>{},state:'menu'
});
const neoIdentity=s.match(/function neoID177\(id\)\{[^}]+\}/)[0];
const a=vm.runInContext(pure+neoIdentity+'\n'+chunk('function makeWheel(d,front,left,cust){','// ---------- салон (вид от первого лица) ----------')+chunk('function tools27(parent){','function word27(')+chunk('function mkSeg(box,label,opts,get,set,hint,pk){','function mkSlider(')+chunk('function selectBuild86(id,keep){','function installed28(')+chunk('function midnightWheelGift162(){','function dkMarkHTML144(')+'\n({MN_WHEEL158,MN_CREW_WHEEL158,mnRimSpec158,mnRimGeometry158,mnRimUnlocked158,makeWheel,mkSeg,selectBuild86,midnightUnlock146,midnightWheelGift162,CARS})',ctx);
const box=element('div');box.id='pane-look';
a.mkSeg(box,'MID NIGHT',Object.entries(a.MN_WHEEL158).map(([id,w])=>[w.name,id]),()=>ctx.cust.rimStyle,v=>{ctx.cust.rimStyle=v;changes++},null,'rimStyle');ctx.syncUI();
const btns=box.children[0].children[0].children;
assert.equal(btns.length,4);btns.forEach(b=>{assert.equal(b.classList.flags.get('lock'),true);b.onclick()});assert.equal(changes,0);assert.equal(ctx.cust.rimStyle,'classic');assert.equal(ctx.save.midnight146,undefined);
ctx.save.garageBuild86.p930={rimStyle:'star5',rim:'#c9bfb1',tune:{eng:'stock'},body:'#aa2233'};assert(a.midnightUnlock146());assert.equal(ctx.save.midnight146,true);assert.equal(ctx.save.money,44000);assert.equal(saves,1);assert(!a.midnightUnlock146());assert.equal(saves,1);
ctx.syncUI();btns.forEach(b=>{assert.equal(b.classList.flags.get('lock'),false);b.onclick()});assert.equal(changes,4);
assert.equal(ctx.save.garageBuild86.p930.rimStyle,'mn_bbs_lm');assert.equal(ctx.save.garageBuild86.p930.rim,a.MN_WHEEL158.mn_bbs_lm.color);assert.equal(ctx.save.garageBuild86.p930.body,'#aa2233');a.selectBuild86('p930',false);assert.equal(ctx.cust.rimStyle,'mn_bbs_lm');ctx.save.garageBuild86.p930.rimStyle='forged6';a.midnightWheelGift162();assert.equal(ctx.save.garageBuild86.p930.rimStyle,'forged6');delete ctx.save.garageBuild86.p930;a.selectBuild86('p930',false);assert.equal(ctx.cust.rimStyle,'mn_bbs_lm');const persisted=JSON.parse(JSON.stringify(ctx.save));assert(Object.values(a.MN_CREW_WHEEL158).every(id=>a.mnRimUnlocked158(id,persisted)));
ctx.selCar='s15';a.selectBuild86('rx7',false);assert.equal(ctx.cust.rimStyle,'forged6');assert.equal(ctx.save.garageBuild86.rx7.rimStyle,'forged6');assert.equal(ctx.cust.rim,'#777777');
ctx.save.garageBuild86.rx7.rimStyle='mn_volk_te37';ctx.save.garageBuild86.rx7.rim='#a7844d';a.selectBuild86('rx7',false);assert.equal(ctx.cust.rimStyle,'mn_volk_te37');assert.equal(ctx.cust.rim,'#a7844d');
console.log('Real garage segment: locked before meeting, free unlock afterward, persisted flag, old conventional wheel and color intact PASS');
const batches=[],cams=[],texFiles=new Map(),out=process.env.OUT;if(out)fs.mkdirSync(out,{recursive:true});
for(const [id,style] of Object.entries(a.MN_CREW_WHEEL158)){
 const d=a.CARS[id],spec=a.MN_WHEEL158[style],cust={rimStyle:style,rim:spec.color,spokes:6,caliper86:'#d11111'};
 const w=a.makeWheel(d,true,true,cust),r=a.makeWheel(d,true,false,cust),old=a.makeWheel(d,true,true,{...cust,rimStyle:'classic'});
 assert.equal(w.radius113,old.radius113);assert.equal(w.hw,old.hw);assert.deepEqual(Array.from(w.tire113.geometry.attributes.position.array),Array.from(old.tire113.geometry.attributes.position.array));
 assert.equal(w.mnRim158.userData.mnRim158.style,style);assert(w.mnRim158.children.every(m=>m.geometry.attributes.normal.array.every(Number.isFinite)));
 const meta=w.mnRim158.userData.mnRim158;assert(meta.triangles<8100);assert(meta.bolts===spec.bolt);
 const g=a.mnRimGeometry158(style,d.R,d.wf/2,5);assert.strictEqual(g,a.mnRimGeometry158(style,d.R,d.wf/2,5));assert.strictEqual(w.mnRim158.children[0].geometry,r.mnRim158.children[0].geometry);
 const rr=d.R-.105,face=w.mnRim158.children.find(m=>m.name.endsWith(' face')),rc=new THREE.Raycaster();face.updateWorldMatrix(true,false); // actual source face geometry with holes, not a painted disc
 const raw=new THREE.Mesh(face.geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));raw.updateMatrixWorld(true);
 let gaps=0,hits=0;for(let i=0;i<120;i++){const t=i*2*Math.PI/120;rc.set(new THREE.Vector3(Math.cos(t)*rr*.68,.5,Math.sin(t)*rr*.68),new THREE.Vector3(0,-1,0));if(rc.intersectObject(raw,false).length)hits++;else gaps++}
 assert(gaps>25&&hits>=20,id+' genuine open spokes');assert(meta.spokes===(id==='p930'?10:id==='rx7'?6:5));
 const marking=w.mnRim158.children.find(m=>m.name.endsWith(' marks'));assert(marking&&marking.material.map?.image?.width===512&&marking.geometry.attributes.uv&&marking.material.transparent&&!marking.material.depthWrite);
 const rawPixels=marking.material.map.image.getContext('2d').getImageData(0,0,512,256).data;let ink=0;for(let i=3;i<rawPixels.length;i+=4)if(rawPixels[i]>128)ink++;assert(ink>700&&ink<512*256*.55);
 const hubR=rr*(id==='p930'?.31:id==='rx7'?.32:id==='supra'?.35:.34),lugR=hubR*.64;let lugBores=0;for(let i=0;i<5;i++){const t=(i+.5)*2*Math.PI/5;rc.set(new THREE.Vector3(Math.cos(t)*lugR,.5,Math.sin(t)*lugR),new THREE.Vector3(0,-1,0));if(!rc.intersectObject(raw,false).length)lugBores++}assert.equal(lugBores,5,id+' actual lug bores in center disk');
 for(const m of w.mnRim158.children){m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;assert(b.max.y<=w.hw+.010&&b.min.y>=-w.hw-.015,id+' unchanged axle width');assert(b.max.x<=rr+.002&&b.min.x>=-rr-.002&&b.max.z<=rr+.002&&b.min.z>=-rr-.002,id+' same wheel bead diameter')}

 const before=w.mnRim158.getWorldQuaternion(new THREE.Quaternion());w.spin.rotation.x=1.2;w.pivot.rotation.y=.18;w.pivot.updateMatrixWorld(true);assert(w.mnRim158.getWorldQuaternion(new THREE.Quaternion()).angleTo(before)>.8);w.spin.rotation.x=0;w.pivot.rotation.y=0;w.pivot.updateMatrixWorld(true);
 const c=w.caliper86.getWorldQuaternion(new THREE.Quaternion());w.spin.rotation.x=2;w.pivot.updateMatrixWorld(true);assert(w.caliper86.getWorldQuaternion(new THREE.Quaternion()).angleTo(c)<1e-6);w.spin.rotation.x=0;w.pivot.updateMatrixWorld(true);
 if(out){w.pivot.traverse(m=>{if(!m.isMesh)return;const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,uv=g.attributes.uv,ix=g.index?.array||Uint32Array.from({length:pp.count},(_,i)=>i),arr=[],p=new THREE.Vector3(),n=new THREE.Vector3(),nm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
 for(const j of ix){p.fromBufferAttribute(pp,j).applyMatrix4(m.matrixWorld);n.fromBufferAttribute(nn,j).applyMatrix3(nm).normalize();arr.push(p.x,p.y,p.z,n.x,n.y,n.z,uv?uv.getX(j):0,uv?uv.getY(j):0,co&&m.material.vertexColors?co.getX(j):1,co&&m.material.vertexColors?co.getY(j):1,co&&m.material.vertexColors?co.getZ(j):1,0,0,0,0)}
 const file=out+'/part-'+batches.length+'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(arr).buffer));let map=null;const t=m.material.map;if(t?.image?.toBuffer){if(!texFiles.has(t)){const f=out+'/label-'+texFiles.size+'.png';fs.writeFileSync(f,t.image.toBuffer('image/png'));texFiles.set(t,{file:f,flip:!!t.flipY,clampS:true})}map=texFiles.get(t)}batches.push({file,count:arr.length/15,name:m.name||'actual wheel',basic:false,map,color:m.material.color?.toArray()||[1,1,1],alpha:m.material.alphaTest||0,normal:null,emit:null,specimen:id})});
 for(const from of [[.98,0,0],[.96,.29,.45]])cams.push({from,target:[0,0,0],phase:[0,0,0,0],specimen:id})}
 console.log(id,spec.name,meta.triangles,'real rim triangles',meta.bolts,'assembly bolts',gaps,'open spoke rays',hits,'metal rays; original tyre radius/width and steering/spin PASS');
}
if(out)fs.writeFileSync(out+'/scene.json',JSON.stringify({batches,cams}));
