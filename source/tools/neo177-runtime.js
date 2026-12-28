// Neo Project — loaded exact V6 model assets, retained originals, lighter NPC copies.
var neoAssets177={},neoLoads177={},neoManifest177=null,neoImages177=new Map();
function neoID177(id){return id==='neo_blue'}
function neoVariant177(id){return id==='neo_blue'||id==='blue'?'blue':'red'}
async function neoLoad177(id){
 const v=neoVariant177(id);if(neoAssets177[v])return neoAssets177[v];if(neoLoads177[v])return neoLoads177[v];
 neoLoads177[v]=(async()=>{
  initGlb77();neoManifest177??=fetch('neo177/manifest.json?v=184').then(r=>{if(!r.ok)throw Error('Neo manifest '+r.status);return r.json()});
  const cfg=(await neoManifest177)[v];
  const imagePromises=cfg.images.map(async im=>{if(!neoImages177.has(im.file))neoImages177.set(im.file,fetch('neo177/'+im.file).then(r=>{if(!r.ok)throw Error('Neo texture '+r.status);return r.arrayBuffer()}).then(b=>new Uint8Array(b)));return [im,await neoImages177.get(im.file)]});
  const raw=await fetch('neo177/'+cfg.file+'?v=184').then(r=>{if(!r.ok)throw Error('Neo model '+r.status);return r.arrayBuffer()}).then(b=>vkGzip140(new Uint8Array(b),true,5*1024*1024));
  if(raw.length!==cfg.size)throw Error('Neo model size');
  for(const [im,bytes] of await Promise.all(imagePromises)){if(bytes.length!==im.size)throw Error('Neo image size');raw.set(bytes,im.offset)}
  const out=await new Promise((ok,fail)=>glbLD.parse(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'',ok,fail));const root=out.scene;
  if(!root.getObjectByName('BODY_|_Z33_BellusMare_outer_shell')||['FR','FL','RR','RL'].some(k=>!root.getObjectByName('Wheel_'+k)))throw Error('Neo model incomplete');
  neoAssets177[v]=root;return root
 })().catch(e=>{delete neoLoads177[v];neoManifest177=null;neoImages177.clear();throw e});return neoLoads177[v]
}
function neoCoat202(m){
 const T=THREE;
 const p=m.isMeshPhysicalMaterial?m:new T.MeshPhysicalMaterial();
 if(p!==m){T.MeshStandardMaterial.prototype.copy.call(p,m);p.defines={STANDARD:'',PHYSICAL:''};m.dispose()}
 p.roughness=.20;p.metalness=.40;p.clearcoat=1;p.clearcoatRoughness=.028;p.ior=1.51;p.reflectivity=.62;
 p.envMap=dynEnvRT.texture;p.envMapIntensity=1.46;p.userData.paintFinish202={value:0};
 p.onBeforeCompile=sh=>{
  sh.uniforms.uFinish202=p.userData.paintFinish202;sh.uniforms.dkShowroom=finalPass.uniforms.showroom;
  sh.fragmentShader=sh.fragmentShader
    .replace('#include <common>','#include <common>\nuniform float uFinish202;uniform float dkShowroom;\n'+AUTO_GLSL_COMMON)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=dkPaintR202(diffuseColor.rgb,uFinish202);')
    .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=dkPaintM202(diffuseColor.rgb,uFinish202);')
    .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
       float ndv202=clamp(abs(dot(normalize(geometryNormal),normalize(vViewPosition))),0.,1.);float flop202=pow(1.-ndv202,2.6);
       material.diffuseColor*=mix(.95,1.06,flop202);
       material.specularColor=clamp(material.specularColor+diffuseColor.rgb*.10*flop202,0.,1.);
       #ifdef USE_CLEARCOAT
         material.clearcoat*=dkCoat202(uFinish202);
         material.clearcoatRoughness=dkCoatR202(uFinish202);
       #endif`)
    .replace('#include <output_fragment>','float flankWeight22=0.;float coatWeightDK=1.;'+lacquerLight+'\n#include <output_fragment>');
 };
 p.customProgramCacheKey=()=> 'dk202-native-paint';p.needsUpdate=true;return p;
}
function neoClone177(src){
 const materials=new Map(),textures=new Map(),root=src.clone(true);const T=THREE;
 const cloneTex=t=>{if(!t)return t;if(!textures.has(t)){const n=t.clone();n.needsUpdate=true;textures.set(t,n)}return textures.get(t)};
 const cloneMat=m=>{if(materials.has(m))return materials.get(m);let n=m.clone();for(const k of ['map','normalMap','roughnessMap','metalnessMap','emissiveMap','aoMap','alphaMap'])if(n[k])n[k]=cloneTex(n[k]);if('envMap'in n){n.envMap=dynEnvRT.texture;n.envMapIntensity=/BellusMare|chrome|WORK/.test(n.name)?1.05:.65}if(/^BellusMare (?:\| )(?:red|blue)$|^BellusMare___(?:red|blue)$/.test(n.name))n=neoCoat202(n);materials.set(m,n);return n};
 root.traverse(o=>{if(o.isMesh){o.geometry=o.geometry.clone();o.material=Array.isArray(o.material)?o.material.map(cloneMat):cloneMat(o.material);o.castShadow=!o.material.transparent;o.receiveShadow=true;}});
 root.updateMatrixWorld(true);return root
}
function neoNodeLabel177(o){return (o.name||'').replace(/_\d+$/,'')}
function neoWheelNode177(root,code){const p=root.getObjectByName('Wheel_'+code),spin=root.getObjectByName('RimSpin_'+code),brake=root.getObjectByName('BrakeCarrier_'+code);return {p,spin,brake}}
function neoSetLight177(root){
 const front=[],rear=[];
 root.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;const m=o.material,n=o.name||'';
  if(n.includes('single_HID_convex')||n.includes('single HID convex')){const mat=m.clone();mat.emissive=new THREE.Color(0xc8dfff).convertSRGBToLinear();mat.emissiveIntensity=.0;o.material=mat;front.push(mat)}
  if(/Optics.*tail.*mapped.*reflector/.test(n)){const mat=m.clone();mat.emissive=new THREE.Color(0xdc1207).convertSRGBToLinear();mat.emissiveIntensity=.07;mat.emissiveMap=mat.map;o.material=mat;rear.push(mat)}
 });
 return {front,rear}
}
function neoPaint177(c,cust){
 const body=C(cust.body),v=neoVariant177(c.def.id),defaulted=cust.body===c.def.defColor;
 for(const m of c.neoPaint177||[]){if(defaulted&&m.userData.neoRestColor177)m.color.copy(m.userData.neoRestColor177);else m.color.copy(body);if(m.userData.paintFinish202)m.userData.paintFinish202.value=finishCode86(cust.finish86)}
 for(const w of c.wheels){if(w.neoRim177){if(cust.rim!==c.def.rim177)for(const m of w.neoRim177)m.color.copy(C(cust.rim));else for(const m of w.neoRim177)if(m.userData.neoRestColor177)m.color.copy(m.userData.neoRestColor177)}else if(w.rimMat)w.rimMat.color.copy(C(cust.rim))}
}
function neoBuildPlayer177(c,d,cust,det){
 const src=neoAssets177[neoVariant177(d.id)];if(!src)throw Error('Neo selected before model load');
 const T=THREE,model=neoClone177(src);c.neo177=true;c.neoModel177=model;
 // Keep the existing driving chassis, spotlights and game UI contract, not the old generic visible body.
 for(const n of [c.body,c.cabin,c.bumperF,c.bumperR,det]){n.visible=false;if(n.parent)n.parent.remove(n)}
 c.inter.clear();c.inter.visible=false;c.sw=null;c.clCtx=null;c.clTex=null;c.cockpitDoors102=null;c.lights=[];c.deform=[];c.neoPaint177=[];c.neoParts177=[];c.neoDetached177=[];
 // Native source wheels, mounted on the existing live steering/camber and spinning pivots.
 const codes=['FR','FL','RR','RL'];
 for(let i=0;i<4;i++){const code=codes[i],n=neoWheelNode177(model,code),w=c.wheels[i];const center=n.p.position.clone();
  // Preserve stock V6 rim/tire meshes by default; optional standard game wheels have the same measured centres.
  w.base={x:Math.abs(center.x),y:center.y,z:center.z,r:center.y};w.pivot.position.copy(center);w.radius113=center.y;
  if(cust.rimStyle==='neo_stock'||!cust.rimStyle||cust.rimStyle==='classic'){w.camber.clear();w.camber.add(n.spin,n.brake);w.spin=n.spin;w.caliper86=null;w.tire113=null;w.neoRim177=[];
   n.spin.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)&&/WORK Meister|brushed deep dish|Meister mesh/i.test(o.material.name)){o.material.userData.neoRestColor177=o.material.color.clone();w.neoRim177.push(o.material)}})
   // Tire remains its native rubber profile; don't apply the old lathe-specific collapse transform to exported source coordinates.
  }
  n.p.removeFromParent()
 }
 model.position.set(0,0,0);c.bodyG.add(model);model.updateMatrixWorld(true);
 // Authored shell and bonded aero share a common rest-space dent field. Liner is a separate physical mesh.
 model.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(/^BellusMare \| (red|blue)$/.test(m.name)||/^BellusMare___(red|blue)$/.test(m.name)){m.userData.neoRestColor177=m.color.clone();if(!c.neoPaint177.includes(m))c.neoPaint177.push(m)}
  }
  const n=(o.name||'').replace(/_/g,' ');
  if(/BODY|Body.*refined|BellusMare|Wing|wing_end|GT_wing|Mirror|Optics|Seal|Glass|Wheelhouse|Windshield|Nose|Wiper|Graphic.*side/i.test(n)&&!(/Cabin|steering|Seat/i.test(n))){
   o.userData.neoRest177=o.geometry.attributes.position.array.slice();o.userData.neoNor177=o.geometry.attributes.normal?.array.slice();o.userData.neoVisible177=o.visible;o.userData.neoMatrix177=o.matrixWorld.clone();c.neoParts177.push(o)
  }
 });
 c.body=model.getObjectByName('BODY_|_Z33_BellusMare_outer_shell')||model;c.cabin=new T.Group();c.bumperF=new T.Group();c.bumperR=new T.Group();
 c.neoLamps177=neoSetLight177(model);
 c.neoEye177=new T.Vector3(-.31,.945,-.32);c.eyeY=.945;c.eyeZ=-.32;
 const steering=model.getObjectByName('Steering')||model.getObjectByName('Steering_wheel')||model.getObjectByName('SteeringWheel');if(steering)c.sw=steering;
 c.exhaustPos=[new T.Vector3(-.44,.181,-2.225),new T.Vector3(.44,.181,-2.225)];c.flames.forEach((f,i)=>f.position.copy(c.exhaustPos[i]));c.bfLight.position.set(0,.20,-2.26);
 c.wheels.forEach((w,i)=>{w.pivot.visible=true});neoPaint177(c,cust);
}
function neoCustom177(c,cust){
 neoPaint177(c,cust);for(const w of c.wheels){const off=(w.front?cust.offF:cust.offR)/1000;w.pivot.position.x=(w.left?1:-1)*(w.base.x+off);w.camber.rotation.z=(w.left?1:-1)*(w.front?cust.camF:cust.camR)*Math.PI/180}
 c.bodyG.position.y=-(cust.ride||0)/100;
 // Only original removable BellusMare pieces are affected; no generic box replaces them.
 c.neoModel177.traverse(o=>{if(!o.isMesh)return;const n=o.name||'';if(/wing|wing_end|pedestal|tension_stay/i.test(n)&&!(/swing|window|shield/i.test(n)))o.visible=cust.wing!=='none'&&!o.userData.neoGone177;
  if(/splitter/i.test(n))o.visible=cust.lip!==false&&!o.userData.neoGone177;
  if(/formed.side.skirt/i.test(n))o.visible=cust.skirts!==false&&!o.userData.neoGone177;
 });if(c.glow){c.glow.visible=cust.neon&&cust.neon!=='off';if(c.glow.visible)c.glow.material.color.copy(HDR(cust.neon,2.2))}
}
function neoImpact177(c,point,dir,energy,slide=0){
 if(energy<1.6)return;const T=THREE,q=new T.Vector3(),v=new T.Vector3(),k=Math.min(.25,Math.max(0,energy-1.6)*.009),reach=.55+.015*energy;
 c.bodyG.updateWorldMatrix(true,true);const invBody=c.bodyG.matrixWorld.clone().invert();
 for(const o of c.neoParts177){if(o.userData.neoGone177)continue;const g=o.geometry,pa=g.attributes.position,rest=o.userData.neoRest177;if(!rest)continue;
  const mat=invBody.clone().multiply(o.matrixWorld),inv=mat.clone().invert();let changed=false,affected=0;
  for(let i=0;i<pa.count;i++){q.fromArray(rest,i*3).applyMatrix4(mat);const dx=q.x-point.x,dy=q.y-point.y,dz=q.z-point.z,gain=Math.exp(-((dx/.65)**2+(dz/reach)**2+(dy/.32)**2)*1.25);if(gain<.012)continue;v.fromBufferAttribute(pa,i).applyMatrix4(mat);v.x+=dir.x*k*gain;v.y+=.012*gain*Math.sin(dy*33+dz*9)*Math.min(1,energy/20);v.z+=dir.z*k*gain;
   const limit=.28;v.x=clamp(v.x,q.x-limit,q.x+limit);v.y=clamp(v.y,Math.max(.035,q.y-.19),q.y+.19);v.z=clamp(v.z,q.z-limit,q.z+limit);v.applyMatrix4(inv);pa.setXYZ(i,v.x,v.y,v.z);changed=true;affected++
  }
  if(changed){pa.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()}
  const n=(o.name||'').replace(/_/g,' ');if(energy>17&&affected>pa.count*.35&&/splitter|canard|wing_end|wing pedestal|formed.side.skirt|headlamp.*gasket|mirror.*cover/i.test(n)){o.visible=false;o.userData.neoGone177=true}
 }
}
function neoRepair177(c){
 for(const o of c.neoParts177){const p=o.geometry.attributes.position;p.array.set(o.userData.neoRest177);p.needsUpdate=true;const n=o.geometry.attributes.normal;if(n&&o.userData.neoNor177){n.array.set(o.userData.neoNor177);n.needsUpdate=true}o.geometry.computeBoundingSphere();delete o.userData.neoGone177;o.visible=o.userData.neoVisible177}
 c.damage=c.dmgF=c.dmgR=0;c.spots.forEach(l=>l.intensity=5);c.debris.length=0;neoCustom177(c,cust)
}
// NPC uses the same V6 hull; omit only hidden engine/cabin microdetails and batch rigid geometry by material.
function neoMerge177(group){
 const T=THREE,bins=new Map();group.updateWorldMatrix(true,true);const inv=group.matrixWorld.clone().invert();
 group.traverse(o=>{if(!o.isMesh||o.material.transparent||Array.isArray(o.material)||o.userData.neoNoBatch177||!o.visible)return;const g=o.geometry,ma=o.material;if(!g.attributes.position)return;
  const key=ma.uuid+':'+Object.keys(g.attributes).sort().join(',');if(!bins.has(key))bins.set(key,[]);bins.get(key).push(o)});
 for(const arr of bins.values())if(arr.length>1){
  const a=arr[0],parts=[],counts={},keys=Object.keys(a.geometry.attributes),positions=[],indices=[];let off=0;
  for(const o of arr){const g=o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld));for(const key of keys){counts[key]??=[];counts[key].push(g.attributes[key].array)}const ix=g.index;for(let i=0;i<(ix?.count||g.attributes.position.count);i++)indices.push(off+(ix?ix.getX(i):i));off+=g.attributes.position.count;g.dispose()}
  const g=new T.BufferGeometry();for(const key of keys){const a0=a.geometry.attributes[key],Ctor=a0.array.constructor,len=counts[key].reduce((n,p)=>n+p.length,0),b=new Ctor(len);let p=0;for(const v of counts[key]){b.set(v,p);p+=v.length}g.setAttribute(key,new T.BufferAttribute(b,a0.itemSize,a0.normalized))}
  g.setIndex(indices);g.computeBoundingSphere();const m=new T.Mesh(g,a.material);m.castShadow=true;m.receiveShadow=true;m.name='Neo optimized exact visible batch';group.add(m);for(const o of arr){o.removeFromParent();o.geometry.dispose()}
 }
}
function neoNPC177(src){
 const T=THREE,root=neoClone177(src),wheels=[],remove=[];root.traverse(o=>{if(!o.isMesh)return;const n=o.name||'';
  if(/Drivetrain|Floor.*(gearbox|engine_oil)|Exhaust.*(muffler|collector|center_pipe|hanger|flange)|Cabin.*(instrument.*bezel|auxiliary|gauge|audio|climate|shift_knob|fine_cushion|piping|sun_visor|steering_hub_bolt)|CabinDashTrim/i.test(n))remove.push(o)});
 for(const o of remove){o.removeFromParent();o.geometry.dispose()}
 // NPC-only: retain the full visible hollow end and rear bend, omit the hidden
 // forward portion of the welded exhaust beneath the cabin. Player exhaust is untouched.
 root.traverse(o=>{if(!o.isMesh||!o.geometry.index||!(/open.hollow.bent.tailpipe/i.test(o.name)||/open.hollow.bent.tailpipe/i.test(o.parent?.name||'')))return;
  const g=o.geometry,p=g.attributes.position,a=g.index.array,keep=[];for(let i=0;i<a.length;i+=3)if(Math.min(p.getZ(a[i]),p.getZ(a[i+1]),p.getZ(a[i+2]))< -1.90)keep.push(a[i],a[i+1],a[i+2]);if(keep.length>0&&keep.length<a.length){g.setIndex(keep);g.computeBoundingSphere()}
 });
 const changes=neoSetLight177(root);for(const p of ['FR','FL','RR','RL']){const w=neoWheelNode177(root,p);w.p.removeFromParent();w.p.updateMatrix();const q=w.p.quaternion.clone();wheels.push({...w,q,front:p[0]==='F'});neoMerge177(w.spin);neoMerge177(w.brake)}
 // Flatten body by rigid transform, keeping actual optics, glass, door labels and every visible seam intact.
 neoMerge177(root);for(const w of wheels)root.add(w.p);
 let tris=0,draws=0;root.traverse(o=>{if(o.isMesh){draws++;tris+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3}});return {root,wheels,changes,tris,draws};
}
async function neoPrepare177(T,G){
 const M=T.neo177;if(!M||M.ready)return;
 const test=QS.get('neo')==='test'&&!VK.on;if((M.run181===false||save.neo177===true)&&!test)return;
 try{const [r,b]=await Promise.all([neoLoad177('red'),neoLoad177('blue')]);M.visuals=[neoNPC177(r),neoNPC177(b)];for(const v of M.visuals){v.root.visible=false;G.add(v.root)}
  M.ready=true;console.log('Neo Project',M.visuals.map(v=>({triangles:v.tris,draws:v.draws})));
 }catch(e){console.warn('Neo Project models',e);}
}
function neoRender177(T,dt){const axis=neoRender177.axis||(neoRender177.axis=new THREE.Vector3(0,1,0));
 const M=T?.neo177;if(!M?.visuals)return;for(let i=0;i<M.visuals.length;i++){const a=M.visuals[i],c=M.cars[i];a.root.visible=!!c;if(!c)continue;
  a.root.position.set(c.x,c.y+.018,c.z);a.root.rotation.set(c.pitch,c.h,c.roll,'YXZ');
  for(const w of a.wheels){w.p.quaternion.setFromAxisAngle(axis,w.front?c.steer:0).multiply(w.q);w.spin.rotation.x+=dt*c.v/.333;}
  a.changes.front.forEach(m=>m.emissiveIntensity=.38);a.changes.rear.forEach(m=>m.emissiveIntensity=.17+c.brake*1.6)
 }
}
function neoPlayerTick177(T,v,dt){
 const M=T.neo177;if(!M?.ready||tutorial143)return;const test=QS.get('neo')==='test'&&!VK.on;if((M.run181===false||save.neo177===true)&&!test&&M.phase==='wait')return;
 const q=T.query(v.x,v.z,-1,{}),p={s:q.s,lat:q.lat,x:v.x,z:v.z,speed:v.speed,along:v.vx*q.tx+v.vz*q.tz,beta:Math.abs(Math.atan2(v.vl,Math.max(v.vf,.1)))*180/Math.PI,onRoad:Math.abs(q.lat)<T.halfW+.35};
 const last=M.open,result=neoTickCore177(T,M,p,dt,test);
 if(!last&&M.open)neoReveal177(T,true);
 if(result==='start')showMsg('NEO PROJECT · ДВА Z33','#e5b7ff',2.8);
 if(result==='follow')showMsg('ПАРНЫЙ ДРИФТ · ПРОДЕРЖИСЬ КРУГ','#e5b7ff',3.3);
 if(result==='qualified')showMsg('КРУГ ПРИНЯТ · СЛЕДУЙ ЗА NEO PROJECT','#d5fd50',3);
 if(result==='exit')showMsg('СЕКРЕТНАЯ ПАРКОВКА · СЪЕЗД ОТКРЫТ','#d5fd50',3);
 if(result==='lost')showMsg('ВОЗВРАЩАЙСЯ К ПАРЕ · НОВЫЙ КРУГ','#ffe38a',2.4);
 if(result==='unlock')neoUnlock177();
 if(M.cars.length)for(const c of M.cars){
  if(!c.parked&&Math.abs(c.yaw)>.10&&c.v>9&&Math.hypot(c.x-v.x,c.z-v.z)<55){
   c.smokeAcc177=(c.smokeAcc177||0)+dt*12;
   if(c.smokeAcc177>=1){c.smokeAcc177-=1;const sn=Math.sin(c.h),cs=Math.cos(c.h);for(const sd of [-1,1]){const k=smoke.i,b=3*k;smoke.i=(k+1)%NS;smoke.pos[b]=c.x-sn*1.3+cs*sd*.88;smoke.pos[b+1]=c.y+.11;smoke.pos[b+2]=c.z-cs*1.3-sn*sd*.88;smoke.vel[b]=c.vx*.12;smoke.vel[b+1]=.42;smoke.vel[b+2]=c.vz*.12;smoke.age[k]=0;smoke.life[k]=1.7;smoke.a0[k]=.26;smoke.s0[k]=.7;smoke.gr[k]=.8;smoke.turn[k]=.2;smoke.angle[k]=rnd(0,TAU);smoke.fleck[k]=.5}}
  }
 }
}
function neoContact177(T,v){for(const c of T.neo177?.cars||[])if(Math.hypot(c.x-v.x,c.z-v.z)<9)v.bump(c)}
function neoReveal177(T,on){const M=T.neo177;if(!M)return;M.open=!!on;if(M.group)M.group.visible=M.open;if(M.gate)M.gate.visible=!M.open;hudNextMap85=0}
function neoReset177(T,full){const M=T?.neo177;if(!M||!full)return;const ready=M.ready,visuals=M.visuals;neoResetCore177(M);M.ready=ready;M.visuals=visuals;neoReveal177(T,false);M.visuals?.forEach(v=>v.root.visible=false)}
function neoHUD177(T){const el=document.getElementById('neoHud177');if(!el)return;const M=T?.neo177,visible=state==='race'&&M&&M.phase!=='wait'&&M.phase!=='done';el.hidden=!visible;if(!visible)return;
 const phase={approach:'Два Z33 приближаются',follow:'Парный дрифт',qualified:'Следуй за парой',exit:'Заезжай на парковку'}[M.phase]||'';
 const s=el.querySelector('span'),p=el.querySelector('b'),k=el.querySelector('i');s.textContent=phase;p.textContent=M.phase==='follow'?Math.floor(100*clamp(M.progress/T.len,0,1))+'% круга · дрифт '+Math.floor(100*clamp(M.drift/(T.len*.16),0,1))+'%':M.phase==='exit'?'Остановись рядом с машиной':'NEO PROJECT';k.style.width=(100*clamp(M.progress/T.len,0,1))+'%';
}
function neoMap177(c,T,sc,h,x,z,dy,full){
 const M=T.neo177;if(!M?.cars?.length)return;const co=Math.cos(h),si=Math.sin(h);
 for(const [i,p] of [...M.cars,...(M.open?[neoPoint177(T,M.parkS[0],M.parkLat)]:[])].entries()){
  const dx=p.x-x,dz=p.z-z,a=-sc*(dx*co-dz*si),b=-sc*(dx*si+dz*co),k=Math.min(1,137/Math.max(1,Math.abs(a)),b<0?(dy+125)/Math.max(1,-b):(136-dy)/Math.max(1,b));c.fillStyle=i===0?'#ff5365':i===1?'#52b9ff':'#d5fd50';c.beginPath();c.arc(a*k,b*k+dy,i===2?5:6,0,TAU);c.fill();c.strokeStyle='#140d23';c.lineWidth=2;c.stroke()
 }
}
function neoUnlock177(){const already=!!save.neo177;if(!already){save.neo177=true;saveSave();syncUI()}if(already&&!(QS.get('neo')==='test'&&!VK.on)){showMsg('NEO PROJECT · ВСТРЕЧА ЗАВЕРШЕНА','#d5fd50',3);return}showMsg('NEO PROJECT · FAIRLADY Z33 РАЗБЛОКИРОВАНА','#d5fd50',4);const e=document.getElementById('neoGift177');if(e){e.hidden=false;e.querySelector('button').onclick=()=>{e.hidden=true;openMenu();selectCar('neo_blue')};e.querySelector('[data-dismiss181]').onclick=()=>{e.hidden=true}}}
function neoRoad177(T,G,roadMat){
 const M=T.neo177;if(!M)return;const branch=new THREE.Group();branch.name='Neo Project mountain workshop pull-off';branch.visible=false;G.add(branch);M.group=branch;
 const P=[],UV=[],I=[];for(let i=M.i0;i<=M.i1;i++){const s=i*T.ds;for(const lat of [M.hw,M.width(s)]){const p=neoPoint177(T,s,M.side*lat);P.push(p.x,p.y+.015,p.z);UV.push(lat/8,s/8)}}
 for(let i=0;i<M.i1-M.i0;i++){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));geo.setIndex(I);geo.computeVertexNormals();const mat=roadMat.clone(),road=new THREE.Mesh(geo,mat);road.receiveShadow=true;branch.add(road);
 const stripe=new THREE.MeshStandardMaterial({color:C('#e7dcca'),roughness:.92}),black=new THREE.MeshStandardMaterial({color:C('#32363b'),roughness:.8,metalness:.15}),red=new THREE.MeshStandardMaterial({color:C('#913941'),roughness:.55}),gray=new THREE.MeshStandardMaterial({color:C('#89877d'),roughness:.9});
 const box=(s,lat,y,w,h,l,m,angle=0)=>{const p=neoPoint177(T,s,M.side*lat),msh=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),m);msh.position.set(p.x,p.y+y,p.z);msh.rotation.y=p.h+angle;msh.receiveShadow=true;branch.add(msh);return msh};
 // Parallel parking marks, wheel stops, a small shuttered workshop and its road sign.
 for(let i=0;i<4;i++){const s=M.a+39+i*7.2;box(s,M.hw+9,.027,6.8,.018,.10,stripe,Math.PI/2);box(s+3.1,M.hw+12,.086,.25,.16,2.4,gray)}
 for(let i=0;i<3;i++){const ss=M.a+43+i*7.4;box(ss,M.hw+14,.4,.18,.80,6.5,gray);box(ss,M.hw+14,.83,.21,.08,6.5,black)}
 const p=neoPoint177(T,M.a+49,M.side*(M.hw+11.5));const board=new THREE.Group();board.position.set(p.x,p.y,p.z);board.rotation.y=p.h-M.side*Math.PI/2;branch.add(board);
 for(const x of [-2.4,2.4]){const po=new THREE.Mesh(new THREE.BoxGeometry(.12,2.3,.12),black);po.position.set(x,1.15,0);board.add(po)}
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(5.2,1.02),new THREE.MeshBasicMaterial({map:signTex('NEO PROJECT','#d0b4ec','BELLUS MARE'),side:THREE.DoubleSide}));sign.position.y=2.12;board.add(sign);
 // Tire stack and service boxes are visual only and sit well beyond the marked parking slots, not the actual driving corridor.
 for(const s of [M.a+35,M.a+64]){box(s,M.hw+12.6,.33,1.4,.66,.65,black);box(s,M.hw+13,.42,.55,.84,.48,red)}
 const pth=new Path2D();for(let i=M.i0;i<=M.i1;i++){let p=neoPoint177(T,i*T.ds,M.side*Math.min(M.hw+9,M.width(i*T.ds)-.3));if(i===M.i0)pth.moveTo(p.x,p.z);else pth.lineTo(p.x,p.z)}M.mapPath=pth
}
