const fs=require('fs'),vm=require('vm');
let s=fs.readFileSync(require('path').resolve(__dirname,'../dist/index.html'),'utf8'),seed=345777;const M=Object.create(Math);M.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let api=vm.runInNewContext(s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'))+s.slice(s.indexOf('function trafficTypes43()'),s.indexOf('// Individual panel seams'))+'\n({Track,TRACKS,TrafficSim})',{Math:M,console});
let T=new api.Track(api.TRACKS.wangan),sim=new api.TrafficSim(T,{n:52,no:19});sim.init(400);let completed=0,lc=0,brake=0,last=new Map(),types=new Set();
const prev=new Map();
for(let i=0;i<60*90;i++){
 const ps=(400+i*.54)%T.len;sim.update(1/60,ps,{lat:99,vAlong66:32.4},32.4);
 for(const c of sim.cars){if(!c.alive)continue;types.add(c.type);
 const p=prev.get(c);
 if(p&&p.sp===c.sp&&p.lane!==c.lane&&p.active)completed++;
 if(c.lcT>0&&c.lcT<.64&&Math.abs(c.lat-c.latFrom)>1e-5)throw Error('Moved before signalling');
 prev.set(c,{lane:c.lane,sp:c.sp,active:c.lcT>0});
 if(c.lcT&&c.lcT<.018)lc++;if(c.brake&&!last.get(c))brake++;last.set(c,c.brake)}
 sim.react();for(const c of sim.cars){if(!isFinite(c.x+c.z+c.v+c.h))throw Error('NaN');}
}
console.log({completed,lc,brake,types:types.size});
if(types.size!==13||brake>400||completed<10)throw Error('Traffic regression');
