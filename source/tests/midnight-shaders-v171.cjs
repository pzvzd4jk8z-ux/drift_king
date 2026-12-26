/* Compile actual captured NPC fragments using the matching Three r147
   shader chunks and material defines. Run with native GLES compiler. */
const fs=require('fs'),z=require('zlib'),path=require('path'),assert=require('assert'),T=require('../dist/vendor/three.min.js'),dir=process.argv[2]||'/tmp/mn153-glsl';
fs.mkdirSync(dir,{recursive:true});
const vm=require('vm'),mod=fs.readFileSync(path.join(__dirname,'../tools/midnight146-module.js'),'utf8');
const patch=vm.runInNewContext(mod.slice(mod.indexOf('function mnOpticShader171'),mod.indexOf('// FD rectangular raised'))+'\nmnOpticShader171');
let patched=0;
const resolve=s=>s.replace(/^[ \t]*#include +<([\w\d_]+)>/gm,(_,k)=>{assert(T.ShaderChunk[k],k);return resolve(T.ShaderChunk[k])});
let count=0;
for(const id of ['rx7','supra','r34','p930']){
 const j=JSON.parse(z.gunzipSync(fs.readFileSync(path.join(__dirname,'../dist/midnight153/'+id+'.bin'))));
 for(const [i,m] of j.materials.entries())if(m.vs){
 const def=['#define ENVMAP_TYPE_CUBE_UV','#define CUBEUV_TEXEL_WIDTH .0013020833333','#define CUBEUV_TEXEL_HEIGHT .0009765625','#define CUBEUV_MAX_MIP 8.0'];
 if(m.type==='MeshPhysicalMaterial')def.push('#define PHYSICAL');
 if(m.props.clearcoat>0)def.push('#define USE_CLEARCOAT');
 if(m.props.side===2)def.push('#define DOUBLE_SIDED');
 if(m.props.vertexColors)def.push('#define USE_COLOR');
 if(m.props.premultipliedAlpha)def.push('#define PREMULTIPLIED_ALPHA');
 for(const k of Object.keys(m.tex)){if(m.tex[k]!==null)def.push('#define USE_'+k.toUpperCase());if(k!=='envMap')def.push('#define USE_UV');if(k==='normalMap')def.push('#define USE_NORMALMAP_TANGENTSPACE')}
 if(m.props.alphaTest)def.push('#define USE_ALPHATEST');
 const prefix=`#version 300 es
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
`+[...new Set(def)].join('\n')+`
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
vec4 linearToOutputTexel(vec4 v){return v;}
`;
 const q=patch(m,id);if(q)patched++;const body=resolve(q||m.fs).replace(/\bNUM_[A-Z_]+\b/g,'0').replace(/\bUNION_CLIPPING_PLANES\b/g,'0');
 fs.writeFileSync(path.join(dir,id+'-'+i+'.glsl'),prefix+body);count++;
 }
}
assert(count>=28);assert(patched>=7);console.log(patched,'patched lamp shader variants');console.log(count,'real baked NPC material fragments expanded for GLES compilation.');
