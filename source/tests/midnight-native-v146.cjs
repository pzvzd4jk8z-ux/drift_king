/* All four real track builders, garage and local light selection; actual production car mesh binaries. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js');
const resultDir=process.env.OUT;if(!resultDir)throw new Error('Set OUT to the preview output directory');
const {createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const fixtures=path.join(resultDir,'fixtures');fs.mkdirSync(fixtures,{recursive:true});
for(const f of []){
 const output=path.join(fixtures,path.basename(f)+'.rgba');
 require('child_process').execFileSync('python',['-c','from PIL import Image; import sys; open(sys.argv[2], "wb").write(Image.open(sys.argv[1]).convert("RGBA").tobytes())',path.join(root,f),output])
}
const s=fs.readFileSync(process.env.INDEX||root+'/index.html','utf8');
const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
function chunk(a,b){const x=s.indexOf(a),y=s.indexOf(b,x+a.length);assert(x>=0&&y>x,[a,b]);return s.slice(x,y)}
function mkCanvas(w,h){return createCanvas(w,h)}
const scene=new THREE.Scene(),garage=new THREE.Group();scene.add(garage);
THREE.TextureLoader.prototype.loadAsync=async(file)=>{assert(fs.existsSync(path.join(root,file)),file);return new THREE.Texture({file:path.join(root,file),width:512,height:512})};
const ctx={THREE,console,MOB:true,C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas,renderer:{capabilities:{getMaxAnisotropy:()=>8}},state:'menu',terrainH:null,traffic:null,trafView:null,trafDens:1,tunF:0,applyEnv:()=>{},buildMini:()=>{},makeTrafficView:()=>({update(){}}),scene,garage,garageFootprint:{value:new THREE.Vector2()},garageTires:{value:Array.from({length:4},()=>new THREE.Vector2())},brn:s=>s,Image:class extends NativeImage {set src(p){const file=path.join(root,p);if(!fs.existsSync(file))throw Error(file);this.file=file;super.src=fs.readFileSync(file);} },fetch:async(file)=>{const b=fs.readFileSync(path.join(root,file));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}};
vm.createContext(ctx);
const code=pure+
 chunk('function asphaltPixels52(','const smokeTexC=')+
 chunk('function sweep(tr,prof,o){','// ---------- WANGAN HIGHWAY: сцена ----------')+
 chunk('const WAN_DENS=','function wanLightsTex(')+
 chunk('function trafficTypes43(){','// Individual panel seams')+
 chunk('const trafficAsset44=new Map();','// Position glowing lamps')+
 chunk('function trafficShadow49(){','function trafficMaterial44(')+
 chunk('function urbanFacade43(style)','// ---------- автомобиль (процедурная 3D-модель)')+
 chunk('const ENV={','const skyMat=')+
 chunk('function nearestLamps52(','function updateStreetLights52(')+
 chunk('const FinalShader={','const finalPass=')+
 chunk('const bayWalls=[],bayRoof=','function enterGarage()')+
 '\n({Track,TRACKS,ENV,SKY_FS,FinalShader,asphaltPixels52,mineralPixels52,nearestLamps52,buildTrack,buildParking,buildWangan,buildGarage,updateParked52,forestLOD54,foliageMips59,forestWind60,updateForestWind60,patchTreeWind60,forestWindPhase60,forestLayout54,branchBuffer59,buildTree59,forestMesh59,getTrack:()=>track,getGroup:()=>trackGroup,noroSurface88,noroDriveQuery88,offHeight42,mnReveal146,mnPoint146})';
const a=vm.runInContext(code,ctx);

(async()=>{
const map=process.env.MAP||'parking';let t,g;if(map==='garage'){a.buildGarage();g=garage;t={};}else{a.buildTrack(map);t=a.getTrack();g=a.getGroup();if(t.cityPromise65)assert(await t.cityPromise65);if(t.forestPromise59)assert(await t.forestPromise59);if(t.boulderPromise64)assert(await t.boulderPromise64);if(t.parkedReady68)await t.parkedReady68;if(map==='wangan'&&t.midnight146){a.mnReveal146(t,true)}}await new Promise(r=>setTimeout(r,300));g.updateMatrixWorld(true);
const out=process.env.OUT;assert(out);fs.mkdirSync(out,{recursive:true});let idx=0;const batches=[],texMap=new Map();
function tex(tex){if(!tex)return null;if(texMap.has(tex))return texMap.get(tex);let o=null;if(!tex.image)return null;if(tex.image.getContext){const file=out+'/tex'+texMap.size+'.png';fs.writeFileSync(file,tex.image.toBuffer('image/png'));o={file,flip:tex.flipY,clampS:tex.wrapS===THREE.ClampToEdgeWrapping}}else if(tex.image.file)o={file:tex.image.file,flip:tex.flipY,clampS:tex.wrapS===THREE.ClampToEdgeWrapping};else if(tex.image.data){const file=out+'/tex'+texMap.size+'.raw';fs.writeFileSync(file,Buffer.from(tex.image.data));o={file,w:tex.image.width,h:tex.image.height,flip:tex.flipY,clampS:tex.wrapS===THREE.ClampToEdgeWrapping};if(tex.mipmaps.length)o.mips=tex.mipmaps.map((m,i)=>{const file2=out+'/tex'+texMap.size+'-mip'+i+'.raw';fs.writeFileSync(file2,Buffer.from(m.data));return {file:file2,w:m.width,h:m.height}})}texMap.set(tex,o);return o}
let tris=0;
function exportMesh(m,specimen=null,woodOnly=false){
 if(!m.isMesh||!m.geometry?.attributes.position||Array.isArray(m.material)||m.material.transparent)return;const geo=m.geometry,p=geo.attributes.position,n=geo.attributes.normal,u=geo.attributes.uv,c=geo.attributes.color,wind=geo.attributes.treeWind60,mud=geo.attributes.noroMud134,material=m.material,mi=new THREE.Matrix4(),normal=new THREE.Matrix3(),v=new THREE.Vector3(),nv=new THREE.Vector3(),color=new THREE.Color(),b=[],indices=geo.index?.array||Uint32Array.from({length:p.count},(_,i)=>i);
 if(!n)geo.computeVertexNormals();const norms=geo.attributes.normal;
 for(let j=0;j<(m.isInstancedMesh?m.count:1);j++){
  if(m.isInstancedMesh){m.getMatrixAt(j,mi);mi.premultiply(m.matrixWorld);if(m.instanceColor)m.getColorAt(j,color);else color.setRGB(1,1,1)}else{mi.copy(m.matrixWorld);color.setRGB(1,1,1)}normal.getNormalMatrix(mi);
  for(const i of indices){v.fromBufferAttribute(p,i).applyMatrix4(mi);nv.fromBufferAttribute(norms,i).applyMatrix3(normal).normalize();b.push(v.x,v.y,v.z,nv.x,nv.y,nv.z,u?u.getX(i)*(material.map?.repeat.x||1):0,u?u.getY(i)*(material.map?.repeat.y||1):0,(c?c.getX(i):1)*color.r,(c?c.getY(i):1)*color.g,(c?c.getZ(i):1)*color.b,...(mud?[mud.getX(i),mud.getY(i),0,0]:wind?[wind.array[i*4]/127,wind.array[i*4+1]/127,wind.array[i*4+2]/127,wind.array[i*4+3]/127]:[0,0,0,0]))}
 }
 const file=out+'/m'+(idx++)+'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(b).buffer));tris+=b.length/45;
 batches.push({file,count:b.length/15,name:m.name||m.geometry.type,basic:material.isMeshBasicMaterial,alpha:material.alphaTest||0,map:tex(material.map),soil:tex(material.userData.sediment134),normal:tex(material.normalMap),color:material.color?.toArray()||[1,1,1],emit:tex(material.emissiveMap),emitColor:material.emissive?.toArray()||[0,0,0],emitPower:material.emissiveIntensity||0,front:material.side===THREE.FrontSide,id:m.id,parent:m.parent?.id,specimen,woodOnly})
}
g.traverse(m=>{for(let p=m;p&&p!==g;p=p.parent)if(!p.visible)return;exportMesh(m)});
const cams=[];
if(map==='garage'){cams.push({from:[4.8,2.1,4.7],target:[-.7,1.05,-2.5],phase:[0,0,0,0],specimen:null})}
else{
 const pick=map==='parking'?[t.start.idx,Math.floor(t.N*.64)]:map==='touge'?[150,267,351]:[t.start.idx,Math.floor(t.N*.12),Math.floor(t.N*.54)];
 for(const i of pick){if(i>=t.N)continue;const from=[t.X[i]-t.TX[i]*4.85,t.Y[i]+2.5,t.Z[i]-t.TZ[i]*4.85],target=[t.X[i]+t.TX[i]*22,t.Y[i]+1.7,t.Z[i]+t.TZ[i]*22];cams.push({i,from,target,phase:[0,0,0,0],specimen:null})}
 if(map==='wangan'&&t.midnight146){
 const M=t.midnight146;
 for(const [s,lat,dy,sa,la,ay] of [[M.a+26,6,2.4,M.a+78,20,1.3],[M.a+172,31,2.6,M.a+214,55,1.8],[M.a+180,43,22,M.a+230,48,0.2]]){
  const pt=a.mnPoint146(t,s,lat),target=a.mnPoint146(t,sa,la);cams.push({from:[pt.x,pt.y+dy,pt.z],target:[target.x,target.y+ay,target.z],phase:[0,0,0,0],specimen:null})}
 }
 if(map==='parking')cams.push({from:[-25,30,0],target:[-25+600,32,0],phase:[0,0,0,0],specimen:null})
}
if(map==='tutorial'){
 cams.length=0;cams.push({from:[0,2.4,-30],target:[0,1.5,9],phase:[0,0,0,0],specimen:null},{from:[-38,4,-33],target:[26,2,35],phase:[0,0,0,0],specimen:null},{from:[-40,25,-36],target:[10,0,6],phase:[0,0,0,0],specimen:null});
 const front=g.getObjectByName('Training workshop single filtered frontage'),shell=g.getObjectByName('Training workshop shell (open front)'),wood=g.getObjectByName('Training trunks — V137 bark texture and relief'),far=g.getObjectByName('Training distant buildings filtered facades');
 if(front){assert(shell&&wood&&far);assert.equal(front.geometry.index.count,6);assert.equal(shell.geometry.index.count,30);assert(front.material.map.generateMipmaps&&front.material.map.minFilter===THREE.LinearMipmapLinearFilter);assert(far.material.map.generateMipmaps&&far.material.map.minFilter===THREE.LinearMipmapLinearFilter);assert.equal(wood.material.customProgramCacheKey(),'drift-matte-packed-bark137');assert.equal(wood.material.roughness,1);assert.equal(wood.material.metalness,0);assert(wood.material.map.image.file.endsWith('bark-relief.webp'));assert(wood.geometry.attributes.treeWind60.count===wood.geometry.attributes.position.count);assert(wood.geometry.attributes.uv.array.some(v=>v>4));
  const ray=new THREE.Raycaster();let unique=0;
  for(let x=-11.6;x<11.8;x+=.29)for(let y=.12;y<4.1;y+=.23){ray.set(new THREE.Vector3(x,y,-30),new THREE.Vector3(0,0,1));const hits=ray.intersectObjects([shell,front]).filter(h=>h.distance<80.3);assert(hits.length&&hits.every(h=>Math.abs(h.point.z-50)<.0001),'missing or overlapping workshop face');unique++}
  let fences=0;g.traverse(m=>{if(m.name==='Training filtered chain-link lattice'){assert(m.material.transparent&&!m.material.depthWrite&&m.material.alphaTest<.02&&m.material.map.generateMipmaps);fences++}});assert.equal(fences,4);
  const wp=wood.geometry.attributes.position;const x=wp.getX(0),z=wp.getZ(0);
  cams.push({from:[x+3.1,2.1,z+2.5],target:[x,2.25,z],phase:[0,0,0,0],specimen:null},{from:[0,2.5,35],target:[0,2.2,50],phase:[0,0,0,0],specimen:null},{from:[.11,2.4,-30],target:[.11,1.5,9],phase:[0,0,0,0],specimen:null});
  console.log('V145 training frontage rays',unique,'one opaque surface; bark mesh',wood.geometry.attributes.position.count,'vertices; four filtered fences');
 }
 assert(t.start.x===0&&t.start.z===-25);for(let x=-54;x<=54;x+=3)for(let z=-40;z<=40;z+=3){const q=t.query(x,z,-1,{});assert(q.lat<q.hw&&q.y===0)}
}
if(map==='arena'){
 const spans=[.22,.37,.69,.88,.97];for(const k of spans){const i=Math.floor(t.N*k),from=[t.X[i]-t.TX[i]*4.85,t.Y[i]+2.5,t.Z[i]-t.TZ[i]*4.85],target=[t.X[i]+t.TX[i]*20,t.Y[i]+1.7,t.Z[i]+t.TZ[i]*20];cams.push({i,from,target,phase:[0,0,0,0],specimen:null})}
 let highest=-Infinity,covered=0;for(const R of t.noroRoutes88||[t])for(let i=0;i<R.N;i++)for(let j=-.9;j<=.91;j+=.15){const x=R.X[i]+j*R.HW[i]*R.LX[i],z=R.Z[i]+j*R.HW[i]*R.LZ[i],delta=t.floor42(x,z)-(t.noroRoutes88?a.noroSurface88(t,x,z):R.Y[i]);highest=Math.max(highest,delta);if(delta>-.03)covered++}
 console.log('Norosan road/ground intrusion',highest,covered);assert(covered===0,'road/terrain overlap');assert(t.norosan87&&t.norosan87.clips===5&&t.norosan87.cherry>55);if(t.noroRoutes88)for(let k=1;k<t.noroRoutes88.length;k++){const R=t.noroRoutes88[k];for(const u of [.55,.68]){const i=Math.floor(R.N*u),from=[R.X[i]-R.TX[i]*4.85,R.Y[i]+2.5,R.Z[i]-R.TZ[i]*4.85],target=[R.X[i]+R.TX[i]*20,R.Y[i]+1.7,R.Z[i]+R.TZ[i]*20];cams.push({i,from,target,phase:[0,0,0,0],specimen:null})}}
}
if(map==='arena'){
 const rr=t.noroReview89,stats=t.norosan87;console.log('V135 tree triangles',stats.triangles,'total',tris);assert(stats.oldTrees134>120&&stats.meanHeight134>13&&stats.meanRadius134>.35,'mature forest');assert(stats.triangles<400000,'mobile tree mesh budget');assert(stats.heavyDirt134>1800&&stats.mudVertices134/stats.allRoadVertices134<.18,'localized dirt');
 for(const p of rr.dirt134.slice(0,7)){const q=a.noroDriveQuery88(t,p.x,p.z,-1,{});cams.push({from:[p.x-q.tx*4.3-q.lx*Math.sign(q.lat)*1.15,p.y+2.25,p.z-q.tz*4.3-q.lz*Math.sign(q.lat)*1.15],target:[p.x+q.tx*4,p.y+.18,p.z+q.tz*4],phase:[0,0,0,0],specimen:null})}
 for(const p of rr.trees134.slice(0,4)){const q=a.noroDriveQuery88(t,p.x,p.z,-1,{});cams.push({from:[q.cx,q.y+2.45,q.cz],target:[p.x,p.y+p.h*.46,p.z],phase:[0,0,0,0],specimen:null})}
}
if(map==='arena'){
 const sun=new THREE.Vector3(...a.ENV.arena.sunDir).normalize();
 for(const f of [.17,.43,.70]){const i=Math.floor(t.N*f),from=[t.X[i],t.Y[i]+2.3,t.Z[i]],target=[from[0]+sun.x*35,from[1]+sun.y*35,from[2]+sun.z*35];cams.push({from,target,phase:[0,0,0,0],specimen:null})}
 assert.equal(a.ENV.arena.sunset135,1);assert(a.ENV.arena.sunI<1.3&&a.ENV.arena.exp<.96);
}
if(map==='arena'&&process.env.NORO_REVIEW89&&t.noroReview89){
 const rr=t.noroReview89;
 for(const d of rr.damaged.filter(p=>p.anchor).slice(0,5)){cams.push({from:[d.x-d.dx*3+1.5,d.y+1.45,d.z-d.dz*3+1.5],target:[d.x+d.dx*.6,d.y-.05,d.z+d.dz*.6],phase:[0,0,0,0],specimen:null})}
 for(const v of rr.vines.slice(0,4)){cams.push({from:[v.x+v.dx*3.0,v.y-1.0,v.z+v.dz*3.0],target:[v.x,v.y-1.5,v.z],phase:[0,0,0,0],specimen:null})}
 const c=rr.tower;cams.push({from:[c.x+17,c.y-1.5,c.z+2],target:[c.x,c.y,c.z],phase:[0,0,0,0],specimen:null});
}
if(map==='arena'&&process.env.NORO_REVIEW90&&t.noroReview89){
 const rr=t.noroReview89;
 for(const site of rr.sites||[]){
  const p=t.query(site.x,site.z,-1,{}),y=a.noroSurface88(t,p.cx,p.cz);cams.push({from:[p.cx,y+2.25,p.cz],target:[site.x,site.y+(site.name.includes('Yuen')?12:2.5),site.z],phase:[0,0,0,0],specimen:null});
  if(site.name.includes('restaurant')||site.name.includes('Yuen')||site.name.includes('station')||site.name.includes('workshop')){const d=site.name.includes('Yuen')?42:14,dx=p.cx-site.x,dz=p.cz-site.z,m=Math.hypot(dx,dz)||1;cams.push({from:[site.x+dx/m*d,site.y+5,site.z+dz/m*d],target:[site.x,site.y+3,site.z],phase:[0,0,0,0],specimen:null})}
 }
 let maxOld=0,maxNew=0,poses=0;
 for(const R of t.noroRoutes88)for(const dir of [-1,1])for(let i=0;i<R.N;i+=2){
  const x=R.X[i],z=R.Z[i],y=a.noroSurface88(t,x,z),tx=x-R.TX[i]*dir*4.85,tz=z-R.TZ[i]*dir*4.85,old=t.query(tx,tz,i,{}).y+.8-y;
  const q=a.noroDriveQuery88(t,tx,tz,-1,{}),gy=a.offHeight42(t,q,tx,tz),h=Math.max(1.79,Math.min(2.25,gy+.46-y));maxOld=Math.max(maxOld,old);maxNew=Math.max(maxNew,h);poses++;
 }
 assert(maxNew<=2.25&&maxOld>3);console.log({actualTerrainCameraPoses:poses,maxOld,maxNew})
}
if(map==='arena'&&process.env.NORO_REVIEW91){
 for(const h of t.noroHoles88.slice(0,5)){const p=t.query(h.x,h.z,-1,{}),y=a.noroSurface88(t,h.x,h.z)+h.depth;
  cams.push({from:[h.x-p.tx*2.7+p.lx*.7,y+1.3,h.z-p.tz*2.7+p.lz*.7],target:[h.x,y-.06,h.z],phase:[0,0,0,0],specimen:null});
  cams.push({from:[h.x-p.tx*5.4,y+2.35,h.z-p.tz*5.4],target:[h.x+p.tx*4,y-.1,h.z+p.tz*4],phase:[0,0,0,0],specimen:null});
 }
 for(const p of t.noroReview89.ferns||[]){cams.push({from:[p.x+2,p.y+1.45,p.z+2.2],target:[p.x,p.y+.25,p.z],phase:[0,0,0,0],specimen:null})}
 // The actual built road has no triangle spanning a cut aperture. Cast
 // vertical rays through all 48 holes; nearby terrain remains below them.
 const roads=[];g.traverse(m=>{if(m.name?.startsWith('Permanent Norosan route '))roads.push(m)});
 const ray=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0);let inside=0,edge=0;
 for(const h of t.noroHoles88){
  for(const [x,z] of [[h.x,h.z],...h.poly91.map(v=>[(v[0]+h.x)/2,(v[1]+h.z)/2])]){
   ray.set(new THREE.Vector3(x,a.noroSurface88(t,x,z)+4,z),down);const hits=ray.intersectObjects(roads,false);
   assert(hits.length===0,'road masks a cut hole: '+x+','+z);inside++;
  }
  for(const e of h.edges91.slice(0,3)){
   const n=h.edges91.indexOf(e),p=h.poly91[n],q=h.poly91[(n+1)%h.poly91.length],x=(p[0]+q[0])/2-e.nx*.05,z=(p[1]+q[1])/2-e.nz*.05,near=a.noroDriveQuery88(t,x,z,-1,{});
   if(Math.abs(near.lat)>near.hw-.03)continue;
   ray.set(new THREE.Vector3(x,a.noroSurface88(t,x,z)+4,z),down);const hits=ray.intersectObjects(roads,false);
   assert(hits.length>0,'unintended missing asphalt beside a hole');edge++;
  }
 }
 console.log({actualHolesClear:inside,intactLipProbes:edge});
 console.log('V91',t.norosan87);
}
if(map==='arena'&&process.env.NORO_REVIEW92){
 for(const [k,f] of [[0,.09],[0,.32],[0,.61],[0,.84],[1,.55],[2,.62]]){
  const R=t.noroRoutes88[k],i=Math.floor(R.N*f),x=R.X[i]+R.LX[i]*1.6,z=R.Z[i]+R.LZ[i]*1.6,y=a.noroSurface88(t,x,z);
  cams.push({from:[x-R.TX[i]*3.6,y+2.1,z-R.TZ[i]*3.6],target:[x+R.TX[i]*9,y-.12,z+R.TZ[i]*9],phase:[0,0,0,0],specimen:null});
  cams.push({from:[x-R.TX[i]*.9,y+3.1,z-R.TZ[i]*.9],target:[x,y-.1,z],phase:[0,0,0,0],specimen:null});
 }
}
if(map==='touge'&&process.env.VERGE_REVIEW&&t.vergeStats81){
 for(const kind of [0,1,2]){
  const p=t.vergeStats81.positions.find(p=>p[4]===kind&&p[3]>1.4&&p[3]<3.2);
  if(p){const [x,y,z]=p;cams.push({from:[x+1.6,y+.94,z+1.7],target:[x,y+.22,z],phase:[0,0,0,0],specimen:null})}
 }
}
if(map==='touge'&&process.env.LEAF_REVIEW&&t.individualTrees83){
 for(const kind of [2,5,0]){
  const choices=t.individualTrees83.filter(p=>p.k===kind&&p.h>7&&p.h<17).sort((a,b)=>a.edge-b.edge),p=choices[Math.min(2,choices.length-1)];
  if(p){
   const i=Math.round(p.arc/t.ds)%t.N,from=[t.X[i]-t.TX[i]*4.85,t.Y[i]+2.5,t.Z[i]-t.TZ[i]*4.85];
   cams.push({from,target:[p.x,p.y+p.h*.58,p.z],phase:[0,0,0,0],specimen:null});
   const off=p.w*.30+1.6;cams.push({from:[p.x+off,p.y+p.h*.70,p.z+off*.65],target:[p.x,p.y+p.h*.65,p.z],phase:[0,0,0,0],specimen:null});
  }
 }
}
if(map==='touge'&&process.env.SLOPE_REVIEW){
 const selected=[150,267,351];for(const i of selected){const sd=-1,from=[t.X[i],t.Y[i]+2.4,t.Z[i]],d=t.HW[i]+17,x=t.X[i]+sd*t.LX[i]*d,z=t.Z[i]+sd*t.LZ[i]*d;cams.push({from,target:[x,t.floor42(x,z)+.6,z],phase:[0,0,0,0],specimen:null})}
}
const stat={norosan:t.norosan87,slope:t.slopeStats84?{...t.slopeStats84,positions:undefined}:null,env:a.ENV[map],map,forest:t.forestStats59,verge:t.vergeStats81?{plants:t.vergeStats81.plants,counts:t.vergeStats81.counts,triangles:t.vergeStats81.triangles}:null,broad:t.broadleafStats82?{...t.broadleafStats82,positions:undefined}:null,port:t.portStats65,city:t.cityStats65,sky:t.skylineStats65};
fs.writeFileSync(out+'/scene.json',JSON.stringify({batches,cams,stat,tris,skyShader:a.SKY_FS}));console.log({tris,cameras:cams.length,stat});
})().catch(e=>{console.error(e);process.exit(1)});
