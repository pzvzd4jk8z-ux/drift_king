
const AE86_BODY211 = (() => {
const sat=x=>Math.max(0,Math.min(1,x)),sm=(a,b,x)=>{const u=sat((x-a)/(b-a));return u*u*(3-2*u)};
const clamp=(a,b,x)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const bell=x=>Math.exp(-x*x);
const sections=[
[.155,.595],[.205,.624],[.245,.662],[.282,.685],[.325,.709],
[.385,.732],[.460,.746],[.525,.752],[.584,.756],[.622,.753],
[.653,.751],[.688,.752],[.730,.750],[.765,.744],[.805,.733],
[.843,.718],[.884,.702],[.928,.677]
];
function curve(y){
let j=0;while(j<sections.length-2&&sections[j+1][0]<y)j++;
const [a,A]=sections[j],[b,B]=sections[j+1],u=sat((y-a)/(b-a));
const [ya,va]=sections[Math.max(0,j-1)],[yb,vb]=sections[Math.min(sections.length-1,j+2)];
const m=(B-va)/(b-ya)*(b-a),n=(vb-A)/(yb-a)*(b-a);
return A+u*(m+u*(3*(B-A)-2*m-n+u*(2*(A-B)+m+n)));
}
function axes(w,d){return [
{z:w?.[0]?.cz??d.a,y:w?.[0]?.cyv??w?.[0]?.cy??d.R,r:(w?.[0]?.rv??d.R)*1.02+.032},
{z:w?.[2]?.cz??d.a-d.wb,y:w?.[2]?.cyv??w?.[2]?.cy??d.R,r:(w?.[2]?.rv??d.R)*1.02+.032}
];}
function side(y,z,ax){
const front=z>(ax[0].z+ax[1].z)/2,a=front?ax[0]:ax[1],dz=z-a.z;
const rr=Math.hypot(y-a.y,dz);
const lip=bell((rr-(a.r+.021))/.050);
const broad=bell(dz/(front?.46:.49))*bell((y-.61)/.25);
const flange=.021*lip*(1-sm(.78,.93,y))+(front?.016:.024)*broad;
const crease=.0038*bell((y-(.672+.004*z))/.022);
const frontTurn=sm(ax[0].z+.43,2.095,z),rearTurn=sm(-ax[1].z+.43,2.10,-z);
const corner=(.078*frontTurn+.106*rearTurn)*(1-sm(.72,.91,y));
const out=frontTurn+rearTurn;
const bumperShoulder=.0088*sm(.42,.64,out)*bell((y-.595)/.048);
const lower=-.006*bell((y-.325)/.041);
const bumperJoint=-.0038*sm(.045,.38,out)*bell((y-(front?.645:.640))/.013);
return curve(y)+flange+crease+lower+bumperShoulder+bumperJoint-corner;
}
function normal(sideSign,y,z,ax,lipD=0){
const h=.0025;
let dy=(side(y-h,z,ax)-side(y+h,z,ax))/(2*h),dz=(side(y,z-h,ax)-side(y,z+h,ax))/(2*h);
const len=Math.hypot(1,dy,dz)||1;
return [sideSign/len,dy/len,dz/len];
}
function body(g,d,w){
if(d?.id!=='ae86')return;
const p=g.attributes.position,n=g.attributes.normal,e=g.attributes.aExt;
const ax=axes(w,d);let changed=0,bumper=0,maxDelta=0;
for(let i=0;i<p.count;i++){
const x=p.getX(i),X=Math.abs(x),s=Math.sign(x),y=p.getY(i),z=p.getZ(i);
if(!s||y<.15||y>.965||X<.585||Math.abs(z)>2.17||e&&e.getX(i)<.4)continue;
const tgt=side(y,z,ax),away=Math.abs(tgt-X);
const fit=sm(.585,.675,X)*sm(.15,.23,y)*(1-sm(.883,.965,y))*
(1-sm(.086,.145,away))*(1-sm(2.07,2.17,Math.abs(z)));
if(fit<.0005)continue;
const delta=clamp(-.068,.068,tgt-X)*fit*.94;
p.setX(i,s*(X+delta));maxDelta=Math.max(maxDelta,Math.abs(delta));
const old=[n.getX(i),n.getY(i),n.getZ(i)];
const aim=normal(s,y,z,ax);
const agree=old[0]*aim[0]+old[1]*aim[1]+old[2]*aim[2];
if(agree>.03){
const blend=fit*sm(.05,.46,agree)*.94;
const nx=mix(old[0],aim[0],blend),ny=mix(old[1],aim[1],blend),nz=mix(old[2],aim[2],blend),L=Math.hypot(nx,ny,nz)||1;
n.setXYZ(i,nx/L,ny/L,nz/L);
}
if(Math.abs(delta)>.0005){changed++;if(Math.abs(z)>1.65&&y<.68)bumper++;}
}
g.userData.ae86Body211={changed,bumper,maxDelta,axes:ax};
p.needsUpdate=n.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
}
function fitArches(car,gm){
const d=car.def,ax=axes(gm.userData.wheels,d),skin=gm.geometry.attributes.position;
if(!car.kit||!gm.userData.wheels)return;
car.kit.traverse(m=>{
const a=m.userData.arch130;if(!a||!m.geometry?.index)return;
const g=m.geometry,P=g.attributes.position,I=g.index.array,N=a.N,M=a.M,row=a.row,s=a.side;
let facing=0,ct=0;
for(let i=0;i<g.groups[0].count;i+=3){const j=I[i],k=I[i+1],l=I[i+2];if(Math.max(j%row,k%row,l%row)>M)continue;
facing+=s*((P.getY(k)-P.getY(j))*(P.getZ(l)-P.getZ(j))-(P.getZ(k)-P.getZ(j))*(P.getY(l)-P.getY(j)));ct++;}
if(facing<0){for(let i=0;i<I.length;i+=3){const k=I[i+1];I[i+1]=I[i+2];I[i+2]=k;}g.index.needsUpdate=true;}
for(let i=0;i<=N;i++){
const k=i*row;
for(let j=0;j<=M;j++){const v=k+j,y=P.getY(v),z=P.getZ(v),t=j/M;
const shape=side(y,z,ax)+.0023+.0027*(1-t)*(1-t);
const old=s*P.getX(v),blend=(1-sm(.55,1,t))*(.45+.50*sm(0,.15,i/N)*(1-sm(.85,1,i/N)));
P.setX(v,s*mix(old,shape,blend));
}
const lip=s*P.getX(k);
P.setX(k+M+1,s*(lip-.017));
P.setX(k+M+2,s*Math.min(s*P.getX(k+M+2),lip-.035));
}
const cell=.04,bins=new Map();
for(let i=0;i<g.groups[0].count;i+=3){
const ids=[I[i],I[i+1],I[i+2]];if(ids.some(v=>v%row>M))continue;
const [j,k,l]=ids,y=P.getY(j),z=P.getZ(j),dy=P.getY(k)-y,dz=P.getZ(k)-z,ey=P.getY(l)-y,ez=P.getZ(l)-z,det=dy*ez-dz*ey;if(Math.abs(det)<1e-10)continue;
for(let by=Math.floor(Math.min(y,y+dy,y+ey)/cell);by<=Math.floor(Math.max(y,y+dy,y+ey)/cell);by++)
for(let bz=Math.floor(Math.min(z,z+dz,z+ez)/cell);bz<=Math.floor(Math.max(z,z+dz,z+ez)/cell);bz++){
const key=by+':'+bz,arr=bins.get(key)||[];arr.push({ids,y,z,dy,dz,ey,ez,det});bins.set(key,arr);
}
}
let recessed=0;
for(let j=0;j<skin.count;j++){
const y=skin.getY(j),z=skin.getZ(j),X=skin.getX(j)*s;if(X<.61)continue;
const bucket=bins.get(Math.floor(y/cell)+':'+Math.floor(z/cell));if(!bucket)continue;
let hit=-1;
for(const f of bucket){const u=((y-f.y)*f.ez-(z-f.z)*f.ey)/f.det,v=(f.dy*(z-f.z)-f.dz*(y-f.y))/f.det,w=1-u-v;
if(Math.min(u,v,w)<-1e-5)continue;
hit=Math.max(hit,s*(P.getX(f.ids[0])*w+P.getX(f.ids[1])*u+P.getX(f.ids[2])*v));
}
if(hit>.60&&X>hit-.003){skin.setX(j,s*(hit-.003));recessed++;}
}
g.computeVertexNormals();const n=g.attributes.normal;
for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const v=i*row+j;n.setXYZ(v,...normal(s,P.getY(v),P.getZ(v),ax));}
n.needsUpdate=P.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
const count=P.count;
for(const [key,size,value] of [['aExt',1,1.32],['aTop',1,0],['aDent98',2,0],['color',3,1]])
g.setAttribute(key,new THREE.BufferAttribute(new Float32Array(count*size).fill(value),size));
for(let i=0;i<count;i++)g.attributes.uv.setXY(i,...d.kitUV);
g.attributes.uv.needsUpdate=true;
g.setAttribute('aRest72',P.clone());g.setAttribute('aRestNormal186',n.clone());
const previous=m.material[0];m.material[0]=gm.material;
if(previous!==gm.material&&previous.vertexColors&&previous!==car.partMat)previous.dispose();
m.userData.ae86Arch211={faces:ct,recessed,flipped:facing<0};
});
const a=gm.geometry.attributes;gm.userData.orig.set(a.position.array);gm.userData.origNor.set(a.normal.array);
if(a.aRest72)a.aRest72.array.set(a.position.array);
if(a.aRestNormal186)a.aRestNormal186.array.set(a.normal.array);
a.position.needsUpdate=true;gm.geometry.computeBoundingSphere();gm.geometry.computeBoundingBox();
}
function trim(car,gm,cust){
if(typeof cabinSkin101!=='function'||!car.kit)return;
const d=car.def,ax=axes(gm.userData.wheels,d),sample=cabinSkin101(gm,d);
const rec=car.cabinFollow101??(car.cabinFollow101=[]);
const bounds=doorBounds102(d,.643);
function strip(s,name,lo,hi,profile,door,wing){
if(hi-lo<.035)return;
const P=[],I=[],A=[],gain=[],uv=[],rows=profile.length,N=Math.max(4,Math.ceil((hi-lo)/.043));
for(let i=0;i<=N;i++){
const t=i/N,z=mix(lo,hi,t),end=sm(0,.084,t)*(1-sm(.916,1,t));
for(let j=0;j<rows;j++){
const [y,offset]=profile[j],hit=sample(s,y,z);
if(!hit||hit.x<.56)return;
P.push(s*(hit.x+mix(-.0015,offset,end)),y,z);A.push(hit);gain.push(1);uv.push(...d.kitUV);
}
}
for(let i=0;i<N;i++)for(let j=0;j<rows-1;j++){
const a=i*rows+j,b=a+rows;
if(s>0)I.push(a,a+1,b,b,a+1,b+1);else I.push(a,b,a+1,b,b+1,a+1);
}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(I);g.computeVertexNormals();
for(const [key,size,value] of [['aExt',1,1.32],['aTop',1,0],['aDent98',2,0],['color',3,1]])g.setAttribute(key,new THREE.BufferAttribute(new Float32Array(P.length/3*size).fill(value),size));
const m=new THREE.Mesh(g,gm.material);m.name=name+' '+(s>0?'L':'R');m.castShadow=true;m.receiveShadow=true;m.userData.ae86Trim211={door,wing,follow:wing<0};m.userData.noDmg=wing<0;
car.kit.add(m);
if(wing<0)rec.push({mesh:m,rest:Float32Array.from(P),anchors:A,gain:Float32Array.from(gain)});
if(door)m.userData.doorTrim122={side:s,door:0};
if(wing>=0&&!car.flares38?.[wing]?.wd)car.flares38?.[wing]?.parts.push(m);
}
for(const s of [-1,1]){
const rub=[[.628,-.001],[.633,.004],[.642,.0075],[.651,.005],[.657,-.001]];
strip(s,'AE86 OEM door rub strip',bounds.lo+.013,bounds.hi-.013,rub,true,-1);
if(!cust?.wide)strip(s,'AE86 quarter rub strip',ax[1].z+.43,bounds.lo-.013,rub,false,s>0?2:3);
if(!cust?.wide)strip(s,'AE86 front wing rub strip',bounds.hi+.013,ax[0].z-.43,rub,false,s>0?0:1);
if(!cust?.skirts)strip(s,'AE86 boxed OEM rocker',ax[1].z+.46,ax[0].z-.46,[[.244,-.001],[.254,.002],[.267,.007],[.278,.009],[.287,.003],[.296,-.002]],false,-1);
}
}
return {body,fitArches,trim,side,normal,axes};
})();
function ae86Body211(g,d,w){AE86_BODY211.body(g,d,w)}
function ae86Kit211(c,gm,cust){AE86_BODY211.fitArches(c,gm);AE86_BODY211.trim(c,gm,cust)}
function ae86Flank211(){return `
  float flankWeight22=paintW*(1.-smoothstep(.055,.43,dmgW))*smoothstep(.58,.72,abs(vON.x))
   *smoothstep(.58,.69,abs(vOP.x))*smoothstep(.18,.28,vOP.y)*(1.-smoothstep(.85,.96,vOP.y))
   *(1.-smoothstep(1.63,2.13,abs(vOP.z)));
  vec3 guide22=normal,rearGuide22=normal,bend25=vec3(0.);
  float quarter22=0.;
  geometryNormal=normal;
`;}
function ae86Panda211(){return `
 // Single factory Panda plane through the wheel covers and actual side stamp.
 // Restrict the material override to metal on the flank, never optics or glass.
 float aeArch211=step(1.2,vExt)*(1.-step(1.5,vExt));
 float aeSide211=step(.51,vExt)*(1.-step(1.2,vExt))*smoothstep(.52,.63,abs(vOP.x))
   *smoothstep(.12,.34,abs(vON.x))*(1.-smoothstep(1.70,1.91,abs(vOP.z)))
   *smoothstep(.18,.24,Y)*(1.-smoothstep(.72,.76,Y))*(1.-smoothstep(.03,.25,max(winMask,fitBdr)));
 float aeMask211=max(aeArch211,aeSide211);
 float aeDark211=max(1.-smoothstep(.572,.579,Y),smoothstep(.623,.629,Y)*(1.-smoothstep(.658,.665,Y)));
 vec3 aeCoat211=mix(pr0s,uBodyCol,uCustOn);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(aeCoat211,vec3(.025,.027,.030),aeDark211),aeMask211);
 paintW=mix(paintW,1.-aeDark211,aeMask211);trimM=mix(trimM,aeDark211*.85,aeMask211);
 lensM*=1.-aeMask211;chromeM*=1.-aeMask211;lampGlowF*=1.-aeMask211;lampGlowR*=1.-aeMask211;lampGlowA*=1.-aeMask211;
 `;}
