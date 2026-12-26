const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const a=vm.runInNewContext(pure+chunk('function noroBellyContact91(','function noroScrape91(')+'\n({Track,TRACKS,noroPrepare88,noroDriveQuery88,noroPlane88,noroSurface88,noroHole88,noroWheelDepth91,noroHoleDist91,noroCutTriangle91,noroGroundCover91,noroBellyContact91,CARS,Vehicle})',{console});
const T=new a.Track(a.TRACKS.arena),rr=a.noroPrepare88(T),H=T.noroHoles88;
let min=Infinity,max=0,cases=0,contact=0,empty=0,cover=0,land=0,cut=0;
const area=poly=>Math.abs(poly.reduce((n,p,i)=>{const q=poly[(i+1)%poly.length];return n+p[0]*q[1]-q[0]*p[1]},0))/2;
for(const h of H){
 assert(h.poly91.length>=5);assert(a.noroHole88(T,h.x,h.z)>.11);
 min=Math.min(min,h.depth);max=Math.max(max,h.depth);
 for(const e of h.edges91){
  const pt=h.poly91[h.edges91.indexOf(e)],next=h.poly91[(h.edges91.indexOf(e)+1)%h.poly91.length],x=(pt[0]+next[0])/2,z=(pt[1]+next[1])/2;
  assert.equal(a.noroHole88(T,x-e.nx*.028,z-e.nz*.028),0,'intact asphalt outside lip');
  assert(a.noroHole88(T,x+e.nx*.028,z+e.nz*.028)>.11,'vertical drop inside lip');
  assert(a.noroWheelDepth91(T,x+e.nx*.028,z+e.nz*.028,.31)<.003,'rounded tyre bridges edge');
 }
 const box=[[h.x-2,h.z-2],[h.x+2,h.z-2],[h.x+2,h.z+2],[h.x-2,h.z+2]];
 const outside=a.noroCutTriangle91(box,h).reduce((n,p)=>n+area(p),0);
 assert(Math.abs(outside+area(h.poly91)-16)<1e-6,'mesh clipping area');cut++;
 // Move the wheels across the actual hole in multiple orientations.
 for(const id of ['s15','rx7','supra']){const d=a.CARS[id];if(!d)continue;const v=new a.Vehicle(d),q=a.noroDriveQuery88(T,h.x,h.z,-1,{}),base=Math.atan2(q.tx,q.tz);
  for(const angle of [0,.5,-.5,Math.PI/2])for(const side of [-1,1]){
   const ang=base+angle,sh=Math.sin(ang),ch=Math.cos(ang);
   for(let f=-4;f<=4;f+=.12){v.reset(h.x+sh*f+ch*side*v.tw*.5,h.z+ch*f-sh*side*v.tw*.5,ang);const wheel=[],drops=[];
    for(const ff of [d.wb*.5,-d.wb*.5])for(const ll of [v.tw*.5,-v.tw*.5]){const x=v.x+sh*ff+ch*ll,z=v.z+ch*ff-sh*ll;const drop=a.noroWheelDepth91(T,x,z,d.R);drops.push(drop);wheel.push(a.noroPlane88(T,x,z)-drop)}
    const c=a.noroBellyContact91(T,v,wheel,2,drops);if(c){assert(c.pen>0&&c.pen<.3);assert(Math.hypot(c.x-h.x,c.z-h.z)<Math.max(h.rx,h.rz)+.01);contact++}else empty++;cases++;
   }
  }
 }
}
for(let z=-300;z<300;z+=2)for(let x=-300;x<300;x+=2){const q=a.noroDriveQuery88(T,x,z,-1,{}),edge=Math.abs(q.lat)-q.hw;if(edge<2.1||edge>65)continue;land++;if(a.noroGroundCover91(x,z)>.39)cover++}
assert(cover/land>.65&&cover/land<.80);assert(contact>30&&empty>contact*3);
console.log({holes:H.length,clippedPolygons:cut,minDepth:min,maxDepth:max,wheelTests:cases,actualRimContacts:contact,noContact:empty,forestFloorCoverage:cover/land});
