/* V157 targeted NPC arch repair. Reads the exact V156 player-derived asset;
 * works only in the wheel-arch band and leaves all remaining source
 * geometry, tuning, materials, lights, glass and decals unchanged. */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),vm=require('vm'),crypto=require('crypto'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const root=path.resolve(__dirname,'../dist/midnight153'),mod=fs.readFileSync(path.resolve(__dirname,'midnight146-module.js'),'utf8'),code=mod.slice(mod.indexOf('function mnArray153('),mod.indexOf('function mnTextureSettings156('));
const {mnDecode154,mnParse156}=vm.runInNewContext(code+'\n({mnDecode154,mnParse156})',{atob,TextDecoder,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array,DataView});
const bytes=x=>Buffer.from(x.buffer,x.byteOffset,x.byteLength),b64=x=>bytes(x).toString('base64'),sha=()=>crypto.createHash('sha256');
function modelRead(id){return mnParse156(new Uint8Array(zlib.gunzipSync(fs.readFileSync(root+'/'+id+'.bin'))))}
function geometry(model,i,cache=new Map()){if(cache.has(i))return cache.get(i);const q=model.near[i];if(q.geoRef!==undefined)return geometry(model,q.geoRef,cache);
 const attrs={};for(const [k,[size,scale,b,repeat,codec,count]] of Object.entries(q.a)){if(typeof repeat==='string'){attrs[k]=attrs[repeat];continue}let arr=scale?Float32Array.from(mnDecode154(b,Int16Array,size,codec,count),v=>v/scale):mnDecode154(b,Float32Array,size,codec,count);if(repeat){const full=new Float32Array(repeat*size);for(let n=0;n<repeat;n++)full.set(arr,n*size);arr=full}attrs[k]={size,v:arr}}
 const idx=q.nonIndexed?Uint32Array.from({length:attrs.position.v.length/3},(_,k)=>k):Uint32Array.from(mnDecode154(q.i,q.wide?Uint32Array:Uint16Array,1,q.ic,q.t*3));const r={attrs,idx,q};cache.set(i,r);return r
}
function position(g,i){const p=g.attrs.position.v;return [p[i*3],p[i*3+1],p[i*3+2]]}
function transform(p,M){const v=new THREE.Vector3(...p).applyMatrix4(new THREE.Matrix4().fromArray(M));return v.toArray()}
function shellIndices(model){return model.near.map((q,i)=>({q,i})).filter(({q})=>q.g==='body'&&(q.a?.aExt||model.materials[q.m]?.u?.uBodyCol&&q.a?.aRest72)&&!q.name.startsWith('Fitted smooth stock arch cover')).map(({i})=>i)}
function archIndices(model){return model.near.map((q,i)=>({q,i})).filter(({q})=>q.name.startsWith('Fitted smooth stock arch cover')).map(({i})=>i)}
function rowsOf(g){const N=64,M=10,r=Array.from({length:N+1},()=>Array(M+3)),ix=g.idx,paint=g.q.groups[0].count;assert.equal(paint,N*(M+1)*6);
 for(let i=0;i<N;i++){for(let j=0;j<M;j++){const k=(i*(M+1)+j)*6;r[i][j]=ix[k];r[i+1][j]=ix[k+1];r[i][j+1]=ix[k+2];r[i+1][j+1]=ix[k+5]}
  let k=(i*(M+1)+M)*6;r[i][M+1]=ix[k+2];r[i+1][M+1]=ix[k+5];k=paint+i*6;r[i][M+2]=ix[k+2];r[i+1][M+2]=ix[k+5]}
 return r
}
const my=Math.max,mn=Math.min,clamp=(x,a,b)=>my(a,mn(b,x)),lerp=(a,b,t)=>a+(b-a)*t,median=x=>{const a=x.slice().sort((a,b)=>a-b);return a.length?a[a.length>>1]:null};
function circle(rows,g){const [A,B,C]=[rows[0][0],rows[32][0],rows[64][0]].map(i=>position(g,i)),u=B[1]-A[1],v=B[2]-A[2],w=C[1]-A[1],t=C[2]-A[2],f=(B[1]**2+B[2]**2-A[1]**2-A[2]**2)/2,h=(C[1]**2+C[2]**2-A[1]**2-A[2]**2)/2,D=u*t-v*w;const cy=(f*t-v*h)/D,cz=(u*h-f*w)/D;return {cy,cz,ri:Math.hypot(A[1]-cy,A[2]-cz)}}
function rayIndex(model,ids,side,cy,cz,minX,cache,extent=.85){
 const cell=.025,bins=new Map(),key=(y,z)=>Math.floor((y-cy)/cell)*1024+Math.floor((z-cz)/cell);
 for(const id of ids){const g=geometry(model,id,cache),q=model.near[id],M=new THREE.Matrix4().fromArray(q.matrix),p=g.attrs.position.v;const pts=Array.from({length:p.length/3},(_,i)=>new THREE.Vector3(p[i*3],p[i*3+1],p[i*3+2]).applyMatrix4(M).toArray());
 for(let j=0;j<g.idx.length;j+=3){const A=pts[g.idx[j]],B=pts[g.idx[j+1]],C=pts[g.idx[j+2]],xs=[A[0]*side,B[0]*side,C[0]*side];if(my(...xs)<minX)continue;
  const ymin=mn(A[1],B[1],C[1]),ymax=my(A[1],B[1],C[1]),zmin=mn(A[2],B[2],C[2]),zmax=my(A[2],B[2],C[2]);if(ymin>cy+extent||ymax<cy-extent||zmin>cz+extent||zmax<cz-extent)continue;
  const den=(B[2]-C[2])*(A[1]-C[1])+(C[1]-B[1])*(A[2]-C[2]);if(Math.abs(den)<1e-10)continue;
  const t={A,B,C,xs,D:1/den};for(let y=Math.floor((my(ymin,cy-extent)-cy)/cell);y<=Math.floor((mn(ymax,cy+extent)-cy)/cell);y++)for(let z=Math.floor((my(zmin,cz-extent)-cz)/cell);z<=Math.floor((mn(zmax,cz+extent)-cz)/cell);z++){const k=y*1024+z;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(t)}
 }}
 return (y,z)=>{let hit=null;for(const {A,B,C,xs,D} of bins.get(key(y,z))||[]){const a=((B[2]-C[2])*(y-C[1])+(C[1]-B[1])*(z-C[2]))*D,b=((C[2]-A[2])*(y-C[1])+(A[1]-C[1])*(z-C[2]))*D,c=1-a-b;if(mn(a,b,c)<-1e-5)continue;const x=a*xs[0]+b*xs[1]+c*xs[2];if(x>=minX&&(hit===null||x>hit))hit=x}return hit}
}
function tireMeasure(model,n,cache){let r=0,outer=0,swept=0;const side=n%2===0?1:-1;for(let i=0;i<model.near.length;i++){const q=model.near[i];if(q.g!=='s'+n&&q.g!=='w'+n)continue;const g=geometry(model,i,cache),p=g.attrs.position.v,M=new THREE.Matrix4().fromArray(q.matrix);for(let j=0;j<p.length;j+=3){const a=new THREE.Vector3(p[j],p[j+1],p[j+2]).applyMatrix4(M);r=my(r,Math.hypot(a.y,a.z));outer=my(outer,a.x*side);for(const steer of n<2?[-.22,0,.22]:[0])swept=my(swept,Math.hypot(a.y,-a.x*Math.sin(steer)+a.z*Math.cos(steer)))}}return {r,swept,x:Math.abs(model.wheels[n].pivot[0])+outer}}
function inspect(id){const model=modelRead(id),cache=new Map(),shells=shellIndices(model);console.log(id,'shells',shells);for(const ix of archIndices(model)){const q=model.near[ix],g=geometry(model,ix,cache),r=rowsOf(g),c=circle(r,g),n=Number(q.name.at(-1)),side=n%2===0?1:-1,tire=tireMeasure(model,n,cache),ray=rayIndex(model,shells,side,c.cy,c.cz,.4,cache);
 const width=[],protrusion=[],nativeAbove=[],sharp=[],xRange=[],outerJump=[];for(let i=0;i<=64;i++){const a=position(g,r[i][0]),b=position(g,r[i][10]),rr=Math.hypot(b[1]-c.cy,b[2]-c.cz);width.push(rr-c.ri);xRange.push(a[0]*side);const angle=Math.atan2(b[1]-c.cy,b[2]-c.cz);const vals=[];for(let step=.018;step<=.070;step+=.012){const x=ray(c.cy+Math.sin(angle)*(rr+step),c.cz+Math.cos(angle)*(rr+step));if(x!==null)vals.push(x)}const ref=median(vals);if(ref!==null)protrusion.push(a[0]*side-ref);for(let j=0;j<10;j++){const v=position(g,r[i][j]),h=ray(v[1],v[2]);if(h!==null)nativeAbove.push(h-v[0]*side)}if(i){outerJump.push(Math.abs(b[0]-position(g,r[i-1][10])[0]));sharp.push(Math.abs(a[0]-position(g,r[i-1][0])[0]))}}
 const range=a=>[mn(...a),median(a),my(...a)].map(x=>Number(x.toFixed(3)));
 console.log(n,'wheel pivot',model.wheels[n].pivot.map(x=>+x.toFixed(3)),'circle',Object.fromEntries(Object.entries(c).map(([k,v])=>[k,+v.toFixed(3)])),'actual tire',tire,'width',range(width),'inner x',range(xRange),'lip-minus-exterior',range(protrusion),'source-over-lip',range(nativeAbove),'inner row jumps',range(sharp),'outer row jumps',range(outerJump));
 }}

const smooth=t=>t*t*(3-2*t);
function arcPoint(cy,cz,r,lo,hi,i){const a=lerp(Math.asin(clamp((lo-cy)/r,-.91,.25)),Math.PI-Math.asin(clamp((hi-cy)/r,-.91,.25)),i/64);return [cy+Math.sin(a)*r,cz-Math.cos(a)*r]}
// Detailed source skin ray in either side (y,z) or top (x,z) projection.
function surfaceIndex(model,ids,side,cz,cache,top=false){
 const cell=.025,bins=new Map(),key=(u,v)=>Math.floor(u/cell)*1024+Math.floor((v-cz)/cell);
 for(const id of ids){const g=geometry(model,id,cache),q=model.near[id],M=new THREE.Matrix4().fromArray(q.matrix),N=new THREE.Matrix3().getNormalMatrix(M),p=g.attrs.position.v,n=g.attrs.normal.v;
  const pts=Array.from({length:p.length/3},(_,i)=>new THREE.Vector3(p[i*3],p[i*3+1],p[i*3+2]).applyMatrix4(M).toArray()),norms=Array.from({length:n.length/3},(_,i)=>new THREE.Vector3(n[i*3],n[i*3+1],n[i*3+2]).applyMatrix3(N).normalize().toArray());
  for(let j=0;j<g.idx.length;j+=3){const ix=[g.idx[j],g.idx[j+1],g.idx[j+2]],ps=ix.map(i=>pts[i]),ns=ix.map(i=>norms[i]),sx=ps.map(p=>p[0]*side);if(my(...sx)<.40)continue;
   const uv=ps.map(p=>[top?p[0]*side:p[1],p[2]]),vs=ps.map(p=>top?p[1]:p[0]*side),[a,b,c]=uv,den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(den)<1e-10)continue;
   const us=uv.map(p=>p[0]),zs=uv.map(p=>p[1]);if(mn(...zs)>cz+.70||my(...zs)<cz-.70)continue;const tri={a,b,c,vs,ns,D:1/den};
   for(let u=Math.floor(mn(...us)/cell);u<=Math.floor(my(...us)/cell);u++)for(let v=Math.floor((mn(...zs)-cz)/cell);v<=Math.floor((my(...zs)-cz)/cell);v++){const k=u*1024+v;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(tri)}
  }
 }
 return(u,z)=>{let hit=null;for(const {a,b,c,vs,ns,D} of bins.get(key(u,z))||[]){const l=((b[1]-c[1])*(u-c[0])+(c[0]-b[0])*(z-c[1]))*D,m=((c[1]-a[1])*(u-c[0])+(a[0]-c[0])*(z-c[1]))*D,n=1-l-m;if(mn(l,m,n)<-1e-5)continue;const x=l*vs[0]+m*vs[1]+n*vs[2];if(x<(top?.15:.40)||hit&&hit.value>=x)continue;const no=new THREE.Vector3(...ns[0]).multiplyScalar(l).addScaledVector(new THREE.Vector3(...ns[1]),m).addScaledVector(new THREE.Vector3(...ns[2]),n).normalize();if(top?no.y<0:no.x*side<0)no.negate();hit={value:x,p:top?[side*u,x,z]:[side*x,u,z],normal:no.toArray()}}return hit}
}
function fitArch(model,ix,shells,cache){
 const q=model.near[ix],g=geometry(model,ix,cache),rows=rowsOf(g),old=circle(rows,g),n=Number(q.name.at(-1)),side=n%2===0?1:-1,tire=tireMeasure(model,n,cache),[wx,cy,cz]=model.wheels[n].pivot,ri=my(tire.r+.038,tire.swept+.031);
 const ends=[position(g,rows[0][0])[1],position(g,rows[64][0])[1]],lo=clamp(ends[0],.10,cy+.025),hi=clamp(ends[1],.10,cy+.025),oldR=rows.map(row=>{const p=position(g,row[10]);return Math.hypot(p[1]-old.cy,p[2]-old.cz)}),ro=my(...oldR)+.010;
 const sideRay=surfaceIndex(model,shells,side,cz,cache),topRay=surfaceIndex(model,shells,side,cz,cache,true),outer=[],inner=[],anchors=[],innerX=[],outerX=[];
 for(let i=0;i<=64;i++){
  const inn=arcPoint(cy,cz,ri,lo,hi,i),oldOut=position(g,rows[i][10]),hits=[],runs=[];let run=[];
  // Look for a measured continuous side-skin run, not old circular collar
  // extrapolation. Most original wing stations need only a narrow cover.
  for(let r=ri+.035;r<=ri+.245;r+=.006){const pt=arcPoint(cy,cz,r,lo,hi,i),h=sideRay(...pt);
   if(h&&h.value>=my(.43,tire.x-.19)&&(!run.length||Math.abs(h.value-run.at(-1).h.value)<.045)){run.push({r,h});hits.push({r,h})}
   else{if(run.length>=4)runs.push(run);run=[]}
  }if(run.length>=4)runs.push(run);
  let anchor=null;
  if(runs.length){const rr=runs.reduce((a,b)=>{const da=Math.min(...a.map(v=>Math.hypot(v.h.p[1]-oldOut[1],v.h.p[2]-oldOut[2]))),db=Math.min(...b.map(v=>Math.hypot(v.h.p[1]-oldOut[1],v.h.p[2]-oldOut[2])));return da<=db?a:b});let hit=rr[Math.min(2,rr.length-1)];anchor={...hit.h,type:'side',r:hit.r}}
  // Where the source wing curves into a horizontal hood, side rays no
  // longer hit it. A top ray joins the actual source surface instead of
  // placing a floating circular plate above the fender.
  const projectedZ=oldOut[2],top=[];
  for(let x=tire.x+.040;x>=my(.41,tire.x-.27);x-=.012){const h=topRay(x,projectedZ);if(!h)continue;const rr=Math.hypot(h.p[1]-cy,h.p[2]-cz);
   if(h.p[1]>=inn[0]+.018&&rr>=ri+.027&&rr<ri+.26)top.push(h)
  }
  if(top.length){const h=top[0],distSide=anchor?Math.hypot(anchor.p[1]-oldOut[1],anchor.p[2]-oldOut[2]):Infinity,distTop=Math.hypot(h.p[1]-oldOut[1],h.p[2]-oldOut[2]);
   if(!anchor||i>10&&i<54&&distSide>.045&&distTop<distSide+.018)anchor={...h,type:'top'}
  }
  inner.push(inn);anchors.push(anchor)
 }
 // Any rare source dropout is interpolated locally then projected BACK to
 // a real source surface where available. Never invent an outward shelf.
 for(let i=0;i<=64;i++)if(!anchors[i]){let l=i-1,r=i+1;while(l>=0&&!anchors[l])l--;while(r<=64&&!anchors[r])r++;const a=anchors[my(0,l)]||anchors[mn(64,r)],b=anchors[mn(64,r)]||a;
  assert(a,model.id+' missing whole source wing');const t=l>=0&&r<=64?(i-l)/(r-l):0,p=a.p.map((x,j)=>lerp(x,b.p[j],t)),h=sideRay(p[1],p[2])||topRay(Math.abs(p[0]),p[2]);anchors[i]={...(h||{p,normal:a.normal,value:Math.abs(p[0])}),type:'interpolated'}
 }
 // Reproject isolated angular anchor jumps onto nearby source positions.
 for(let pass=0;pass<2;pass++){const prior=anchors.map(a=>({...a,p:a.p.slice()}));for(let i=1;i<64;i++){
  const a=prior[i],mid=prior[i-1].p.map((x,j)=>(x+prior[i+1].p[j])*.5),distance=Math.hypot(...a.p.map((x,j)=>x-mid[j]));
  if(distance<.035)continue;const p=a.p.map((x,j)=>lerp(x,mid[j],.55)),h=sideRay(p[1],p[2])||topRay(Math.abs(p[0]),p[2]);if(h&&Math.hypot(...h.p.map((x,j)=>x-p[j]))<.055&&Math.hypot(h.p[1]-cy,h.p[2]-cz)>ri+.024)anchors[i]={...h,type:a.type}
 }}
 // RX7's native scan has a few thin jagged triangles just outside the
 // first continuous side-skin hit. Extend the new painted surface a
 // further measured 22–35mm along the ORIGINAL wing tangent (not X flare).
 // This small overlapping feather closes those source scan gaps.
 if(model.id==='rx7'&&n<2)for(let i=0;i<=64;i++){
  const a=anchors[i],p=new THREE.Vector3(...a.p),n=new THREE.Vector3(...a.normal).normalize(),from=new THREE.Vector3(side*(tire.x+.009),...inner[i]),t=p.clone().sub(from);t.addScaledVector(n,-t.dot(n));if(t.length()<.006)continue;t.normalize();
  let best=null;for(const d of [.018,.028,.038]){const e=p.clone().addScaledVector(t,d),h=(a.type==='top'?topRay(Math.abs(e.x),e.z)||sideRay(e.y,e.z):sideRay(e.y,e.z)||topRay(Math.abs(e.x),e.z));
   if(h&&Math.hypot(...h.p.map((x,j)=>x-e.toArray()[j]))<.022&&Math.hypot(h.p[1]-cy,h.p[2]-cz)>ri+.025)best={...h,type:a.type}
  }if(best)anchors[i]=best;
 }
 for(let i=0;i<=64;i++){
  const a=anchors[i],h=a.p,inn=inner[i];outer.push([h[1],h[2]]);outerX.push(Math.abs(h[0]));
  const samples=[];for(let r=ri+.016;r<=ri+.064;r+=.012){const v=sideRay(...arcPoint(cy,cz,r,lo,hi,i));if(v&&v.value>tire.x-.09&&v.value<tire.x+.10)samples.push(v.value)}
  const base=median(samples)??(tire.x+.009),env=Math.pow(Math.sin(Math.PI*i/64),.65),x=a.type==='top'?lerp(Math.abs(h[0]),clamp(base,tire.x-.015,tire.x+.035),env):clamp(lerp(Math.abs(h[0]),base,env*.65),Math.abs(h[0])-.025,Math.abs(h[0])+.021);innerX.push(x)
 }
 for(let pass=0;pass<3;pass++){const prev=innerX.slice();for(let i=1;i<64;i++)innerX[i]=(prev[i-1]+2*prev[i]+prev[i+1])*.25}
 const pos=[],uv=[],paint=[],liner=[],pUV=g.attrs.uv?.v||[0,0],grid=11;
 const add=(x,y,z)=>{pos.push(x,y,z);uv.push(pUV[0],pUV[1]);return pos.length/3-1};
 // Cubic spatial strip: endpoint lies on actual source wing, outer
 // derivative is tangent to source surface and normal is blended to it.
 for(let i=0;i<=64;i++){
  const a=new THREE.Vector3(side*innerX[i],...inner[i]),anchor=anchors[i],nn=new THREE.Vector3(...anchor.normal).normalize(),b=new THREE.Vector3(...anchor.p).addScaledVector(nn,.0035),d=b.clone().sub(a),len=d.length();
  const t0=d.clone().multiplyScalar(.62),t1=d.clone().addScaledVector(nn,-d.dot(nn));if(t1.length()<.006)t1.copy(d).multiplyScalar(.3);else t1.normalize().multiplyScalar(len*.72);
  for(let j=0;j<grid;j++){const t=j/10,t2=t*t,t3=t2*t,p=a.clone().multiplyScalar(2*t3-3*t2+1).addScaledVector(t0,t3-2*t2+t).addScaledVector(b,-2*t3+3*t2).addScaledVector(t1,t3-t2);add(...p.toArray())}
 }
 const quad=(out,a,b,c,d)=>{const p=k=>new THREE.Vector3(pos[k*3],pos[k*3+1],pos[k*3+2]),u=p(b).sub(p(a)),v=p(c).sub(p(a)),cross=u.cross(v);if(cross.x*side>=0)out.push(a,b,c,c,b,d);else out.push(a,c,b,c,d,b)};
 for(let i=0;i<64;i++)for(let j=0;j<10;j++){const a=i*grid+j,b=a+grid;quad(paint,a,b,a+1,b+1)}
 const roll=pos.length/3;for(let i=0;i<=64;i++){const a=inner[i],x=innerX[i];add(side*x,...a);add(side*(x-.010),...a)}for(let i=0;i<64;i++){const a=roll+i*2,b=a+2;quad(paint,a,b,a+1,b+1)}
 const dark=pos.length/3;for(let i=0;i<=64;i++){
  const a=inner[i],dy=(a[0]-cy)/ri,dz=(a[1]-cz)/ri,x=innerX[i],deep=clamp(Math.abs(wx)-.13,.37,x-.024);
  add(side*(x-.010),...a);add(side*lerp(x-.010,deep,.5),a[0]+dy*.011,a[1]+dz*.011);add(side*deep,a[0]+dy*.025,a[1]+dz*.025)
 }
 for(let i=0;i<64;i++)for(let j=0;j<2;j++){const a=dark+i*3+j,b=a+3;quad(liner,a,b,a+1,b+1)}
 const g3=new THREE.BufferGeometry();g3.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g3.setIndex(paint.concat(liner));g3.computeVertexNormals();
 const ns=g3.attributes.normal;for(let i=0;i<=64;i++)for(let j=7;j<=10;j++){const k=i*grid+j,t=smooth((j-7)/3),v=new THREE.Vector3().fromBufferAttribute(ns,k).lerp(new THREE.Vector3(...anchors[i].normal),t).normalize();ns.setXYZ(k,v.x,v.y,v.z)}
 const p=g3.attributes.position.array,count=p.length/3,attrs={position:{size:3,v:p},normal:{size:3,v:ns.array},uv:{size:2,v:Float32Array.from(uv)},aRest72:{size:3,v:p.slice()},aDent98:{size:2,v:new Float32Array(count*2)},aExt:{size:1,v:new Float32Array(count).fill(1.3)},aTop:{size:1,v:new Float32Array(count).fill(1)},color:{size:3,v:new Float32Array(count*3).fill(1)}};
 return {ix,q,n,side,tire,cy,cz,ri,old,ro,lo,hi,minX:my(.40,tire.x-.20),attrs,index:Uint32Array.from(paint.concat(liner)),groups:[{start:0,count:paint.length,materialIndex:0},{start:paint.length,count:liner.length,materialIndex:1}],outer,inner,outerX,innerX,anchors,measured:anchors.map(a=>a.type!=='interpolated'?1:0)};
}
function protectRay(A){
 const p=A.attrs.position.v,tri=A.index.subarray(0,A.groups[0].count),cell=.03,bins=new Map(),key=(y,z)=>Math.floor((y-A.cy)/cell)*1024+Math.floor((z-A.cz)/cell);
 for(let i=0;i<tri.length;i+=3){const t=[tri[i],tri[i+1],tri[i+2]].map(k=>[p[k*3],p[k*3+1],p[k*3+2]]),[a,b,c]=t,D=(b[2]-c[2])*(a[1]-c[1])+(c[1]-b[1])*(a[2]-c[2]);if(Math.abs(D)<1e-10)continue;const ys=t.map(p=>p[1]),zs=t.map(p=>p[2]);for(let y=Math.floor((mn(...ys)-A.cy)/cell);y<=Math.floor((my(...ys)-A.cy)/cell);y++)for(let z=Math.floor((mn(...zs)-A.cz)/cell);z<=Math.floor((my(...zs)-A.cz)/cell);z++){const k=y*1024+z;if(!bins.has(k))bins.set(k,[]);bins.get(k).push([a,b,c,1/D])}}
 return(y,z)=>{let hit=null;for(const [a,b,c,D]of bins.get(key(y,z))||[]){const l=((b[2]-c[2])*(y-c[1])+(c[1]-b[1])*(z-c[2]))*D,m=((c[2]-a[2])*(y-c[1])+(a[1]-c[1])*(z-c[2]))*D,n=1-l-m;if(mn(l,m,n)<-1e-5)continue;const x=(l*a[0]+m*b[0]+n*c[0])*A.side;hit=hit===null?x:my(hit,x)}return hit}
}
// Exact vertical projection of the replacement surface. Protect original
// hood coverage: a top-facing native point may only move vertically,
// and a side-facing point moves laterally only when its old top projection
// is already covered by this new formed wing.
function protectTop(A){
 const p=A.attrs.position.v,tri=A.index.subarray(0,A.groups[0].count),cell=.03,bins=new Map(),key=(x,z)=>Math.floor(x/cell)*1024+Math.floor((z-A.cz)/cell);
 for(let i=0;i<tri.length;i+=3){const t=[tri[i],tri[i+1],tri[i+2]].map(k=>p.subarray(k*3,k*3+3)),[a,b,c]=t,D=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(Math.abs(D)<1e-10)continue;const xs=t.map(p=>p[0]),zs=t.map(p=>p[2]);for(let x=Math.floor(mn(...xs)/cell);x<=Math.floor(my(...xs)/cell);x++)for(let z=Math.floor((mn(...zs)-A.cz)/cell);z<=Math.floor((my(...zs)-A.cz)/cell);z++){const k=x*1024+z;if(!bins.has(k))bins.set(k,[]);bins.get(k).push([a,b,c,1/D])}}
 return(x,z)=>{let hit=null;for(const [a,b,c,D]of bins.get(key(x,z))||[]){const l=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))*D,m=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))*D,n=1-l-m;if(mn(l,m,n)<-1e-5)continue;const y=l*a[1]+m*b[1]+n*c[1];hit=hit===null?y:my(hit,y)}return hit}
}
// Build the actual painted repair projection, not a guessed circle.
// The source is never deleted. Subdivide only source triangles that cross
// above a replacement triangle and recess the exact overlap behind it.
function coverTriangles(A,top=false){
 const p=A.attrs.position.v,tri=A.index.subarray(0,A.groups[0].count),cell=.030,bins=new Map(),axis=top?0:1,base=top?0:A.cy,key=(y,z)=>Math.floor((y-base)/cell)*1024+Math.floor((z-A.cz)/cell);
 for(let i=0;i<tri.length;i+=3){const ps=[tri[i],tri[i+1],tri[i+2]].map(k=>p.subarray(k*3,k*3+3)),[a,b,c]=ps,D=(b[2]-c[2])*(a[axis]-c[axis])+(c[axis]-b[axis])*(a[2]-c[2]);if(Math.abs(D)<1e-10)continue;
  if(top){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],l=Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]);if(Math.abs(D)<l*.15)continue}
  const center=a.map((x,j)=>(x+b[j]+c[j])/3),planes=[];
  for(let j=0;j<3;j++){const u=ps[j],v=ps[(j+1)%3],dy=v[axis]-u[axis],dz=v[2]-u[2],len=Math.hypot(dy,dz),sign=Math.sign(dy*(center[2]-u[2])-dz*(center[axis]-u[axis]))||1;if(len<1e-8)continue;planes.push(p=>sign*(dy*(p[2]-u[2])-dz*(p[axis]-u[axis]))/len)}
  const hit=p=>{const l=((b[2]-c[2])*(p[axis]-c[axis])+(c[axis]-b[axis])*(p[2]-c[2]))/D,m=((c[2]-a[2])*(p[axis]-c[axis])+(a[axis]-c[axis])*(p[2]-c[2]))/D,n=1-l-m;return top?l*a[1]+m*b[1]+n*c[1]:(l*a[0]+m*b[0]+n*c[0])*A.side},ys=ps.map(p=>p[axis]),zs=ps.map(p=>p[2]),t={planes,hit,id:i};
  for(let y=Math.floor((mn(...ys)-base)/cell);y<=Math.floor((my(...ys)-base)/cell);y++)for(let z=Math.floor((mn(...zs)-A.cz)/cell);z<=Math.floor((my(...zs)-A.cz)/cell);z++){const k=y*1024+z;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(t)}
 }
 return pts=>{const ys=pts.map(p=>p[axis]),zs=pts.map(p=>p[2]),seen=new Map();for(let y=Math.floor((mn(...ys)-base)/cell);y<=Math.floor((my(...ys)-base)/cell);y++)for(let z=Math.floor((mn(...zs)-A.cz)/cell);z<=Math.floor((my(...zs)-A.cz)/cell);z++)for(const t of bins.get(y*1024+z)||[])seen.set(t.id,t);return [...seen.values()]}
}
function clipShell(g,A,top=false){
 const query=coverTriangles(A,top),topRay=protectTop(A),keys=Object.keys(g.attrs),attrs={};for(const k of keys)attrs[k]={size:g.attrs[k].size,v:Array.from(g.attrs[k].v)};
 const pos=attrs.position.v,oldIndex=g.idx,output=[],added=new Map(),eps=1e-9;let changed=0,removed=0,created=0,capped=0;
 const read=i=>({i,p:[pos[i*3],pos[i*3+1],pos[i*3+2]],values:null});
 const value=(v,k)=>v.values?v.values[k]:attrs[k].v.slice(v.i*attrs[k].size,(v.i+1)*attrs[k].size);
 function mix(a,b,t){const values={};for(const k of keys){const x=value(a,k),y=value(b,k);values[k]=x.map((v,j)=>lerp(v,y[j],t))}return {i:-1,p:values.position,values}}
 function split(poly,plane){const inside=[],outside=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],fa=plane(a.p),fb=plane(b.p),aa=fa>=-eps,bb=fb>=-eps;(aa?inside:outside).push(a);if(aa!==bb&&Math.abs(fa-fb)>1e-13){const v=mix(a,b,clamp(fa/(fa-fb),0,1));inside.push(v);outside.push(v)}}return [inside,outside]}
 function recess(v,h){if(top){const delta=h-.0045-v.p[1];if(delta>=0||delta<-.065)return v;const values={};for(const k of keys)values[k]=value(v,k).slice();values.position[1]+=delta;if(values.aRest72)values.aRest72[1]+=delta;capped++;return {i:-1,p:values.position,values}}const target=h-.005;if(v.p[0]*A.side<=target)return v;const topHit=topRay(v.p[0],v.p[2]),normal=value(v,'normal'),values={};for(const k of keys)values[k]=value(v,k).slice();
  // Never move a native hood/fender surface laterally when the old
  // overhead projection is not already covered by the new panel.
  if(topHit===null)return v;
  if(Math.abs(normal[1])>.50||topHit<v.p[1]-.018){
   if(v.p[1]<=topHit-.004)return v;const y=topHit-.004,delta=y-values.position[1];values.position[1]=y;if(values.aRest72)values.aRest72[1]+=delta;
  }else{
   const x=A.side*target,delta=x-values.position[0];values.position[0]=x;if(values.aRest72)values.aRest72[0]+=delta;
  }
  capped++;return {i:-1,p:values.position,values}
 }
 function commit(v){if(v.i>=0)return v.i;const key=keys.map(k=>v.values[k].map(Math.fround).join(',')).join('/');let i=added.get(key);if(i===undefined){i=attrs.position.v.length/3;added.set(key,i);for(const k of keys)attrs[k].v.push(...v.values[k]);created++}return i}
 function emit(poly){if(poly.length<3)return;const ix=poly.map(commit);for(let i=1;i+1<ix.length;i++){const a=ix[0],b=ix[i],c=ix[i+1];if(a!==b&&b!==c&&c!==a)output.push(a,b,c)}}
 for(let j=0;j<oldIndex.length;j+=3){
  const ids=[oldIndex[j],oldIndex[j+1],oldIndex[j+2]],tri=ids.map(read),pts=tri.map(v=>v.p);
  if(my(...pts.map(p=>p[0]*A.side))<A.minX||mn(...pts.map(p=>p[1]))>A.old.cy+A.ro+.045||my(...pts.map(p=>p[1]))<mn(A.lo,A.hi)-.015||mn(...pts.map(p=>p[2]))>A.cz+A.ro+.025||my(...pts.map(p=>p[2]))<A.cz-A.ro-.025){output.push(...ids);continue}
  const candidates=query(pts);if(!candidates.length){output.push(...ids);continue}
  let pieces=[tri],touched=false;
  for(const T of candidates){const next=[];for(const poly of pieces){if(T.planes.some(plane=>poly.every(v=>plane(v.p)<-eps))){next.push(poly);continue}
    let rem=poly,outside=[];for(const plane of T.planes){if(rem.length<3)break;const [inside,out]=split(rem,plane);if(out.length>=3)outside.push(out);rem=inside}
    if(rem.length<3||!rem.some(v=>(top?v.p[1]:v.p[0]*A.side)>T.hit(v.p)-.004)){next.push(poly);continue}
    // Only the area which REALLY overlaps and protrudes is recessed. No
    // polygon discarded, original hood/inboard surfaces remain intact.
    const recessed=rem.map(v=>recess(v,T.hit(v.p)));if(recessed.every((v,i)=>v===rem[i])){next.push(poly);continue}touched=true;next.push(...outside,recessed);
   }pieces=next
  }
  if(!touched)output.push(...ids);else{changed++;for(const p of pieces)emit(p)}
 }
 for(const k of keys)attrs[k].v=Float32Array.from(attrs[k].v);
 return {attrs,idx:Uint32Array.from(output),stats:{changed,removed,created,capped}};
}
// Bounded high-angle seam cleanup: preserve every XZ coordinate of the
// existing wing, move only vertices directly overlapped by the new TOP
// surface, and split a limited number of genuinely crossing triangles at
// their centroids. No shared-edge T-junctions and no per-cell face explosion.
function boundedTop(g,A,budget){
 const ray=protectTop(A),keys=Object.keys(g.attrs),attrs={};for(const k of keys)attrs[k]={size:g.attrs[k].size,v:Array.from(g.attrs[k].v)};
 const p=attrs.position.v,old=g.idx,sourceCount=p.length/3,output=[];let moved=0,split=0;
 const delta=(x,y,z)=>{if(x*A.side<A.minX||Math.abs(z-A.cz)>A.ro+.035||y<A.cy+.09||y>A.cy+A.ro+.045)return 0;const top=ray(x,z);if(top===null)return 0;const d=top-.004-y;return d<-.001&&d>-.052?d:0};
 for(let i=0;i<sourceCount;i++){const j=i*3,d=delta(p[j],p[j+1],p[j+2]);if(d){p[j+1]+=d;if(attrs.aRest72)attrs.aRest72.v[j+1]+=d;moved++}}
 const candidates=[];
 for(let i=0;i<old.length;i+=3){const v=[old[i],old[i+1],old[i+2]],q=v.map(j=>p.slice(j*3,j*3+3)),mid=q[0].map((x,k)=>(x+q[1][k]+q[2][k])/3),d=delta(...mid);if(d) candidates.push({i,d})}
 candidates.sort((a,b)=>a.d-b.d);const chosen=new Set(candidates.slice(0,budget).map(q=>q.i));
 for(let i=0;i<old.length;i+=3){const a=old[i],b=old[i+1],c=old[i+2];if(!chosen.has(i)){output.push(a,b,c);continue}
  const j=p.length/3,vals={};for(const k of keys){const a0=attrs[k],sz=a0.size;vals[k]=Array.from({length:sz},(_,t)=>(a0.v[a*sz+t]+a0.v[b*sz+t]+a0.v[c*sz+t])/3)}
  const d=delta(...vals.position);if(!d){output.push(a,b,c);continue}vals.position[1]+=d;if(vals.aRest72)vals.aRest72[1]+=d;for(const k of keys)attrs[k].v.push(...vals[k]);output.push(a,b,j,b,c,j,c,a,j);split++
 }
 for(const k of keys)attrs[k].v=Float32Array.from(attrs[k].v);return {attrs,idx:Uint32Array.from(output),stats:{moved,split}};
}
function compactExact(attrs,index){
 const keys=Object.keys(attrs).sort(),src=attrs.position.v.length/3,map=new Int32Array(src),seen=new Map(),keep=[],ix=new Uint32Array(index.length);map.fill(-1);const bits={};for(const k of keys){const v=attrs[k].v;bits[k]=new Uint32Array(v.buffer,v.byteOffset,v.length)}
 for(let i=0;i<index.length;i++){const v=index[i];let id=map[v];if(id<0){const key=keys.map(k=>{const sz=attrs[k].size,o=v*sz;return Array.from(bits[k].subarray(o,o+sz),x=>x.toString(36)).join(',')}).join('/');id=seen.get(key);if(id===undefined){id=keep.length;keep.push(v);seen.set(key,id)}map[v]=id}ix[i]=id}
 const out={};for(const k of keys){const sz=attrs[k].size,v=new Uint32Array(keep.length*sz);for(let i=0;i<keep.length;i++)v.set(bits[k].subarray(keep[i]*sz,keep[i]*sz+sz),i*sz);out[k]={size:sz,v:new Float32Array(v.buffer)}}
 return {attrs:out,index:ix,removedVertices:src-keep.length};
}
function rewrite(model,i,attrs,index,groups,meta){
 const q=model.near[i],oldGeoHash=q.geoHash,packed=compactExact(attrs,index);attrs=packed.attrs;index=packed.index;const keys=Object.keys(attrs).sort(),draw=[0,null],newA={},h=sha(),geo=sha();h.update(JSON.stringify({groups,draw,attrs:keys}));geo.update(JSON.stringify({groups,draw,nonIndexed:false,attrs:keys}));
 const seen=new Map();
 for(const k of keys){const {size,v}=attrs[k],bits=new Uint32Array(v.buffer,v.byteOffset,v.length),e=new Uint32Array(index.length*size);for(let j=0;j<index.length;j++)e.set(bits.subarray(index[j]*size,index[j]*size+size),j*size);
  h.update(JSON.stringify([k,size,index.length]));h.update(bytes(e));geo.update(JSON.stringify([k,size,v.length/size]));geo.update(bytes(v));
  const b=b64(v),key=size+':'+b;if(seen.has(key))newA[k]=[size,0,null,seen.get(key)];else{const first=Array.from(v.subarray(0,size));let same=true;for(let z=size;z<v.length;z++)if(v[z]!==first[z%size]){same=false;break}newA[k]=same&&v.length>size?[size,0,b64(v.subarray(0,size)),v.length/size]:[size,0,b];seen.set(key,k)}
 }
 geo.update(bytes(index));const wide=attrs.position.v.length/3>65535;delete q.geoRef;delete q.ic;q.a=newA;q.i=b64(wide?index:Uint16Array.from(index));q.wide=wide;q.t=index.length/3;q.groups=groups;q.draw=draw;q.nonIndexed=false;q.geoHash=geo.digest('hex');q.drawHash157=h.digest('hex');q.arch157={oldGeoHash,removedVertices:packed.removedVertices,...meta};
 const f=model.far[i];f.t=q.t;f.groups=groups;f.draw=draw;f.nonIndexed=false;f.geoHash=q.geoHash;f.drawHash157=q.drawHash157;f.arch157=q.arch157;
}
function repair(id){
 const model=modelRead(id);assert.equal(model.method,'exact-player156');assert(!model.archRepair157,'already fixed');const cache=new Map(),shells=shellIndices(model),arches=archIndices(model);assert.equal(arches.length,4);const fit=arches.map(i=>fitArch(model,i,shells,cache));
 let changedShells=0;
 for(const i of shells){const q=model.near[i],base=geometry(model,i,cache);assert(!Array.isArray(q.m));assert(q.matrix[12]===0&&q.matrix[13]===0&&q.matrix[14]===0,'shell frame');
  let g=base,stats=[];for(const a of fit){const result=clipShell(g,a);if(result.stats.changed){g=result;stats.push({wheel:a.n,projection:'side',...result.stats})}if(id==='rx7'&&a.n<2){const vertical=boundedTop(g,a,1000);if(vertical.stats.moved||vertical.stats.split){g=vertical;stats.push({wheel:a.n,projection:'bounded top',...vertical.stats})}}}
  if(stats.length){rewrite(model,i,g.attrs,g.idx,[],{kind:'native-shell-wheel-band',stats});changedShells++}
 }
 for(const a of fit){model.near[a.ix].m[0]=model.near[shells[0]].m;model.far[a.ix].m=model.near[a.ix].m.slice();rewrite(model,a.ix,a.attrs,a.index,a.groups,{kind:'formed-painted-wheel-arch',wheel:a.n,tireRadius:a.tire.r,openingRadius:a.ri,center:[a.cy,a.cz],outerRadius:a.ro,originalCenter:[a.old.cy,a.old.cz],originalRadius:a.old.ri,measured:a.measured.filter(n=>n>0).length})}
 model.archRepair157={version:1,wheels:fit.map(a=>({wheel:a.n,center:[a.cy,a.cz],radius:a.ri,tireRadius:a.tire.r,oldRadius:a.old.ri,oldCenter:a.old.cy,originalOuterRadius:a.ro,paintedStations:65})),changedShells,playerUntouched:true};
 const verifyCache=new Map();
 for(const a of fit){
  const ray=rayIndex(model,shells,a.side,a.cy,a.cz,a.minX,verifyCache),cover=protectRay(a),penetrations=[],protrusion=[],clearance=[],seam=[];
  for(let i=0;i<=64;i++){
   const j=i*11,pa=position({attrs:a.attrs},j),out=position({attrs:a.attrs},j+10);clearance.push(Math.hypot(pa[1]-a.cy,pa[2]-a.cz)-a.tire.r);
   const oy=(out[1]-a.old.cy)/a.ro,oz=(out[2]-a.cz)/a.ro,samples=[];for(const d of [.012,.024,.036,.048]){const x=ray(out[1]+oy*d,out[2]+oz*d);if(x!==null)samples.push(x)}const ref=a.anchors[i].p[0]*a.side;protrusion.push(pa[0]*a.side-ref);seam.push(out[0]*a.side-ref)
   for(let z=0;z<10;z++){const p=position({attrs:a.attrs},j+z),v=ray(p[1],p[2]);if(v!==null)penetrations.push(v-p[0]*a.side)}
   // Between rows, sample the actual curved painted surface, not vertices.
   if(i<64)for(let z=0;z<10;z++){const A=position({attrs:a.attrs},j+z),B=position({attrs:a.attrs},j+z+1),C=position({attrs:a.attrs},j+11+z),D=position({attrs:a.attrs},j+11+z+1),y=(A[1]+B[1]+C[1]+D[1])/4,zz=(A[2]+B[2]+C[2]+D[2])/4,h=cover(y,zz);if(h!==null){const v=ray(y,zz);if(v!==null)penetrations.push(v-h)}}
  }
  const stat={wheel:a.n,clearance:mn(...clearance),protrusionMedian:median(protrusion),protrusionMax:my(...protrusion),sourcePenetration:my(...penetrations,0),seamMeasured:seam.length};console.log(id,'V157 fitted',JSON.stringify(stat));assert(stat.clearance>.032&&stat.clearance<.075,id+' wheel clearance');assert(a.ri-a.tire.swept>.025,id+' swept front tire clearance');model.archRepair157.wheels[a.n].tests=stat
 }
 const raw=Buffer.from(JSON.stringify(model));fs.writeFileSync(root+'/'+id+'.bin',zlib.gzipSync(raw,{level:9}));console.log(id,'V157 fixed',changedShells,'source shell mesh parts, four wheel arch covers',fs.statSync(root+'/'+id+'.bin').size,'bytes');
}
if(require.main===module){const ids=process.argv.slice(2);if(ids[0]==='--repair')for(const id of ids.slice(1))repair(id);else for(const id of ids)inspect(id);}
module.exports={modelRead,geometry,position,transform,shellIndices,archIndices,rowsOf,circle,rayIndex,tireMeasure,bytes,b64,sha};
