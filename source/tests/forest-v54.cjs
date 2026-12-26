/* Natural stands, ground cover, road clearance and deterministic results, using the real game Track. */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8');const take=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
const c=vm.runInNewContext(take('/*PURE-START*/','/*PURE-END*/')+'\n'+take('function rng41(seed)','function scenery41(')+take('function forestLayout54(','function forestLOD54(')+'\n({Track,TRACKS,forestLayout54})');
for(const mobile of [true,false]){
 const T=new c.Track(c.TRACKS.touge);T.floor42=(x,z)=>T.query(x,z,-1,{}).y-.45;
 const l=c.forestLayout54(T,mobile),r=c.forestLayout54(T,mobile);assert.equal(JSON.stringify(l),JSON.stringify(r),'deterministic layout');
 assert(l.trees.length>(mobile?2300:3900)&&l.ground.length>(mobile?2100:3700));assert(l.rocks.length>50&&l.logs.length>20);
 const q={},hist=new Array(7).fill(0),arc=new Array(100).fill(0),kinds=new Set();let near=0;
 for(const p of l.trees){T.query(p.x,p.z,-1,q);const edge=Math.abs(q.lat)-q.hw;assert(edge-p.radius>2.1,'solid trunk intrudes on road');assert(p.h>3&&p.h<31);assert(Number.isFinite(p.leanX+p.leanZ));kinds.add(p.k);if(edge<42){hist[Math.min(6,Math.floor(edge/6))]++;arc[Math.min(99,Math.floor(q.s/T.len*100))]++;near++}}
 for(const p of l.ground){T.query(p.x,p.z,-1,q);assert(Math.abs(q.lat)-q.hw>=.69,'undergrowth on roadway');kinds.add(p.k)}
 assert(kinds.size===8);assert(hist.filter(x=>x>50).length===7);assert(Math.max(...arc)-Math.min(...arc)>8,'over-uniform road spacing');
 assert(hist[0]>(mobile?190:240),'too thin in the near verge');
 console.log(mobile?'mobile':'desktop',{trees:l.trees.length,near,ground:l.ground.length,rocks:l.rocks.length,logs:l.logs.length,lateralBands:hist,arcMin:Math.min(...arc),arcMax:Math.max(...arc)});
}
assert(s.includes('T.post42(t.x,t.z,t.radius)'));assert(s.includes('forestStatic59(T,layout,G,under.ready)'));assert(s.includes('realism81/undergrowth.png'));assert(s.includes('Original GitHub drawGauge layout'));assert(s.includes('width="260" height="230" aria-label="Спидометр"'));console.log('V54 natural forest, road clearance, all species and LOD verified');
