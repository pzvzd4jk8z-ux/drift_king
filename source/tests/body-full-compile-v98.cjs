/* Expand the actual patched Three r147 fragment shader using its own chunks.
   Native compile helper uses GLES3 compatibility prefix and no shadow lights,
   but enables the actual clearcoat and cubeUV reflection paths. */
const fs=require('fs'),path=require('path'),T=require('../dist/vendor/three.min.js');
const folder=process.argv[2];if(!folder)throw Error('Provide native glass fixture directory');
function resolve(s){return s.replace(/^[ \t]*#include +<([\w\d_]+)>/gm,(_,k)=>{if(!(k in T.ShaderChunk))throw Error(k);return resolve(T.ShaderChunk[k])})}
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
#define PHYSICAL
#define USE_MAP
#define USE_UV
#define USE_COLOR
#define USE_CLEARCOAT
#define USE_ENVMAP
#define ENVMAP_TYPE_CUBE_UV
#define CUBEUV_TEXEL_WIDTH 0.0013020833333
#define CUBEUV_TEXEL_HEIGHT 0.0009765625
#define CUBEUV_MAX_MIP 8.0
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
vec4 linearToOutputTexel(vec4 v){return v;}
`;
for(const file of fs.readdirSync(folder).filter(n=>n.endsWith('.json'))){
 const f=JSON.parse(fs.readFileSync(path.join(folder,file),'utf8'));
 let body=resolve(f.shader).replace(/\bNUM_[A-Z_]+\b/g,'0').replace(/\bUNION_CLIPPING_PLANES\b/g,'0');
 fs.writeFileSync(path.join(folder,f.id+'.glsl'),prefix+body);
}
