const fs=require('fs'),vm=require('vm'),assert=require('assert');
const p=process.argv[2];const s=fs.readFileSync(p,'utf8');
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
let main=0,wrap=0;for(let x=400;x<=718;x++){let y=842,a=kit.chaserTailDepth17(x,y),b=kit.chaserTailDepth17(x+.01,y);if(x<=631){main++;assert(Math.abs((a-b)/.01-.30)<1e-8)}else wrap++}
console.log('unbent rear face width',main,'mm',Math.round(100*main/(main+wrap))+'%','short wrap',wrap,'mm');
if(fs.existsSync('/tmp/chaser-body17-before.json')){
 const raw=JSON.parse(fs.readFileSync('/tmp/chaser-body17-before.json','utf8')),p=raw.flatMap(x=>x.slice(0,3)),n=raw.flatMap(x=>[0,0,-1]),old=p.slice();kit.chaserTailSeat17(p,n);
 let max=0,changed=0;for(let i=0;i<p.length;i+=3){assert.equal(p[i],old[i]);assert.equal(p[i+1],old[i+1]);let d=Math.abs(p[i+2]-old[i+2]);if(d>1e-6)changed++;max=Math.max(max,d);}
 console.log('real scanned rear shell vertices sampled',raw.length,'locally reseated',changed,'max shift',max.toFixed(3),'m');
}
