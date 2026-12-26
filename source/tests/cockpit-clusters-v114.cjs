// Render production canvas instruments without browser WebGL. This optional
// visual QA uses the installed native canvas runtime, not a game dependency.
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),{createCanvas}=require('@napi-rs/canvas');
const s=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const a=vm.runInContext(pure+s.slice(s.indexOf('const COCKPIT114='),s.indexOf('function buildGlbInterior('))+'\n({CARS,drawCluster114})',vm.createContext({console}));
const out=process.env.OUT||'/tmp/clusters114';fs.mkdirSync(out,{recursive:true});
for(const [id,d] of Object.entries(a.CARS)){
 const canvas=createCanvas(768,256),car={def:d,cluster114:id,clCtx:canvas.getContext('2d'),clTex:{}};
 const mfd=createCanvas(256,156);if(id==='r34')car.mfd114={ctx:mfd.getContext('2d'),tex:{}};
 a.drawCluster114(car,91,4600,3,.54);assert(car.clTex.needsUpdate);fs.writeFileSync(out+'/'+id+'.png',canvas.toBuffer('image/png'));if(car.mfd114)fs.writeFileSync(out+'/r34-mfd.png',mfd.toBuffer('image/png'));
}
