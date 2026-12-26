/* V158: distinguish a repaired outer silhouette from real holes in the hood/wing.
   Use actual indexed triangle intersections rather than an AABB:
   detects the triangular holes visible in the user's high-angle screenshots. */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),cp=require('child_process'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const {geometry,modelRead,shellIndices,archIndices}=require('../tools/midnight157-arches.cjs');
const root=path.resolve(__dirname,'..'),cell=.035;
function baseline(id){
 const p=process.env.BASE157_ASSETS?fs.readFileSync(path.join(process.env.BASE157_ASSETS,id+'.bin')):cp.execFileSync('git',['show','28ed01a1f6391b1cdfe4e1475f48c0007f4e02ac:dist/midnight153/'+id+'.bin'],{cwd:root,maxBuffer:40e6});
 return JSON.parse(zlib.gunzipSync(p))
}
function index(m,indices){
 const cache=new Map(),bins=new Map(),key=(x,z)=>Math.floor(x/cell)*2048+Math.floor(z/cell);
 for(const i of indices){
  const q=m.near[i],g=geometry(m,i,cache),p=g.attrs.position.v,M=new THREE.Matrix4().fromArray(q.matrix),points=[];
  for(let k=0;k<p.length;k+=3){const v=new THREE.Vector3(p[k],p[k+1],p[k+2]).applyMatrix4(M);points.push([v.x,v.y,v.z])}
  for(let k=0;k<g.idx.length;k+=3){
   const a=points[g.idx[k]],b=points[g.idx[k+1]],c=points[g.idx[k+2]];
   const den=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(Math.abs(den)<1e-10)continue;
   const xmin=Math.min(a[0],b[0],c[0]),xmax=Math.max(a[0],b[0],c[0]),zmin=Math.min(a[2],b[2],c[2]),zmax=Math.max(a[2],b[2],c[2]);
   if(xmax<-.99||xmin>.99||zmax<-2.2||zmin>2.2)continue;
   const q=[a,b,c,1/den];
   for(let x=Math.floor(Math.max(xmin,-.99)/cell);x<=Math.floor(Math.min(xmax,.99)/cell);x++)for(let z=Math.floor(Math.max(zmin,-2.2)/cell);z<=Math.floor(Math.min(zmax,2.2)/cell);z++){
    const k=x*2048+z;let v=bins.get(k);if(!v)bins.set(k,v=[]);v.push(q)
   }
  }
 }
 return (x,z)=>{
  let h=null;
  for(const [a,b,c,inv] of bins.get(key(x,z))||[]){const l=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))*inv,m=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))*inv,n=1-l-m;
   if(Math.min(l,m,n)<-1e-5)continue;const y=l*a[1]+m*b[1]+n*c[1];if(h===null||y>h)h=y
  }return h
 }
}
for(const id of process.argv.slice(2).length?process.argv.slice(2):['rx7','r34','supra']){
 const a=baseline(id),b=process.env.QA158_ASSETS?JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(process.env.QA158_ASSETS,id+'.bin')))):modelRead(id),old=index(a,shellIndices(a)),now=index(b,[...shellIndices(b),...archIndices(b)]);
 let total=0,lost=0,drop=0,max=0,internal=0;
 for(let i=0;i<4;i++){const [x0,,z0]=b.wheels[i].pivot,side=Math.sign(x0);let n=0,no=0,bad=0;
  for(let x=.42;x<=Math.abs(x0)+.20;x+=.015)for(let z=z0-.40;z<=z0+.40;z+=.015){
   const h=old(side*x,z);if(h===null||h<.48)continue;
   // Ignore old scan fragments inside the intentionally opened wheel well;
   // keep inboard hood coverage and every surface outside the real aperture.
   const [,cy,cz]=b.wheels[i].pivot,opening=b.archRepair157?.wheels?.[i]?.radius||b.wheels[i].R+.038;
   if(x>Math.abs(x0)+.07&&Math.hypot(h-cy,z-cz)<opening-.003)continue;
   n++;total++;const y=now(side*x,z);
   if(y===null){no++;lost++; for(let xx=x+.01;xx<=Math.abs(x0)+.20;xx+=.01){const outer=now(side*xx,z);if(outer!==null&&outer>.48){internal++;break}}continue}
   const diff=h-y;if(diff>.10){bad++;drop++}max=Math.max(max,diff)
  }
  console.log(id,'wheel',i,'source top samples',n,'new miss',no,'over 10cm depressed',bad)
 }
 console.log(id,'top projection',total,'source sample points;',lost,'new misses;',drop,'drops >10cm; max drop',max.toFixed(3),'interior holes',internal);
 if(process.env.STRICT158){assert.equal(internal,0,id+' internal top holes');assert(lost/Math.max(1,total)<.035,id+' excessive silhouette loss');assert(drop/Math.max(1,total)<.005,id+' excessive wing surface drop')}
}
