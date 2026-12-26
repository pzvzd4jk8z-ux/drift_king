const fs=require('fs'),vm=require('vm'),T=require('../dist/vendor/three.min.js');
const src=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8'),steamMat={};
const a=src.indexOf('steamMat.onBeforeCompile=shader=>'),b=src.indexOf('steamMat.customProgramCacheKey',a);
vm.runInNewContext(src.slice(a,b),{steamMat});
const shader={vertexShader:T.ShaderLib.basic.vertexShader,fragmentShader:T.ShaderLib.basic.fragmentShader};steamMat.onBeforeCompile(shader);
function resolve(s){return s.replace(/^[ \t]*#include +<([\w\d_]+)>/gm,(_,k)=>resolve(T.ShaderChunk[k])).replace(/\bNUM_[A-Z_]+\b/g,'0').replace(/\bUNION_CLIPPING_PLANES\b/g,'0')}
const common='#version 300 es\nprecision highp float; precision highp int;\n#define USE_MAP\n#define USE_UV\n';
const vert=common+`#define attribute in
#define varying out
#define USE_INSTANCING
uniform mat4 modelMatrix, modelViewMatrix, projectionMatrix, viewMatrix;
uniform mat3 normalMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
in vec3 position,normal;
in vec2 uv;
in mat4 instanceMatrix;
`+resolve(shader.vertexShader);
const frag=common+`#define varying in
out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
#define texture2D texture
#define textureCube texture
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
vec4 linearToOutputTexel(vec4 v){return v;}
`+resolve(shader.fragmentShader);
fs.mkdirSync(process.argv[2],{recursive:true});fs.writeFileSync(process.argv[2]+'/vertex.glsl',vert);fs.writeFileSync(process.argv[2]+'/fragment.glsl',frag);
