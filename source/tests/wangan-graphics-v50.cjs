/* V50 regression. Execute the actual Wangan builder (Three geometry/materials,
   Canvas methods stubbed for non-road decals, no WebGL context required). */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js');
const s=fs.readFileSync(root+'/index.html','utf8');
const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
function chunk(a,b){const x=s.indexOf(a),y=s.indexOf(b,x+a.length);assert(x>=0&&y>x,[a,b]);return s.slice(x,y)}
function mkCanvas(w,h){return {width:w,height:h,getContext(){const noop=()=>{},grad={addColorStop:noop};return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:t=>({width:t.length*10})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)})}}}
const ctx={THREE,console,MOB:true,C:x=>new THREE.Color(x).convertSRGBToLinear(),HDR:(x,k)=>new THREE.Color(x).convertSRGBToLinear().multiplyScalar(k),mkCanvas,renderer:{capabilities:{getMaxAnisotropy:()=>8}},state:'menu',terrainH:null,traffic:null,trafView:null,trafDens:1,tunF:0,applyEnv:()=>{},buildMini:()=>{},makeTrafficView:()=>({update(){}}),Image:class {set src(p){assert(fs.existsSync(path.join(root,p)),p);this.width=this.height=512;if(this.onload)this.onload()}}};
vm.createContext(ctx);
const code=pure+
 chunk('function sweep(tr,prof,o){','let track=null,trackGroup')+
 chunk('function rng41(seed)','// Each species has its own branch skeleton.')+
 chunk('function facade41(){','function parking41(')+
 chunk('function pkMergeBoxes(','function pkSignTex(')+
 chunk('function field50(seed,','function wanLightsTex(')+
 chunk('function trafficTypes43(){','// Individual panel seams')+
 chunk('function urbanFacade43(style)','// ---------- автомобиль (процедурная 3D-модель)')+
 '\nconst WAN_DENS=[[14,5],[26,10],[38,14]];function windowsTex(){return facade41()}\n'+
 chunk('const FinalShader={','const finalPass=')+
 '\n({Track,TRACKS,wanRoadPixels50,wanTexture50,wanConcrete50,wanRoadMaterial50,buildWangan,FinalShader})';
const a=vm.runInContext(code,ctx);
const p=a.wanRoadPixels50(5,true),same=a.wanRoadPixels50(5,true);assert(Buffer.from(p.data).equals(Buffer.from(same.data)));
let sum=0,count=0,max=0;
for(let y=2;y<510;y++)for(let x=14;x<498;x++){
 if(Math.abs(x+.5-Math.round((x+.5)*5/512)*512/5)<5)continue;
 const d=p.data[(y*512+x)*4],d1=p.data[(y*512+x+1)*4];
 if(d>70||d1>70)continue;const delta=Math.abs(d-d1);sum+=delta;count++;max=Math.max(max,delta)
}
assert(sum/count<.45&&max<=2, 'road contains excessive high-frequency grain: '+sum/count);
const tex=a.wanTexture50(p);assert(tex.generateMipmaps&&tex.minFilter===THREE.LinearMipmapLinearFilter&&tex.anisotropy===8);
console.log('asphalt high-frequency adjacent difference:',(sum/count).toFixed(3),'max:',max);
const tr=new a.Track(a.TRACKS.wangan),g=new THREE.Group();a.buildWangan(tr,g);
const roads=g.children.filter(m=>m.material?.userData && m.material.customProgramCacheKey?.().startsWith('wanRoad50'));
const roadMats=[...new Set(roads.map(m=>m.material))];assert.equal(roadMats.length,2,'two road surface materials, independently tiled for visibility culling');assert(roads.length>2);
assert(g.children.length>50,'track geometry did not build');
assert(g.children.every(m=>!(m.isInstancedMesh&&m.material?.blending===THREE.AdditiveBlending&&m.geometry?.type==='PlaneGeometry')),'old road light planes are still present');
for(let i=0;i<roadMats.length;i++){
 const r={material:roadMats[i]},shader={uniforms:{},vertexShader:THREE.ShaderLib.standard.vertexShader,fragmentShader:THREE.ShaderLib.standard.fragmentShader};
 r.material.onBeforeCompile(shader);assert(shader.fragmentShader.includes('totalEmissiveRadiance+=diffuseColor.rgb*soft50'));if(shader.uniforms.mnRoadHeads171){assert(shader.uniforms.mnRoadHeads171.value.length===4);assert(shader.fragmentShader.includes('float beam171='));}
 if(process.env.DRIFT_SHADER_TEST_DIR)fs.writeFileSync(path.join(process.env.DRIFT_SHADER_TEST_DIR,'road50-'+i+'.json'),JSON.stringify(shader))
}
assert(a.FinalShader.fragmentShader.includes('aaRoad50')&&a.FinalShader.uniforms.texel50);
if(process.env.DRIFT_SHADER_TEST_DIR){const d=process.env.DRIFT_SHADER_TEST_DIR;fs.writeFileSync(path.join(d,'final50.json'),JSON.stringify(a.FinalShader));fs.writeFileSync(path.join(d,'road50.rgba'),p.data)}
console.log('Wangan actual builder passed:',g.children.length,'children, shader light pools only, blend texture verified.');
// Current Auto preserves sharpness; only explicitly chosen dynamic mode may reduce it.
const scaleCode=chunk('function adaptRes(raw,now){','// Mobile Touge: distribute');
const cv={Math,MOB:true,window:{devicePixelRatio:3},state:'race',selTrack:'wangan',PR:2.0,frameN:200,autoPR:2.0,autoWan50:2.0,emaMs:16.7,adaptAt:0,goodMs:0,opts:()=>({res:'auto',fps:60}),applyOpts:()=>{}};
vm.createContext(cv);vm.runInContext(scaleCode,cv);
for(let f=0;f<500;f++)cv.adaptRes(16.7,f*16.7);
assert.equal(cv.autoWan50,2.0);
for(let f=0;f<200;f++)cv.adaptRes(30,10000+f*30);
assert.equal(cv.autoWan50,2.0);
cv.opts=()=>({res:'dyn',fps:60});for(let f=0;f<200;f++)cv.adaptRes(30,20000+f*30);assert(cv.autoWan50<2&&cv.autoWan50>=1.2);
cv.opts=()=>({res:'high',fps:60});const keep=cv.autoWan50;cv.adaptRes(100,30000);assert.equal(cv.autoWan50,keep);
console.log('sharp Auto and High fixed; explicitly selected dynamic resolution still adapts.');
