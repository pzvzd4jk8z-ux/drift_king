/* V157 actual Three r147 projector matrices/culling protocol and GLSL.
 * No live browser FPS claim; run optional GLES link test with OUT. */
const path=require('path'),fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const root=path.resolve(__dirname,'..'),s=fs.readFileSync(process.env.BASE157||root+'/dist/index.html','utf8'),mod=fs.readFileSync(root+'/tools/player-shadow-v157.js','utf8');
assert(s.includes(mod.trim()),'inline module matches production');
const A=vm.runInNewContext(mod+'\n({patchPlayerShadow157,makePlayerShadow157})',{});
const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const {TRACKS,Track}=vm.runInNewContext(pure+'\n({TRACKS,Track})',{});
const env=vm.runInNewContext(s.slice(s.indexOf('const ENV={'),s.indexOf('const skyMat='))+'\nENV',{});
const sc=new THREE.Scene(),sun=new THREE.DirectionalLight(0xffffff,3),car={root:new THREE.Group(),def:{L:4.5,W:1.75},wheels:[]};
sun.castShadow=true;sc.add(sun,sun.target,car.root);
const receiver=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial());receiver.receiveShadow=true;sc.add(receiver);
const body=new THREE.Mesh(new THREE.BoxGeometry(1.7,1.3,4.4),new THREE.MeshStandardMaterial());body.castShadow=true;body.position.y=.6;car.root.add(body);
for(let i=0;i<4;i++){const w=new THREE.Mesh(new THREE.CylinderGeometry(.31,.31,.22,24),new THREE.MeshStandardMaterial());w.castShadow=true;w.position.set(i%2?.78:-.78,.31,i<2?1.3:-1.3);w.visible=false;car.root.add(w);car.wheels.push({pivot:w})}
const surround=new THREE.Mesh(new THREE.BoxGeometry(6,10,8),new THREE.MeshStandardMaterial());surround.castShadow=true;sc.add(surround);
const eye=new THREE.PerspectiveCamera(63,1.9,.05,4000);
const visits=[],shadowMap={enabled:true,autoUpdate:false,needsUpdate:false,render(lights,world,cam){
 if(!this.enabled||!this.autoUpdate&&!this.needsUpdate||!lights.length)return;
 // The actual r147 WebGLShadowMap visibility algorithm: recursively traverse
 // only the supplied root, and preserve the original castShadow flags.
 const meshes=[];function visit(o){if(!o.visible)return;if(o.isMesh&&o.castShadow&&o.layers.test(cam.layers))meshes.push(o);for(const n of o.children)visit(n)}visit(world);
 for(const l of lights)l.shadow.updateMatrices(l);
 visits.push({lights:[...lights],world,meshes});this.needsUpdate=false;
}};
const api=A.makePlayerShadow157(THREE,{shadowMap},sc,sun,true);
assert(api.enabled&&api.light.shadow.mapSize.x===512&&api.light.intensity===0&&api.light.castShadow);
assert(THREE.ShaderChunk.lights_fragment_begin.includes('visibility157 = min('));
const before=THREE.ShaderChunk.lights_fragment_begin;assert(A.patchPlayerShadow157(THREE));assert.equal(before,THREE.ShaderChunk.lights_fragment_begin,'idempotent shader patch');
const ctx={MOB:true,state:'race',selTrack:'touge',emaMs:16.7};
const dueCode=s.slice(s.indexOf('const shadow85='),s.indexOf('function frame(now){'));
const due=vm.runInNewContext(dueCode+'\nshadowDue85',ctx);
let frames=0,wPass=0,pPass=0,maxDelta=0,oldJump=0,clock=0;
for(const trackId of ['touge','arena','wangan','parking','tutorial']){
 ctx.selTrack=trackId;ctx.emaMs=36;
 const T=new Track(TRACKS[trackId]),L=T.len,dir=new THREE.Vector3(...env[trackId].sunDir).normalize();
 for(const fps of [30,60,120]){
  let last=null,held=null;for(let i=0;i<fps*3;i++){
   const t=i/fps,f=(1200+29*t)%L/T.ds,j=Math.floor(f),k=(j+1)%T.N,u=f-j;
   const p=new THREE.Vector3(T.X[j]+u*(T.X[k]-T.X[j]),T.Y[j]+u*(T.Y[k]-T.Y[j]),T.Z[j]+u*(T.Z[k]-T.Z[j]));
   // Real road headings and changing grade plus a parking-deck airborne case.
   car.root.position.copy(p);if(trackId==='parking')car.root.position.y+=Math.max(0,8*Math.sin(t*1.1));car.root.rotation.set(-Math.atan2(T.Y[k]-T.Y[j],T.ds),Math.atan2(T.TX[j],T.TZ[j]),0,'YXZ');
   sun.target.position.copy(p);sun.position.copy(p).addScaledVector(dir,130);
   eye.position.copy(p);eye.position.y+=2;eye.lookAt(p.clone().add(new THREE.Vector3(T.TX[j],0,T.TZ[j]).multiplyScalar(15)));
   sc.updateMatrixWorld(true);eye.updateMatrixWorld(true);api.pose(car,true,2);
   clock+=1000/fps;const request=due(clock,i%14===0);
   api.frame(request);const n=visits.length;shadowMap.render([sun,api.light],sc,eye);
   assert.equal(visits.length-n,request?2:1);const call=visits.at(-1);assert(call.world===car.root&&call.lights.length===1&&call.lights[0]===api.light);
   assert(call.meshes.includes(body)&&call.meshes.length===5&&car.wheels.every(w=>!w.pivot.visible),'real root and cockpit-hidden running wheels only; visibility restored');
   assert(car.root.visible&&surround.visible&&!shadowMap.needsUpdate);
   if(request){const world=visits.at(-2);assert(world.world===sc&&world.meshes.includes(surround)&&!world.meshes.includes(body)&&world.lights[0]===sun);held=car.root.position.clone();wPass++}
   if(held)oldJump=Math.max(oldJump,held.distanceTo(car.root.position));
   const caster=car.root.localToWorld(new THREE.Vector3(.2,.8,.4)),ground=caster.clone().addScaledVector(dir,-35),camCaster=caster.clone().applyMatrix4(api.light.shadow.matrix),camGround=ground.clone().applyMatrix4(api.light.shadow.matrix);
   assert(camCaster.x>0&&camCaster.x<1&&camCaster.y>0&&camCaster.y<1&&camCaster.z>0&&camCaster.z<camGround.z&&camGround.z<1);
   // Exact 3D projection on any receiving surface down the same light ray.
   assert(Math.hypot(camCaster.x-camGround.x,camCaster.y-camGround.y)<1e-10);
   // Orthographic origin follows the actual root without quantization. Convert
   // root-projected point back from light projection and verify its current
   // world position every frame, even when the world map does not advance.
   const inv=api.light.shadow.matrix.clone().invert(),back=camCaster.clone().applyMatrix4(inv);
   assert(back.distanceTo(caster)<1e-8);if(last)maxDelta=Math.max(maxDelta,back.distanceTo(caster));last=back;
   frames++;pPass++;
  }
 }
}
assert.equal(api.playerPasses,frames);assert.equal(api.worldPasses,wPass);assert(wPass<frames*.65&&wPass>frames*.15);
assert(oldJump>1,'world throttling previously allows metre-scale lag');console.log('Actual moving sun projection',frames,'player-only passes;',wPass,'world passes; old stale caster displacement up to',oldJump.toFixed(2),'m; corrected projector point error',maxDelta.toExponential(2),'m.');
// Auxiliary renders explicitly disable shadow updates; no duplicate car shadows.
let n=visits.length;shadowMap.needsUpdate=false;shadowMap.render([sun,api.light],sc,eye);assert.equal(visits.length,n);
api.pose(car,false,0);api.frame(true);shadowMap.render([sun],sc,eye);assert(!api.light.visible&&visits.length===n+1&&visits.at(-1).world===sc&&visits.at(-1).meshes.includes(body),'garage single original complete shadow');
console.log('Garage unchanged, reflection/mirror no shadow render, player never double-submitted to world depth pass.');
// All receivers use native r147 shadow coordinates and global PBR chunk:
// verify ordinary floor and actual custom Wangan asphalt shader, both
// one-light garage and two-light race. Native compiler below checks real
// expanded/unrolled Three sources, not a substitute toy GLSL shader.
const out=process.env.OUT;
const roadCode=s.slice(s.indexOf('function wanRoadMaterial50('),s.indexOf('function wanSignTex('));
const road=vm.runInNewContext(roadCode+'\nwanRoadMaterial50',{THREE,wanRoadTex:()=>new THREE.Texture()})(new Track(TRACKS.wangan),false,200,500);
const floor=new THREE.MeshStandardMaterial({map:new THREE.Texture(),roughness:.8,vertexColors:true});
const physical=new THREE.MeshPhysicalMaterial({map:new THREE.Texture(),clearcoat:1,roughness:.2});
function resolve(x){return x.replace(/^[ \t]*#include +<([\w\d./]+)>/gm,(_,k)=>{assert(THREE.ShaderChunk[k]!==undefined,k);return resolve(THREE.ShaderChunk[k])})}
function unroll(x,n){
 const C={NUM_DIR_LIGHTS:n,NUM_DIR_LIGHT_SHADOWS:n,NUM_HEMI_LIGHTS:1};
 return resolve(x).replace(/\bNUM_[A-Z_]+\b/g,k=>String(C[k]||0)).replace(/\bUNION_CLIPPING_PLANES\b/g,'0').replace(/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,(_,a,b,c)=>{let r='';for(let i=+a;i<+b;i++)r+=c.replace(/\[\s*i\s*\]/g,'[ '+i+' ]').replace(/UNROLLED_LOOP_INDEX/g,i);return r})
}
function shader(name,mat,n){
 const lib=mat.isMeshPhysicalMaterial?THREE.ShaderLib.physical:THREE.ShaderLib.standard,sh={uniforms:{},vertexShader:lib.vertexShader,fragmentShader:lib.fragmentShader};mat.onBeforeCompile(sh);
 const flags='#define USE_UV\n#define USE_MAP\n#define USE_SHADOWMAP\n#define SHADOWMAP_TYPE_PCF_SOFT\n'+(mat.vertexColors?'#define USE_COLOR\n':'')+(mat.isMeshPhysicalMaterial?'#define PHYSICAL\n#define USE_CLEARCOAT\n':'');
 const vh=`#version 300 es
precision highp float;precision highp int;
#define attribute in
#define varying out
#define texture2D texture
${flags}
uniform mat4 modelMatrix,modelViewMatrix,projectionMatrix,viewMatrix;
uniform mat3 normalMatrix;uniform vec3 cameraPosition;uniform bool isOrthographic;
in vec3 position,normal;in vec2 uv;in vec3 color;
`;
 const fh=`#version 300 es
precision highp float;precision highp int;
#define varying in
out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
#define texture2D texture
#define textureCube texture
#define texture2DProj textureProj
#define texture2DLodEXT textureLod
#define texture2DGradEXT textureGrad
#define textureCubeLodEXT textureLod
${flags}
uniform mat4 viewMatrix;uniform vec3 cameraPosition;uniform bool isOrthographic;
vec4 linearToOutputTexel(vec4 v){return v;}
`;
 const vs=vh+unroll(sh.vertexShader,n),frag=fh+unroll(sh.fragmentShader,n);
 assert(vs.includes('vDirectionalShadowCoord'));
 assert(frag.includes('visibility157 = min('));
 if(name==='asphalt')assert(frag.includes('tunnelWave50')&&frag.includes('visibility157'));
 if(out){fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,name+'-'+n+'-vertex.glsl'),vs);fs.writeFileSync(path.join(out,name+'-'+n+'-fragment.glsl'),frag)}
}
for(const [name,mat] of [['floor',floor],['asphalt',road],['physical',physical]])for(const n of [1,2])shader(name,mat,n);
console.log('Three r147 standard, custom emissive asphalt and physical body shaders specialized for original garage and split race; compile/link fixture ready.');
