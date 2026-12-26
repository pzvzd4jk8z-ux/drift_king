const fs=require('fs'),vm=require('vm'),s=fs.readFileSync(require('path').join(__dirname,'../dist/index.html'),'utf8'),assert=require('assert');
const x=s.indexOf('/*PURE-START*/'), y=s.indexOf('/*PURE-END*/'),a=s.indexOf('function makeDent72('),b=s.indexOf('function dentPoint72(',a);
const A=vm.runInNewContext(s.slice(x,y)+'\n'+s.slice(a,b)+'\n({Vehicle,CARS,makeDent72,dentDelta72})',{console});
const track={N:1,query(x,z,i,q){return Object.assign(q,{idx:0,hw:6,lat:x,lx:1,lz:0,tx:0,tz:1,y:0,cx:0,cz:z})}};
for(const [id,d] of Object.entries(A.CARS)){
 const v=new A.Vehicle(d);v.reset(6-d.W*.5+.03,0,0);v.vx=12;v.vz=20;v.collide(track,1/240);
 const e=v.events[0],p={x:e.ll,y:e.hitHeight95,z:e.lx,half95:e.hitHalf95};const f=A.makeDent72(d,p,{x:e.nx,z:e.nz},-e.vn);
 const low={},hi={};A.dentDelta72(f,d.W*.48,.30,p.z,low);A.dentDelta72(f,d.W*.35,1.08,p.z,hi);
 assert(f.sill&&Math.abs(low.x||0)>.1&&Math.abs(hi.x||0)<.03,[id,p,low,hi]);
 console.log(id,'low rail sill',Math.abs(low.x).toFixed(3),'pillar unaffected',Math.abs(hi.x||0).toFixed(3));
}
