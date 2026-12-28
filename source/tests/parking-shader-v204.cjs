const fs=require('fs'),path=require('path'),assert=require('assert'),T=require('../dist/vendor/three.min.js');const d=process.argv[2];assert(d);
const resolve=s=>s.replace(/^[ \t]*#include +<([\w\d_]+)>/gm,(_,k)=>{assert(T.ShaderChunk[k],k);return resolve(T.ShaderChunk[k])}).replace(/\bNUM_[A-Z_]+\b/g,'0').replace(/\bUNION_CLIPPING_PLANES\b/g,'0');
const shared=`#version 300 es
precision highp float;precision highp int;
#define USE_INSTANCING
#define PHYSICAL
#define USE_MAP
#define USE_UV
#define USE_CLEARCOAT
#define DOUBLE_SIDED
#define USE_ENVMAP
#define ENVMAP_TYPE_CUBE_UV
#define CUBEUV_TEXEL_WIDTH .0013020833333
#define CUBEUV_TEXEL_HEIGHT .0009765625
#define CUBEUV_MAX_MIP 8.0
#define texture2D texture
#define textureCube texture
#define texture2DProj textureProj
#define texture2DLodEXT textureLod
#define texture2DGradEXT textureGrad
#define textureCubeLodEXT textureLod
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
`;
const vp=shared+`#define attribute in
#define varying out
uniform mat4 modelMatrix, modelViewMatrix, projectionMatrix;
uniform mat3 normalMatrix;
in vec3 position,normal;
in vec2 uv;
in mat4 instanceMatrix;
`;
const fp=shared+`#define varying in
out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
vec4 linearToOutputTexel(vec4 v){return v;}
`;
let count=0;for(const f of fs.readdirSync(d).filter(x=>x.endsWith('.json'))){const j=JSON.parse(fs.readFileSync(path.join(d,f)));fs.writeFileSync(path.join(d,j.ty.asset+'.vert'),vp+resolve(j.vs));fs.writeFileSync(path.join(d,j.ty.asset+'.frag'),fp+resolve(j.fs));count++}assert.equal(count,9);
console.log(count,'full vertex + fragment sources for the parking alarm');
