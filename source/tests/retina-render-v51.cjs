/* Resolution regression: real EffectComposer/ShaderPass and render-target sizing,
   mocked canvas/renderer only. Also exercises adaptive policy for a 3x phone. */
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js');global.THREE=THREE;
for(const f of ['CopyShader.js','LuminosityHighPassShader.js','EffectComposer.js','RenderPass.js','ShaderPass.js','UnrealBloomPass.js'])require(root+'/vendor/'+f);
const s=fs.readFileSync(root+'/index.html','utf8');
const canvas={width:0,height:0};let ratio=1,w=300,h=150;
const renderer={shadowMap:{},getPixelRatio:()=>ratio,setPixelRatio:r=>{ratio=r;renderer.setSize(w,h,false)},setSize:(W,H)=>{w=W;h=H;canvas.width=Math.floor(w*ratio);canvas.height=Math.floor(h*ratio)},getSize:v=>v.set(w,h)};
const c={THREE,renderer,canvas,innerWidth:844,innerHeight:390,window:{devicePixelRatio:3,visualViewport:{addEventListener(){}}},document:{getElementById:()=>null},MOB:true,addEventListener(){},console};
vm.createContext(c);const block=s.slice(s.indexOf('const PR=Math.min(window.devicePixelRatio'),s.indexOf('// ---------- небо, окружение, освещение ----------'));
const a=vm.runInContext(block+'\n({graphicsScales51,composer,finalPass,presentPass51,FinalShader,PresentShader51,resize})',c);
let rt=a.composer.readBuffer;assert.equal(a.composer.passes.length,4);assert(a.composer.passes.at(-1)===a.presentPass51);assert.equal(canvas.width,2532);assert.equal(canvas.height,1170);
assert.equal(Math.floor(rt.width),1688);assert.equal(Math.floor(rt.height),780);assert.equal(a.presentPass51.uniforms.upscale51.value,1);
assert.equal(a.finalPass.uniforms.texel50.value.x,1/1688);assert.equal(a.presentPass51.uniforms.sourceSize51.value.x,1688);
console.log('3x iPhone auto:',Math.floor(rt.width)+'×'+Math.floor(rt.height),'screen:',canvas.width+'×'+canvas.height);
function mode(m,adaptive=2.0){vm.runInContext('gfxMode51='+JSON.stringify(m)+';gfxAdaptive51='+adaptive+';resize()',c);return [Math.floor(a.composer.readBuffer.width),Math.floor(a.composer.readBuffer.height),canvas.width,canvas.height]}
assert.deepEqual(mode('native'),[2532,1170,2532,1170]);assert.equal(a.presentPass51.uniforms.upscale51.value,0);assert(!a.presentPass51.enabled,'same-resolution presentation copy is bypassed');
assert.deepEqual(mode('high'),[1899,877,2532,1170]);assert.deepEqual(mode('mid'),[1266,585,1899,877]);
assert.deepEqual(mode('auto',1.55),[1308,604,2532,1170]);
assert.deepEqual(mode('low'),[801,370,1266,585]);
c.innerWidth=390;c.innerHeight=844;assert.deepEqual(mode('native'),[1170,2532,1170,2532]);
const large=a.graphicsScales51('auto',3,1366,1024,2.2,true);
assert(large.scene*large.scene*1366*1024<2400001);
assert(large.display*large.display*1366*1024<4500001);
console.log('native, high, medium, economy, resize and tablet memory caps passed.');
const adapt=s.slice(s.indexOf('function adaptRes(raw,now){'),s.indexOf('// Mobile Touge: distribute'));
const cv={Math,MOB:true,window:{devicePixelRatio:3},state:'race',selTrack:'wangan',PR:2.0,frameN:200,autoPR:2.0,autoWan50:2.0,emaMs:16.7,adaptAt:0,goodMs:0,opts:()=>({res:'auto',fps:60}),applyOpts:()=>{}};
vm.createContext(cv);vm.runInContext(adapt,cv);
for(let f=0;f<500;f++)cv.adaptRes(16.7,f*16.7);assert.equal(cv.autoWan50,2.0);
for(let f=0;f<450;f++)cv.adaptRes(30,10000+f*30);assert.equal(cv.autoWan50,2.0); // V66 no automatic decrease at all
const hold=cv.autoWan50;cv.opts=()=>({res:'native',fps:60});cv.adaptRes(100,30000);assert(cv.autoWan50===hold);
console.log('V66 auto scene scale stays sharp during slowdown; native/high stay fixed.');
if(process.env.DRIFT_SHADER_TEST_DIR){const d=process.env.DRIFT_SHADER_TEST_DIR;fs.writeFileSync(path.join(d,'final51.json'),JSON.stringify(a.FinalShader));fs.writeFileSync(path.join(d,'present51.json'),JSON.stringify(a.PresentShader51))}
