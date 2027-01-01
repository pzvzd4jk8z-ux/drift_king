
const WINDOW_EDGE217={
ae86:[.013,.011,.014,.013],r34:[.009,.008,.011,.008],
s15:[.009,.008,.011,.008],sx180:[.009,.009,.012,.008],
supra:[.009,.009,.012,.008],rx7:[.008,.009,.010,.009],
chaser:[.009,.009,.009,.009],s2000:[.011,0,0,0]
};
const winEdgeClamp217=(a,b,x)=>Math.min(b,Math.max(a,x));
function winEdgeSmooth217(a,b,x){const t=winEdgeClamp217(0,1,(x-a)/(b-a));return t*t*(3-2*t)}
function winEdgeDirs217(poly,centerFn=paneCenter93){
const N=poly.length,ctr=centerFn(poly);
return poly.map(([a,b],i)=>{
const p=poly[(i+N-1)%N],q=poly[(i+1)%N],u=q[0]-p[0],v=q[1]-p[1],l=Math.hypot(u,v)||1;
let x=-v/l,y=u/l;if(x*(a-ctr[0])+y*(b-ctr[1])<0){x=-x;y=-y;}return[x,y];
});
}
function winEdgeField217(raw,base){
const N=raw.length,med=[];
for(let i=0;i<N;i++){const a=[];for(let j=-2;j<=2;j++){const v=raw[(i+N+j)%N];if(Number.isFinite(v))a.push(v)}a.sort((x,y)=>x-y);med.push(a.length>=2?a[a.length>>1]:base[i]);}
let v=med;
for(let pass=0;pass<3;pass++)v=v.map((x,i)=>(v[(i+N-2)%N]+2*v[(i+N-1)%N]+3*x+2*v[(i+1)%N]+v[(i+2)%N])/9);
return v.map((x,i)=>winEdgeClamp217(base[i]-.045,base[i]+.035,x));
}
function winEdgeIndex217(poly,dirs){
const N=poly.length,step=5,grid=new Map();
for(let i=0;i<N;i++){
const a=poly[i],b=poly[(i+1)%N],dx=b[0]-a[0],dy=b[1]-a[1],den=dx*dx+dy*dy;if(den<1e-8)continue;
const f={i,a,dx,dy,den};
for(let x=Math.floor((Math.min(a[0],b[0])-5)/step);x<=Math.floor((Math.max(a[0],b[0])+5)/step);x++)for(let y=Math.floor((Math.min(a[1],b[1])-5)/step);y<=Math.floor((Math.max(a[1],b[1])+5)/step);y++){
const k=x+':'+y,L=grid.get(k);if(L)L.push(f);else grid.set(k,[f]);
}
}
return(a,b)=>{
const L=grid.get(Math.floor(a/step)+':'+Math.floor(b/step));if(!L)return null;
let best=null,dd=25;
for(const f of L){const x=a-f.a[0],y=b-f.a[1],t=winEdgeClamp217(0,1,(x*f.dx+y*f.dy)/f.den),u=x-t*f.dx,v=y-t*f.dy,q=u*u+v*v;if(q>=dd)continue;const dir=dirs[f.i],next=dirs[(f.i+1)%N],ox=dir[0]*(1-t)+next[0]*t,oy=dir[1]*(1-t)+next[1]*t;dd=q;best={i:f.i,t,dist:Math.sqrt(q)*(u*ox+v*oy<0?-1:1)}}
return best;
};
}
function winEdgeNormal217(point,a,b,side){
const p=point(a,b),u=point(a+.12,b).sub(p.clone()),v=point(a,b+.12).sub(p.clone()),n=u.cross(v).normalize();
if(side?n.x*side<0:n.y<0)n.negate();return n;
}
function winEdgeCommit217(gm){
const g=gm.geometry,p=g.attributes.position,n=g.attributes.normal;
if(gm.userData.orig?.length===p.array.length)gm.userData.orig.set(p.array);
if(gm.userData.origNor?.length===n.array.length)gm.userData.origNor.set(n.array);
if(g.attributes.aRest72){g.attributes.aRest72.array.set(p.array);g.attributes.aRest72.needsUpdate=true}
if(g.attributes.aRestNormal186){g.attributes.aRestNormal186.array.set(n.array);g.attributes.aRestNormal186.needsUpdate=true}
p.needsUpdate=n.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
}
function winEdgeMetal217(gm,loop,poly,dirs,point,offset,normalOnly=false){
const {k,s}=loop,g=gm.geometry,P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt,side=k>=2,hit=winEdgeIndex217(poly,dirs),n=poly.length;
let changed=0,maxMove=0;
const a0=Math.min(...poly.map(q=>q[0]))-5,a1=Math.max(...poly.map(q=>q[0]))+5,b0=Math.min(...poly.map(q=>q[1]))-5,b1=Math.max(...poly.map(q=>q[1]))+5;
const moves=new Map(),keys=new Array(P.count);
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=100*(side?z:x),b=100*(side?y:z);
if(a<a0||a>a1||b<b0||b>b1||side&&x*s<.43||!side&&y<.78)continue;
const q=hit(a,b);if(!q||q.dist<-.8||q.dist>4.2)continue;
const key=Math.round(x*1e5)+':'+Math.round(y*1e5)+':'+Math.round(z*1e5);keys[i]=key;
const orient=side?s*N.getX(i):N.getY(i);
if((E&&E.getX(i)<.44)||orient<.30)continue;
const p=point(a,b),here=side?x*s:y,base=side?p.x*s:p.y,j=(q.i+1)%n,off=offset[q.i]*(1-q.t)+offset[j]*q.t;
const err=base+off-here,abs=Math.abs(err);
const w=(1-winEdgeSmooth217(1.7,4.2,q.dist))*winEdgeSmooth217(-.8,.15,q.dist)*(1-winEdgeSmooth217(.019,.046,abs))*winEdgeSmooth217(.30,.72,orient);
if(w<.012)continue;
const delta=normalOnly?0:winEdgeClamp217(-.012,.012,err)*w*.85;
const normal=winEdgeNormal217(point,a,b,side?s:0),dot=normal.x*N.getX(i)+normal.y*N.getY(i)+normal.z*N.getZ(i);
const old=moves.get(key);if(!old||w>old.w)moves.set(key,{delta,w,normal,dot});
}
for(let i=0;i<P.count;i++){
const m=moves.get(keys[i]);if(!m)continue;
if(side)P.setX(i,P.getX(i)+s*m.delta);else P.setY(i,P.getY(i)+m.delta);
if(Math.abs(m.delta)>.00008){changed++;maxMove=Math.max(maxMove,Math.abs(m.delta));}
const n=m.normal,dot=n.x*N.getX(i)+n.y*N.getY(i)+n.z*N.getZ(i);
if(dot>.48&&(!E||E.getX(i)>.44)){
const f=m.w*.72*winEdgeSmooth217(.48,.86,dot),x=N.getX(i)*(1-f)+n.x*f,y=N.getY(i)*(1-f)+n.y*f,z=N.getZ(i)*(1-f)+n.z*f,l=Math.hypot(x,y,z)||1;N.setXYZ(i,x/l,y/l,z/l);
}
}
return {changed,maxMove};
}
function windowEndRail220(gm,loop,poly,dirs,point){
const g=gm.geometry,P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt,k=loop.k,hit=winEdgeIndex217(poly,dirs),n=poly.length;
const minX=Math.min(...poly.map(q=>q[0]))-4,maxX=Math.max(...poly.map(q=>q[0]))+4,minZ=Math.min(...poly.map(q=>q[1]))-4,maxZ=Math.max(...poly.map(q=>q[1]))+4;
const moves=new Map(),keys=new Map();let changed=0,maxMove=0;
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=x*100,b=z*100;
if(a<minX||a>maxX||b<minZ||b>maxZ||y<.82)continue;
const q=hit(a,b);if(!q||q.dist<.03||q.dist>3.7)continue;
const j=(q.i+1)%n,u=q.t,dirZ=dirs[q.i][1]*(1-u)+dirs[j][1]*u;
if((k===0?dirZ:-dirZ)>.47&&Math.abs(x)<.57)continue;
const key=Math.round(x*1e5)+':'+Math.round(y*1e5)+':'+Math.round(z*1e5);keys.set(i,key);
const v=point(a,b),normal=winEdgeNormal217(point,a,b,0),dot=normal.x*N.getX(i)+normal.y*N.getY(i)+normal.z*N.getZ(i),err=v.y-y;
if(dot<.43||Math.abs(err)>.033||E&&E.getX(i)<.37||N.getY(i)<.28)continue;
const w=(1-winEdgeSmooth217(1.05,3.7,q.dist))*winEdgeSmooth217(.03,.25,q.dist)*winEdgeSmooth217(.43,.78,dot)*(1-winEdgeSmooth217(.018,.033,Math.abs(err)));
if(w<.012)continue;const delta=winEdgeClamp217(-.009,.009,err)*w;
if(!moves.has(key)||moves.get(key).w<w)moves.set(key,{normal,w,delta});
}
for(const [i,key] of keys){const m=moves.get(key);if(!m)continue;P.setY(i,P.getY(i)+m.delta);if(Math.abs(m.delta)>.00008){changed++;maxMove=Math.max(maxMove,Math.abs(m.delta))}
if(E&&E.getX(i)<.37)continue;const old=new THREE.Vector3(N.getX(i),N.getY(i),N.getZ(i)),dot=old.dot(m.normal);if(dot>.43){old.lerp(m.normal,m.w*.85).normalize();N.setXYZ(i,old.x,old.y,old.z)}}
return {changed,maxMove,nativeRail220:true};
}
function finishInset217(id,gm,group,sideOnly,skin,cfg=glazing[id],loopsFn=windowLoops,centerFn=paneCenter93,slotFn=paneSlot93,surfaceFn=surface){
if(!gm||!WINDOW_EDGE217[id])return;
const stats=[];
for(const loop of loopsFn(cfg)){
const {k,s}=loop;if(sideOnly&&k<2)continue;
const name=id+'-'+['front','back','quarter','door'][k]+(s?'_'+s:''),pane=group.getObjectByName(name),seal=group.getObjectByName(name+'-seal');
if(!pane||!seal)continue;
const core=loop.poly,ctr=centerFn(core),side=k>=2,poly=side?core.map(([x,y])=>{const l=Math.hypot(x-ctr[0],y-ctr[1])||1;return[x+(x-ctr[0])*.65/l,y+(y-ctr[1])*.65/l]}):core,dirs=winEdgeDirs217(poly,centerFn),N=poly.length;
const point=sideOnly&&gm.userData.glassFit186?.get(slotFn(k,s))||((a,b)=>surfaceFn(id,k,s,a,b));
const P=pane.geometry.attributes.position,S=seal.geometry.attributes.position;
if(S.count!==N*5||P.count<2*N+1)continue;
const width=WINDOW_EDGE217[id][k],edge=P.count-N,base=poly.map(q=>{const p=point(...q);return side?s*p.x:p.y;});
let outer=base.slice();
if(side&&skin){
const raw=poly.map(([a,b],i)=>{
const [u,v]=dirs[i],values=[];
for(const delta of [width*100+.30,width*100+.85,width*100+1.4]){
const hit=skin(s,(b+v*delta)*.01,(a+u*delta)*.01);
if(hit&&hit.x>.42&&hit.x<.80&&Math.abs(hit.x-base[i])<.082)values.push(hit.x);
}
values.sort((a,b)=>a-b);return values.length?values[values.length>>1]:NaN;
});
outer=winEdgeField217(raw,base);
}
if(id==='ae86'&&side){
seal.geometry.setAttribute('aRest93',new THREE.BufferAttribute(S.array.slice(),3));
const metal=winEdgeMetal217(gm,loop,poly,dirs,point,outer.map((v,i)=>v-base[i]),true);
stats.push({k,s,width,edgeMove:0,preserved214:true,...metal});continue;
}
let edgeMove=0;
for(let i=0;i<N;i++){
const [a,b]=poly[i],[u,v]=dirs[i],old=side?s*P.getX(edge+i):P.getY(edge+i);
const inner=side?old+winEdgeClamp217(-.012,.012,outer[i]-.005-old):old;
if(side){const d=inner-old;P.setX(edge+i,s*inner);P.setX(edge-N+i,P.getX(edge-N+i)+s*d*.33);edgeMove=Math.max(edgeMove,Math.abs(d))}
const offset=outer[i]-base[i],normal=winEdgeNormal217(point,a,b,side?s:0);
const rows=[[0,-.0005],[.22,.0024],[.63,.0021],[1,.0005],[1.14,-.003]];
for(let j=0;j<5;j++){
const [f,h]=rows[j],x=a+u*width*100*f,y=b+v*width*100*f,q=point(x,y),blend=winEdgeSmooth217(0,.70,f),d0=inner-base[i];
if(side)q.x=s*(Math.abs(q.x)+d0*(1-blend)+offset*blend+h);
else q.addScaledVector(normal,h);
S.setXYZ(i*5+j,q.x,q.y,q.z);
}
}
P.needsUpdate=S.needsUpdate=true;
const g=pane.geometry,r=g.attributes.aRest93;if(r){r.array.set(P.array);r.needsUpdate=true;}g.computeBoundingBox();g.computeBoundingSphere();
seal.geometry.computeVertexNormals();seal.geometry.setAttribute('aRest93',new THREE.BufferAttribute(S.array.slice(),3));seal.geometry.computeBoundingSphere();seal.geometry.computeBoundingBox();
const metal=side?winEdgeMetal217(gm,loop,poly,dirs,point,outer.map((v,i)=>v-base[i])):windowEndRail220(gm,loop,poly,dirs,point);
stats.push({k,s,width,edgeMove,...metal});
}
winEdgeCommit217(gm);gm.userData.windowEdges217=stats;
}
function finishNativeEnd217(id,gm,group,cfg=glazing[id],loopsFn=windowLoops,centerFn=paneCenter93,surfaceFn=surface){
if(!gm||!WINDOW_EDGE217[id])return;
const stats=gm.userData.windowEdges217||[];
for(const loop of loopsFn(cfg)){
if(loop.k>=2)continue;
const k=loop.k,poly=loop.poly,dirs=winEdgeDirs217(poly,centerFn),width=WINDOW_EDGE217[id][k],point=(a,b)=>surfaceFn(id,k,0,a,b);
stats.push({k,s:0,width,...windowEndRail220(gm,loop,poly,dirs,point)});
}
winEdgeCommit217(gm);
group.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position===gm.geometry.attributes.position){const r=o.geometry.attributes.aRest93;if(r){r.array.set(gm.geometry.attributes.position.array);r.needsUpdate=true;}}});
gm.userData.windowEdges217=stats;
}
