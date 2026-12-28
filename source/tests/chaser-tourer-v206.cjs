const fs=require('fs'),vm=require('vm'),assert=require('assert');
const p=process.argv[2]||require('path').join(__dirname,'../dist/index.html');const s=fs.readFileSync(p,'utf8');
const range=(a,b)=>{let i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const kit=vm.runInNewContext(range('const bars20=','const tails20=')+`\nfunction mark40(solid,clear,side,kind,main){const offsets=[solid,clear].map(b=>[b.idx.length,b.pos.length/3]);return ()=>solid.units.push({corner:2+(side<0?1:0),kind,main,spans:[solid,clear].map((b,j)=>[...offsets[j],b.idx.length,b.pos.length/3])})}\n({chaserTailDepth17,chaserTailShape17,chaserTailSeat17,bar20})`);
const bucket=()=>({pos:[],col:[],finish:[],idx:[]});const solid=bucket(),clear=bucket();solid.units=[];kit.bar20('chaser',solid,clear);
assert.equal(solid.units.length,2);assert.deepEqual(Array.from(solid.units.map(x=>x.corner)),[3,2]);
for(const [k,g] of [solid,clear].entries()){
 let count=g.pos.length/3;assert.equal(count,g.col.length/3);assert.equal(count,g.finish.length/3);assert(g.pos.every(Number.isFinite));assert(g.idx.every(x=>Number.isInteger(x)&&x>=0&&x<count));
 assert.equal(count%2,0);const half=count/2;for(let i=0;i<half;i++){let a=i*3,b=(i+half)*3;assert(Math.abs(g.pos[a]+g.pos[b])<1e-12);assert.equal(g.pos[a+1],g.pos[b+1]);assert.equal(g.pos[a+2],g.pos[b+2]);}
 const f=solid.units[0].spans[k],q=solid.units[1].spans[k];assert.equal(f[2],q[0]);assert.equal(f[3],q[1]);
 console.log('layer',k,'verts',count,'tris',g.idx.length/3,'100% bilateral symmetry; attachment spans preserved');
}
const point=(x,y)=>{let ix=-1,dd=Infinity;for(let i=0;i<solid.pos.length/6;i++){const dx=1000*Math.abs(solid.pos[3*i])-x,dy=1000*solid.pos[3*i+1]-y,d=dx*dx+dy*dy;if(d<dd){dd=d;ix=i}}return {rgb:solid.col.slice(ix*3,ix*3+3),finish:solid.finish[ix*3+2],z:solid.pos[ix*3+2]+.001*kit.chaserTailDepth17(1000*Math.abs(solid.pos[ix*3]),1000*solid.pos[ix*3+1])}};
for(const x of [510,628]){const red=point(x,820),ring=point(x+41,820),clear=point(x,897);assert(red.rgb[0]>red.rgb[1]*10&&ring.rgb[0]>ring.rgb[1]*10);assert(red.finish<-.6&&ring.finish<-.5);assert(clear.rgb[1]>.3&&Math.abs(clear.rgb[0]-clear.rgb[1])<.15&&clear.finish===0);assert(red.z>ring.z+.002,'actual recessed reflector cup');console.log('facelift round chamber',x,'red',red.rgb,'clear upper',clear.rgb)}
for(let x=420;x<665;x++)assert(Math.abs((kit.chaserTailDepth17(x+.01,842)-kit.chaserTailDepth17(x,842))/.01+.10)<1e-8);
const d=kit.chaserTailDepth17;const depthSpan=d(345,842)-d(698,842);assert(depthSpan<65&&depthSpan>35,'rear face is shallow, not wrapped');assert(Math.abs(d(666,842)-d(698,842))<31,'short genuine edge return');assert(s.includes('float dep17=2.260-.10*(X-.420)-.16*(Y-.842)-.026*pow(turn17,1.8)'),'shader aperture uses same depth');console.log('V207 visible lamp depth variation',depthSpan.toFixed(1),'mm, outer return only 32 mm lateral');
assert(kit.chaserTailShape17(365,780)<0&&kit.chaserTailShape17(365,902)>0,'inward lower edge and upswept inner top');
assert(s.includes('TOYOTA CHASER TOURER V (JZX100)'));assert(s.includes('exhaust:[-.468]'));assert(s.includes('chaser:[[4,176,270]'));
console.log('Series II upper clear strip, twin real red reflectors, trunk-lamp taper, matched symmetric face, single tail and three-spoke wheel verified');
if(fs.existsSync('/tmp/chaser-body17-before.json')){
 const raw=JSON.parse(fs.readFileSync('/tmp/chaser-body17-before.json','utf8')),p=raw.flatMap(x=>x.slice(0,3)),n=raw.flatMap(x=>[0,0,-1]),old=p.slice();kit.chaserTailSeat17(p,n);
 let max=0,changed=0;for(let i=0;i<p.length;i+=3){assert.equal(p[i],old[i]);assert.equal(p[i+1],old[i+1]);let d=Math.abs(p[i+2]-old[i+2]);if(d>1e-6)changed++;max=Math.max(max,d);}
 console.log('real scanned rear shell vertices sampled',raw.length,'locally reseated',changed,'max shift',max.toFixed(3),'m');
}
