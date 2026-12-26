const fs=require('fs'),path=require('path'),assert=require('assert'),T=require('../dist/vendor/three.min.js'),dir=process.argv[2];assert(dir);
const resolve=s=>s.replace(/^[ \t]*#include +<([\w\d_]+)>/gm,(_,k)=>{assert(T.ShaderChunk[k],k);return resolve(T.ShaderChunk[k])});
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
#define ENVMAP_TYPE_CUBE_UV
#define CUBEUV_TEXEL_WIDTH .0013020833333
#define CUBEUV_TEXEL_HEIGHT .0009765625
#define CUBEUV_MAX_MIP 8.0
#define PHYSICAL
#define USE_CLEARCOAT
#define USE_MAP
#define USE_UV
#define DOUBLE_SIDED
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
vec4 linearToOutputTexel(vec4 v){return v;}
`;
let n=0;for(const f of fs.readdirSync(dir).filter(n=>n.endsWith('.json'))){const j=JSON.parse(fs.readFileSync(path.join(dir,f)));if(!j.ty)continue;assert(j.fs.includes('totalEmissiveRadiance+=emission172'));fs.writeFileSync(path.join(dir,j.ty.asset+'.glsl'),prefix+resolve(j.fs).replace(/\bNUM_[A-Z_]+\b/g,'0').replace(/\bUNION_CLIPPING_PLANES\b/g,'0'));n++}
assert.equal(n,13);console.log(n,'complete traffic shader variants expanded for native GLES.');
