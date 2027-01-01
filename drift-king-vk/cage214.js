
function cageEnvelope214(gm,d,glass){
const cell=.055, cfg=glazing[d.id], lo=(cfg.back?.[0][1]??-125)*.01-.10, hi=cfg.front[0][1]*.01+.12;
const grid=()=>new Map(), roof=grid(), sides=[grid(),grid()], panes=[grid(),grid()];
const key=(a,b)=>Math.floor(a/cell)+':'+Math.floor(b/cell);
const add=(map,a,b,c)=>{
const da=b[0]-a[0],db=b[1]-a[1],ea=c[0]-a[0],eb=c[1]-a[1],det=da*eb-db*ea;
if(Math.abs(det)<1e-10)return;
const minA=Math.min(a[0],b[0],c[0]),maxA=Math.max(a[0],b[0],c[0]),minB=Math.min(a[1],b[1],c[1]),maxB=Math.max(a[1],b[1],c[1]);
if(maxB<lo||minB>hi)return;
const f={a,b,c,da,db,ea,eb,det};
for(let i=Math.floor(minA/cell);i<=Math.floor(maxA/cell);i++)for(let j=Math.floor(Math.max(minB,lo)/cell);j<=Math.floor(Math.min(maxB,hi)/cell);j++){
const k=i+':'+j,v=map.get(k);if(v)v.push(f);else map.set(k,[f]);
}
};
function mesh(g,pane=false){
const p=g.attributes.position,I=g.index?.array;if(!p)return;
const E=g.attributes.aExt,arr=p.array;
for(let t=0;t<(I?.length||p.count);t+=3){
const ids=[I?I[t]:t,I?I[t+1]:t+1,I?I[t+2]:t+2];
const q=ids.map(i=>[arr[i*3],arr[i*3+1],arr[i*3+2]]);
const h=Math.max(...q.map(a=>a[1])),l=Math.min(...q.map(a=>a[1]));
if(h<.29||Math.min(...q.map(a=>a[2]))>hi||Math.max(...q.map(a=>a[2]))<lo)continue;
if(!pane&&E&&(E.getX(ids[0])+E.getX(ids[1])+E.getX(ids[2]))/3<.30)continue;
if(l>.68&&Math.max(...q.map(a=>Math.abs(a[0])))<d.W*.47)add(roof,...q.map(a=>[a[0],a[2],a[1]]));
for(const s of [-1,1]){
if(Math.min(...q.map(a=>s*a[0]))<.30||Math.max(...q.map(a=>s*a[0]))>d.W*.515)continue;
add((pane?panes:sides)[s>0?1:0],...q.map(a=>[a[1],a[2],s*a[0]]));
}
}
}
mesh(gm.geometry);
glass?.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.attributes.aPane)mesh(o.geometry,true)});
function sample(map,a,b){
let hit=null;for(const f of map.get(key(a,b))||[]){
const u=((a-f.a[0])*f.eb-(b-f.a[1])*f.ea)/f.det,v=(f.da*(b-f.a[1])-f.db*(a-f.a[0]))/f.det;
if(Math.min(u,v,1-u-v)<-.00015)continue;
const h=f.a[2]*(1-u-v)+f.b[2]*u+f.c[2]*v;if(hit===null||h>hit)hit=h;
}return hit;
}
const side=(s,y,z)=>{const a=sample(sides[s>0?1:0],y,z),b=sample(panes[s>0?1:0],y,z);return a===null?b:b===null?a:Math.min(a,b)};
const roofAt=(x,z)=>sample(roof,x,z);
return {side,roof:roofAt};
}
function buildCage214(car,d,gm,g,tube,mat,wIn,yFloor,yBelt,zSeat,zDash,yRoof){
const V=THREE.Vector3,lerp=(a,b,t)=>a+(b-a)*t,clip=(x,a,b)=>Math.max(a,Math.min(b,x));
const env=cageEnvelope214(gm,d,car.glbGlass),front=screenEdges114(d.id,0),boundary=windowLoops(glazing[d.id])[0].poly;
const cz=zSeat-.29,cw=wIn*.86,oldCH=d.id==='supra'?Math.min(yRoof-.05,1.095):yRoof-.05;
const minValid=a=>{const b=a.filter(x=>x!==null&&Number.isFinite(x));return b.length?Math.min(...b):null};
function clampNode(a,r){
const p=a.clone(),sg=Math.sign(p.x)||1,clear=r+.045;
for(let i=0;i<4;i++){
if(p.y>yBelt+.055&&Math.abs(p.x)>.15){
const t=clip((p.y-yBelt-(d.id==='supra'?.025:.055))/(d.id==='supra'?.125:.22),0,1),h=HEADLINER118[d.id]?.[0]??wIn*.82;
p.x=sg*Math.min(Math.abs(p.x),lerp(wIn,h-.125,t));
}
const x=Math.abs(p.x),samples=[];
if(x>.16){
for(const s of [-1,1])for(const [dy,dz] of [[0,0],[r,0],[-r,0],[0,r],[0,-r]])samples.push(env.side(s,p.y+dy,p.z+dz));
let lim=minValid(samples);
if(lim===null&&p.y>.77){
for(const s of [-1,1])for(const dz of [-.025,0,.025])samples.push(env.side(s,p.y-.035,p.z+dz));
lim=minValid(samples);
}
const fallback=p.y>.92?Math.min(wIn*.82,d.W*.28):wIn;
p.x=sg*Math.max(.065,Math.min(x,(lim===null?fallback:lim)-clear));
}
const tops=[];
for(const dx of [-r,0,r])for(const dz of [-r,0,r]){
const x=Math.abs(p.x+dx),z=p.z+dz;
tops.push(env.roof(x,z),env.roof(-x,z));
}
const top=minValid(tops);
if(top!==null)p.y=Math.min(p.y,top-clear);
else if(p.y>yBelt+.03){
p.x*=.86;p.y=Math.min(p.y,oldCH-.095);
}
}
return p;
}
const records=[],start=g.children.length;
const node=(x,y,z,r=.020)=>clampNode(new V(x,y,z),r);
function rod(a,b,r,depth=0){
let worst=.004,q=null;
for(let j=1;j<8;j++){
const mid=a.clone().lerp(b,j/8),p=clampNode(mid,r),delta=p.distanceTo(mid);
if(delta>worst){worst=delta;q=p;}
}
if(depth<3&&q&&a.distanceTo(b)>.12){rod(a,q,r,depth+1);rod(q,b,r,depth+1);return}
const m=tube(a,b,r,mat);if(m){m.name='Fitted competition cage '+d.id;m.userData.cage214=true;records.push({a:a.toArray(),b:b.toArray(),r});}
}
const L0=node(-cw,yFloor+.065,cz),R0=node(cw,yFloor+.065,cz);
const capX=Math.min(cw*.88,wIn*.76);
const L1=node(-capX,oldCH,cz+.04),R1=node(capX,oldCH,cz+.04);
const y1=Math.min(L1.y,R1.y),x1=Math.min(Math.abs(L1.x),Math.abs(R1.x));L1.set(-x1,y1,L1.z);R1.set(x1,y1,R1.z);
rod(L0,L1,.020);rod(R0,R1,.020);rod(L1,R1,.020);
rod(L1,R0,.018);
rod(node(-cw*.94,yBelt-.05,cz+.01),node(cw*.94,yBelt-.05,cz+.01),.018);
const zr2=Math.max(d.win.z0+.15,cz-.55),yr2=yBelt+.01;
rod(L1,node(-cw*.74,yr2,zr2,.018),.018);rod(R1,node(cw*.74,yr2,zr2,.018),.018);
for(const [sg,back] of [[-1,L1],[1,R1]]){
const z0=front.high.z+.045,z1=front.low.z-.09,pts=[];
for(let j=0;j<=4;j++){
const z=lerp(z0,z1,j/4),stations=[];
for(let i=0;i<boundary.length;i++){
const a=boundary[i],b=boundary[(i+1)%boundary.length],zz=z*100;
if((a[1]<=zz&&b[1]>zz)||(b[1]<=zz&&a[1]>zz))stations.push(lerp(a[0],b[0],(zz-a[1])/(b[1]-a[1])));
}
const xx=stations.length?Math.max(...stations.map(Math.abs))*.01:wIn;
const x=clip(Math.min(xx-.064,wIn*.955),.285,.60);
const p=surface(d.id,0,0,sg*x*100,z*100);
pts.push(node(sg*x,p.y-.057,z-.034,.016));
}
const roofN=node(sg*Math.min(Math.abs(back.x),Math.abs(pts[0].x)),Math.min(back.y,pts[0].y+.032),pts[0].z-.11,.016);
rod(back,roofN,.016);rod(roofN,pts[0],.016);
for(let k=1;k<pts.length;k++)rod(pts[k-1],pts[k],.016);
const base=node(sg*(wIn+.015),yFloor+.065,zDash-.035,.017);
rod(pts.at(-1),base,.017);
rod(base,node(sg*(wIn+.006),yFloor+.105,cz,.017),.017);
}
if(typeof mergeDash114==='function'){
mergeDash114(g,start);
for(const m of g.children.slice(start)){m.name='Fitted competition cage '+d.id;m.userData.cage214=true;}
}
car.cage214={bars:records};
return records;
}
function fitNeoCage214(root){
root.traverse(o=>{
if(!o.isMesh||!o.geometry?.attributes.position||!/roll[-_ ]?bar.*graphite/i.test(o.name))return;
const g=o.geometry,p=g.attributes.position;
if(g.userData.cage214)return;
for(let i=0;i<p.count;i++){
const y=p.getY(i),t=Math.max(0,Math.min(1,(y-.72)/.39));
p.setY(i,y-.038*t*t*(3-2*t));
}
g.userData.cage214=true;p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
});
}
