// Read-only inspection of the exact on-track NPC asset and both LODs.
const MN_VIEW154_NAMES={p930:'Porsche 911 Turbo (930)',rx7:'Mazda RX-7 FD',supra:'Toyota Supra A80',r34:'Nissan Skyline GT-R R34'};
async function bootMidnightPreview154(){
 const loaded=new Map(),panel=$('crewPreview154'),status=$('crewStatus154'),buttons=[...panel.querySelectorAll('[data-crew154]')];
 const showLOD=$('crewLod154'),rear=$('crewRear154'),spin=$('crewSpin154');
 let active=null,busy=false,far=false,last154=performance.now();
 const url=new URL(location.href);url.searchParams.delete('midnight');url.searchParams.delete('model');url.searchParams.delete('lod');url.searchParams.delete('porsche');$('crewBack154').href=url.href;
 document.body.classList.add('crewPreview154');panel.hidden=false;
 applyOpts();glassTexture93();glassFacetTexture96();buildGarage();enterGarage();
 const reset=()=>{Object.assign(gcam,{yaw:.93,pitch:.23,dist:(car?.def?.L||4.4)*1.48,fx:0,fy:.70,fz:0,outside:null,auto:false});spin.setAttribute('aria-pressed','false')};
 const updateLabels=()=>{
  const v=active?.visual;if(!v)return;
  for(const b of buttons){const on=b.dataset.crew154===active.id;b.setAttribute('aria-pressed',String(on));b.classList.toggle('on',on)}
  showLOD.setAttribute('aria-pressed',String(far));showLOD.textContent=far?'Дальняя LOD':'Ближняя LOD';
  $('crewTitle154').textContent=MN_VIEW154_NAMES[active.id];
  status.textContent=(far?v.mnStats153.far:v.mnStats153.near).toLocaleString('ru')+' треугольников · та же модель, что на Wangan';
 };
 const applyLOD=()=>{if(!active)return;const v=active.visual;v.mnFar153=far;for(const pair of Object.values(v.mnLOD153)){pair[0].visible=!far;pair[1].visible=far}updateLabels()};
 const select=async id=>{
  if(busy||!MN146_PROFILES.some(p=>p.id===id))return;busy=true;
  buttons.forEach(b=>b.disabled=true);status.textContent='Загрузка '+MN_VIEW154_NAMES[id]+'…';
  try{
   let v=loaded.get(id);
   if(!v){v=await mnLoad153(MN146_PROFILES.find(p=>p.id===id));v.root.position.set(GX,.12,GZ);v.root.visible=false;scene.add(v.root);loaded.set(id,v)}
   if(active)active.visual.root.visible=false;
   active={id,visual:v};v.root.visible=true;car={root:v.root,bodyG:v.bodyG,def:CARS[id],spots:[]};
   for(const u of v.mnBrake153||[])u.value=0;
   garageFootprint.value.set(car.def.W*.5,car.def.L*.48);
   v.wheels.forEach((w,i)=>garageTires.value[i].set(w.pivot.position.x,w.pivot.position.z));
   applyLOD();reset();probe64.active=false;shadow85.map=null;renderer.shadowMap.needsUpdate=true;
  }catch(e){console.error('Mid Night showroom',e);status.textContent='Не удалось загрузить модель. Нажми на автомобиль для повтора.'}
  finally{busy=false;buttons.forEach(b=>b.disabled=false)}
 };
 // This view never calls the garage's purchasing, tutorial, save, or race handlers.
 const mode='garageOrbit',gesture=gesture116({drag:(_mode,dx,dy)=>{gcam.auto=false;spin.setAttribute('aria-pressed','false');gcam.yaw-=dx*.008;gcam.pitch=clamp(gcam.pitch+dy*.006,-.08,1.30)},zoom:(_mode,r)=>{if(Number.isFinite(r)&&r>0)gcam.dist=clamp(gcam.dist*r,1.5,12)},reset});
 const cv=$('gl');cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(gesture.begin(e.pointerId,e.clientX,e.clientY,e.timeStamp,mode)){e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch{}}},{passive:false});
 cv.addEventListener('pointermove',e=>{if(gesture.move(e.pointerId,e.clientX,e.clientY,mode))e.preventDefault()},{passive:false});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(type,e=>gesture.end(e.pointerId,e.clientX,e.clientY,e.timeStamp,mode,type!=='pointerup'));
 cv.addEventListener('wheel',e=>{e.preventDefault();gcam.dist=clamp(gcam.dist*Math.exp(clamp(e.deltaY,-180,180)*.0017),1.5,12)},{passive:false});
 addEventListener('blur',gesture.clear);document.addEventListener('visibilitychange',gesture.clear);
 for(const b of buttons)b.onclick=()=>select(b.dataset.crew154);
 showLOD.onclick=()=>{far=!far;applyLOD()};
 rear.onclick=()=>{gcam.auto=false;spin.setAttribute('aria-pressed','false');Object.assign(gcam,{yaw:Math.PI-.30,pitch:.16,dist:(car?.def?.L||4.4)*1.25,fy:.64})};
 $('crewFront154').onclick=reset;
 spin.onclick=()=>{gcam.auto=!gcam.auto;spin.setAttribute('aria-pressed',String(gcam.auto))};
 const startId=MN146_PROFILES.some(p=>p.id===QS.get('model'))?QS.get('model'):'p930';far=QS.get('lod')==='far';
 await select(startId);
 $('loading')?.remove();
 function frame154(now){
  requestAnimationFrame(frame154);const dt=clamp((now-last154)/1000,0,.05);last154=now;
  if(!active)return;
  updateCamera(dt);updateLights();const reflection=updateReflection64(now);
  finalPass.uniforms.time.value=(now*.001)%10;finalPass.uniforms.tl.value=(now*.001)%3600;
  renderer.shadowMap.needsUpdate=shadowDue85(now,reflection);
  composer.render();
 }
 requestAnimationFrame(frame154);
}
