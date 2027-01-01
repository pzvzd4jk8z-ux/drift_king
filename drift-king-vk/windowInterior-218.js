
function windowInteriorEdge218(car,d,s,z,cfg=glazing[d.id],loopsFn=windowLoops){
if(!car?.glbGlass||d.conv)return null;
if(!cfg?.left)return null;
const cache=car.windowInteriorEdges218??=new Map();
let edges=cache.get(s);
if(!edges){
edges=[];
for(const l of loopsFn(cfg)){
if(l.k<2||l.s!==s)continue;
const name=d.id+'-'+['front','back','quarter','door'][l.k]+'_'+s;
const p=car.glbGlass.getObjectByName(name)?.geometry?.attributes.position,N=l.poly.length;
if(!p||p.count<N+1)continue;
const start=p.count-N;
for(let i=0;i<N;i++){
const a=start+i,b=start+(i+1)%N,az=p.getZ(a),bz=p.getZ(b);
edges.push([s*p.getX(a),p.getY(a),az,s*p.getX(b),p.getY(b),bz]);
}
}
cache.set(s,edges);
}
let best=null,near=null;
for(const [ax,ay,az,bx,by,bz] of edges){
if(Math.abs(bz-az)>1e-8&&z>=Math.min(az,bz)&&z<=Math.max(az,bz)){
const t=(z-az)/(bz-az),y=ay+(by-ay)*t,x=ax+(bx-ax)*t;
if(!best||y<best.y)best={x,y,dz:0};
}else{
for(const [x,y,z0] of [[ax,ay,az],[bx,by,bz]]){
const dz=Math.abs(z-z0);
if(dz<.035&&(!near||dz<near.dz-1e-5||Math.abs(dz-near.dz)<1e-5&&y<near.y))near={x,y,dz};
}
}
}
if(best&&best.x>.35&&best.x<.82)return best;
if(near&&near.x>.35&&near.x<.82)return near;
return null;
}
function windowInteriorLimit218(car,d,side,z,x0,rimX,edgeY,cfg=glazing[d.id],loopsFn=windowLoops){
const w=windowInteriorEdge218(car,d,side,z,cfg,loopsFn);
if(!w||Math.abs(w.y-edgeY)>.09)return rimX;
const limit=Math.max(x0+.010,w.x-.0085);
const f=1-Math.max(0,Math.min(1,w.dz/.035));
return rimX+(Math.min(rimX,limit)-rimX)*f;
}
