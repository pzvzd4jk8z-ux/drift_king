const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),THREE=require('../dist/vendor/three.min.js');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8');
const take=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i);return s.slice(i,j)};
const c=vm.runInNewContext(take('/*PURE-START*/','/*PURE-END*/')+take('function rng41(seed)','function scenery41(')+take('function autumnTint57(','// Habitat-based forest growth.')+take('const forestWind60=','// Preserve coverage of small leaves')+'\n({branchBuffer59,buildTree59})',{THREE});
for(const k of [0,1,2,4,5]){
 const t={x:22,z:17,y:0,a:.7,h:15,w:(k<2||k===4)?6:13,radius:.28,leanX:.23,leanZ:.12,k,edge:3.3};
 const wood=c.branchBuffer59(),leaf=c.branchBuffer59();c.buildTree59(t,wood,leaf,true,true);
 assert(leaf.blades83>=900&&leaf.sprays83>=12&&leaf.single83>500);
 if(k===2||k===5)assert(leaf.curved83>80,'closest broad leaves must be curved surfaces');else assert(!leaf.curved83,'needles are individual tapered blades');
 assert.equal(leaf.wind.length,leaf.v.length/3*4);assert(leaf.idx.every(i=>i<leaf.v.length/3));assert(leaf.v.every(Number.isFinite));
 // The high-detail crown cannot sample any of the legacy branch-spray picture regions.
 for(let i=0;i<leaf.uv.length;i+=2){const u=leaf.uv[i]*2%1;assert(u>.82&&u<1,'individual leaf or twig swatch only')}
 const simple=c.branchBuffer59(),distant=c.branchBuffer59();c.buildTree59(t,simple,distant,true,false);assert(!distant.blades83);
 assert(distant.uv.filter((_,i)=>i%2===0).every(u=>u*2%1<.82));
 console.log('species',k,'actual blades',leaf.blades83,'curved',leaf.curved83||0,'twig fans',leaf.sprays83,'leaf/twig tris',leaf.idx.length/3)
}
assert(s.includes('pauseForest83'));
console.log('Real leaf-only geometry: no branch picture UV on the detailed crowns.')
