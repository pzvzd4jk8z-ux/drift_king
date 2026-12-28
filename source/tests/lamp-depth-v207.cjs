const fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');const s=fs.readFileSync(process.argv[2]||__dirname+'/../dist/index.html','utf8');
const x=s.slice(s.indexOf('const lampUnits19='),s.indexOf('// mm: centre, radius, depth at bezel, colour.'));
const api=vm.runInNewContext(x+';({lampUnits19,lampCuts19,lampDepth207})',{THREE,glassV6:()=>true});
const path=require('path'),out=process.argv[3]||'/tmp/lamp-depth-v207';fs.mkdirSync(out,{recursive:true});
const resolve=s=>s.replace(/^[ \t]*#include +<([\w\d_]+)>/gm,(_,k)=>{assert(THREE.ShaderChunk[k],k);return resolve(THREE.ShaderChunk[k])}).replace(/\bNUM_[A-Z_]+\b/g,'0').replace(/\bUNION_CLIPPING_PLANES\b/g,'0');
const common=`#version 300 es
precision highp float;precision highp int;
#define DEPTH_PACKING 3201
#define DOUBLE_SIDED
#define texture2D texture
#define textureCube texture
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
`;
const vp=common+`#define attribute in
#define varying out
uniform mat4 modelMatrix, modelViewMatrix, projectionMatrix;
uniform mat3 normalMatrix;
in vec3 position,normal;
in vec2 uv;
`;
const fp=common+`#define varying in
out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
`;
for(const id of Object.keys(api.lampUnits19)){
 const d=api.lampCuts19(id,true),k=api.lampCuts19(id,false);
 assert(d.match(/discard;/g).length===api.lampUnits19[id].length);
 for(const line of d.split('\n').map(l=>l.trim()).filter(l=>l.includes('discard;')))assert(k.includes(line));
 assert(!/diffuseColor|hasK|paintW|undefined|NaN/.test(d));
 const m=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshStandardMaterial());api.lampDepth207({def:{id}},m);const sh={vertexShader:THREE.ShaderLib.depth.vertexShader,fragmentShader:THREE.ShaderLib.depth.fragmentShader};
 m.customDepthMaterial.onBeforeCompile(sh);
 assert(sh.vertexShader.includes('restLamp207=aRest72;'));assert(sh.fragmentShader.includes(d));
 fs.writeFileSync(path.join(out,id+'.vert'),vp+resolve(sh.vertexShader));fs.writeFileSync(path.join(out,id+'.frag'),fp+resolve(sh.fragmentShader));
 console.log(id,api.lampUnits19[id].length,'same visible/depth discard + all shader identifiers valid');
}
