/* All four real track builders, garage and local light selection; actual production car mesh binaries. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js');
const resultDir=process.env.OUT;if(!resultDir)throw new Error('Set OUT to the preview output directory');
const fixtures=path.join(resultDir,'fixtures');fs.mkdirSync(fixtures,{recursive:true});
for(const f of []){
 const output=path.join(fixtures,path.basename(f)+'.rgba');
 require('child_process').execFileSync('python',['-c','from PIL import Image; import sys; open(sys.argv[2], "wb").write(Image.open(sys.argv[1]).convert("RGBA").tobytes())',path.join(root,f),output])
}
const s=fs.readFileSync(process.env.INDEX||root+'/index.html','utf8');
const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
function chunk(a,b){const x=s.indexOf(a),y=s.indexOf(b,x+a.length);assert(x>=0&&y>x,[a,b]);return s.slice(x,y)}
function mkCanvas(w,h){let drawn;return {width:w,height:h,getContext(){const noop=()=>{},grad={addColorStop:noop};return new Proxy({drawImage:(img)=>{drawn=img},createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:drawn?.file&&fs.existsSync(path.join(fixtures,path.basename(drawn.file)+'.rgba'))?new Uint8Array(fs.readFileSync(path.join(fixtures,path.basename(drawn.file)+'.rgba'))):new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const scene=new THREE.Scene(),garage=new THREE.Group();scene.add(garage);
THREE.TextureLoader.prototype.loadAsync=async(file)=>{assert(fs.existsSync(path.join(root,file)),file);return new THREE.Texture({file:path.join(root,file),width:512,height:512})};
const ctx={THREE,console,MOB:true,C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas,renderer:{capabilities:{getMaxAnisotropy:()=>8}},state:'menu',terrainH:null,traffic:null,trafView:null,trafDens:1,tunF:0,applyEnv:()=>{},buildMini:()=>{},makeTrafficView:()=>({update(){}}),scene,garage,garageFootprint:{value:new THREE.Vector2()},garageTires:{value:Array.from({length:4},()=>new THREE.Vector2())},brn:s=>s,Image:class {set src(p){assert(fs.existsSync(path.join(root,p)),p);this.file=path.join(root,p);this.width=this.height=p.endsWith('.png')?fs.readFileSync(path.join(root,p)).readUInt32BE(16):512;if(this.onload)this.onload()}},fetch:async(file)=>{const b=fs.readFileSync(path.join(root,file));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}};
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
 '\n({Track,TRACKS,ENV,SKY_FS,FinalShader,asphaltPixels52,mineralPixels52,nearestLamps52,buildTrack,buildParking,buildWangan,buildGarage,updateParked52,forestLOD54,foliageMips59,forestWind60,updateForestWind60,patchTreeWind60,forestWindPhase60,forestLayout54,branchBuffer59,buildTree59,forestMesh59,getTrack:()=>track,getGroup:()=>trackGroup})';
const a=vm.runInContext(code,ctx);

(async()=>{
const map=process.env.MAP||'parking';a.buildTrack(map);const t=a.getTrack(),g=a.getGroup();if(t.cityPromise65)assert(await t.cityPromise65);await new Promise(r=>setTimeout(r,350));g.updateMatrixWorld(true);
const out=process.env.OUT;assert(out);fs.mkdirSync(out,{recursive:true});let idx=0;const batches=[],texMap=new Map();
function tex(tex){if(!tex)return null;if(texMap.has(tex))return texMap.get(tex);let o=null;if(tex.image.file)o={file:tex.image.file,flip:tex.flipY,clampS:tex.wrapS===THREE.ClampToEdgeWrapping};else if(tex.image.data){const file=out+'/tex'+texMap.size+'.raw';fs.writeFileSync(file,Buffer.from(tex.image.data));o={file,w:tex.image.width,h:tex.image.height,flip:tex.flipY,clampS:tex.wrapS===THREE.ClampToEdgeWrapping};if(tex.mipmaps.length)o.mips=tex.mipmaps.map((m,i)=>{const file2=out+'/tex'+texMap.size+'-mip'+i+'.raw';fs.writeFileSync(file2,Buffer.from(m.data));return {file:file2,w:m.width,h:m.height}})}texMap.set(tex,o);return o}
let tris=0;
function exportMesh(m,specimen=null,woodOnly=false){
 if(!m.isMesh||!m.geometry?.attributes.position||Array.isArray(m.material)||m.material.transparent)return;const geo=m.geometry,p=geo.attributes.position,n=geo.attributes.normal,u=geo.attributes.uv,c=geo.attributes.color,wind=geo.attributes.treeWind60,material=m.material,mi=new THREE.Matrix4(),normal=new THREE.Matrix3(),v=new THREE.Vector3(),nv=new THREE.Vector3(),color=new THREE.Color(),b=[],indices=geo.index?.array||Uint32Array.from({length:p.count},(_,i)=>i);
 if(!n)geo.computeVertexNormals();const norms=geo.attributes.normal;
 for(let j=0;j<(m.isInstancedMesh?m.count:1);j++){
  if(m.isInstancedMesh){m.getMatrixAt(j,mi);mi.premultiply(m.matrixWorld);if(m.instanceColor)m.getColorAt(j,color);else color.setRGB(1,1,1)}else{mi.copy(m.matrixWorld);color.setRGB(1,1,1)}normal.getNormalMatrix(mi);
  for(const i of indices){v.fromBufferAttribute(p,i).applyMatrix4(mi);nv.fromBufferAttribute(norms,i).applyMatrix3(normal).normalize();b.push(v.x,v.y,v.z,nv.x,nv.y,nv.z,u?u.getX(i)*(material.map?.repeat.x||1):0,u?u.getY(i)*(material.map?.repeat.y||1):0,(c?c.getX(i):1)*color.r,(c?c.getY(i):1)*color.g,(c?c.getZ(i):1)*color.b,...(wind?[wind.array[i*4]/127,wind.array[i*4+1]/127,wind.array[i*4+2]/127,wind.array[i*4+3]/127]:[0,0,0,0]))}
 }
 const file=out+'/m'+(idx++)+'.bin';fs.writeFileSync(file,Buffer.from(new Float32Array(b).buffer));tris+=b.length/45;
 batches.push({file,count:b.length/15,name:m.name||m.geometry.type,basic:material.isMeshBasicMaterial,alpha:material.alphaTest||0,map:tex(material.map),normal:tex(material.normalMap),color:material.color?.toArray()||[1,1,1],emit:tex(material.emissiveMap),emitColor:material.emissive?.toArray()||[0,0,0],emitPower:material.emissiveIntensity||0,front:material.side===THREE.FrontSide,id:m.id,parent:m.parent?.id,specimen,woodOnly})
}
g.traverse(m=>exportMesh(m));
const cams=[];
const pick=map==='parking'?[t.start.idx,Math.floor(t.N*.10),Math.floor(t.N*.28),Math.floor(t.N*.46),Math.floor(t.N*.62),Math.floor(t.N*.79),Math.floor(t.N*.90)]:[t.start.idx,Math.floor(t.N*.12),Math.floor(t.N*.24),Math.floor(t.N*.40),Math.floor(t.N*.54),Math.floor(t.N*.68),Math.floor(t.N*.83),Math.floor(t.N*.94)];
for(const i of pick){const from=[t.X[i]-t.TX[i]*4.85,t.Y[i]+2.2,t.Z[i]-t.TZ[i]*4.85],target=[t.X[i]+t.TX[i]*22,t.Y[i]+1.4,t.Z[i]+t.TZ[i]*22];cams.push({i,from,target,phase:[0,0,0,0],specimen:null})}
if(map==='parking'){
 for(const [dx,dz] of [[0,1],[0,-1],[1,0],[-1,0]])cams.push({i:0,from:[-25,30,0],target:[-25+dx*600,32,dz*600],phase:[0,0,0,0],specimen:null})
}
const stat={map,port:t.portStats65,city:t.cityStats65,sky:t.skylineStats65};
fs.writeFileSync(out+'/scene.json',JSON.stringify({batches,cams,stat,tris}));console.log({tris,cameras:cams.length,stat});
})().catch(e=>{console.error(e);process.exit(1)});
