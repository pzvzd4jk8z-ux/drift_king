
const r34f221S=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const R34F221Rows=[[.145,2.218],[.166,2.246],[.185,2.254],[.213,2.252],[.244,2.256],[.277,2.260],[.318,2.261],[.350,2.268],[.402,2.274],[.465,2.281],[.526,2.285],[.565,2.289],[.604,2.292],[.635,2.294],[.658,2.291]];
const R34F221Cross=[[0,0],[.10,.001],[.20,.005],[.30,.016],[.35,.025],[.40,.044],[.45,.068],[.50,.095],[.55,.122],[.60,.150],[.65,.177],[.70,.204],[.75,.234],[.79,.279],[.83,.355]];
function r34f221Curve(rows,x){
let j=0;while(j<rows.length-2&&x>rows[j+1][0])j++;
const [a,A]=rows[j],[b,B]=rows[j+1],t=Math.max(0,Math.min(1,(x-a)/(b-a))),m=k=>{
if(!k)return (rows[1][1]-A)/(rows[1][0]-a);
if(k===rows.length-1)return (B-rows[k-1][1])/(b-rows[k-1][0]);
const l=(rows[k][1]-rows[k-1][1])/(rows[k][0]-rows[k-1][0]),r=(rows[k+1][1]-rows[k][1])/(rows[k+1][0]-rows[k][0]);return l*r>0?2*l*r/(l+r):0;
};
return (2*t*t*t-3*t*t+1)*A+(t*t*t-2*t*t+t)*(b-a)*m(j)+(-2*t*t*t+3*t*t)*B+(t*t*t-t*t)*(b-a)*m(j+1);
}
function r34FrontDepth221(x,y){
const u=Math.abs(x),sm=r34f221S;
return r34f221Curve(R34F221Rows,y)-r34f221Curve(R34F221Cross,u)
+.018*sm(.36,.63,u)*(1-sm(.30,.39,y))
-.020*sm(.62,.77,u)*sm(.59,.65,y);
}
function r34FrontNormal221(x,y){
const e=.0015,dx=(r34FrontDepth221(x+e,y)-r34FrontDepth221(x-e,y))/(2*e),dy=(r34FrontDepth221(x,y+e)-r34FrontDepth221(x,y-e))/(2*e),l=Math.hypot(dx,dy,1);
return [-dx/l,-dy/l,1/l];
}
function r34f221Box(x,y,cx,cy,hw,hh,r){
const a=Math.abs(x-cx)-hw+r,b=Math.abs(y-cy)-hh+r;return Math.hypot(Math.max(0,a),Math.max(0,b))+Math.min(Math.max(a,b),0)-r;
}
function r34FrontAperture221(x,y){
const X=Math.abs(x),z=y-.398;
const center=r34f221Box(X,y,0,.443,.319-.025*(y-.443),.108,.019);
const side=r34f221Box(X-.12*z,y,.569,.398,.157,.066,.016);
const lamp=r34f221Box(X-.10*(y-.574),y,.613,.574,.088,.054,.014);
return Math.min(center,side,lamp);
}
function r34Front221(gm,d){
if(d.id!=='r34'||gm.geometry.userData.r34Front221)return;
const g=gm.geometry,P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt,sm=r34f221S;
if(!P||!N||!E||!g.index)return;
const q=new THREE.BufferGeometry(),Q=new Float32Array(P.count*3);
for(let i=0;i<P.count;i++){Q[3*i]=P.getZ(i);Q[3*i+1]=P.getY(i);Q[3*i+2]=P.getX(i);}
q.setAttribute('position',new THREE.BufferAttribute(Q,3));q.setAttribute('aExt',E);q.setIndex(g.index);
const ray=sideSampler211(q,1,1,.14,.67,-.87,.87,1.78),moves=new Map(),keys=new Array(P.count);
const seam=g.userData.bumper137?.[0];
let moved=0,painted=0,maxMove=0;
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),u=Math.abs(x),nz=N.getZ(i);
if(y<.145||y>.659||u>.835||z<1.78)continue;
const k=[x,y,z].map(v=>Math.round(v*1e5)).join('/');keys[i]=k;
if(E.getX(i)<.37||nz<-.12)continue;
const D=r34FrontDepth221(x,y),dr=D-z,nearest=ray(y,x);
if(nearest===null||nearest-z>.034||z-nearest>.008||Math.abs(dr)>.079)continue;
const opening=r34FrontAperture221(x,y);
const gate=sm(.145,.183,y)*(1-sm(.632,.659,y))*(1-sm(.755,.835,u))
*sm(1.78,1.91,z)*(1-sm(.052,.079,Math.abs(dr)))*sm(-.12,.17,nz)
*sm(-.009,.030,opening)*sm(.001,.024,Math.abs(seam?.[i]??.1));
if(gate<.002)continue;
const dz=Math.max(-.039,Math.min(.039,dr))*gate,prior=moves.get(k);
if(!prior||gate>prior.w)moves.set(k,{dz,w:gate});
}
const idx=g.index.array;
for(let pass=0;pass<8;pass++){
const reduce=new Set();
for(let i=0;i<idx.length;i+=3){
const ia=idx[i],ib=idx[i+1],ic=idx[i+2],ma=moves.get(keys[ia]),mb=moves.get(keys[ib]),mc=moves.get(keys[ic]);
if(!ma&&!mb&&!mc)continue;
const ux=P.getX(ib)-P.getX(ia),uy=P.getY(ib)-P.getY(ia),uz=P.getZ(ib)-P.getZ(ia),
vx=P.getX(ic)-P.getX(ia),vy=P.getY(ic)-P.getY(ia),vz=P.getZ(ic)-P.getZ(ia),
dz1=uz+(mb?.dz||0)-(ma?.dz||0),dz2=vz+(mc?.dz||0)-(ma?.dz||0),
x0=uy*vz-uz*vy,y0=uz*vx-ux*vz,z0=ux*vy-uy*vx,
x1=uy*dz2-dz1*vy,y1=dz1*vx-ux*dz2,
norm0=Math.hypot(x0,y0,z0),norm1=Math.hypot(x1,y1,z0);
if(norm0<1e-8||x0*x1+y0*y1+z0*z0>=.15*norm0*norm1&&norm1>norm0*.035)continue;
if(ma)reduce.add(ma);if(mb)reduce.add(mb);if(mc)reduce.add(mc);
}
if(!reduce.size)break;
for(const a of reduce)a.dz*=pass===7?0:.45;
}
for(let i=0;i<P.count;i++){
const m=moves.get(keys[i]);if(!m)continue;
P.setZ(i,P.getZ(i)+m.dz);moved++;maxMove=Math.max(maxMove,Math.abs(m.dz));
if(E.getX(i)<.37||N.getZ(i)<-.12)continue;
const t=r34FrontNormal221(P.getX(i),P.getY(i)),k=Math.min(1,m.w*1.22),
nx=N.getX(i)+(t[0]-N.getX(i))*k,ny=N.getY(i)+(t[1]-N.getY(i))*k,nz=N.getZ(i)+(t[2]-N.getZ(i))*k,l=Math.hypot(nx,ny,nz)||1;
N.setXYZ(i,nx/l,ny/l,nz/l);painted++;
}
let reflected=0;
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),u=Math.abs(x);
if(y<.162||y>.651||u>.828||z<1.85||E.getX(i)<.37||N.getZ(i)<-.07)continue;
const t=r34FrontDepth221(x,y),err=Math.abs(t-z),s=ray(y,x);
if(err>.067||s===null||s-z>.038||z-s>.040)continue;
const mouth=r34FrontAperture221(x,y);
const lipTop=(1-sm(.255,.300,u))*sm(.536,.548,y)*(1-sm(.568,.593,y))*sm(2.235,2.276,z);
const ordinary=sm(-.013,.018,mouth),k=Math.min(1,1.3*Math.max(lipTop,ordinary)*sm(.162,.183,y)*(1-sm(.629,.651,y))
*(1-sm(.755,.828,u))*(1-sm(.031,.067,err))*sm(-.07,.14,N.getZ(i)));
if(k<.005)continue;
const tN=r34FrontNormal221(x,y),nx=N.getX(i)+(tN[0]-N.getX(i))*k,ny=N.getY(i)+(tN[1]-N.getY(i))*k,nz=N.getZ(i)+(tN[2]-N.getZ(i))*k,l=Math.hypot(nx,ny,nz)||1;
N.setXYZ(i,nx/l,ny/l,nz/l);reflected++;
}
q.dispose();n214Sync(gm);
g.userData.r34Front221={moved,painted,reflected,maxMove};
}
function r34FrontEnamel221(){return `
 if(vExt<1.5&&vExt>.30&&hasK>.5&&Z>1.82&&Y>.266&&Y<.652){
  float lower221=.283-.018*smoothstep(.43,.75,X);
  float mouth221=sdBox2(vec2(X,Y-.443),vec2(.300-.025*(Y-.443),.089))-.019;
  float side221=sdBox2(vec2(X-.12*(Y-.398)-.569,Y-.398),vec2(.141,.050))-.016;
  float lamp221=sdBox2(vec2(X-.10*(Y-.574)-.613,Y-.574),vec2(.074,.040))-.014;
  float panel221=smoothstep(lower221,lower221+.010,Y)*(1.-smoothstep(.634,.652,Y))
    *smoothstep(.015,.26,vON.z)*smoothstep(1.82,1.94,Z)*smoothstep(.30,.62,vExt)*(1.-cin)
    *smoothstep(.003,.019,min(mouth221,min(side221,lamp221)));
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(pr0s,uBodyCol,uCustOn),panel221);
  paintW=mix(paintW,1.,panel221);trimM*=1.-panel221;chromeM*=1.-panel221;lensM*=1.-panel221;
  lampGlowF*=1.-panel221;lampGlowA*=1.-panel221;lampGlowR*=1.-panel221;
 }
 `;}
