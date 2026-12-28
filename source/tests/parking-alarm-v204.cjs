const fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),{performance}=require('perf_hooks');
const s=fs.readFileSync('dist/index.html','utf8'),chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const pure=chunk('/*PURE-START*/','/*PURE-END*/'),alarm=chunk('// V204: physical alarm event', '// V204: park actual highway vehicle bodies');
let sound=[];const a=vm.runInNewContext(pure+alarm+'\n({Vehicle,CARS,Track,TRACKS,startParkAlarm204,tickParkAlarms204,clearParkAlarms204,parkAlarmPattern204})',{state:'race',audio:{live198:true,parkAlarm:o=>sound.push(o)},AUDIO_PROFILES198:{prius:[0,0,0,0,0,'horn',.8],jimnyja:[0,0,0,0,0,'siren',.8]}});
const T={parkGrid66:new Map(),parkAlarmMeshes204:new Map()},o={asset:'prius'},other={asset:'jimnyja'};
const attr=()=>new THREE.InstancedBufferAttribute(new Float32Array(2),1);
const near=attr(),far=attr();T.parkAlarmMeshes204.set(o,[{attribute:near,index:0},{attribute:far,index:0}]);T.parkAlarmMeshes204.set(other,[{attribute:near,index:1},{attribute:far,index:1}]);
assert(a.startParkAlarm204(T,o));assert(!a.startParkAlarm204(T,o),'contact cannot restart alarm');assert.equal(sound.length,1);
a.tickParkAlarms204(T,.64);assert.equal(near.getX(0),0);a.tickParkAlarms204(T,.02);assert.equal(near.getX(0),1);assert.equal(far.getX(0),1);assert.equal(near.getX(1),0);
a.tickParkAlarms204(T,.4);assert.equal(near.getX(0),0);a.tickParkAlarms204(T,.4);assert.equal(near.getX(0),1);
assert(a.startParkAlarm204(T,other));assert.equal(sound.length,2);
a.tickParkAlarms204(T,.66);assert.equal(near.getX(1),1);assert.equal(far.getX(1),1);a.clearParkAlarms204(T);assert.equal(near.getX(0),0);assert.equal(near.getX(1),0);assert.equal(far.getX(0),0);assert.equal(T.parkAlarmActive204.size,0);
const b=vm.runInNewContext(alarm+'\n({startParkAlarm204,tickParkAlarms204})',{}),muted={parkGrid66:new Map(),parkAlarmMeshes204:new Map([[o,[{attribute:near,index:0}]]])};
b.startParkAlarm204(muted,o);b.tickParkAlarms204(muted,.1);assert.equal(near.getX(0),1,'lights independent of AudioContext');b.tickParkAlarms204(muted,7);assert.equal(near.getX(0),0);assert.equal(muted.parkAlarmActive204.size,0);
assert(s.includes("startParkAlarm204(track,o)")&&s.includes('tickParkAlarms204(track,Math.min(.2,raw/1000))'));
console.log('Alarm starts on individual collider, exact both LODs, timed with horn, repeated impact debounced, works muted, clean expiry/garage PASS');
// Compile the actual parking shader code in the same context as Wangan.
const tr=chunk('function trafficTypes43()','function urbanFacade43(');
const c=vm.runInNewContext(pure+tr+'\n({trafficTypes43,trafficMaterial44})',{THREE,console,performance,MOB:true,C:x=>new THREE.Color(x),glowTex:()=>new THREE.Texture()});
const names=['prius','swift','civic','corolla','hilux','hiace','jimnyja','subaru','isuzu2'];
const out=process.argv[2]||'/tmp/park204-glsl';fs.mkdirSync(out,{recursive:true});
for(const ty of c.trafficTypes43().filter(x=>names.includes(x.asset))){
 const mat=c.trafficMaterial44({...ty,park204:true},new THREE.Texture(),null);
 const sh={vertexShader:THREE.ShaderLib.physical.vertexShader,fragmentShader:THREE.ShaderLib.physical.fragmentShader,uniforms:{}};mat.onBeforeCompile(sh);
 assert(mat.userData.trafficNight172.value===0);assert(sh.vertexShader.includes('attribute float parkAlarm204'));assert(!sh.vertexShader.includes('attribute vec4 scar44;'));assert(!sh.vertexShader.includes('vScar44=scar44'));assert(sh.fragmentShader.includes('clamp(vParkAlarm204,0.,1.)'));assert(sh.fragmentShader.includes('max(blink172,alarm204)'));
 const road=c.trafficMaterial44(ty,new THREE.Texture(),null);assert(road.customProgramCacheKey()!==mat.customProgramCacheKey());
 fs.writeFileSync(out+'/'+ty.asset+'.json',JSON.stringify({ty,vs:sh.vertexShader,fs:sh.fragmentShader}));
}
console.log(names.length,'parking shader variants: real lamp masks, idle off and single-instance alarm, no extra attribute slot');
