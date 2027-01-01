
const R34_SECTION211=[
[.14,.744],[.19,.759],[.225,.779],[.26,.801],[.292,.812],
[.324,.803],[.355,.784],[.385,.782],[.43,.793],[.50,.803],
[.58,.810],[.66,.818],[.735,.823],[.79,.825],[.83,.819],
[.88,.799],[.94,.770],[.99,.735],[1.045,.700]
];
function r34Smooth211(a,b,x){const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
function r34Curve211(rows,y){
let j=0;while(j<rows.length-2&&y>rows[j+1][0])j++;
const [a,A]=rows[j],[b,B]=rows[j+1],lo=rows[Math.max(0,j-1)],hi=rows[Math.min(rows.length-1,j+2)],t=Math.max(0,Math.min(1,(y-a)/(b-a)));
const limit=(v,d)=>v*d<0?0:Math.sign(v)*Math.min(Math.abs(v),Math.abs(d)*2.5);
const d=(B-A)/(b-a),m=limit((B-lo[1])/(b-lo[0]),d)*(b-a),n=limit((hi[1]-A)/(hi[0]-a),d)*(b-a);
return A+t*(m+t*(3*(B-A)-2*m-n+t*(m+n-2*(B-A))));
}
function r34SideWidth211(y,z,F=1.36,R=-1.305){
const sm=r34Smooth211,gauss=x=>Math.exp(-x*x);
const f=gauss((z-F)/.66),r=gauss((z-R)/.68);
const flareY=sm(.18,.35,y)*(1-sm(.75,.98,y));
const base=r34Curve211(R34_SECTION211,y);
const spear=sm(.44,.95,-z)*(1-sm(1.70,2.1,-z))*
(.015*gauss((y-.775-.026*(-z-.95))/.045)-.008*gauss((y-.707-.018*(-z-.95))/.053));
const waist=(.006*gauss((y-.849+.012*z)/.035)-.003*gauss((y-.776+.013*z)/.069))*(1-sm(1.52,2.0,Math.abs(z)));
const dz=z>(F+R)*.5?z-F:z-R,rad=Math.hypot(dz,y-.334);
const lip=.007*gauss((rad-.39)/.028)*sm(.24,.37,y)*(1-sm(.79,.92,y));
const frontEnd=sm(F+.35,2.29,z),rearEnd=sm(-R+.36,2.29,-z);
const sideEnd=.072*frontEnd+.078*rearEnd;
const sill=(.005+.008*gauss((z+.63)/.32))*gauss((y-.279)/.063)*(1-sm(.89,1.14,Math.abs(z)));
return Math.min(.891,base+(.064*f+.068*r)*flareY+spear+waist+lip+sill-sideEnd);
}
function r34FieldNorm211(y,z,side,F,R){
const e=.0015,dy=(r34SideWidth211(y-e,z,F,R)-r34SideWidth211(y+e,z,F,R))/(2*e),
dz=(r34SideWidth211(y,z-e,F,R)-r34SideWidth211(y,z+e,F,R))/(2*e);
const l=Math.hypot(1,dy,dz);return [side/l,dy/l,dz/l];
}
function r34Stamp211(gm,d){
if(d.id!=='r34'||gm.geometry.userData.r34Stamp211)return;
const g=gm.geometry,p=g.attributes.position,n=g.attributes.normal,ext=g.attributes.aExt,ws=gm.userData.wheels,
F=ws?.[0]?.cz??d.a,R=ws?.[2]?.cz??d.a-d.wb,sm=r34Smooth211;
const best=new Map(),keys=new Array(p.count);
for(let i=0;i<p.count;i++){
const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(x),sg=Math.sign(x);
if(a<.61||y<.14||y>1.045||Math.abs(z)>2.245)continue;
const key=[x,y,z].map(v=>Math.round(v*50000)).join('/');
keys[i]=key;
const target=r34SideWidth211(y,z,F,R),nx=n.getX(i)*sg;
if((ext&&ext.getX(i)<.37)||nx<.08||Math.abs(a-target)>.14)continue;
const end=1-sm(2.07,2.245,Math.abs(z));
const optical=Math.max(sm(1.77,1.97,z)*sm(.49,.62,y),
sm(1.75,2.0,-z)*sm(.66,.77,y));
const w=sm(.61,.74,a)*sm(.14,.225,y)*(1-sm(.91,1.045,y))*
sm(.08,.50,nx)*(1-sm(.066,.14,Math.abs(a-target)))*end*(1-optical);
if(w<.001)continue;
if(!best.has(key)||best.get(key).w<w){
const dx=Math.max(-.082,Math.min(.082,target-a))*w;
best.set(key,{dx:dx*sg,w});
}
}
let count=0,maxMove=0;
for(let i=0;i<p.count;i++){
const v=best.get(keys[i]);if(!v)continue;
const x=p.getX(i),y=p.getY(i),z=p.getZ(i),sg=Math.sign(x);
p.setX(i,x+v.dx);count++;maxMove=Math.max(maxMove,Math.abs(v.dx));
if(n.getX(i)*sg<.08)continue;
const nn=r34FieldNorm211(y,z,sg,F,R),u=v.w*.90,
nx=n.getX(i)*(1-u)+nn[0]*u,ny=n.getY(i)*(1-u)+nn[1]*u,nz=n.getZ(i)*(1-u)+nn[2]*u,l=Math.hypot(nx,ny,nz)||1;
n.setXYZ(i,nx/l,ny/l,nz/l);
}
p.needsUpdate=n.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
gm.userData.orig.set(p.array);gm.userData.origNor.set(n.array);
if(g.attributes.aRest72){g.attributes.aRest72.array.set(p.array);g.attributes.aRest72.needsUpdate=true}
if(g.attributes.aRestNormal186){g.attributes.aRestNormal186.array.set(n.array);g.attributes.aRestNormal186.needsUpdate=true}
g.userData.r34Stamp211={count,maxMove,F,R};
}
function r34StockArches211(c,gm){
if(c.def.id!=='r34'||!c.kit)return;
const g=gm.geometry,p=g.attributes.position,ext=g.attributes.aExt,ws=gm.userData.wheels,
F=ws?.[0]?.cz??c.def.a,R=ws?.[2]?.cz??c.def.a-c.def.wb,sm=r34Smooth211;
for(const m of c.kit.children){
if(!m.userData.arch130)continue;
const {side,N,M,row}=m.userData.arch130,a=m.geometry,P=a.attributes.position,I=a.index.array,cells=new Map(),res=.035;
let sx=0;
for(let i=0;i<a.groups[0].count;i+=3){
const k=I[i],j=I[i+1],l=I[i+2];if(Math.max(k%row,j%row,l%row)>M)continue;
sx+=side*((P.getY(j)-P.getY(k))*(P.getZ(l)-P.getZ(k))-(P.getZ(j)-P.getZ(k))*(P.getY(l)-P.getY(k)));
}
if(sx<0){for(let i=0;i<I.length;i+=3){const v=I[i+1];I[i+1]=I[i+2];I[i+2]=v}a.index.needsUpdate=true}
for(let i=0;i<=N;i++){
const k=i*row;
for(let j=0;j<=M;j++){
const v=j/M,q=k+j,y=P.getY(q),z=P.getZ(q),x=side*P.getX(q),target=r34SideWidth211(y,z,F,R)+.0025+.003*Math.pow(1-v,2);
const optical=Math.max(sm(1.77,1.97,z)*sm(.49,.62,y),sm(1.75,2.0,-z)*sm(.66,.77,y));
const gate=(1-optical)*(1-sm(.085,.15,Math.abs(x-target)));
P.setX(q,side*(x+(target-x)*gate));
}
const lip=side*P.getX(k);
P.setX(k+M+1,side*(lip-.017));
P.setX(k+M+2,side*Math.min(side*P.getX(k+M+2),lip-.035));
}
a.computeVertexNormals();const n=a.attributes.normal;
for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
const k=i*row+j,y=P.getY(k),z=P.getZ(k),nn=r34FieldNorm211(y,z,side,F,R);
const optical=Math.max(sm(1.77,1.97,z)*sm(.49,.62,y),sm(1.75,2.0,-z)*sm(.66,.77,y));
const u=(1-optical)*.85,nx=n.getX(k)*(1-u)+nn[0]*u,ny=n.getY(k)*(1-u)+nn[1]*u,nz=n.getZ(k)*(1-u)+nn[2]*u,l=Math.hypot(nx,ny,nz)||1;
n.setXYZ(k,nx/l,ny/l,nz/l);
}
for(let i=0;i<a.groups[0].count;i+=3){
const ids=[I[i],I[i+1],I[i+2]], [k,j,l]=ids,
ay=P.getY(k),az=P.getZ(k),by=P.getY(j)-ay,bz=P.getZ(j)-az,dy=P.getY(l)-ay,dz=P.getZ(l)-az,det=by*dz-bz*dy;
if(Math.abs(det)<1e-10)continue;const face={ids,ay,az,by,bz,dy,dz,det};
const ymin=Math.floor(Math.min(ay,ay+by,ay+dy)/res),ymax=Math.floor(Math.max(ay,ay+by,ay+dy)/res),zmin=Math.floor(Math.min(az,az+bz,az+dz)/res),zmax=Math.floor(Math.max(az,az+bz,az+dz)/res);
for(let y=ymin;y<=ymax;y++)for(let z=zmin;z<=zmax;z++){const key=y+':'+z;let v=cells.get(key);if(!v)cells.set(key,v=[]);v.push(face)}
}
let recessed=0;
for(let i=0;i<p.count;i++){
const x=p.getX(i)*side,y=p.getY(i),z=p.getZ(i);if(x<.57||(ext&&ext.getX(i)<.25))continue;
const faces=cells.get(Math.floor(y/res)+':'+Math.floor(z/res));if(!faces)continue;
let hit=-1;for(const f of faces){
const v=((y-f.ay)*f.dz-(z-f.az)*f.dy)/f.det,w=(f.by*(z-f.az)-f.bz*(y-f.ay))/f.det,u=1-v-w;
if(Math.min(u,v,w)<-.0001)continue;
hit=Math.max(hit,side*(P.getX(f.ids[0])*u+P.getX(f.ids[1])*v+P.getX(f.ids[2])*w));
}
if(hit>.60&&x>hit-.003){p.setX(i,side*(hit-.003));recessed++}
}
for(const [key,size,value] of [['aExt',1,1],['aTop',1,0],['aDent98',2,0],['color',3,1]])
a.setAttribute(key,new THREE.BufferAttribute(new Float32Array(P.count*size).fill(value),size));
for(let i=0;i<P.count;i++)a.attributes.uv.setXY(i,...c.def.kitUV);
a.setAttribute('aRest72',P.clone());a.setAttribute('aRestNormal186',n.clone());
m.material=[gm.material,m.material[1]];P.needsUpdate=n.needsUpdate=true;
a.computeBoundingSphere();a.computeBoundingBox();a.userData.r34Seat211=recessed;
}
p.needsUpdate=true;g.computeBoundingSphere();g.computeBoundingBox();gm.userData.orig.set(p.array);gm.userData.origNor.set(g.attributes.normal.array);
if(g.attributes.aRest72)g.attributes.aRest72.needsUpdate=true;
if(g.attributes.aRestNormal186){g.attributes.aRestNormal186.array.set(g.attributes.normal.array);g.attributes.aRestNormal186.needsUpdate=true}
}
function r34Flank211(d){return `
 float flankWeight22=paintW*(1.-smoothstep(.06,.57,dmgW))*smoothstep(.36,.712,abs(vON.x))
 *smoothstep(.61,.74,abs(vOP.x))*smoothstep(.214,.342,vOP.y)*(1.-smoothstep(.91,1.045,vOP.y))
 *(1.-smoothstep(1.50,1.91,abs(vOP.z)));
 vec3 guide22=normal,bend25=vec3(0.);
 float quarter22=paintW*(1.-smoothstep(.05,.52,dmgW))*smoothstep(.23,.40,abs(vOP.x))*smoothstep(.31,.43,vOP.y)
  *(1.-smoothstep(.83,.946,vOP.y))*smoothstep(.49,.85,-vON.z)
  *smoothstep(${(d.L*.5-.52).toFixed(4)},${(d.L*.5-.24).toFixed(4)},-vOP.z);
 float qx22=abs(vOP.x),qy22=vOP.y-.617;
 vec3 rearGuide22=normalize(basis22*vec3(vOP.x*(.52+6.6*pow(qx22,4.)),.82*qy22+.20*smoothstep(-.043,.075,qy22),-1.));
 normal=normalize(mix(normal,rearGuide22,.72*quarter22));geometryNormal=normal;
`;}
