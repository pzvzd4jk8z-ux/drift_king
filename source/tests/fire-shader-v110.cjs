const fs=require('fs'),vm=require('vm'),T=require('../dist/vendor/three.min.js'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),folder=process.argv[2];fs.mkdirSync(folder,{recursive:true});
const a=src.indexOf('function fireMaterial110()'),b=src.indexOf('function fireFX110(',a);
const materials=vm.runInNewContext(src.slice(a,b)+'\n({flame:fireMaterial110(),flash:flashMaterial111()})',{THREE:T});const mat=materials.flame;
const sm={};let i=src.indexOf('sm.onBeforeCompile=shader=>',b),j=src.indexOf('sm.customProgramCacheKey',i);
vm.runInNewContext(src.slice(i,j),{sm});
const smoke={vertexShader:T.ShaderLib.basic.vertexShader,fragmentShader:T.ShaderLib.basic.fragmentShader};sm.onBeforeCompile(smoke);
function resolve(s){return s.replace(/^[ \t]*#include +<([\w\d_]+)>/gm,(_,k)=>resolve(T.ShaderChunk[k])).replace(/\bNUM_[A-Z_]+\b/g,'0').replace(/\bUNION_CLIPPING_PLANES\b/g,'0')}
const common='#version 300 es\nprecision highp float; precision highp int;\n#define USE_MAP\n#define USE_UV\n';
const v=common+`#define attribute in
#define varying out
#define USE_INSTANCING
uniform mat4 modelMatrix, modelViewMatrix, projectionMatrix, viewMatrix;
uniform mat3 normalMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
in vec3 position,normal;
in vec2 uv;
in mat4 instanceMatrix;
`;
const f=common+`#define varying in
out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
#define texture2D texture
#define textureCube texture
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
vec4 linearToOutputTexel(vec4 v){return v;}
`;
for(const [name,sh] of [['flame',mat],['smoke',smoke],['flash',materials.flash]]){fs.writeFileSync(folder+'/'+name+'-vertex.glsl',v+resolve(sh.vertexShader));fs.writeFileSync(folder+'/'+name+'-fragment.glsl',f+resolve(sh.fragmentShader))}
