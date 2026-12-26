/* V158: replace the damaged scan wing band with a single stitched
 * surface in an outward/up oblique projection. No overlapping cover
 * over native torn triangles; all other source geometry stays exact. */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),vm=require('vm'),crypto=require('crypto'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const {geometry,position,shellIndices,archIndices,rowsOf,tireMeasure,bytes,b64,sha}=require('./midnight157-arches.cjs');
const root=path.resolve(__dirname,'../dist/midnight153'),base=process.env.MN158_SOURCE||'/tmp/mn158-source',dest=process.env.MN158_DEST||'/tmp/mn158-work',C=Math.cos(.59),S=Math.sin(.59),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const min=Math.min,max=Math.max,mean=a=>a.reduce((s,v)=>s+v,0)/a.length,median=a=>a.slice().sort((x,y)=>x-y)[a.length>>1];
function project(p,s){return [p[2],p[1]*C-p[0]*s*S,p[0]*s*C+p[1]*S]}
function world(u,v,h,s){return [s*(h*C-v*S),h*S+v*C,u]}
function read(id){return JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(base,id+'.bin'))))}
function projection(model,ids,s,cz,cache){
 const cell=.025,bins=new Map(),edges=[],tris=[],key=(u,v)=>Math.floor((u-cz)/cell)*1024+Math.floor(v/cell);
 for(const id of ids){const g=geometry(model,id,cache),q=model.near[id],M=new THREE.Matrix4().fromArray(q.matrix),pts=Array.from({length:g.attrs.position.v.length/3},(_,i)=>new THREE.Vector3(...position(g,i)).applyMatrix4(M).toArray());
  for(let j=0;j<g.idx.length;j+=3){const vi=[g.idx[j],g.idx[j+1],g.idx[j+2]],ps=vi.map(k=>pts[k]),x=ps.map(p=>p[0]*s);if(max(...x)<.35||min(...ps.map(p=>p[2]))>cz+.75||max(...ps.map(p=>p[2]))<cz-.75)continue;
   const uv=ps.map(p=>project(p,s)),[a,b,c]=uv,D=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(D)<1e-10)continue;
   const us=uv.map(p=>p[0]),vs=uv.map(p=>p[1]),t={id,g,vi,uv,D:1/D};
   for(let u=Math.floor((min(...us)-cz)/cell);u<=Math.floor((max(...us)-cz)/cell);u++)for(let v=Math.floor(min(...vs)/cell);v<=Math.floor(max(...vs)/cell);v++){const k=u*1024+v;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(t)}
   for(let i=0;i<3;i++)edges.push([uv[i],uv[(i+1)%3]]);tris.push(t)
  }
 }
 function hit(u,v){let h=null;for(const t of bins.get(key(u,v))||[]){const [a,b,c]=t.uv,D=t.D,l=((b[1]-c[1])*(u-c[0])+(c[0]-b[0])*(v-c[1]))*D,m=((c[1]-a[1])*(u-c[0])+(a[0]-c[0])*(v-c[1]))*D,n=1-l-m;if(min(l,m,n)<-1e-6)continue;const H=l*a[2]+m*b[2]+n*c[2],p=world(u,v,H,s);if(p[0]*s<.40||h&&H<=h.h)continue;h={h:H,p,t,w:[l,m,n]}}
  return h
 }
 return {hit,edges,tris}
}
function setup(model,i,cache){
 const q=model.near[i],g=geometry(model,i,cache),r=rowsOf(g),n=Number(q.name.at(-1)),s=n%2===0?1:-1,tire=tireMeasure(model,n,cache),sourcePivot=model.wheels[n].pivot,actual=process.env.MN158_PLAYER_WHEELS&&JSON.parse(fs.readFileSync(process.env.MN158_PLAYER_WHEELS)).wheel[n];if(actual){const scale=actual.cyv/tire.r;tire.x=actual.xc+(tire.x-Math.abs(sourcePivot[0]))*scale;tire.swept*=scale;tire.r*=scale;}const [wx,cy,cz]=actual?[s*actual.xc,actual.cyv,actual.cz]:sourcePivot,ri=max(tire.r+.038,tire.swept+.031),xLip=tire.x+.012,vc=cy*C-xLip*S,ends=[position(g,r[0][0])[1],position(g,r[64][0])[1]],lo=clamp(ends[0],.10,cy+.015)*C-xLip*S,hi=clamp(ends[1],.10,cy+.015)*C-xLip*S;
 const oldR=r.map(row=>{const p=project(position(g,row[10]),s);return Math.hypot(p[0]-cz,(p[1]-vc)/C)}),proj=projection(model,shellIndices(model),s,cz,cache);
 function ring(r,t){const a=lerp(Math.asin(clamp((lo-vc)/(r*C),-.92,.25)),Math.PI-Math.asin(clamp((hi-vc)/(r*C),-.92,.25)),t);return [cz-Math.cos(a)*r,vc+Math.sin(a)*r*C]}
 function valid(h){return h&&h.p[0]*s>max(.41,tire.x-.24)&&h.p[1]>min(...ends)-.035}
 let best=null,table=[];
 for(let rad=ri+.080;rad<=ri+.260;rad+=.006){let ok=0,dx=0;for(let i=0;i<=96;i++){const p=ring(rad,i/96),h=proj.hit(...p);if(valid(h))ok++}
  const score=ok-18*Math.abs(rad-(median(oldR)+.012));table.push([+rad.toFixed(3),ok]);if(!best||score>best.score)best={rad,score,ok}
 }
 return {model,i,q,g,n,s,tire,cy,cz,ri,xLip,vc,lo,hi,oldR,proj,ring,valid,best,table}
}
function diag(id){const m=read(id),cache=new Map();for(const i of archIndices(m)){const A=setup(m,i,cache);console.log(id,A.n,'old projection radius',median(A.oldR).toFixed(3),'actual inner',A.ri.toFixed(3),'best',A.best,'table',JSON.stringify(A.table))}}

