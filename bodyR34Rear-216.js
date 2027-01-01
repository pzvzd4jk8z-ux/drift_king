
const r34r216Rows=[[.265,2.095],[.30,2.161],[.34,2.224],[.39,2.254],[.45,2.276],[.51,2.286],[.60,2.294],[.675,2.294],[.707,2.286],[.728,2.261],[.75,2.211],[.78,2.197],[.83,2.190],[.875,2.188],[.925,2.179],[.966,2.159],[1.005,2.112],[1.025,2.077]];
const r34r216Sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
function r34r216Curve(y){
const p=r34r216Rows,i=Math.max(0,Math.min(p.length-2,p.findIndex(v=>v[0]>y)-1<0?(y>=p[p.length-1][0]?p.length-2:0):p.findIndex(v=>v[0]>y)-1));
const [a,A]=p[i],[b,B]=p[i+1],m=j=>{if(j<=0)return (p[1][1]-p[0][1])/(p[1][0]-p[0][0]);if(j>=p.length-1)return (p[j][1]-p[j-1][1])/(p[j][0]-p[j-1][0]);const a=(p[j][1]-p[j-1][1])/(p[j][0]-p[j-1][0]),b=(p[j+1][1]-p[j][1])/(p[j+1][0]-p[j][0]);return a*b>0?2*a*b/(a+b):0},t=Math.max(0,Math.min(1,(y-a)/(b-a)));
return (2*t**3-3*t*t+1)*A+(t**3-2*t*t+t)*(b-a)*m(i)+(-2*t**3+3*t*t)*B+(t**3-t*t)*(b-a)*m(i+1);
}
function r34RearDepth216(x,y){
const u=Math.abs(x),s=r34r216Sm,upper=s(.724,.781,y),corner=s(.63,.86,u);
const lower=.035*u*u+.94*u**6+.055*corner,top=.023*u*u+.19*u**6+.135*corner;
let depth=r34r216Curve(y)-lower*(1-upper)-top*upper;
const pocket=(1-s(.29,.41,u))*s(.345,.395,y)*(1-s(.635,.685,y));
const existing=2.296-.035*x*x-.94*x**6-.67*Math.max(0,.63-y)**2;
depth=depth+(existing-depth)*pocket;
for(const [cx,cy,R,D] of [[.570,.872,.099,2.179],[.383,.872,.075,2.190]]){
const rr=Math.hypot(u-cx,y-cy)/R,seat=1-s(1.03,1.52,rr);
const recess=.042*(1-s(.83,.995,rr));
depth=depth+(D-recess-depth)*seat;
}
depth-=.0035*Math.exp(-(((y-(.697-.013*corner))/.012)**2))*(1-s(.69,.85,u));
return depth;
}
function r34RearNormal216(x,y){
const e=.002,a=(r34RearDepth216(x+e,y)-r34RearDepth216(x-e,y))/(2*e),b=(r34RearDepth216(x,y+e)-r34RearDepth216(x,y-e))/(2*e),l=Math.hypot(a,b,1);
return [-a/l,-b/l,-1/l];
}
function r34Rear216(gm,d){
if(d.id!=='r34'||gm.geometry.userData.r34Rear216)return;
const g=gm.geometry,P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt,I=g.index,sm=r34r216Sm,w=d.W*.5;
const q=new THREE.BufferGeometry(),Q=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){Q[3*i]=P.getZ(i);Q[3*i+1]=P.getY(i);Q[3*i+2]=P.getX(i);}
q.setAttribute('position',new THREE.BufferAttribute(Q,3));q.setAttribute('aExt',E);q.setIndex(I);
const ray=sideSampler211(q,-1,1,.24,1.035,-w-.04,w+.04,1.77);
const keys=new Array(P.count),moves=new Map();let changed=0,painted=0,maxMove=0;
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),u=Math.abs(x),D=-z;
if(u>.903||y<.245||y>1.03||D<1.78)continue;
const k=[x,y,z].map(v=>Math.round(v*1e5)).join('/');keys[i]=k;
if(E.getX(i)<.30)continue;
const r=ray(y,x),t=r34RearDepth216(x,y),own=D;
if(r===null||r-own>.043||own-r>.009||Math.abs(t-own)>.23)continue;
const gate=sm(.245,.31,y)*(1-sm(.993,1.027,y))*sm(1.78,1.94,D)*(1-sm(.855,.903,u))
*(1-.98*sm(.665,.745,u)*sm(.72,.79,y))*sm(-.20,.12,-N.getZ(i))*(1-sm(.145,.23,Math.abs(t-own)));
if(gate<.005)continue;
const dz=-Math.max(-.145,Math.min(.145,t-own))*gate,prior=moves.get(k);
if(!prior||gate>prior.g) moves.set(k,{dz,g:gate});
}
for(let i=0;i<P.count;i++){
const m=moves.get(keys[i]);if(!m)continue;
P.setZ(i,P.getZ(i)+m.dz);changed++;maxMove=Math.max(maxMove,Math.abs(m.dz));
if(E.getX(i)<.3||-N.getZ(i)<-.15)continue;
const x=P.getX(i),y=P.getY(i),n=r34RearNormal216(x,y),k=Math.min(1,m.g*1.25),v=[N.getX(i)+(n[0]-N.getX(i))*k,N.getY(i)+(n[1]-N.getY(i))*k,N.getZ(i)+(n[2]-N.getZ(i))*k],len=Math.hypot(...v)||1;
N.setXYZ(i,v[0]/len,v[1]/len,v[2]/len);painted++;
}
q.dispose();n214Sync(gm);
g.userData.r34Rear216={changed,painted,maxMove};
}
function r34RearLamps216(c){
if(c.def.id!=='r34'||!c.optics40)return;
const g=c.optics40.children[0].geometry,p=g.attributes.position,col=g.attributes.color,f=g.attributes.finish19;let amber=0;
for(const u of c.optics40.userData.units){
if(u.kind!=='round'||u.main)continue;
const [_,lo,__,hi]=u.spans[0];
for(let i=lo;i<hi;i++){
const r=Math.hypot(Math.abs(p.getX(i))-.383,p.getY(i)-.872)/.075;
if(r>.565||p.getZ(i)>-2.15)continue;
const shade=Math.max(.16,Math.min(1,col.getX(i)/.67));
col.setXYZ(i,.92*shade,.19*shade,.009*shade);
f.setZ(i,0);amber++;
}
}
col.needsUpdate=f.needsUpdate=true;c.optics40.userData.r34Amber216=amber;
}
function r34RearPocket216(gm,pocket){
const g=gm.geometry,P=g.attributes.position,q=new THREE.BufferGeometry(),Q=new Float32Array(P.count*3),sm=r34r216Sm;
for(let i=0;i<P.count;i++){Q[3*i]=P.getZ(i);Q[3*i+1]=P.getY(i);Q[3*i+2]=P.getX(i);}
q.setAttribute('position',new THREE.BufferAttribute(Q,3));q.setAttribute('aExt',g.attributes.aExt);q.setIndex(g.index);
const ray=sideSampler211(q,-1,1,.34,.68,-.425,.425,2.1),m=pocket.children[0],A=m.geometry.attributes.position,N=m.geometry.attributes.normal;
let fit=0,maxMove=0;
for(let i=0;i<A.count;i++){
const x=A.getX(i),y=A.getY(i),v=Math.abs(y-.51),u=Math.abs(x);
const border=Math.max(sm(.270,.312,u),sm(.087,.123,v));if(border<.001)continue;
const samples=[[0,0],[.004,0],[-.004,0],[0,.004],[0,-.004]].map(([dx,dy])=>ray(y+dy,x+dx)).filter(x=>x!==null).sort((a,b)=>a-b);
if(samples.length<3)continue;
const r=samples[Math.floor(samples.length/2)],edge=Math.max(sm(.393,.406,u),sm(.138,.1505,v)),target=-r-.0018+.0031*edge,z=A.getZ(i),dz=(target-z)*border;
A.setZ(i,z+dz);maxMove=Math.max(maxMove,Math.abs(dz));fit++;
const n=r34RearNormal216(x,y),k=Math.min(1,border*.95),a=N.getX(i)+(-n[0]-N.getX(i))*k,b=N.getY(i)+(-n[1]-N.getY(i))*k,c=N.getZ(i)+(-n[2]-N.getZ(i))*k,l=Math.hypot(a,b,c)||1;
N.setXYZ(i,a/l,b/l,c/l);
}
A.needsUpdate=N.needsUpdate=true;m.geometry.computeBoundingSphere();q.dispose();pocket.userData.r34Pocket216={fit,maxMove};
}
function r34RearEnamel216(){return `
 if(vExt<1.50&&hasK>.5){
  float rear216=smoothstep(1.86,2.03,-vOP.z)*smoothstep(.325,.375,vOP.y)*(1.-smoothstep(.971,1.012,vOP.y));
  rear216*=smoothstep(.03,.46,-vON.z)*smoothstep(.30,.64,vExt)*(1.-cin);
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(pr0s,uBodyCol,uCustOn),rear216);
  paintW=mix(paintW,1.,rear216);trimM*=1.-rear216;chromeM*=1.-rear216;lensM*=1.-rear216;fitBdr*=1.-rear216;
  lampGlowF*=1.-rear216;lampGlowR*=1.-rear216;lampGlowA*=1.-rear216;
 }
`;}
