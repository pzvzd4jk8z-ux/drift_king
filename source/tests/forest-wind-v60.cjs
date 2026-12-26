const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js'),s=fs.readFileSync(root+'/index.html','utf8');
const take=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
const c=vm.runInNewContext(take('/*PURE-START*/','/*PURE-END*/')+'\n'+take('function rng41(seed)','function scenery41(')+take('function autumnTint57(','// Habitat-based forest growth.')+take('const forestWind60=','// Preserve coverage of small leaves')+'\n({forestWind60,forestWindPhase60,updateForestWind60,bakeTreeWind60,patchTreeWind60,windMaterial60,branchBuffer59,buildTree59,WIND_DECL60,WIND_BODY60})',{THREE});
const tree={x:22,z:17,y:0,a:.7,h:18,w:13,radius:.28,leanX:.23,leanZ:.12,k:2,edge:4};
const wood=c.branchBuffer59(),leaf=c.branchBuffer59();c.buildTree59(tree,wood,leaf,true);
for(const b of [wood,leaf]){assert.equal(b.wind.length,b.v.length/3*4);assert(b.wind.every(v=>Number.isInteger(v)&&v>=-127&&v<=127))}
const fixed={v:[22,0,17,22,18,17],wind:[]},fixedLeaf={v:[22,0,17,22,18,17],wind:[]};
c.bakeTreeWind60(fixed,0,tree,false);c.bakeTreeWind60(fixedLeaf,0,tree,true);
assert(fixed.wind.slice(0,4).every(v=>v===0));assert(fixedLeaf.wind.slice(0,4).every(v=>v===0));
assert.deepEqual(Array.from(fixed.wind.slice(4,6)),Array.from(fixedLeaf.wind.slice(4,6)),'same branch bend');
assert(fixed.wind.slice(6).every(x=>x===0));assert(fixedLeaf.wind.slice(6).some(x=>x!==0));
function displacement(b,i,phase){
 const a=b.wind.slice(i*4,i*4+4).map(n=>n/127),slow=(a[0]*phase[0]+a[1]*phase[1])*.180,fast=(a[2]*phase[2]+a[3]*phase[3])*.052;
 return [slow*.88+fast*.34,fast*.21,slow*.47-fast*.82];
}
let max=0,vel=0,top=0;const len=v=>Math.hypot(...v);
for(let f=0;f<360;f++){const p=c.forestWindPhase60(f/60),q=c.forestWindPhase60((f+1)/60);top=Math.max(top,len(displacement(fixed,1,p)));
 for(let i=0;i<leaf.v.length/3;i++){const a=displacement(leaf,i,p),b=displacement(leaf,i,q);max=Math.max(max,len(a));vel=Math.max(vel,len(a.map((x,j)=>x-b[j]))*60)}
}
assert(max<.235&&max>.095);assert(top>.12&&top<.19);assert(vel<.55,'gentle no abrupt motion');
const uniform=c.forestWind60,vector=uniform.value;c.updateForestWind60(.016);assert.strictEqual(c.forestWind60,uniform);assert.strictEqual(uniform.value,vector);
for(const [name,shaderLib] of [['basic',THREE.ShaderLib.basic],['standard',THREE.ShaderLib.standard],['depth',THREE.ShaderLib.depth]]){
 const sh={uniforms:{},vertexShader:shaderLib.vertexShader};c.patchTreeWind60(sh);assert(sh.uniforms.uForestWind60===uniform);assert(sh.vertexShader.includes(c.WIND_DECL60)&&sh.vertexShader.includes(c.WIND_BODY60));assert(!sh.vertexShader.includes('undefined'));console.log(name,'real Three r147 vertex shader wind injection verified')
}
assert(!/\b(?:sin|cos|texture2D|texture)\s*\(/.test(c.WIND_BODY60));
assert(s.includes("if(state==='race'&&(selTrack==='touge'||selTrack==='arena'))updateForestWind60(dt)"));
if(process.env.WIND_SHADER_OUT)fs.writeFileSync(process.env.WIND_SHADER_OUT,JSON.stringify({decl:c.WIND_DECL60,body:c.WIND_BODY60,phases:[0,1.3,2.6,3.9,5.2].map(t=>c.forestWindPhase60(t))}));
console.log('wind movement: maximum tree crown',max.toFixed(3),'m, top bend',top.toFixed(3),'m, crown velocity',vel.toFixed(3),'m/s');
