/* V159: continuous low-frequency fairing for the four RX7 NPC fenders.
 * The V158 skin is already single-surface. Fit both sides jointly to
 * a constrained analytic sheet and modify the existing vertices only.
 * No duplicated patch, no change to projected aperture or topology. */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),THREE=require('../dist/vendor/three.min.js'),assert=require('assert');
const {modelRead,geometry,position,shellIndices,archIndices,tireMeasure}=require('./midnight157-arches.cjs');
const {projection,project,world,C,S,rewrite}=require('./midnight158-fender.cjs');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=x=>{x=clamp(x,0,1);return x*x*x*(10+x*(-15+x*6))},mix=(a,b,t)=>a+(b-a)*t;
const dest=process.env.MN159_DEST||'/tmp/mn159-work';
const model=process.env.MN159_SOURCE?JSON.parse(zlib.gunzipSync(fs.readFileSync(process.env.MN159_SOURCE))):modelRead('rx7'),cache=new Map(),shells=shellIndices(model),arches=archIndices(model);
const wheels=arches.map(i=>{const n=model.near[i].arch158.wheel,w=model.wheels[n].pivot,s=Math.sign(w[0]),t=tireMeasure(model,n,cache),meta=model.archRepair158.wheels.find(q=>q.wheel===n),x=(meta.tireX??t.x)+.012,cy=meta.center[0],cz=meta.center[1],vc=cy*C-x*S,ri=model.near[i].arch158.openingRadius;return {i,n,s,x,cy,cz,vc,ri,proj:projection(model,[...shells,i],s,cz,cache)}});
function solve(A,b){A=A.map((r,i)=>[...r,b[i]]);const n=b.length;for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];const q=A[i][i];assert(Math.abs(q)>1e-10);for(let k=i;k<=n;k++)A[i][k]/=q;for(let j=0;j<n;j++)if(j!==i){const f=A[j][i];for(let k=i;k<=n;k++)A[j][k]-=f*A[i][k]}}return A.map(r=>r[n])}
const thetaR=(w,u,v)=>{const a=Math.atan2((v-w.vc)/C,w.cz-u);return {a:a<-.75?a+2*Math.PI:a,r:Math.hypot(u-w.cz,(v-w.vc)/C)}};
const lip=(w,a)=>w.x*C+(w.cy+w.ri*Math.sin(a))*S;
function terms(w,a,r){const t=(r-w.ri)/.36,angle=[1,Math.sin(a),Math.cos(a),Math.sin(2*a),Math.cos(2*a),Math.sin(3*a),Math.cos(3*a)],out=[];for(let k=1;k<=4;k++)for(const q of angle)out.push(Math.pow(t,k)*q);return out}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
for(let ax=0;ax<2;ax++){
 const pair=wheels.filter(w=>Math.floor(w.n/2)===ax),samples=[];
 for(const w of pair)for(let k=1;k<=20;k++)for(let j=0;j<=64;j++){
  const r=w.ri+.37*k/20,a=-.30+(Math.PI+.60)*j/64,u=w.cz-r*Math.cos(a),v=w.vc+C*r*Math.sin(a),hit=w.proj.hit(u,v);
  if(!hit||hit.p[0]*w.s<.48||hit.p[1]<.14)continue;
  const weight=.5+.5*ss((a+.15)/.55)*ss((Math.PI+.15-a)/.55);samples.push({w,a,r,terms:terms(w,a,r),y:hit.h-lip(w,a),weight})
 }
 let co=new Array(28).fill(0);
 for(let pass=0;pass<4;pass++){const A=Array.from({length:28},()=>Array(28).fill(0)),b=Array(28).fill(0);
  for(const q of samples){const e=Math.abs(q.y-dot(q.terms,co)),weight=q.weight*(pass===0?1:Math.min(1,.018/Math.max(.001,e)));for(let i=0;i<28;i++){b[i]+=weight*q.terms[i]*q.y;for(let j=0;j<28;j++)A[i][j]+=weight*q.terms[i]*q.terms[j]}}
  for(let i=0;i<28;i++){const radial=Math.floor(i/7)+1,angular=Math.ceil((i%7)/2);A[i][i]+=.04*(radial**3)*(1+angular**3)}
  co=solve(A,b)
 }
 for(const w of pair){w.fit=(a,r)=>lip(w,a)+dot(terms(w,a,r),co);w.coords=(a,r)=>[w.cz-r*Math.cos(a),w.vc+C*r*Math.sin(a)];
  // Fully fair the existing formed sheet and its neighbouring native wing.
  // Quintic blend returns to untouched body with zero derivative.
  w.weight=(a,r)=>ss((r-w.ri+.006)/.025)*ss((.735-r)/.125)*ss((a+.43)/.48)*ss((Math.PI+.43-a)/.48);
  w.normal=(u,v)=>{const e=.002,H=(u,v)=>{const {a,r}=thetaR(w,u,v);return w.fit(a,r)};const hu=(H(u+e,v)-H(u-e,v))/(2*e),hv=(H(u,v+e)-H(u,v-e))/(2*e),n=new THREE.Vector3(w.s*(C-hv*(-S)),S-hv*C,-hu).normalize();return n};
 }
 const residual=samples.map(q=>Math.abs(q.y-dot(q.terms,co))).sort((a,b)=>a-b);console.log('axle',ax,'source samples',samples.length,'median fitting adjustment',residual[residual.length>>1].toFixed(4),'90%',residual[Math.floor(.9*residual.length)].toFixed(4))
}
let changed=0,allMax=0;
for(const i of [...shells,...arches]){
 const old=geometry(model,i,cache),q=model.near[i],attrs={};for(const [k,v] of Object.entries(old.attrs))attrs[k]={size:v.size,v:v.v.slice()};
 const paint=new Set();if(arches.includes(i)){for(let j=0;j<q.groups[0].count;j++)paint.add(old.idx[j])}
 const M=new THREE.Matrix4().fromArray(q.matrix),IM=M.clone().invert(),NM=new THREE.Matrix3().getNormalMatrix(IM),p=attrs.position.v,normal=attrs.normal.v;let moved=0,maxDelta=0;
 for(let k=0;k<p.length/3;k++){
  if(arches.includes(i)&&!paint.has(k))continue;
  const P=new THREE.Vector3(...position(old,k)).applyMatrix4(M).toArray();if(P[1]<.12||Math.abs(P[0])<.43)continue;
  const w=wheels.find(w=>w.s*P[0]>.43&&Math.abs(P[2]-w.cz)<.74);if(!w)continue;
  const [u,v,h]=project(P,w.s),{a,r}=thetaR(w,u,v);if(r<w.ri-.006||r>.735)continue;const weight=w.weight(a,r);if(weight<.0005)continue;
  const hit=w.proj.hit(u,v);if(!hit||hit.h-h>.025)continue; // only actual visible skin
  const err=w.fit(a,r)-hit.h,lim=err<0?.007+.037*(1-ss((Math.abs(P[0])-(w.x-.135))/.12)):.035,delta=weight*lim*Math.tanh(err/lim);
  const target=new THREE.Vector3(...world(u,v,h+delta,w.s)).applyMatrix4(IM).toArray();
  p.set(target,k*3);if(attrs.aRest72)attrs.aRest72.v.set(target,k*3);
  const nn=w.normal(u,v).applyMatrix3(NM).normalize(),on=new THREE.Vector3(normal[3*k],normal[3*k+1],normal[3*k+2]).normalize();
  on.lerp(nn,weight).normalize();normal.set(on.toArray(),k*3);
  // Preserve the V158 UVs, avoiding interpolated colours at the outer fairing boundary.
  maxDelta=Math.max(maxDelta,Math.abs(delta));moved++
 }
 if(moved){const a=q.arch158;rewrite(model,i,attrs,old.idx,q.groups||[],{...a,faired159:true,oldGeoHash:a.oldGeoHash});q.arch159={moved,maxDelta};model.far[i].arch159=q.arch159;changed+=moved;allMax=Math.max(allMax,maxDelta);console.log(q.name,'faired vertices',moved,'max shift',maxDelta.toFixed(4))}
}
model.archRepair159={singleSkin:true,symmetricFit:true,changed,maxDelta:allMax,playerUntouched:true};
fs.mkdirSync(dest,{recursive:true});fs.writeFileSync(path.join(dest,'rx7.bin'),zlib.gzipSync(Buffer.from(JSON.stringify(model)),{level:9}));console.log('V159',changed,'vertices; max',allMax);
