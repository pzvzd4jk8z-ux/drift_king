// Standalone, read-only viewer for exactly the production Midnight LODs.
// No gameplay boot, source mesh generation, garage texture generation,
// tutorial, VK storage, post-processing, or loading other cars.
const $=id=>document.getElementById(id);
const mkCanvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// The game works in linear light (Three r147 does not auto-convert these hex colors).
const studioColor157=value=>new THREE.Color(value).convertSRGBToLinear();
const VK140={rawMax:24*1024*1024};let vkCodec140=null;
const glbAssets={};let porscheSource148=null;
const texturePromises155=new Map(),sourcePromises155=new Map();
function sourceMap155(id,index,normal=false){
 const key=id+':'+index+':'+normal;
 if(texturePromises155.has(key))return texturePromises155.get(key);
 const q=SPLIT155[id]?.images[index];
 if(!q)return Promise.reject(Error('Отсутствует исходная текстура '+key));
 const p=new Promise((resolve,reject)=>{
  const im=new Image();
  im.onload=()=>{
   const t=new THREE.Texture(im);t.encoding=normal?THREE.LinearEncoding:THREE.sRGBEncoding;t.flipY=false;
   t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.needsUpdate=true;resolve(t);
  };im.onerror=()=>reject(Error('Не удалось загрузить текстуру '+key));im.src=q.file;
 });
 texturePromises155.set(key,p);p.catch(()=>texturePromises155.delete(key));return p
}
// mnLoad153 calls this by the same name as the game. Here only the exact
// image bytes are fetched; no original GLB mesh is downloaded or parsed.
function glbLoadOne(id){
 if(sourcePromises155.has(id))return sourcePromises155.get(id);
 const p=(async()=>{
  if(id!=='p930'){glbAssets[id]={map:await sourceMap155(id,0)};return glbAssets[id]}
  const [rear,normal,mirror,front]=await Promise.all([sourceMap155(id,2),sourceMap155(id,4,true),sourceMap155(id,5),sourceMap155(id,0)]);
  porscheSource148=[{name:'rearLamp__6',material:{map:rear,normalMap:normal}},{name:'mirrorGlassR__8',material:{map:mirror}},{name:'frontCommon__1',material:{map:front}}];
  return porscheSource148
 })();
 sourcePromises155.set(id,p);p.catch(()=>sourcePromises155.delete(id));return p
}
// All NPC break93.z values are zero. The actual damage-only paths are
// inactive, so neutral 1x1 maps are sufficient and avoid 3 MB of downloads.
const neutral155=(rgb)=>{const t=new THREE.DataTexture(new Uint8Array([...rgb,255]),1,1);t.needsUpdate=true;return t};
const intactFracture155=neutral155([0,0,128]),intactFacet155=neutral155([128,128,0]);
function glassTexture93(){return intactFracture155}
function glassFacetTexture96(){return intactFacet155}
let dynEnvRT=null;

