
function rx7Side212(c,shells){
if(c.def.id!=='rx7'||!shells?.length)return;
const skin=shells[0],Z=skin.userData.axles4||[c.wheels[0].pivot.position.z,c.wheels[2].pivot.position.z];
const [F,R]=Z, sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},bell=x=>Math.exp(-x*x);
function stock(y,z){
const front=bell((z-F)/.51),rear=bell((z-R)/.68),n=Math.max(0,z-F-.12),t=Math.max(0,-z-Math.abs(R)-.20);
const h=.874-.031*z-.49*n*n-.197*t*t+.021*front+.031*rear;
const line=.648-.032*z+.062*bell((z-R)/.53),rad=Math.hypot(z-(z>(F+R)*.5?F:R),y-.34);
const span=sm(.216,.318,y)*sm(.905,.793,y),crown=sm(.29,.50,y)*sm(.58,.47,rad);
const sect=span*(.012*bell((y-line)/.119)-.010*bell((y-line+.155)/.113)*bell(z/.62)+.007*bell((y-.278-.085*z*z)/.069)*bell(z/.73))+crown*.005*bell((rad-.432)/.068);
const v=(y-.474)/.174,u=(z-(.707+.046*v))/.185,groove=(y-(.322+.103*(z+.05)**2))/.070;
const w=.847+sect+.025*front+.044*rear-.22*t*t-.258*n*n-.22*Math.max(0,.62-y)**2-.029*Math.exp(-u*u-v*v*(.75+.25*v*v))-.014*Math.exp(-groove*groove-((z/.76)**4));
const r=.196,Y=y-h+r,soft=.5*(Y+Math.sqrt(Y*Y+.0016));
return w-r+Math.sqrt(Math.max(.00001,r*r-soft*soft));
}
function relief(y,z){
const longitudinal=bell((z-.11)/.66),lead=bell((z-.50)/.29),tail=bell((z+.60)/.49);
const bowlY=.399+.039*(z-.10)+.065*z*z;
const scoop= -.019*longitudinal*bell((y-bowlY)/.119)-.010*lead*bell((y-.456)/.115);
const upper=.009*longitudinal*bell((y-(.644-.035*z))/.105)+.005*tail*bell((y-.663)/.124);
const sill=.011*longitudinal*bell((y-(.263+.028*(z+.17)**2))/.049);
return scoop+upper+sill;
}
function weight(a,y,z){
const rad=Math.min(Math.hypot(y-.34,z-F),Math.hypot(y-.34,z-R));
return sm(.60,.735,a)*sm(.192,.254,y)*sm(.802,.735,y)*sm(R+.42,R+.67,z)*sm(F-.38,F-.62,z)*sm(.49,.65,rad);
}
function target(x,y,z){
const a=Math.abs(x),fit=stock(y,z)+relief(y,z);
const w=weight(a,y,z)*sm(.088,.043,Math.abs(a-stock(y,z)));
return Math.sign(x)*Math.max(-.043,Math.min(.043,fit-a))*w;
}
let total=0,maxMove=0;
for(const g of new Set(shells)){
const p=g.attributes.position,n=g.attributes.normal,e=g.attributes.aExt;
if(!p||!n||g.userData.flank212)continue;
const painted=g.groups.length?new Uint8Array(p.count):null;
if(painted){for(const group of g.groups)if(group.materialIndex===0)for(let i=group.start;i<group.start+group.count;i++)painted[g.index.getX(i)]=1;}
const keys=new Map();let changed=0;
for(let i=0;i<p.count;i++){
if(painted&&!painted[i])continue;if(!painted&&e&&e.getX(i)<.37)continue;
const x=p.getX(i),y=p.getY(i),z=p.getZ(i),s=Math.sign(x);
if(Math.abs(x)<.60||y<=.192||y>=.802||z<=R+.42||z>=F-.38||weight(Math.abs(x),y,z)<=0)continue;const dx=target(x,y,z);if(Math.abs(dx)<1e-6)continue;
const k=[x,y,z].map(v=>Math.round(v*100000)).join(':');keys.set(k,{dx,x,y,z});
}
const v=new THREE.Vector3();
for(let i=0;i<p.count;i++){
const x=p.getX(i),y=p.getY(i),z=p.getZ(i),s=Math.sign(x);
if(Math.abs(x)<.60||y<=.192||y>=.802||z<=R+.42||z>=F-.38)continue;
const k=[x,y,z].map(v=>Math.round(v*100000)).join(':'),m=keys.get(k);
if(!m)continue;
p.setX(i,x+m.dx);
const d=.002,dx=(target(x+d,y,z)-target(x-d,y,z))/(2*d),dy=(target(x,y+d,z)-target(x,y-d,z))/(2*d),dz=(target(x,y,z+d)-target(x,y,z-d))/(2*d);
const nx=n.getX(i)/Math.max(.26,1+dx);v.set(nx,n.getY(i)-nx*dy,n.getZ(i)-nx*dz).normalize();
const mix=weight(Math.abs(x),y,z)*sm(.28,.67,n.getX(i)*s)*.50;
if(mix){const h=(u,t)=>stock(u,t)+relief(u,t),pn=new THREE.Vector3(s,(h(y-d,z)-h(y+d,z))/(2*d),(h(y,z-d)-h(y,z+d))/(2*d)).normalize();v.lerp(pn,mix).normalize();}
n.setXYZ(i,v.x,v.y,v.z);changed++;maxMove=Math.max(maxMove,Math.abs(m.dx));
}
p.needsUpdate=n.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();g.userData.flank212={changed};total+=changed;
}
skin.userData.fdFlank212={changed:total,maxMove};
}
