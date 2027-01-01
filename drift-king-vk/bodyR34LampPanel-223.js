
const R34_PANEL223_OUTLINE=[[.267,.786],[.291,.760],[.47,.758],[.64,.759],[.702,.762],[.733,.783],[.752,.824],[.751,.878],[.738,.925],[.705,.963],[.664,.986],[.605,.998],[.513,1.003],[.398,.990],[.326,.969],[.283,.941],[.263,.897],[.258,.827]];
const R34_PANEL223_SPLIT=.4645;
const R34_PANEL223_RINGS=[[.383,.872,.075,false],[.570,.872,.099,true]];
const r34p223S=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const r34p223Cross=(a,b,x,y)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);
function r34RearPlane223(outer,rad,a){
return (outer?2176:2186)+rad*((outer?-7.5:-2.8)*Math.cos(a)+(outer?-1.5:-1.2)*Math.sin(a));
}
const R34_PANEL223_Y=[[.735,2.240],[.752,2.218],[.773,2.197],[.795,2.192],[.835,2.193],[.865,2.190],[.915,2.187],[.945,2.184],[.970,2.181],[.990,2.152],[1.015,2.075],[1.035,2.032]];
const R34_PANEL223_X=[[0,0],[.25,.003],[.38,.006],[.47,.010],[.57,.013],[.63,.022],[.67,.029],[.70,.049],[.73,.085],[.75,.130],[.78,.210],[.82,.33]];
function r34p223Curve(p,x){let k=0;while(k<p.length-2&&x>p[k+1][0])k++;const [a,A]=p[k],[b,B]=p[k+1],t=Math.max(0,Math.min(1,(x-a)/(b-a)));
const m=i=>{const [a,A]=p[Math.max(0,i-1)],[b,B]=p[i],[c,C]=p[Math.min(p.length-1,i+1)];if(i===0)return (C-B)/(c-b);if(i===p.length-1)return (B-A)/(b-a);const l=(B-A)/(b-a),r=(C-B)/(c-b);return l*r>0?2*l*r/(l+r):0;};
return (2*t*t*t-3*t*t+1)*A+(t*t*t-2*t*t+t)*(b-a)*m(k)+(-2*t*t*t+3*t*t)*B+(t*t*t-t*t)*(b-a)*m(k+1);
}
function r34PanelCore223(x,y){
x=Math.abs(x);const sm=r34p223S;
let base=r34p223Curve(R34_PANEL223_Y,y)-r34p223Curve(R34_PANEL223_X,x)
-.030*sm(.50,.73,x)*(1-sm(.750,.820,y))
-.070*sm(.982,1.005,y)*sm(.57,.74,x)-.068*sm(.98,1.015,y)*sm(.46,.69,x);
let weights=0,sum=0;
for(const [cx,cy,R,outer] of R34_PANEL223_RINGS){
const u=(x-cx)/R,v=(y-cy)/R,rad=Math.hypot(u,v),a=Math.atan2(v,u),w=1-sm(1.075,1.55,rad);
if(w>0){
const seat=r34RearPlane223(outer,rad,a)*.001-.0048;
weights+=w;sum+=w*seat;
}
}
if(weights>0)base+=(sum/weights-base)*Math.min(1,weights)*.40;
return base;
}
function r34RearSeat223(outer,side,rad,a){
const plane=r34RearPlane223(outer,rad,a);if(rad<.925)return plane;
const [cx,cy,R]=R34_PANEL223_RINGS[outer?1:0],x=cx+R*rad*Math.cos(a),y=cy+R*rad*Math.sin(a);
const depth=r34PanelCore223(x,y)*1000-.8,w=r34p223S(.925,1.032,rad);
return plane+(depth-plane)*w;
}
function r34PanelNearest223(x,y){
const p=R34_PANEL223_OUTLINE,N=p.length;let best=null;
for(let i=0;i<N;i++){
const a=p[i],b=p[(i+1)%N],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));
const qx=a[0]+t*dx,qy=a[1]+t*dy,dist=Math.hypot(x-qx,y-qy);
if(!best||dist<best.dist)best={edge:i,t,x:qx,y:qy,dist};
}return best;
}
function r34PanelInside223(x,y,eps=1e-8){
const p=R34_PANEL223_OUTLINE;return p.every((a,i)=>r34p223Cross(a,p[(i+1)%p.length],x,y)>=-eps);
}
function r34LampPanel223(gm,d){
if(d.id!=='r34'||gm.geometry.userData.r34LampPanel223)return;
const g=gm.geometry,P=g.attributes.position,A=g.attributes,E=A.aExt,I=g.index.array,N=P.count,outline=R34_PANEL223_OUTLINE,sides=[-1,1];
if(!A.normal||!E||!g.index)return;
const sw=new THREE.BufferGeometry(),Q=new Float32Array(N*3);
for(let i=0;i<N;i++){Q[3*i]=P.getZ(i);Q[3*i+1]=P.getY(i);Q[3*i+2]=P.getX(i);}
sw.setAttribute('position',new THREE.BufferAttribute(Q,3));sw.setAttribute('aExt',E);sw.setIndex(g.index);
const ray=sideSampler211(sw,-1,1,.72,1.04,-.82,.82,1.76);
const names=Object.keys(A),extra=Object.fromEntries(names.map(k=>[k,[]])),distNames=['bumper137','trunk139'],dist=[g.userData.bumper137?.[0],g.userData.bumper137?.[1],g.userData.trunk139],distExtra=[[],[],[]];
let count=N,clipped=0,removed=0,generated=0,rawSeam=0;const faces=[],cutBoundary=[[],[]],cache=new Map();
const data=(name,i,k)=>i<N?A[name].array[i*A[name].itemSize+k]:extra[name][(i-N)*A[name].itemSize+k];
const D=(k,i)=>i<N?(dist[k]?.[i]??-.05):distExtra[k][i-N];
const point=i=>[data('position',i,0),data('position',i,1),data('position',i,2)];
function add(values,masks){const i=count++;for(const k of names)extra[k].push(...values[k]);for(let k=0;k<3;k++)distExtra[k].push(masks[k]);return i}
function cut(a,b,t,edge,slot){
if(t<1e-7)return a;if(t>1-1e-7)return b;
const key=(a<b?a+':'+b:b+':'+a)+':'+edge+':'+slot;if(cache.has(key))return cache.get(key);
const values={};
for(const k of names){const len=A[k].itemSize;values[k]=Array.from({length:len},(_,j)=>data(k,a,j)+(data(k,b,j)-data(k,a,j))*t);}
const id=add(values,[0,1,2].map(k=>D(k,a)+(D(k,b)-D(k,a))*t));cache.set(key,id);
cutBoundary[slot].push(id);return id;
}
function emit(poly,src){
if(poly.length<3)return;
for(let i=1;i<poly.length-1;i++)if(poly[0]!==poly[i]&&poly[i]!==poly[i+1]&&poly[i+1]!==poly[0])faces.push(poly[0],poly[i],poly[i+1]);
}
for(let k=0;k<I.length;k+=3){
const ids=[I[k],I[k+1],I[k+2]],q=ids.map(point),x=q.map(v=>v[0]),y=q.map(v=>v[1]),z=q.map(v=>-v[2]);
const slot=x[0]<0?0:1,side=sides[slot],u=x.map(v=>side*v),minX=Math.min(...u),maxX=Math.max(...u);
if(minX<.16||maxX<.255||minX>.755||Math.max(...y)<.748||Math.min(...y)>1.005||Math.min(...z)<1.76||Math.max(...z)<1.96||(E.getX(ids[0])+E.getX(ids[1])+E.getX(ids[2]))/3<.45){faces.push(...ids);continue;}
if(outline.some((a,i)=>q.every(v=>r34p223Cross(a,outline[(i+1)%outline.length],side*v[0],v[1])<-1e-9))){faces.push(...ids);continue;}
let rem=ids,changed=false;
for(let edge=0;edge<outline.length&&rem.length>=3;edge++){
const a=outline[edge],b=outline[(edge+1)%outline.length],dx=i=>r34p223Cross(a,b,side*data('position',i,0),data('position',i,1));
const inside=[],outside=[];
for(let j=0;j<rem.length;j++){
const v=rem[j],w=rem[(j+1)%rem.length],dv=dx(v),dw=dx(w);
if(dv>=-1e-9)inside.push(v);if(dv<=1e-9)outside.push(v);
if((dv>1e-9&&dw<-1e-9)||(dv<-1e-9&&dw>1e-9)){const id=cut(v,w,dv/(dv-dw),edge,slot);inside.push(id);outside.push(id);}
}
if(outside.length>=3){emit(outside,ids);changed=true;}
rem=inside;
}
if(rem.length>=3){removed++;clipped+=changed?1:0;}
}
const edgeParams=outline.map((a,i)=>{
const b=outline[(i+1)%outline.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(len/.014));return Array.from({length:n},(_,j)=>j/n);
});
for(let slot=0;slot<2;slot++)for(const id of cutBoundary[slot]){
const p=point(id),b=r34PanelNearest223(Math.abs(p[0]),p[1]);if(b.dist<.00003&&b.t<1-1e-7)edgeParams[b.edge].push(b.t);
}
for(let i=0;i<outline.length;i++){const a=outline[i],b=outline[(i+1)%outline.length];if((a[0]-R34_PANEL223_SPLIT)*(b[0]-R34_PANEL223_SPLIT)<0)edgeParams[i].push((R34_PANEL223_SPLIT-a[0])/(b[0]-a[0]));}
const boundary=[],edgeLists=[];let perim=0,miss=0;
for(let i=0;i<outline.length;i++){
const a=outline[i],b=outline[(i+1)%outline.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]),p=edgeParams[i].sort((a,b)=>a-b).filter((t,j,arr)=>j===0||t-arr[j-1]>1e-6);
edgeLists[i]=[];
for(const t of p){const x=a[0]+t*(b[0]-a[0]),y=a[1]+t*(b[1]-a[1]),raw=sides.map(s=>ray(y,s*x)),guess=r34PanelCore223(x,y);
if(raw.some(a=>a===null))miss++;
const r={x,y,t,edge:i,s:perim+t*len,raw:raw.map(a=>a===null?guess:a),depth:[]};boundary.push(r);edgeLists[i].push(r);
}perim+=len;
}
for(const b of boundary)for(let slot=0;slot<2;slot++){
let sum=0,w=0;
for(const a of boundary){const ds=Math.min(Math.abs(a.s-b.s),perim-Math.abs(a.s-b.s));if(ds>.038)continue;
const k=Math.exp(-((ds/.016)**2)),common=(a.raw[0]+a.raw[1])*.5;sum+=k*(.72*a.raw[slot]+.28*common);w+=k;
}
const v=w?sum/w:b.raw[slot];b.depth[slot]=b.raw[slot]+Math.max(-.022,Math.min(.022,v-b.raw[slot]));
}
function boundAt(edge,t,slot,raw=false){
const list=edgeLists[edge],next=edgeLists[(edge+1)%edgeLists.length][0];
let i=0;while(i+1<list.length&&list[i+1].t<t)i++;
const a=list[i],b=i+1<list.length?list[i+1]:next,end=i+1<list.length?b.t:1,alpha=(t-a.t)/(end-a.t||1),k=raw?'raw':'depth';
return a[k][slot]+(b[k][slot]-a[k][slot])*Math.max(0,Math.min(1,alpha));
}
function field(x,y,slot){
const b=r34PanelNearest223(x,y),rr=Math.min(...R34_PANEL223_RINGS.map(([cx,cy,R])=>Math.hypot(x-cx,y-cy)/R));
const seam=.0007*Math.exp(-(((b.dist-.0045)/.0021)**2))*r34p223S(1.07,1.30,rr);
return r34PanelCore223(x,y)-seam;
}
const key=i=>point(i).map(v=>Math.round(v*1e5)).join('/'),moves=new Map();
for(let i=0;i<count;i++){
const [x,y,z]=point(i),u=Math.abs(x),slot=x<0?0:1,D0=-z;
if(u<.16||u>.85||y<.744||y>1.075||D0<1.78||data('aExt',i,0)<.42)continue;
const b=r34PanelNearest223(u,y);
if(b.dist>.104||r34PanelInside223(u,y)&&b.dist>.00003)continue;
const r=ray(y,x);if(r===null||r-D0>.025||D0-r>.008)continue;
if(D(1,i)>1e-5&&b.dist>.00004)continue;
const w=1-r34p223S(.014,.104,b.dist),target=field(u,y,slot);
const dz=-(target-D0)*w;if(Math.abs(dz)<1e-7)continue;const k=key(i);
const e=.0012,ddx=(field(u+e,y,slot)-field(u-e,y,slot))/(2*e),ddy=(field(u,y+e,slot)-field(u,y-e,slot))/(2*e),l=Math.hypot(ddx,ddy,1);
moves.set(k,{dz,w,n:[-ddx*sides[slot]/l,-ddy/l,-1/l]});
}
for(let i=0;i<count;i++){
const m=moves.get(key(i));if(!m)continue;
if(i<N)P.setZ(i,P.getZ(i)+m.dz);else extra.position[(i-N)*3+2]+=m.dz;
const old=[data('normal',i,0),data('normal',i,1),data('normal',i,2)];
if(old[2]<.16){const q=old.map((v,k)=>v+(m.n[k]-v)*m.w),L=Math.hypot(...q)||1;
if(i<N)A.normal.setXYZ(i,q[0]/L,q[1]/L,q[2]/L);else for(let k=0;k<3;k++)extra.normal[(i-N)*3+k]=q[k]/L;
}rawSeam++;
}
const ySplit=boundary.filter(p=>Math.abs(p.x-R34_PANEL223_SPLIT)<1e-6).map(p=>p.y).sort((a,b)=>a-b);
const lo=ySplit[0],hi=ySplit[ySplit.length-1],num=Math.max(8,Math.ceil((hi-lo)/.011)),join=Array.from({length:num+1},(_,i)=>({x:R34_PANEL223_SPLIT,y:lo+(hi-lo)*i/num,join:true}));
const newStart=count;
const defaults=(x,y,z,nn)=>{
const values={};for(const k of names){
const len=A[k].itemSize;
values[k]=k==='position'?[x,y,z]:k==='normal'?nn:k==='uv'?(d.kitUV||[0,0]):k==='aExt'?[1]:k==='aTop'?[0]:k==='color'?Array(len).fill(1):k==='aRest72'?[x,y,z]:k==='aRestNormal186'?nn:Array(len).fill(0);
}return values;
};
for(let slot=0;slot<2;slot++)for(let ring=0;ring<2;ring++){
const side=sides[slot],[cx,cy,R]=R34_PANEL223_RINGS[ring],src=boundary.filter(p=>ring===0?p.x<R34_PANEL223_SPLIT-1e-7:p.x>R34_PANEL223_SPLIT+1e-7).concat(join);
const points=src.sort((a,b)=>Math.atan2(a.y-cy,a.x-cx)-Math.atan2(b.y-cy,b.x-cx));
const len=points.length,M=5,start=count;
for(let j=0;j<len;j++){
const b=points[j],dx=b.x-cx,dy=b.y-cy,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,inner=R*1.003;
for(let k=0;k<=M;k++){
const t1=Math.max(.045,Math.min(.26,(R*1.032-inner)/Math.max(.0001,l-inner))),steps=[0,t1,t1+(1-t1)*.28,t1+(1-t1)*.60,.91,1],f=steps[k],r=inner+(l-inner)*f+(k===M&&!b.join?.0015:0),X=cx+ux*r,Y=cy+uy*r,z=-field(X,Y,slot)+(k===M&&!b.join?.0012:0),e=.0012,
ddx=(field(X+e,Y,slot)-field(X-e,Y,slot))/(2*e),ddy=(field(X,Y+e,slot)-field(X,Y-e,slot))/(2*e),L=Math.hypot(ddx,ddy,1),n=[-ddx*side/L,-ddy/L,-1/L];
add(defaults(side*X,Y,z,n),[-.30,-.015,-.04]);generated++;
}
}
const row=M+1;
for(let j=0;j<len;j++)for(let k=0;k<M;k++){
const a=start+j*row+k,b=start+((j+1)%len)*row+k,c=a+1,d=b+1;
if(side>0)faces.push(a,b,c,b,d,c);else faces.push(a,c,b,b,c,d);
}
}
for(const k of names){const a=A[k],v=new a.array.constructor(count*a.itemSize);v.set(a.array);v.set(extra[k],a.array.length);g.setAttribute(k,new THREE.BufferAttribute(v,a.itemSize,a.normalized));}
g.setIndex(faces);g.computeBoundingBox();g.computeBoundingSphere();
if(dist[0])g.userData.bumper137=[0,1].map(k=>{const a=new Float32Array(count);a.set(dist[k]);a.set(distExtra[k],N);return a});
if(dist[2]){const a=new Float32Array(count);a.set(dist[2]);a.set(distExtra[2],N);g.userData.trunk139=a;}
if(g.userData.bumperStats137)g.userData.bumperStats137.after=count;
gm.userData.orig=g.attributes.position.array.slice();gm.userData.origNor=g.attributes.normal.array.slice();
if(g.attributes.aRest72){g.attributes.aRest72.array.set(g.attributes.position.array);g.attributes.aRest72.needsUpdate=true;}
if(g.attributes.aRestNormal186){g.attributes.aRestNormal186.array.set(g.attributes.normal.array);g.attributes.aRestNormal186.needsUpdate=true;}
sw.dispose();g.userData.r34LampPanel223={oldVertices:N,newVertices:count,clipped,removed,generated,rawSeam,boundary:boundary.length,miss,newStart,trianglesBefore:I.length/3,trianglesAfter:faces.length/3};
}
