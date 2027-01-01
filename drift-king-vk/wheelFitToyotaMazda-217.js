
const TMFIT217=(()=>{
const T={rx7:[.730,.730],supra:[.760,.7625],chaser:[.7425,.745],ae86:[.6775,.6725]},
sizes={rx7:[[225,50,16],[225,50,16]],supra:[[235,45,17],[255,40,17]],chaser:[[205,55,16],[225,50,16]],ae86:[[185,60,14],[185,60,14]]};
const sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
function spec(id,q){const s=sizes[id]?.[q<2?0:1];if(!s)return null;return {R:s[2]*.0254/2+s[0]*s[1]*.00001,hw:s[0]*.0005,xc:T[id][q<2?0:1]}}
function point(x,y,z,plan,liner=false){
const a=plan[Math.abs(z-plan[0].z)<Math.abs(z-plan[2].z)?(x>=0?0:1):(x>=0?2:3)],u=y-a.cy,v=z-a.z,r=Math.hypot(u,v);
const w=(liner?1:sm(.48,.65,Math.abs(x)))*(1-sm(a.ri+.006,a.ri+.26,r));
if(w<.00001)return [x,y,z];const f=(a.newRi/a.ri-1)*w;
return [x,y+(a.R-a.cy)*w+u*f,z+v*f];
}
function morph(g,plan,liner=false){
const P=g.attributes.position,N=g.attributes.normal;let changed=0,maxMove=0;
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if((!liner&&Math.abs(x)<.48)||y<.08||y>1.10)continue;
const a=point(x,y,z,plan,liner);if(Math.abs(a[1]-y)+Math.abs(a[2]-z)<1e-6)continue;
P.setXYZ(i,...a);changed++;maxMove=Math.max(maxMove,Math.hypot(a[1]-y,a[2]-z));
if(N){const h=.0005,dx=point(x+h,y,z,plan,liner),dy=point(x,y+h,z,plan,liner),dz=point(x,y,z+h,plan,liner),
b=(dx[1]-a[1])/h,c=(dx[2]-a[2])/h,d=(dy[1]-a[1])/h,e=(dz[1]-a[1])/h,f=(dy[2]-a[2])/h,k=(dz[2]-a[2])/h,
nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i),xx=(d*k-e*f)*nx+(e*c-b*k)*ny+(b*f-d*c)*nz,yy=k*ny-f*nz,zz=-e*ny+d*nz,l=Math.hypot(xx,yy,zz)||1;
N.setXYZ(i,xx/l,yy/l,zz/l)}
}
P.needsUpdate=true;if(N)N.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
if(g.attributes.aRest72){g.attributes.aRest72.array.set(P.array);g.attributes.aRest72.needsUpdate=true}if(N&&g.attributes.aRestNormal186){g.attributes.aRestNormal186.array.set(N.array);g.attributes.aRestNormal186.needsUpdate=true}
g.userData.wheelMorph217={changed,maxMove};return g.userData.wheelMorph217;
}
function fit(gm,d,cust){
if(!T[d.id]||!gm?.userData.wheels?.every(Boolean))return;
const original=gm.userData.wheels,recipe=d.id==='rx7'&&!!gm.geometry.userData.rx7Fender160;
const plan=original.map((w,q)=>{const {R,hw,xc}=spec(d.id,q),cy=w.cyv??w.cy,ri=(w.rv||w.r)*1.02+(recipe?.038:.032);return {R,hw,xc,cy,z:w.cz,ri,newRi:R+.032}});
gm.userData.wheelFit217={original:original.map(w=>({...w})),plan};
gm.userData.wheels=original.map((w,q)=>{const p=plan[q],v={...w,xc:p.xc,hw:p.hw,rv:p.R/1.02,cyv:p.R};
if(d.id==='rx7'&&recipe){v.cy=p.R;v.r=p.R+.013;v.cx=0;v.ex=.024}return v});
if(d.id==='rx7'&&recipe&&!gm.geometry.userData.rx7Fender160.archFit220){morph(gm.geometry,plan);gm.userData.orig.set(gm.geometry.attributes.position.array);gm.userData.origNor.set(gm.geometry.attributes.normal.array)}
return gm.userData.wheelFit217;
}
function covers(car,gm,cust){
if(car?.def.id!=='rx7'||!gm?.geometry.userData.rx7Fender160)return;
const plan=gm.userData.wheelFit217?.plan;if(!plan||!car.kit)return;
car.kit.traverse(o=>{const a=o.userData.arch160;if(!a||!o.geometry)return;const p=plan[a.q];if(!gm.geometry.userData.rx7Fender160.archFit220)morph(o.geometry,plan,true);a.cy=p.R;a.cz=p.z;a.ri=p.newRi;a.tyre=p.R});
}
return {spec,point,morph,fit,covers}
})();
function tmWheelFit217(gm,d,cust){return TMFIT217.fit(gm,d,cust)}
function tmWheelCovers217(car,gm,cust){return TMFIT217.covers(car,gm,cust)}
