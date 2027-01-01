
const cowlClamp221=(x,a,b)=>Math.max(a,Math.min(b,x));
function cowlSmooth221(a,b,x){const t=cowlClamp221((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function cowlEdge221(geometry){
const P=geometry.attributes.position,I=geometry.index,tri=I?.array||Array.from({length:P.count},(_,i)=>i),xs=P.array;let max=0;
for(let i=0;i<P.count;i++)max=Math.max(max,Math.abs(P.getX(i)));
const at=x=>{
let z=-Infinity,y=0;
for(let i=0;i<tri.length;i+=3)for(let k=0;k<3;k++){
const a=tri[i+k],b=tri[i+(k+1)%3],xa=P.getX(a),xb=P.getX(b);
if(x<Math.min(xa,xb)-1e-8||x>Math.max(xa,xb)+1e-8)continue;
if(Math.abs(xa-xb)<1e-8){for(const j of [a,b])if(P.getZ(j)>z){z=P.getZ(j);y=P.getY(j)}continue}
const t=cowlClamp221((x-xa)/(xb-xa),0,1),q=P.getZ(a)+(P.getZ(b)-P.getZ(a))*t;
if(q>z){z=q;y=P.getY(a)+(P.getY(b)-P.getY(a))*t}
}return {x,y,z};
};
const width=max-.004,N=100,table=Array.from({length:N+1},(_,i)=>at(width*(2*i/N-1)));
const sample=x=>{const f=cowlClamp221((x/width+1)*N/2,0,N),i=Math.min(N-1,Math.floor(f)),t=f-i,a=table[i],b=table[i+1];return {x,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t}};
return {width,sample,table};
}
function cowlCommit221(g){g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere()}
function fitNeoCowl221(root){
let glass,dash;
root.traverse(o=>{if(!o.isMesh)return;const n=o.name||'';
if(/^Glass.*windshield$/i.test(n))glass=o;
if(/^Cabin.*sculptured.*Z33.*dashboard$/i.test(n))dash=o;
});
if(!glass||!dash)return null;
const g=dash.geometry,P=g.attributes.position;
if(P.count!==296)return null;
const e=cowlEdge221(glass.geometry),width=e.width-.008;let maxMove=0;
for(let i=0;i<P.count;i+=8){
const u=P.getX(i)/.68,x0=u*width,side=Math.abs(u),a=e.sample(x0),x1=u*(.68+.56*(width-.68)),b=e.sample(x1);
for(const [j,x,y,z] of [[0,x0,a.y-.010,a.z+.002],[1,x1,Math.max(P.getY(i+1),b.y-.010-.010*(1-side*side)),b.z-.053],[7,x0,P.getY(i+7),a.z-.006]]){
const k=i+j;maxMove=Math.max(maxMove,Math.hypot(x-P.getX(k),y-P.getY(k),z-P.getZ(k)));P.setXYZ(k,x,y,z);
}
const corner=cowlSmooth221(.76,1,side),j=i+2;P.setY(j,P.getY(j)+Math.max(0,a.y-.028-P.getY(j))*corner);
}
cowlCommit221(g);dash.userData.cowl221={maxMove,width,source:'actual lower windshield mesh'};return dash.userData.cowl221;
}
function fitPorscheCowl221(car,staticG){
const glass=car.bodyG.getObjectByName('930 curved front windshield'),dash=staticG.getObjectByName('930 moulded padded dash cap');
if(!glass||!dash)return null;
const g=dash.geometry,P=g.attributes.position;if(P.count!==41*19)return null;
const e=cowlEdge221(glass.geometry),width=e.width-.009;let maxMove=0;
for(let i=0;i<=40;i++)for(let j=0;j<=18;j++){
const k=i*19+j,u=i/40*2-1,v=j/18,f=cowlSmooth221(.57,1,v);
if(!f)continue;
const x=P.getX(k),y=P.getY(k),z=P.getZ(k),edge=e.sample(u*width),nx=x+(u*width-x)*f,ny=y+(edge.y-.008-(.803-.020*u*u+.038))*f,nz=z+(edge.z+.002-(.804-.182*u*u))*f;
maxMove=Math.max(maxMove,Math.hypot(nx-x,ny-y,nz-z));P.setXYZ(k,nx,ny,nz);
}
cowlCommit221(g);
let recessed=0;
const legacy=car.bodyG.getObjectByName('trim__11');
if(legacy){
const lg=legacy.geometry,Q=lg.attributes.position;
for(let i=0;i<Q.count;i++){
const x=Q.getX(i),y=Q.getY(i),z=Q.getZ(i),a=e.sample(x),d=a.z-z;
if(Math.abs(x)>width||d<.010||d>.205||y<a.y-.085||y>a.y+.040)continue;
const f=cowlSmooth221(.010,.028,d)*(1-cowlSmooth221(.14,.205,d))*(1-cowlSmooth221(width-.020,width,Math.abs(x)));
const ny=y-Math.max(0,y-(a.y-.055))*f;
if(y-ny>.0001){Q.setY(i,ny);recessed++}
}cowlCommit221(lg);
}
dash.userData.cowl221={maxMove,width,recessed,source:'actual lower windshield mesh'};return dash.userData.cowl221;
}
const COWL_SEAL221={ae86:.012,s15:.009,sx180:.010,r34:.011,supra:.010,chaser:.011,rx7:.009,s2000:.011};
function fitDashSeal221(group,id){
const m=group.getObjectByName('Dash upper fitted windscreen seal '+id),w=COWL_SEAL221[id];if(!m||!w)return;
const P=m.geometry.attributes.position;
for(let i=0;i+1<P.count;i+=2){
const a=new THREE.Vector3().fromBufferAttribute(P,i),b=new THREE.Vector3().fromBufferAttribute(P,i+1),l=a.distanceTo(b);
if(l>w){a.lerp(b,1-w/l);P.setXYZ(i,a.x,a.y,a.z)}
}
cowlCommit221(m.geometry);m.userData.cowl221=true;
}
const COWL_WIDTH221={ae86:.041,s15:.030,sx180:.034,r34:.036,supra:.035,chaser:.032,rx7:.035,s2000:.029};
function frontCowlMask221(d,cfg,loopsFn){
const poly=loopsFn(cfg)[0].poly,w=COWL_WIDTH221[d.id];if(!w)return '';
const half=Math.max(...poly.map(q=>Math.abs(q[0])))*.01-.012,limit=half-.025,N=10;
const edge=x=>{let z=-Infinity;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],X=x*100;if((a[0]<=X&&b[0]>X)||(b[0]<=X&&a[0]>X))z=Math.max(z,a[1]+(b[1]-a[1])*(X-a[0])/(b[0]-a[0]))}return z*.01};
const f=x=>x.toFixed(5),rows=Array.from({length:N+1},(_,i)=>{const x=limit*i/N;return [x,edge(x)]});
const lo=Math.min(...rows.map(q=>q[1]))-.211,hi=Math.max(...rows.map(q=>q[1]))+.116;
let curve=f(rows[0][1]);for(let i=1;i<rows.length;i++)curve=`mix(${curve},${f(rows[i][1])},clamp((ax6-${f(rows[i-1][0])})/${f(rows[i][0]-rows[i-1][0])},0.,1.))`;
return `
    // V221 normal cowl tray: preserve the real small rubber width but
    // eliminate the old broad hand-authored fitBdr flags on the hood or
    // inside fresh clear glass. Never touch the rear or side apertures.
    // The correction is local to the already flagged lower cowl; avoid
    // texture lookups and sectional arithmetic over all body fragments.
    if(fitBdr>.03&&ax6<${f(limit)}&&vOP.z>${f(lo)}&&vOP.z<${f(hi)}){
    float lowerGlass221=${curve};
    float lowerY221=sectionY(faceF,curveFR.xy,lowerGlass221*100.,cm.x)*.01;
    float toCowl221=vOP.z-lowerGlass221;
    float trueFront221=texture2D(openingMap,clamp(fUV/1024.,0.,1.)).r*step(fUV.x,490.);
    if(ax6<${f(limit)}&&trueFront221>.91&&toCowl221<-.022&&toCowl221>-.21&&vOP.y>lowerY221-.10&&vOP.y<lowerY221+.145&&fitBdr>.45&&(vON.y>.15||!gl_FrontFacing))discard;
    if(ax6<${f(limit)}&&toCowl221>${f(w)}&&toCowl221<.115&&vOP.y>lowerY221-.13&&vOP.y<lowerY221+.06&&frontDist<14.&&vON.y>.22&&vExt>.24&&nativeCov<.46&&rubber<.47&&fitBdr>.03){
      fitBdr=0.;gl=0.;ex=1.;revealPaint=true;sdc.rgb=texture2D(map,kuv).rgb;
    }
    }
 `;
}
function neoCowlWeight221(o,i){return o.userData?.cowl221?[1,.8,.24,0,0,0,0,.76][i%8]:1}
