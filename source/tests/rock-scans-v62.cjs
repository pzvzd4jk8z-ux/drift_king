// V64 retains only sparse authentic boulders from the V62 Poly Haven scans.
const fs=require('fs'),assert=require('assert'),path=require('path');const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(root+'/index.html','utf8');
const x=s.indexOf('const BOULDERS64=')+'const BOULDERS64='.length,y=s.indexOf(';\nfunction sparseBoulders64',x),a=JSON.parse(s.slice(x,y));
assert.equal(a.length,6);
for(const m of a){assert(m.p.length%3===0&&m.uv.length/2===m.p.length/3&&m.i.length%3===0&&m.i.length/3<=86);assert(m.i.every(i=>i>=0&&i<m.p.length/3));assert(m.uv.every(i=>i>=0&&i<=65535));assert(new Set(m.i).size>30);const z=m.p.filter((v,i)=>i%3===2);assert(Math.max(...z)-Math.min(...z)>1000)}
assert(fs.statSync(root+'/realism62/boulder-scan-color.jpg').size>5000);assert(!s.includes('ROCK_FIELD63=')&&!s.includes('function cliffScans62(')&&!s.includes('function retaining41('));console.log('6 authentic low-poly boulder scan variants; no cliffs or stone walls')