const cross2=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function rayNormal(h,s){const {t,w}=h,attr=t.g.attrs.normal.v,v=new THREE.Vector3();for(let j=0;j<3;j++){const k=t.vi[j]*3;v.addScaledVector(new THREE.Vector3(attr[k],attr[k+1],attr[k+2]),w[j])}v.normalize();if(v.x*s*C+v.y*S<0)v.negate();return v.toArray()}
function hAt(h,u,v,s){const [a,b,c]=h.t.uv,D=h.t.D,l=((b[1]-c[1])*(u-c[0])+(c[0]-b[0])*(v-c[1]))*D,m=((c[1]-a[1])*(u-c[0])+(a[0]-c[0])*(v-c[1]))*D,n=1-l-m;return {h:l*a[2]+m*b[2]+n*c[2],p:world(u,v,l*a[2]+m*b[2]+n*c[2],s),t:h.t,w:[l,m,n]}}
function buildPatch(A){
 const {model,n,s,ri,vc,cz,xLip,proj,cy}=A,N=64,ro=max(A.best.rad,clamp(median(A.oldR)+.016,ri+.085,ri+.247));
 // The only non-hits in the measured oblique seam are at the low
 // bumper/sill endpoints. Raise both endpoints to continuous native
 // surface, then terminate the opening and outer seam at that same plane.
 let first=0,last=96;while(first<25&&!A.valid(proj.hit(...A.ring(ro,first/96))))first++;while(last>71&&!A.valid(proj.hit(...A.ring(ro,last/96))))last--;
 let floor=max(A.ring(ro,first/96)[1],A.ring(ro,last/96)[1])+.007;
 const ring=(r,t)=>{const a0=Math.asin(clamp((floor-vc)/(r*C),-.89,.35)),a=lerp(a0,Math.PI-a0,t);return [cz-Math.cos(a)*r,vc+Math.sin(a)*r*C]};
 for(let k=0;k<8;k++){if(proj.hit(...ring(ro,0))&&proj.hit(...ring(ro,1)))break;floor+=.006}
 const arc=Array.from({length:N+1},(_,i)=>ring(ro,i/N)),samples=[];let missing=0,allEdges=0;
 // Exact seam subdivision at every intersection with projected SOURCE
 // triangle edges. The retained original mesh is clipped by these SAME
 // straight polygon edges, so no double surfaces or seam cracks.
 for(let i=0;i<N;i++){
  const a=arc[i],b=arc[i+1],du=b[0]-a[0],dv=b[1]-a[1],ts=new Set([0]);
  for(const [p,q] of proj.edges){if(max(p[0],q[0])<min(a[0],b[0])-1e-7||min(p[0],q[0])>max(a[0],b[0])+1e-7||max(p[1],q[1])<min(a[1],b[1])-1e-7||min(p[1],q[1])>max(a[1],b[1])+1e-7)continue;
   const eu=q[0]-p[0],ev=q[1]-p[1],den=du*ev-dv*eu;if(Math.abs(den)<1e-12)continue;const pu=p[0]-a[0],pv=p[1]-a[1],t=(pu*ev-pv*eu)/den,w=(pu*dv-pv*du)/den;
   if(t>1e-5&&t<.99999&&w>=-1e-6&&w<=1+1e-6)ts.add(Math.round(t*1e7)/1e7)
  }
  for(const t of [...ts].sort((a,b)=>a-b)){
   const u=lerp(a[0],b[0],t),v=lerp(a[1],b[1],t),f=(i+t)/N;let h=proj.hit(u,v);
   if(!h){const eps=1e-5,near=proj.hit(u+du*eps,v+dv*eps)||proj.hit(u-du*eps,v-dv*eps);if(near)h=hAt(near,u,v,s)}
   if(!h)missing++;samples.push({u,v,t:f,h});allEdges++
  }
 }
 const end=arc.at(-1),endHit=proj.hit(...end);samples.push({u:end[0],v:end[1],t:1,h:endHit});if(!endHit)missing++;
 // Fill only rare seam dropouts by exact local line interpolation. Most
 // importantly, do not trace the missing old wheel boundary as an outer wing.
 for(let i=0;i<samples.length;i++)if(!samples[i].h){let l=i-1,r=i+1;while(l>=0&&!samples[l].h)l--;while(r<samples.length&&!samples[r].h)r++;const a=samples[max(0,l)]?.h||samples[min(samples.length-1,r)]?.h,b=samples[min(samples.length-1,r)]?.h||a;assert(a,model.id+' no measured outer wing');const z=l>=0&&r<samples.length?(i-l)/(r-l):0,h=lerp(a.h,b.h,z);samples[i].h={h,p:world(samples[i].u,samples[i].v,h,s),t:a.t,w:a.w,inferred:true}}
 // Fit the smooth reconstructed skin to the measured ORIGINAL surface
 // throughout the band, not just its outer edge. Source scan height noise
 // is low-pass filtered on a regular angular/radial grid; retain the exact
 // seam positions at original source triangle intersections.
 const U=96,R=12,outerAt=t=>{const f=clamp(t,0,1)*N,i=min(N-1,Math.floor(f)),w=f-i;return [lerp(arc[i][0],arc[i+1][0],w),lerp(arc[i][1],arc[i+1][1],w)]};
 const sourceAt=t=>{const p=outerAt(t),h=proj.hit(...p);if(h)return h;let a=samples[0];for(const q of samples)if(Math.abs(q.t-t)<Math.abs(a.t-t))a=q;return hAt(a.h,...p,s)};
 let heights=[],der=[],smoothNormals=[];
 for(let i=0;i<=U;i++){const t=i/U,outer=outerAt(t),inner=ring(ri,t),h=sourceAt(t),no=rayNormal(h,s),du=outer[0]-inner[0],dv=outer[1]-inner[1],nh=no[0]*s*C+no[1]*S,nv=-no[0]*s*S+no[1]*C;
  heights.push(h.h);der.push(clamp(-(no[2]*du+nv*dv)/(Math.abs(nh)>.15?nh:Math.sign(nh||1)*.15),-.28,.28));smoothNormals.push(no)
 }
 for(let pass=0;pass<18;pass++){const h=heights.slice(),d=der.slice(),ns=smoothNormals.map(a=>a.slice());for(let i=1;i<U;i++){const med=median(h.slice(max(0,i-2),min(U+1,i+3))),v=clamp(h[i],med-.022,med+.022);heights[i]=(h[i-1]+2*v+h[i+1])*.25;der[i]=(d[i-1]+2*d[i]+d[i+1])*.25;const nn=new THREE.Vector3(...ns[i-1]).addScaledVector(new THREE.Vector3(...ns[i]),2).add(new THREE.Vector3(...ns[i+1])).normalize();smoothNormals[i]=nn.toArray()}}
 const at=(a,t)=>{const f=clamp(t,0,1)*U,i=min(U-1,Math.floor(f)),w=f-i;return lerp(a[i],a[i+1],w)};
 const normalAt=t=>{const f=clamp(t,0,1)*U,i=min(U-1,Math.floor(f)),w=f-i;return new THREE.Vector3(...smoothNormals[i]).lerp(new THREE.Vector3(...smoothNormals[i+1]),w).normalize()};
 function baseline(t,r){const inner=ring(ri,t),outer=outerAt(t),theta=Math.atan2((inner[1]-vc)/C,-(inner[0]-cz)),iy=cy+ri*Math.sin(theta),hi=xLip*C+iy*S,ho=at(heights,t),dh=at(der,t),di=(outer[1]-inner[1])*S/C,r2=r*r,r3=r2*r;return clamp((2*r3-3*r2+1)*hi+(r3-2*r2+r)*di+(-2*r3+3*r2)*ho+(r3-r2)*dh,min(hi,ho)-.018,max(hi,ho)+.018)}
 const observed=Array.from({length:U+1},()=>Array(R+1).fill(null));let residual=Array.from({length:U+1},()=>Array(R+1).fill(0));
 for(let i=0;i<=U;i++)for(let j=2;j<R;j++){const t=i/U,r=j/R,inner=ring(ri,t),outer=outerAt(t),u=lerp(inner[0],outer[0],r),v=lerp(inner[1],outer[1],r),h=proj.hit(u,v),b=baseline(t,r);if(h&&h.p[0]*s>max(.43,xLip-.19)&&h.h>b-.085&&h.h<b+.18){observed[i][j]=clamp(h.h-b,-.065,.13);residual[i][j]=observed[i][j]}}
 // Robust local median suppresses isolated sharp scan triangles; retain
 // smooth source curvature and projection, interpolate the cutout gaps.
 for(let i=0;i<=U;i++)for(let j=2;j<R;j++)if(observed[i][j]!==null){const nearby=[];for(let a=max(0,i-3);a<=min(U,i+3);a++)for(let b=max(2,j-1);b<=min(R-1,j+1);b++)if(observed[a][b]!==null)nearby.push(observed[a][b]);if(nearby.length>2){const m=median(nearby);observed[i][j]=clamp(observed[i][j],m-.022,m+.022)}}
 for(let pass=0;pass<36;pass++){const p=residual.map(r=>r.slice());for(let i=0;i<=U;i++)for(let j=1;j<R;j++){const avg=(p[max(0,i-1)][j]+p[min(U,i+1)][j]+p[i][j-1]+p[i][j+1]+2*p[i][j])/6,o=observed[i][j];residual[i][j]=o===null?avg:lerp(avg,o,.13)}}
 function resAt(t,r){const u=clamp(t,0,1)*U,v=clamp(r,0,1)*R,i=min(U-1,Math.floor(u)),j=min(R-1,Math.floor(v)),a=u-i,b=v-j;return lerp(lerp(residual[i][j],residual[i+1][j],a),lerp(residual[i][j+1],residual[i+1][j+1],a),b)}
 function surface(t,r,raw=false,Hraw=null){
  const inner=ring(ri,t),outer=outerAt(t),u=lerp(inner[0],outer[0],r),v=lerp(inner[1],outer[1],r);let h=baseline(t,r)+resAt(t,r);
  if(raw){const w=clamp((r-.65)/.35,0,1),ho=Hraw??sourceAt(t).h;h+=(ho-at(heights,t))*w*w*(3-2*w)}
  if(raw&&(t<1e-8||t>1-1e-8)&&r>.15&&r<1){const hh=proj.hit(u,v);if(hh)h=hh.h}
  return world(u,v,h,s)
 }
 function surfaceNormal(t,r){const ta=max(0,t-.004),tb=min(1,t+.004),ra=max(0,r-.02),rb=min(1,r+.02),a=new THREE.Vector3(...surface(ta,r)),b=new THREE.Vector3(...surface(tb,r)),c=new THREE.Vector3(...surface(t,ra)),d=new THREE.Vector3(...surface(t,rb)),nm=b.sub(a).cross(d.sub(c)).normalize();if(nm.x*s*C+nm.y*S<0)nm.negate();return nm}
 const pos=[],norm=[],uv=[],indices=[],liner=[],rows=11,kuv=model.materials[model.near[shellIndices(model)[0]].m].u.kuv?.v||Array.from(A.g.attrs.uv.v.slice(0,2)),seamNormals=[];
 const add=p=>{pos.push(...p);uv.push(...kuv);return pos.length/3-1};
 for(const S0 of samples){
  for(let j=0;j<rows;j++){const t=j/(rows-1),p=surface(S0.t,t,true,S0.h.h);if(j===rows-1)p.splice(0,3,...world(S0.u,S0.v,S0.h.h,s));add(p)}
 }
 function quad(out,a,b,c,d){const A=new THREE.Vector3(...pos.slice(a*3,a*3+3)),B=new THREE.Vector3(...pos.slice(b*3,b*3+3)),CC=new THREE.Vector3(...pos.slice(c*3,c*3+3)),n=B.sub(A).cross(CC.sub(A));if(n.x*s*C+n.y*S>=0)out.push(a,b,c,c,b,d);else out.push(a,c,b,c,d,b)}
 for(let i=0;i<samples.length-1;i++)for(let j=0;j<rows-1;j++){const a=i*rows+j,b=a+rows;quad(indices,a,b,a+1,b+1)}
 // Actual dark inboard return, separate from the painted fender. This
 // never overlaps the visible skin and stays outside tyre sweep.
 const start=pos.length/3;for(const S0 of samples){const p=ring(ri,S0.t),theta=Math.atan2((p[1]-vc)/C,-(p[0]-cz)),y=cy+ri*Math.sin(theta),z=cz-ri*Math.cos(theta),x=s*xLip;
  add([x,y,z]);add([x-s*.009,y,z]);
  // The actual player wheel is taller than the NPC wheel. The deep
  // front return must slope inward below the painted fender instead of
  // rising through the hood as a visible black crescent.
  const playerFront=!!process.env.MN158_PLAYER_WHEELS&&n<2,deep=playerFront?.245:.13,dr=playerFront?-.030:.025;
  add([s*(Math.abs(A.model.wheels[n].pivot[0])-deep),y+dr*Math.sin(theta),z-dr*Math.cos(theta)])
 }
 for(let i=0;i<samples.length-1;i++){const a=start+i*3,b=a+3;quad(indices,a,b,a+1,b+1);quad(liner,a+1,b+1,a+2,b+2)}
 const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));gg.setIndex(indices.concat(liner));gg.computeVertexNormals();const normals=gg.attributes.normal;
 // Analytic finite-difference normals ignore microscopic seam triangle
 // widths: no radial pleating from skinny triangulated scan intersections.
 for(let i=0;i<samples.length;i++)for(let j=0;j<rows;j++){const r=j/(rows-1),k=i*rows+j,nm=surfaceNormal(samples[i].t,r),w=clamp((r-.72)/.28,0,1);nm.lerp(normalAt(samples[i].t),w*w*(3-2*w)).normalize();normals.setXYZ(k,nm.x,nm.y,nm.z)}
 const p=gg.attributes.position.array,count=p.length/3,ext=new Float32Array(count).fill(1.3),attrs={position:{size:3,v:p},normal:{size:3,v:normals.array},uv:{size:2,v:Float32Array.from(uv)},aRest72:{size:3,v:p.slice()},aDent98:{size:2,v:new Float32Array(count*2)},aExt:{size:1,v:ext},aTop:{size:1,v:new Float32Array(count).fill(1)},color:{size:3,v:new Float32Array(count*3).fill(1)}};
 const Hmin=min(...samples.map(q=>q.h.h),...Array.from({length:N+1},(_,i)=>{const q=ring(ri,i/N),theta=Math.atan2((q[1]-vc)/C,-(q[0]-cz));return xLip*C+(cy+ri*Math.sin(theta))*S}))-.085;
 const Xmin=max(.36,min(xLip,...samples.map(q=>q.h.p[0]*s))-.045);
 return {...A,ro,arc,samples,missing,allEdges,rows,floor,Hmin,Xmin,attrs,normalAt,outerAt,index:Uint32Array.from(indices.concat(liner)),groups:[{start:0,count:indices.length,materialIndex:0},{start:indices.length,count:liner.length,materialIndex:1}],kuv}
}
function patchPlanes(A){
 const uv=A.arc,center=[mean(uv.map(p=>p[0])),mean(uv.map(p=>p[1]))],planes=[p=>project(p,A.s)[2]-A.Hmin,p=>p[0]*A.s-A.Xmin];
 for(let i=0;i<uv.length;i++){const a=uv[i],b=uv[(i+1)%uv.length],sign=Math.sign(cross2(a,b,center))||1,len=Math.hypot(b[0]-a[0],b[1]-a[1]);planes.push(p=>sign*cross2(a,b,project(p,A.s))/len)}
 return planes
}
function cutBand(g,A){
 const P=patchPlanes(A),keys=Object.keys(g.attrs),attrs={};for(const k of keys)attrs[k]={size:g.attrs[k].size,v:Array.from(g.attrs[k].v)};
 const pos=attrs.position.v,old=g.idx,output=[],added=new Map();let cut=0,removed=0,created=0;
 const read=i=>({i,p:pos.slice(i*3,i*3+3),val:null});
 const value=(v,k)=>v.val?v.val[k]:attrs[k].v.slice(v.i*attrs[k].size,(v.i+1)*attrs[k].size);
 function mix(a,b,t){const val={};for(const k of keys){const x=value(a,k),y=value(b,k);val[k]=x.map((v,j)=>lerp(v,y[j],t))}return {i:-1,p:val.position,val}}
 function split(poly,plane){const inside=[],outside=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],fa=plane(a.p),fb=plane(b.p),aa=fa>=-1e-10,bb=fb>=-1e-10;(aa?inside:outside).push(a);if(aa!==bb&&Math.abs(fa-fb)>1e-12){const v=mix(a,b,clamp(fa/(fa-fb),0,1));inside.push(v);outside.push(v)}}return [inside,outside]}
 function commit(v,paint){
  if(v.i>=0&&!paint)return v.i;const val={};for(const k of keys)val[k]=value(v,k).slice();
  // Only original skin triangles intersected by the seam are repaired
  // with the clean factory paint sample. No dark scan UV interpolation
  // across the stitched seam. Non-exterior/inboard pieces stay unchanged.
  if(paint){if(val.uv)val.uv=A.kuv.slice();if(val.aExt)val.aExt=[1.3];if(val.aTop)val.aTop=[1];if(val.color)val.color=val.color.map(()=>1);
   if(val.normal){const p=project(v.p,A.s);let dist=Infinity,t0=0;for(let i=0;i<A.arc.length-1;i++){const a=A.arc[i],b=A.arc[i+1],dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy),0,1),d=Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);if(d<dist){dist=d;t0=(i+t)/(A.arc.length-1)}}const w=clamp(1-dist/.045,0,1);if(w>0)val.normal=new THREE.Vector3(...val.normal).normalize().lerp(A.normalAt(t0),w*w*(3-2*w)).normalize().toArray()}
  }
  const key=keys.map(k=>val[k].map(Math.fround).join(',')).join('/');let i=added.get(key);if(i===undefined){i=attrs.position.v.length/3;added.set(key,i);for(const k of keys)attrs[k].v.push(...val[k]);created++}return i
 }
 const emit=(poly,paint)=>{if(poly.length<3)return;const ix=poly.map(v=>commit(v,paint));for(let i=1;i+1<ix.length;i++){const a=ix[0],b=ix[i],c=ix[i+1];if(a!==b&&b!==c&&c!==a)output.push(a,b,c)}};
 for(let j=0;j<old.length;j+=3){const ids=[old[j],old[j+1],old[j+2]],tri=ids.map(read),pts=tri.map(v=>v.p);
  if(min(...pts.map(p=>p[2]))>A.cz+A.ro+.025||max(...pts.map(p=>p[2]))<A.cz-A.ro-.025||max(...pts.map(p=>p[0]*A.s))<A.Xmin||P.some(plane=>pts.every(v=>plane(v)<-1e-9))){output.push(...ids);continue}
  let rem=tri,out=[];for(let k=0;k<P.length;k++){if(rem.length<3)break;const [inside,outside]=split(rem,P[k]);if(outside.length>=3)out.push({poly:outside,paint:k>=2});rem=inside}
  if(rem.length<3){output.push(...ids);continue}
  // The actual outer skin inside the local projected seam is replaced,
  // not left under the new fender. Inboard/source-outside faces survive.
  cut++;removed++;for(const p of out)emit(p.poly,p.paint)
 }
 for(const k of keys)attrs[k].v=Float32Array.from(attrs[k].v);return {attrs,idx:Uint32Array.from(output),stats:{cut,removed,created}}
}
function compactExact(attrs,index){
 const keys=Object.keys(attrs).sort(),src=attrs.position.v.length/3,map=new Int32Array(src),seen=new Map(),keep=[],ix=new Uint32Array(index.length);map.fill(-1);const bits={};for(const k of keys){const v=attrs[k].v;bits[k]=new Uint32Array(v.buffer,v.byteOffset,v.length)}
 for(let i=0;i<index.length;i++){const v=index[i];let id=map[v];if(id<0){const key=keys.map(k=>{const sz=attrs[k].size,o=v*sz;return Array.from(bits[k].subarray(o,o+sz),x=>x.toString(36)).join(',')}).join('/');id=seen.get(key);if(id===undefined){id=keep.length;keep.push(v);seen.set(key,id)}map[v]=id}ix[i]=id}
 const out={};for(const k of keys){const sz=attrs[k].size,v=new Uint32Array(keep.length*sz);for(let i=0;i<keep.length;i++)v.set(bits[k].subarray(keep[i]*sz,keep[i]*sz+sz),i*sz);out[k]={size:sz,v:new Float32Array(v.buffer)}}return {attrs:out,index:ix}
}
function rewrite(model,i,attrs,index,groups,meta){
 const q=model.near[i],oldGeoHash=q.geoHash,pack=compactExact(attrs,index);attrs=pack.attrs;index=pack.index;const keys=Object.keys(attrs).sort(),draw=[0,null],newA={},h=sha(),geo=sha();h.update(JSON.stringify({groups,draw,attrs:keys}));geo.update(JSON.stringify({groups,draw,nonIndexed:false,attrs:keys}));
 const seen=new Map();for(const k of keys){const {size,v}=attrs[k],bits=new Uint32Array(v.buffer,v.byteOffset,v.length),e=new Uint32Array(index.length*size);for(let j=0;j<index.length;j++)e.set(bits.subarray(index[j]*size,index[j]*size+size),j*size);
  h.update(JSON.stringify([k,size,index.length]));h.update(bytes(e));geo.update(JSON.stringify([k,size,v.length/size]));geo.update(bytes(v));const b=b64(v),key=size+':'+b;if(seen.has(key))newA[k]=[size,0,null,seen.get(key)];else{let same=true;for(let z=size;z<v.length;z++)if(v[z]!==v[z%size]){same=false;break}newA[k]=same&&v.length>size?[size,0,b64(v.subarray(0,size)),v.length/size]:[size,0,b];seen.set(key,k)}
 }
 geo.update(bytes(index));const wide=attrs.position.v.length/3>65535;delete q.geoRef;delete q.ic;q.a=newA;q.i=b64(wide?index:Uint16Array.from(index));q.wide=wide;q.t=index.length/3;q.groups=groups;q.draw=draw;q.nonIndexed=false;q.geoHash=geo.digest('hex');q.drawHash157=h.digest('hex');q.arch157={oldGeoHash,...meta};q.arch158=q.arch157;
 const f=model.far[i];f.t=q.t;f.groups=groups;f.draw=draw;f.nonIndexed=false;f.geoHash=q.geoHash;f.drawHash157=q.drawHash157;f.arch157=q.arch157;f.arch158=q.arch158;
}
function repair(id){
 const model=read(id),cache=new Map(),shells=shellIndices(model),arches=archIndices(model);assert.equal(arches.length,4);const fit=arches.map(i=>buildPatch(setup(model,i,cache))),mainMat=model.near[shells[0]].m;
 for(const A of fit)console.log(id,A.n,'seam samples',A.samples.length,'original scan dropouts',A.missing,'patch triangles',A.index.length/3,'outer radius',A.ro.toFixed(3),'swept clearance',+(A.ri-A.tire.swept).toFixed(4));
 for(const i of shells){let g=geometry(model,i,cache),stats=[];for(const a of fit){const result=cutBand(g,a);if(result.stats.cut){g=result;stats.push({wheel:a.n,...result.stats})}}if(stats.length)rewrite(model,i,g.attrs,g.idx,[],{kind:'native-shell-wheel-band',singleSurface:true,stats})}
 for(const a of fit){model.near[a.i].m=[mainMat,model.near[a.i].m[1]];model.far[a.i].m=model.near[a.i].m.slice();rewrite(model,a.i,a.attrs,a.index,a.groups,{kind:'formed-painted-wheel-arch',wheel:a.n,singleSurface:true,tireRadius:a.tire.r,openingRadius:a.ri,center:[a.cy,a.cz],outerRadius:a.ro,originalSeamPoints:a.samples.length,seamDropouts:a.missing})}
 model.archRepair157={version:2,singleSurface158:true,wheels:fit.map(a=>({wheel:a.n,center:[a.cy,a.cz],radius:a.ri,tireRadius:a.tire.r,tireX:a.tire.x,swept:a.tire.swept,seamSamples:a.samples.length,seamDropouts:a.missing})),playerUntouched:true};model.archRepair158=model.archRepair157;
 fs.mkdirSync(dest,{recursive:true});const raw=Buffer.from(JSON.stringify(model));fs.writeFileSync(path.join(dest,id+'.bin'),zlib.gzipSync(raw,{level:9}));console.log(id,'single-surface new triangles',model.near.reduce((s,q)=>s+q.t*(q.instanceCount||1),0),'bytes',fs.statSync(path.join(dest,id+'.bin')).size);
}
if(require.main===module){let ids=process.argv.slice(2);if(ids[0]==='--repair')for(const id of ids.slice(1))repair(id);else for(const id of ids)diag(id)}
module.exports={setup,read,projection,project,world,C,S,buildPatch,cutBand,repair,rewrite};