const MODEL155={p930:'Porsche 911 Turbo (930)',rx7:'Mazda RX-7 FD',supra:'Toyota Supra A80',r34:'Nissan Skyline GT-R R34'};
function chooseModel155(query){
 return Object.prototype.hasOwnProperty.call(MODEL155,query.get('model'))?query.get('model'):'p930'
}
async function bootMidnight155(){
 const query=new URLSearchParams(location.search),status=$('crewStatus155'),title=$('crewTitle155'),stage=$('stage155'),canvas=$('gl155'),
 buttons=[...document.querySelectorAll('[data-crew155]')],lodButton=$('crewLod155'),spinButton=$('crewSpin155'),wheelButton=$('crewWheel159');
 const back=new URL('./',location.href);back.searchParams.set('v','172');if(query.has('tutorial'))back.searchParams.set('tutorial',query.get('tutorial'));$('crewBack155').href=back.href;
 let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})}
 catch(e){stage.textContent='Для осмотра нужна поддержка WebGL. Открой ссылку в Safari или Chrome.';status.textContent='WebGL недоступен';return}
 renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
 const scene=new THREE.Scene();scene.background=studioColor157('#353943');
 const camera=new THREE.PerspectiveCamera(39,1,.04,60);
 const hemi=new THREE.HemisphereLight(studioColor157(0xdce9ff),studioColor157(0x6a6265),1.00);scene.add(hemi);
 const key=new THREE.DirectionalLight(studioColor157(0xfff3e7),1.60);key.position.set(4,7,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=key.shadow.camera.bottom=-4.5;key.shadow.camera.right=key.shadow.camera.top=4.5;key.shadow.camera.near=.1;key.shadow.camera.far=20;key.shadow.normalBias=.018;scene.add(key,key.target);
 const fill=new THREE.DirectionalLight(studioColor157(0xc0d9ff),.72);fill.position.set(-5,3,-4);scene.add(fill);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(50,50),new THREE.MeshStandardMaterial({color:studioColor157(0x555961),roughness:.94,metalness:0}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 // Compact static studio reflection, no garage environment or repeated
 // reflection render. Same PBR shaders and roughness/paint/optics as Wangan.
 const pmrem=new THREE.PMREMGenerator(renderer),envScene=new THREE.Scene();envScene.background=new THREE.Color(.045,.050,.064);
 const panel=(w,h,position,color)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(...color),side:THREE.DoubleSide}));m.position.set(...position);m.lookAt(0,.8,0);envScene.add(m)};
 // Subtle elongated softboxes instead of a giant near-white environment:
 // transparent glasses reflect a few natural highlights, not a solid white slab.
 panel(2.0,10,[-5,6,0],[1.55,1.62,1.76]);panel(1.7,9,[5,6,0],[1.48,1.53,1.64]);panel(5,1.5,[0,3,-7],[1.15,1.20,1.28]);panel(5,1.4,[0,4,7],[1.34,1.27,1.18]);
 // While the selected network fetch is ongoing, build the shared studio map.
 let yaw=.93,pitch=.23,dist=6.4,focusX=0,focusY=.7,focusZ=0,wheelFocus159=false,auto=false,far=query.get('lod')==='far',active=null,request=0,renderPending=false,last=0;
 let night171=query.get("night")==="1",brake171=false;
 const loaded=new Map(),inflight=new Map();
 const cameraUpdate=()=>{const cp=Math.cos(pitch);camera.position.set(focusX+Math.sin(yaw)*cp*dist,Math.max(.09,focusY+Math.sin(pitch)*dist),focusZ+Math.cos(yaw)*cp*dist);camera.lookAt(focusX,focusY,focusZ)};
 const render=now=>{renderPending=false;if(auto){yaw+=(Math.min(.05,(now-last)/1000)||0)*.35;schedule()}last=now;cameraUpdate();renderer.render(scene,camera)};
 const schedule=()=>{if(renderPending)return;renderPending=true;requestAnimationFrame(render)};
 const optics171=(draw=true)=>{if(active)mnSetOptics171(active.visual,night171?1:0,brake171?1:0,0);scene.background=studioColor157(night171?0x10131c:0x353943);hemi.intensity=night171?.38:1;key.intensity=night171?.48:1.6;fill.intensity=night171?.22:.72; $("crewNight171").setAttribute("aria-pressed",String(night171));$("crewBrake171").setAttribute("aria-pressed",String(brake171));if(draw)schedule()};
 const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=2*Math.atan(.3443*Math.max(1,1.30/camera.aspect))*180/Math.PI;camera.updateProjectionMatrix();schedule()};
 const stopSpin=()=>{auto=false;spinButton.setAttribute('aria-pressed','false')};
 const whole159=()=>{wheelFocus159=false;focusX=focusZ=0;wheelButton.setAttribute('aria-pressed','false')};
 const reset=(draw=true)=>{stopSpin();whole159();yaw=.93;pitch=.23;focusY=.70;dist=(active?CARS[active.id].L:4.4)*1.32;if(draw)schedule()};
 const focusWheel159=(draw=true)=>{if(!active)return;stopSpin();const w=active.visual.wheels.find(w=>w.front&&w.pivot.position.x>0)||active.visual.wheels[0];active.visual.root.updateMatrixWorld(true);const p=w.pivot.getWorldPosition(new THREE.Vector3()),side=Math.sign(p.x)||1;focusX=p.x+side*(w.mnRimWidth158||.24)*.46;focusY=p.y;focusZ=p.z;wheelFocus159=true;yaw=side*Math.PI/2-.16*side;pitch=.11;dist=clamp(w.R/(Math.tan(camera.fov*Math.PI/360)*Math.min(camera.aspect,1)*.66),.85,1.8);wheelButton.setAttribute('aria-pressed','true');if(draw)schedule()};
 const lod=(draw=true)=>{if(!active)return;const v=active.visual;v.mnFar153=far;for(const pair of Object.values(v.mnLOD153)){pair[0].visible=!far;pair[1].visible=far}lodButton.setAttribute('aria-pressed',String(far));lodButton.textContent=far?'Дальняя LOD':'Ближняя LOD';status.textContent=(far?v.mnStats153.far:v.mnStats153.near).toLocaleString('ru')+' треугольников · '+MN_WHEEL158[MN_CREW_WHEEL158[active.id]].name;renderer.shadowMap.needsUpdate=true;if(draw)schedule()};
 const environment=()=>{if(!dynEnvRT){dynEnvRT=pmrem.fromScene(envScene,.06,.1,30);scene.environment=dynEnvRT.texture}return dynEnvRT};
 const load=id=>{
  if(loaded.has(id))return Promise.resolve(loaded.get(id));
  if(inflight.has(id))return inflight.get(id);
  // Start exact texture requests and mesh payload in parallel, rather than
  // loading the full player GLB after downloading the NPC binary.
  glbLoadOne(id).catch(()=>{});
  const p=mnLoad153(MN146_PROFILES.find(x=>x.id===id)).then(v=>{v.root.visible=false;v.root.position.y=.12;scene.add(v.root);loaded.set(id,v);return v});
  environment();
  inflight.set(id,p);p.finally(()=>inflight.delete(id)).catch(()=>{});return p
 };
 async function select(id){
  const token=++request,keepWheel=wheelFocus159||(!active&&query.get('wheel')==='1');
  title.textContent=MODEL155[id];status.textContent='Загружаю только '+MODEL155[id]+'…';stage.hidden=false;stage.textContent='Загрузка модели…';
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.crew155===id));
  // Let the browser paint the selection and start download immediately.
  try{
   const v=await load(id);if(token!==request)return;
   if(active)active.visual.root.visible=false;active={id,visual:v};v.root.visible=true;optics171(false);
   reset(false);if(keepWheel)focusWheel159(false);lod(false);stage.textContent='Подготовка материалов…';
   await new Promise(resolve=>requestAnimationFrame(resolve));if(token!==request)return;
   cameraUpdate();renderer.render(scene,camera);stage.hidden=true;
  }catch(e){if(token!==request)return;console.error('Mid Night viewer',e);status.textContent='Ошибка загрузки. Нажми на автомобиль для повтора.';stage.textContent='Не удалось загрузить модель';stage.hidden=false;}
 }
 buttons.forEach(b=>b.onclick=()=>select(b.dataset.crew155));lodButton.onclick=()=>{far=!far;lod()};
 $('crewNight171').onclick=()=>{night171=!night171;optics171()};$('crewBrake171').onclick=()=>{brake171=!brake171;optics171()};$('crewFront155').onclick=()=>{reset(false);yaw=0;pitch=.12;schedule()};$('crewRear155').onclick=()=>{stopSpin();whole159();yaw=Math.PI-.30;pitch=.16;focusY=.64;dist=(active?CARS[active.id].L:4.4)*1.15;schedule()};
 // Real mounted front wheel: no alternate or decorative preview model.
 wheelButton.onclick=()=>{if(wheelFocus159)reset();else focusWheel159()};
 spinButton.onclick=()=>{if(wheelFocus159)reset(false);auto=!auto;spinButton.setAttribute('aria-pressed',String(auto));last=performance.now();schedule()};
 const gesture=gesture116({drag:(_m,dx,dy)=>{stopSpin();yaw-=dx*.008;if(wheelFocus159){const base=Math.sign(focusX)*Math.PI/2;yaw=clamp(yaw,base-.55,base+.55)}pitch=clamp(pitch+dy*.006,-.08,wheelFocus159?.58:1.30);schedule()},zoom:(_m,r)=>{if(Number.isFinite(r)&&r>0){dist=clamp(dist*r,wheelFocus159?.65:1.5,wheelFocus159?2.6:12);schedule()}},reset});
 const mode='garageOrbit';canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(gesture.begin(e.pointerId,e.clientX,e.clientY,e.timeStamp,mode)){e.preventDefault();try{canvas.setPointerCapture(e.pointerId)}catch{}}},{passive:false});
 canvas.addEventListener('pointermove',e=>{if(gesture.move(e.pointerId,e.clientX,e.clientY,mode))e.preventDefault()},{passive:false});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>gesture.end(e.pointerId,e.clientX,e.clientY,e.timeStamp,mode,type!=='pointerup'));
 canvas.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist*Math.exp(clamp(e.deltaY,-180,180)*.0017),wheelFocus159?.65:1.5,wheelFocus159?2.6:12);schedule()},{passive:false});
 addEventListener('resize',resize);addEventListener('blur',gesture.clear);document.addEventListener('visibilitychange',()=>{gesture.clear();if(document.hidden)stopSpin();else schedule()});
 resize();await select(chooseModel155(query))
}
