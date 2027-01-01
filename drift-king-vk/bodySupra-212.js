
function supraSide212(y,z,F=1.3044,R=-1.2456){
const table=[[.17,.758],[.23,.800],[.28,.818],[.34,.822],[.40,.827],[.48,.840],[.56,.853],[.64,.860],[.72,.857],[.80,.847],[.88,.824],[.95,.735],[1.00,.686]];
let i=0;while(i<table.length-2&&y>table[i+1][0])i++;
const [a,A]=table[i],[b,B]=table[i+1],u=Math.max(0,Math.min(1,(y-a)/(b-a))),lo=table[Math.max(0,i-1)],hi=table[Math.min(table.length-1,i+2)];
const m=(B-lo[1])/(b-lo[0])*(b-a),n=(hi[1]-A)/(hi[0]-a)*(b-a);
const base=A+u*(m+u*(3*(B-A)-2*m-n+u*(m+n-2*(B-A))));
const smooth=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
const bell=x=>Math.exp(-x*x);
const crown=smooth(.3,.57,y)*(1-smooth(.79,.94,y));
const f=bell((z-F+.045)/.63),r=bell((z-R-.15)/.70);
const front=f*(.020+.010*crown),rear=r*(.024+.017*crown);
const zs=R+.57,loY=.392+.018*(z-zs),v=(y-loY)/.119,uz=(z-zs+.040*v)/.19;
const scoop=.035*Math.exp(-uz*uz*(uz<0?2.8:.37)-v*v*(.80+.20*v*v));
const rocker=.007*bell((y-.265-.012*z)/.035)*bell((z-.05)/.87);
const tuckF=.13*smooth(F+.08,F+.83,z),tuckR=.10*smooth(-R+.13,-R+.80,-z);
return base+front+rear+rocker-scoop-tuckF-tuckR;
}
function formSupra212(c,meshes,studio=false){
const [F,R]=meshes.find(g=>g.userData.axles4)?.userData.axles4||[c.wheels[0].pivot.position.z,c.wheels[2]?.pivot.position.z??c.wheels[0].pivot.position.z-c.def.wb];
const smooth=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
for(const g of meshes){
if(!g.groups.length)fairUpper08(g,'supra');
const P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt;
const outer=g.groups.length?new Uint8Array(P.count):null;
if(outer)for(const part of g.groups)if(!part.materialIndex)for(let j=part.start;j<part.start+part.count;j++)outer[g.index.getX(j)]=1;
const delta=new Map(),key=(x,y,z)=>`${Math.round(x*50000)}:${Math.round(y*50000)}:${Math.round(z*50000)}`;
let changed=0,maxMove=0;
const weight=(x,y,z,n)=>smooth(.62,.76,Math.abs(x))*smooth(.184,.254,y)*(1-smooth(.855,.965,y))*(1-smooth(1.69,2.025,Math.abs(z)))*smooth(.04,.40,n);
for(let i=0;i<P.count;i++){
if(outer&&!outer[i]||!outer&&E&&E.getX(i)<.37)continue;
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),sg=Math.sign(x),a=Math.abs(x),t=supraSide212(y,z,F,R),nx=N.getX(i)*sg;
if(a<.61||y<.18||y>.97||Math.abs(z)>2.04)continue;
const k=weight(x,y,z,outer?1:nx)*(1-smooth(.055,.105,Math.abs(a-t)));
if(k<=0)continue;
const move=sg*Math.max(-.048,Math.min(.048,t-a))*k;
if(Math.abs(move)<1e-6)continue;
const q=key(x,y,z),prev=delta.get(q);if(!prev||k>prev.k)delta.set(q,{move,k});
}
const e=.002,v=new THREE.Vector3(),old=new THREE.Vector3();
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),s=Math.sign(x),d=delta.get(key(x,y,z));if(!d)continue;
P.setX(i,x+d.move);changed++;maxMove=Math.max(maxMove,Math.abs(d.move));
if(N.getX(i)*s<.06)continue;
const dy=(supraSide212(y-e,z,F,R)-supraSide212(y+e,z,F,R))/(2*e),dz=(supraSide212(y,z-e,F,R)-supraSide212(y,z+e,F,R))/(2*e);
v.set(s,dy,dz).normalize();old.fromBufferAttribute(N,i);if(old.dot(v)>.12){old.lerp(v,d.k*.85).normalize();N.setXYZ(i,old.x,old.y,old.z);}
}
P.needsUpdate=N.needsUpdate=true;g.userData.supra212={changed,maxMove};g.computeBoundingBox();g.computeBoundingSphere();
}
}
function seatSupraArches212(c,skin){
const P=skin.attributes.position,E=skin.attributes.aExt;
const covers=[];c.kit?.traverse(m=>{if(m.userData.arch130)covers.push(m)});
const [F,R]=[c.wheels[0].base?.z??c.wheels[0].pivot.position.z,c.wheels[2].base?.z??c.wheels[2].pivot.position.z];
const eps=.002;
for(const m of covers){
const {side,N,M,row}=m.userData.arch130,g=m.geometry,p=g.attributes.position;
let y0=Infinity,y1=-Infinity,z0=Infinity,z1=-Infinity;
for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
const q=i*row+j,y=p.getY(q),z=p.getZ(q),v=j/M;
p.setX(q,side*(supraSide212(y,z,F,R)+.0018+.003*Math.pow(1-v,2)));
y0=Math.min(y,y0);y1=Math.max(y,y1);z0=Math.min(z,z0);z1=Math.max(z,z1);
}
for(let i=0;i<=N;i++){
const k=i*row,lip=side*p.getX(k);p.setX(k+M+1,side*(lip-.017));p.setX(k+M+2,side*Math.min(side*p.getX(k+M+2),lip-.035));
}
p.needsUpdate=true;g.computeVertexNormals();const norm=g.attributes.normal;
for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
const q=i*row+j,y=p.getY(q),z=p.getZ(q),dy=(supraSide212(y-eps,z,F,R)-supraSide212(y+eps,z,F,R))/(2*eps),dz=(supraSide212(y,z-eps,F,R)-supraSide212(y,z+eps,F,R))/(2*eps),v=new THREE.Vector3(side,dy,dz).normalize();norm.setXYZ(q,v.x,v.y,v.z);
}
norm.needsUpdate=true;g.computeBoundingSphere();g.computeBoundingBox();
const ray=sideSampler211(g,side,1,y0-.01,y1+.01,z0-.01,z1+.01,.60);let recessed=0;
for(let i=0;i<P.count;i++){
const x=P.getX(i)*side,y=P.getY(i),z=P.getZ(i);if(x<.6||y<y0||y>y1||z<z0||z>z1||E&&E.getX(i)<.25)continue;
const hit=ray(y,z);if(hit!==null&&x>hit-.003){P.setX(i,side*(hit-.003));recessed++;}
}
g.userData.seatSupra212=recessed;
}
P.needsUpdate=true;skin.computeBoundingSphere();skin.computeBoundingBox();
}
