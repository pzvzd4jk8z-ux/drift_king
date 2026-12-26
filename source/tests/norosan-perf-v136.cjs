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
 '\n({Track,TRACKS,ENV,SKY_FS,FinalShader,asphaltPixels52,mineralPixels52,nearestLamps52,buildTrack,buildParking,buildWangan,buildGarage,updateParked52,forestLOD54,foliageMips59,forestWind60,updateForestWind60,patchTreeWind60,forestWindPhase60,forestLayout54,branchBuffer59,buildTree59,forestMesh59,getTrack:()=>track,getGroup:()=>trackGroup,noroSurface88,noroDriveQuery88,offHeight42})';
const a=vm.runInContext(code,ctx);

(async()=>{
const map=process.env.MAP||'parking';let t,g;if(map==='garage'){a.buildGarage();g=garage;t={};}else{a.buildTrack(map);t=a.getTrack();g=a.getGroup();if(t.cityPromise65)assert(await t.cityPromise65);if(t.forestPromise59)assert(await t.forestPromise59);if(t.boulderPromise64)assert(await t.boulderPromise64);if(t.parkedReady68)await t.parkedReady68;}await new Promise(r=>setTimeout(r,300));g.updateMatrixWorld(true);
const groups={};const camera=new THREE.PerspectiveCamera(60,1.9,.1,4000),frustum=new THREE.Frustum(),pv=new THREE.Matrix4(),counts=[],totals={mesh:0,tris:0},meshes=[];
g.traverse(m=>{if(!m.isMesh)return;const geom=m.geometry;if(!geom.boundingSphere)geom.computeBoundingSphere();const tris=(geom.index?.count||geom.attributes.position.count)/3*(m.isInstancedMesh?m.count:1);totals.mesh++;totals.tris+=tris;const name=(m.name||m.geometry.type).replace(/ \[cell[^\]]+\]/,'').replace(/ tile \d+$/,'');const group=groups[name]??={meshes:0,triangles:0,draws:0,visibleTris:0};group.meshes++;group.triangles+=tris;meshes.push({m,tris,group})});
for(const R of t.noroRoutes88)for(let i=0;i<R.N;i+=7)for(const dir of [-1,1]){
 camera.position.set(R.X[i]-dir*R.TX[i]*4.85,R.Y[i]+2.5,R.Z[i]-dir*R.TZ[i]*4.85);
 camera.lookAt(R.X[i]+dir*R.TX[i]*20,R.Y[i]+1.7,R.Z[i]+dir*R.TZ[i]*20);camera.updateMatrixWorld(true);
 pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(pv);
 let n=0,tris=0;for(const {m,tris:k,group} of meshes){if(m.frustumCulled&&!frustum.intersectsObject(m))continue;const calls=Array.isArray(m.material)?m.geometry.groups.length:1;n+=calls;tris+=k;group.draws+=calls;group.visibleTris+=k}counts.push({n,tris});
}
const summary=k=>{const a=counts.map(v=>v[k]).sort((a,b)=>a-b);return {avg:a.reduce((a,b)=>a+b,0)/a.length,p95:a[Math.floor(a.length*.95)],max:a.at(-1)}};
console.log(JSON.stringify({totals,poses:counts.length,draws:summary('n'),triangles:summary('tris'),stats:t.norosan87}));console.log(Object.entries(groups).sort((a,b)=>b[1].draws-a[1].draws).slice(0,20).map(([k,v])=>[k,v.meshes,Math.round(v.draws/counts.length),Math.round(v.visibleTris/counts.length)]))
})().catch(e=>{console.error(e);process.exit(1)});
