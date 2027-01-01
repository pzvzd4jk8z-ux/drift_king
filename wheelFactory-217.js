
const WHEEL_FACTORY217={
s2000:[[205,55,16],[225,50,16]],
s15:[[205,55,16],[205,55,16]],sx180:[[205,60,15],[205,60,15]],
r34:[[245,40,18],[245,40,18]],ae86:[[185,60,14],[185,60,14]],
chaser:[[205,55,16],[225,50,16]],supra:[[235,45,17],[255,40,17]],
rx7:[[225,50,16],[225,50,16]]
};
function wheelVisualSpec217(d,front){
const a=WHEEL_FACTORY217[d.id]?.[front?0:1];if(!a)return null;
const [width,aspect,inch]=a,hw=width*.0005,rim=inch*.0127;
return {hw,rim,R:rim+width*aspect*.00001};
}
function ap1WheelFit217(c,gm){
if(c.def.id!=='s2000'||!c.kit||c.flares38?.some(f=>f?.wd))return;
const sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
const G=gm.geometry,P=G.attributes.position,E=G.attributes.aExt;
let adjusted=0,under=0;
for(const m of c.kit.children){
const u=m.userData.arch130;if(!u)continue;
const g=m.geometry,A=g.attributes.position,N=g.attributes.normal,{q,side,M,row}=u;
const k=gm.userData.wheels[q],front=q<2,cy=k.cyv||k.cy,cz=k.cz,r=(k.rv||k.r)*1.02,ri=r+.032;
for(let i=0;i<=u.N;i++){
const j0=i*row,dy=A.getY(j0)-cy,dz=A.getZ(j0)-cz,ang=Math.atan2(dy,dz),sn=Math.sin(ang),cs=Math.cos(ang);
const upper=sm(-.04,.24,sn);
const innerX=front?.808+.052*Math.pow(Math.max(0,sn),.85)+.010*cs:
.793+.076*Math.pow(Math.max(0,sn),.70)+.012*cs*(1-Math.max(0,sn));
const dx0=(innerX-side*A.getX(j0))*upper,
rr=Math.hypot(dy,dz),dr=(ri-rr)*upper;
for(let j=0;j<=M;j++){
const t=j/M,v=j0+j,w=(1-sm(.03,.94,t))*upper;
A.setXYZ(v,A.getX(v)+side*dx0*(1-sm(0,.92,t)),A.getY(v)+sn*dr*(1-sm(0,.92,t)),A.getZ(v)+cs*dr*(1-sm(0,.92,t)));
if(w>.001)adjusted++;
}
for(const j of [M+1,M+2]){
const v=j0+j;A.setXYZ(v,A.getX(v)+side*dx0,A.getY(v)+sn*dr,A.getZ(v)+cs*dr);
}
}
const du=new THREE.Vector3(),dv=new THREE.Vector3(),aa=new THREE.Vector3(),bb=new THREE.Vector3(),old=new THREE.Vector3();
for(let i=0;i<=u.N;i++){
const j0=i*row,ang=Math.atan2(A.getY(j0)-cy,A.getZ(j0)-cz),upper=sm(-.04,.24,Math.sin(ang));
for(let j=0;j<=M;j++){
const v=j0+j,w=(1-sm(.03,.94,j/M))*upper*.86;if(w<.001)continue;
du.fromBufferAttribute(A,Math.min(u.N,i+1)*row+j).sub(aa.fromBufferAttribute(A,Math.max(0,i-1)*row+j));
dv.fromBufferAttribute(A,j0+Math.min(M,j+1)).sub(bb.fromBufferAttribute(A,j0+Math.max(0,j-1)));
du.cross(dv);if(du.lengthSq()<1e-14)continue;du.normalize();
old.fromBufferAttribute(N,v);if(du.dot(old)<0)du.negate();
old.lerp(du,w).normalize();N.setXYZ(v,old.x,old.y,old.z);
}
}
const part=g.groups.find(x=>x.materialIndex===0),clone=new THREE.BufferGeometry();
clone.setAttribute('position',A);clone.setIndex(new THREE.BufferAttribute(g.index.array.slice(part.start,part.start+part.count),1));
const box=new THREE.Box3().setFromBufferAttribute(A),ray=sideSampler211(clone,side,1,box.min.y-.015,box.max.y+.015,box.min.z-.015,box.max.z+.015,.57);
const moves=new Map(),key=i=>[P.getX(i),P.getY(i),P.getZ(i)].map(x=>Math.round(x*1e5)).join('/');
for(let i=0;i<P.count;i++){
const x=side*P.getX(i),y=P.getY(i),z=P.getZ(i);
if(x<.57||y<cy+.04||y>box.max.y||z<box.min.z||z>box.max.z||E&&E.getX(i)<.37)continue;
const hit=ray(y,z);if(hit===null||x<hit-.003||x-hit>.11)continue;
moves.set(key(i),Math.max(moves.get(key(i))||0,Math.min(.055,x-hit+.003)));
}
for(let i=0;i<P.count;i++){
const x=side*P.getX(i),y=P.getY(i),z=P.getZ(i);
if(x<.57||y<cy+.04||y>box.max.y||z<box.min.z||z>box.max.z)continue;
const d=moves.get(key(i));if(d){P.setX(i,P.getX(i)-side*d);under++;}
}
clone.dispose();A.needsUpdate=N.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();u.ri=ri;u.cy=cy;u.cz=cz;
}
P.needsUpdate=true;G.computeBoundingBox();G.computeBoundingSphere();G.userData.ap1WheelFit217={adjusted,under};
}
