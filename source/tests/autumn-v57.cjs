const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8');
const take=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
const c=vm.runInNewContext(take('/*PURE-START*/','/*PURE-END*/')+'\n'+take('function rng41(seed)','function scenery41(')+take('function autumnTint57(','// Habitat-based forest growth.')+take('function forestLayout54(','function forestLOD54(')+'\n({Track,TRACKS,forestLayout54,autumnTint57})');
for(const [mobile,expected] of [[true,2493],[false,4249]]){
 const T=new c.Track(c.TRACKS.touge);T.floor42=(x,z)=>T.query(x,z,-1,{}).y-.45;
 const l=c.forestLayout54(T,mobile),k={gold:0,copper:0,evergreen:0},colors=new Set();
 assert.strictEqual(l.trees.length,expected);
 assert.strictEqual(l.ground.length,mobile?2320:3900);
 for(const t of l.trees){k[t.k===2?'gold':t.k===5?'copper':'evergreen']++;const rgb=c.autumnTint57(t);assert(rgb.every(x=>Number.isFinite(x)&&x>.5&&x<1.4));colors.add(rgb.map(x=>Math.round(x*50)).join(','))}
 assert(k.gold>k.copper&&k.gold+k.copper>k.evergreen*1.25&&k.evergreen>expected*.35);
 assert(colors.size>40);console.log(mobile?'mobile':'desktop',k,'tint variants',colors.size);
}
for(const f of ['autumn-forest.png','cliff-color.jpg','masonry-color.jpg','leaf-litter.jpg','shoulder.jpg'])assert(fs.statSync(root+'/realism57/'+f).size>5000);
assert(s.includes("realism81/undergrowth.png")&&s.includes("photoTerrain57('forest-floor.jpg'")&&s.includes('sparseBoulders64(T,G,l.rocks)'));
console.log('V57 autumn stands, shared textures and fixed mobile geometry budget passed');
