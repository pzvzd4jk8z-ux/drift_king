
const AE86ARCH216=(()=>{
const sat=x=>Math.max(0,Math.min(1,x)),sm=(a,b,x)=>{const u=sat((x-a)/(b-a));return u*u*(3-2*u)},mix=(a,b,t)=>a+(b-a)*t,bell=x=>Math.exp(-x*x);
function context(gm,d){
const axes=AE86_BODY211.axes(gm.userData.wheels,d),old=AE86_BODY211.side;
function shape(y,z){
const f=z>(axes[0].z+axes[1].z)/2,a=axes[f?0:1],dz=z-a.z,r=Math.hypot(y-a.y,dz);
const v211=.021*bell((r-(a.r+.021))/.050)*(1-sm(.78,.93,y))+(f?.016:.024)*bell(dz/(f?.46:.49))*bell((y-.61)/.25);
const base=old(y,z,axes)-v211;
const breadth=Math.exp(-((dz/(f?.47:.50))**4)-(((y-.665)/.31)**4));
const crown=(f?.040:.048)*breadth;
const lip=.0045*bell((r-(a.r+.009))/.019)*(1-sm(.76,.87,y));
const width=f?.802:.8095;
return Math.min(width,base+crown+lip);
}
function normal(side,y,z){const h=.0025,dy=(shape(y-h,z)-shape(y+h,z))/(2*h),dz=(shape(y,z-h)-shape(y,z+h))/(2*h),l=Math.hypot(1,dy,dz)||1;return[side/l,dy/l,dz/l]}
const gate=(y,z)=>{let a=z>(axes[0].z+axes[1].z)/2?axes[0]:axes[1],r=Math.hypot(y-a.y,z-a.z);return sm(.17,.28,y)*(1-sm(.83,.94,y))*(1-sm(.46,.69,Math.abs(z-a.z)))*sm(a.r-.03,a.r+.025,r)*(1-sm(1.86,2.06,Math.abs(z)))};
return {axes,shape,normal,gate};
}
function sync(gm){
const g=gm.geometry,a=g.attributes,p=a.position,n=a.normal;
gm.userData.orig.set(p.array);gm.userData.origNor.set(n.array);
if(a.aRest72){a.aRest72.array.set(p.array);a.aRest72.needsUpdate=true}
if(a.aRestNormal186){a.aRestNormal186.array.set(n.array);a.aRestNormal186.needsUpdate=true}
p.needsUpdate=n.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
}
function wing(gm,d,cust){
if(d?.id!=='ae86'||!gm?.userData.wheels?.every(Boolean))return;
gm.userData.wheels=gm.userData.wheels.map((w,q)=>({...w,xc:q<2?.6775:.6725}));
if(cust?.wide)return;
const g=gm.geometry,P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt,{shape,normal,gate}=context(gm,d),keys=new Array(P.count),moves=new Map();
for(let i=0;i<P.count;i++){
const x=P.getX(i),X=Math.abs(x),y=P.getY(i),z=P.getZ(i),sg=Math.sign(x),nx=N.getX(i)*sg;
if(X<.57||Math.abs(z)>2.10||y<.15||y>.95)continue;
const key=[x,y,z].map(v=>Math.round(v*1e5)).join('/');keys[i]=key;
if(E&&E.getX(i)<.37||nx<.15)continue;
const target=shape(y,z),delta=target-X,w=gate(y,z)*sm(.57,.665,X)*sm(.15,.55,nx)*(1-sm(.077,.125,Math.abs(delta)));
if(w<.006)continue;
const dx=sg*Math.max(-.063,Math.min(.063,delta))*w*.97,nn=normal(sg,y,z);
const prev=moves.get(key);if(!prev||prev.w<w)moves.set(key,{dx,nn,w});
}
let changed=0,maxMove=0;
for(let i=0;i<P.count;i++){
const m=moves.get(keys[i]);if(!m)continue;
P.setX(i,P.getX(i)+m.dx);const n=m.nn,u=N.getX(i),v=N.getY(i),q=N.getZ(i),dot=n[0]*u+n[1]*v+n[2]*q;
if(dot>.12){const f=m.w*.92*sm(.12,.42,dot),x=mix(u,n[0],f),y=mix(v,n[1],f),z=mix(q,n[2],f),l=Math.hypot(x,y,z)||1;N.setXYZ(i,x/l,y/l,z/l)}
if(Math.abs(m.dx)>.0005){changed++;maxMove=Math.max(maxMove,Math.abs(m.dx))}
}sync(gm);g.userData.ae86Wing216={changed,maxMove};return g.userData.ae86Wing216;
}
function arches(c,gm,cust){
if(c?.def.id!=='ae86'||cust?.wide||!c.kit||!gm?.userData.wheels)return;
const d=c.def,{shape,normal,gate}=context(gm,d),G=gm.geometry,P=G.attributes.position,E=G.attributes.aExt;
let changed=0,recess=0,maxMove=0;
c.kit.traverse(m=>{
const u=m.userData.arch130;if(!u||!m.geometry?.index)return;
const g=m.geometry,A=g.attributes.position,N=g.attributes.normal,{side,M,row}=u;
for(let i=0;i<=u.N;i++){
const k=i*row;
for(let j=0;j<=M;j++){
const v=k+j,y=A.getY(v),z=A.getZ(v),x=side*A.getX(v),t=j/M,target=shape(y,z)+.0018+.0012*(1-t)*(1-t);
const fit=sm(.18,.26,y)*(1-sm(1.96,2.075,Math.abs(z)))*(1-sm(.09,.15,Math.abs(x-target)));
const dx=(target-x)*fit;A.setX(v,side*(x+dx));maxMove=Math.max(maxMove,Math.abs(dx));changed++;
const n=normal(side,y,z),f=fit*.97,xx=mix(N.getX(v),n[0],f),yy=mix(N.getY(v),n[1],f),zz=mix(N.getZ(v),n[2],f),l=Math.hypot(xx,yy,zz)||1;N.setXYZ(v,xx/l,yy/l,zz/l);
}
const lip=side*A.getX(k);A.setX(k+M+1,side*(lip-.017));A.setX(k+M+2,side*Math.min(side*A.getX(k+M+2),lip-.035));
}
const clone=new THREE.BufferGeometry();clone.setAttribute('position',A);clone.setIndex(new THREE.BufferAttribute(g.index.array.slice(0,g.groups[0].count),1));
const box=new THREE.Box3().setFromBufferAttribute(A),ray=sideSampler211(clone,side,1,box.min.y-.015,box.max.y+.015,box.min.z-.015,box.max.z+.015,.535);
const inBox=(y,z)=>y>=box.min.y-.001&&y<=box.max.y+.001&&z>=box.min.z-.001&&z<=box.max.z+.001;
for(let i=0;i<P.count;i++){const x=P.getX(i)*side,y=P.getY(i),z=P.getZ(i);if(x<.535||!inBox(y,z)||(E&&E.getX(i)<.3))continue;const t=ray(y,z);if(t===null||x<t-.004||t<.59)continue;P.setX(i,side*(t-.004));recess++}
const bi=G.index.array;
for(let pass=0;pass<2;pass++){
const offsets=new Float32Array(P.count);
for(let k=0;k<bi.length;k+=3){
const ids=[bi[k],bi[k+1],bi[k+2]],xx=ids.map(i=>side*P.getX(i)),yy=ids.map(i=>P.getY(i)),zz=ids.map(i=>P.getZ(i));
if(Math.min(...xx)<.535||Math.max(...yy)<box.min.y||Math.min(...yy)>box.max.y||Math.max(...zz)<box.min.z||Math.min(...zz)>box.max.z)continue;
const sup=ids.map((i,j)=>{if(E&&E.getX(i)<.3)return 0;const r=ray(yy[j],zz[j]);return r!==null&&xx[j]>r-.055?1:0;});if(!sup.some(Boolean))continue;
for(const b of [[1/3,1/3,1/3],[.6,.2,.2],[.2,.6,.2],[.2,.2,.6],[.48,.48,.04],[.48,.04,.48],[.04,.48,.48]]){
const x=xx[0]*b[0]+xx[1]*b[1]+xx[2]*b[2],y=yy[0]*b[0]+yy[1]*b[1]+yy[2]*b[2],z=zz[0]*b[0]+zz[1]*b[1]+zz[2]*b[2],r=ray(y,z);
if(r===null||x<r-.004)continue;const w=b[0]*sup[0]+b[1]*sup[1]+b[2]*sup[2];if(w<.25)continue;
const shift=Math.min(.025,(x-r+.0045)/w);for(let q=0;q<3;q++)if(sup[q])offsets[ids[q]]=Math.max(offsets[ids[q]],shift);
}
}
const map=new Map(),key=i=>[P.getX(i),P.getY(i),P.getZ(i)].map(v=>Math.round(v*1e5)).join('/');
for(let i=0;i<P.count;i++)if(offsets[i]>.0001){const k=key(i);map.set(k,Math.max(map.get(k)||0,offsets[i]));}if(!map.size)break;
for(let i=0;i<P.count;i++){if(side*P.getX(i)<.535||!inBox(P.getY(i),P.getZ(i)))continue;const a=map.get(key(i));if(a){P.setX(i,P.getX(i)-side*a);recess++;}}
}
clone.dispose();A.needsUpdate=N.needsUpdate=true;
const rest=g.attributes.aRest72,nrest=g.attributes.aRestNormal186;
if(rest){rest.array.set(A.array);rest.needsUpdate=true}if(nrest){nrest.array.set(N.array);nrest.needsUpdate=true}
g.computeBoundingSphere();g.computeBoundingBox();
});
sync(gm);G.userData.ae86Arch216={changed,recess,maxMove};return G.userData.ae86Arch216;
}
return {context,wing,arches}
})();
function ae86Wing216(gm,d,cust){return AE86ARCH216.wing(gm,d,cust)}
function ae86Arches216(c,gm,cust){return AE86ARCH216.arches(c,gm,cust)}
