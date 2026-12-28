const fs=require('fs'),vm=require('vm'),T=require('../dist/vendor/three.min.js'),zlib=require('zlib'),assert=require('assert'),path=require('path');
const source=fs.readFileSync('dist/index.html','utf8'),chunk=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return source.slice(i,j)};
const env=new T.Texture(),show={value:0},ctx=vm.createContext({THREE:T,dynEnvRT:{texture:env},finalPass:{uniforms:{showroom:show}}});
const a=vm.runInContext(chunk('const AUTO_GLSL_COMMON=','function panelUniformsOf(')+chunk('const GX=2500,GZ=2500;','function computeGlbGlassFit(')+chunk('function neoCoat202(','function neoClone177(')+chunk('function mnCoat202(','async function mnLoad153(')+chunk('function makeAutoPartMat(','function grilleTex(')+chunk('function mnOpticShader171(','// FD rectangular raised')+'\n({neoCoat202,mnCoat202,makeAutoPartMat,mnOpticShader171})',ctx);
const original=new T.MeshStandardMaterial({name:'BellusMare | blue',color:new T.Color(.005,.077,.32),roughness:.235,metalness:.34});
const m=a.neoCoat202(original);assert(m.isMeshPhysicalMaterial&&m.color.equals(original.color)&&m.envMap===env&&m.envMapIntensity===1.46);assert.equal(m.clearcoat,1);assert.equal(m.userData.paintFinish202.value,0);
const stage=()=>({uniforms:{},vertexShader:T.ShaderLib.physical.vertexShader,fragmentShader:T.ShaderLib.physical.fragmentShader});
const sh=stage();m.onBeforeCompile(sh);
assert(sh.fragmentShader.includes('roughnessFactor=dkPaintR202(diffuseColor.rgb,uFinish202)'));assert(sh.fragmentShader.includes('outgoingLight=mix(outgoingLight,coatDK,coatWeightDK)'));m.userData.paintFinish202.value=3;assert.equal(sh.uniforms.uFinish202.value,3);assert.strictEqual(sh.uniforms.dkShowroom,show);
const part=a.makeAutoPartMat(),sh2=stage();part.onBeforeCompile(sh2);assert(sh2.fragmentShader.includes('dkPaintR202(diffuseColor.rgb,uFinish86)'));assert.equal(part.envMapIntensity,1.46);
const dir=process.argv[2]||'/tmp/paint202-glsl';fs.mkdirSync(dir,{recursive:true});
const resolve=s=>s.replace(/^[ \t]*#include +<([\w\d_]+)>/gm,(_,k)=>{assert(T.ShaderChunk[k],k);return resolve(T.ShaderChunk[k])});
function write(name,fragment,defines=[]){const prefix=`#version 300 es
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
#define ENVMAP_TYPE_CUBE_UV
#define CUBEUV_TEXEL_WIDTH .0013020833333
#define CUBEUV_TEXEL_HEIGHT .0009765625
#define CUBEUV_MAX_MIP 8.0
#define PHYSICAL
#define USE_ENVMAP
#define USE_CLEARCOAT
`+[...new Set(defines)].join('\n')+`
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
vec4 linearToOutputTexel(vec4 v){return v;}
`;fs.writeFileSync(path.join(dir,name+'.glsl'),prefix+resolve(fragment).replace(/\bNUM_[A-Z_]+\b/g,'0').replace(/\bUNION_CLIPPING_PLANES\b/g,'0'));}
write('z33-actual',sh.fragmentShader);write('player-kit',sh2.fragmentShader);
let count=0;
for(const id of ['p930','rx7','supra','r34']){
 let r=fs.readFileSync('dist/midnight153/'+id+'.bin');if(r[0]===31)r=zlib.gunzipSync(r);const j=JSON.parse(r.subarray(0,5).toString()==='MN156'?r.toString('utf8',12,12+r.readUInt32LE(8)):r.toString('utf8'));
 for(const [i,q] of j.materials.entries()){
  if(!q.fs||!q.fs.includes('float paintR=')&&!q.fs.includes('float pR='))continue;
  const mat=new T[q.type](q.props),u={},fs171=a.mnOpticShader171(q,id)||q.fs,fs202=a.mnCoat202(fs171,u,mat);
  assert.equal(mat.envMapIntensity,1.46);assert(fs202.includes('outgoingLight=mix(outgoingLight,coatDK,coatWeightDK)'),id);
  if(id==='p930')assert.strictEqual(u.dkShowroom,show);
  const defs=[];if(q.props.side===2)defs.push('#define DOUBLE_SIDED');if(q.props.vertexColors)defs.push('#define USE_COLOR');
  if(q.props.premultipliedAlpha)defs.push('#define PREMULTIPLIED_ALPHA');
  for(const [k,v] of Object.entries(q.tex))if(v!==null&&k!=='envMap'){defs.push('#define USE_'+k.toUpperCase(),'#define USE_UV');if(k==='normalMap')defs.push('#define USE_NORMALMAP_TANGENTSPACE')}
  write(id+'-'+i,fs202,defs);count++;
 }
}
assert(count===7,count);console.log('Native Z33 shader, factory colour, shared physical paint/finish, attached parts, all Mid Night baked shell/kit shaders:',count);
