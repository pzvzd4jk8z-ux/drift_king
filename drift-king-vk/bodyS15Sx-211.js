
const NISSAN211={
s15:{
table:[[.11,.744],[.15,.765],[.20,.777],[.25,.787],[.270,.783],[.305,.766],[.345,.776],[.390,.792],[.450,.797],[.535,.800],[.600,.805],[.655,.811],[.700,.811],[.748,.804],[.804,.783],[.865,.750],[.925,.698]],
front:.012,rear:.025,low:.125,high:.920,mid:.032,rearT:.117,frontT:.124
},
sx180:{
table:[[.20,.670],[.23,.694],[.270,.727],[.315,.746],[.365,.753],[.445,.767],[.515,.783],[.560,.791],[.625,.794],[.700,.795],[.750,.787],[.800,.768],[.850,.739],[.900,.695],[.948,.670]],
front:.010,rear:.018,low:.225,high:.935,mid:.018,rearT:.110,frontT:.116
}
};
function nissanSmooth211(a,b,x){const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
function nissanHermite211(table,y){
let i=0;while(i<table.length-2&&y>table[i+1][0])i++;
const [a,A]=table[i],[b,B]=table[i+1],u=Math.max(0,Math.min(1,(y-a)/(b-a))),lo=table[Math.max(0,i-1)],hi=table[Math.min(table.length-1,i+2)];
const m=(B-lo[1])/(b-lo[0])*(b-a),n=(hi[1]-A)/(hi[0]-a)*(b-a);
return A+u*(m+u*(3*(B-A)-2*m-n+u*(m+n-2*(B-A))));
}
function nissanSide211(id,y,z,F,R){
const q=NISSAN211[id],ss=nissanSmooth211,gauss=x=>Math.exp(-x*x);
const s15=id==='s15',top=ss(.36,.61,y),front=gauss((z-F)/.51),rear=gauss((z-R)/(s15?.69:.56));
const localY=y+(s15?.041:.013)*z*ss(.39,.65,y);
const base=nissanHermite211(q.table,localY);
const archZ=z>(F+R)*.5?F:R,rad=Math.hypot(z-archZ,y-.33);
const lip=(s15?.006:.005)*gauss((rad-.390)/.032)*ss(.17,.30,y)*(1-ss(.80,.88,y));
const haunch=rear*q.rear*(.54+.46*top)+front*q.front*(.79+.21*top);
const crease=s15
? .0045*gauss((y-(.690-.042*z))/.035)*gauss((z+.20)/1.55)
+.004*gauss((y-(.368-.016*z))/.032)*gauss((z+.18)/1.12)
: .0055*gauss((y-(.550-.013*z))/.022)*gauss(z/2.1)
-.003*gauss((y-(.424-.010*z))/.068)*gauss(z/1.10);
const frontTurn=ss(F+.26,2.18,z),rearTurn=ss(-R+.31,2.18,-z);
return base+haunch+crease+lip-(s15?.009:.004)*z-q.frontT*frontTurn-q.rearT*rearTurn;
}
function nissanAxles211(d,wheels){
const a=wheels?.[0]?.cz,b=wheels?.[1]?.cz,c=wheels?.[2]?.cz,e=wheels?.[3]?.cz;
return [(Number.isFinite(a)&&Number.isFinite(b))?(a+b)*.5:d.a,(Number.isFinite(c)&&Number.isFinite(e))?(c+e)*.5:d.a-d.wb];
}
function nissanSideNormal211(id,y,z,F,R,side){
const e=.0015,dy=(nissanSide211(id,y-e,z,F,R)-nissanSide211(id,y+e,z,F,R))/(2*e),dz=(nissanSide211(id,y,z-e,F,R)-nissanSide211(id,y,z+e,F,R))/(2*e),l=Math.hypot(1,dy,dz);
return [side/l,dy/l,dz/l];
}
function nissanSheetGain211(d,x,y,z,nx,ext,target) {
const q=NISSAN211[d.id],s=nissanSmooth211,u=Math.abs(x);
if(!ext||u<.57||y<q.low||y>q.high||Math.abs(z)>2.17)return 0;
if(y>.84&&z>.07&&z<.66&&u>.78)return 0;
const side=s(.22,.70,nx),lower=s(q.low,q.low+.035,y),upper=1-s(q.high-.09,q.high,y),edge=1-s(1.95,2.17,Math.abs(z));
const near=1-s(.044,.088,Math.abs(u-target));
return lower*upper*edge*s(.58,.69,u)*side*near;
}
function nissanBumperFair211(d,p,n,ext){
const ss=nissanSmooth211,groups=new Map(),W=23,H=16,base=d.L*.5-.34,step=.034,yp=.19;
const low=.205,high=d.id==='s15'?.535:.545,rail=d.id==='sx180';
for(let i=0;i<ext.length;i++){
const k=3*i,x=p[k],y=p[k+1],z=p[k+2],sg=Math.sign(z),u=Math.abs(x),v=sg*z;
if(!ext[i]||v<base||u<.13||u>.742||y<low-.025||y>high+.02||n[k+2]*sg<.60)continue;
if(rail&&sg===1)continue;
const ix=Math.floor((u-.10)/step),iy=Math.floor((y-yp)/step);
if(ix<0||ix>=W||iy<0||iy>=H)continue;
const key=sg+':'+ix+':'+iy,side=x<0?0:1;let r=groups.get(key);
if(!r)groups.set(key,r=[[],[]]); r[side].push(v);
}
const med=a=>{a.sort((x,y)=>x-y);return a[a.length>>1]};
const values=new Map();
for(const [key,r] of groups){
if(r[0].length<2||r[1].length<2)continue;
const a=med(r[0]),b=med(r[1]);if(Math.abs(a-b)>.047)continue;
values.set(key,(a+b)*.5);
}
const offsets=new Float32Array(ext.length);
for(let i=0;i<ext.length;i++){
const k=3*i,x=p[k],y=p[k+1],z=p[k+2],sg=Math.sign(z),u=Math.abs(x),v=sg*z;
if(!ext[i]||v<base||u<.16||u>.74||y<low||y>high||n[k+2]*sg<.65||(rail&&sg===1))continue;
const fx=(u-.10)/step-.5,fy=(y-yp)/step-.5,ix=Math.floor(fx),iy=Math.floor(fy);
let sum=0,w=0;
for(let dx=0;dx<=1;dx++)for(let dy=0;dy<=1;dy++){
const h=values.get(sg+':'+(ix+dx)+':'+(iy+dy));if(h===undefined||Math.abs(h-v)>.029)continue;
const f=(dx?fx-ix:1-fx+ix)*(dy?fy-iy:1-fy+iy);
sum+=h*f;w+=f;
}
if(w<.45)continue;
const gain=ss(low,low+.048,y)*(1-ss(high-.05,high,y))*ss(.16,.29,u)*(1-ss(.59,.74,u))*ss(base,base+.10,v)*ss(.65,.94,n[k+2]*sg);
offsets[i]=sg*Math.max(-.012,Math.min(.012,(sum/w-v)*.66))*gain;
}
return offsets;
}
function nissanShape211(d,p,n,ext,wheels){
if(!NISSAN211[d.id])return;
const [F,R]=nissanAxles211(d,wheels),N=p.length/3,group=new Int32Array(N).fill(-1),map=new Map(),delta=[],strength=[],rawX=[],bumper=nissanBumperFair211(d,p,n,ext),bz=[];
for(let i=0;i<N;i++){
const k=3*i,x=p[k],y=p[k+1],z=p[k+2],side=Math.sign(x),want=nissanSide211(d.id,y,z,F,R),nx=n[k]*side;
const gain=nissanSheetGain211(d,x,y,z,nx,ext[i]>.45,want);
if(gain===0&&Math.abs(bumper[i])<1e-8&&(Math.abs(x)<.57||y<.10||y>1.0||Math.abs(z)>2.24))continue;
const key=Math.round(x*1e5)+':'+Math.round(y*1e5)+':'+Math.round(z*1e5);
let g=map.get(key);if(g===undefined){g=map.size;map.set(key,g);delta[g]=0;strength[g]=0;rawX[g]=0;bz[g]=0;}
group[i]=g;
if(gain>strength[g]){strength[g]=gain;const limit=d.id==='s15'?.038:.032;rawX[g]=Math.max(-limit,Math.min(limit,want-Math.abs(x)));delta[g]=side*rawX[g]*gain;}
if(Math.abs(bumper[i])>Math.abs(bz[g]))bz[g]=bumper[i];
}
let moved=0;for(let i=0;i<N;i++){
const g=group[i];if(g<0)continue;const k=3*i;if(Math.abs(delta[g])+Math.abs(bz[g])<1e-7)continue;
const side=Math.sign(p[k]),y=p[k+1],z=p[k+2],mix=strength[g]*.90*nissanSmooth211(.12,.70,n[k]*side);
p[k]+=delta[g];p[k+2]+=bz[g];moved++;
if(mix>.001){
const nn=nissanSideNormal211(d.id,y,z,F,R,side),x=n[k]*(1-mix)+nn[0]*mix,yy=n[k+1]*(1-mix)+nn[1]*mix,zz=n[k+2]*(1-mix)+nn[2]*mix,l=Math.hypot(x,yy,zz)||1;
n[k]=x/l;n[k+1]=yy/l;n[k+2]=zz/l;
}
}
return moved;
}
function nissanStockArch211(c,gm){
if(!NISSAN211[c.def.id]||!gm?.geometry)return;
const [F,R]=nissanAxles211(c.def,gm.userData.wheels),skin=gm.geometry,P=skin.attributes.position,p=P.array,ext=skin.attributes.aExt,cell=.035;
for(const m of c.kit?.children||[]){
const a=m.userData.arch130;if(!a)continue;
const {side,N,M,row}=a,g=m.geometry,pp=g.attributes.position,I=g.index.array,paint=g.groups[0],bins=new Map();
let total=0;
for(let i=paint.start;i<paint.start+paint.count;i+=3){let x=I[i],y=I[i+1],z=I[i+2];if(Math.max(x%row,y%row,z%row)>M)continue;total+=side*((pp.getY(y)-pp.getY(x))*(pp.getZ(z)-pp.getZ(x))-(pp.getZ(y)-pp.getZ(x))*(pp.getY(z)-pp.getY(x)));}
if(total<0){for(let i=0;i<I.length;i+=3){const j=I[i+1];I[i+1]=I[i+2];I[i+2]=j;}g.index.needsUpdate=true;}
const radiusGain=(y,z,x)=>{const target=nissanSide211(c.def.id,y,z,F,R);return nissanSheetGain211(c.def,x,y,z,1,true,target)};
for(let i=0;i<=N;i++){
const k=i*row;for(let j=0;j<=M;j++){
const q=k+j,y=pp.getY(q),z=pp.getZ(q),x=pp.getX(q),t=j/M,target=nissanSide211(c.def.id,y,z,F,R)+.0015+.003*(1-t)*(1-t);
const blend=radiusGain(y,z,x),diff=Math.max(-.026,Math.min(.026,target-Math.abs(x)));
pp.setX(q,x+side*diff*blend);
}
const lip=side*pp.getX(k);pp.setX(k+M+1,side*(lip-.017));pp.setX(k+M+2,side*Math.min(side*pp.getX(k+M+2),lip-.035));
}
g.computeVertexNormals();const normals=g.attributes.normal;
for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
const k=i*row+j,y=pp.getY(k),z=pp.getZ(k),x=pp.getX(k),an=nissanSideNormal211(c.def.id,y,z,F,R,side),t=radiusGain(y,z,x)*.93;
let nx=normals.getX(k)*(1-t)+an[0]*t,ny=normals.getY(k)*(1-t)+an[1]*t,nz=normals.getZ(k)*(1-t)+an[2]*t;
if(nx*side<.06){nx=an[0];ny=an[1];nz=an[2];}
const l=Math.hypot(nx,ny,nz)||1;normals.setXYZ(k,nx/l,ny/l,nz/l);
}
for(let i=paint.start;i<paint.start+paint.count;i+=3){
const ids=[I[i],I[i+1],I[i+2]],[a,b,d]=ids,ay=pp.getY(a),az=pp.getZ(a),dy=pp.getY(b)-ay,dz=pp.getZ(b)-az,ey=pp.getY(d)-ay,ez=pp.getZ(d)-az,det=dy*ez-dz*ey;
if(Math.abs(det)<1e-10)continue;const f={ids,ay,az,dy,dz,ey,ez,det};
for(let y=Math.floor(Math.min(ay,ay+dy,ay+ey)/cell);y<=Math.floor(Math.max(ay,ay+dy,ay+ey)/cell);y++)for(let z=Math.floor(Math.min(az,az+dz,az+ez)/cell);z<=Math.floor(Math.max(az,az+dz,az+ez)/cell);z++){const key=y+':'+z;let v=bins.get(key);if(!v)bins.set(key,v=[]);v.push(f)}
}
for(let i=0;i<P.count;i++){
const x=P.getX(i)*side,y=P.getY(i),z=P.getZ(i);if(x<.57||(ext&&ext.getX(i)<.25))continue;
const faces=bins.get(Math.floor(y/cell)+':'+Math.floor(z/cell));if(!faces)continue;
let hit=-1;for(const f of faces){const u=((y-f.ay)*f.ez-(z-f.az)*f.ey)/f.det,v=(f.dy*(z-f.az)-f.dz*(y-f.ay))/f.det,w=1-u-v;if(Math.min(u,v,w)<-.0001)continue;hit=Math.max(hit,side*(pp.getX(f.ids[0])*w+pp.getX(f.ids[1])*u+pp.getX(f.ids[2])*v));}
if(hit>.60&&x>hit-.003){P.setX(i,side*(hit-.003));gm.userData.orig[3*i]=side*(hit-.003);}
}
const C=pp.count;
for(const [name,size,value] of [['aExt',1,1],['aTop',1,0],['aDent98',2,0],['color',3,1]])g.setAttribute(name,new THREE.BufferAttribute(new Float32Array(C*size).fill(value),size));
for(let i=0;i<C;i++)g.attributes.uv.setXY(i,...c.def.kitUV);
g.setAttribute('aRest72',pp.clone());g.setAttribute('aRestNormal186',normals.clone());m.material[0]=gm.material;
pp.needsUpdate=normals.needsUpdate=true;g.attributes.uv.needsUpdate=true;g.computeBoundingSphere();g.computeBoundingBox();
}
P.needsUpdate=true;if(skin.attributes.aRest72)skin.attributes.aRest72.array.set(p);
gm.userData.orig.set(p);
if(skin.attributes.normal){gm.userData.origNor.set(skin.attributes.normal.array);if(skin.attributes.aRestNormal186){skin.attributes.aRestNormal186.array.set(skin.attributes.normal.array);skin.attributes.aRestNormal186.needsUpdate=true;}}
skin.computeBoundingSphere();skin.computeBoundingBox();
}
function nissanFlank211(d){return `
 float flankWeight22=paintW*(1.-smoothstep(.015,.42,dmgW))*smoothstep(.60,.755,abs(vOP.x))*smoothstep(.20,.29,vOP.y)*(1.-smoothstep(.89,.97,vOP.y))*(1.-smoothstep(1.95,2.16,abs(vOP.z)));
 float quarter22=0.;vec3 guide22=normal,rearGuide22=normal,bend25=vec3(0.);
 geometryNormal=normal;
 `;}
