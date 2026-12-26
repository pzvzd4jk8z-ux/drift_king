// V157: separate the moving player caster from the throttled world sun map.
// Both are real Three r147 depth shadows, with the original caster materials
// and actual geometry. Small car-relative projection, no flat road decal.
function patchPlayerShadow157(T){
 const old=T.ShaderChunk.lights_fragment_begin;
 if(old.includes('visibility157'))return true;
 const start=old.indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'),end=old.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )',start);
 if(start<0||end<=start)return false;
 let block=old.slice(start,end);
 const head='directionalLight = directionalLights[ i ];',tail='RE_Direct( directLight, geometry, material, reflectedLight );';
 const shade='directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;';
 if(!block.includes(head)||!block.includes(tail)||!block.includes(shade))return false;
 // In game race exactly two directional shadow entries exist: original sun
 // first, zero-energy player projector second. The latter is not a light.
 // Ignore the synthetic light's entire BRDF loop in GLSL specialization.
 // Combine occlusion using min, never darken twice on overlapping shadows.
 block=block.replace(head,'#if ( NUM_DIR_LIGHTS != 2 ) || ( NUM_DIR_LIGHT_SHADOWS != 2 ) || ( UNROLLED_LOOP_INDEX != 1 )\n\t\t{\n\t\t'+head)
 .replace(shade,`float visibility157 = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
         #if ( NUM_DIR_LIGHTS == 2 ) && ( NUM_DIR_LIGHT_SHADOWS == 2 ) && ( UNROLLED_LOOP_INDEX == 0 )
          if ( visibility157 > 0.0 && directLight.visible && receiveShadow ) {
           DirectionalLightShadow caster157 = directionalLightShadows[ 1 ];
           visibility157 = min( visibility157, getShadow( directionalShadowMap[ 1 ], caster157.shadowMapSize, caster157.shadowBias, caster157.shadowRadius, vDirectionalShadowCoord[ 1 ] ) );
          }
         #endif
         directLight.color *= visibility157;`)
 .replace(tail,tail+'\n\t\t}\n\t\t#endif');
 T.ShaderChunk.lights_fragment_begin=old.slice(0,start)+block+old.slice(end);
 return true
}
function makePlayerShadow157(T,renderer,scene,sun,mobile){
 const shadowMap=renderer.shadowMap,enabled=patchPlayerShadow157(T)&&typeof shadowMap.render==='function';
 const light=new T.DirectionalLight(0xffffff,0);light.name='Exact moving player depth shadow V157';
 light.castShadow=true;light.visible=false;light.shadow.mapSize.set(mobile?512:1024,mobile?512:1024);
 const sc=light.shadow.camera;sc.left=-4.5;sc.right=4.5;sc.top=4.5;sc.bottom=-4.5;sc.near=1;sc.far=220;sc.updateProjectionMatrix();
 light.shadow.bias=-.000045;light.shadow.normalBias=.023;light.shadow.radius=1;
 const position=new T.Vector3(),direction=new T.Vector3(),onlyPlayer=[light],worldLights=[],hiddenWheels=[];
 const api={enabled,light,root:null,player:null,mode:0,worldDue:null,lastSpan:4.5,worldPasses:0,playerPasses:0,
  pose(c,racing,viewMode){
   const active=enabled&&racing&&!!c?.root;api.player=active?c:null;api.root=active?c.root:null;api.mode=viewMode;
   light.visible=active;if(!active){api.worldDue=null;return false}
   // Car-relative view projection. Translate with the actual physical body,
   // without the large world map's quantized center. A long depth interval
   // projects an airborne car / rooftop jump / low sunset onto world geometry.
   c.root.getWorldPosition(position);position.y+=.67;
   direction.copy(sun.position).sub(sun.target.position).normalize();
   if(direction.lengthSq()<.5)direction.set(0,1,0);
   light.target.position.copy(position);light.position.copy(position).addScaledVector(direction,26);
   const span=Math.max(4.5,(c.def?.L||4.5)*.82,(c.def?.W||1.8)*1.5);
   if(span!==api.lastSpan){api.lastSpan=span;sc.left=sc.bottom=-span;sc.right=sc.top=span;sc.updateProjectionMatrix()}
   light.updateMatrixWorld(true);light.target.updateMatrixWorld(true);return true
  },
  frame(worldDue){api.worldDue=api.root?!!worldDue:null;shadowMap.needsUpdate=api.root?true:!!worldDue}
 };
 if(!enabled)return api;
 // Actual r147 render order preserves scene insertion order for same-priority
 // shadowed directional lights; append the projector after the original sun.
 scene.add(light);scene.add(light.target);
 const original=shadowMap.render;
 shadowMap.render=function(lights,world,eye){
  // Reflection/mirror/warm passes explicitly disable requests. Garage remains
  // the original single shadow pass. Both render targets stay independent.
  if(world!==scene||!api.root||!light.visible||!lights.includes(light)||!lights.includes(sun)||!this.enabled||(!this.autoUpdate&&!this.needsUpdate))
   return original.call(this,lights,world,eye);
  const root=api.root,worldDue=api.worldDue===null?true:api.worldDue;api.worldDue=null;
  if(worldDue){
   worldLights.length=0;for(const l of lights)if(l!==light)worldLights.push(l);
   const visible=root.visible;root.visible=false;
   try{original.call(this,worldLights,world,eye);api.worldPasses++}
   finally{root.visible=visible}
  }
  // Real Three r147 WebGLShadowMap traverses its second argument recursively.
  // Pass only the car subtree: the complete terrain, city, foliage and fleet
  // are not submitted again. This runs inside renderer.render, after its
  // render state / world matrices are prepared, not a separate scene render.
  hiddenWheels.length=0;
  if(api.mode===2){const c=api.player;if(c&&(!c.glb||c.glbWheelsOK))for(const w of c.wheels||[])if(w.pivot&&!w.pivot.visible){w.pivot.visible=true;hiddenWheels.push(w.pivot)}}
  this.needsUpdate=true;
  try{original.call(this,onlyPlayer,root,eye);api.playerPasses++}
  finally{for(const w of hiddenWheels)w.visible=false}
 };
 return api
}
