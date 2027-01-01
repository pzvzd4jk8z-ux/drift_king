
const WINDOW_BODY218={
chaser:[5.5,4.0,.585,.44,.015],s15:[5.2,3.8,.558,.47,.013],
rx7:[4.8,3.8,.565,.47,.012],r34:[4.8,3.8,.585,.45,.012],
supra:[4.6,3.8,.568,.49,.012],sx180:[4.7,3.6,.553,.43,.013],
ae86:[4.0,3.5,.553,.42,0],s2000:[0,3.6,.54,.42,0]
};
function windowSurround218(cfg,k,gl=glazing){
const id=Object.keys(gl).find(id=>gl[id]===cfg),a=WINDOW_BODY218[id];
return a?(k>=2?a[0]:a[1]):k>=2?2.75:2.1;
}
function windowEnamel218(d,cfg=glazing[d.id],loopsFn=windowLoops){
const p=WINDOW_BODY218[d.id];if(!p)return '';
const q=n=>(Math.abs(n)<.000001?0:n).toFixed(5),loops=loopsFn(cfg),sideLoops=s=>loops.filter(l=>l.k>=2&&l.s===s);
const intersections=(poly,y)=>{const a=[];for(let i=0;i<poly.length;i++){const u=poly[i],v=poly[(i+1)%poly.length];if((u[1]<=y)!=(v[1]<=y))a.push(u[0]+(v[0]-u[0])*(y-u[1])/(v[1]-u[1]));}return a;};
const post=sgn=>{
const a=sideLoops(sgn),qa=a.find(l=>l.k===2),da=a.find(l=>l.k===3);if(!qa||!da)return '0.';
const min=Math.max(Math.min(...qa.poly.map(v=>v[1])),Math.min(...da.poly.map(v=>v[1])))+.85,max=Math.min(Math.max(...qa.poly.map(v=>v[1])),Math.max(...da.poly.map(v=>v[1])))-.85;
const secs=Array.from({length:6},(_,i)=>{const y=min+(max-min)*i/5;return[y*.01,Math.max(...intersections(qa.poly,y))*.01,Math.min(...intersections(da.poly,y))*.01]});
const field=j=>{let v=q(secs[0][j]);for(let i=1;i<secs.length;i++)v=`mix(${v},${q(secs[i][j])},smoothstep(${q(secs[i-1][0])},${q(secs[i][0])},Y))`;return v;};
return `(smoothstep(${q(min*.01)},${q(min*.01+.010)},Y)*(1.-smoothstep(${q(max*.01-.008)},${q(max*.01)},Y)))*smoothstep(${field(1)}-.006,${field(1)}+.003,Z)*(1.-smoothstep(${field(2)}-.003,${field(2)}+.006,Z))`;
};
const upperPost=s=>{const a=sideLoops(s),q0=a.find(l=>l.k===2),q1=a.find(l=>l.k===3);if(!q0||!q1||d.id==='sx180')return '0.';
const z0=Math.max(...q0.poly.map(p=>p[0]))*.01,z1=Math.min(...q1.poly.map(p=>p[0]))*.01,y=Math.max(...q0.poly.map(p=>p[1]),...q1.poly.map(p=>p[1]))*.01;
return `smoothstep(${q(z0-.04)},${q(z0-.012)},Z)*(1.-smoothstep(${q(z1+.012)},${q(z1+.045)},Z))*smoothstep(${q(y-.001)},${q(y+.012)},Y)`;};
const extent=s=>{const a=sideLoops(s);if(!a.length)return '0.';const poly=a.flatMap(q=>q.poly),y0=Math.min(...poly.map(q=>q[1]))*.01,y1=Math.max(...poly.map(q=>q[1]))*.01,z0=Math.min(...poly.map(q=>q[0]))*.01,z1=Math.max(...poly.map(q=>q[0]))*.01;
return `smoothstep(${q(y0-.065)},${q(y0-.022)},Y)*(1.-smoothstep(${q(y1+.045)},${q(y1+.100)},Y))*smoothstep(${q(z0-.135)},${q(z0-.027)},Z)*(1.-smoothstep(${q(z1+.027)},${q(z1+.13)},Z))`;};
return `
 vec4 edgeSide218=texture2D(openingMap,clamp(sUV/1024.,0.,1.))
  *step(514.,sUV.x)*step(sUV.x,1021.)*step(76.,cm.y);
 float sideEdge218=max(edgeSide218.b,edgeSide218.a);
 float sideOpen218=max(edgeSide218.r,edgeSide218.g);
 float minSide218=${q(p[2])}-${q(p[3])}*(Y-1.);
 // The roof shoulder has an exterior normal with large Y; admitting it
 // does not imply a painted door card. The actual steel geometry is now
 // fitted in this same rest-coordinate domain.
 float sideShell218=smoothstep(minSide218-.070,minSide218-.006,X)
  *(1.-smoothstep(.795,.835,X))
  *max(smoothstep(.15,.55,vExt),float(gl_FrontFacing)*smoothstep(.18,.50,max(vON.x*sign(vOP.x),vON.y*.92)))
  *max(smoothstep(.01,.29,vON.x*sign(vOP.x)),smoothstep(.12,.48,vON.y));
 float mirror218=smoothstep(.695,.773,X)*(1.-smoothstep(1.015,1.08,Y))*smoothstep(.12,.31,Z);
 sideShell218*=1.-mirror218;
 float wholeSide220=(vOP.x>0.?${extent(1)}:${extent(-1)});
 // Baked source shell occasionally crosses the actual SIDE pane on the
 // lower sill beyond the older generic X cut gate. Remove just this
 // intersection inside the exact opening, well behind the mirror. FD's
 // little aft triangular exterior door handle remains as OEM trim.
 ${cfg.native&&cfg.left&&d.id!=='ae86'?`if(sideOpen218>.58&&sideCov<.5&&X>.44&&X<.825&&Z<.14&&vON.x*sign(vOP.x)>.12${d.id==='rx7'?'&&Z>-.61':''})discard;`:''}
 // Non-native models have a real separate inset pane; the legacy opaque
 // scan did not actually cut its exact contour on the rear quarter and
 // windscreen. Remove only the eligible outer triangle pixels INSIDE the
 // same measured aperture, keeping the complete divider and mirror body.
 ${!cfg.native&&cfg.left?`if(sideOpen218>.54&&X>.425&&X<.815&&(Z<.14||X<.695)&&vON.x*sign(vOP.x)>.10)discard;`:''}
 // R34 has an inward-facing folded scan triangle that sticks through
 // the rear quarter. The independent layer debug confirmed coverage
 // 1.0 at the sliver; discard only those actual interior pane pixels,
 // never the outer antialiased edge or the legitimate black post.
 ${d.id==='r34'?`if(edgeSide218.r>.92&&sideCov>.92&&X>.46&&X<.78&&Z>-.755&&Z<-.56&&Y>.98&&Y<1.265)discard;`:''}
 ${!cfg.native?`if(max(fm.r,fm.g)>.54&&X<.673&&vON.y>.16)discard;`:''}
 float sideSeal220=smoothstep(.47,.80,sideEdge218)*(1.-smoothstep(.08,.47,sideOpen218));
 float bandSide218=max(smoothstep(.018,.15,sideEdge218)*(1.-smoothstep(.27,.48,sideEdge218)),wholeSide220*.92)
  *(1.-smoothstep(.025,.43,sideOpen218))*(1.-sideSeal220);
 float post218=${cfg.left&&d.id!=='rx7'&&d.id!=='ae86'?`(vOP.x>0.?${post(1)}:${post(-1)})`:'0.'}
  *(1.-smoothstep(.08,.43,sideOpen218))*smoothstep(.11,.45,vON.x*sign(vOP.x))*sideShell218;
 // AE86 has a painted body-colour B pillar, unlike modern black sash.
 float endEdge218=max(fm.b,fm.a),endOpen218=max(fm.r,fm.g);
 float endShell218=max(smoothstep(.16,.58,vExt),float(gl_FrontFacing)*smoothstep(.27,.65,vON.y)*.92)*smoothstep(.10,.48,vON.y)
  *(1.-smoothstep(.67,.75,X));
 float bandEnd218=smoothstep(.012,.13,endEdge218)
  *(1.-smoothstep(.27,.48,endEdge218))*(1.-smoothstep(.06,.43,endOpen218));
 // Leave the actual wiper/scuttle recess, not the adjacent A-frame steel.
 float cowl218=step(.0,Z)*(1.-smoothstep(.57,.65,X))
   *(1.-smoothstep(.002,.029,edgeDelta))*smoothstep(-.075,-.025,edgeDelta);
 bandEnd218*=1.-cowl218;
 float shoulder218=max(bandSide218*sideShell218*(1.-post218),bandEnd218*endShell218)
  *(1.-smoothstep(.24,.48,nativeCov))*(1.-rubber);
 // The old baked B mask extended above the actual top of both windows
 // as a black triangular flag. The painted roof bridge is uninterrupted.
 float bridge220=(vOP.x>0.?${upperPost(1)}:${upperPost(-1)})*(1.-smoothstep(.015,.14,sideOpen218))*(1.-smoothstep(.30,.48,sideEdge218))*sideShell218;
 shoulder218=max(shoulder218,bridge220);
 float trim218=clamp(max(post218,rubber*max(sideShell218,endShell218))*(1.-smoothstep(.32,.54,nativeCov))*(1.-bridge220),0.,1.);
 shoulder218*=1.-trim218;
 // Remove old arbitrary broad fitBdr from outer painted steel so the
 // final output-stage hard blackening cannot reintroduce gray ragged rims.
 float solid220=smoothstep(.30,.73,shoulder218);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(pr0s,uBodyCol,uCustOn),shoulder218);
 paintW=mix(paintW,1.,shoulder218);trimM*=1.-solid220;chromeM*=1.-solid220;
 lensM*=1.-solid220;lampGlowF*=1.-solid220;lampGlowR*=1.-solid220;lampGlowA*=1.-solid220;
 fitBdr*=1.-solid220;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.010,.012,.014),trim218);
 trimM=mix(trimM,1.,trim218);chromeM*=1.-trim218;paintW*=1.-trim218;lensM*=1.-trim218;
 fitBdr=max(fitBdr,trim218);
 `;
}
const WINDOW_RUBBER220={s15:[.009,.008,.010,.008],chaser:[.009,.009,.009,.009],rx7:[.008,.009,.010,.009],r34:[.009,.008,.011,.008],supra:[.009,.009,.011,.008],sx180:[.009,.009,.013,.008],ae86:[.013,.011,.015,.013],s2000:[.011,0,0,0]};
function windowSmooth220(a,passes=3){
let b=a.slice(),n=a.length;
for(let k=0;k<passes;k++)b=b.map((x,i)=>(b[(i+n-3)%n]+2*b[(i+n-2)%n]+3*b[(i+n-1)%n]+4*x+3*b[(i+1)%n]+2*b[(i+2)%n]+b[(i+3)%n])/16);
return b;
}
function windowSkin220(gm){
const g=gm.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array,step=.05,bins=[new Map(),new Map()],key=(a,b)=>a*128+b;
for(let t=0;t<I.length;t+=3){
const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,ay=P[a+1],by=P[b+1],cy=P[c+1],az=P[a+2],bz=P[b+2],cz=P[c+2],y0=Math.min(ay,by,cy),y1=Math.max(ay,by,cy),z0=Math.min(az,bz,cz),z1=Math.max(az,bz,cz);
if(y1<.76||y0>1.47||z1<-1.82||z0>1.07)continue;
const den=(by-cy)*(az-cz)+(cz-bz)*(ay-cy);if(Math.abs(den)<1e-10)continue;
for(const s of [-1,1]){
if(Math.min(s*P[a],s*P[b],s*P[c])<.31||Math.max(s*P[a],s*P[b],s*P[c])<.40)continue;
if(Math.max(s*N[a],s*N[b],s*N[c],N[a+1]*.82,N[b+1]*.82,N[c+1]*.82)<.13)continue;
const entry={ids:[a,b,c],den},map=bins[s>0?1:0];
for(let y=Math.floor(y0/step);y<=Math.floor(y1/step);y++)for(let z=Math.floor(z0/step);z<=Math.floor(z1/step);z++){
const k=key(y,z),L=map.get(k);if(L)L.push(entry);else map.set(k,[entry]);
}
}
}
return (s,y,z,near)=>{
const list=bins[s>0?1:0].get(key(Math.floor(y/step),Math.floor(z/step)))||[];let best=null,dd=Infinity;
for(const {ids:[a,b,c],den} of list){
const u=((P[b+1]-P[c+1])*(z-P[c+2])+(P[c+2]-P[b+2])*(y-P[c+1]))/den,v=((P[c+1]-P[a+1])*(z-P[c+2])+(P[a+2]-P[c+2])*(y-P[c+1]))/den,w=1-u-v;
if(Math.min(u,v,w)<-.00015)continue;
const x=s*(P[a]*u+P[b]*v+P[c]*w),nx=s*(N[a]*u+N[b]*v+N[c]*w),ny=N[a+1]*u+N[b+1]*v+N[c+1]*w;
if(x<.35||x>.85||Math.max(nx,ny*.82)<.14)continue;
const d=Math.abs(near-x)+(1-Math.max(nx,ny*.82))*.014;
if(d<dd){dd=d;best={x,ids:[a/3,b/3,c/3],error:Math.abs(near-x)}}
}
return best;
};
}
function windowJunction220(gm,group,loops,rail,id){
const result=new Map();if(id==='sx180')return result;
for(const sign of [-1,1]){
const ls=loops.filter(l=>l.k>=2&&l.s===sign);if(ls.length!==2)continue;
const a=ls.find(l=>l.k===2),b=ls.find(l=>l.k===3);if(!a||!b)continue;
const z0=(Math.max(...a.poly.map(p=>p[0]))+Math.min(...b.poly.map(p=>p[0])))*.005,y0=Math.max(...a.poly.map(p=>p[1]),...b.poly.map(p=>p[1]))*.01;
const base=[];for(const l of ls){const n=id+'-'+['front','back','quarter','door'][l.k]+'_'+sign,p=group.getObjectByName(n)?.geometry.attributes.position;if(!p)continue;
const start=p.count-l.poly.length;for(let i=0;i<l.poly.length;i++)if(Math.abs(l.poly[i][0]*.01-z0)<.24&&l.poly[i][1]*.01>y0-.060)base.push([l.poly[i][0]*.01,l.poly[i][1]*.01,sign*p.getX(start+i)]);
}
if(base.length<5)continue;
const bx=base.reduce((a,b)=>a+b[2],0)/base.length,points=[];
const B=(y,z)=>{const u=(y-y0)/.060,v=(z-z0)/.22;return [1,u,v,u*u,v*v,u*v]};
for(let i=-5;i<=5;i++)for(let j=-3;j<=3;j++){
const z=z0+i*.043,y=y0+j*.017;if(Math.abs(i)<2)continue;
const hit=rail(sign,y,z,bx-.55*(y-y0));if(!hit||hit.error>.083)continue;points.push({basis:B(y,z),x:hit.x});
}
if(points.length<16)continue;
let c=[bx,-.033,0,0,0,0];
for(let pass=0;pass<3;pass++){
const S=Array.from({length:6},()=>Array(7).fill(0));for(const {basis:b,x} of points){const e=Math.abs(b.reduce((a,v,i)=>a+v*c[i],0)-x),w=pass?1/(1+(e/.012)**2):1;for(let i=0;i<6;i++){S[i][6]+=w*b[i]*x;for(let j=0;j<6;j++)S[i][j]+=w*b[i]*b[j]}}
for(let i=0;i<6;i++)S[i][i]+=.0007;
for(let i=0;i<6;i++){let k=i;for(let j=i+1;j<6;j++)if(Math.abs(S[j][i])>Math.abs(S[k][i]))k=j;[S[i],S[k]]=[S[k],S[i]];const q=S[i][i];if(Math.abs(q)<1e-8)continue;for(let j=i;j<7;j++)S[i][j]/=q;for(let a=0;a<6;a++)if(a!==i){const f=S[a][i];for(let j=i;j<7;j++)S[a][j]-=f*S[i][j]}}c=S.map(r=>r[6]);
}
const target=(y,z)=>B(y,z).reduce((a,v,i)=>a+v*c[i],0),weight=(y,z)=>(1-winEdgeSmooth217(.085,.225,Math.abs(z-z0)))*winEdgeSmooth217(y0-.065,y0-.018,y)*(1-winEdgeSmooth217(y0+.035,y0+.072,y))*(id==='s15'?.18+.82*winEdgeSmooth217(y0+.020,y0+.035,y):1);
result.set(sign,{target,weight,z0,y0});
}
return result;
}
function windowJunctionMetal220(gm,shared){
const g=gm.geometry,P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt,moves=new Map(),keys=new Map();let changed=0,maxMove=0;
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),s=Math.sign(x),f=shared.get(s);if(!f||Math.abs(x)<.37||Math.abs(x)>.78)continue;const w=f.weight(y,z);if(w<.01)continue;
const key=Math.round(x*1e5)+':'+Math.round(y*1e5)+':'+Math.round(z*1e5);keys.set(i,key);
const target=f.target(y,z),err=target-Math.abs(x);if(Math.abs(err)>.040||E&&E.getX(i)<.27)continue;
const dy=(f.target(y+.002,z)-f.target(y-.002,z))/.004,dz=(f.target(y,z+.002)-f.target(y,z-.002))/.004,n=new THREE.Vector3(s,-dy,-dz).normalize(),dot=n.x*N.getX(i)+n.y*N.getY(i)+n.z*N.getZ(i);
if(dot<.40)continue;const blend=w*winEdgeSmooth217(.40,.74,dot)*(1-winEdgeSmooth217(.025,.040,Math.abs(err))),delta=winEdgeClamp217(-.014,.014,err)*blend;
if(!moves.has(key)||moves.get(key).w<blend)moves.set(key,{delta,w:blend,n});
}
for(const [i,key] of keys){const q=moves.get(key);if(!q)continue;P.setX(i,P.getX(i)+Math.sign(P.getX(i))*q.delta);if(Math.abs(q.delta)>.00008){changed++;maxMove=Math.max(maxMove,Math.abs(q.delta))}
if(E&&E.getX(i)<.27)continue;const old=new THREE.Vector3(N.getX(i),N.getY(i),N.getZ(i));if(old.dot(q.n)>.4){old.lerp(q.n,q.w*.92).normalize();N.setXYZ(i,old.x,old.y,old.z)}}
return {changed,maxMove};
}
function windowSection220(gm,loop,seal,pane,skin,id,rail,shared){
const {s,k,poly}=loop,n=poly.length,P=pane.geometry.attributes.position,S=seal.geometry.attributes.position,edge=P.count-n;
const mid=[poly.reduce((u,q)=>u+q[0],0)/n,poly.reduce((u,q)=>u+q[1],0)/n],dirs=winEdgeDirs217(poly,()=>mid),base=poly.map((p,i)=>s*P.getX(edge+i)),width=WINDOW_RUBBER220[id][k];
const slope=[],raw=[],hits=[];
for(let i=0;i<n;i++){
const [a,b]=poly[i],[u,v]=dirs[i],samples=[];
for(const off of [.8,1.35,2.0,2.7,3.2]){
const expected=base[i]-.32*v*off*.01,h=rail(s,(b+v*off)*.01,(a+u*off)*.01,expected);
if(!h||h.ids[0]===h.ids[1]||Math.abs(h.x-expected)>.065||h.x<.35||h.x>.85)continue;
samples.push([off*.01,h.x]);
}
if(samples.length<2)for(const off of [-2.,-1.,-.1,.4]){
const h=rail(s,(b+v*off)*.01,(a+u*off)*.01,base[i]);if(h&&h.error<.075)samples.push([off*.01,h.x]);
}
samples.sort((a,b)=>a[0]-b[0]);
let dy=0,intercept=base[i]+.004;
if(samples.length>=2){
const slopes=[];for(let j=0;j<samples.length;j++)for(let m=j+1;m<samples.length;m++)if(samples[m][0]-samples[j][0]>.008)slopes.push((samples[m][1]-samples[j][1])/(samples[m][0]-samples[j][0]));
slopes.sort((a,b)=>a-b);dy=winEdgeClamp217(-.90,.75,slopes[slopes.length>>1]||0);
const vals=samples.map(q=>q[1]-dy*q[0]).sort((a,b)=>a-b);intercept=vals[vals.length>>1];
}else if(samples.length){dy=-.32*v;intercept=samples[0][1]-dy*samples[0][0];}
const w=samples.length>=2?.9:samples.length?.56:0;
slope.push(dy*w+(-.32*v)*(1-w));raw.push(winEdgeClamp217(base[i]-.05,base[i]+.05,intercept*w+(base[i]+.004)*(1-w)));hits.push(samples.length);
}
const median=raw.map((x,i)=>[raw[(i+n-2)%n],raw[(i+n-1)%n],x,raw[(i+1)%n],raw[(i+2)%n]].sort((a,b)=>a-b)[2]);
const field=windowSmooth220(median,3).map((x,i)=>winEdgeClamp217(base[i]-.05,base[i]+.05,x)),m=windowSmooth220(slope,3);
if(shared)for(let i=0;i<n;i++){
const [a,b]=poly[i],[u,v]=dirs[i],z=a*.01,y=b*.01,w=shared.weight(y,z);
if(w<.01)continue;
const target=shared.target(y,z),delta=target-field[i];if(Math.abs(delta)>.05)continue;
field[i]+=winEdgeClamp217(-.017,.017,delta)*w;
const deriv=(shared.target(y+v*.003,z+u*.003)-shared.target(y-v*.003,z-u*.003))/.006;
m[i]=m[i]*(1-w)+winEdgeClamp217(-.90,.75,deriv)*w;
}
const normals=field.map((x,i)=>{
const j=(i+n-1)%n,l=(i+1)%n,da=(poly[l][0]-poly[j][0])*.01,db=(poly[l][1]-poly[j][1])*.01,dx=s*(field[l]-field[j]),[u,v]=dirs[i];
const t=new THREE.Vector3(dx,db,da),o=new THREE.Vector3(s*m[i],v,u),normal=t.cross(o).normalize();if(normal.x*s<0)normal.negate();return normal;
});
let move=0,over=0,direct=0;
for(let i=0;i<n;i++){
const [a,b]=poly[i],[u,v]=dirs[i];
const overlap=.0024,px=field[i]+m[i]*overlap-.0035,old=base[i],delta=winEdgeClamp217(-.045,.045,px-old);
P.setXYZ(edge+i,s*(old+delta),(b+v*overlap*100)*.01,(a+u*overlap*100)*.01);
P.setX(edge-n+i,P.getX(edge-n+i)+s*delta*.48);
if(edge>2*n)P.setX(edge-2*n+i,P.getX(edge-2*n+i)+s*delta*.16);
move=Math.max(move,Math.abs(delta));
const belt=1-winEdgeSmooth217(-.9,-.35,v),w=width*(1-.23*belt);
const rows=[[-.20,-.0033],[.03,.0004],[.42,.0016],[.86,.0006],[1.17,-.0035]];
for(let j=0;j<5;j++){
const [f,h]=rows[j],off=w*f,depth=field[i]+m[i]*off+h;
S.setXYZ(i*5+j,s*depth,(b+v*off*100)*.01,(a+u*off*100)*.01);
}
if(hits[i])direct++;
}
const G=gm.geometry,A=G.attributes.position,N=G.attributes.normal,E=G.attributes.aExt,nearest=winEdgeIndex217(poly,dirs),moves=new Map(),keys=new Map();let changed=0,maxMove=0;
const a0=Math.min(...poly.map(q=>q[0]))-5,a1=Math.max(...poly.map(q=>q[0]))+5,b0=Math.min(...poly.map(q=>q[1]))-5,b1=Math.max(...poly.map(q=>q[1]))+5;
for(let i=0;i<A.count;i++){
const x=s*A.getX(i),y=A.getY(i),z=A.getZ(i),a=z*100,b=y*100;
if(x<.40||x>.80||a<a0||a>a1||b<b0||b>b1)continue;
const hit=nearest(a,b);if(!hit||hit.dist<-.12||hit.dist>4.9)continue;
const key=Math.round(A.getX(i)*1e5)+':'+Math.round(y*1e5)+':'+Math.round(z*1e5);keys.set(i,key);
const j=(hit.i+1)%n,t=hit.t,v=(1-t)*field[hit.i]+t*field[j],slope=(1-t)*m[hit.i]+t*m[j],target=v+slope*hit.dist*.01,err=target-x;
const exterior=Math.max(s*N.getX(i),N.getY(i)*.78),norm=normals[hit.i].clone().lerp(normals[j],t).normalize(),dot=norm.x*N.getX(i)+norm.y*N.getY(i)+norm.z*N.getZ(i);
if(exterior<.17||dot<.36||Math.abs(err)>.052||E&&E.getX(i)<.27)continue;
const span=1-winEdgeSmooth217(1.7,3.9,hit.dist),elig=winEdgeSmooth217(.17,.58,exterior)*(1-winEdgeSmooth217(.033,.052,Math.abs(err)))*winEdgeSmooth217(.36,.79,dot);
const join=1-(shared?.weight(y,z)||0),geomW=span*elig*join;
const upper=winEdgeSmooth217(.15,.65,dirs[hit.i][1]*(1-t)+dirs[j][1]*t),normalW=(1-winEdgeSmooth217(1.95,4.9,hit.dist))*winEdgeSmooth217(.58,.88,dot)*elig*upper*join;
const w=Math.max(geomW,normalW*.9);if(w<.016)continue;
const delta=winEdgeClamp217(-.020,.020,err)*geomW;
if(!moves.has(key)||moves.get(key).w<w)moves.set(key,{delta,w,norm});
}
for(const [i,key] of keys){
const q=moves.get(key);if(!q)continue;
A.setX(i,A.getX(i)+s*q.delta);if(Math.abs(q.delta)>.00008){changed++;maxMove=Math.max(maxMove,Math.abs(q.delta))}
if(E&&E.getX(i)<.27)continue;
const n=q.norm,dot=n.x*N.getX(i)+n.y*N.getY(i)+n.z*N.getZ(i);if(dot<.36)continue;
const w=q.w*.9*winEdgeSmooth217(.36,.70,dot),x=N.getX(i)*(1-w)+n.x*w,y=N.getY(i)*(1-w)+n.y*w,z=N.getZ(i)*(1-w)+n.z*w,l=Math.hypot(x,y,z)||1;
N.setXYZ(i,x/l,y/l,z/l);
}
const Q=pane.geometry.attributes.normal;
if(Q)for(let i=0;i<n;i++){
const n=normals[i],j=edge+i,old=new THREE.Vector3(Q.getX(j),Q.getY(j),Q.getZ(j));old.lerp(n,.42).normalize();Q.setXYZ(j,old.x,old.y,old.z);
}
P.needsUpdate=S.needsUpdate=true;if(Q)Q.needsUpdate=true;
for(const o of [pane,seal]){const g=o.geometry,r=g.attributes.aRest93;if(r)r.array.set(g.attributes.position.array),r.needsUpdate=true;else g.setAttribute('aRest93',new THREE.BufferAttribute(g.attributes.position.array.slice(),3));g.computeBoundingBox();g.computeBoundingSphere()}
seal.geometry.computeVertexNormals();
return {changed,maxMove,edgeMove:move,direct,sections:n};
}
function windowTopSkin220(gm){
const g=gm.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array,step=.06,map=new Map(),key=(x,z)=>x*128+z;
for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,ax=P[a],bx=P[b],cx=P[c],az=P[a+2],bz=P[b+2],cz=P[c+2],x0=Math.min(ax,bx,cx),x1=Math.max(ax,bx,cx),z0=Math.min(az,bz,cz),z1=Math.max(az,bz,cz);
if(x0<-.72||x1>.72||z0< -1.90||z1>1.12||Math.max(P[a+1],P[b+1],P[c+1])<.77||Math.max(N[a+1],N[b+1],N[c+1])<.25)continue;
const den=(bx-cx)*(az-cz)+(cz-bz)*(ax-cx);if(Math.abs(den)<1e-10)continue;const e={a,b,c,den};
for(let x=Math.floor(x0/step);x<=Math.floor(x1/step);x++)for(let z=Math.floor(z0/step);z<=Math.floor(z1/step);z++){const k=key(x,z),L=map.get(k);if(L)L.push(e);else map.set(k,[e])}
}
return(x,z,near)=>{let best=null,dd=Infinity;for(const {a,b,c,den} of map.get(key(Math.floor(x/step),Math.floor(z/step)))||[]){
const u=((P[b]-P[c])*(z-P[c+2])+(P[c+2]-P[b+2])*(x-P[c]))/den,v=((P[c]-P[a])*(z-P[c+2])+(P[a+2]-P[c+2])*(x-P[c]))/den,w=1-u-v;if(Math.min(u,v,w)<-.00015)continue;
const y=P[a+1]*u+P[b+1]*v+P[c+1]*w,ny=N[a+1]*u+N[b+1]*v+N[c+1]*w;if(ny<.18||y<.77)continue;const err=Math.abs(y-near),cost=err+(1-ny)*.008;if(cost<dd){best={y,err};dd=cost}
}return best;};
}
function windowInsetEnd220(loop,seal,pane,rail,id){
const {k,poly}=loop,n=poly.length,P=pane.geometry.attributes.position,S=seal.geometry.attributes.position,edge=P.count-n,raw=[],support=[];
for(let i=0;i<n;i++){
const j=i*5+2,x=S.getX(j),z=S.getZ(j),y=S.getY(j),h=rail(x,z,y),v=h&&h.err<.055?winEdgeClamp217(-.022,.012,h.y+.0018-y):NaN;
raw.push(v);support.push(Number.isFinite(v));
}
const fitted=raw.map((x,i)=>{const a=[];for(let j=-2;j<=2;j++){const v=raw[(i+n+j)%n];if(Number.isFinite(v))a.push(v)}a.sort((a,b)=>a-b);return a.length>=2?a[a.length>>1]:0;});
const smooth=windowSmooth220(fitted,2);let maxMove=0;
for(let i=0;i<n;i++){
const shift=winEdgeClamp217(-.022,.012,smooth[i]);if(Math.abs(shift)<.00015)continue;
for(let j=0;j<5;j++)S.setY(i*5+j,S.getY(i*5+j)+shift);
P.setY(edge+i,P.getY(edge+i)+shift*.91);P.setY(edge-n+i,P.getY(edge-n+i)+shift*.42);if(edge>2*n)P.setY(edge-2*n+i,P.getY(edge-2*n+i)+shift*.13);maxMove=Math.max(maxMove,Math.abs(shift));
}
for(const o of [pane,seal]){const g=o.geometry,r=g.attributes.aRest93,p=g.attributes.position;if(r)r.array.set(p.array),r.needsUpdate=true;p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere()}
seal.geometry.computeVertexNormals();return {k,sections:n,direct:support.filter(Boolean).length,maxMove};
}
function finishWindowBody218(id,gm,group,sideOnly,skin,cfg=glazing[id],loopsFn=windowLoops,colorFn=C){
const d=WINDOW_RUBBER220[id];if(!d||!gm||!cfg)return;
const profiles=[],ends=[];let crown=0,allLoops=loopsFn(cfg);
const top=sideOnly?null:windowTopSkin220(gm);
if(top)for(const l of allLoops){if(l.k>=2)continue;const name=id+'-'+['front','back'][l.k],seal=group.getObjectByName(name+'-seal'),pane=group.getObjectByName(name);if(seal&&pane&&seal.geometry.attributes.position.count===l.poly.length*5&&pane.geometry.attributes.position.count>=l.poly.length*3+1)ends.push(windowInsetEnd220(l,seal,pane,top,id))}
if(!allLoops.some(l=>l.k>=2)){gm.userData.windowBody218={fold:0,shoulder:0,crown:0,profiles,ends,join:{changed:0,maxMove:0}};return;}
const rail=windowSkin220(gm),shared=windowJunction220(gm,group,allLoops,rail,id);
for(const loop of allLoops){
if(loop.k<2)continue;
const {s,k}=loop,name=id+'-'+['front','back','quarter','door'][k]+'_'+s,seal=group.getObjectByName(name+'-seal'),pane=group.getObjectByName(name);
if(!seal||!pane||seal.geometry.attributes.position.count!==loop.poly.length*5||pane.geometry.attributes.position.count<loop.poly.length*3+1)continue;
const q=windowSection220(gm,loop,seal,pane,skin,id,rail,shared.get(s));profiles.push({s,k,...q});crown+=q.direct;
seal.material.color.copy(colorFn('#17191c'));seal.material.roughness=.84;seal.material.metalness=.0;seal.material.envMapIntensity=.10;
}
const join=windowJunctionMetal220(gm,shared);if(profiles.length)winEdgeCommit217(gm);
gm.userData.windowBody218={fold:0,shoulder:profiles.reduce((n,q)=>n+q.changed,0)+join.changed,crown,profiles,ends,join};
}
