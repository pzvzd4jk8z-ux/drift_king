
const COWL222={
supra:[.086,.072,.022,.036],
r34:[.079,.054,.020,.034],
sx180:[.068,.047,.020,.033],
s15:[0,0,0,.026],chaser:[0,0,0,.032],rx7:[0,0,0,.031],
ae86:[0,0,0,.040],s2000:[0,0,0,.027]
};
const cwClamp222=(x,a,b)=>Math.max(a,Math.min(b,x));
function cwSm222(a,b,x){const t=cwClamp222((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function cwLerp222(a,b,t){return a+(b-a)*t}
function cowlSpan222(poly){return Math.max(...poly.map(q=>Math.abs(q[0])))*.01-.012-.025}
function cowlWidth222(spec,x,span){const t=Math.abs(x)/span;return cwLerp222(spec[0],spec[1],t*t)*(1-cwSm222(.91,1,t)*.86)}
function cowlPolyEdge222(poly,x){const X=x*100;let z=-Infinity;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];if((a[0]<=X&&b[0]>X)||(b[0]<=X&&a[0]>X))z=Math.max(z,a[1]+(b[1]-a[1])*(X-a[0])/(b[0]-a[0]))}return z*.01}
function cowlPaneEdge222(P,N,x){const first=P.count-N;let z=-Infinity,y=0;
for(let i=0;i<N;i++){const a=first+i,b=first+(i+1)%N,ax=P.getX(a),bx=P.getX(b);if((ax<=x&&bx>x)||(bx<=x&&ax>x)){const t=(x-ax)/(bx-ax),q=cwLerp222(P.getZ(a),P.getZ(b),t);if(q>z){z=q;y=cwLerp222(P.getY(a),P.getY(b),t)}}}
return {x,y,z};
}
function cowlMedian222(a){a=a.filter(Number.isFinite).sort((a,b)=>a-b);return a.length?a[a.length>>1]:NaN}
function cowlSmoothField222(a){let b=a.map((v,i)=>cowlMedian222(a.slice(Math.max(0,i-2),i+3)));for(let k=0;k<2;k++)b=b.map((v,i)=>(b[Math.max(0,i-2)]+2*b[Math.max(0,i-1)]+3*v+2*b[Math.min(b.length-1,i+1)]+b[Math.min(b.length-1,i+2)])/9);return b}
function bindCowl222(sh,material,id){if(id&&!COWL222[id]?.[0])return;sh.uniforms.uCowlReady222=material.userData.cowlReady222||(material.userData.cowlReady222={value:0});sh.fragmentShader='uniform float uCowlReady222;\n'+sh.fragmentShader;}
function frontCowlMask222(d,cfg,loopsFn){
const s=COWL222[d.id];if(!s)return '';
const poly=loopsFn(cfg)[0].poly,span=cowlSpan222(poly),f=x=>x.toFixed(5),N=18,calcSpan=s[0]?span+.023:span;
const rows=Array.from({length:N+1},(_,i)=>[calcSpan*i/N,cowlPolyEdge222(poly,calcSpan*i/N)]);
let curve=f(rows[0][1]);for(let i=1;i<rows.length;i++)curve=`mix(${curve},${f(rows[i][1])},clamp((ax6-${f(rows[i-1][0])})/${f(rows[i][0]-rows[i-1][0])},0.,1.))`;
const gate=`if(ax6<${f(calcSpan)}&&vOP.z>${f(Math.min(...rows.map(q=>q[1]))-.020)}&&vOP.z<${f(Math.max(...rows.map(q=>q[1]))+.155)}&&vOP.y>.75){
    float lowerGlass222=${curve};
    float lowerY222=sectionY(faceF,curveFR.xy,lowerGlass222*100.,cm.x)*.01;
    float toCowl222=vOP.z-lowerGlass222;
 `;
if(!s[0])return gate+`
    // Preserve native wipers and the existing stamped hood. The actual
    // shallow central recess, below the pane, is matte charcoal, not paint.
    if(toCowl222>.007&&toCowl222<${f(s[3])}&&vOP.y>lowerY222-.055&&vOP.y<lowerY222-.007&&frontDist<9.5&&vON.y>.25&&nativeCov<.46)fitBdr=1.;
    }
 `;
return gate+`
    float cowlAcross222=clamp(ax6/${f(span)},0.,1.);
    float cowlWidth222=mix(${f(s[0])},${f(s[1])},cowlAcross222*cowlAcross222)*(1.-.86*smoothstep(.91,1.,cowlAcross222));
    // Remove only the obsolete folded scan directly UNDER the new physical
    // louver. The separate pane, narrow seated gasket, hood and pillars
    // remain in their exact existing positions and receive normal paint.
    if(uCowlReady222>.5&&ax6<${f(span)}&&toCowl222>.003&&toCowl222<cowlWidth222-.002&&vOP.y>lowerY222-.135&&vOP.y<lowerY222+.065)discard;
    // Isolated black scan flags that cross INTO the true separate pane at
    // its lower edge (independent of their face normal). The genuine narrow
    // rubber is outside this exact high-confidence aperture.
    if(uCowlReady222>.5&&toCowl222<-.007&&toCowl222>-.145&&vOP.y>lowerY222-.065&&vOP.y<lowerY222+.17&&texture2D(openingMap,clamp(fUV/1024.,0.,1.)).r>.94)discard;
    // R34's photographed black fold is also raised 10–20mm just atop
    // the true lower glass line itself. The separate narrow seal and
    // physical tray now occupy this seam; remove only old raised flags.
    if(uCowlReady222>.5&&ax6<${f(span)}&&toCowl222>-.013&&toCowl222<.013&&vOP.y>lowerY222-.025&&vOP.y<lowerY222+.060&&(fitBdr>.20||vOP.y>lowerY222+.008||texture2D(openingMap,clamp(fUV/1024.,0.,1.)).r>.55))discard;
    // The old baked strip extends onto the near side of the hood. This
    // narrow actual outward-facing shoulder is painted, not metallic grey.
    if(uCowlReady222>.5&&ax6<${f(span-.008)}&&toCowl222>cowlWidth222+.012&&toCowl222<cowlWidth222+.042&&vOP.y>lowerY222-.100&&vOP.y<lowerY222+.065&&vON.y>.32&&vExt>.25&&nativeCov<.46&&rubber<.47){
      fitBdr=0.;gl=0.;ex=1.;revealPaint=true;sdc.rgb=texture2D(map,kuv).rgb;
    }
    // Cowl corners continue into their existing painted A-post foot. The
    // tray tapers before the pillar; only the leftover broad baked black
    // strip ON the adjacent upward steel is removed.
    if(uCowlReady222>.5&&ax6>${f(span-.026)}&&toCowl222>max(.014,(ax6<${f(span)}?cowlWidth222+.003:0.))&&toCowl222<.104&&vOP.y>lowerY222-.10&&vOP.y<lowerY222+.075&&vON.y>.15&&vExt>.15&&nativeCov<.46&&rubber<.47&&sideCov<.3){
      fitBdr=0.;gl=0.;ex=1.;revealPaint=true;sdc.rgb=texture2D(map,kuv).rgb;
    }
    }
    // A little raw black flap remains just beyond the tapered lower
    // glass corner on some scans. Limit to the actual shallow cowl foot,
    // outside the actual front/side apertures and their high rubber rim.
    if(uCowlReady222>.5&&ax6>${f(span-.008)}&&ax6<${f(span+.066)}&&vOP.z>${f(cowlPolyEdge222(poly,span+.022)-.034)}&&vOP.z<${f(cowlPolyEdge222(poly,0)+.023)}&&vOP.y>.86&&vOP.y<1.10&&vON.y>.13&&vExt>.12&&nativeCov<.46&&sideCov<.3){
      vec4 foot222=texture2D(openingMap,clamp(fUV/1024.,0.,1.));
      if(foot222.r<.25){fitBdr=0.;gl=0.;ex=1.;revealPaint=true;sdc.rgb=texture2D(map,kuv).rgb;fm.b=0.;rubber=smoothstep(.35,.68,max(fm.a,max(sm.b,sm.a)));}
    }
 `;
}
function fitCowl222(id,gm,group,cfg,loopsFn,surfaceFn,colorFn){
const sp=COWL222[id];if(!sp||!sp[0]||!gm?.geometry?.index)return null;
const pane=group.getObjectByName(id+'-front'),seal=group.getObjectByName(id+'-front-seal'),poly=loopsFn(cfg)[0].poly,N=poly.length;
if(!pane||!seal||pane.geometry.attributes.position.count<N*3+1||seal.geometry.attributes.position.count!==N*5)return null;
const P=pane.geometry.attributes.position,S=seal.geometry.attributes.position,span=cowlSpan222(poly),sample=windowTopSkin220(gm),cols=80,rows=[];
let direct=0,oldFold=0;
for(let i=0;i<=cols;i++){
const x=span*(2*i/cols-1),e=cowlPaneEdge222(P,N,x),z=cowlPolyEdge222(poly,x),w=cowlWidth222(sp,x,span);
if(!Number.isFinite(e.y)||!Number.isFinite(e.z)||!Number.isFinite(z))return null;
const near=sample(x,z+w+.004,e.y-.008),hood=sample(x,z+w+.018,e.y-.009),ahead=sample(x,z+w+.038,e.y-.010);
const old=sample(x,z+.018,e.y),low=sample(x,z+.042,e.y-.025);
const yy=near&&near.err<.095?near.y:hood&&hood.err<.095?hood.y:NaN;
if(Number.isFinite(yy))direct++;
if(old&&low)oldFold=Math.max(oldFold,Math.abs(old.y-low.y));
rows.push({x,e,z,w,hood:Number.isFinite(yy)?yy:e.y-.012,raw:yy,ahead:ahead&&ahead.err<.095?ahead.y:NaN});
}
if(direct<cols*.80)return null;
const yH=cowlSmoothField222(rows.map(a=>a.hood)),yE=cowlSmoothField222(rows.map(a=>a.e.y)),cols2=cols+1;
rows.forEach((a,i)=>{a.yH=Math.min(yH[i],Number.isFinite(a.raw)?a.raw+.001:yH[i]);a.yE=yE[i]});
const shape=(a,t)=>{
const z=a.z+cwLerp222(-.003,a.w+.008,t),y0=a.e.y-.005,y1=a.yH-.005;
const depth=sp[2]*Math.min(1,a.w/(sp[0]*.63)),curve=Math.sin(t*Math.PI)*depth;
return new THREE.Vector3(a.x,cwLerp222(y0,y1,cwSm222(0,1,t))-curve,z);
};
const vertex=[],idx=[],uv=[],R=6;
for(let i=0;i<cols2;i++){
const a=rows[i];for(let j=0;j<=R;j++){const v=shape(a,j/R);vertex.push(...v.toArray());uv.push(i/cols,j/R);if(i&&j){const q=i*(R+1)+j;idx.push(q-R-2,q-R-1,q,q-R-2,q,q-1)}}
}
const trayG=new THREE.BufferGeometry();trayG.setAttribute('position',new THREE.Float32BufferAttribute(vertex,3));trayG.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));trayG.setIndex(idx);trayG.computeVertexNormals();
const trayM=new THREE.MeshStandardMaterial({color:colorFn('#1a1d21'),roughness:.94,metalness:0,side:THREE.DoubleSide,envMapIntensity:0});
const tray=new THREE.Mesh(trayG,trayM);tray.name='Factory recessed windshield cowl '+id+' V222';tray.userData.noDmg=true;tray.userData.cowl222={direct,sections:cols2,oldFold,span};group.add(tray);
seal.material=seal.material.clone();seal.material.color.copy(colorFn('#17191c'));seal.material.roughness=.91;seal.material.metalness=0;seal.material.envMapIntensity=0;
const rowAt=x=>{const f=cwClamp222((x/span+1)*cols/2,0,cols),i=Math.min(cols-1,Math.floor(f)),t=f-i;return {x,z:cowlPolyEdge222(poly,x),w:cowlWidth222(sp,x,span),e:cowlPaneEdge222(P,N,x),yH:cwLerp222(rows[i].yH,rows[i+1].yH,t)}};
let changed=0;
for(let i=0;i<N;i++){
const e=P.count-N+i,x=P.getX(e),z=P.getZ(e),y=P.getY(e);
if(Math.abs(x)>span-.007||Math.abs(z-cowlPolyEdge222(poly,x))>.003)continue;
const a=rowAt(x);if(!Number.isFinite(a.e.y))continue;
for(let j=0;j<5;j++){
const k=i*5+j,xx=S.getX(k),zz=S.getZ(k),actual=Math.max(0,zz-z);
const target=j<2?y+(.0002+j*.0011):Math.min(y+.0015,shape(a,cwClamp222((actual+.003)/(a.w+.011),0,1)).y+.0018);
S.setY(k,target);changed++;
}
}
seal.geometry.attributes.position.needsUpdate=true;seal.geometry.computeVertexNormals();seal.geometry.computeBoundingSphere();seal.geometry.computeBoundingBox();const rest=seal.geometry.attributes.aRest93;if(rest){rest.array.set(S.array);rest.needsUpdate=true}
const wp=[],wi=[],wr=5;
function pipe(points,r){const base=wp.length/3,up=new THREE.Vector3(0,1,0);points.forEach((p,i)=>{
const tangent=points[Math.min(points.length-1,i+1)].clone().sub(points[Math.max(0,i-1)]).normalize(),u=tangent.clone().cross(up).normalize(),v=tangent.clone().cross(u).normalize();
for(let j=0;j<wr;j++){const t=2*Math.PI*j/wr,q=p.clone().addScaledVector(u,r*Math.cos(t)).addScaledVector(v,r*Math.sin(t));wp.push(...q.toArray());if(i){const a=base+(i-1)*wr+j,b=base+(i-1)*wr+(j+1)%wr,c=a+wr,d=b+wr;wi.push(a,b,d,a,d,c)}}
});}
const specs={
supra:[[-.51,.045,.045,-.36],[.01,.50,.068,.37]],
r34:[[-.49,.045,.040,-.35],[-.03,.49,.063,.34]],
sx180:[[-.47,.05,.039,-.32],[-.02,.47,.060,.33]]
}[id];
const PI=pane.geometry.index.array;
function paneY(x,z){let y=-Infinity;for(let i=0;i<PI.length;i+=3){const a=PI[i],b=PI[i+1],c=PI[i+2],x0=P.getX(a),z0=P.getZ(a),dx=P.getX(b)-x0,dz=P.getZ(b)-z0,ex=P.getX(c)-x0,ez=P.getZ(c)-z0,det=dx*ez-dz*ex;
if(Math.abs(det)<1e-10)continue;const u=((x-x0)*ez-(z-z0)*ex)/det,v=(dx*(z-z0)-dz*(x-x0))/det;if(Math.min(u,v,1-u-v)<-.000015)continue;y=Math.max(y,P.getY(a)+u*(P.getY(b)-P.getY(a))+v*(P.getY(c)-P.getY(a)))}return y;}
const glassPoint=(x,back)=>{const near=cowlPaneEdge222(P,N,x),zz=near.z-back,yp=paneY(x,zz),nom=surfaceFn(id,0,0,x*100,zz*100).y;return new THREE.Vector3(x,(Number.isFinite(yp)?yp:nom)+.0055,zz)};
for(const [lo,hi,back,pivot] of specs){
const pts=Array.from({length:13},(_,i)=>glassPoint(cwLerp222(lo,hi,i/12),back+.005*Math.sin(i/12*Math.PI)));
pipe(pts,.0024);const a=rowAt(pivot),base=shape(a,.42).add(new THREE.Vector3(0,.006,0)),post=glassPoint(pivot,.003),joint=pts[6].clone();joint.y+=.0015;
const arm=[base,post];for(let i=1;i<=5;i++){const q=post.clone().lerp(joint,i/5),y=paneY(q.x,q.z);if(Number.isFinite(y))q.y=Math.max(q.y,y+.007);arm.push(q)}pipe(arm,.0029);
}
const offset=vertex.length/3;for(let i=0;i<wp.length;i+=3){vertex.push(wp[i],wp[i+1],wp[i+2]);uv.push(wp[i],wp[i+2])}for(const j of wi)idx.push(offset+j);
trayG.setAttribute('position',new THREE.Float32BufferAttribute(vertex,3));trayG.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));trayG.setIndex(idx);trayG.deleteAttribute('normal');trayG.computeVertexNormals();trayG.computeBoundingBox();trayG.computeBoundingSphere();tray.userData.cowl222.wiperTriangles=wi.length/3;tray.userData.cowl222.triangles=idx.length/3;
gm.material.userData.cowlReady222||(gm.material.userData.cowlReady222={value:0});gm.material.userData.cowlReady222.value=1;
return tray.userData.cowl222;
}
const DEMIST222={r34:[.72,.085,.744,.783,1],supra:[.73,.120,.748,.784,1],sx180:[.71,.105,.738,.780,2],s15:[.72,.085,.741,.775,1],chaser:[.70,.115,.745,.789,2],rx7:[.67,.120,.739,.774,1],ae86:[.68,.125,.735,.792,2],s2000:[.65,.105,.753,.792,2]};
function fitDemister222(group,id,point,colorFn){
const m=group.getObjectByName('Recessed windscreen demister apertures '+id),spec=DEMIST222[id];if(!m||!spec)return;
const [hi,lo,v0,v1,count]=spec,ps=[],ix=[],N=18;
for(const side of [-1,1])for(let row=0;row<count;row++){
const from=v0+(v1-v0)*row/count,to=from+(v1-v0)/count*.70,base=ps.length/3;
for(let i=0;i<=N;i++){const t=i/N,u=side*cwLerp222(lo,hi,t),narrow=.20+.80*Math.pow(Math.sin(Math.PI*t),.25),mid=(from+to)*.5;
for(const v of [mid-(to-from)*narrow*.5,mid+(to-from)*narrow*.5]){
const p=point(u,v);p.y+=.0013;ps.push(...p.toArray())
}
if(i){const k=base+i*2;ix.push(k-2,k-1,k,k,k-1,k+1)}
}
}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));g.setIndex(ix);g.computeVertexNormals();m.geometry.dispose();m.geometry=g;
m.material.color.copy(colorFn('#1d2023'));m.material.roughness=.97;m.name='Paired flush OEM demister ducts '+id+' V222';
}
