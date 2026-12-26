// The real 930 is air-cooled with a dry-sump oil circuit. No fictional coolant
// radiator or antifreeze is added. Normalized inventory represents finite oil;
// previous V146-148 saves with only a loss fraction migrate in place.
function ensureOil149(o){
 if(!Number.isFinite(o.main149)){const loss=clamp(Number(o.loss)||0,0,1);o.main149=.94*(1-loss);o.reserve149=.06*(1-loss);o.leak149=clamp(loss>0?.16+1.6*loss:0,0,1);if(!Array.isArray(o.hole149))o.hole149=[.48,.29,-1.69]}
 o.main149=clamp(o.main149,0,.94);o.reserve149=clamp(Number(o.reserve149)||0,0,.06);o.leak149=clamp(Number(o.leak149)||0,0,1);
 o.loss=clamp(1-o.main149-o.reserve149,0,1);o.temp=clamp(Number(o.temp)||91,22,195);o.wear=clamp(Number(o.wear)||0,0,1);o.seized=!!o.seized;
 if(!Array.isArray(o.hole149)||o.hole149.length!==3||!o.hole149.every(Number.isFinite))o.hole149=[.48,.29,-1.69];return o
}
function punctureOil149(c,p,energy){
 if(energy<13)return false;const h=damageState36(c),o=ensureOil149(h.oil146??={loss:0,temp:91,wear:0,seized:false});
 const force=sstep(13,33,energy),reinforce=clamp(Math.abs(p.x)/.83,0,1);
 o.leak149=clamp(Math.max(o.leak149,.10+.68*force)+.15*force,0,1);
 // Artwork source is the damaged rear oil circuit and sump area, not the
 // front of the car. Clamp to underbody clearance and the actual rear bay.
 o.hole149=p.z>1.3?[.555,.31,1.865]:[clamp(p.x*.75,-.53,.53),clamp(p.y*.50,.22,.35),clamp(p.z+.23,-1.84,-1.27)];
 if(reinforce>.55&&energy>23)o.leak149=Math.min(1,o.leak149+.06);return true
}
function oilThermal149(o,dt,race,speed=0,throttle=0,rpm=0){
 ensureOil149(o);dt=clamp(dt,0,.12);const running=race&&!o.seized,load=clamp(.19+.55*throttle+.26*rpm,0,1),pressure=sstep(.045,.48,o.main149/.94);
 // A dry-sump pressure line leaks faster with the engine running. In the
 // garage, gravity drains the accessible system, then one small residual.
 let drain=Math.min(o.main149,o.leak149*(.003+.026*o.leak149)*(running?(.7+.5*load):.40)*(.58+.42*pressure)*dt);o.main149-=drain;
 if(!race&&o.leak149>0&&o.main149<.02){const q=Math.min(o.reserve149,(.004+.005*o.leak149)*dt);o.reserve149-=q;drain+=q}
 const oil=clamp(o.main149/.94,0,1),scarcity=1-sstep(.10,.74,oil),target=running?91+12*load-6*sstep(6,40,speed)+scarcity*(53+27*load):22;
 o.temp=clamp(o.temp+(target-o.temp)*(1-Math.exp(-dt*(running?.037+.015*load:.016))),22,195);
 const hot=sstep(115,170,o.temp),starve=1-sstep(.035,.22,oil),before=o.seized;
 if(running)o.wear=clamp(o.wear+dt*(.021*hot*(.45+.55*load)+.024*starve*(.35+.65*load)),0,1);
 if(o.wear>=1)o.seized=true;o.loss=clamp(1-o.main149-o.reserve149,0,1);
 const power=o.seized?0:(1-.44*hot)*(1-.32*o.wear)*(1-.18*starve);
 const smoke=clamp(o.leak149*(.36*hot+.18*starve)*(o.main149>0?1:Math.max(.15,o.reserve149/.06)),0,.55);
 return {drain,power,smoke,pressure,justSeized:!before&&o.seized};
}
function clearOilFX149(c){
 const f=c.oilFX149;if(!f)return;const h=c.hit36;
 for(const m of [f.drops,f.wet,f.smoke]){m.parent?.remove(m);m.geometry?.dispose();m.material?.dispose();if(h?.owned){const i=h.owned.indexOf(m);if(i>=0)h.owned.splice(i,1)}}
 delete c.oilFX149;
}
function oilFX149(c){
 if(c.oilFX149)return c.oilFX149;const T=THREE,h=c.hit36;
 const dropMat=new T.MeshStandardMaterial({color:C('#39291a'),roughness:.19,metalness:.1,transparent:true,opacity:.91,envMap:dynEnvRT.texture,envMapIntensity:.5,depthWrite:false});
 const wetMat=new T.MeshPhysicalMaterial({color:C('#160f0a'),roughness:.14,metalness:.06,clearcoat:1,transparent:true,opacity:.79,depthWrite:false,envMap:dynEnvRT.texture,envMapIntensity:.58,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const smokeGeo=new T.PlaneGeometry(1,1),fade=new T.InstancedBufferAttribute(new Float32Array(28),1).setUsage(T.DynamicDrawUsage);smokeGeo.setAttribute('oilFade149',fade);
 const smokeMat=new T.MeshBasicMaterial({color:C('#a6adb9'),map:vaporTexture109(),transparent:true,depthWrite:false,opacity:.46,side:T.DoubleSide});
 smokeMat.onBeforeCompile=sh=>{sh.vertexShader='attribute float oilFade149; varying float vOilFade149;\n'+sh.vertexShader;sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOilFade149=oilFade149;');sh.fragmentShader='varying float vOilFade149;\n'+sh.fragmentShader;sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.a*=vOilFade149;')};smokeMat.customProgramCacheKey=()=> '930-oil-vapor-149';
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,7,5),dropMat,54),wet=new T.InstancedMesh(new T.CircleGeometry(1,20).rotateX(-Math.PI/2),wetMat,64),smoke=new T.InstancedMesh(smokeGeo,smokeMat,28);
 for(const [m,name] of [[drops,'930 hot oil drops'],[wet,'930 oil stains'],[smoke,'930 oil smoke']]){m.name=name;m.count=0;m.visible=false;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);h.owned.push(m)}
 return c.oilFX149={drops,wet,smoke,fade,bits:[],spots:[],clouds:[],emit:0,smokeEmit:0,mode:null,garage:null,obj:new T.Object3D(),persist:0};
}
function saveOil149(c){if(c.replaying37||typeof save==='undefined')return;const o=c.hit36?.oil146,log=save.damage37?.[c.def.id];if(log&&o)log.oil146={...o,hole149:o.hole149?.slice()}}
function tickOil149(c,delta){
 const o=c.hit36?.oil146;if(!o||c.replaying37)return;if(state!=='race'&&state!=='menu')return;
 const T=THREE,race=state==='race',dt=clamp(delta,0,.08),v=race?veh:null;
 const t=oilThermal149(o,dt,race,v?.speed||0,v?.thr||0,(v?.rpm||0)/(v?.d?.redline||7200));
 if(v){v.coolantPower106=t.power;v.engineSeized107=o.seized}
 if(t.justSeized){if(typeof showMsg==='function')showMsg('ДВИГАТЕЛЬ ЗАКЛИНИЛ · НУЖЕН РЕМОНТ','#ff5e55',5);if(typeof displayQuote37==='function')displayQuote37();if(typeof saveSave==='function')saveSave()}
 saveOil149(c);
 let fx=c.oilFX149;if(!fx&&(t.drain>0||t.smoke>.007))fx=oilFX149(c);if(!fx)return;
 if(fx.mode!==state){fx.bits.length=fx.spots.length=fx.clouds.length=0;fx.emit=0;fx.smokeEmit=0;fx.garage=null;fx.mode=state}
 const obj=fx.obj,body=c.bodyG;body.updateWorldMatrix(true,false);const source=new T.Vector3(...o.hole149).applyMatrix4(body.matrixWorld),vv=new T.Vector3(v?.vx||0,0,v?.vz||0);
 const floor=(x,z)=>coolantGround106(c,x,z,race);
 fx.emit+=t.drain*680;while(fx.emit>=1){fx.emit--;if(fx.bits.length>=54)break;const p=source.clone();p.x+=(Math.random()-.5)*.032;p.z+=(Math.random()-.5)*.04;fx.bits.push({p,v:vv.clone().multiplyScalar(.82).add(new T.Vector3((Math.random()-.5)*.18,-.16-Math.random()*.25,(Math.random()-.5)*.18)),size:.009+Math.random()*.008,age:0})}
 for(let i=fx.bits.length-1;i>=0;i--){const a=fx.bits[i];a.age+=dt;a.v.y-=9.81*dt;a.p.addScaledVector(a.v,dt);const y=floor(a.p.x,a.p.z);if(a.p.y<=y||a.age>2){if(a.p.y<=y){const k={x:a.p.x,y,z:a.p.z,r:.033+a.size*2,age:0,life:race?90:1e6};if(race){fx.spots.push(k);if(fx.spots.length>64)fx.spots.shift()}else if(fx.garage)fx.garage.r=Math.min(.59,fx.garage.r+.007);else{fx.garage=k;fx.spots=[k]}}fx.bits.splice(i,1)}}
 let n=0;for(const a of fx.bits){obj.position.copy(a.p);obj.rotation.set(0,0,0);obj.scale.set(a.size,a.size*1.9,a.size);obj.updateMatrix();fx.drops.setMatrixAt(n++,obj.matrix)}fx.drops.count=n;fx.drops.visible=n>0;fx.drops.instanceMatrix.needsUpdate=true;
 n=0;for(let i=fx.spots.length-1;i>=0;i--){const a=fx.spots[i];a.age+=dt;if(a.age>a.life){fx.spots.splice(i,1);continue}obj.position.set(a.x,a.y+.004,a.z);obj.rotation.set(0,(i*2.39)%6.28,0);const r=a.r*(.75+.25*sstep(0,.35,a.age));obj.scale.set(r,1,1.3*r);obj.updateMatrix();fx.wet.setMatrixAt(n++,obj.matrix)}fx.wet.count=n;fx.wet.visible=n>0;fx.wet.instanceMatrix.needsUpdate=true;
 // Hot oil smoke exits above the rear deck seam. If the lid is open or
 // gone use the actual rear opening, never pass through the cabin roof.
 const deck=c.porscheDeck146,open=!deck?.visible||Math.abs(deck.rotation.x)>.35;const outlet=new T.Vector3(open?0:Math.sign(o.hole149[0]||1)*.47,open?.83:1.04,open?-1.57:-1.83).applyMatrix4(body.matrixWorld);
 fx.smokeEmit+=dt*t.smoke*10;while(fx.smokeEmit>=1){fx.smokeEmit--;if(fx.clouds.length>=28)break;const p=outlet.clone().add(new T.Vector3((Math.random()-.5)*.12,.10,0));const away=new T.Vector3(0,0,-1).transformDirection(body.matrixWorld);fx.clouds.push({p,v:vv.clone().multiplyScalar(.40).addScaledVector(away,.5+Math.random()*.35).add(new T.Vector3((Math.random()-.5)*.25,.55+Math.random()*.25,0)),age:0,life:2.1+Math.random()*.9,size:.16+.12*Math.random()})}
 n=0;for(let i=fx.clouds.length-1;i>=0;i--){const a=fx.clouds[i];a.age+=dt;if(a.age>=a.life){fx.clouds.splice(i,1);continue}a.p.addScaledVector(a.v,dt);obj.position.copy(a.p);if(typeof camera!=='undefined'&&camera?.quaternion)obj.quaternion.copy(camera.quaternion);const r=a.size+a.age*.20;obj.scale.set(r,r,1);obj.updateMatrix();fx.smoke.setMatrixAt(n,obj.matrix);fx.fade.setX(n++,sstep(0,.24,a.age)*(1-sstep(.4,a.life,a.age)))}fx.smoke.count=n;fx.smoke.visible=n>0;fx.smoke.instanceMatrix.needsUpdate=true;fx.fade.needsUpdate=true;
 fx.persist+=dt;if((fx.persist>4&&(t.drain>0||v?.thr>0))||(t.drain>0&&o.main149+o.reserve149<1e-8)){fx.persist=0;if(typeof saveSave==='function')saveSave()}
}
