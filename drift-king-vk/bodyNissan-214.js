
const n214s=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
function n214Model(gm,d){
const F=gm.userData.wheels?.[0]?.cz??d.a,R=gm.userData.wheels?.[2]?.cz??d.a-d.wb;
const f=d.id==='r34'?(y,z)=>r34SideWidth211(y,z,F,R):(y,z)=>nissanSide211(d.id,y,z,F,R);
const normal=(y,z,s)=>{const e=.007,dy=(f(y-e,z)-f(y+e,z))/(2*e),dz=(f(y,z-e)-f(y,z+e))/(2*e),l=Math.hypot(1,dy,dz);return [s/l,dy/l,dz/l]};
return {F,R,f,normal};
}
function n214Sync(gm){
const g=gm.geometry,P=g.attributes.position,N=g.attributes.normal;P.needsUpdate=N.needsUpdate=true;
if(gm.userData.orig?.length===P.array.length)gm.userData.orig.set(P.array);
if(gm.userData.origNor?.length===N.array.length)gm.userData.origNor.set(N.array);
for(const [a,b] of [['aRest72',P],['aRestNormal186',N]])if(g.attributes[a]?.array.length===b.array.length){g.attributes[a].array.set(b.array);g.attributes[a].needsUpdate=true;}
g.computeBoundingSphere();g.computeBoundingBox();
}
function nissanSurface214(gm,d){
if(!['r34','sx180'].includes(d.id)||gm.geometry.userData.n214)return;
const g=gm.geometry,P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt,I=g.index,sm=n214s;
const {F,R,f,normal}=n214Model(gm,d),W=d.W*.5,L=d.L*.5,r34=d.id==='r34',lo=r34?.19:.225,hi=r34?.96:.91,edge=r34?1.91:1.88;
const rays=[-1,1].map(s=>sideSampler211(g,s,1,lo-.05,hi+.06,-L,L,W-.26));
const keys=new Array(P.count),moves=new Map();
let adjusted=0,painted=0,maxMove=0;
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),w=Math.abs(x),sg=Math.sign(x),nx=N.getX(i)*sg;
if(w<W-.27||y<lo-.03||y>hi+.02||Math.abs(z)>L-.12)continue;
const key=[x,y,z].map(v=>Math.round(v*1e5)).join('/');keys[i]=key;
if(E.getX(i)<.37||nx<.07)continue;
const t=f(y,z),delta=t-w,ray=rays[sg>0?1:0](y,z);
if(ray===null||Math.abs(ray-w)>.014||Math.abs(delta)>.072)continue;
const axle=z>(F+R)*.5?gm.userData.wheels?.[0]:gm.userData.wheels?.[2],rr=Math.hypot(z-(axle?.cz??(z>0?F:R)),y-(axle?.cyv??.33)),
rad=(axle?.rv||axle?.r||d.R)+.027;
const gate=sm(lo-.015,lo+.033,y)*(1-sm(hi-.045,hi+.02,y))*sm(W-.24,W-.16,w)
*(1-sm(edge,L-.12,Math.abs(z)))*sm(rad+.003,rad+.055,rr)
*(1-sm(.038,.072,Math.abs(delta)))*sm(.020,.070,Math.abs(ray-w)+.070);
if(gate<.002)continue;
const nd=normal(y,z,sg);const m={dx:sg*Math.max(-.030,Math.min(.030,delta))*gate,nd,gain:gate};
if(!moves.has(key)||moves.get(key).gain<gate)moves.set(key,m);
}
for(let i=0;i<P.count;i++){
const m=moves.get(keys[i]);if(!m)continue;
const x=P.getX(i),sg=Math.sign(x),nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i);
if(Math.abs(m.dx)>1e-6){P.setX(i,x+m.dx);adjusted++;maxMove=Math.max(maxMove,Math.abs(m.dx));}
if(nx*sg<.07||E.getX(i)<.37)continue;
const k=Math.min(1,m.gain*1.10),t=m.nd;
const v=[nx+(t[0]-nx)*k,ny+(t[1]-ny)*k,nz+(t[2]-nz)*k],l=Math.hypot(...v)||1;N.setXYZ(i,v[0]/l,v[1]/l,v[2]/l);painted++;
}
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),sg=Math.sign(x),u=Math.abs(x);
if(u<W-.24||y<lo-.04||y>hi+.035||Math.abs(z)>L-.13||E.getX(i)<.25)continue;
const target=f(y,z),delta=Math.abs(u-target),nx=N.getX(i)*sg;
if(delta>.13||nx<-.12)continue;
const weight=sm(lo-.04,lo+.005,y)*(1-sm(hi-.018,hi+.035,y))
*(1-sm(edge,L-.13,Math.abs(z)))*sm(W-.24,W-.16,u)*(1-sm(.085,.13,delta))*sm(-.12,.08,nx);
if(weight<.003)continue;
const n=normal(y,z,sg),k=Math.min(1,weight*1.25),
v=[N.getX(i)+(n[0]-N.getX(i))*k,N.getY(i)+(n[1]-N.getY(i))*k,N.getZ(i)+(n[2]-N.getZ(i))*k],l=Math.hypot(...v)||1;
N.setXYZ(i,v[0]/l,v[1]/l,v[2]/l);painted++;
}
const swapped=new THREE.BufferGeometry(),Q=new Float32Array(P.count*3);
for(let i=0;i<P.count;i++){Q[3*i]=P.getZ(i);Q[3*i+1]=P.getY(i);Q[3*i+2]=P.getX(i);}
swapped.setAttribute('position',new THREE.BufferAttribute(Q,3));swapped.setAttribute('aExt',E);swapped.setIndex(I);
let fascia=0;const faceMoves=new Map(),faceKeys=new Array(P.count),seam=g.userData.bumper137;
for(const sign of [-1,1]){
const ray=sideSampler211(swapped,sign,1,.13,.98,-W,W,L-.43);
const target=(x,y)=>{const a=ray(y,x),b=ray(y,-x);if(a===null||b===null||Math.abs(a-b)>.105)return null;return (a+b)*.5;};
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),az=z*sign,u=Math.abs(x),nz=N.getZ(i)*sign;
if(az<L-.39||u>W-.02||y<.16||y>.98)continue;
const key=[x,y,z].map(v=>Math.round(v*1e5)).join('/');faceKeys[i]=key;
if(E.getX(i)<.55||nz<.26)continue;
let aperture=sign>0?(r34?sm(.48,.54,y):sm(.46,.51,y))*(1-sm(.64,.74,u)):(r34?sm(.63,.70,y):sm(.64,.675,y))*(1-sm(.74,.80,u));
const plate=sm(.16,.23,y)*(1-sm(.89,.98,y))*sm(.26,.65,nz)*sm(L-.39,L-.23,az)*(1-sm(W-.11,W-.03,u))*(1-aperture);
const v=target(x,y),own=ray(y,x);if(v===null||own===null||Math.abs(own-az)>.014||plate<.005)continue;
const seamD=seam?.[sign>0?0:1]?.[i],seamGate=seamD===undefined?1:sm(.002,.027,Math.abs(seamD));
const dz=sign*Math.max(-.035,Math.min(.035,v-az))*plate*seamGate;
const k=plate*seamGate,old=faceMoves.get(key);
if(!old||k>old.k)faceMoves.set(key,{dz,k});
}
}
for(let i=0;i<P.count;i++){const m=faceMoves.get(faceKeys[i]);if(!m)continue;P.setZ(i,P.getZ(i)+m.dz);fascia++;}
swapped.dispose();n214Sync(gm);g.userData.n214={adjusted,painted,fascia,maxMove};
}
function nissanArches214(c,gm){
if(!['r34','sx180'].includes(c.def.id)||!c.kit)return;
const {f,normal}=n214Model(gm,c.def),P=gm.geometry.attributes.position,N=gm.geometry.attributes.normal,E=gm.geometry.attributes.aExt,W=c.def.W*.5,L=c.def.L*.5,sm=n214s,r34=c.def.id==='r34';
let fit=0,recess=0;
for(const m of c.kit.children){
const u=m.userData.arch130;if(!u)continue;
const g=m.geometry,A=g.attributes.position,an=g.attributes.normal,{side,M,row}=u;
const rows=u.N+1;
for(let i=0;i<rows;i++){
for(let j=0;j<=M;j++){
const k=i*row+j,y=A.getY(k),z=A.getZ(k),x=side*A.getX(k),t=j/M,target=f(y,z)+.006+.002*(1-t)*(1-t),
w=sm(.18,.26,y)*(1-sm(r34?1.90:1.85,L-.10,Math.abs(z)))*(1-sm(.070,.12,Math.abs(x-target)));
A.setX(k,side*(x+(target-x)*w));const n=normal(y,z,side),v=[an.getX(k)+(n[0]-an.getX(k))*w,an.getY(k)+(n[1]-an.getY(k))*w,an.getZ(k)+(n[2]-an.getZ(k))*w],ll=Math.hypot(...v)||1;
an.setXYZ(k,v[0]/ll,v[1]/ll,v[2]/ll);fit++;
}
const k=i*row,lip=side*A.getX(k);
A.setX(k+M+1,side*(lip-.017));A.setX(k+M+2,side*Math.min(side*A.getX(k+M+2),lip-.035));
}
const clone=new THREE.BufferGeometry();clone.setAttribute('position',A);clone.setIndex(new THREE.BufferAttribute(g.index.array.slice(0,g.groups[0].count),1));
const box=new THREE.Box3().setFromBufferAttribute(A),ray=sideSampler211(clone,side,1,box.min.y-.015,box.max.y+.015,box.min.z-.015,box.max.z+.015,W-.28);
for(let i=0;i<P.count;i++){
const x=side*P.getX(i),y=P.getY(i),z=P.getZ(i);if(x<W-.28||y<box.min.y-.01||y>box.max.y+.01||z<box.min.z-.01||z>box.max.z+.01)continue;
if(E.getX(i)<.33)continue;
const t=ray(y,z);if(t===null||t<W-.25||x<t-.0045)continue;
P.setX(i,side*(t-.0045));recess++;
}
const bi=gm.geometry.index.array;
for(let pass=0;pass<2;pass++){
const offsets=new Float32Array(P.count);
for(let k=0;k<bi.length;k+=3){
const ids=[bi[k],bi[k+1],bi[k+2]],xx=ids.map(i=>side*P.getX(i)),yy=ids.map(i=>P.getY(i)),zz=ids.map(i=>P.getZ(i));
if(Math.min(...xx)<W-.28||Math.max(...yy)<box.min.y||Math.min(...yy)>box.max.y||Math.max(...zz)<box.min.z||Math.min(...zz)>box.max.z)continue;
const support=ids.map((i,j)=>{if(E.getX(i)<.3)return 0;const r=ray(yy[j],zz[j]);return r!==null&&xx[j]>r-.055?1:0;});if(!support.some(Boolean))continue;
for(const b of [[1/3,1/3,1/3],[.6,.2,.2],[.2,.6,.2],[.2,.2,.6],[.48,.48,.04],[.48,.04,.48],[.04,.48,.48]]){
const x=xx[0]*b[0]+xx[1]*b[1]+xx[2]*b[2],y=yy[0]*b[0]+yy[1]*b[1]+yy[2]*b[2],z=zz[0]*b[0]+zz[1]*b[1]+zz[2]*b[2],t=ray(y,z);
if(t===null||x<t-.0045)continue;
const w=b[0]*support[0]+b[1]*support[1]+b[2]*support[2];if(w<.25)continue;
const shift=Math.min(.025,(x-t+.005)/w);for(let q=0;q<3;q++)if(support[q])offsets[ids[q]]=Math.max(offsets[ids[q]],shift);
}
}
const offsetsByKey=new Map(),key=i=>[P.getX(i),P.getY(i),P.getZ(i)].map(v=>Math.round(v*1e5)).join('/');
for(let i=0;i<P.count;i++)if(offsets[i]>.0001){const k=key(i);offsetsByKey.set(k,Math.max(offsetsByKey.get(k)||0,offsets[i]));}
if(!offsetsByKey.size)break;
for(let i=0;i<P.count;i++){if(side*P.getX(i)<W-.28||P.getY(i)<box.min.y||P.getY(i)>box.max.y||P.getZ(i)<box.min.z||P.getZ(i)>box.max.z)continue;const a=offsetsByKey.get(key(i));if(a){P.setX(i,P.getX(i)-side*a);recess++;}}
}
clone.dispose();A.needsUpdate=an.needsUpdate=true;g.attributes.aRest72.array.set(A.array);g.attributes.aRestNormal186.array.set(an.array);g.attributes.aRest72.needsUpdate=g.attributes.aRestNormal186.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
}
n214Sync(gm);gm.geometry.userData.n214Arch={fit,recess};
}
const n214Fields=new Map();
function nissanFieldUniform214(sh,d,wheels){
if(!['r34','sx180'].includes(d.id))return;
const fake={userData:{wheels}},model=n214Model(fake,d),key=[d.id,model.F.toFixed(5),model.R.toFixed(5)].join(':');
let tex=n214Fields.get(key);if(!tex){
const W=256,H=128,L=d.L*.5,a=new Uint8Array(W*H*4);
for(let y=0;y<H;y++)for(let z=0;z<W;z++){
const Y=.10+(y+.5)/H,Z=-L+(z+.5)/W*d.L,n=model.normal(Y,Z,1),p=4*(y*W+z);
for(let j=0;j<3;j++)a[p+j]=Math.round(255*Math.max(0,Math.min(1,.5+.5*n[j])));
a[p+3]=Math.round(255*Math.max(0,Math.min(1,(model.f(Y,Z)-.48)/.54)));
}
tex=new THREE.DataTexture(a,W,H,THREE.RGBAFormat,THREE.UnsignedByteType);tex.minFilter=tex.magFilter=THREE.LinearFilter;
tex.wrapS=tex.wrapT=THREE.ClampToEdgeWrapping;tex.generateMipmaps=false;tex.flipY=false;tex.encoding=THREE.LinearEncoding;tex.needsUpdate=true;n214Fields.set(key,tex);
}
sh.uniforms.nissanField214Map={value:tex};
sh.fragmentShader='uniform sampler2D nissanField214Map;\n'+sh.fragmentShader;
}
function nissanField214(d){
const r=d.id==='r34',L=d.L*.5,edge=r?1.95:1.88,top=r?.958:.90,low=r?.18:.225;
return `
 vec4 stamp214=texture2D(nissanField214Map,clamp(vec2(vOP.z/${d.L.toFixed(5)}+.5,vOP.y-.10),0.,1.));
 vec3 local214=2.*stamp214.rgb-1.;local214.x*=sign(vOP.x);
 vec3 guide22=normalize(basis22*local214),bend25=vec3(0.);
 float gap214=abs(abs(vOP.x)-(.48+.54*stamp214.a));
 float flankWeight22=clamp(paintW*1.35,0.,1.)*(1.-smoothstep(.018,.28,dmgW))
   *(1.-smoothstep(.035,.12,gap214))*smoothstep(.33,.63,vExt)*smoothstep(${(low-.025).toFixed(4)},${(low+.025).toFixed(4)},vOP.y)
   *(1.-smoothstep(${(top-.045).toFixed(4)},${(top+.025).toFixed(4)},vOP.y))
   *(1.-smoothstep(${edge.toFixed(4)},${(L-.14).toFixed(4)},abs(vOP.z)))*(1.-max(trimM,max(lensM,carbM)))
   *(1.-.55*smoothstep(.04,.40,seamAO));
 // Real damage and panel joins retain native geometry and roughness. The
 // light band on intact steel follows the identical section as its arch.
 normal=normalize(mix(normal,guide22,flankWeight22));geometryNormal=normal;
 float quarter22=${r?`paintW*(1.-smoothstep(.05,.52,dmgW))*smoothstep(.23,.40,abs(vOP.x))*smoothstep(.31,.43,vOP.y)*(1.-smoothstep(.83,.946,vOP.y))*smoothstep(.49,.85,-vON.z)*smoothstep(${(L-.52).toFixed(4)},${(L-.24).toFixed(4)},-vOP.z)`:'0.'};
 float qx22=abs(vOP.x),qy22=vOP.y-.617;
 vec3 rearGuide22=normalize(basis22*vec3(vOP.x*(.52+6.6*pow(qx22,4.)),.82*qy22+.20*smoothstep(-.043,.075,qy22),-1.));
 normal=normalize(mix(normal,rearGuide22,.72*quarter22));geometryNormal=normal;
 `;
}
