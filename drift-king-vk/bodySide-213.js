
function sideFair213(gm,d){
const g=gm.geometry,P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt;
if(!P||!N||!E||!g.index||g.userData.sideFair213||!['s15','sx180','ae86','r34','rx7','supra','s2000','chaser'].includes(d.id))return;
const id=d.id,nissan=id==='s15'||id==='sx180',r34=id==='r34',strong=id==='sx180'||r34;
const [F,R]=g.userData.axles4||[gm.userData.wheels?.[0]?.cz??d.a,gm.userData.wheels?.[2]?.cz??d.a-d.wb];
const W=d.W*.5,step=.022,sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
const limits={s15:[.16,.83],sx180:[.23,.84],r34:[.21,.93],ae86:[.22,.84],rx7:[.24,.80],supra:[.235,.87],s2000:[.22,.83],chaser:[.19,.93]};
const [lo,hi]=limits[id],y0=lo-.07,y1=hi+.07,z0=-d.L*.5+.10,z1=d.L*.5-.10;
const rows=Math.floor((y1-y0)/step)+1,cols=Math.floor((z1-z0)/step)+1;
const at=(i,j)=>i*cols+j;
const prior=nissan&&typeof nissanSide211==='function'?(y,z)=>nissanSide211(id,y,z,F,R):r34&&typeof r34SideWidth211==='function'?(y,z)=>r34SideWidth211(y,z,F,R):()=>0;
let changed=0,normalChanged=0,maxMove=0;
const data=[];for(const side of [-1,1]){
const ray=sideSampler211(g,side,1,y0,y1,z0,z1,W-.24),base=new Float32Array(rows*cols).fill(NaN),res=new Float32Array(rows*cols).fill(NaN);
for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
const y=y0+i*step,z=z0+j*step,hit=ray(y,z);if(hit===null||hit<W-.22||hit>W+.08)continue;
base[at(i,j)]=hit;res[at(i,j)]=hit-prior(y,z);
}
data.push({side,base,res,ray});
}
for(const a of data){
const out=a.base.slice(),conf=new Float32Array(out.length),other=data[a.side===1?0:1];
for(let i=3;i<rows-3;i++)for(let j=4;j<cols-4;j++){
const k=at(i,j),v=a.res[k];if(!Number.isFinite(v))continue;
const local=[];
for(const radius of [2,3,4]){
const l=a.res[at(i,j-radius)],r=a.res[at(i,j+radius)];if(!Number.isFinite(l)||!Number.isFinite(r))continue;
if(Math.abs(l-r)>(strong?.075:.057))continue;
const q=.5*(l+r);if(Math.abs(q-v)>.056)continue;local.push(q);
}
for(const t of [-1,1]){
const l=a.res[at(i+t,j-3)],r=a.res[at(i-t,j+3)];
if(Number.isFinite(l)&&Number.isFinite(r)&&Math.abs(l-r)<.040&&Math.abs(.5*(l+r)-v)<.040)local.push(.5*(l+r));
}
if(local.length<3)continue;
local.sort((a,b)=>a-b);let t=local[local.length>>1];
const mirror=other.res[k];
if(strong&&Number.isFinite(mirror)&&Math.abs(mirror-t)<.022&&Math.abs(mirror-v)>.004)t=.78*t+.22*mirror;
const err=t-v;
const spread=local[local.length-1]-local[0];
const c=(1-sm(.010,.028,spread))*(1-sm(.027,.047,Math.abs(err)));
if(c<.12)continue;
const lim=strong?.018:nissan?.013:.009,corr=Math.max(-lim,Math.min(lim,err))*(strong?.93:.76)*c;
out[k]=a.base[k]+corr;conf[k]=c;
}
a.out=out;a.conf=conf;
}
function sample(buf,y,z){
const fi=(y-y0)/step,fj=(z-z0)/step,i=Math.floor(fi),j=Math.floor(fj),u=fi-i,v=fj-j;
if(i<0||j<0||i+1>=rows||j+1>=cols)return NaN;
const p=[buf[at(i,j)],buf[at(i+1,j)],buf[at(i,j+1)],buf[at(i+1,j+1)]];if(p.some(x=>!Number.isFinite(x)))return NaN;
return (1-u)*(1-v)*p[0]+u*(1-v)*p[1]+(1-u)*v*p[2]+u*v*p[3];
}
const keys=new Array(P.count),moves=new Map();
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),w=Math.abs(x),side=Math.sign(x),nx=N.getX(i)*side;
if(w<W-.24||y<lo||y>hi||Math.abs(z)>d.L*.5-.29)continue;
if(id==='rx7'&&g.userData.rx7Fender160?.archFit220&&(Math.abs(z-F)<.67||Math.abs(z-R)<.67))continue;
const key=Math.round(x*1e5)+':'+Math.round(y*1e5)+':'+Math.round(z*1e5);keys[i]=key;
if(E.getX(i)<.44||nx<.20)continue;
const a=data[side===1?1:0],raw=sample(a.base,y,z),target=sample(a.out,y,z),c=sample(a.conf,y,z);
if(!Number.isFinite(raw)||!Number.isFinite(target)||!(c>.10)||Math.abs(raw-w)>.028)continue;
const dz=z>(R+F)*.5?z-F:z-R,cy=gm.userData.wheels?.[z>(R+F)*.5?0:2]?.cyv??.33,rad=Math.hypot(dz,y-cy);
const axle=gm.userData.wheels?.[z>(R+F)*.5?0:2],opening=(axle?.rv||axle?.r||d.R)+.025;
const edge=sm(opening+.020,opening+.085,rad);
const mask=sm(lo,lo+.055,y)*(1-sm(hi-.060,hi,y))*sm(W-.22,W-.12,w)*sm(.20,.64,nx)*edge*(1-sm(d.L*.5-.51,d.L*.5-.29,Math.abs(z)));
if(mask<.01)continue;
const guard=id==='supra'?1-.8*sm(.36,.60,-z)*(1-sm(.83,1.05,-z))*sm(.26,.4,y)*(1-sm(.54,.67,y)):1;
let corr=target-raw;
if(strong&&Math.abs(raw-w)>.001&&Math.abs(raw-w)<.018&&E.getX(i)>.62){
const exact=a.ray(y,z);
if(exact!==null&&Math.abs(exact-w)<.0025)corr+=Math.max(-.008,Math.min(.008,raw-w))*.78*(1-sm(.010,.018,Math.abs(raw-w)));
}
const sx=side*Math.max(-.018,Math.min(.018,corr))*mask*guard;
const ee=.016,fy=(sample(a.out,y-ee,z)-sample(a.out,y+ee,z))/(2*ee),fz=(sample(a.out,y,z-ee)-sample(a.out,y,z+ee))/(2*ee);
let normal=null;if(Number.isFinite(fy)&&Number.isFinite(fz)&&Math.abs(fy)<2.1&&Math.abs(fz)<1.9){const L=Math.hypot(1,fy,fz);normal=[side/L,fy/L,fz/L]}
const strength=mask*c,entry={sx,normal,strength};if(!moves.has(key)||moves.get(key).strength<strength)moves.set(key,entry);
}
for(let i=0;i<P.count;i++){
const m=moves.get(keys[i]);if(!m)continue;
if(Math.abs(m.sx)>1e-6){P.setX(i,P.getX(i)+m.sx);changed++;maxMove=Math.max(maxMove,Math.abs(m.sx));}
if(!m.normal||Math.sign(P.getX(i))*N.getX(i)<.20||E.getX(i)<.44)continue;
const [x,y,z]=m.normal,nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i),dot=x*nx+y*ny+z*nz;
const t=m.strength*(strong?.75:.50)*sm(.25,.72,dot);if(t<.001)continue;
const a=nx*(1-t)+x*t,b=ny*(1-t)+y*t,c=nz*(1-t)+z*t,L=Math.hypot(a,b,c)||1;
N.setXYZ(i,a/L,b/L,c/L);normalChanged++;
}
P.needsUpdate=N.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
if(gm.userData.orig?.length===P.array.length)gm.userData.orig.set(P.array);
if(gm.userData.origNor?.length===N.array.length)gm.userData.origNor.set(N.array);
if(g.attributes.aRest72){g.attributes.aRest72.array.set(P.array);g.attributes.aRest72.needsUpdate=true;}
if(g.attributes.aRestNormal186){g.attributes.aRestNormal186.array.set(N.array);g.attributes.aRestNormal186.needsUpdate=true;}
g.userData.sideFair213={changed,normalChanged,maxMove};return g.userData.sideFair213;
}
