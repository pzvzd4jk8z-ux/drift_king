/* The actual prepared 930 panes, the production fracture shader and V150
   glass replacement; run optional GLES full shader compile on OUT folder. */
const fs=require('fs'), vm=require('vm'), path=require('path'), assert=require('assert'), T=require('../dist/vendor/three.min.js');
const root=path.resolve(__dirname,'..'),dist=fs.readFileSync(process.env.BASE115||root+'/dist/index.html','utf8');
const code=dist.slice(dist.indexOf('const fractureGLSL93='),dist.indexOf('function glassUniform93('));
const staged=fs.readFileSync(root+'/tools/porsche150-glass.js','utf8');
assert(dist.includes(staged.trim()),'production must inline the validated glass module');
const texture=new T.Texture(),ctx=vm.createContext({THREE:T,glassTexture93:()=>texture,glassFacetTexture96:()=>texture});
const fn=vm.runInContext(code+staged+'\nporscheGlass146',ctx);
const src=require('./porsche148-asset.cjs')(T);
const c={bodyG:new T.Group(),porsche148:true};
const original=new Map();
for(const m of src){
 const nm=m.name.split('__')[0];
 if(!/^(frontGlass|rearGlass|(side|quarter)[LR])$/.test(nm))continue;
 const pane=new T.Mesh(m.geometry.clone(),new T.MeshPhysicalMaterial({color:'#b9c9d1',roughness:.08,transparent:true,opacity:.2,metalness:.04,clearcoat:1,depthWrite:false,envMap:texture,envMapIntensity:1.55,side:T.DoubleSide}));
 pane.name=nm==='frontGlass'?'930 curved front windshield':nm==='rearGlass'?'930 sloped rear window':nm.startsWith('side')?'930 main side glass':'930 rear quarter pane';
 original.set(pane,{position:pane.geometry.attributes.position.array.slice(),normal:pane.geometry.attributes.normal.array.slice(),idx:pane.geometry.index.array.slice(),mat:pane.material});
 c.bodyG.add(pane);
}
const other=new T.Mesh(new T.BoxGeometry(),new T.MeshPhysicalMaterial({color:'white',opacity:.8,transparent:true}));other.name='930 optical lens';c.bodyG.add(other);const unchanged=other.material;
fn(c);assert(c.porschePanes146.length===6&&other.material===unchanged);
assert(new Set(c.porschePanes146.map(p=>p.m.material)).size===6);
for(const [i,p] of c.porschePanes146.entries()){
 const m=p.m,g=m.geometry,old=original.get(m),mat=m.material;
 assert.deepStrictEqual(g.attributes.position.array,old.position);assert.deepStrictEqual(g.attributes.normal.array,old.normal);assert.deepStrictEqual(g.index.array,old.idx);
 assert.equal(mat.opacity,.18);assert(mat.transparent&&!mat.depthWrite&&mat.side===T.DoubleSide);assert(mat.color.r===.007&&mat.color.g===.019&&mat.color.b===.027);
 assert(mat.envMap===texture&&mat.envMapIntensity===.92&&mat.clearcoat<.25&&mat.metalness===0);
 const sh={uniforms:{},vertexShader:T.ShaderLib.physical.vertexShader,fragmentShader:T.ShaderLib.physical.fragmentShader};
 mat.onBeforeCompile(sh);
 assert(sh.vertexShader.includes('aGlassRest146'));assert(sh.fragmentShader.includes('reflect150*=cap150/(cap150+peak150)'));assert(sh.fragmentShader.includes('gl_FrontFacing?0.:1.'));assert(sh.fragmentShader.includes('#ifdef FLIP_SIDED')); assert(sh.fragmentShader.includes('endGlass95'));assert(sh.fragmentShader.includes('if(hit146.z>.001)'));
 assert(sh.uniforms.break93.value[p.zone]===p.hit);p.hit.z=.7;assert(sh.uniforms.break93.value[p.zone].z===.7);
 assert(sh.fragmentShader.lastIndexOf('diffuseColor.a=alpha150;')<sh.fragmentShader.lastIndexOf('#include <output_fragment>'));
 if(process.env.OUT){fs.mkdirSync(process.env.OUT,{recursive:true});fs.writeFileSync(path.join(process.env.OUT,'p930-glass-'+i+'.json'),JSON.stringify({id:'p930-glass-'+i,shader:sh.fragmentShader}));}
}
// The implemented optical transfer, with HDR values spanning dark cabin
// to bright garage/sky, remains transmitting at every tangent angle.
for(const inside of [false,true])for(const nd of [0,.16,.4,.7,1])for(const peak of [0,.005,.04,.5,2,12,100]){
 const g=(1-nd)**3.2,alpha=inside?.075+.115*g:1-(.833333**(1+.52*g))+.018*g,cap=(.086+(.205-.086)*g)*(inside?.53:1),reflection=peak*cap/(peak+cap);
 assert(alpha>=.074&&alpha<.27);assert(reflection<=cap);
 // In linear output, a completely black cabin remains non-white; on an
 // already-bright background the scene remains visible rather than painted.
 assert(reflection+alpha*.027<.22);assert((1-alpha)>.73);
}
console.log('P930 V150: six exact fitted panes, fixture lighting HDR bounds, individual fractures and non-glass optical meshes unchanged PASS');
