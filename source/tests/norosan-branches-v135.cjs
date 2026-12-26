const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),THREE=require('../dist/vendor/three.min.js');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const a=vm.runInNewContext(pure+s.split('function rng41(seed)')[1].split('\n')[0].replace(/^/,'function rng41(seed)')+chunk('function bakeTreeWind60(','const WIND_DECL60=')+chunk('function stemShape61(','// V59: every tree')+chunk('function noroTree87(','// A single terrain plane')+'\n({noroTree87})',{console,THREE,C:x=>new THREE.Color(x).convertSRGBToLinear()});
const make=()=>({v:[],uv:[],col:[],idx:[],wind:[],seams:[]});
let samples=0,worst=0,totalTris=0;
for(const cherry of [false,true])for(const edge of [5.0,8.5,12,24,44])for(const seed of [13501,13502]){
 const wood=make(),leaf=make(),t={x:0,y:0,z:0,h:cherry?13.5:19,w:7.3,radius:.52,age:2,cherry,edge,inx:1,inz:0,seed,ground:()=>0};
 a.noroTree87(t,wood,leaf,true);assert(wood.wind.length===wood.v.length/3*4&&leaf.wind.length===leaf.v.length/3*4,'wind geometry matches');
 assert(wood.v.every(Number.isFinite)&&leaf.v.every(Number.isFinite));
 // Leaf sprigs have disjoint contiguous vertex blocks. Their centre
 // must be very close to a real rendered wood vertex, including bent cards.
 const N=edge<7.8?6:4;
 for(let i=0;i<leaf.v.length;i+=N*3){
  let x=0,y=0,z=0;for(let k=0;k<N;k++){x+=leaf.v[i+k*3]/N;y+=leaf.v[i+k*3+1]/N;z+=leaf.v[i+k*3+2]/N}
  if(N===6){x=(leaf.v[i+3]+leaf.v[i+12])*.5;y=(leaf.v[i+4]+leaf.v[i+13])*.5;z=(leaf.v[i+5]+leaf.v[i+14])*.5}
  let d=Infinity;for(let j=0;j<wood.v.length;j+=3)d=Math.min(d,Math.hypot(x-wood.v[j],y-wood.v[j+1],z-wood.v[j+2]));
  assert(d<.36,'branch sprig not connected '+JSON.stringify({d,edge,seed,cherry,x,y,z}));worst=Math.max(worst,d);samples++;
 }
 totalTris+=(wood.idx.length+leaf.idx.length)/3;
}
console.log({trees:20,sprigs:samples,worstCenterToWood:worst,totalTris});
