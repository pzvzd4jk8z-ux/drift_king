/* All four real track builders, garage and local light selection; actual production car mesh binaries. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js');
const s=fs.readFileSync(root+'/index.html','utf8');
const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
function chunk(a,b){const x=s.indexOf(a),y=s.indexOf(b,x+a.length);assert(x>=0&&y>x,[a,b]);return s.slice(x,y)}
function mkCanvas(w,h){return {width:w,height:h,getContext(){const noop=()=>{},grad={addColorStop:noop};return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const scene=new THREE.Scene(),garage=new THREE.Group();scene.add(garage);
THREE.TextureLoader.prototype.loadAsync=async(file)=>{assert(fs.existsSync(path.join(root,file)),file);return new THREE.Texture()};
let forestFrames83=0;
const ctx={THREE,console,performance,setTimeout,clearTimeout,requestAnimationFrame:cb=>setImmediate(()=>{forestFrames83++;cb(performance.now())}),MOB:true,C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas,renderer:{capabilities:{getMaxAnisotropy:()=>8}},state:'menu',terrainH:null,traffic:null,trafView:null,trafDens:1,tunF:0,applyEnv:()=>{},buildMini:()=>{},makeTrafficView:()=>({update(){}}),scene,garage,garageFootprint:{value:new THREE.Vector2()},garageTires:{value:Array.from({length:4},()=>new THREE.Vector2())},brn:s=>s,Image:class {set src(p){assert(fs.existsSync(path.join(root,p)),p);this.file=path.join(root,p);this.width=this.height=16;if(this.onload)this.onload()}},fetch:async(file)=>{const b=fs.readFileSync(path.join(root,file));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}}};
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
 '\n({Track,TRACKS,ENV,SKY_FS,FinalShader,asphaltPixels52,mineralPixels52,nearestLamps52,buildTrack,buildParking,buildWangan,buildGarage,updateParked52,forestLOD54,foliageMips59,forestWind60,updateForestWind60,patchTreeWind60,forestWindPhase60,getTrack:()=>track,getGroup:()=>trackGroup})';
const a=vm.runInContext(code,ctx);
(async()=>{
 for(const kind of ['touge','arena']){
 const p=a.asphaltPixels52(kind),q=a.asphaltPixels52(kind);assert(Buffer.from(p.data).equals(Buffer.from(q.data)));let max=0,avg=0,n=0;
 for(let y=1;y<511;y++)for(let x=28;x<484;x++){if(Math.abs(x-256)<8)continue;const d=Math.abs(p.data[(y*512+x)*4]-p.data[(y*512+x+1)*4]);max=Math.max(max,d);avg+=d;n++}assert(avg/n<1&&max<=3,`${kind} grain ${avg/n} ${max}`);console.log(kind,'asphalt', (avg/n).toFixed(3),'max',max)}
 for(const id of ['touge','arena','parking','wangan']){
  a.buildTrack(id);const t=a.getTrack(),g=a.getGroup();assert(t.start&&g.children.length>5,id);
  if(id==='touge'){
   assert(t.rails42&&t.trunks42.size>0);assert(await t.forestPromise59,'forest textures ready before driving');
   const verge=t.vergeStats81;assert(verge.plants>=1500&&verge.plants<=1800&&verge.counts[0]+verge.counts[3]>=300&&verge.counts[1]>=180&&verge.counts[2]>=950);assert(verge.triangles<=40000,JSON.stringify({plants:verge.plants,triangles:verge.triangles}));assert(t.forestGroundTiles54.length<=50,'no extra undergrowth draw-call grid');
   const cover=new Set(),vq={};for(const [x,y,z,edge,kind] of verge.positions){t.query(x,z,-1,vq);assert(Math.abs(vq.lat)-vq.hw>=.98);assert(Number.isFinite(y)&&y>=t.floor42(x,z)-.0201);cover.add(Math.floor(vq.s/t.len*32));assert(kind>=0&&kind<=3)}
   assert(cover.size>=30,'plants should be distributed along whole route');
   console.log('V81 verge',verge.plants,verge.counts,verge.triangles,'additional static triangles',t.forestGroundTiles54.length,'existing tiles',cover.size,'route sections');
   const broad=t.broadleafStats82;assert.equal(broad.base,verge.counts[0]+verge.counts[1]+verge.counts[3]);assert.equal(broad.total,6*broad.base);assert.equal(broad.count,broad.target);assert(broad.triangles<=36000&&broad.tiles===t.forestGroundTiles54.length&&broad.tiles===48);const broadCover=new Set();
   for(const [x,y,z,edge,kind] of broad.positions){t.query(x,z,-1,vq);assert(Math.abs(vq.lat)-vq.hw>=1&&y>=t.floor42(x,z)-.0201&&[0,1,3].includes(kind));broadCover.add(Math.floor(vq.s/t.len*32))}
   assert.equal(broadCover.size,32);console.log('V82 broadleaf',broad.base,'->',broad.total,'plants',broad.triangles,'additional static triangles',broad.tiles,'same draw batches');
   const slope=t.slopeStats84;console.log('V84 slope',JSON.stringify({...slope,positions:undefined}));assert(slope.count>=13400&&slope.count<=13900&&slope.lowCover>=4900&&slope.sectors===32&&slope.bands.every(n=>n>500)&&slope.uphill>900&&slope.steep>850&&slope.triangles<38000&&slope.tiles===broad.tiles);
   for(const [x,y,z,edge,kind] of slope.positions){t.query(x,z,-1,vq);assert(Math.abs(vq.lat)-vq.hw>=1.99&&y>=t.floor42(x,z)-.026&&kind>=0&&kind<=3)}
   assert(forestFrames83>=2,'actual tree creation must yield between paint frames');const regions83=new Set(t.individualTrees83.map(p=>Math.floor(p.arc/t.len*32)));assert(regions83.size>=29,'detailed trees distributed around the lap');const st=t.forestStats59;assert(st.single83>120000&&st.curved83>10000);assert(st.trees===t.forestStats54.trees&&st.billboards===0&&st.swaps===0);assert(st.roadDetail>300&&st.middle>500&&st.distant>900);assert(st.triangles<680000&&st.individualTrees83>=135&&st.blades83>160000,JSON.stringify(st));
   const treeMeshes=[...t.forestTiles59.flatMap(c=>[c.wood,c.leaf]).filter(Boolean),...t.individualLeafTiles83],windMeshes=[...treeMeshes,...t.forestGroundTiles54],crypto=require('crypto');
   let windBytes=0;for(const m of windMeshes){const at=m.geometry.attributes.treeWind60;assert(at?.array?.constructor?.name==='Int8Array'&&at.normalized&&at.itemSize===4&&at.count===m.geometry.attributes.position.count);windBytes+=at.array.byteLength;if(m.castShadow){assert(m.customDepthMaterial&&m.customDepthMaterial.map===m.material.map);const sh={uniforms:{},vertexShader:THREE.ShaderLib.depth.vertexShader};m.customDepthMaterial.onBeforeCompile(sh);assert(sh.uniforms.uForestWind60===a.forestWind60&&sh.vertexShader.includes('dot(treeWind60.xy,uForestWind60.xy)'))}}
   let actualBytes85=0,oldBytes85=0,maxColor85=0;
   for(const m of windMeshes){
    const g=m.geometry,uv=g.attributes.uv,c=g.attributes.color,n=g.attributes.position.count;
    assert(c.array.constructor.name==='Uint8Array'&&c.normalized&&m.material.color.r===2);
    assert(g.userData.colorMax85<=2, 'no vertex tint clipping: '+g.userData.colorMax85);maxColor85=Math.max(maxColor85,g.userData.colorMax85);
    if(m.material.isMeshBasicMaterial)assert(uv.normalized&&uv.array.constructor.name==='Uint16Array');else assert(uv.array.constructor.name==='Float32Array');
    actualBytes85+=uv.array.byteLength+c.array.byteLength;oldBytes85+=n*(m.name==='Individual tree leaves V83'?4:8)+n*12
   }
   assert(actualBytes85<oldBytes85*.53);console.log('V85 static forest UV/color',oldBytes85,'->',actualBytes85,'bytes; max original tint',maxColor85);
   console.log('V60 packed wind bytes',windBytes,'with shared depth deformation');
   const hash=()=>{const h=crypto.createHash('sha256');for(const m of treeMeshes){h.update(Buffer.from(m.geometry.attributes.position.array.buffer));h.update(Buffer.from(m.geometry.index.array.buffer));h.update(JSON.stringify([m.visible,m.matrix.elements]))}return h.digest('hex')};const before=hash();
   const cam=new THREE.PerspectiveCamera(64,844/390,.1,4000),frustum=new THREE.Frustum();let max=0,avg=0,ct=0,drawCalls=0,maxGround=0,avgGround=0,groundDraw=0;
   g.updateMatrixWorld(true);
   for(let i=0;i<t.N;i++){ // complete lap, tracking moving camera and different viewing directions
    for(const dir of [1,-1]){
     cam.position.set(t.X[i]-t.TX[i]*4.85*dir,t.Y[i]+1.79,t.Z[i]-t.TZ[i]*4.85*dir);cam.lookAt(t.X[i]+t.TX[i]*3.5*dir,t.Y[i]+1,t.Z[i]+t.TZ[i]*3.5*dir);cam.updateMatrixWorld(true);a.forestLOD54(t,cam.position,true);a.updateForestWind60(1/60);
     frustum.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
     let tris=0,dc=0;for(const m of treeMeshes)if(frustum.intersectsObject(m)){tris+=m.geometry.index.count/3;dc++}max=Math.max(max,tris);drawCalls=Math.max(drawCalls,dc);avg+=tris;ct++;let gt=0,gd=0;for(const m of t.forestGroundTiles54)if(frustum.intersectsObject(m)){gt+=m.geometry.index.count/3;gd++}maxGround=Math.max(maxGround,gt);avgGround+=gt;groundDraw=Math.max(groundDraw,gd);
    }
   }
   console.log('V84 ground frustum',maxGround,Math.round(avgGround/ct),groundDraw);assert(maxGround<90000&&avgGround/ct<55000&&groundDraw<=48);console.log('V61 visibility budget preview',st.triangles,max,Math.round(avg/ct),drawCalls);assert(max<390000&&avg/ct<235000&&drawCalls<150,'mobile forest frustum budget');assert.equal(hash(),before,'tree geometry, visibility and transforms must stay fixed during motion');assert(windMeshes.every(m=>m.geometry.attributes.treeWind60.version===0&&m.geometry.attributes.position.version===0),'no CPU vertex buffer updates');assert(treeMeshes.every(m=>m.visible&&!m.matrixAutoUpdate));assert(!g.children.some(m=>m.name==='wild forest canopy'||m.name==='far tree atlas LOD'));
   console.log('V59 fixed trees:',st,'route views',ct,'max visible triangles',max,'mean',Math.round(avg/ct),'max tree draw calls',drawCalls);
   assert(await t.boulderPromise64&&t.boulderReady64,'small boulder texture settled');
   assert(!g.children.some(m=>/volcanic cut rock|bedrock seam|rock crest|moss-covered masonry/i.test(m.name)),'all cliff and masonry geometry removed');
   const boulders=g.children.filter(m=>m.name==='Sparse isolated scanned boulders'),rock=t.boulderStats64;
   assert(boulders.length===1&&rock.count>=8&&rock.count<=16&&rock.triangles<=16*86&&boulders[0].geometry.index.count/3===rock.triangles);
   const p=boulders[0].geometry.attributes.position,q={};let min=Infinity;
   for(let i=0;i<p.count;i++){t.query(p.getX(i),p.getZ(i),-1,q);min=Math.min(min,Math.abs(q.lat)-q.hw)}
   assert(min>1.3,'boulders remain well beyond driveable road');assert(!boulders[0].castShadow&&!boulders[0].material.normalMap);
   for(let i=0;i<rock.positions.length;i++)for(let j=0;j<i;j++){const a=rock.positions[i],b=rock.positions[j];assert(Math.hypot(a[0]-b[0],a[1]-b[1])>=9,'no continuous rock clusters')}
   const caster=treeMeshes.filter(m=>m.castShadow),shadowTris=caster.reduce((a,m)=>a+m.geometry.index.count/3,0);
   assert(t.forestTiles59.every(c=>!c.leaf||!c.leaf.castShadow&&c.leaf.visible)&&t.individualLeafTiles83.every(c=>!c.castShadow&&c.visible),'mobile alpha leaf shadow pass disabled, original crowns visible');
   console.log('V64',rock.count,'isolated boulders',rock.triangles,'triangles, road clearance',min,'mobile shadow tree geometry',shadowTris,'triangles',caster.length,'caster batches');

  }
  if(id==='arena'){assert(g.children.some(m=>m.geometry?.type==='RingGeometry'),'scoring markers retained')}
  if(id==='parking'){
   assert(await t.cityPromise65&&t.cityReady65);assert(t.portStats65.count>=250&&t.portStats65.quays>=8&&t.portStats65.warehouses>=15&&t.portStats65.triangles<8000&&t.portStats65.extraTriangles<20000);
   assert(g.children.some(m=>m.name==='Port Ro-Ro ship hull'&&m.geometry.index.count>50));assert(g.children.some(m=>m.name==='Curved waterfront sail hotel'));console.log('V65 port stats',t.portStats65);
   await new Promise(r=>setTimeout(r,200));assert(t.parkedCells52?.length>5,'real parked models not built');let ct=0;for(const c of t.parkedCells52)for(const m of c.group.children)if(m.material?.isMeshPhysicalMaterial)ct+=m.count;assert(ct>25,'parked model count '+ct);console.log('real parked models:',ct,'cells',t.parkedCells52.length);
   a.updateParked52({x:t.start.x,y:t.start.y,z:t.start.z},t);assert(t.parkedCells52.some(c=>!c.group.visible));assert(t.visualLights52.length>20);
   const nearest=a.nearestLamps52([{x:0,y:1,z:0},{x:1,y:4,z:0},{x:0,y:11,z:0}],{x:0,y:0,z:0},'parking');assert(nearest.length===1&&nearest[0].y===4);
  }
  if(id==='wangan'){assert(t.visualLights52.length>10);assert(await t.cityPromise65&&t.cityReady65&&t.cityStats65.count>500&&t.cityStats65.triangles<29000&&t.skylineStats65.count>=100);
   const facade=g.children.filter(m=>m.name.startsWith('Wangan urban districts façade'));assert(facade.length===4&&facade.every(m=>m.material.side===THREE.FrontSide&&m.material.map&&m.material.emissiveMap));
   for(const m of facade){const p=m.geometry.attributes.position,n=m.geometry.attributes.normal,ix=m.geometry.index.array;const A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),N=new THREE.Vector3();for(let i=0;i<ix.length;i+=3){A.fromBufferAttribute(p,ix[i]);B.fromBufferAttribute(p,ix[i+1]);C.fromBufferAttribute(p,ix[i+2]);N.fromBufferAttribute(n,ix[i]);assert(B.sub(A).cross(C.sub(A)).dot(N)>0,'outward building triangle winding')}}
   console.log('V65 Wangan facade and skyline',t.cityStats65,t.skylineStats65);
  }
  console.log(id,'actual scene builder',g.children.length,'children, start',t.start.idx);
 }
 a.buildGarage();assert(garage.children.length>=5);assert(garage.children.some(o=>o.material?.map?.isCanvasTexture));let standard=0;garage.traverse(o=>{if(o.material?.isMeshStandardMaterial)standard++});assert(standard>12);console.log('garage PBR surfaces',standard);
 for(const [id,p] of Object.entries(a.ENV)){assert(p.vig<=.15&&p.bloom<=.32,id);assert(p.exp>.80&&p.exp<1.4,id)}
 if(process.env.DRIFT_SHADER_TEST_DIR){const d=process.env.DRIFT_SHADER_TEST_DIR;fs.writeFileSync(path.join(d,'final52.json'),JSON.stringify(a.FinalShader));fs.writeFileSync(path.join(d,'sky52.glsl'),a.SKY_FS);for(const n of ['touge','arena'])fs.writeFileSync(path.join(d,n+'52.rgba'),a.asphaltPixels52(n).data)}
 console.log('V52 all locations + native resolution retained');
})().catch(e=>{console.error(e);process.exit(1)});
