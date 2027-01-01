function bodyPanels179(c,skin,parent,studio=false,makePaint=c.makePanelPaint){
const T=THREE,id=c.def.id;
const spec={
chaser:[.854,2.38,2.39,.18,.62,.23,.69,.19,.09,[[0,.405,.566,.076,7,.16,1],[.679,.405,.090,.042,5,.26,-1],[.602,.263,.102,.018,5,.12,-3]]],
rx7:[.862,2.166,2.168,.165,.503,.216,.598,.39,.19,[[0,.342,.381,.086,3.45,.31,0],[.604,.343,.128,.081,3.65,.18,0]]],
supra:[.89,2.297,2.296,.198,.60,.218,.702,.29,.12,[[0,.411,.425,.107,3.22,.31,0],[.615,.398,.098,.073,2.82,.29,0]]],
s2000:[.809,2.092,2.105,.196,.575,.241,.694,.31,.18,[[0,.386,.402,.108,3.9,.36,2],[.604,.365,.071,.061,4,.31,0]]]
}[id];if(!spec)return;
const [width,F,R,bf,tf,br,tr,cf,cr,ports]=spec;
const step=(a,b,x)=>{let t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
formLids07(skin,id,studio); if(id==="chaser")nose11(skin,studio);
const body=c.glbMesh.material;
const paint=c.paint179=makePaint({side:T.DoubleSide,map:body.map});
paint.envMap=body.envMap;paint.envMapIntensity=body.envMapIntensity;
paint.userData.uBodyCol=body.userData.uBodyCol;
paint.userData.uFinish86=body.userData.uFinish86;
const coat=paint.onBeforeCompile;
paint.onBeforeCompile=sh=>{
coat(sh);
sh.uniforms.uCustOn=body.userData.uCustOn;
sh.fragmentShader='uniform float uCustOn;\n'+sh.fragmentShader
.replace('float flankWeight22=0.;','float flankWeight22=smoothstep(.625,.772,abs(vOP.x))*(1.-smoothstep(1.63,2.07,abs(vOP.z)));')
.replace('if(uUseMap>0.5)','if(uCustOn<0.5)')
.replace('mix(.212,.267','mix(.215,.272').replace('pM=.48','pM=.50')
.replace('clamp(pM,0.14','clamp(pM,0.12').replace(':.078,',':.074,');
};
paint.customProgramCacheKey=()=> 'bumperBodyFinish06-'+id;
const metal=(color,r=.4,m=.18)=>new T.MeshStandardMaterial({color,roughness:r,metalness:m,side:T.DoubleSide});
const black=metal(0x090d12),dark=metal(0x22272b),bright=metal(0xb9c0c6,.23,.6),amber=metal(0xffaa24,.19),red=metal(0xa30912,.21);
const add=(g,m,name)=>{if(m===paint){
const n=g.attributes.position.count,uv=new Float32Array(n*2);
for(let i=0;i<n;i++)uv.set(c.def.kitUV,2*i);
g.setAttribute('uv',new T.BufferAttribute(uv,2))
}let o=new T.Mesh(g,m);o.name=name;parent.add(o);o.castShadow=true;o.receiveShadow=true;return o};
function surface(name,m,n,k,fn,rev=false){
const pos=[],ix=[];
for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){
pos.push(...fn(i/n,j/k));if(i*j){let a=j*(n+1)+i,b=a-n-1;ix.push(b-1,b,a,a,a-1,b-1)}
}
if(rev)ix.reverse();let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();return add(g,m,name)
}
const handle16 = {
s2000:[[-.493,.813,.097,.033,-.074]],
chaser:[[-.046,.851,.095,.032,-.012],[-.888,.859,.094,.032,-.012]],
supra:[[-.579,.816,.111,.030,-.081]],
rx7:[[-.628,.959,.092,.085,0]]
}[id];
const hardware=metal(0x171b21,.39,.2),satin=metal(0xb2b5b6,.31,.52);
const pos16=skin.attributes.position.array,idx16=skin.index.array;
for(const side of [-1,1])for(const [door,[Z,Y,W,H,slope]] of handle16.entries()){
const fd=id==='rx7',ap=id==='s2000',a80=id==='supra',sedan=id==='chaser';
const faces=[];
for(let k=0;k<idx16.length;k+=3){
const a=3*idx16[k],b=3*idx16[k+1],e=3*idx16[k+2];
if(side*pos16[a]<.45||Math.max(pos16[a+1],pos16[b+1],pos16[e+1])<Y-H-.03||Math.min(pos16[a+1],pos16[b+1],pos16[e+1])>Y+H+.03||Math.max(pos16[a+2],pos16[b+2],pos16[e+2])<Z-W-.02||Math.min(pos16[a+2],pos16[b+2],pos16[e+2])>Z+W+.02)continue;
const by=pos16[b+1]-pos16[a+1],bz=pos16[b+2]-pos16[a+2],cy=pos16[e+1]-pos16[a+1],cz=pos16[e+2]-pos16[a+2],den=by*cz-bz*cy;
if(Math.abs(den)>1e-10)faces.push({a,b,e,by,bz,cy,cz,den})
}
function hit(y,z){
let best=null;
for(const {a,b,e,by,bz,cy,cz,den} of faces){
const dy=y-pos16[a+1],dz=z-pos16[a+2],v=(dy*cz-dz*cy)/den,w=(by*dz-bz*dy)/den,u=1-v-w;
if(Math.min(u,v,w)<-.0001)continue;
const x=side*(pos16[a]*u+pos16[b]*v+pos16[e]*w);
if(!best||x>best.x)best={x,ids:[a/3,b/3,e/3],weights:[u,v,w]}
}
return best
}
const origin=hit(Y,Z)||hit(Y-.04,Z);
if(!origin)continue;
const path=fd?[[-.85,-.76],[.90,-.82],[.80,-.34],[.10,.77],[-.16,.94],[-.64,.52],[-.93,-.21]]:
ap?[[-1,-.18],[-.82,.77],[-.28,.97],[.75,.84],[1,.23],[.88,-.62],[.27,-.88],[-.82,-.76]]:
a80?[[-1,.05],[-.91,.73],[-.38,.98],[.70,.81],[.99,.23],[.85,-.56],[.26,-.95],[-.76,-.77]]:
[[-1,-.36],[-.94,.76],[-.63,.93],[.76,.92],[.98,.65],[.99,-.58],[.72,-.92],[-.79,-.92]];
const outline=new T.CatmullRomCurve3(path.map(([z,y])=>new T.Vector3(z,y,0)),true);
const batches=new Map();
function piece(m,rows,cz=0,cy=0,round=false){
const batch=batches.get(m)||{p:[],i:[],anchors:[]};batches.set(m,batch);
const count=round?14:32,start=batch.p.length/3;
for(let j=0;j<rows.length;j++)for(let i=0;i<count;i++){
const [w,h,d]=rows[j],t=i/count,pt=round?{x:Math.cos(t*6.2831853),y:Math.sin(t*6.2831853)}:outline.getPoint(t);
const dz=W*(pt.x*w+cz),z=Z+dz,y=Y+H*(pt.y*h+cy)+dz*slope;
const anchor=hit(y,z)||origin;
const x=fd?(studio?.684:.682)-.52*(y-.93)-.045*dz:anchor.x;
batch.p.push(side*(x+d),y,z);batch.anchors.push(anchor);
if(j){let a=start+j*count+i,b=start+j*count+(i+1)%count;
if((side>0)!==round)batch.i.push(a-count,b-count,a,b-count,b,a);else batch.i.push(a-count,a,b-count,b-count,a,b)}
}
}
piece(hardware,[[1,1,-.009],[1,1,.002],[.96,.94,.005],[.02,.02,.004],[0,0,.004]]);
if(!fd)piece(paint,[[.974,.968,.003],[.94,.901,.007],[.893,.82,.009],[.833,.71,.008],[.791,.625,.003]]);
else piece(hardware,[[.83,.38,.004],[.77,.35,.015],[.66,.26,.017],[.59,.23,.006]],0,-.31);
const w=fd?.57:a80?.665:sedan?.745:.74,h=fd?.19:a80?.39:sedan?.37:.36;
piece(fd?hardware:paint,[[w*.95,h*.8,.005],[w,h,.014],[w*.935,h*.86,.020],[w*.83,h*.69,.023],[w*.66,h*.48,.024],[0,0,.025]],fd?-.04:a80?.155:.047,fd?-.19:.265);
if(fd||a80||ap||door===0){
const z=fd?-.09:a80?-.741:sedan?-.815:-.703,y=fd?.39:ap?-.30:-.12;
piece(satin,[[.009/W,.009/H,.005],[.008/W,.008/H,.011],[0,0,.011]],z,y,true);
piece(hardware,[[.004/W,.0016/H,.0115],[0,0,.0116]],z,y,true)
}
for(const [m,b] of batches){
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setIndex(b.i);g.computeVertexNormals();g.userData.pull16=true;
const o=add(g,m,'Door pull '+id+' '+side+' '+door);o.userData.doorTrim122={side,door};o.userData.noDmg=true;
if(!studio&&c.cabinFollow101)c.cabinFollow101.push({mesh:o,rest:g.attributes.position.array.slice(),anchors:b.anchors,gain:new Float32Array(b.anchors.length).fill(1)})
}
}
if(id==='s2000'){
const path=new T.CatmullRomCurve3([[-.097,-.037],[-.094,.048],[-.082,.064],[-.033,.061],[.032,.047],[.074,.022],[.101,-.024],[.096,-.045],[.07,-.052],[-.066,-.054]].map(([x,y])=>new T.Vector3(x,y,0)),true);
const pts=path.getSpacedPoints(64);
const rubber=metal(0x171b1e,.57,.07),u=body.userData.mirror120;
for(const side of [-1,1]){
const X=studio?.856:.813,Y=studio?1.014:.989,Z=.012;
const layers=(name,m,rings)=>{
const mesh=surface('AP1 '+name,m,64,rings.length-1,(a,b)=>{
const [scale,depth,offset=0]=rings[Math.round(b*(rings.length-1))],p=pts[Math.round(a*64)];
const x=p.x*scale+offset,y=p.y*scale;
return [side*(X+x),Y+y,Z-.30*x+.045*y+depth]
},side>0);
return mesh
};
const head=layers('shell',paint,[[.985,.002],[1,.005],[1.012,.013],[1.014,.024],[.98,.045,-.002],[.89,.065,-.006],[.74,.083,-.011],[.55,.096,-.014],[.31,.104,-.018],[.001,.107,-.02]]);
const seal=layers('seal',rubber,[[.875,.008],[.884,.003],[.9,0],[.94,-.001],[.985,.002]]);
const glass=metal(0xa6bac8,.095,.92);
const pane=layers('glass',glass,[[.001,.003],[.35,.0035],[.65,.0047],[.884,.0075]]);
const uv=[],pos=pane.geometry.attributes.position;
for(let i=0;i<pos.count;i++)uv.push(.5-(pos.getX(i)-side*X)/.184,.47+(pos.getY(i)-Y)/.109);
pane.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
if(u&&u.lookup14){
const r=side<0?u.rearL:u.rearR;
glass.customProgramCacheKey=()=> 'ap1-reflection14-'+side;
glass.onBeforeCompile=sh=>{
Object.assign(sh.uniforms,{pic14:r.picture,dep14:r.depth,ready14:u.ready,pr14:r.projection,org14:r.origin,tan14:r.tanHalf,nf14:r.nearFar,hd14:r.hasDepth});
sh.vertexShader='varying vec2 mirror14;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmirror14=uv;');
sh.fragmentShader='varying vec2 mirror14;uniform sampler2D pic14,dep14;uniform mat3 pr14;uniform vec3 org14;uniform vec2 tan14,nf14,ready14;uniform float hd14;\n'+u.lookup14+sh.fragmentShader.replace('#include <tonemapping_fragment>', 'if(ready14.'+(side<0?'x':'y')+'>.5)gl_FragColor.rgb=rearLookup123(pic14,dep14,mirror14,pr14,org14,tan14,nf14,hd14)*vec3(.83,.88,.92);\n#include <tonemapping_fragment>');
}
}
function mount(name,mat,rings){
return surface('AP1 '+name,mat,32,rings.length-1,(a,b)=>{
const [x,y,z,rx,rz]=rings[Math.round(b*(rings.length-1))],q=Math.PI*2*a;
return [side*(X+x+rx*Math.cos(q)),Y+y,Z+z+rz*Math.sin(q)]
},side<0)
}
const foot=mount('mount',paint,[[-.159,-.145,.062,.028,.049],[-.133,-.115,.062,.035,.049],[-.110,-.089,.062,.037,.048],[-.097,-.076,.061,.033,.042]]);
const joint=mount('pivot',rubber,[[-.097,-.076,.061,.033,.042],[-.094,-.071,.061,.033,.042]]);
const neck=mount('neck',paint,[[-.094,-.071,.061,.033,.042],[-.082,-.059,.069,.036,.034],[-.068,-.046,.070,.042,.031],[-.056,-.024,.072,.036,.027]]);
const rec=c.mirrors118?.find(e=>e.slot===(side<0?0:1));
if(rec){rec.grp.position.set(side*X,Y,Z);rec.base.copy(rec.grp.position);rec.parts=[head,seal,pane,foot,joint,neck].map(m=>({m,base:m.position.clone()}))}
}
}
if(id==='s2000'){
const sealGeo=c.ap1Seal17||c.glbGlass?.getObjectByName('s2000-front-seal')?.geometry;
if(sealGeo?.attributes.position.count%5===0){
const P=sealGeo.attributes.position,V=T.Vector3,N=P.count/5,ring=[];
for(let i=0;i<N;i++){
const q=new V().fromBufferAttribute(P,i*5+1),outer=new V().fromBufferAttribute(P,i*5+3),inset=new V().fromBufferAttribute(P,i*5+4);
const tangent=new V().fromBufferAttribute(P,((i+1)%N)*5+1).sub(new V().fromBufferAttribute(P,((i+N-1)%N)*5+1)).normalize();
const normal=outer.clone().sub(inset);normal.addScaledVector(tangent,-normal.dot(tangent)).normalize();
const out=outer.clone().sub(q);out.addScaledVector(normal,-out.dot(normal)).addScaledVector(tangent,-out.dot(tangent)).normalize();
const side=step(.31,.51,Math.abs(q.x)),bottom=step(1.13,1.005,q.y),corner=side*bottom;
const width=.030+.018*side+.012*corner-.007*bottom*(1-side);
ring.push({q,normal,out,tangent,width});
}
const p=skin.attributes.position,n=skin.attributes.normal,affected=[];
for(let i=0;i<p.count;i++){
const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y<.90||y>1.36||Math.abs(x)>.72||z<-.17||z>.55)continue;
const v=new V(x,y,z);let best=null,dd=.115*.115;
for(const r of ring){const ds=v.distanceToSquared(r.q);if(ds<dd){dd=ds;best=r}}
if(!best)continue;
const r=best,d=v.clone().sub(r.q),u=d.dot(r.out),h=d.dot(r.normal),t=Math.abs(d.dot(r.tangent));
if(u<-.005||u>r.width+.022||t>.045||h<-.008||h>.09)continue;
const weight=step(-.005,.009,u)*(1-step(r.width-.004,r.width+.022,u))*(1-step(.028,.045,t));
const target=-.008+.004*Math.sin(Math.PI*Math.min(1,Math.max(0,u/r.width)));
v.addScaledVector(r.normal,-Math.max(0,h-target)*weight);p.setXYZ(i,v.x,v.y,v.z);affected.push(i);
if(n){const nn=new V().fromBufferAttribute(n,i);if(nn.dot(r.normal)>.25){nn.lerp(r.normal,weight*.70).normalize();n.setXYZ(i,nn.x,nn.y,nn.z)}}
}
p.needsUpdate=true;if(n)n.needsUpdate=true;
const pos=[],ix=[],uv=[],rows=7;
for(let i=0;i<N;i++){
const r=ring[i],w=r.width;
const shape=[[-.007,-.009],[.008,.001],[.016,.005],[w*.66,.007],[w*.87,.003],[w,-.006],[w+.006,-.025]];
for(let j=0;j<rows;j++){
const [u,h]=shape[j],v=r.q.clone().addScaledVector(r.out,u).addScaledVector(r.normal,h);
pos.push(v.x,v.y,v.z);uv.push(...c.def.kitUV);
if(j){const a=i*rows+j,b=((i+1)%N)*rows+j;ix.push(a-1,b-1,a,b-1,b,a)}
}
}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
const frame=new T.Mesh(g,paint);frame.name='AP1 pressed windshield surround R17';frame.castShadow=true;frame.receiveShadow=true;frame.userData.structure102=true;
(studio?parent:c.bodyG||parent).add(frame);
if(!studio&&c.cabinFollow101){
const candidates=affected.length?affected:Array.from({length:p.count},(_,i)=>i).filter(i=>p.getY(i)>.9&&p.getY(i)<1.36&&Math.abs(p.getZ(i))<.55);
const anchors=[];
for(let i=0;i<pos.length;i+=3){let near=[];for(const k of candidates){const d=(p.getX(k)-pos[i])**2+(p.getY(k)-pos[i+1])**2+(p.getZ(k)-pos[i+2])**2;if(near.length<3||d<near[2][0]){near.push([d,k]);near.sort((a,b)=>a[0]-b[0]);near.length=Math.min(3,near.length)}}
if(near.length===3){const weights=near.map(a=>1/Math.max(.000025,a[0])),sum=weights.reduce((a,b)=>a+b);anchors.push({ids:near.map(a=>a[1]),weights:weights.map(x=>x/sum)})}else anchors.push(null);
}
c.cabinFollow101.push({mesh:frame,rest:g.attributes.position.array.slice(),anchors,gain:new Float32Array(anchors.length).fill(1)});
}
g.userData.frame17={segments:N,affected:affected.length};
}
}
function strip(label,mat,x,y,w,h,depth,s=1){
return surface(label,mat,Math.max(4,Math.ceil(w*85)),3,(u,v)=>{let X=x+w*(u-.5),Y=y+h*(v-.5);return [X,Y,s*depth(X,Y)]},s<0)
}
for(let s of [1,-1]){
const front=s>0,lo=front?bf:br,hi=front?tf:tr,L=front?F:R,curve=front?cf:cr;
const [span,setback,outerDrop]={
rx7:front?[.775,.021,.291]:[.789,.029,.225],
chaser:front?[.813,.016,.305]:[.797,.012,.379],
supra:front?[.803,.025,.366]:[.775,.035,.445],
s2000:front?[.740,.057,.379]:[.705,.055,.307]
}[id];
const W=span+(studio?({rx7:.008,chaser:.015,supra:-.012,s2000:front?.034:.064})[id]:0);
const sample=bumperScan07(skin,s,L,W,lo,hi);
const pipe={chaser:[-.468,.322,.054],rx7:[.434,.311,.054],supra:[.443,.286,.064],s2000:[.408,.319,.042]}[id];
const lower=x=>{
const a=Math.abs(x),dx=(c.def.exhaust.length===1?x:a)-pipe[0],r=pipe[2]+.021;
const lift=front?0:id==='chaser'?(pipe[1]+r-lo)*step(1.73,.14,Math.abs(dx)/r):(pipe[1]+r-lo)*step(r*1.35,r*.44,Math.abs(dx));
return lo+Math.max(lift,id==='s2000'&&!front?.067*step(.58,.42,a):0)+(front?.042:.068)*(a/W)**5
};
const lip=front?(id==='chaser'?.037:.021):.014;
const fairGrid208=Array.from({length:13},(_,j)=>Array.from({length:17},(_,i)=>{
const x=W*i/16,y=lo+(hi-lo)*j/12;
let sum=0,total=0;
for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++){
const xx=Math.min(W,Math.abs(x+u*.026)),yy=Math.max(lo,Math.min(hi,y+v*.025)),ref=section(xx,yy),w=(3-Math.abs(u))*(3-Math.abs(v));
sum+=w*(sample(xx,yy,ref)-ref);total+=w;
}
return .085*Math.tanh(sum/total/.085);
}));
function smoothFit208(x,y){
const u=Math.min(16,Math.abs(x)/W*16),v=Math.max(0,Math.min(12,(y-lo)/(hi-lo)*12));
const weights=t=>[(1-t)**3/6,(3*t**3-6*t*t+4)/6,(-3*t**3+3*t*t+3*t+1)/6,t**3/6];
const X=Math.floor(u),Y=Math.floor(v),wx=weights(u-X),wy=weights(v-Y);let z=0;
for(let j=0;j<4;j++)for(let i=0;i<4;i++)z+=fairGrid208[Math.max(0,Math.min(12,Y+j-1))][Math.max(0,Math.min(16,X+i-1))]*wx[i]*wy[j];
return z;
}
function section(x,y){
const a=Math.abs(x)/W,t=(y-lo)/(hi-lo);
const shoulder=(curve+(id==='s2000'?.068:id==='chaser'?.027:0))*W*W;
const roll=shoulder*a*a+(outerDrop-shoulder)*(.70*a**5+.30*a**10);
let d=L-setback-roll-.085*(t-.61)**2-.061*step(.14,0,t);
d+=lip*.69*Math.exp(-(((t-.13)/.079)**2));
if(!front&&id!=='chaser')d-=.057*step(.262,.172,Math.abs(x))*step(.134,.086,Math.abs(y-(id==='rx7'?.446:.488)));
if(!front&&id==='chaser')d+=.006*Math.exp(-(((y-.593)/.039)**2));
return d
}
function depth(x,y){
const u=Math.abs(x)/W,v=step(.665,1,u),top=step(hi-.118,hi,y);
const d=section(x,y),join=1-(1-v)*(1-top);
if(join===0)return d;
const base=d+smoothFit208(x,y);
if(!front&&id==='chaser'){
const delta=base-d;
const original=d+delta*join*(1-.55*step(.495,.31,y)*step(.26,.12,Math.abs(Math.abs(x)-.468)))-.006*step(.886,1,u);
const A=Math.abs(x),rr=Math.max(0,(A-.698)/.105);
const fitted=2.260-.10*(A-.420)-.16*(y-.842)-.026*step(.666,.698,A)-.118*rr**1.55+.0165+.022*(1-step(.04,.42,A));
const weight=step(.365,hi,y);
return original+(fitted-original)*weight
}
const z=front&&id==='chaser'?base+(section(x,y)-base)*step(.265,.145,Math.abs(x))*.88:base;
return d+(z-d+.0005)*join-.0035*step(.886,1,u)
}
const holes=[];
if(front)for(const [x,y,w,h,k,t,l] of ports)for(let side of x?[-1,1]:[1])holes.push([x*side,y,w,h,k,t,l]);
if(!front&&id!=='chaser')holes.push([0,id==='rx7'?.446:.488,.178,.094,9,0,-2]);
const opening=(x,y)=>{let r=1;for(let [cx,cy,w,h,k,t,l] of holes){
let v=y-cy;if(Math.abs(v)>h+.05||Math.abs(x-cx)>w+.075)continue;
const shift=id==='chaser'&&l===-1?Math.sign(cx)*.33*v:0;
r=Math.min(r,(((Math.abs((x-cx-shift)/(w+t*v))**k+Math.abs(v/h)**k)**(1/k))-1)*h)
}return r};
const P=skin.attributes.position;
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i)*s,a=Math.abs(x);
if(z<L-.70||a>W+.046||y>hi+.058||y<lo-.065)continue;
const xx=id==='chaser'?Math.sign(x)*Math.min(W,a):Math.min(W,a),yy=Math.min(hi,Math.max(lower(xx),y));
const d=depth(xx,yy),edge=Math.min(W-a,hi-y),outer=step(-.044,.002,edge);
const backing=step(.0,.06,edge)*step(lower(xx)-.05,lower(xx)+.016,y);
const blend=(z>d?1:step(.17,.05,Math.abs(z-d)))*outer*step(lo-.065,lo+.005,y);
const target=d-.002-.021*backing-.063*backing*step(.075,.0,opening(x,y))-Math.max(0,a-W)*.88;
let seated=z+blend*(target-z);
if(id==='chaser'){
const cover=step(-.012,.025,W-a)*step(-.012,.025,hi-y)*step(lower(xx)-.012,lower(xx)+.025,y);
seated-=cover*Math.max(0,seated-(d-.011-.018*backing));
}
if(!front&&y<pipe[1]+pipe[2]+.023){
const dx=Math.abs((c.def.exhaust.length===1?x:a)-pipe[0]);
const f=step(pipe[2]+.034,pipe[2]+.012,dx)*step(pipe[1]+pipe[2]+.023,pipe[1]+pipe[2],y);
seated-=f*Math.max(0,seated-(L-.25))
}
if(id==='s2000'&&!front&&a<.58&&y<lower(xx)&&z>1.65){
const t=step(1.65,1.88,z)*step(.58,.50,a);
P.setY(i,y+t*(lower(xx)+.012-y));seated-=.047*t
}
P.setZ(i,s*seated)
}
const points=[],idx=[],cache=new Map(),nx=148,ny=40;
function vertex(x,y,r){let q=points.length/3;points.push(x,y,s*(depth(x,y)-.007*step(.021,0,r)));return {x,y,r,q}}
function cross(a,b){
let key=Math.min(a.q,b.q)*10000+Math.max(a.q,b.q);if(cache.has(key))return cache.get(key);
let t=a.r/(a.r-b.r),v=vertex(a.x+t*(b.x-a.x),a.y+t*(b.y-a.y),0);cache.set(key,v);return v
}
let prev=[];
for(let j=0;j<=ny;j++){
let row=[];for(let i=0;i<=nx;i++){
let x=W*(2*i/nx-1),y=lower(x)+(hi-lower(x))*j/ny;
row.push(vertex(x,y,opening(x,y)));if(!i||!j)continue;
let cell=[prev[i-1],prev[i],row[i],row[i-1]],poly=[];
for(let k=0;k<4;k++){let a=cell[k],b=cell[(k+1)%4];if(a.r>=0)poly.push(a.q);if((a.r>=0)!==(b.r>=0))poly.push(cross(a,b).q)}
for(let k=2;k<poly.length;k++)idx.push(poly[0],poly[k-1],poly[k])
}prev=row
}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(front?idx:idx.reverse());g.computeVertexNormals();add(g,paint,id+(front?' front':' rear')+' bumper');
function tangent10(x,y){
const e=.016,dx=(depth(x-e,y)-depth(x+e,y))/(2*e);
const dy=(depth(x,y-e)-depth(x,y+e))/(2*e);
return new T.Vector3(dx,dy,s).normalize()
}
function shade10(geo,backing=false){
const p=geo.attributes.position,n=geo.attributes.normal;if(!n)return;
const tmp=new T.Vector3();
for(let i=0;i<p.count;i++){
const x=p.getX(i),y=p.getY(i),z=s*p.getZ(i),a=Math.abs(x);
if(z<L-.62||a>W+.08||y>hi+.084||y<lo)continue;
const edge=Math.min(W-a,hi-y);
if(Math.abs(edge)>.102||opening(x,y)<.012)continue;
const b=step(.102,.002,Math.abs(edge))*step(.082,.010,Math.abs(z-depth(x,y)));
if(!b)continue;
const dir=tangent10(x,y);
tmp.fromBufferAttribute(n,i);
if(backing&&tmp.dot(dir)<.16)continue;
tmp.lerp(dir,b).normalize();n.setXYZ(i,tmp.x,tmp.y,tmp.z)
}
n.needsUpdate=true
}
{
const p=g.attributes.position,n=g.attributes.normal,e=.002;
const surfaceDepth=(x,y)=>depth(x,y)-.007*step(.021,0,opening(x,y));
for(let i=0;i<p.count;i++){
const x=p.getX(i),y=p.getY(i);
const normal=new T.Vector3((surfaceDepth(x-e,y)-surfaceDepth(x+e,y))/(2*e),(surfaceDepth(x,y-e)-surfaceDepth(x,y+e))/(2*e),s).normalize();
n.setXYZ(i,normal.x,normal.y,normal.z);
}
n.needsUpdate=true;
}
shade10(g);shade10(skin,true);
for(const upper of [false,true]){const fold=surface('Folded edge',paint,nx,4,(u,v)=>{
const x=W*(2*u-1),y=upper?hi:lower(x);
if(upper&&!front&&id==='s2000'){
const xx=x/(studio?1.092:1),target=(studio?2.013:1.995)-.34*xx*xx-1.08*xx**6;
const startZ=depth(x,y),yy=y+.028*v+.019*step(.74,1,v);
const roll=step(.02,.84,v);
return [x,yy,s*(startZ+(target-startZ)*roll-.039*step(.58,1,v))]
}
return [x,y+(upper?-.007:.018)*v,s*(depth(x,y)-(upper?.027:.105)*v)]
},front!==upper);
const fn=fold.geometry.attributes.normal;
for(let j=0;j<=4;j++)for(let i=0;i<=nx;i++){
const x=W*(2*i/nx-1),dir=upper?tangent10(x,hi):new T.Vector3().fromBufferAttribute(g.attributes.normal,i),k=j*(nx+1)+i;
const normal=new T.Vector3().fromBufferAttribute(fn,k);normal.lerp(dir,1-step(0,3,j)).normalize();fn.setXYZ(k,normal.x,normal.y,normal.z)
}
}
for(const side of [-1,1]){
if(id==='chaser'){
const F=c.wheels?.[0]?.pivot?.position?.z??1.4913,R=c.wheels?.[2]?.pivot?.position?.z??-1.2387;
const zEnd=front?Math.max(1.84,F+.365):Math.max(1.69,-R+.365),y0=lower(W),y1=hi;
function profile209(y,v){
const z0=depth(side*W,y)-.007*step(.021,0,opening(side*W,y)),z=z0+(zEnd-z0)*v,exit=chaserSide209(y,s*zEnd,F,R),e=.003;
const slope=Math.abs((depth(W+e,y)-depth(W-e,y))/(2*e));
const m0=Math.min(.09,Math.abs(z0-zEnd)/Math.max(.5,slope));
const m1=(chaserSide209(y,s*(zEnd+e),F,R)-chaserSide209(y,s*(zEnd-e),F,R))/(2*e)*(zEnd-z0);
return [W+(exit-W)*v*v*(3-2*v)+m0*v*(1-v)*(1-v)+m1*v*v*(v-1),z];
}
const cap=surface('Chaser OEM formed bumper side return V209',paint,40,28,(u,v)=>{const y=y0+(y1-y0)*u,[x,z]=profile209(y,v);return [side*x,y,s*z]},side===s);cap.userData.bumperSide209=front?0:1;
const P=cap.geometry.attributes.position,N=cap.geometry.attributes.normal;
for(let j=0;j<=28;j++)for(let i=0;i<=40;i++){
const k=j*41+i,v=j/28,y=P.getY(k),x=P.getX(k),normal=new T.Vector3().fromBufferAttribute(N,k);
if(normal.x*side<0)normal.negate();
const target=v<.5?tangent10(side*W,y):new T.Vector3(side,(chaserSide209(y-.002,s*zEnd,F,R)-chaserSide209(y+.002,s*zEnd,F,R))/.004, (chaserSide209(y,s*zEnd-.002,F,R)-chaserSide209(y,s*zEnd+.002,F,R))/.004).normalize();
normal.lerp(target,v<.5?1-step(0,.35,v):step(.72,1,v)).normalize();N.setXYZ(k,normal.x,normal.y,normal.z);
}
const p=skin.attributes.position,n=skin.attributes.normal,ext=skin.attributes.aExt;
for(let i=0;i<p.count;i++){
const x=p.getX(i),y=p.getY(i),z=s*p.getZ(i);
if(side*x<.62||y<y0-.022||y>hi+.035||z<zEnd-.042||(ext&&ext.getX(i)<.38))continue;
const Y=Math.max(y0,Math.min(hi,y)),z0=depth(side*W,Y)-.007*step(.021,0,opening(side*W,Y)),v=(z-z0)/(zEnd-z0);
if(v<-.05||v>1.18)continue;
const t=Math.max(0,Math.min(1,v)),[target]=profile209(Y,t),coverage=step(-.05,.05,v)*(1-step(1.01,1.18,v))*step(y0-.022,y0+.018,y)*(1-step(hi-.008,hi+.035,y));
const desired=target-.006*(1-step(.72,1,t));
p.setX(i,x+side*coverage*(desired-side*x));
}
N.needsUpdate=true;p.needsUpdate=true;
continue;
}
const cap=bodySideReturn211(c,skin,side,s,W,lower(W),hi,depth,opening,surface,paint,tangent10,step);
cap.userData.bumperSide209=front?0:1;
}
for(let [cx,cy,w,h,k,t,l] of holes){
const pow=a=>Math.sign(a)*Math.abs(a)**(2/k);
function point(u,r,d){let a=u*2*Math.PI,v=h*pow(Math.sin(a))*r,x=cx+(w+t*v)*pow(Math.cos(a))*r+(id==='chaser'&&l===-1?Math.sign(cx)*.33*v:0),y=cy+v;return [x,y,s*(depth(x,y)-d)]}
surface('Intake wall',l===-2?paint:dark,96,4,(u,v)=>point(u,1.035-.095*v,.009+v*.061));
surface('Inset',black,96,6,(u,v)=>point(u,v*.97,.066));
if(l===-1){
if(id==='chaser'){
const bezel=metal(0x161b1f,.40,.22),reflect=metal(0xb4bdc0,.20,.71),bulb=metal(0xd0b96b,.26,.54);
const cover=new T.MeshPhysicalMaterial({color:0xb8c3c6,metalness:.02,roughness:.095,clearcoat:1,transparent:true,opacity:.27,depthWrite:false,side:T.DoubleSide});
surface('Tourer V fog housing',bezel,64,5,(u,v)=>point(u,.80+.19*v,.013+.021*v));
surface('Tourer V fog reflector',reflect,64,8,(u,v)=>point(u,.87*v,.041-.018*v*v));
surface('Tourer V yellow bulb',bulb,32,5,(u,v)=>point(u,.22*v,.027-v*.004));
for(let i=-6;i<=6;i++)strip('Tourer V reflector flutes',bright,cx+i*.010,cy,.0015,.048*(1-.05*Math.abs(i)),(x,y)=>depth(x,y)-.024);
surface('Tourer V clear fog lens',cover,64,7,(u,v)=>point(u,.88*v,.010+.007*v*v));
}else{
surface('Fog lamp',amber,64,6,(u,v)=>point(u,v*.88,.024+v*v*.007));
for(let i=-5;i<=5;i++)strip('Lens flute',bright,cx+i*.009,cy,.001,.067,(x,y)=>depth(x,y)-.023)
}
}else if(l>=0){
for(let j=1;j<=l;j++)strip('Centre blade',id==='chaser'?paint:dark,cx,cy+h*(2*j/(l+1)-1),w*1.98,.014,(x,y)=>depth(x,y)-.015);
if(id==='chaser')for(let a of [-.47,-.28,0,.28,.47])strip('Grille divider',dark,a,cy,.009,.108,(x,y)=>depth(x,y)-.028);
else for(let j=-3;j<=3;j++)strip('Radiator',dark,cx,cy+h*j*.2,w*2*W-.023,.003,(x,y)=>depth(x,y)-.054)
}else if(l===-2)strip('Plate mount',dark,0,cy,.331,.156,(x,y)=>depth(x,y)-.012,-1)
}
if(id==='chaser'){
if(!front){
if(c.stockDeck09||studio){
const y0=studio?1.061:1.038;
const top=x=>y0+.068-.038*x*x;
const rail=x=>-2.125+.169*x*x;
surface('Tourer V deck wing',paint,80,24,(u,v)=>{
const x=1.42*(u-.5),a=2*Math.PI*v,r=Math.sqrt(Math.max(0,1-(2*u-1)**18));
return [x,top(x)+.020*r*Math.sin(a)-.008*Math.cos(a),rail(x)+.084*r*Math.cos(a)]
},true);
for(const side of [-1,1])surface('Tourer V wing foot',paint,24,9,(u,v)=>{
const a=2*Math.PI*u,x=side*(.557+.035*v);
return [x+(.056-.019*v*(2-v))*Math.cos(a),y0-.069+v*.130,rail(x)+.031*(1-v)+.068*Math.sin(a)]
});
strip('Wing brake lens',red,0,top(0)+.006,.39,.014,x=>-rail(x)+.085,-1)
}
const deck=studio?2.274:2.304;
const trunk=(x,y)=>deck+.005-.153*x*x-.16*(y-.84)-4.1*Math.max(0,y-.944)**2;
const begin=parent.children.length;
surface('Registration surround',paint,74,30,(u,v)=>{
const x=.67*(u-.5),y=.733+.211*v;
return [x,y,-trunk(x,y)+.015*step(.264,.365,Math.abs(x))+.014*step(.87,1,v)]
},true);
const glyph={T:[[0,1,1,1],[.5,1,.5,0]],O:[[.18,0,.82,0],[.82,0,1,.20],[1,.20,1,.80],[1,.80,.82,1],[.82,1,.18,1],[.18,1,0,.80],[0,.80,0,.2],[0,.2,.18,0]],U:[[0,1,0,.22],[0,.22,.20,0],[.20,0,.80,0],[.80,0,1,.22],[1,.22,1,1]],R:[[0,0,0,1],[0,1,.80,1],[.80,1,1,.80],[1,.80,.80,.55],[.80,.55,0,.55],[.55,.55,1,0]],E:[[1,1,0,1],[0,1,0,0],[0,0,1,0],[0,.53,.80,.53]],V:[[0,1,.50,0],[.50,0,1,1]],C:[[1,.88,.80,1],[.80,1,.20,1],[.20,1,0,.80],[0,.80,0,.20],[0,.20,.20,0],[.20,0,.80,0],[.80,0,1,.12]],H:[[0,0,0,1],[1,0,1,1],[0,.52,1,.52]],A:[[0,0,.45,1],[.45,1,1,0],[.20,.42,.80,.42]],S:[[1,.85,.82,1],[.82,1,.15,1],[.15,1,0,.79],[0,.79,.17,.55],[.17,.55,.83,.45],[.83,.45,1,.21],[1,.21,.82,0],[.82,0,.17,0],[.17,0,0,.14]]};
function badge206(word,x0,Y){
const H=.020,W=.014,spacing=.0185,d=.0018,pos=[],ix=[];
for(let i=0;i<word.length;i++)for(const [x1,y1,x2,y2] of glyph[word[i]]||[]){
const a=-(x1-.5)*W+(word.length-1-i-(word.length-1)*.5)*spacing+x0,b=Y+(y1-.5)*H,c=-(x2-.5)*W+(word.length-1-i-(word.length-1)*.5)*spacing+x0,e=Y+(y2-.5)*H;
const L=Math.hypot(c-a,e-b)||1,ux=-(e-b)*d/L,uy=(c-a)*d/L,k=pos.length/3;
for(const z of [0,.0017])for(const [x,y] of [[a+ux,b+uy],[a-ux,b-uy],[c-ux,e-uy],[c+ux,e+uy]])pos.push(x,y,-trunk(x,y)-.006-z);
ix.push(k+4,k+5,k+6,k+4,k+6,k+7,k,k+1,k+5,k,k+5,k+4,k+1,k+2,k+6,k+1,k+6,k+5,k+2,k+3,k+7,k+2,k+7,k+6,k+3,k,k+4,k+3,k+4,k+7);
}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();add(g,bright,'Tourer V OEM badge '+word);
}
badge206('TOURER V',.563,.947);badge206('CHASER',-.563,.947);
for(const [xw,yw,dy] of [[.039,.026,0],[.014,.024,0],[.034,.010,.008]])surface('Toyota emblem',bright,40,4,(u,v)=>{const a=u*2*Math.PI,t=.82+.17*v,x=xw*t*Math.cos(a),y=.955+dy+yw*t*Math.sin(a);return [x,y,-trunk(x,y)-.005-.002*Math.sin(Math.PI*v)]},true);
strip('Plate backing',black,0,.824,.345,.175,()=>deck+.021,-1);
c.deckTrim07=parent.children.slice(begin);
}else{
const top=studio?.842:.833,bottom=.688,mid=(top+bottom)/2,H=(top-bottom)/2;
const z0=studio?2.255:2.282;
const width=v=>.314+.025*v;
const face=(x,v)=>z0-.36*x*x-.011*v+.010*step(.04,.98,v);
const power=a=>Math.sign(a)*Math.pow(Math.abs(a),.228);
const rim=(u,r,d)=>{
const a=2*Math.PI*u,v=power(Math.sin(a))*r,x=width(v)*power(Math.cos(a))*r;
return [x,mid+H*v,face(x,v)+d]
};
const bands=[[1.048,-.041],[1.032,.001],[1.011,.005],[.975,.006],[.927,.001],[.906,-.006]];
const chrome=metal(0x9ca5ad,.23,.75),graphite=metal(0x11161a,.50,.23),slat=metal(0x4d555b,.29,.60);
surface('Grille bezel',chrome,112,bands.length-1,(u,v)=>{
const [r,d]=bands[Math.round(v*(bands.length-1))];return rim(u,r,d)
});
surface('Grille recess',graphite,112,3,(u,v)=>rim(u,.906-.016*v,-.006-.031*v));
surface('Grille core',black,112,5,(u,v)=>rim(u,v*.978,-.034));
const finP=[],finI=[];
for(let i=-23;i<=23;i++){
const x=.0125*i;let start=finP.length/3;
for(let j=0;j<=7;j++)for(const e of [-1,1]){
const h=-.89+1.78*j/7,a=x+.040*h+e*.0018;
const b=Math.max(-width(h)*.90,Math.min(width(h)*.90,a));finP.push(b,mid+h*H,face(b,h)-.026);
}
for(let j=0;j<7;j++){const k=start+2*j;finI.push(k,k+1,k+2,k+1,k+3,k+2)}
}
const finGeo=new T.BufferGeometry();finGeo.setAttribute('position',new T.Float32BufferAttribute(finP,3));finGeo.setIndex(finI);finGeo.computeVertexNormals();add(finGeo,slat,'Tourer V diagonal grille vanes');
for(const v of [-.315,.315]){
const w=width(v)*.932;
surface('Grille slat',slat,54,10,(u,t)=>{
const x=(2*u-1)*w,a=t*2*Math.PI;
return [x,mid+H*v+.005*Math.sin(a),face(x,v)-.009+.008*Math.cos(a)]
},true)
}
for(const [size,mat,d] of [[1,chrome,.003],[.79,graphite,.005]]){
surface('Centre shield',mat,40,5,(u,v)=>{
const a=2*Math.PI*u,b=Math.sin(a)*size*v,x=.023*Math.cos(a)*size*v*(1+.19*b);
return [x,mid+.032*b,face(x,.4*b)+d+.004*(1-v*v)]
})
}
const crest=metal(0xa21828,.30,.56);surface('Tourer V grille crest',crest,20,3,(u,v)=>{const a=u*2*Math.PI,r=(Math.round(u*20)%2===0?1:.32)*v,x=.013*r*Math.sin(a),y=mid+.020*r*Math.cos(a);return [x,y,face(x,(y-mid)/H)+.012]},true);
}
strip('Rub strip',paint,0,front?.527:.595,2*W-.022,.032,(x,y)=>depth(x,y)+.006,s);
strip('Moulding seam',paint,0,front?.509:.577,2*W-.023,.0018,(x,y)=>depth(x,y)+.003,s);
}
if(!front&&id==='s2000'){
surface('AP1 lower insert',black,94,7,(u,v)=>{
const x=(u-.5)*(.68+.073*v),y=lower(x)+.001+v*(.385-lower(x)-.024*(2*u-1)**6);
return [x,y,-depth(x,y)-.003]
},true)
}
if(!front&&id==='rx7')for(let side of [-1,1]){
strip('Reflector',red,.56*side,.436,.229,.046,(x,y)=>depth(x,y)+.003,s);
strip('Reverse lens',bright,.503*side,.436,.068,.035,(x,y)=>depth(x,y)+.006,s)
}
}
if(id==='chaser'){
const F=c.wheels?.[0]?.pivot?.position?.z??1.4913,R=c.wheels?.[2]?.pivot?.position?.z??-1.2387;
const p=skin.attributes.position,I=skin.index.array,ext=skin.attributes.aExt;
const z0=R+.40,z1=F-.40;
for(const side of [-1,1]){
const rocker=surface('Tourer V factory rocker lower return V209',dark,70,4,(u,v)=>{
const z=z0+(z1-z0)*u,fade=step(0,.085,u)*(1-step(.915,1,u)),y=.197+.034*v+.012*(1-fade);
return [side*(chaserSide209(y,z,F,R)+(.004+.005*Math.sin(Math.PI*v))*fade-.006*(1-fade)),y,z];
},side<0);
(c.kit||c.bodyG||parent).add(rocker);rocker.userData.rocker209=true;
const faces=[];
for(let i=0;i<I.length;i+=3){const ids=[I[i],I[i+1],I[i+2]];if(ids.some(k=>side*p.getX(k)<.60)||ids.every(k=>p.getY(k)<.49)||ids.every(k=>p.getY(k)>.61)||ids.every(k=>p.getZ(k)<-.97)||ids.every(k=>p.getZ(k)>1.12))continue;
const [a,b,d]=ids,ay=p.getY(a),az=p.getZ(a),by=p.getY(b)-ay,bz=p.getZ(b)-az,dy=p.getY(d)-ay,dz=p.getZ(d)-az,det=by*dz-bz*dy;
if(Math.abs(det)>1e-10)faces.push({ids,ay,az,by,bz,dy,dz,det});
}
function seat(y,z){let hit=null;for(const f of faces){const v=((y-f.ay)*f.dz-(z-f.az)*f.dy)/f.det,w=(f.by*(z-f.az)-f.bz*(y-f.ay))/f.det,u=1-v-w;if(Math.min(u,v,w)<-.00015)continue;
const x=side*(p.getX(f.ids[0])*u+p.getX(f.ids[1])*v+p.getX(f.ids[2])*w);
if(!hit||x>hit.x)hit={x,ids:f.ids,weights:[u,v,w]};}return hit;
}
for(const [lo,hi,door] of [[Math.max(-.815,R+.39),-.194,1],[-.181,.777,0],[.794,Math.min(1.052,F-.43),-1]]){
if(hi-lo<.035)continue;const anchors=[],rows=[[0,-.004],[.10,.002],[.24,.006],[.76,.006],[.90,.002],[1,-.004]];
const m=surface('Tourer V side moulding V209 '+side+' '+door,paint,Math.ceil((hi-lo)*65),5,(u,v)=>{
const [t,d]=rows[Math.round(v*5)],z=lo+(hi-lo)*u,fade=step(0,.035,u)*step(1,.965,u),y=.555-.012*z+(t-.5)*.033*(.82+.18*fade);
const a=seat(y,z),x=a?.x??chaserSide209(y,z,F,R);anchors.push(a);
return [side*(x+d*fade-.002*(1-fade)),y,z];
},side<0);
(c.bodyG||parent).add(m);
if(door>=0){m.userData.doorTrim122={side,door};m.userData.noDmg=true;}
else m.userData.chaserFenderMould209=side;
if(!studio&&door>=0&&c.cabinFollow101)c.cabinFollow101.push({mesh:m,rest:m.geometry.attributes.position.array.slice(),anchors,gain:new Float32Array(anchors.length).fill(1)});
}
}
}
if(id==='s2000'&&!studio){
ap1SeatRim206(c,skin);
const O=new T.Vector3(.535,.656,1.728),U=new T.Vector3(1,0,-.86).normalize(),N=new T.Vector3(.86,.68,1).normalize(),V=new T.Vector3().crossVectors(N,U);
const bands=[.986,1.005,1.035,1.065,1.095,1.12],v=new T.Vector3();
for(const sg of [-1,1]){
const rim=surface('AP1 formed lamp aperture return V207',paint,128,bands.length-1,(a,b)=>{
const th=a*Math.PI*2,A=Math.cos(th),B=Math.sin(th),rd=bands[Math.round(b*(bands.length-1))],rr=rd/Math.pow(Math.abs(A)**2.26+Math.abs(B)**2.26,1/2.26);
const u=A*rr,y=B*rr,depth=.022-.009*u-.028*u*u-.006*y*y+.001*u*y+.004-.012*Math.pow(Math.max(0,(rd-1.065)/.055),2);
v.copy(O).addScaledVector(U,.285*u).addScaledVector(V,(.081+.024*u)*y+.058*u+.008*(1-2*u*u)).addScaledVector(N,depth);
return[sg*v.x,v.y,v.z];
},sg<0);
c.bodyG.add(rim);
rim.userData.ap1LampReturn207=true;
}
}
skin.attributes.position.needsUpdate=true;skin.computeBoundingSphere();
}
function sideSampler211(g,side,sign,y0,y1,z0,z1,minX){
const P=g.attributes.position,I=g.index.array,N=g.attributes.normal,E=g.attributes.aExt,cell=.028,bins=new Map();
for(let i=0;i<I.length;i+=3){
let a=I[i],b=I[i+1],c=I[i+2];
const ax=side*P.getX(a),bx=side*P.getX(b),cx=side*P.getX(c);
if(Math.max(ax,bx,cx)<minX||Math.min(ax,bx,cx)<minX-.13)continue;
if(E&&(E.getX(a)+E.getX(b)+E.getX(c))/3<.45)continue;
const ay=P.getY(a),by=P.getY(b),cy=P.getY(c),az=sign*P.getZ(a),bz=sign*P.getZ(b),cz=sign*P.getZ(c);
const ly=Math.min(ay,by,cy),hy=Math.max(ay,by,cy),lz=Math.min(az,bz,cz),hz=Math.max(az,bz,cz);
if(hy<y0||ly>y1||hz<z0||lz>z1)continue;
const dy=by-ay,dz=bz-az,ey=cy-ay,ez=cz-az,det=dy*ez-dz*ey;if(Math.abs(det)<1e-10)continue;
const f={ax,bx,cx,ay,az,dy,dz,ey,ez,det};
for(let y=Math.floor(Math.max(ly,y0)/cell);y<=Math.floor(Math.min(hy,y1)/cell);y++)for(let z=Math.floor(Math.max(lz,z0)/cell);z<=Math.floor(Math.min(hz,z1)/cell);z++){
const k=y+':'+z;let v=bins.get(k);if(!v)bins.set(k,v=[]);v.push(f);
}
}
return (y,z)=>{
let x=null;for(const f of bins.get(Math.floor(y/cell)+':'+Math.floor(z/cell))||[]){
const u=((y-f.ay)*f.ez-(z-f.az)*f.ey)/f.det,v=(f.dy*(z-f.az)-f.dz*(y-f.ay))/f.det,w=1-u-v;
if(Math.min(u,v,w)<-.0001)continue;const a=w*f.ax+u*f.bx+v*f.cx;if(a>=minX&&(x===null||a>x))x=a;
}return x;
};
}
function fairRocker211(c,g){
const id=c.def.id;if(!['rx7','supra','s2000'].includes(id))return;
const [F,R]=g.userData.axles4||[c.wheels[0].pivot.position.z,c.wheels[2].pivot.position.z];
const w=c.def.W*.5,z0=R+.49,z1=F-.49,y0=.185,y1=id==='supra'?.355:.382;
if(z1-z0<.50)return;
const M=10,N=38,P=g.attributes.position,E=g.attributes.aExt,A=g.attributes.normal;
const ray=[-1,1].map(s=>sideSampler211(g,s,1,y0-.04,y1+.045,z0-.06,z1+.06,w-.24));
let grid=Array.from({length:M+1},(_,i)=>Array.from({length:N+1},(_,j)=>{
const y=y0+(y1-y0)*i/M,z=z0+(z1-z0)*j/N,a=ray[0](y,z),b=ray[1](y,z);
if(a===null||b===null||Math.abs(a-b)>.065)return null;
return (a+b)*.5;
}));
const measured=grid.flat().filter(x=>x!==null).length;
if(measured<(M+1)*(N+1)*.52)return;
for(let pass=0;pass<4;pass++){
const prev=grid;grid=prev.map((row,i)=>row.map((v,j)=>{
let sum=0,count=0;
for(let dy=-1;dy<=1;dy++)for(let dz=-2;dz<=2;dz++){
const x=prev[Math.max(0,Math.min(M,i+dy))][Math.max(0,Math.min(N,j+dz))];if(x===null)continue;
const k=(2-Math.abs(dy))*(3-Math.abs(dz));sum+=k*x;count+=k;
}return count?sum/count:v;
}));
}
const sm=THREE.MathUtils.smoothstep;
function field(y,z){
const u=Math.max(0,Math.min(M,(y-y0)/(y1-y0)*M)),v=Math.max(0,Math.min(N,(z-z0)/(z1-z0)*N)),i=Math.min(M-1,Math.floor(u)),j=Math.min(N-1,Math.floor(v)),a=u-i,b=v-j;
const x=[grid[i][j],grid[i+1][j],grid[i][j+1],grid[i+1][j+1]];if(x.some(v=>v===null))return null;
return x[0]*(1-a)*(1-b)+x[1]*a*(1-b)+x[2]*(1-a)*b+x[3]*a*b;
}
const keys=new Array(P.count),move=new Map();
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),s=Math.sign(x),a=Math.abs(x);
if(a<w-.21||y<y0||y>y1||z<z0||z>z1)continue;
const key=[x,y,z].map(v=>Math.round(v*50000)).join(':');keys[i]=key;
if((E&&E.getX(i)<.45)||A.getX(i)*s<.30)continue;
const target=field(y,z);if(target===null||Math.abs(target-a)>.037)continue;
const scoop=id==='supra'?1-sm(z,-.93,-.82)*(1-sm(z,-.30,-.21))*sm(y,.26,.33):1;
const blend=sm(y,y0,y0+.035)*(1-sm(y,y1-.043,y1))*sm(z,z0,z0+.095)*(1-sm(z,z1-.095,z1))*scoop;
const dx=s*Math.max(-.014,Math.min(.014,target-a))*blend;
if(Math.abs(dx)>1e-5&&!move.has(key))move.set(key,{dx,blend});
}
let changed=0;
for(let i=0;i<P.count;i++){
const k=move.get(keys[i]);if(!k)continue;const x=P.getX(i),y=P.getY(i),z=P.getZ(i),s=Math.sign(x);P.setX(i,x+k.dx);changed++;
const u=field(y-.006,z),v=field(y+.006,z),p=field(y,z-.006),q=field(y,z+.006);
if([u,v,p,q].some(x=>x===null)||A.getX(i)*s<.30)continue;
const norm=new THREE.Vector3(s,(u-v)/.012,(p-q)/.012).normalize(),n=new THREE.Vector3().fromBufferAttribute(A,i);
n.lerp(norm,k.blend*.55).normalize();A.setXYZ(i,n.x,n.y,n.z);
}
P.needsUpdate=A.needsUpdate=true;g.userData.rocker211={measured,changed};g.computeBoundingBox();g.computeBoundingSphere();
}
function bodySideReturn211(c,skin,side,sign,W,y0,y1,depth,opening,surface,paint,tangent,step){
const T=THREE,id=c.def.id,front=sign>0,wh=c.glbMesh.userData.wheels?.[(front?0:2)+(side<0?1:0)],F=wh?.cz??(front?c.def.a:-(c.def.wb-c.def.a)),axle=sign*F,cy=wh?.cyv||wh?.cy||c.def.R||.32;
const ri=(wh?.rv||wh?.r||c.def.R||.32)*1.02+.032,N=40,K=20;
const zStart=y=>depth(side*W,y)-.007*step(.021,0,opening(side*W,y));
const startZ=zStart((y0+y1)/2);
const bounds=[y0-.075,y1+.075,Math.min(axle-.08,startZ-.35),startZ+.52,W-.19];
const baseRay=sideSampler211(skin,side,sign,...bounds);
const archRay=[];
if(id==='rx7')c.kit?.traverse(m=>{const a=m.userData.arch160||m.userData.arch130;if(a&&a.q===(front?0:2)+(side<0?1:0))archRay.push(sideSampler211(m.geometry,side,sign,...bounds));});
const cover=(y,z)=>{let x=null;for(const f of archRay){const v=f(y,z);if(v!==null&&(x===null||v>x))x=v}return x;};
const ray=(y,z)=>{const a=baseRay(y,z),b=cover(y,z);return a===null?b:b===null?a:Math.max(a,b);};
const rows=[];
for(let i=0;i<=N;i++){
const y=y0+(y1-y0)*i/N,z=zStart(y);
const wheelBound=axle+Math.sqrt(Math.max(0,ri*ri-(y-cy)**2))+.026;
const end=Math.min(z-.027,Math.max(wheelBound,z-({rx7:.17,supra:.21,s2000:.16}[id]||.16)));
const hits=[];
for(const yy of [-.013,0,.013])for(const zz of [-.012,0,.012]){const x=ray(y+yy,end+zz);if(x!==null)hits.push(x);}
hits.sort((a,b)=>a-b);
const target=hits.length?hits[Math.floor(hits.length*.5)]:null;
rows.push({y,z,end,x:target,valid:hits.length>0});
}
for(let i=0;i<=N;i++)if(rows[i].x===null){
let best=-1;for(let j=1;j<=4&&best<0;j++)for(const p of [i-j,i+j])if(p>=0&&p<=N&&rows[p].valid){best=p;break;}
if(best>=0){rows[i].x=rows[best].x;}
else{
rows[i].x=W-.025;rows[i].end=rows[i].z-.047;
}
}
for(let q=0;q<5;q++){
const prev=rows.map(r=>r.x);
for(let i=1;i<N;i++)rows[i].x=.25*prev[i-1]+.5*prev[i]+.25*prev[i+1];
}
const clamp=(a,b,x)=>Math.max(a,Math.min(b,x));
for(const r of rows)r.x=clamp(W-.095,W+.105,r.x)+.002;
function point(row,v){
const {y,z,end,x}=row,dz=end-z,e=.003;
const delta=(depth(side*(W+e),y)-depth(side*(W-e),y))/(2*e);
const m0=Math.max(0,Math.min(.075,Math.abs(dz)/Math.max(.7,Math.abs(delta))));
const q1=ray(y,end+.015),q0=ray(y,end-.015),m1=q1!==null&&q0!==null?clamp(-.042,.042,(q1-q0)/.030*dz):0;
let X=W+(x-W)*v*v*(3-2*v)+m0*v*(1-v)*(1-v)+m1*v*v*(v-1),Z=z+dz*v;
if(archRay.length){const a=cover(y,Z);if(a!==null&&X>a-.002)X-=Math.max(0,X-a+.002)*step(0,.15,v);}
return [X,Z];
}
const cap=surface(id+' fitted bumper corner V211',paint,N,K,(u,v)=>{
const r=rows[Math.round(u*N)],[x,z]=point(r,v);return [side*x,r.y,sign*z];
},side===sign);
const P=cap.geometry.attributes.position,an=cap.geometry.attributes.normal;
for(let j=0;j<=K;j++)for(let i=0;i<=N;i++){
const k=j*(N+1)+i,v=j/K,r=rows[i],nn=new T.Vector3().fromBufferAttribute(an,k);
if(nn.x*side<0)nn.negate();
if(j<5)nn.lerp(tangent(side*W,r.y),1-step(0,4,j)).normalize();
an.setXYZ(k,nn.x,nn.y,nn.z);
}
an.needsUpdate=true;
const p=skin.attributes.position,ext=skin.attributes.aExt;
for(let i=0;i<p.count;i++){
const x=p.getX(i)*side,y=p.getY(i),z=p.getZ(i)*sign;
if(x<W-.14||y<y0-.005||y>y1+.005||(ext&&ext.getX(i)<.45))continue;
const t=clamp(0,1,(y-y0)/(y1-y0))*N,k=Math.min(N-1,Math.floor(t)),f=t-k;
const z0=rows[k].z*(1-f)+rows[k+1].z*f,z1=rows[k].end*(1-f)+rows[k+1].end*f;
const v=(z-z0)/(z1-z0);if(v<=0||v>=1)continue;
const X=point(rows[k],v)[0]*(1-f)+point(rows[k+1],v)[0]*f;
const w=step(0,.12,v)*(1-step(.90,1,v))*step(y0-.005,y0+.018,y)*(1-step(y1-.018,y1+.005,y));
if(x>X-.003)p.setX(i,side*(x+(X-.003-x)*w));
}
p.needsUpdate=true;
cap.userData.body211={side,sign,N,K,rows:rows.map(r=>[r.y,r.z,r.end,r.x,r.valid])};
return cap;
}
function seatChaserArches209(c,skin){
const p=skin.attributes.position,ext=skin.attributes.aExt;
const covers=[];c.kit?.traverse(m=>{if(m.userData.arch130)covers.push(m)});
if(!covers.length)return;
const [F,R]=[c.wheels[0].base?.z??c.wheels[0].pivot.position.z,c.wheels[2].base?.z??c.wheels[2].pivot.position.z];
for(const m of covers){
const {side,N,M,row}=m.userData.arch130,g=m.geometry,P=g.attributes.position,I=g.index.array,cells=new Map(),res=.035;
const crossX=(a,b,d)=>(P.getY(b)-P.getY(a))*(P.getZ(d)-P.getZ(a))-(P.getZ(b)-P.getZ(a))*(P.getY(d)-P.getY(a));
let facing=0;
for(let i=0;i<g.groups[0].count;i+=3){
const a=I[i],b=I[i+1],d=I[i+2];
if(Math.max(a%row,b%row,d%row)<=M)facing+=side*crossX(a,b,d);
}
if(facing<0){for(let i=0;i<I.length;i+=3){const v=I[i+1];I[i+1]=I[i+2];I[i+2]=v;}g.index.needsUpdate=true;}
for(let i=0;i<=N;i++){
const k=i*row;
for(let j=0;j<=M;j++){
const v=j/M,q=k+j,y=P.getY(q),z=P.getZ(q);
P.setX(q,side*(chaserSide209(y,z,F,R)+.0015+.003*Math.pow(1-v,2)));
}
const lip=side*P.getX(k);
P.setX(k+M+1,side*(lip-.017));
P.setX(k+M+2,side*Math.min(side*P.getX(k+M+2),lip-.035));
}
g.computeVertexNormals();
const norm=g.attributes.normal,e=.002;
for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
const q=i*row+j,y=P.getY(q),z=P.getZ(q);
const dy=(chaserSide209(y-e,z,F,R)-chaserSide209(y+e,z,F,R))/(2*e);
const dz=(chaserSide209(y,z-e,F,R)-chaserSide209(y,z+e,F,R))/(2*e);
const v=new THREE.Vector3(side,dy,dz).normalize();norm.setXYZ(q,v.x,v.y,v.z);
}
norm.needsUpdate=true;
for(let i=0;i<g.groups[0].count;i+=3){
const ids=[I[i],I[i+1],I[i+2]],[a,b,d]=ids,ay=P.getY(a),az=P.getZ(a),by=P.getY(b)-ay,bz=P.getZ(b)-az,dy=P.getY(d)-ay,dz=P.getZ(d)-az,det=by*dz-bz*dy;
if(Math.abs(det)<1e-10)continue;const face={ids,ay,az,by,bz,dy,dz,det};
const ymin=Math.floor(Math.min(ay,ay+by,ay+dy)/res),ymax=Math.floor(Math.max(ay,ay+by,ay+dy)/res),zmin=Math.floor(Math.min(az,az+bz,az+dz)/res),zmax=Math.floor(Math.max(az,az+bz,az+dz)/res);
for(let y=ymin;y<=ymax;y++)for(let z=zmin;z<=zmax;z++){const key=y+':'+z;let a=cells.get(key);if(!a)cells.set(key,a=[]);a.push(face);}
}
let recessed=0;
for(let i=0;i<p.count;i++){
const x=p.getX(i)*side,y=p.getY(i),z=p.getZ(i);if(x<.57||(ext&&ext.getX(i)<.25))continue;
const faces=cells.get(Math.floor(y/res)+':'+Math.floor(z/res));if(!faces)continue;
let hit=-1;for(const f of faces){const v=((y-f.ay)*f.dz-(z-f.az)*f.dy)/f.det,w=(f.by*(z-f.az)-f.bz*(y-f.ay))/f.det,u=1-v-w;if(Math.min(u,v,w)<-.0001)continue;hit=Math.max(hit,side*(P.getX(f.ids[0])*u+P.getX(f.ids[1])*v+P.getX(f.ids[2])*w));}
if(hit>.60&&x>hit-.003){p.setX(i,side*(hit-.003));recessed++;}
}
g.userData.seat209=recessed;P.needsUpdate=true;g.computeBoundingSphere();g.computeBoundingBox();
}
}
function orientPaintedArches211(c){
if(c.def.id==='chaser')return;
c.kit?.traverse(m=>{
const data=m.userData.arch130||m.userData.arch160;if(!data||!m.geometry.index)return;
const side=data.side??data.sx??(data.q%2===0?1:-1),g=m.geometry,P=g.attributes.position,N=g.attributes.normal,I=g.index.array;
const group=g.groups.find(q=>q.materialIndex===0);if(!group||!N)return;
const A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),U=new THREE.Vector3(),V=new THREE.Vector3();
const face=(i)=>{A.fromBufferAttribute(P,I[i]);B.fromBufferAttribute(P,I[i+1]);C.fromBufferAttribute(P,I[i+2]);U.subVectors(B,A);V.subVectors(C,A);return U.cross(V);};
let facing=0,area=0;
for(let i=group.start;i<group.start+group.count;i+=3){const v=face(i);facing+=side*v.x;area+=Math.abs(v.x);}
if(area>1e-8&&facing<-.60*area){
for(let i=0;i<I.length;i+=3){const v=I[i+1];I[i+1]=I[i+2];I[i+2]=v;}
g.index.needsUpdate=true;
}
const sums=new Float32Array(P.count*3);
for(let i=group.start;i<group.start+group.count;i+=3){
const f=face(i);if(f.x*side<=.25*f.length())continue;
for(let j=0;j<3;j++){const k=I[i+j]*3;sums[k]+=f.x;sums[k+1]+=f.y;sums[k+2]+=f.z;}
}
let corrected=0;
for(let i=0;i<P.count;i++){const k=i*3;A.set(sums[k],sums[k+1],sums[k+2]);if(A.lengthSq()<1e-16)continue;B.fromBufferAttribute(N,i);if(A.dot(B)<0){B.negate();N.setXYZ(i,B.x,B.y,B.z);corrected++;}}
N.needsUpdate=true;g.userData.arch211={corrected,side};
});
}
function ap1SeatRim206(c,g){
const p=g.attributes.position,n=g.attributes.normal,a=g.attributes.aExt;
const O=new THREE.Vector3(.535,.656,1.728),U=new THREE.Vector3(1,0,-.86).normalize(),N=new THREE.Vector3(.86,.68,1).normalize(),V=new THREE.Vector3().crossVectors(N,U);
const Q=new THREE.Vector3(),W=new THREE.Vector3(),M=new THREE.Vector3();
const clamp=(a,b,x)=>Math.min(b,Math.max(a,x));
const smooth=(a,b,x)=>{let t=clamp(0,1,(x-a)/(b-a));return t*t*(3-2*t)};
const bands=[1.30,1.33,1.40,1.48,1.55,1.45,1.36,1.36,1.36,1.34,1.30,1.26,1.25,1.24,1.25,1.30,1.38,1.43,1.44,1.42,1.35,1.30,1.25,1.27];
const shoulder=[.005,.014,.025,.042,.044,.008,-.004,.003,.012,.014,.009,-.002,-.018,-.022,-.021,.009,.023,.032,.038,.036,.027,.008,-.007,-.001];
function local(x,y){
let u=x/.285,v=(y-.058*u-.008*(1-2*u*u))/(.081+.024*u);
let rad=Math.pow(Math.pow(Math.abs(u),2.26)+Math.pow(Math.abs(v),2.26),1/2.26);
let ang=(Math.atan2(v,u)*12/Math.PI+24)%24,j=Math.floor(ang),k=(j+1)%24,f=smooth(0,1,ang-j);
let d=.022-.009*u-.028*u*u-.006*v*v+.001*u*v;
let outer=bands[j]*(1-f)+bands[k]*f,far=shoulder[j]*(1-f)+shoulder[k]*f;
return {rad,outer,z:d+.003+(far-d-.003)*smooth(1.015,outer,rad)};
}
for(let i=0;i<p.count;i++){
if(a&&a.getX(i)<.6)continue;
const x=p.getX(i),y=p.getY(i),z=p.getZ(i),sg=x<0?-1:1;
if(Math.abs(x)<.23||Math.abs(x)>.84||y<.36||y>.98||z<1.37||z>2.12)continue;
Q.set(Math.abs(x),y,z).sub(O);
const u=Q.dot(U),v=Q.dot(V),h=Q.dot(N),f=local(u,v);
if(f.rad<.72||f.rad>f.outer||h<-.095||h>.125)continue;
let weight=smooth(.72,.93,f.rad)*(1-smooth(1.13,f.outer,f.rad));
let delta=clamp(-.075,.075,f.z-h)*weight;
if(Math.abs(delta)<.00001)continue;
p.setXYZ(i,x+sg*N.x*delta,y+N.y*delta,z+N.z*delta);
if(n){
const e=.0005,du=(local(u+e,v).z-local(u-e,v).z)/(2*e),dv=(local(u,v+e).z-local(u,v-e).z)/(2*e);
W.copy(N).addScaledVector(U,-du).addScaledVector(V,-dv).normalize();W.x*=sg;
M.fromBufferAttribute(n,i);
if(M.dot(W)>-.12){M.lerp(W,weight).normalize();n.setXYZ(i,M.x,M.y,M.z)}
}
}
p.needsUpdate=true;if(n)n.needsUpdate=true;
}
const shoulders10={rx7:[.021,.031],supra:[.025,.030],s2000:[.039,.044],chaser:[.016,.021]};
function recess12(id,y,z){
const fd=id==='rx7',v=(y-(fd?.474:.427))/(fd?.174:.094);
const u=(z-(fd?.707+.046*v:-.609+.056*v))/.185;
const groove=(y-(fd?.322+.103*(z+.05)**2:.342+.026*z))/.070;
if(!fd){
const u=(z+.592-.018*v)/.32,flare=Math.exp(-.86*v*v-.22*v**4);
return .024*flare*Math.exp(-u*u*(u<0?4.7:.42))+.004*Math.exp(-groove*groove-((z/.76)**4))
}
return (fd?.029:.021)*Math.exp(-u*u-v*v*(.75+.25*v*v))+(fd?.014:.006)*Math.exp(-groove*groove-((z/.76)**4))
}
function chaserSide209(y,z,F=1.4913,R=-1.2387){
const table=[[.14,.744],[.19,.778],[.225,.798],[.265,.819],[.305,.823],[.36,.814],[.425,.820],[.49,.829],[.55,.836],[.635,.835],[.73,.838],[.805,.842],[.855,.835],[.905,.808],[.955,.772],[1.015,.735],[1.065,.700]];
let i=0;while(i<table.length-2&&y>table[i+1][0])i++;
const [a,A]=table[i],[b,B]=table[i+1],u=Math.max(0,Math.min(1,(y-a)/(b-a))),lo=table[Math.max(0,i-1)],hi=table[Math.min(table.length-1,i+2)];
const m=(B-lo[1])/(b-lo[0])*(b-a),n=(hi[1]-A)/(hi[0]-a)*(b-a);
const smooth=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
const base=A+u*(m+u*(3*(B-A)-2*m-n+u*(m+n-2*(B-A))));
const f=Math.exp(-(((z-F)/.51)**2)),r=Math.exp(-(((z-R)/.53)**2));
const near=z>(F+R)*.5?F:R,rad=Math.hypot(z-near,y-.34);
const flange=.0065*Math.exp(-(((rad-.382)/.033)**2))*smooth(.21,.32,y)*(1-smooth(.79,.88,y));
const shape=base+.016*f+.021*r+flange+.004*Math.exp(-(((y-.865+.009*z)/.05)**2));
const endF=smooth(F+.25,2.25,z),endR=smooth(-R+.29,2.28,-z);
return shape-.083*endF-.084*endR;
}
function formWings179(c,meshes,studio=false){
const id=c.def.id;
if(id==='supra'&&typeof formSupra212==='function')return formSupra212(c,meshes,studio);
const [door,front,rear,h,radius,slope,reach,rocker]={
rx7:[.847,.025,.044,.874,.196,.031,1.87,.22],
supra:[.859,.032,.045,.969,.218,.019,1.94,.18],
s2000:[studio?.815:.787,studio?.052:.071,studio?.064:.067,.929,.221,.028,1.77,.21],
chaser:[studio?.858:.829,.021,.025,.994,.182,.014,2.01,.157]
}[id];
const fade=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const bell=x=>Math.exp(-x*x);
const [F,R]=meshes.find(g=>g.userData.axles4)?.userData.axles4||
[c.wheels[0].pivot.position.z,c.wheels[2]?.pivot.position.z??c.wheels[0].pivot.position.z-c.def.wb];
function section15(y,z){
const front=z>(F+R)*.5, offset=z-(front?F:R);
const a=Math.hypot(offset,y-.34), span=fade(.216,.318,y)*fade(.905,.793,y);
const crown=fade(.29,.50,y)*fade(.58,.47,a);
if(id==='chaser'){
const t=y-.807+.017*z;
return span*(.011*bell(t/.046)-.005*bell((t+.068)/.091)
+.008*bell((y-.512-.012*z)/.036)-.007*bell((y-.381)/.096)*bell(z/1.15))
+crown*.006*bell((a-.417)/.042)
}
if(id==='s2000'){
const t=y-.738+.025*z-.056*bell((z-R)/.53);
return span*(.014*bell(t/.092)-.010*bell((t+.128)/.136)
+.011*bell((y-.282-.019*z)/.048)*bell(z/.83))
+crown*(front?.008:.011)*bell((a-.427)/.064)
}
if(id==='rx7'){
const line=.648-.032*z+.062*bell((z-R)/.53);
return span*(.012*bell((y-line)/.119)-.010*bell((y-line+.155)/.113)*bell(z/.62)
+.007*bell((y-.278-.085*z*z)/.069)*bell(z/.73))
+crown*.005*bell((a-.432)/.068)
}
const haunch=bell((z-R-.08)/.59);
return span*(.014*haunch*bell((y-.699)/.14)+.011*bell((y-.743+.04*z)/.094)
-.010*bell((y-.565)/.112)*bell(z/.8)+.005*bell((y-.284)/.057)*bell(z/.82))
+crown*.008*bell((a-.426)/.067)
}
function dist(x,y,z){
const f=bell((z-F)/.51),b=bell((z-R)/(id==='rx7'?.68:.55));
const tail=Math.max(0,-z-Math.abs(R)-.20),nose=Math.max(0,z-F-.12);
const [riseF,riseR]=shoulders10[id];
const height=h-slope*z-.49*nose*nose-.197*tail*tail+riseF*f+riseR*b;
const bulge=front*f+rear*b;
let w=door+section15(y,z)+bulge-.22*tail*tail-.258*nose*nose-rocker*Math.max(0,.62-y)**2;
if(id==='supra'||id==='rx7')w-=recess12(id,y,z);
if(id==='chaser')w-=.007*fade(.63,.78,y);
if(id==='s2000')w+=sill11(y,z)-.009*bell(z/.64)*bell((y-.444)/.168);
const X=x-w+radius,Y=y-height+radius;
return Math.hypot(Math.max(0,X),.5*(Y+Math.sqrt(Y*Y+.0016)))+Math.min(0,Math.max(X,Y))-radius
}
for(const g of meshes){
if(!g.groups.length){fairUpper08(g,id);if(id==='s2000')mirrorAP13(g,studio)}
const p=g.attributes.position,n=g.attributes.normal;
const outer=g.groups.length?new Uint8Array(p.count):null;
if(outer)for(const part of g.groups)if(!part.materialIndex)
for(let j=part.start;j<part.start+part.count;j++)outer[g.index.getX(j)]=1;
for(let i=0;i<p.count;i++){
if(outer&&!outer[i])continue;
const x=p.getX(i),a=Math.abs(x),s=Math.sign(x),y=p.getY(i),z=p.getZ(i);
if(id==='chaser'){
const ext=g.attributes.aExt;
if(a<.58||y<.165||y>1.045||Math.abs(z)>2.24||(!outer&&ext&&ext.getX(i)<.37))continue;
const target=chaserSide209(y,z,F,R),nx=n.getX(i)*s;
const k=fade(.58,.725,a)*fade(.165,.23,y)*fade(1.045,.965,y)*fade(2.24,2.035,Math.abs(z))*
(outer?1:fade(-.02,.37,nx))*(outer?1:fade(.18,.115,Math.abs(a-target)));
if(k<=0)continue;
const movement=Math.max(-.105,Math.min(.105,target-a))*k;
p.setX(i,s*(a+movement));
const e=.002,dy=(chaserSide209(y-e,z,F,R)-chaserSide209(y+e,z,F,R))/(2*e),dz=(chaserSide209(y,z-e,F,R)-chaserSide209(y,z+e,F,R))/(2*e);
const normal=new THREE.Vector3(s,dy,dz).normalize(),old=new THREE.Vector3().fromBufferAttribute(n,i);
old.lerp(normal,k).normalize();n.setXYZ(i,old.x,old.y,old.z);
continue;
}
if(a<door-.224||y<.193||y>h+.063||Math.abs(z)>reach)continue;
const d=dist(a,y,z);
const k=fade(.193,.292,y)*fade(reach,reach-.225,Math.abs(z))*fade(door-.224,door-(id==="supra"&&z<-.26&&z>-.84&&y<.625?.143:.094),a)
*fade(h+.063,h-.028,y)*fade(.149,id==="supra"&&z<-.26&&z>-.84&&y<.625?.116:.079,Math.abs(d));
if(!k)continue;
const e=.001;
let A=a,B=y;
for(let j=0;j<3;j++){
const dx=dist(A+e,B,z)-dist(A-e,B,z),dy=dist(A,B+e,z)-dist(A,B-e,z);
const m=dist(A,B,z)*2*e/Math.max(1e-8,dx*dx+dy*dy);
A-=dx*m;B-=dy*m
}
const blend15=outer&&id==='supra'&&z<-.65&&z>R?fade(.375,.296,y):0;
if(blend15){
A=door+rear*bell((z-R)/.55)-rocker*(.62-y)**2-.032*blend15;
n.setXYZ(i,s,-.12,.025);
}
const lip09=outer?(id==='rx7'?.0016:.0008)*k:0;
p.setXYZ(i,s*(a+Math.max(k,blend15)*(A-a)+lip09),y+k*(B-y),z);
const nx=s*(dist(A+e,B,z)-dist(A-e,B,z)),ny=dist(A,B+e,z)-dist(A,B-e,z),nz=dist(A,B,z+e)-dist(A,B,z-e);
const t=k/(Math.hypot(nx,ny,nz)||1);
const X=n.getX(i)*(1-k)+nx*t,Y=n.getY(i)*(1-k)+ny*t,Z=n.getZ(i)*(1-k)+nz*t;
const l=Math.hypot(X,Y,Z)||1;n.setXYZ(i,X/l,Y/l,Z/l)
}
p.needsUpdate=n.needsUpdate=true;
if(id==='rx7'&&outer){
const group=g.groups[0],I=g.index.array,edges=new Map(),end=group.start+group.count;
for(let j=group.start;j<end;j+=3)for(let k=0;k<3;k++){
const a=I[j+k],b=I[j+(k+1)%3],h=Math.min(a,b)*65536+Math.max(a,b);
edges.set(h,edges.has(h)?null:[a,b])
}
const src=[],dup=new Map(),ix=[],origin=p.getZ(0)>0?F:R;
const radial=i=>Math.hypot(p.getZ(i)-origin,p.getY(i)-.34);
const copy=i=>{if(!dup.has(i))dup.set(i,p.count+src.push(i)-1);return dup.get(i)};
for(const pair of edges.values())if(pair){
const [a,b]=pair;if(Math.min(radial(a),radial(b))<.401)continue;
ix.push(b,a,copy(a),b,copy(a),copy(b))
}
if(ix.length){
for(const [name,a] of Object.entries(g.attributes)){
const n=a.itemSize,v=new a.array.constructor((p.count+src.length)*n);
v.set(a.array);src.forEach((i,j)=>v.set(a.array.subarray(n*i,n*i+n),(p.count+j)*n));
g.setAttribute(name,new THREE.BufferAttribute(v,n,a.normalized))
}
const P=g.attributes.position;
src.forEach((i,j)=>{
const x=p.getX(i),z=p.getZ(i),y=p.getY(i),f=(origin>0?.019:.013)/radial(i);
P.setXYZ(j+p.count,x-(origin>0?.005:.003)*Math.sign(x),y+(y-.34)*f,z+(z-origin)*f)
});
g.setIndex([...I.subarray(0,end),...ix,...I.subarray(end)]);
group.count+=ix.length;for(const q of g.groups.slice(1))q.start+=ix.length
}
}
g.computeBoundingSphere();g.computeBoundingBox()
}
}
function ap1RearWidth214(c,shells){
const R=c.glbMesh.geometry.userData.axles4?.[1]??c.wheels[2].base.z;
const sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
const f=(x,y,z)=>.043*Math.exp(-(((z-R)/.43)**2))*sm(.17,.34,y)*(1-sm(.845,.945,y))*sm(.52,.735,Math.abs(x));
for(const g of shells){
const p=g.attributes.position,n=g.attributes.normal,e=g.attributes.aExt,outer=g.groups.length?new Uint8Array(p.count):null;
if(outer)for(const part of g.groups)if(!part.materialIndex)for(let j=part.start;j<part.start+part.count;j++)outer[g.index.getX(j)]=1;
const keys=new Array(p.count),moves=new Map();
for(let i=0;i<p.count;i++){
const x=p.getX(i),y=p.getY(i),z=p.getZ(i),sg=Math.sign(x);
if(Math.abs(x)<.51||y<.16||y>.95||Math.abs(z-R)>.95)continue;
const key=[x,y,z].map(v=>Math.round(v*1e5)).join(':');keys[i]=key;
if(outer?!outer[i]:e&&e.getX(i)<.37)continue;
const d=f(x,y,z),h=.002;if(d<.00005)continue;
moves.set(key,{d:sg*d,fx:sg*(f(x+h,y,z)-f(x-h,y,z))/(2*h),fy:sg*(f(x,y+h,z)-f(x,y-h,z))/(2*h),fz:sg*(f(x,y,z+h)-f(x,y,z-h))/(2*h)});
}
for(let i=0;i<p.count;i++){
const m=moves.get(keys[i]);if(!m)continue;
const x=p.getX(i)+m.d,a=n.getX(i)/Math.max(.5,1+m.fx),b=n.getY(i)-a*m.fy,d=n.getZ(i)-a*m.fz,L=Math.hypot(a,b,d)||1;
p.setX(i,x);n.setXYZ(i,a/L,b/L,d/L);
}
p.needsUpdate=n.needsUpdate=true;g.computeBoundingSphere();g.computeBoundingBox();
}
}
function flank08(id,studio){
if(id==='chaser'||id==='supra'&&typeof formSupra212==='function'||id==='rx7'&&typeof rx7Side212==='function')return `
 vec3 panel08=${studio?'formed08':'vOP'};float y08=panel08.y,z08=panel08.z,x08=abs(panel08.x);
 float flankWeight22=paintW*(1.-smoothstep(.015,.42,dmgW))*smoothstep(.60,.755,abs(vOP.x))*smoothstep(.20,.29,vOP.y)*(1.-smoothstep(.965,1.04,vOP.y))*(1.-smoothstep(2.035,2.24,abs(vOP.z)));
 float quarter22=0.;vec3 guide22=normal,rearGuide22=normal,bend25=vec3(0.);
 ${lidNormal09(id)}
 geometryNormal=normal;
 `;
const [h,r,s,front,rear,f,b,end]={
rx7:[.874,.196,.031,.025,.044,1.264,-1.128,1.91],
supra:[.969,.218,.019,.032,.045,1.296,-1.237,1.99],
chaser:[.994,.182,.014,.021,.025,1.429,-1.176,2.09],
s2000:[.929,.221,.028,.052,.064,1.11,-1.237,1.83]
}[id];
const [F,R]=true?{rx7:[1.2804,-1.1446],supra:[1.3044,-1.2456],s2000:[1.1366,-1.2634],chaser:[1.4913,-1.2387]}[id]:[f,b];
const B=id==='rx7'?.68:.55;
const [riseF,riseR]=shoulders10[id];
return `
  vec3 panel08=${studio?'formed08':'vOP'};
  float y08=panel08.y,z08=panel08.z,x08=abs(panel08.x);
  float df08=z08-${F},db08=z08+${-R};
  float f08=exp(-df08*df08/.2601),b08=exp(-db08*db08/${B*B});
  float nose08=max(0.,df08-.12),tail08=max(0.,-db08-.20);
  float rise08=${riseF}*f08;
  float mid08=${h}-${r}-${s}*z08-.49*nose08*nose08-.197*tail08*tail08+rise08+${riseR}*b08;
  float dy08=y08-mid08;
  float arc08=clamp(.5*(dy08+sqrt(dy08*dy08+.0016))/${r},0.,.99);
  float side08=sqrt(1.-arc08*arc08);
  float lower08=-.38*max(.62-y08,0.);
  ${id==='s2000'?'lower08-=.54*(y08-.444)*exp(-2.44*z08*z08-35.43*(y08-.444)*(y08-.444));':''}
  float run08=${2*front/.2601}*df08*f08+${2*rear/(B*B)}*db08*b08+.516*nose08-.44*tail08;
  ${id==='s2000'?`
   float bend11=clamp((z08-.560)/.182,0.,1.);
   float h11=y08-.307-.007*z08+.054*bend11*bend11;
   float a11=(h11+.027)/.044,b11=(h11-.015)/.036;
   float ridge11=.002*exp(-a11*a11),valley11=.006*exp(-b11*b11);
   float e11=clamp((z08+.83)/.274,0.,1.),f11=clamp((.789-z08)/.105,0.,1.);
   float left11=e11*e11*(3.-2.*e11),right11=f11*f11*(3.-2.*f11);
   float rate11=left11*right11*(2.*a11*ridge11/.044-2.*b11*valley11/.036);
   lower08+=rate11;
   run08+=rate11*(-.007+(bend11<1.?.593407*bend11:0.))-(ridge11-valley11)*
    (6.*e11*(1.-e11)*right11/.274-6.*f11*(1.-f11)*left11/.105);
  `:''}
  float rib15=${({chaser:'(y08-.807+.017*z08)/.061',s2000:'(y08-.738+.025*z08-.056*b08)/.106',rx7:'(y08-.648+.032*z08-.062*b08)/.138',supra:'(y08-.743+.04*z08)/.123'})[id]};
  lower08+=${({chaser:'.193',s2000:'.158',rx7:'.117',supra:'.137'})[id]}*rib15*exp(-rib15*rib15);
  float fall08=${s}+.98*nose08-.394*tail08+7.689*df08*rise08+${2*riseR/(B*B)}*db08*b08;
  vec3 guide22=normalize(basis22*vec3(sign(panel08.x)*side08,arc08+lower08,side08*run08+arc08*fall08));
  float flankWeight22=paintW*(1.-smoothstep(.015,.42,dmgW))*smoothstep(${id==='s2000'&&!studio?'.575,.705':'.626,.755'},x08)*smoothstep(.205,.325,y08)
    *(1.-smoothstep(${r*.64},${r*1.04},dy08))*(1.-smoothstep(${end-.205},${end},abs(z08)));
  ${id==='supra'||id==='rx7'?`
   float v12=(y08-${id==='rx7'?'.474)/.174':'.427)/.094'};
   float u12=(z08-(${id==='rx7'?'.707+.046':'-.569+.018'}*v12))/.185;
   float slot12=length(vec2((u12 - ${id==='rx7'?'.28':'-.31'})*${id==='rx7'?'(3.7+.9*v12)':'(1.63+.59*v12)'},v12*1.06));
   float shadow12=1.-smoothstep(.38,1.,slot12);
   diffuseColor.rgb*=1.-flankWeight22*(${id==='supra'?'.44':'.58'}*shadow12+.09*(1.-shadow12)*exp(-u12*u12-v12*v12));
   flankWeight22*=1.-.26*exp(-.65*u12*u12-v12*v12);
  `:''}
  float quarter22=0.;
  vec3 rearGuide22=normal,bend25=vec3(0.);
  ${id==='s2000'&&!studio?`// V217: preserve the physical wing crest through the general hood-normal pass.
  vec3 apNative217=normal; float crest217=smoothstep(.43,.53,x08)*(1.-smoothstep(.755,.825,x08))*smoothstep(.70,.78,y08)*(1.-smoothstep(.93,.975,y08))*smoothstep(.48,.71,z08)*(1.-smoothstep(1.505,1.675,z08))*paintW*(1.-smoothstep(.015,.37,dmgW)); flankWeight22*=1.-.88*crest217;`:''}
  normal=normalize(mix(normal,guide22,flankWeight22*(1.-.115*smoothstep(.285,.38,y08)*(1.-smoothstep(.72,.79,y08)))));
  ${lidNormal09(id)}
  ${id==='s2000'&&!studio?`normal=normalize(mix(normal,apNative217,crest217)); guide22=normalize(mix(guide22,apNative217,crest217)); flankWeight22*=1.-crest217;`:''}
  geometryNormal=normal;
 `
}
function fairUpper08(g,id){
const p=g.attributes.position,n=g.attributes.normal;
const cells=new Map(),cell=(x,y,z)=>Math.floor(x*12)*65536+Math.floor(y*12)*256+Math.floor(z*12);
const key=i=>cell(Math.abs(p.getX(i)),p.getY(i),p.getZ(i));
const minY={rx7:.735,chaser:.844,s2000:.804,supra:.831}[id];
for(let i=0;i<p.count;i++){
if(p.getY(i)<minY-.06||n.getY(i)<.22)continue;
const k=key(i);let row=cells.get(k);if(!row)cells.set(k,row=[]);row.push(i)
}
const prev=p.array.slice(),N=n.array.slice();
for(const [k,row] of cells){
const near=[];
for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){
const q=cells.get(k+a*65536+b*256+c);if(q)near.push(...q)
}
for(const i of row){
const u=3*i,s=Math.sign(prev[u])||1,x=Math.abs(prev[u]),y=prev[u+1],z=prev[u+2];
if(y<minY||N[u+1]<.35)continue;
const nx=s*N[u],ny=N[u+1],nz=N[u+2];
let A=0,B=0,C=0,H=0,W=0;
const stride=Math.max(1,Math.floor(near.length/320));
for(let it=0;it<near.length;it+=stride){const j=near[it];
const v=j*3,dx=Math.abs(prev[v])-x,dy=prev[v+1]-y,dz=prev[v+2]-z;
const r=dx*dx+dy*dy+dz*dz;if(r>.0064)continue;
const X=(Math.sign(prev[v])||1)*N[v],Y=N[v+1],Z=N[v+2];
const dot=nx*X+ny*Y+nz*Z;if(dot<.72)continue;
const h=dx*nx+dy*ny+dz*nz;if(Math.abs(h)>.016)continue;
const w=(dot-.72)*(1-r/.0064)**2*(1-h*h/.000256)**2;
W+=w;A+=X*w;B+=Y*w;C+=Z*w;H+=w*.5*(h+dx*X+dy*Y+dz*Z)
}
if(W<.001)continue;
const m=Math.min(1,(y-minY)*13,(ny-.35)*3);
const edge13=id==='s2000'&&y<.94&&((x>.54&&z>-.95&&z<.35)||(z<-.78&&z>-1.19)||(z>.28&&z<.5));
const shift=Math.min(edge13?1.55:1,edge13?m*1.65:m)*H/W;
p.setXYZ(i,s*(x+nx*shift),y+ny*shift,z+nz*shift);
const a=nx*(1-m)+A*m/W,b=ny*(1-m)+B*m/W,c=nz*(1-m)+C*m/W,l=Math.hypot(a,b,c)||1;
n.setXYZ(i,s*a/l,b/l,c/l)
}
}
}
function seatTrim06(id,g){
const p=g.attributes.position;
for(let i=0;i<p.count;i++){
const y=p.getY(i),z=p.getZ(i);
if(z>-1.55)continue;
const f=id==='supra'?1:1-THREE.MathUtils.smoothstep(y,.681,.736);
p.setZ(i,z+.104*f)
}
p.needsUpdate=true;g.computeBoundingSphere()
}
function bumperScan07(g,sign,L,W,lo,hi){
const nx=128,ny=64,p=g.attributes.position.array,I=g.index.array;
const sx=nx/(W+.025),sy=ny/(hi-lo+.08),zmin=L-.65;
const a=new Float32Array((nx+1)*(ny+1));
for(let j=0;j<I.length;j+=3){
const A=3*I[j],B=3*I[j+1],C=3*I[j+2];
const za=sign*p[A+2],zb=sign*p[B+2],zc=sign*p[C+2];
if(Math.max(za,zb,zc)<zmin)continue;
const x=p[A]*sx,y=(p[A+1]-lo+.04)*sy,X=p[B]*sx,Y=(p[B+1]-lo+.04)*sy,U=p[C]*sx,V=(p[C+1]-lo+.04)*sy;
const l=Math.max(-nx,Math.ceil(Math.min(x,X,U))),r=Math.min(nx,Math.floor(Math.max(x,X,U)));
const b=Math.max(0,Math.ceil(Math.min(y,Y,V))),t=Math.min(ny,Math.floor(Math.max(y,Y,V)));
const det=(X-x)*(V-y)-(Y-y)*(U-x);if(Math.abs(det)<.00001)continue;
for(let v=b;v<=t;v++)for(let u=l;u<=r;u++){
const f=((u-x)*(V-y)-(v-y)*(U-x))/det,h=((v-y)*(X-x)-(u-x)*(Y-y))/det;
if(f<-.00001||h<-.00001||f+h>1.00001)continue;
const k=v*(nx+1)+Math.abs(u);
a[k]=Math.max(a[k],za+f*(zb-za)+h*(zc-za))
}
}
const smooth=new Float32Array(a.length);
for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){
let sum=0,w=0;
for(let v=Math.max(0,y-7);v<=Math.min(ny,y+7);v++)for(let u=Math.max(0,x-8);u<=Math.min(nx,x+8);u++){
const z=a[v*(nx+1)+u];if(z<zmin)continue;
const k=(9-Math.abs(x-u))*(8-Math.abs(y-v));w+=k;sum+=k*z
}
if(w)smooth[y*(nx+1)+x]=sum/w
}
return (x,y,base)=>{
const u=Math.min(nx-.001,Math.abs(x)*sx),v=Math.max(0,Math.min(ny-.001,(y-lo+.04)*sy));
const i=Math.floor(u),j=Math.floor(v),t=u-i,k=j*(nx+1)+i;
const row=h=>(smooth[h]||base)*(1-t)+(smooth[h+1]||base)*t;
const z=row(k)*(1-v+j)+row(k+nx+1)*(v-j);
return base+Math.max(-.122,Math.min(.118,z-base))
}
}
const lids07={
rx7:{hood:[.734,1.987,.625,.493,.105,.043],hc:[891,877,866,854,841,827,810,785,750,706,651],deck:[1.555,2.067,.602,.613,.077,.105],dc:[925,909,894,881,871,862,855,852,851,848,841],delta:[.015,.014]},
supra:{hood:[.779,2.123,.615,.465,.081,.132],hc:[1024,1019,1011,1002,992,978,961,938,902,851,779],deck:[1.658,2.156,.514,.603,.122,.133],dc:[1041,1035,1028,1020,1013,1009,1007,1006,1007,1005,998],delta:[-.014,.002]},
s2000:{hood:[.545,1.898,.633,.424,.099,.100],hc:[942,945,938,925,907,886,862,834,799,751,687],deck:[1.265,1.972,.531,.512,.082,.162],dc:[1029,1028,1025,1021,1016,1011,1006,1001,993,980,956],delta:[.008,.004]},
chaser:{hood:[1.035,2.242,.665,.575,.144,.153],hc:[1029,1026,1019,1008,995,980,962,941,915,882,846],deck:[1.627,2.243,.574,.554,.061,.112],dc:[1080,1074,1067,1060,1054,1049,1047,1044,1041,1033,1014],delta:[.024,.023]}
};
function lidHeight07(id,x,z,front=true){
const p=lids07[id],tab=front?p.hc:p.dc,[a,b,w,v,bow,crown]=front?p.hood:p.deck;
const t=Math.max(0,Math.min(1,(z-a)/(b-a))),i=Math.min(9,Math.floor(t*10)),u=t*10-i;
const m=i?(tab[i+1]-tab[i-1])*.5:tab[1]-tab[0],n=i<9?(tab[i+2]-tab[i])*.5:tab[10]-tab[9],d=tab[i+1]-tab[i];
const y=(tab[i]+u*(m+u*(3*d-2*m-n+u*(m+n-2*d))))*.001;
const r=Math.abs(x),bell=x=>Math.exp(-x*x),window=Math.sin(Math.PI*t);
if(!front){
const lip={rx7:.007,supra:.012,s2000:.004,chaser:.006}[id];
return y-crown*x*x-.013*(r/w)**6+lip*bell((t-.85)/.15)*(1-(r/w)**4)
}
const edge=w+(v-w)*t*(.7+.3*t);
let line;
if(id==='s2000')line=.009*bell((r-edge+.044)/.124)-.002*bell((r-edge+.176)/.102);
if(id==='chaser')line=.009*bell((r-.509+.148*t)/.061)-.004*bell((r-.424+.128*t)/.073);
if(id==='supra')line=.012*bell(r/(.31-.093*t))+.006*bell((r-edge+.063)/.096);
if(id==='rx7')line=.010*bell(r/.264)-.005*bell((r-.369)/.126)+.004*bell((r-.568)/.138)*bell((z-1.719)/.211);
return y-crown*x*x+window*line
}
function formLids07(g,id,studio){
const cfg=lids07[id];if(!cfg||!g.attributes.normal)return;
const P=g.attributes.position,N=g.attributes.normal;
const fade=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
for(const front of [true,false]){
const [a,b,w,v,bow]=front?cfg.hood:cfg.deck;
const height=(x,z)=>lidHeight07(id,x,z,front)+(studio?cfg.delta[front?0:1]:0);
for(let i=0;i<P.count;i++){
const x=P.getX(i),y=P.getY(i),z=P.getZ(i)*(front?1:-1),r=Math.abs(x);
if(z<a||z>b+.003||y<.56||r>Math.max(v,w)+.096)continue;
const t=(z-a)/(b-a),edge=w+(v-w)*t*(.7+.3*t);
const end=b-bow*(r/v)**2,h=height(x,z),dy=h-y;
const f=fade(a,a+.074,z)*fade(end+.004,end-.036,z)*fade(edge+.088,edge-.029,r)
*fade(.083,.027,Math.abs(dy))*fade(.14,.66,N.getY(i));
if(!f)continue;
const mix=front?.982:.958;
P.setY(i,y+mix*f*dy);
const nx=(height(x-.003,z)-height(x+.003,z))/.006,nz=(front?1:-1)*(height(x,z-.003)-height(x,z+.003))/.006;
const k=f*.992,l=Math.hypot(nx,1,nz),X=N.getX(i)*(1-k)+k*nx/l,Y=N.getY(i)*(1-k)+k/l,Z=N.getZ(i)*(1-k)+k*nz/l;
const m=Math.hypot(X,Y,Z)||1;N.setXYZ(i,X/m,Y/m,Z/m)
}
}
if(id==='s2000'||id==='chaser'){
const ap=id==='s2000',cx=ap?(studio?2.002:1.985):(studio?2.274:2.304);
for(let i=0;i<P.count;i++){
const x=P.getX(i),r=Math.abs(x),y=P.getY(i),z=-P.getZ(i);
if(z<cx-.186||y<.71||r>.64)continue;
const high=ap?.99:1.038,dist=y-(ap?.826:.84);
const roll=Math.max(0,y-high+.094),side=ap?.338:.153;
const depth=cx-side*x*x-.16*dist-4.1*roll*roll;
const k=fade(.712,.756,y)*fade(high,high-.053,y)*fade(ap?.606:.53,ap?.39:.283,r)*fade(.129,.05,Math.abs(z-depth))*fade(.03,.46,-N.getZ(i));
if(!k)continue;
P.setZ(i,-z+(z-depth)*k);
const A=2*side*x,B=.16+8.2*roll,l=Math.hypot(A,B,1),t=.96*k;
const X=N.getX(i)*(1-t)+A*t/l,Y=N.getY(i)*(1-t)+B*t/l,Z=N.getZ(i)*(1-t)-t/l;
const m=Math.hypot(X,Y,Z)||1;N.setXYZ(i,X/m,Y/m,Z/m)
}
}
P.needsUpdate=N.needsUpdate=true
}
function seamLid07(id,x,y,z){
const p=lids07[id];if(!p||y<.58)return 1;
const front=z>0,[a,b,w,v,bow]=front?p.hood:p.deck;
x=Math.abs(x);z=Math.abs(z);
if(z<a-.09||z>b+.015||x>.774||Math.abs(y-lidHeight07(id,x,z,front))>.127)return 1;
const t=Math.max(0,Math.min(1,(z-a)/(b-a)));
const edge=w+(v-w)*t*(.7+.3*t),start=a-(front?.156:.098)*x*x;
const end=b-bow*(x/v)**2;
const corner=(x,y,r)=>Math.hypot(Math.max(0,x+r),Math.max(0,y+r))+Math.min(0,Math.max(x+r,y+r))-r;
let d=Math.abs(corner(x-edge,Math.max(z-end,start-z),front?.038:.046));
if(!front&&z>b-.223&&x<edge-.012)d=1;
if(front&&id==='rx7'){
const dz=z-1.727+.195*(x-.59),t=THREE.MathUtils.clamp(.5+dz/.314,0,1);
const lamp=corner(Math.max(.426+.062*t-x,x-.702+.059*t-.148*t*(1-t)),Math.abs(dz)-.157,.018+.022*t*t);
if(z>1.54&&x>.412)d=Math.min(lamp>0?d:1,Math.abs(lamp))
}
return d
}
function lidGLSL07(id){
const p=lids07[id];if(!p)return '';
const [a,b,w,v,bow]=p.deck.map(x=>x.toFixed(5));
const [ha,hb,hw,hv,hd]=p.hood.map(x=>x.toFixed(5));
return `
 if(vON.y>.18&&sy13>.59&&dx13<.79){
  float x07=dx13,z07=abs(sz13);
  bool f07=sz13>0.;
  float a07=f07?${ha}:${a},b07=f07?${hb}:${b},w07=f07?${hw}:${w},v07=f07?${hv}:${v};
  float t07=clamp((z07-a07)/(b07-a07),0.,1.);
  float e07=mix(w07,v07,t07*(.7+.3*t07));
  float end07=b07-(f07?${hd}:${bow})*x07*x07/(v07*v07);
  float start07=a07-(f07?.156:.098)*x07*x07;
  float r07=f07?.038:.046;
  vec2 q07=vec2(x07-e07,max(z07-end07,start07-z07))+r07;
  float seam07=abs(length(max(q07,0.))+min(0.,max(q07.x,q07.y))-r07);
  if(!f07&&z07>b07-.223&&x07<e07-.012)seam07=1.;
  ${id==='rx7'?`if(f07&&z07>1.54&&x07>.412){
   float dz13=z07-1.727+.195*(x07-.59),t13=clamp(.5+dz13/.314,0.,1.);
   vec2 l07=vec2(max(.426+.062*t13-x07,x07-.702+.059*t13-.148*t13*(1.-t13)),abs(dz13)-.157)+(.018+.022*t13*t13);
   float lid13=length(max(l07,0.))+min(0.,max(l07.x,l07.y))-(.018+.022*t13*t13);seam07=min(lid13>0.?seam07:1.,abs(lid13));
  }`:''}
  if(z07>a07-.10&&z07<b07+.023&&(f07||sy13<${(p.dc[0]/1000+.042).toFixed(4)})){
   dkGap=min(dkDoor,seam07);
   dkWidth=clamp(.65*(fwidth(x07)+fwidth(z07)),.001,.012);
  }
 }`
}
function lidNormal09(id){
const cfg=lids07[id],f=v=>v.toFixed(6);
return [true,false].map(front=>{
const [a,b,w,v,bow,crown]=front?cfg.hood:cfg.deck;
const tab=front?cfg.hc:cfg.dc,slopes=tab.map((y,i)=>(tab[Math.max(i-1,0)]-tab[Math.min(i+1,10)])*.01/((b-a)*(i===0||i===10?1:2)));
let slope=f(slopes[0]);
for(let i=1;i<=10;i++)slope='mix('+slope+','+f(slopes[i])+',smoothstep('+f((i-1)/10)+','+f(i/10)+',t09))';
return `{
   float z09=${front?'':'-'}z08;
   if(z09>${f(a-.045)} && z09<${f(b+.035)} && y08>.55 && x08<.815){
    float t09=clamp((z09-${f(a)})/${f(b-a)},0.,1.);
    float e09=mix(${f(w)},${f(v)},t09*(.7+.3*t09));
    float edge09=x08-e09;
    float slope09=${slope};
    float cross09=${f(2*crown)}*x08+${front?'.17':'.22'}*smoothstep(-.157,.112,edge09);
    ${front&&id==='s2000'?'cross09+=.74*(edge09+.055)*exp(-65.*(edge09+.055)*(edge09+.055))*sin(3.14159*t09);':''}
    vec3 n09=normalize(basis22*vec3(sign(panel08.x)*cross09,1.,${front?'':'-'}slope09));
    float k09=smoothstep(${f(a-.045)},${f(a+.079)},z09)*(1.-smoothstep(${f(b-.09)},${f(b+.035)},z09))
     *(1.-smoothstep(.028,.161,edge09))*smoothstep(.29,.69,vON.y)
     *paintW*(1.-smoothstep(.01,.37,dmgW));
    // Composite the two fields once. Use their union for clearcoat too.
    ${front&&id==='chaser'?'k09*=1.-(1.-smoothstep(.285,.425,x08))*smoothstep(2.108,2.204,z09+.36*x08*x08);':''}
    float coverage10=k09+flankWeight22*(1.-k09);
    guide22=normalize(mix(guide22,n09,k09/max(.00001,coverage10)));
    normal=normalize(mix(normal,n09,k09));
    flankWeight22=coverage10;
   }
  }`
}).join('\n')
}
function nose11(g,studio){
const P=g.attributes.position,N=g.attributes.normal;
if(!N)return;
const clamp=x=>Math.min(1,Math.max(0,x));
const step=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const end=studio?2.244:2.271,base=studio?.842:.833;
const span=studio?.114:.129;
function arc(t){
const u=1-t;
return [end-span*u*u-.015*u*t,base+.008*u+(studio?.050:.040)*(1-t*t)]
}
for(let i=0;i<P.count;i++){
const x=P.getX(i),r=Math.abs(x),y=P.getY(i),z=P.getZ(i);
if(r>.43||z<2.015||y<.641||y>.98)continue;
const weight=step(.425,.297,r)*step(2.025,2.135,z);
const a=z+.36*x*x,h=base-.035*x*x,q=a-end-(y-h);
if(q>0){
const dst=end+.14*(h-y)-.36*x*x-.040*step(.0,.034,q);
const k=weight*step(.647,.69,y)*step(.372,.291,r);
P.setZ(i,z+k*(dst-z));continue
}
let l=0,u=1;
for(let j=0;j<13;j++){
const t=(l+u)/2,[Z,Y]=arc(t);
if(Z-end-(Y-base)<q)l=t;else u=t
}
const t=(l+u)/2,[Z,Y]=arc(t),dz=Z-a,dy=Y-.035*x*x-y;
const k=weight*step(0,.35,t)*step(.1,.037,Math.hypot(dy,dz));
if(!k)continue;
P.setXYZ(i,x,y+k*dy,z+k*dz);
const nz=.008+(studio?.10:.08)*t,ny=2*span*(1-t)-.015*(1-2*t);
const nx=x*(.72*nz+.07*ny),len=Math.hypot(nx,ny,nz);
const X=(1-k)*N.getX(i)+k*nx/len,Y1=(1-k)*N.getY(i)+k*ny/len,Z1=(1-k)*N.getZ(i)+k*nz/len;
const m=Math.hypot(X,Y1,Z1)||1;N.setXYZ(i,X/m,Y1/m,Z1/m)
}
P.needsUpdate=N.needsUpdate=true
}
function sill11(y,z){
const t=Math.max(0,Math.min(1,(z-.560)/.182));
const h=y-.307-.007*z+.054*t*t;
const u=Math.max(0,Math.min(1,(z+.83)/.274)),v=Math.max(0,Math.min(1,(.789-z)/.105));
return u*u*(3-2*u)*v*v*(3-2*v)*(.002*Math.exp(-(((h+.027)/.044)**2))-.006*Math.exp(-(((h-.015)/.036)**2)))
}
function mirrorAP13(g,studio){
const P=g.attributes.position,R=g.attributes.aRest72||P,N=g.attributes.normal;
const sm=THREE.MathUtils.smoothstep;
for(let i=0;i<P.count;i++){
const x=R.getX(i),y=R.getY(i),z=R.getZ(i)-(x>0?-.042:.060),ax=Math.abs(x);
if(ax<.625||y<.85||y>1.115||z<-.15||z>.195)continue;
const w=sm(ax,.625,.704)*sm(y,.85,.925)*(1-sm(y,1.015,1.115))*sm(z,-.15,-.085)*(1-sm(z,.12,.195));
const sign=Math.sign(x),a=Math.abs(P.getX(i)),h=studio?.886:.866,edge=studio?.709:.647;
const squeeze=(v,c,span)=>v-Math.max(0,v-c)*(1-Math.exp(-Math.max(0,v-c)/span));
P.setXYZ(i,sign*(a+(squeeze(a,edge,.035)-a)*w),P.getY(i)+(squeeze(P.getY(i),h,.055)-P.getY(i))*w,P.getZ(i));
}
P.needsUpdate=true;
}
function registerAxles13(c,shells){
const front=c.wheels[0].base.z,rear=c.wheels[2].base.z;
const delta=({chaser:2.73,s2000:2.4,supra:2.55,rx7:2.425}[c.def.id]-front+rear)/2;
const sm=THREE.MathUtils.smoothstep;
const fd220=c.def.id==='rx7'&&!!c.glbMesh.geometry.userData.rx7Fender160?.archFit220;
const scan=c.glbMesh.userData.wheels.map(w=>({...w}));
c.glbMesh.userData.wheels=scan;
for(const g of new Set(shells)){
if(g!==c.glbMesh.geometry&&!fd220)continue;
const p=g.attributes.position,n=g.attributes.normal;
for(let i=0;i<p.count;i++){
const z=p.getZ(i),x=p.getX(i),y=p.getY(i),q=z>(front+rear)*.5;
const shift=(q?delta:-delta),d=z-(q?front:rear);
const weight=(1-sm(Math.abs(d),.455,.842))*sm(Math.abs(x),.365,.56)*(1-sm(y,.77,1.028));
if(weight)p.setZ(i,z+weight*shift)
}
p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere()
}
for(const parent of c.trim36||[])parent.traverse?.(m=>{
const d=m.userData.body211;if(!d||!m.geometry)return;
const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,saved=n.array.slice();
for(let j=1;j<=d.K;j++)for(let i=0;i<=d.N;i++){
const k=j*(d.N+1)+i,z=p.getZ(k),x=p.getX(k),y=p.getY(k),q=z>(front+rear)*.5;
const weight=(1-sm(Math.abs(z-(q?front:rear)),.455,.842))*sm(Math.abs(x),.365,.56)*(1-sm(y,.77,1.028))*sm(j/d.K,0,.7);
if(weight)p.setZ(k,z+(q?delta:-delta)*weight);
}
p.needsUpdate=true;g.computeVertexNormals();
for(let i=0;i<=d.N;i++)g.attributes.normal.setXYZ(i,saved[3*i],saved[3*i+1],saved[3*i+2]);
g.attributes.normal.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
});
c.wheels.forEach((w,i)=>{
const dz=i<2?delta:-delta;
w.pivot.position.z=w.base.z=scan[i].cz+=dz;
const flare=c.flares38?.[i];if(flare)flare.cz+=dz;
for(const o of new Set([...(flare?.parts||[]),...(c.archBacking136?.[i]||[])])){
if(shells.includes(o.geometry)){if(!fd220)o.geometry.translate(0,0,dz);o.geometry.computeBoundingSphere()}else o.position.z+=dz;
if(o.userData.arch160)o.userData.arch160.cz+=dz;
if(o.userData.jounceOpening203)o.userData.jounceOpening203.cz+=dz;
}
delete w.jounceOpening203;
})
}
