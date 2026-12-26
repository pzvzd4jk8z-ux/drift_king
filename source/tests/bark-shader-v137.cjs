const fs=require('fs'),vm=require('vm'),assert=require('assert'),T=require('../dist/vendor/three.min.js'),path=require('path');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),chunk=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const ctx={THREE:T,forestWind60:{value:new T.Vector4()}};
const make=vm.runInNewContext(chunk('const WIND_DECL60=','// V61: baked')+chunk('function barkMaterial137(','function forestStatic59(')+'\nbarkMaterial137',ctx);
const m=make(new T.Texture()),sh={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}};m.onBeforeCompile(sh);
assert(m.roughness===1&&m.metalness===0&&m.envMapIntensity===.62&&m.customProgramCacheKey().includes('137'));
assert.equal((sh.fragmentShader.match(/texture2D\(/g)||[]).length,(T.ShaderLib.standard.fragmentShader.match(/texture2D\(/g)||[]).length);
assert(sh.fragmentShader.includes('sampledDiffuseColor.a')&&sh.fragmentShader.includes('material.specularColor*=.22'));
const resolve=x=>x.replace(/^[ \t]*#include +<([\w\d_]+)>/gm,(_,k)=>resolve(T.ShaderChunk[k]));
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
#define STANDARD
#define USE_MAP
#define USE_UV
#define USE_COLOR
#define DOUBLE_SIDED
#define USE_ENVMAP
#define ENVMAP_TYPE_CUBE_UV
#define CUBEUV_TEXEL_WIDTH .0013020833333
#define CUBEUV_TEXEL_HEIGHT .0009765625
#define CUBEUV_MAX_MIP 8.0
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
vec4 linearToOutputTexel(vec4 v){return v;}
`;
let body=resolve(sh.fragmentShader).replace(/\bNUM_DIR_LIGHTS\b/g,'1').replace(/\bNUM_HEMI_LIGHTS\b/g,'1').replace(/\bNUM_[A-Z_]+\b/g,'0').replace(/\bUNION_CLIPPING_PLANES\b/g,'0');
fs.writeFileSync('/tmp/bark137.glsl',prefix+body);console.log('Production bark material: no extra texture reads; packed height, roughness and matte specular verified');
