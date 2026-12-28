// Mid Night — a continuous, optional Wangan encounter. No snap to a route,
// teleport to a separate scene or free car. All convoy motion is integrated.
const MN146_PROFILES=[
 {id:'p930',ps:CREW_POWER185.p930,color:'#682338',rim:'#c4a26b',accel:8.6,brake:9.6,grip:1.13,lane:1,gap:112},
 {id:'rx7',ps:CREW_POWER185.rx7,color:'#254b90',rim:'#bd995d',accel:8.0,brake:9.3,grip:1.12,lane:3,gap:87},
 {id:'supra',ps:CREW_POWER185.supra,color:'#bcc4ca',rim:'#686c74',accel:7.8,brake:9.6,grip:1.10,lane:0,gap:62},
 {id:'r34',ps:CREW_POWER185.r34,color:'#393f49',rim:'#9fa5ad',accel:8.2,brake:10.1,grip:1.16,lane:4,gap:36}
];
const mnWrap146=(s,L)=>((s+L)%L+L)%L;
function mnDiff146(a,b,L){let d=mnWrap146(a-b,L);return d>L/2?d-L:d}
function mnPoint146(T,s,lat=0){
 const f=mnWrap146(s,T.len)/T.ds,i=Math.floor(f),j=(i+1)%T.N,t=f-i;
 const lx=lerp(T.LX[i],T.LX[j],t),lz=lerp(T.LZ[i],T.LZ[j],t),tx=lerp(T.TX[i],T.TX[j],t),tz=lerp(T.TZ[i],T.TZ[j],t);
 return {x:lerp(T.X[i],T.X[j],t)+lx*lat,z:lerp(T.Z[i],T.Z[j],t)+lz*lat,y:lerp(T.Y[i],T.Y[j],t),lx,lz,tx,tz,h:Math.atan2(tx,tz),i,t}
}
function mnPlanSite152(T,start){
 // On the long, level main straight. Fixed endpoints correspond to actual
 // sampled segments so road and moving gate share exactly the same vertices.
 const i0=Math.round(start/T.ds),i1=Math.round((start+400)/T.ds),a=i0*T.ds,b=i1*T.ds,len=b-a,hw=T.halfW;
 // A separate ramp, central sound-barrier island, and paved 105m stopping
 // area. Two connections to the main carriageway make it driveable both ways.
 const shape=[[0,hw,hw],[18,hw-1.6,hw+4.4],[45,hw-1.8,hw+12],[65,hw,hw+19],
  [100,20,45],[130,25,61],[160,25,62],[255,25,62],[280,24,52],
  [315,21,40],[340,hw,hw+15],[360,hw-1.5,hw+8],[382,hw-1.4,hw+3],[400,hw,hw]];
 const nodes=shape.map(p=>[p[0]/400*len,p[1],p[2]]);
 function bounds(s){
   const u=clamp(s-a,0,len);let k=0;while(k<nodes.length-2&&nodes[k+1][0]<u)k++;
   const p=nodes[k],q=nodes[k+1],t=(u-p[0])/(q[0]-p[0]);return [lerp(p[1],q[1],t),lerp(p[2],q[2],t)]
 }
 // Construct road edges from sampled vertices, incl. island wall and exact
 // entrance breakpoints. Query and mesh reference these same edges.
 const rings=[];for(let i=i0;i<=i1;i++){const s=i*T.ds;const [lo,hi]=bounds(s);rings.push({s,lo,hi})}
 const joins=rings.filter(r=>r.lo>hw+.0001);const enter=joins[0].s,leave=joins.at(-1).s;
 const edges=[];const edge=(s0,d0,s1,d1,side)=>{
  const p=mnPoint146(T,s0,d0),q=mnPoint146(T,s1,d1),dx=q.x-p.x,dz=q.z-p.z,L=Math.hypot(dx,dz)||1;
  edges.push({x:p.x,z:p.z,x2:q.x,z2:q.z,dx,dz,ll:L*L,nx:dz/L*side,nz:-dx/L*side,s0,s1,d0,d1,side});
 };
 // Main right edge before/after mouths and alongside the middle island.
 edge(a-100,hw,a,hw,1);edge(b,hw,b+100,hw,1);
 for(let i=0;i<rings.length-1;i++){
  const p=rings[i],q=rings[i+1];edge(p.s,p.hi,q.s,q.hi,1);
  if(p.lo>hw+.0001&&q.lo>hw+.0001)edge(p.s,p.lo,q.s,q.lo,-1);
 }
 edge(enter,hw,leave,hw,1);
 // The short connecting pieces at the exact island ends close the island.
 edge(enter,hw,enter,joins[0].lo,-1);edge(leave,joins.at(-1).lo,leave,hw,-1);
 const buckets=new Map();for(let key=Math.floor((a-20)/10);key<=Math.floor((b+20)/10);key++){const s=key*10+5;buckets.set(key,edges.filter(e=>e.s1>s-85&&e.s0<s+85))}
 const result={a,b,i0,i1,enter,leave,len,nodes,rings,edges,buckets,hw,bounds,open:false,group:null,gates:[],cars:[],phase:'wait',age:0,waiting:0,follow:0,lost:0,retries:0,ready:false};
 result.gate=i=>i>=i0&&i<i1&&(i*T.ds<enter-1e-4||i*T.ds>=leave-1e-4);
 result.site=i=>i*T.ds>=a-10&&i*T.ds<=b+10;
 result.inParking=(s,lat)=>s>=a+159&&s<=a+256&&lat>=29&&lat<=59;
 result.pathLat=s=>{const [lo,hi]=bounds(s);return (s<a+132)?lerp(8.35,Math.min(49,(lo+hi)*.5),clamp((s-a)/62,0,1)):49};
 return result
}
// Entrances permanently belong to the same road network. Only the chosen
// gated site is revealed; no scenery relocates with the player's camera.
function mnPlan146(T){
 const starts=[560,1510,2440,4050,5070];
 const sites=starts.map(s=>mnPlanSite152(T,s));
 const keys=['a','b','i0','i1','enter','leave','len','nodes','rings','edges','buckets','hw','bounds','pathLat','inParking','mapPath','paLights','group','gates'];
 const M={sites,siteKeys152:keys,selected152:sites[0],phase:'wait',age:0,waiting:0,follow:0,lost:0,retries:0,ready:false,cars:[],open:false};
 M.gate=i=>sites.some(o=>o.gate(i));M.site=i=>sites.some(o=>o.site(i));
 mnSelectSite152(T,M,sites[0]);
 T.midnight146=M;return M;
}
function mnSelectSite152(T,M,site){
 if(!site||M.open&&M.selected152!==site)return false;
 M.selected152=site;for(const k of M.siteKeys152)M[k]=site[k];return true;
}

function mnReserve146(T,x,z,pad=0){
 const M=T.midnight146;if(!M)return false;
 const q=T.query(x,z,-1,{});return (M.sites||[M]).some(o=>q.s>o.a-pad&&q.s<o.b+pad&&q.lat>1-pad&&q.lat<77+pad)
}
function mnDriveQuery146(T,q,x,z){
 const M=T.midnight146;if(!M?.open||q.s<M.a-12||q.s>M.b+12||q.lat<0){delete q.mn146;return q}
 const rawLat=q.lat,rawS=q.s,hw=M.hw,[lo,hi]=M.bounds(rawS);
 const inside=rawLat<=hw+1e-6||rawS>=M.a&&rawS<=M.b&&rawLat>=lo-1e-6&&rawLat<=hi+1e-6;
 // Signed distance to the true union boundary rather than a symmetric ribbon
 // around one route, so the island and both off-ramp openings are physical.
 let best=Infinity,ee=null,xx=0,zz=0;
 for(const e of M.buckets.get(Math.floor(rawS/10))||M.edges){
  if(e.s0>rawS+100||e.s1<rawS-100)continue;
  const u=clamp(((x-e.x)*e.dx+(z-e.z)*e.dz)/e.ll,0,1),ax=e.x+e.dx*u,az=e.z+e.dz*u,d=(x-ax)**2+(z-az)**2;
  if(d<best){best=d;ee=e;xx=ax;zz=az}
 }
 if(!ee)return q;
 const dis=Math.sqrt(best),sg=inside?-1:1;
 // The actual unit normal to a corner is directed between point and edge;
 // at the exact boundary the precomputed outward normal is stable.
 const nx=dis>1e-6?sg*(x-xx)/dis:ee.nx,nz=dis>1e-6?sg*(z-zz)/dis:ee.nz;
 q.mn146=true;q.mnLat146=rawLat;q.hw=80;q.lat=80+sg*dis;q.lx=nx;q.lz=nz;
 q.cx=x-q.lat*nx;q.cz=z-q.lat*nz;return q
}
function mnReveal146(T,open){
 const M=T.midnight146;if(!M)return;
 M.open=!!open;
 if(T.visualLights52){T.visualLights52=T.visualLights52.filter(l=>!l.mn146);if(M.open&&M.paLights)T.visualLights52.push(...M.paLights)}
 for(const site of M.sites||[M]){const shown=M.open&&site===M.selected152;if(site.group)site.group.visible=shown;for(const gate of site.gates||[])gate.visible=!shown}
}
function mnMakeRoad146(T,grp){
 const M=T.midnight146;for(const site of M.sites||[M])mnMakeSiteRoad152(T,grp,site);mnSelectSite152(T,M,M.selected152);
}
function mnMakeSiteRoad152(T,grp,M){
 const branch=new THREE.Group();M.group=branch;branch.name='Mid Night hidden access road';grp.add(branch);branch.visible=false;
 const positions=[],uv=[],tri=[];
 for(const r of M.rings){for(const lat of [Math.max(M.hw,r.lo),r.hi]){const p=mnPoint146(T,r.s,lat);positions.push(p.x,p.y+.006,p.z);uv.push(lat/10,r.s/10)}}
 for(let i=0;i<M.rings.length-1;i++){let k=i*2;tri.push(k,k+2,k+1,k+1,k+2,k+3)}
 const road=new THREE.BufferGeometry();road.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));road.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));road.setIndex(tri);road.computeVertexNormals();
 const asphalt=urbanTexture65(grp,'parking-asphalt.jpg','#77797d').tex,mat=new THREE.MeshStandardMaterial({map:asphalt,color:C('#d1d1d3'),roughness:.91,side:THREE.DoubleSide});
 const slab=new THREE.Mesh(road,mat);slab.receiveShadow=true;branch.add(slab);
 const solid=[],paint=[],lamp=[],metal=[],signs=[];
 // Elevated service lay-by is a widened road deck with a structural slab
 // and columns, not floating asphalt. Grade of all sampled rings is level.
 if(mnPoint146(T,(M.a+M.b)*.5).y>2){
  const pos=[],ix=[];for(const ring of M.rings){for(const [d,dy] of [[Math.max(M.hw,ring.lo),-.025],[ring.hi,-.025],[ring.hi,-1.2],[Math.max(M.hw,ring.lo),-1.2]]){const p=mnPoint146(T,ring.s,d);pos.push(p.x,p.y+dy,p.z)}}
  for(let i=0;i<M.rings.length-1;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;ix.push(a,b,a+4,b,b+4,a+4)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();
  const deck=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:C('#777c82'),roughness:.92,side:THREE.DoubleSide}));deck.receiveShadow=true;branch.add(deck);
  for(let a=M.a+70;a<M.b-45;a+=35){const [lo,hi]=M.bounds(a);for(const d of [Math.max(M.hw+4,lo+2.5),hi-3]){if(d>=hi-1)continue;const p=mnPoint146(T,a,d),h=Math.max(2,p.y-1.16);solid.push({x:p.x,y:h*.5,z:p.z,sx:2.5,sy:h,sz:2.8,c:'#7d8082',ry:p.h})}}
 }

 const box=(list,s,offset,y,w,h,l,c,angle=0)=>{const p=mnPoint146(T,s,offset);list.push({x:p.x,y:p.y+y,z:p.z,sx:w,sy:h,sz:l,c,ry:p.h+angle})};
 const edgeBox=(list,e,off,y,w,h,c)=>{
  const midX=(e.x+e.x2)*.5,midZ=(e.z+e.z2)*.5,len=Math.sqrt(e.ll);
  if(len<.002)return;
  list.push({x:midX+e.nx*off,y:mnPoint146(T,(e.s0+e.s1)*.5).y+y,z:midZ+e.nz*off,sx:w,sy:h,sz:len+.025,c,ry:Math.atan2(e.dx,e.dz)});
 };
 for(const e of M.edges){
   if(e.s0<M.a-.05||e.s1>M.b+.05||e.d0===M.hw&&e.d1===M.hw)continue;
   edgeBox(solid,e,.25,.35,.50,.70,'#777a79');
   edgeBox(metal,e,.25,.96,.13,.10,'#9b9e9c');
   edgeBox(paint,e,-.35,.025,.11,.015,'#c7c7bc');
 }
 // Entrance chevrons, lane paint and 10 separate stall lines. Keep them just
 // above asphalt and out of the visible main five-lane strip.
 for(let s=M.a+12;s<M.a+96;s+=8){const [lo,hi]=M.bounds(s);if(hi-lo>3)box(paint,s,Math.max(M.hw+1,(lo+hi)*.5),.026,.13,.015,3.8,'#d0d0bf',.72)}
 for(let s=M.a+100;s<M.a+147;s+=8)box(paint,s,M.pathLat(s),.027,.10,.018,4,'#ddddcb',.32);
 for(let s=M.a+162;s<=M.a+254;s+=8){
  box(paint,s,55,.027,6.1,.018,.12,'#d8d8d0');box(paint,s,52,.027,.10,.018,5.4,'#d8d8d0')
 }
 // Four lit PA lamps; all fixtures behind the actual parking stalls.
 for(const s of [M.a+150,M.a+186,M.a+222,M.a+249]){
  box(solid,s,61,.38,.9,.76,.9,'#767a7c');box(metal,s,61,3.4,.15,6.1,.15,'#59616a');
  box(metal,s,59.7,6.1,2.7,.11,.15,'#59616a');box(lamp,s,58.4,6.02,1.05,.14,.42,'#fff2d6');
  const p=mnPoint146(T,s,58.4);(M.paLights||(M.paLights=[])).push({x:p.x,y:p.y+5.95,z:p.z,c:'#fff0cc',i:1.55,range:33,mn146:true})
 }
 // Inner island lamps provide useful light even in the middle of the lot;
 // the poles are all beyond the actual union collision boundary.
 for(const s of [M.a+157,M.a+201,M.a+244]){
  box(solid,s,23.5,.34,.68,.68,.68,'#72777b');box(metal,s,23.5,3.35,.14,5.9,.14,'#555d65');
  box(metal,s,26,6.17,5,.12,.17,'#5e656b');box(lamp,s,28.35,6.08,.85,.13,.43,'#e6f4ff');
  const p=mnPoint146(T,s,28.35);M.paLights.push({x:p.x,y:p.y+5.95,z:p.z,c:'#e6f4ff',i:1.35,range:32,mn146:true});
 }

 // Peripheral service-area building and roof, safely beyond guardrail.
 const s=M.a+207,lat=69,facade=mnPoint146(T,s,lat);
 const shell=new THREE.Mesh(new THREE.BoxGeometry(9.5,4.6,52),new THREE.MeshStandardMaterial({map:urbanTexture65(grp,'concrete.jpg','#a6a6a1').tex,color:C('#959b9e'),roughness:.94}));shell.position.set(facade.x,facade.y+2.3,facade.z);shell.rotation.y=facade.h;branch.add(shell);
 box(solid,s,lat,4.7,11.1,.30,54,'#2e353c');
 for(let i=0;i<5;i++){box(solid,s-20+i*10,lat-4.81,1.85,.13,3.5,6.5,'#3b4347');box(metal,s-20+i*10,lat-4.92,1.85,.10,3.3,2.2,'#859095');
  box(lamp,s-20+i*10,lat-4.96,3.4,.10,.18,2.6,'#ffe9c3')}
 // Small parapet-side vending and utility details, never in the driving lane.
 for(let j=0;j<3;j++){const v=s-7+j*1.35;box(solid,v,63.85,1.05,.78,2.10,1.16,j===0?'#b34337':j===1?'#e1e2dd':'#416485');
  box(lamp,v,63.44,1.40,.035,.92,.89,'#e2e8e4');
  for(let k=0;k<4;k++)box(metal,v-.34+k*.23,63.405,1.42,.022,.78,.035,'#737b79');
  box(metal,v,63.43,.57,.035,.27,.68,'#30363a')}
 box(solid,s+5,64,.55,.72,1.10,.85,'#374f4c');
 const info=mnPoint146(T,s+11,63.99),sign=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.95),new THREE.MeshBasicMaterial({map:wanSignTex('休憩所','SERVICE AREA','#3c5a65'),toneMapped:false,side:THREE.DoubleSide}));sign.position.set(info.x,info.y+3.03,info.z);sign.rotation.y=facade.h-Math.PI/2;branch.add(sign);

 const sm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82}),mt=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.51,metalness:.45});
 for(const [list,m] of [[solid,sm],[metal,mt],[paint,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.96})],[lamp,new THREE.MeshBasicMaterial({vertexColors:true})]])if(list.length){const mesh=new THREE.Mesh(pkMergeBoxes(list),m);mesh.receiveShadow=list!==lamp;branch.add(mesh)}
 const p=mnPoint146(T,M.a+13,M.hw+3);
 const board=new THREE.Mesh(new THREE.PlaneGeometry(3.1,1.3),new THREE.MeshBasicMaterial({map:wanSignTex('ＰＡ','SERVICE AREA','#164c39'),side:THREE.DoubleSide,toneMapped:false}));
 board.position.set(p.x,p.y+2.25,p.z);board.rotation.y=p.h+Math.PI;branch.add(board);
 // Draw a real route on the map only when the entrance has opened. No new
 // route button or marker exposes the secret before it is earned.
 if(typeof Path2D!=='undefined'){const path=new Path2D();for(let i=0;i<M.rings.length;i++){const r=M.rings[i],p=mnPoint146(T,r.s,M.pathLat(r.s));i?path.lineTo(p.x,p.z):path.moveTo(p.x,p.z)}M.mapPath=path}
}
function mnGate146(T,grp,profile,opts,mat,shadow){
 const M=T.midnight146,mask=i=>M.gate(i);
 const keep=new THREE.Mesh(sweep(T,profile,{...opts,skip:mask}),mat);keep.castShadow=!!shadow;keep.receiveShadow=!!shadow;grp.add(keep);
 for(const site of M.sites||[M]){
  const gate=new THREE.Mesh(sweep(T,profile,{...opts,skip:i=>!site.gate(i)}),mat);gate.castShadow=!!shadow;gate.receiveShadow=!!shadow;grp.add(gate);site.gates.push(gate)
 }
}
// Model-specific dynamics at 60Hz: jerk-limited throttle, lateral inertia,
// real lane availability/headway and tyre-limited cornering. In particular
// each car closes on the player from behind; the encounter never creates
// a pack ahead of the player as a substitute for actually passing.
function mnMakeCar146(T,p,i,s,lane,v){
 const d=CARS[p.id]||{L:4.29,W:1.79,mass:1300,R:.32};
 const c={id:1000+i,profile:p,L:d.L,W:d.W,mass:CREW_MASS201[p.id]??d.mass,R:d.R,H:1.3,kind95:'sedan',s,lat:(lane-2)*4.2,lane,to:lane,latV:0,latA:0,v,accel:0,roll44:0,pitch:0,yaw:0,spin44:0,brake:0,onc:false,alive:true,passed:false,branch:false,parked:false,cool:0,wheel69:0,pr:0};
 resetTrafficDamage44(c);mnPose146(T,c);return c
}
function mnPose146(T,c){
 const p=mnPoint146(T,c.s,c.lat),next=mnPoint146(T,c.s+2,c.lat);
 const sideAngle=Math.atan2(c.latV,Math.max(c.v,2));
 c.x=p.x;c.y=p.y;c.z=p.z;c.h=p.h+sideAngle;c.yaw=sideAngle;c.vx=p.tx*c.v+p.lx*c.latV;c.vz=p.tz*c.v+p.lz*c.latV;
 c.roadPitch=Math.atan2(p.y-next.y,2);c.pitch=c.roadPitch+crewTilt203(c.profile.id,c.accel,0).pitch;
 return c
}
function mnObjects146(M,traffic,c,player){
 const a=traffic.cars.filter(o=>o.alive&&!o.onc);for(const o of M.cars)if(o!==c&&o.alive)a.push(o);if(player)a.push(player);return a
}
function mnSafeLane146(T,c,lat,objects,margin=1){
 for(const o of objects){
  if(Math.abs(o.lat-lat)>(o.W+c.W)*.56+.31&&Math.abs((o.branch?1e6:(o.to-2)*4.2)-lat)>(o.W+c.W)*.55+.25)continue;
  const delta=mnDiff146(o.s,c.s,T.len),half=(c.L+o.L)*.5,lead=o.v??0,closing=c.v-lead;
  const front=half+5+Math.max(0,closing)*1.25+Math.max(0,closing)**2/19;
  const rear=half+5+Math.max(0,-closing)*1.4+Math.max(0,-closing)**2/22;
  if(delta>=0&&delta<front*margin||delta<0&&-delta<rear*margin)return false;
 }
 return true
}
function mnHeadway146(T,c,lat,objects){
 let gap=Infinity,lead=0;
 for(const o of objects){
  const half=(c.W+o.W)*.53+.25;
  if(Math.abs(o.lat-lat)>half&&Math.abs((o.branch?1e6:(o.to-2)*4.2)-lat)>half)continue;
  const delta=mnDiff146(o.s,c.s,T.len)-(c.L+o.L)*.5;
  if(delta>-(c.L+o.L)*.45&&delta<gap){gap=delta;lead=Math.max(0,o.v||0)}
 }
 return {gap,lead}
}
function mnSpeedLimit146(c,head){
 if(!isFinite(head.gap))return 132;
 const gap=Math.max(0,head.gap-5),front=head.lead,b=c.profile.brake*.85,headway=1.05;
 return Math.max(0,-b*headway+Math.sqrt((b*headway)**2+front*front+2*b*gap))
}
function mnSteer146(T,c,target,desired,dt,objects){
 const mu=c.profile.grip*9.81,now=mnPoint146(T,c.s),look=mnPoint146(T,c.s+Math.max(8,Math.min(65,c.v*1.1)));
 let curvature=0;
 for(let k=0;k<8;k++){const i=(now.i+Math.floor(k*(1+Math.min(8,c.v*.16))))%T.N;curvature=Math.max(curvature,Math.abs(T.K[i]))}
 const curveCap=curvature>1e-6?Math.sqrt(mu*(Math.abs(target-c.lat)>.65?.80:.93)/curvature):132;
 desired=Math.min(desired,curveCap);
 const h=mnHeadway146(T,c,c.lat,objects);
 desired=Math.min(desired,mnSpeedLimit146(c,h));
 if(Math.abs(target-c.lat)>.5)desired=Math.min(desired,mnSpeedLimit146(c,mnHeadway146(T,c,target,objects)));
 const da=clamp((desired-c.v)*1.45,-c.profile.brake,crewAccel185(c.profile.ps,c.mass,c.v,c.profile.accel*Math.max(.62,1-c.v*.0035),.69));
 // Emergency braking is continuous but without the normal comfort jerk cap.
 c.accel+=clamp(da-c.accel,-(h.gap<8?34:16)*dt,12*dt);
 let vv=Math.max(0,c.v+c.accel*dt);
 // Do not allow an unsafe integrated bumper overlap if an ordinary traffic
 // car cuts in at the last instant. No collision/teleport by AI command.
 if(isFinite(h.gap)&&h.gap<Math.max(12,c.v*.55)&&vv>h.lead)vv=Math.min(vv,h.lead+Math.max(0,h.gap-1.0)/Math.max(dt,.32));
 const available=Math.sqrt(Math.max(1,mu*mu-Math.pow(c.v*c.v*curvature,2)))*.52;
 const aLat=clamp((target-c.lat)*1.85-c.latV*2.85,-Math.min(5.5,available),Math.min(5.5,available));
 c.latA+=clamp(aLat-c.latA,-18*dt,18*dt);
 c.latV=clamp(c.latV+c.latA*dt,-4.8,4.8);
 const vMean=(vv+c.v)*.5;
 c.s=mnWrap146(c.s+vMean*dt,T.len);c.lat+=c.latV*dt;c.v=vv;c.brake=c.accel<-.8?1:0;c.wheel69+=vMean*dt;
 if(!c.branch){
  const lo=-T.halfW+c.W*.5+.2,hi=T.halfW-c.W*.5-.2;
  if(c.lat<lo||c.lat>hi){c.lat=clamp(c.lat,lo,hi);c.latV=0;c.latA=0}
 }
 c.roll44=lerp(c.roll44,crewTilt203(c.profile.id,0,-(c.latA+(T.K[now.i]||0)*c.v*c.v)).roll,1-Math.exp(-dt*10));
 mnPose146(T,c);
}
function mnChooseLane146(T,M,c,objects,prefer,desired){
 c.cool=Math.max(0,c.cool-(M.dt147||1/60));
 const current=c.to;
 if(Math.abs(c.lat-(current-2)*4.2)>.45||c.cool>0)return current;
 let best=current,bestCost=Infinity;
 for(let l=Math.max(0,current-1);l<=Math.min(4,current+1);l++){
  const lat=(l-2)*4.2;if(l!==current&&!mnSafeLane146(T,c,lat,objects))continue;
  const sp=mnSpeedLimit146(c,mnHeadway146(T,c,lat,objects)),cost=Math.max(0,desired-sp)*1.8+Math.abs(l-prefer)*(M.phase==='exit'||M.approach152?35:M.phase==='follow'&&c.passed?8:1.4)+(l!==current?1.8:0);
  if(cost<bestCost){bestCost=cost;best=l}
 }
 if(best!==current){c.cool=1.1;c.to=best}
 c.lane=clamp(Math.round(c.lat/4.2+2),0,4);return c.to
}
function mnStart146(T,M,traffic,player){
 const made=[];
 for(let i=0;i<MN146_PROFILES.length;i++){
  const p=MN146_PROFILES[i],s=mnWrap146(player.s-500-i*18,T.len);
  let car=null,best=-Infinity;
  // The crew is already travelling at speed behind the camera. Pick the
  // best genuinely clear lane and attainable entry speed, rather than
  // forcing the first preferred lane and falling behind a slow truck.
  const objects=[...traffic.cars.filter(o=>o.alive&&!o.onc),...made];
  for(let off=0;off<5;off++){
   const lane=(p.lane+off)%5;
   for(const boost of [29,21,12,4]){
    const v=clamp(player.v+boost+i*.5,36,112),c=mnMakeCar146(T,p,i,s,lane,v);
    if(!mnSafeLane146(T,c,c.lat,objects,.84))continue;
    const ahead=mnSpeedLimit146(c,mnHeadway146(T,c,c.lat,objects));
    const score=Math.min(v,ahead)*2.1+Math.min(132,ahead)*.22-(lane===p.lane?0:4)-made.filter(o=>o.lane===lane).length*6;
    if(score>best){best=score;car=c}break
   }
  }
  if(!car)return false;made.push(car);
 }
 M.cars=made;M.phase='pass';M.chasePace=clamp(player.v+23,77,132);M.age=0;M.follow=0;M.lost=0;M.bad=false;M.exitBase=null;M.out147=0;M.packLane147=null;M.approach152=false;M.near152=false;M.penalty161=0;mnReveal146(T,false);return true
}
function mnFail146(M){
 // A severe player impact resets qualification, not the physical convoy.
 // Ordinary civilian/AI contact and temporary separation never erase it.
 M.bad=false;if(M.phase!=='follow'||M.penalty161>0)return;
 M.follow=0;M.lost=0;M.retries++;M.penalty161=5;
 if(!M.open){M.exitBase=null;M.approach152=false}
}
const MN_FOLLOW152=75,MN_RADIUS152=70;
function mnSpacing152(v){return clamp(15+Math.max(0,v)*.78,22,58)}
function mnOrder152(T,C,ref){
 // Preserve leader/follower order when longitudinally overlapping. Reorder
 // only actual overtakes with >4m separation; render IDs remain immutable.
 for(let i=1;i<C.length;i++)for(let j=i;j>0;j--){
  const a=C[j-1],b=C[j];if(a.branch||b.branch||a.parked||b.parked||mnDiff146(b.s,a.s,T.len)<=4)break;
  C[j-1]=b;C[j]=a
 }
}
function mnPickExit152(T,M,player,remaining){
 const lead=M.cars[0];if(!lead)return null;
 const pace=clamp(Math.max(15,player.v,Math.min(50,lead.v)),15,54);
 // Choose toward the end of the follow requirement, but commonly the closest
 // upcoming site. If it is slightly early, the pack coasts and waits together.
 // Ignore the site if already too close to merge safely.
 const candidates=(M.sites||[M]).map(site=>({site,distance:mnWrap146(site.a-lead.s,T.len)})).filter(o=>o.distance>Math.max(75,lead.v*2));
 candidates.sort((a,b)=>{
  const score=o=>{
   const eta=o.distance/pace,err=eta-(remaining+2);
   // A reasonably early entrance is better than a long wait after earning
   // the timer. Coast at 10–30m/s; never promise an entrance we're already
   // virtually passing.
   return (err>0?err*2.7:-err*.52)+(o.distance<Math.max(80,remaining*8)?40:0);
  };
  return score(a)-score(b);
 });
 return candidates[0]||null
}
function mnFollowPace152(T,M,player,nearest){
 const C=M.cars,tail=C.at(-1),lead=C[0],rel=mnDiff146(tail.s,player.s,T.len);
 // Player may ride beside ANY marker. When between members, match their
 // speed; only when behind the whole convoy do we maintain a rear gap.
 // Stable nominal motorway pace prevents the player and crew repeatedly
 // braking in response to each other when both try to maintain a gap.
 // A follower at 50–70m is already valid; no unnecessary slow-down.
 const corr=rel>80?clamp((72-rel)*.12,-17,0):rel>0&&rel<15?4:mnDiff146(lead.s,player.s,T.len)<0?clamp(-rel*.10,0,9):0;
 let pace=clamp(Math.max(30,player.v)+corr,22,66);
 if(nearest>70&&rel>0)pace=Math.min(pace,clamp(player.v-2,12,30));
 if(player.v<5)pace=Math.min(pace,8);
 return pace
}
function mnTickCore146(T,M,traffic,player,dt,test=false){
 M.dt147=dt;M.age+=dt;M.penalty161=Math.max(0,(M.penalty161||0)-dt);
 if(M.phase==='done')return false;
 if(M.phase==='wait'){
  // Count actual moving time; standing at the start does not trigger a sudden encounter.
  if(M.ready&&player.v>4)M.waiting+=dt;
  if(M.ready&&player.v>4&&M.waiting>(test?2:11)){
   if(mnStart146(T,M,traffic,player))M.waiting=0;else M.waiting=Math.max(0,M.waiting-1)
  }
  return false
 }
 if(M.bad){mnFail146(M)}
 const C=M.cars;if(!C.length)return false;
 for(const c of C){const p=c.prev152||(c.prev152={});p.x=c.x;p.y=c.y;p.z=c.z;p.s=c.s;p.lat=c.lat;p.h=c.h;p.roadPitch=c.roadPitch||0;p.pitch=c.pitch||0;p.roll=c.roll44||0;p.wheel=c.wheel69||0;p.steer=clamp(c.latA/Math.max(3,c.v)*.45,-.22,.22)}
 M.chasePace=clamp(Math.max((M.chasePace||75)*Math.exp(-dt/75),player.v+23),77,132);
 const distances=C.map(c=>Math.hypot(c.x-player.x,c.z-player.z)),nearest=Math.min(...distances);
 const timeNeed=test?12:MN_FOLLOW152;
 if(M.phase==='pass'&&C.some(c=>c.passed)){
  C.sort((a,b)=>mnDiff146(b.s,player.s,T.len)-mnDiff146(a.s,player.s,T.len));
  M.phase='follow';M.age=0;M.follow=0;M.lost=0;M.packLane147=C[0].to;M.exitBase=null;M.approach152=false
 }
 if(M.phase==='follow'||M.phase==='exit')mnOrder152(T,C,player.s);
 if(M.phase==='follow'){
  // A queued crew at the reserved ramp must not force a stopped player
  // to drive in circles to finish the last seconds of earned proximity.
  const queued=M.approach152&&M.follow>=timeNeed*.5&&C.some(c=>c.v<4&&Math.hypot(c.x-player.x,c.z-player.z)<=MN_RADIUS152)&&player.speed<6;
  const close=nearest<=MN_RADIUS152&&(player.v>4||queued)&&Math.abs(player.lat)<12;
  M.near152=close;
  // Scale only active proximity time when the fixed simulation is capped
  // on a slow phone. Motion remains integrated at the actual physics dt.
  // Main frame clock supplies a bounded foreground scale; never background.
  const clock=dt*clamp(M.clockScale152||1,1,4);
  if(close){M.follow=Math.min(timeNeed,M.follow+clock);M.lost=Math.max(0,M.lost-clock*3)}
  else if(nearest>240||player.v<2)M.lost+=clock;
  else M.lost=Math.max(0,M.lost-clock*.3);
  // Distance only pauses progress; resume from the same time and same cars.
  M.lost=Math.min(120,M.lost);
  {
   const remaining=Math.max(0,timeNeed-M.follow),pickAt=test?6:42;
   // Before qualification, start controlled merge and speed adjustment.
   // The road / moat gate remains physically closed until time is earned.
   if(!M.exitBase&&remaining<=pickAt){
    const select=mnPickExit152(T,M,player,remaining);
    if(select){mnSelectSite152(T,M,select.site);M.exitBase={distance:select.distance,last:C[0].s};M.approach152=true}
   }
   if(M.follow>=timeNeed){M.phase='exit';M.age=0;M.lost=0;M.out147=0;C.forEach(c=>delete c.parkSlot161)}
  }
 }
 if(M.phase==='exit'&&!M.exitBase){
  const select=mnPickExit152(T,M,player,0);
  if(select){mnSelectSite152(T,M,select.site);M.exitBase={distance:select.distance,last:C[0].s};M.approach152=true}
 }
 if((M.phase==='exit'||M.phase==='follow')&&M.exitBase){
  const lead=C[0];let distance=C.some(c=>c.branch)?0:mnWrap146(M.a-lead.s,T.len);
  if(distance>T.len-40)distance-=T.len;
  // Entrance already passed (e.g. collision or blocked final lane): select a
  // genuinely forward DIFFERENT service area, not another 5.8 km loop.
  if(distance< -24&&!C.some(c=>c.branch)){
   const inLot=M.open&&player.s>=M.a-8&&player.s<=M.b+8&&player.lat>M.hw+.3;
   if(inLot)distance+=T.len;
   else{
   if(M.open)mnReveal146(T,false);
   const select=mnPickExit152(T,M,player,Math.max(0,timeNeed-M.follow));
   if(select){mnSelectSite152(T,M,select.site);distance=select.distance}
   }
  }
  M.exitBase.distance=distance;M.exitBase.last=lead.s;
  if(M.phase==='exit'&&((distance<240&&distance> -16)||C.some(c=>c.branch))&&!M.open)mnReveal146(T,true);
  M.out147=nearest>450?(M.out147||0)+dt:0;
 }
 const pace=M.phase==='follow'||M.phase==='exit'?mnFollowPace152(T,M,player,nearest):M.chasePace;
 const spacing=mnSpacing152(pace),ordinary=C.filter(c=>!c.branch&&!c.parked);
 // Pack leader slows to the weakest link, and each follower brakes when
 // closing too fast. This holds a real group rather than four chasing AIs.
 let leadCap=pace;
 if(ordinary.length>1){
  const leader=ordinary[0];for(let j=1;j<ordinary.length;j++){
   const o=ordinary[j],gap=mnDiff146(leader.s,o.s,T.len),excess=gap-spacing*j;
   if(excess>7&&o.passed)leadCap=Math.min(leadCap,clamp(o.v+6-(excess-7)*.30,1,66));
  }
 }
 // The lead chooses a safe lane, followers try that same lane one at a time.
 // During approach the entire group converges on the right-hand lane early.
 const approach=!!M.exitBase&&(M.phase==='follow'||M.phase==='exit');
 M.packLane147=approach?4:ordinary[0]?.to??C[0].to;
 for(let i=0;i<C.length;i++){
  const c=C[i];if(c.parked)continue;
  const objects=mnObjects146(M,traffic,c,player),rel=mnDiff146(c.s,player.s,T.len),old=rel;
  let desired,prefer=c.profile.lane;
  if(M.phase==='pass'||M.phase==='follow'&&!c.passed&&!M.exitBase){
    desired=M.chasePace;
    if(c.passed)desired=clamp(player.v+clamp((c.profile.gap-rel)*.15,-7,15),20,132)
  }else{
    const j=ordinary.indexOf(c),leader=j>0?ordinary[j-1]:null;
    // Catch-up reserve for followers: don't cap every car by the same slow
    // leader target, otherwise the dispersed line can never reconsolidate.
    desired=j===0?leadCap:clamp(pace+12,9,78);
    if(leader){
     const gap=mnDiff146(leader.s,c.s,T.len);
     desired=Math.min(desired,clamp(leader.v+clamp((gap-spacing)*.38,-17,18),3,78))
    }
    prefer=M.packLane147??C[0].to
  }
  let target=(c.to-2)*4.2;
  let dist=mnWrap146(M.a-c.s,T.len);if(dist>T.len-40)dist-=T.len;
  const preparing=approach&&M.exitBase&&(M.exitBase.distance<1250||C.some(o=>o.branch));
  if(preparing&&!c.branch){
   prefer=4;
   if(M.phase==='follow'){
    // Finish counting while approaching the already reserved exit. Slower
    // lead also helps regroup; do not rush past a still-closed ramp.
    const rem=Math.max(.2,timeNeed-M.follow);
    if(i===0&&dist>0)desired=Math.min(desired,Math.max(5,(dist-35)/(rem+1.5)));
    if(dist<95)desired=Math.min(desired,Math.sqrt(Math.max(0,2.4*(dist-18))),8)
   }
   if(dist<1050)desired=Math.min(desired,Math.sqrt(Math.max(0,16*16+2*2.7*Math.max(0,dist))));
   if(dist<230){desired=Math.min(desired,Math.sqrt(12*12+2*3.1*Math.max(0,dist)));c.signal=true}
   const ready=c.lat>7.12&&c.to===4&&Math.abs(c.latV)<2.8;
   if(dist<175&&!ready)desired=Math.min(desired,Math.sqrt(Math.max(0,3.8*(dist-25))),12);
   // The branch mouth should never be overshot by an unmerged driver.
   // Stop 15m before it until a real lane gap opens; no teleportation.
   if(dist<45&&dist>0&&!ready)desired=Math.min(desired,Math.max(0,(dist-15)*.64));
   // Qualification first, then enter the actual gap continuously. A car
   // waiting in the lane can creep into the ramp even at near-zero speed.
   if(dist<34&&dist> -18&&ready&&c.v<28&&M.open&&M.phase==='exit'){
    // Assign the farthest unused stall to the actual first arrival,
    // not to a potentially stale highway formation order.
    c.parkSlot161=C.filter(o=>o.branch).length;c.branch=true;c.signal=true;c.parkS=M.a+218-c.parkSlot161*12.0
   }
   // If a collision sends a follower beyond the mouth, it keeps circulating
   // to the same revealed exit; it is not despawned or held by parked cars.
   if(M.phase==='exit'&&M.open&&C.some(o=>o.branch)&&dist>230&&dist<T.len-18){
    const nearApproach=dist<1250;desired=Math.max(desired,nearApproach?Math.min(50,Math.sqrt(16*16+2*2.7*dist)):52);prefer=nearApproach?4:prefer;
   }
   if(ready&&dist<105&&!c.branch&&M.phase==='exit')desired=Math.max(5,Math.min(desired,18));
  }
  if(c.branch){
    c.signal=c.s<M.a+130;
    const rem=Math.max(0,c.parkS-c.s),ahead=Math.min(c.parkS,c.s+Math.max(2,c.v*.85));
    target=M.pathLat(ahead);desired=Math.min(16,Math.sqrt(2*2.8*rem),Math.max(0,rem*.85));
    if(rem<.85&&c.v<.65&&Math.abs(c.lat-49)<.55){c.parked=true;c.v=0;c.accel=0;c.latA=c.latV=0;c.brake=1;mnPose146(T,c);continue}
  }else{
   const lane=mnChooseLane146(T,M,c,objects,prefer,desired);target=(lane-2)*4.2;
  }
  mnSteer146(T,c,target,desired,dt,objects);
  if(c.branch){
   const [lo,hi]=M.bounds(c.s);
   const min=Math.max(M.hw-.2,lo)+c.W*.55, max=hi-c.W*.55;
   if(c.s>M.a+58&&c.lat<min){c.lat+=(min-c.lat)*Math.min(1,dt*2);mnPose146(T,c)}
   if(max>min&&c.lat>max){c.lat+=(max-c.lat)*Math.min(1,dt*2);mnPose146(T,c)}
  }
  const rel2=mnDiff146(c.s,player.s,T.len);
  if(!c.passed&&old<=0&&rel2>0&&Math.abs(rel2)<20)c.passed=true;
  if(!c.passed&&rel2>7&&rel2<140&&old>-10&&old<140)c.passed=true;
  c.pr=rel2;
 }
 if(M.phase==='exit'){
  const parked=C.filter(c=>c.parked);
  if(parked.length===4){M.phase='park';M.age=0;M.stop=0}
 }
 if(M.phase==='park'){
   const near=C.some(c=>Math.hypot(c.x-player.x,c.z-player.z)<19);
   if(M.inParking(player.s,player.lat)&&near&&(player.speed??player.v)<.9){M.stop=(M.stop||0)+dt;if(M.stop>1.3){M.phase='done';return true}}
   else M.stop=0;
 }
 return false
}
// Collision and rendering adapters. The ordinary driver sees crew cars as
// real obstacles through TrafficSim.free/headway; contact with the player
// uses the very same oriented rectangle/impulse solver as all other traffic.
function mnPlayer146(T,v,q){
 return {id:-1,s:q.s,lat:q.mn146?q.mnLat146:q.lat,x:v.x,z:v.z,v:Math.max(0,v.vx*q.tx+v.vz*q.tz),speed:v.speed,L:v.d.L,W:v.d.W,onc:false,alive:true,h:v.h,to:99}
}
function mnTick146(T,v,q,dt){
 const M=T.midnight146;if(!M?.ready||tutorial143)return;
 const test=QS.get('midnight')==='test'&&!VK.on;
 if((M.run181===false||save.midnight146===true)&&!test&&M.phase==='wait')return;
 M.lastPlayer=mnPlayer146(T,v,q);
 const before=new Set(M.cars.filter(c=>c.passed).map(c=>c.id));
 if(mnTickCore146(T,M,traffic,M.lastPlayer,dt,false)){if(save.midnight146&&!test){if(typeof showMsg==='function')showMsg('MID NIGHT · ВСТРЕЧА ЗАВЕРШЕНА','#d5fd50',3)}else midnightUnlock146()}
 for(const c of M.cars)if(c.passed&&!before.has(c.id)&&Math.hypot(c.x-v.x,c.z-v.z)<85){if(audio.passVehicle)audio.passVehicle(c,Math.abs(c.v-v.speed),ENG_OF[c.profile.id]);else audio.whoosh(.75)}
 for(const c of M.cars){
  const dist=Math.hypot(c.x-v.x,c.z-v.z);
  if(dist<Math.max(14,c.L*.5+10)){traffic.near.push(c)}
  // Ordinary drivers may still cut across a lane at the last instant.
  // Use impulses and stop the encounter, rather than allowing clipping.
  for(const o of traffic.cars){
   if(!o.alive||o.onc||Math.abs(mnDiff146(o.s,c.s,T.len))>7.5||Math.abs(o.lat-c.lat)>4.4)continue;
   const hit=trafficContact44(c,o);if(!hit)continue;
   const r=trafficImpulse44(c,o,hit),push=Math.min(.5,r.pen*.56),sum=r.am+r.bm;
   c.s=mnWrap146(c.s+(r.nx*push*r.bm/sum)*T.TX[Math.floor(c.s/T.ds)%T.N]+(r.nz*push*r.bm/sum)*T.TZ[Math.floor(c.s/T.ds)%T.N],T.len);
   traffic.shift44(o,-r.nx*push*r.am/sum,-r.nz*push*r.am/sum);
   // Civilian traffic contact is not the player's rule violation.
  }
  c.impact44=Math.max(0,(c.impact44||0)-dt);
 }
 traffic.midnight146=M;
}
function mnAfter146(T,v,dt){
 const M=T.midnight146;if(!M||!M.cars.length)return;
 // Ordinary low-energy paint contact is not a failed encounter.
 // Only a genuinely severe PLAYER collision qualifies as breaking the club's rules.
 // Crew impulses from ordinary AI traffic still affect movement but never
 // reset the player's qualification.
 if(M.phase==='follow'&&!(M.penalty161>0)&&v.events.some(e=>e.kind70==='traffic'&&Math.abs(e.vn)>10))M.bad=true;
 for(const c of M.cars){
  if(c.jx||c.jz){
   const p=mnPoint146(T,c.s,c.lat);c.v=clamp(c.v+(c.jx*p.tx+c.jz*p.tz)/c.mass,0,125);
   c.latV=clamp(c.latV+(c.jx*p.lx+c.jz*p.lz)/c.mass,-7,7);c.jx=c.jz=c.jw44=0;mnPose146(T,c)
  }
 }
}
function mnReset146(T,full){
 const M=T.midnight146;if(!M)return;
 // Automatic recovery / paid repair returns the PLAYER to the road. It is
 // not a new session and must not remove traffic actors, markers or exit.
 if(!full){if(traffic)traffic.midnight146=M;return;}
 for(const car of M.visuals||[])car.root.visible=false;
 M.cars=[];M.phase='wait';M.age=0;M.waiting=0;M.follow=0;M.lost=0;M.exitBase=null;M.bad=false;M.out147=0;M.packLane147=null;M.approach152=false;M.near152=false;M.penalty161=0;mnReveal146(T,false);
 if(traffic)traffic.midnight146=M
}

// Minimap displays every real convoy member. When outside the local crop,
 // a numbered chevron sits on the corresponding edge (not a fake map point).
function mnMap152(c,T,sc,h,x,z,dy,full){
 const M=T.midnight146;if(!M||!M.cars.length||M.phase==='wait')return;
 const co=Math.cos(h),si=Math.sin(h),limit=137,top=-88,bottom=136,items=[];
 const screen=(p)=>{const xx=p.x-x,zz=p.z-z,a=-sc*(xx*co-zz*si),b=-sc*(xx*si+zz*co);
  // The actual crop includes a fixed status banner. Place offscreen
  // chevrons on the visible rectangle, never underneath the banner.
  const factor=Math.min(1,limit/Math.max(1,Math.abs(a)),b<0?(dy-top)/Math.max(1,-b):(bottom-dy)/Math.max(1,b));return {a:clamp(a*factor,-limit,limit),b:clamp(b*factor+dy,top,bottom),far:factor<1}}
 for(const v of M.cars){if(!v.alive)continue;const q=screen(v);q.id=v.id-999;q.col=v.profile.id==='p930'?'#ffcd57':'#cf9bff';items.push(q)}
 if((M.open||M.phase==='exit')&&M.selected152){const q=screen(mnPoint146(T,M.a+35,12.5));q.exit=true;q.col='#67ecd1';items.push(q)}
 c.save();c.textAlign='center';c.textBaseline='middle';
 for(let i=0;i<items.length;i++){
  const q=items[i];let a=q.a,b=q.b;
  // Offscreen markers in the same direction remain individually legible.
  const occupied=items.slice(0,i).map(o=>[o.drawA??o.a,o.drawB??o.b]);
  for(let n=0;n<16&&occupied.some(([u,v])=>Math.hypot(u-a,v-b)<19);n++){
   const delta=(n%2?1:-1)*Math.ceil((n+1)/2)*21;
   if(q.far){if(Math.abs(q.a)>115)b=clamp(q.b+delta,top,bottom);else a=clamp(q.a+delta,-limit,limit)}
   else{const angle=n*Math.PI/4,rad=n<8?23:43;a=clamp(q.a+Math.cos(angle)*rad,-limit,limit);b=clamp(q.b+Math.sin(angle)*rad,top,bottom)}
  }
  q.drawA=a;q.drawB=b;
  if(!q.far&&Math.hypot(a-q.a,b-q.b)>4){c.beginPath();c.moveTo(q.a,q.b);c.lineTo(a,b);c.strokeStyle=q.col;c.lineWidth=1.5;c.stroke()}
  c.beginPath();const r=q.exit?10:9;
  if(q.exit){c.moveTo(a,b-r);c.lineTo(a+r,b);c.lineTo(a,b+r);c.lineTo(a-r,b);c.closePath()}
  else c.arc(a,b,r,0,Math.PI*2);
  c.fillStyle=q.col;c.strokeStyle='#120b1e';c.lineWidth=full?2:4;c.stroke();c.fill();
  if(!q.exit){c.font='bold 11px sans-serif';c.fillStyle='#160921';c.fillText(String(q.id),a,b+.5)}
  if(q.exit){c.font='bold 12px sans-serif';c.fillStyle='#071b17';c.fillText('↗',a,b)}
 }
 // Active instructions only after the actual group has appeared.
 let upper='MID NIGHT',lower='';
 if(M.phase==='pass'){upper='MID NIGHT · '+M.cars.filter(v=>v.passed).length+'/4';lower='ДОЖДИСЬ ОБГОНА'}
 else if(M.phase==='follow'){const need=MN_FOLLOW152;upper+=' '+Math.floor(M.follow)+'/'+need+' С';lower=M.near152?'РЯДОМ · 70 М':'ПРИБЛИЗЬСЯ К ЛЮБОЙ';if(M.follow>=need)lower='ГРУППА СОБИРАЕТСЯ'}
 else if(M.phase==='exit'){upper='MID NIGHT · СЪЕЗД';const d=M.exitBase?.distance;lower=M.cars.some(v=>v.branch)?'ЕДЬ ЗА ГРУППОЙ':Number.isFinite(d)?Math.max(0,Math.round(d))+' М · ВПРАВО':'ЕДЬ ЗА ГРУППОЙ'}
 else if(M.phase==='park'){upper='MID NIGHT · ПАРКОВКА';lower='ОСТАНОВИСЬ РЯДОМ'}
 else if(M.phase==='done'){upper='MID NIGHT · ВСТРЕЧА';lower='СЕКРЕТ ОТКРЫТ'}
 if(M.penalty161>2&&M.phase==='follow')lower='СИЛЬНЫЙ УДАР · НОВЫЙ ОТСЧЁТ';
 c.fillStyle='#12091ce8';c.fillRect(-145,-146,290,43);c.font='bold 20px sans-serif';c.fillStyle='#ffda78';c.fillText(upper,0,-134);
 c.font='bold 17px sans-serif';c.fillStyle='#f0e2ff';c.fillText(lower,0,-113);c.restore();
}

// Production-car exterior LODs are baked by tools/bake-midnight153.cjs
// from the actual prepared car, including optics, custom aero and cockpit.
function mnArray153(b,T){if(typeof b!=='string'){const bytes=b.slice();return new T(bytes.buffer)}const x=atob(b),a=new Uint8Array(x.length);for(let i=0;i<x.length;i++)a[i]=x.charCodeAt(i);return new T(a.buffer)}
// Lossless byte-plane and signed delta codecs; NPC files only.
// Exact original integer/float bit patterns after decoding.
function mnDecode154(b,T,shape,code,count){
 if(!code)return mnArray153(b,T);
 if(!Number.isSafeInteger(count)||count<=0||count>9e6||!Number.isInteger(shape)||shape<1||shape>4||count%shape)throw Error('Invalid NPC mesh codec');
 const x=mnArray153(b,Uint8Array),out=new T(count),width=T.BYTES_PER_ELEMENT,rows=count/shape;
 if(code==='s'||code==='ds'||code==='xs'){
  if(x.length!==count*width)throw Error('NPC mesh plane length');
  const bytes=new Uint8Array(out.buffer);
  for(let k=0;k<shape;k++)for(let w=0;w<width;w++)for(let r=0;r<rows;r++)bytes[(r*shape+k)*width+w]=x[(k*width+w)*rows+r];
  if(code==='ds')for(let i=shape;i<count;i++)out[i]+=out[i-shape];
  if(code==='xs'){if(width!==4)throw Error('NPC float codec width');const bits=new Uint32Array(out.buffer);for(let i=shape;i<count;i++)bits[i]^=bits[i-shape]}
  return out
 }
 if(code!=='dv'&&code!=='v'&&code!=='tri')throw Error('Unknown NPC mesh codec');
 const stride=code==='tri'?3:shape;
 let at=0;
 for(let i=0;i<count;i++){
  let u=0,shift=0,v;
  do{if(at>=x.length||shift>=35)throw Error('Truncated NPC mesh codec');v=x[at++];u+=(v&127)*2**shift;shift+=7}while(v&128);
  const n=u%2?-(Math.floor(u/2)+1):Math.floor(u/2);
  out[i]=n+(code==='v'||i<stride?0:out[i-stride])
 }
 if(at!==x.length)throw Error('NPC mesh codec trailing bytes');
 return out
}

// Production binary transport strips base64 overhead; byte streams are unchanged.
function mnParse156(raw){
 if(raw[0]!==77||raw[1]!==78||raw[2]!==49||raw[3]!==53||raw[4]!==54)return JSON.parse(new TextDecoder().decode(raw));
 if(raw.length<12)throw Error('NPC binary header');
 const n=new DataView(raw.buffer,raw.byteOffset,raw.byteLength).getUint32(8,true),base=12+n;
 if(n===0||base>raw.length)throw Error('NPC binary metadata');
 const model=JSON.parse(new TextDecoder().decode(raw.subarray(12,base)));
 const pull=ref=>{if(!Array.isArray(ref)||ref.length!==2||!ref.every(Number.isSafeInteger)||ref[0]<0||ref[1]<0||base+ref[0]+ref[1]>raw.length)throw Error('NPC binary extent');return raw.subarray(base+ref[0],base+ref[0]+ref[1])};
 for(const lod of [model.near,model.far])for(const q of lod){if(q.i)q.i=pull(q.i);if(Array.isArray(q.instances))q.instances=pull(q.instances);if(Array.isArray(q.instanceColor))q.instanceColor=pull(q.instanceColor);for(const attr of Object.values(q.a||{}))if(attr[2])attr[2]=pull(attr[2])}
 for(const q of model.textures)if(Array.isArray(q.data))q.data=pull(q.data);
 return model
}
function mnTextureSettings156(t,q){
 if(!t)return null;
 for(const k of ['flipY','encoding','wrapS','wrapT','rotation','minFilter','magFilter','generateMipmaps','anisotropy','premultiplyAlpha','unpackAlignment','matrixAutoUpdate'])if(q[k]!==undefined)t[k]=q[k];
 if(q.repeat)t.repeat.fromArray(q.repeat);if(q.offset)t.offset.fromArray(q.offset);if(q.center)t.center.fromArray(q.center);if(q.matrix)t.matrix.fromArray(q.matrix);
 t.needsUpdate=true;return t
}
async function mnTexture153(q,id){
 if(q.source?.startsWith('source:')){const a=glbAssets[id];return mnTextureSettings156(a.map.clone(),q)}
 if(q.source?.startsWith('porsche:')){const [,name,k]=q.source.split(':');const m=porscheSource148.find(o=>o.name===name);if(!m?.material?.[k])throw Error('Missing Porsche material '+name);return mnTextureSettings156(m.material[k].clone(),q)}
 if(q.special==='opening')return glassAtlas(glazing[id]);
 if(q.special==='fracture')return glassTexture93();
 if(q.special==='facet')return glassFacetTexture96();
 let t;
 if(q.png){const im=await new Promise((ok,no)=>{const a=new Image();a.onload=()=>ok(a);a.onerror=no;a.src='data:image/png;base64,'+q.png});t=new THREE.Texture(im)}
 else if(q.data)t=new THREE.DataTexture(mnArray153(q.data,Uint8Array),q.w,q.h,q.format,q.type);
 else return null;
 return mnTextureSettings156(t,q);
}
// V171 — actual luminous optical surfaces. No camera-facing billboards.
// Only the four prepared crew material instances; player and source binaries unchanged.
function mnOpticShader171(q,id){
 let fs=q.fs;if(!fs)return null;
 const oldLamp='outgoingLight+=max(0.,-spec19.z)*(.12+2.6*stop20)*vec3(1.,.008,.003)+(1.-dkShowroom)*(spec19.z>2.?0.:max(0.,spec19.z))*vec3(3.2,3.05,2.77);';
 const oldBody='totalEmissiveRadiance+=vec3(0.49,0.48,0.45)*lampGlowF+vec3(1.05,0.035,0.019)*lampGlowR*(0.16+1.66*uBrake)*winRoof.w+vec3(1.05,0.46,0.04)*lampGlowA;';
 const old930='totalEmissiveRadiance+=diffuseColor.rgb*(.18*pigment153+.12*head153)+vec3(.85,.025,.008)*uPorscheBrake148*stop148+vec3(.80,.87,.90)*head153*hOn153*.68;';
 if(fs.includes(oldLamp)){
  const special=id==='r34'?[
   'float r171=min(length(vec2(abs(loc37.x)-.570,loc37.y-.872)/.099),length(vec2(abs(loc37.x)-.383,loc37.y-.872)/.075));',
   'float ring171=smoothstep(.43,.64,r171)*(1.-smoothstep(.79,.92,r171));',
   'red171*=mix(.48,1.,ring171);',
   'float inner171=1.-smoothstep(.43,.56,length(vec2(abs(loc37.x)-.383,loc37.y-.872)/.075));',
   'float turnRear171=inner171*rear171;',
   'float turnFront171=front171*smoothstep(.50,.54,abs(loc37.x))*(1.-smoothstep(.68,.73,abs(loc37.x)))*smoothstep(.52,.54,loc37.y)*(1.-smoothstep(.61,.64,loc37.y))*clear171;',
   'indicator171=max(turnFront171,turnRear171);',
   'red171*=1.-turnRear171*sideSignal171*.92;',
   'white171*=1.-turnFront171*sideSignal171;'
  ].join('\n'):id==='supra'?[
   'float turnFront171=front171*smoothstep(.53,.56,abs(loc37.x))*(1.-smoothstep(.70,.74,abs(loc37.x)))*smoothstep(.49,.51,loc37.y)*(1.-smoothstep(.58,.61,loc37.y))*clear171;',
   'indicator171=max(amber171,turnFront171);',
   'white171*=1.-turnFront171*sideSignal171;'
  ].join('\n'):'white171*=.23;indicator171=amber171;';
  fs=fs.replace(oldLamp,[
   'float front171=step(1.0,loc37.z),rear171=step(loc37.z,-1.0);',
   'float sideSignal171=mnSignal171*step(0.,loc37.x);',
   'float stop171=clamp(stop20,0.,1.);',
   'float red171=max(0.,-spec19.z)*rear171;',
   'float white171=(spec19.z>2.?0.:max(0.,spec19.z))*front171;',
   'float ratio171=diffuseColor.g/max(.001,diffuseColor.r);',
   'float amber171=smoothstep(.055,.20,diffuseColor.r)*smoothstep(.09,.19,ratio171)*(1.-smoothstep(.50,.75,ratio171))*(1.-smoothstep(.04,.12,diffuseColor.b))*step(abs(spec19.z),.025);',
   'float clear171=smoothstep(.16,.42,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)))*(1.-smoothstep(.14,.46,abs(diffuseColor.r-diffuseColor.b)));',
   'float indicator171=0.;',
   special,
   'float redDrive171=.58*mnHead171+1.55*stop171;',
   'outgoingLight+=red171*redDrive171*vec3(1.0,.012,.004)+white171*mnHead171*vec3(2.35,2.23,2.03);',
   'outgoingLight=mix(outgoingLight,outgoingLight*.38+vec3(1.76,.50,.024),clamp(indicator171*sideSignal171,0.,1.));'
  ].join('\n'));
 }else if(fs.includes(oldBody)){
  fs=fs.replace(oldBody,'totalEmissiveRadiance+=vec3(.10,.096,.088)*lampGlowF*mnHead171+vec3(.40,.010,.004)*lampGlowR*(.20*mnHead171+.75*clamp(uBrake,0.,1.))*winRoof.w+vec3(1.18,.34,.015)*lampGlowA*mnSignal171*step(0.,vOP.x);');
 }else if(fs.includes(old930)){
  fs=fs.replace(old930,[
   'float ratio171=org153.g/max(.001,org153.r);',
   'float amber171=pigment153*smoothstep(.08,.16,ratio171)*(1.-smoothstep(.58,.88,ratio171));',
   'float tail171=rear153*pigment153*(1.-amber171)*smoothstep(.28,.92,vPorscheLampX148);',
   'float tex171=.35+.65*sqrt(clamp(peak153*2.7,0.,1.));',
   'float turn171=amber171*mnSignal171*step(0.,vPorscheLampRest153.x)*max(rear153,step(1.72,vPorscheLampRest153.z));',
   'totalEmissiveRadiance+=vec3(.86,.016,.005)*tail171*tex171*(.64*mnHead171+1.95*clamp(uPorscheBrake148,0.,1.)*stop148);',
   'totalEmissiveRadiance+=vec3(1.60,1.48,1.28)*head153*hOn153*mnHead171*(.44+.56*flutes153);',
   'totalEmissiveRadiance+=vec3(1.72,.47,.02)*turn171*tex171;'
  ].join('\n'));
 }else return null;
 return 'uniform float mnHead171;uniform float mnSignal171;\n'+fs
}
// FD rectangular raised road headlamps fitted to the actual hood position.
// Two small combined real meshes, no billboard; crew only.
function mnPopup171(visual,color,head){
 const T=THREE,pos=[],nor=[],colors=[],ix=[],lp=[],ln=[],lu=[],li=[];
 const bodyCol=new T.Color(color).convertSRGBToLinear(),dark=new T.Color(.014,.019,.025),metal=new T.Color(.40,.44,.49);
 const face=(points,col)=>{
  const o=pos.length/3,vs=points.map(a=>new T.Vector3(...a));let n=new T.Vector3().subVectors(vs[1],vs[0]).cross(new T.Vector3().subVectors(vs[2],vs[0])).normalize();
  for(const p of vs){pos.push(p.x,p.y,p.z);nor.push(n.x,n.y,n.z);colors.push(col.r,col.g,col.b)}for(let i=1;i<points.length-1;i++)ix.push(o,o+i,o+i+1)
 };
 const lens=(cx,cy,z,w,h)=>{
  const o=lp.length/3,N=48;lp.push(cx,cy,z+.010);ln.push(0,0,1);lu.push(.5,.5);
  for(let k=0;k<N;k++){const a=k*Math.PI*2/N,ca=Math.cos(a),sa=Math.sin(a),s=Math.pow(Math.abs(ca)**5+Math.abs(sa)**5,-.2);const u=ca*s,v=sa*s;
   lp.push(cx+u*w*.5,cy+v*h*.5,z);ln.push(u*.055,v*.075,1);lu.push(.5+.5*u,.5+.5*v);
   li.push(o,o+1+k,o+1+((k+1)%N))
  }
 };
 for(const s of [-1,1]){
  const cx=s*.564,x0=cx-.154,x1=cx+.154,z0=1.558,z1=1.878,y0=.677,y1=.808,y2=.907;
  const A=[x0,y0,z1],B=[x1,y0,z1],C=[x1,y2,z1],D=[x0,y2,z1],E=[x0,y1-.022,z0],F=[x1,y1-.022,z0],G=[x1,y1+.007,z0],H=[x0,y1+.007,z0];
  face([D,C,G,H],bodyCol);face([A,D,H,E],dark);face([B,F,G,C],dark);face([E,H,G,F],bodyCol);face([A,B,C,D],dark);
  const cxw=.135,cy=.814,hh=.060,Z=z1+.002;
  face([[cx-cxw-.008,cy-hh-.008,Z],[cx+cxw+.008,cy-hh-.008,Z],[cx+cxw+.008,cy+hh+.008,Z],[cx-cxw-.008,cy+hh+.008,Z]],metal);
  lens(cx,cy,Z+.003,.270,.120);
 }
 const mesh=(p,n,ix,mat,name,uv,col)=>{
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(col)g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.name=name;return m
 };
 const shell=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.34,metalness:.22,envMap:dynEnvRT?.texture||null,envMapIntensity:.85});
 const light=new T.MeshStandardMaterial({color:new T.Color(.47,.52,.56),roughness:.21,metalness:.24,side:T.DoubleSide,envMap:dynEnvRT?.texture||null,envMapIntensity:.9});
 light.onBeforeCompile=sh=>{
  sh.uniforms.mnHead171=head;
  sh.vertexShader='varying vec2 uvFD171;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nuvFD171=uv;');
  sh.fragmentShader='varying vec2 uvFD171;uniform float mnHead171;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',[
    '#include <emissivemap_fragment>',
    'vec2 v=uvFD171-.5;',
    'float flute=.72+.20*sin(uvFD171.x*102.)*sin(uvFD171.x*102.)+.08*sin(uvFD171.y*46.);',
    'float core=.55+.45*(1.-smoothstep(.02,.48,length(v*vec2(.92,1.65))));',
    'totalEmissiveRadiance+=vec3(1.94,1.79,1.52)*mnHead171*flute*core;'
  ].join('\n'));
 };
 light.customProgramCacheKey=()=> 'MN171-FD-raised-fluted-lens';
 const group=new T.Group();group.name='Mid Night RX-7 raised headlamp pair';group.add(mesh(pos,nor,ix,shell,'FD painted hinged lids and reflector frames',null,colors),mesh(lp,ln,li,light,'FD rectangular fluted beam faces',lu));
 visual.bodyG.add(group);visual.mnPopup171=group;return group
}
function mnSetOptics171(v,head=1,brake=0,signal=0){
 if(v?.mnLights171){v.mnLights171.head.value=head;v.mnLights171.signal.value=signal}
 for(const u of v?.mnBrake153||[])u.value=brake;
 if(v?.mnPopup171)v.mnPopup171.visible=head>.5;
}

function mnCoat202(fs,u,m){
 if(!fs||m.isMeshPhysicalMaterial!==true)return fs;
 if(fs.includes('float paintW=')&&fs.includes('float coatWeightDK=')){m.envMapIntensity=1.46;return fs}
 if(fs.includes('float pPaint=')&&fs.includes('uFinish146')){
  // The Porsche's captured native shell predates the shared scan lacquer.
  m.envMapIntensity=1.46;m.ior=1.51;m.reflectivity=.62;
  fs=fs.replace('mix(0.19,0.26,smoothstep(0.05,0.65,bLum))','mix(.215,.272,smoothstep(.055,.71,bLum))')
    .replace('mix(0.18,0.44,smoothstep(0.12,0.55,bSat))+0.32*flakeV','mix(.115,.21,smoothstep(.08,.64,bSat))');
  if(!fs.includes('float coatWeightDK=')){
   u.dkShowroom=finalPass.uniforms.showroom;
   fs=fs.replace('#include <common>','#include <common>\nuniform float dkShowroom;')
     .replace('#include <output_fragment>','float flankWeight22=0.;float coatWeightDK=pPaint;'+lacquerLight+'\n#include <output_fragment>')
     .replace('material.clearcoatRoughness=clamp(mix(mix(material.clearcoatRoughness,0.0525,pGlass),0.45,pTrim),0.0525,1.0);','material.clearcoatRoughness=mix(clamp(mix(mix(material.clearcoatRoughness,0.0525,pGlass),0.45,pTrim),0.0525,1.0),.074,pPaint);');
  }
  return fs;
 }
 if(fs.includes('uKitSatin')&&fs.includes('float coatWeightDK=')){
  m.envMapIntensity=1.46;
  return fs.replace('mix(.212,.267,smoothstep(.055,.71,bLum))','mix(.215,.272,smoothstep(.055,.71,bLum))').replace('clamp(pM,0.14,0.78)','clamp(pM,0.12,0.78)').replace(':.078,0.24,uKitSatin)',':.074,0.24,uKitSatin)');
 }
 return fs;
}
async function mnLoad153(p){
 const res=await fetch('midnight153/'+p.id+'.bin?v=172');if(!res.ok)throw Error('NPC asset '+res.status);
 const a=new Uint8Array(await res.arrayBuffer()),raw=a[0]===31&&a[1]===139?await vkGzip140(a,true,24*1024*1024):a;
 const model=mnParse156(raw);if(model.id!==p.id||!model.near?.length||!model.far?.length)throw Error('Invalid Mid Night asset');
 if(model.textures.some(q=>q.source))await glbLoadOne(p.id);
 const tx=await Promise.all(model.textures.map(q=>mnTexture153(q,p.id))),brakes=[],mnLights171={head:{value:1},signal:{value:0}};
 const tex=k=>k==='env'?dynEnvRT.texture:k===null?null:tx[k];
 const val=q=>Array.isArray(q)?q.map(val):q&&typeof q==='object'?('t'in q?tex(q.t):q.c?new THREE.Color().fromArray(q.c):q.v?new THREE[q.kind]().fromArray(q.v):null):q;
 const mats=model.materials.map((q,i)=>{
  const K=THREE[q.type]||THREE.MeshStandardMaterial,m=new K(q.props);
  if(q.color)m.color.fromArray(q.color);if(q.emissive&&m.emissive)m.emissive.fromArray(q.emissive);if(q.normalScale&&m.normalScale)m.normalScale.fromArray(q.normalScale);
  for(const k of ['clearcoatNormalScale','specularColor','attenuationColor'])if(q[k]&&m[k]?.fromArray)m[k].fromArray(q[k]);if(q.defines)m.defines={...q.defines};
  for(const [k,t] of Object.entries(q.tex))m[k]=tex(t);
  if(q.vs){m.userData.mnCustomShader156=true;const u={},fs171=mnOpticShader171(q,p.id);if(fs171){u.mnHead171=mnLights171.head;u.mnSignal171=mnLights171.signal;}for(const [k,v] of Object.entries(q.u)){u[k]={value:val(v)};if(/brake/i.test(k)&&typeof u[k].value==='number')brakes.push(u[k]);if(k==='uPorscheHead153')u[k].value.set(1,1)}
   const fs202=mnCoat202(fs171||q.fs,u,m);
   if(q.rawShader){m.uniforms=u;m.vertexShader=q.vs;m.fragmentShader=fs202}else{m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,u);sh.vertexShader=q.vs;sh.fragmentShader=fs202};m.customProgramCacheKey=()=> 'mn202:'+p.id+':'+i}
  }
  return m;
 });
 const root=new THREE.Group(),bodyG=new THREE.Group(),groups={body:[new THREE.Group(),new THREE.Group()]},wheels=[];root.rotation.order='YXZ';root.add(bodyG);bodyG.add(...groups.body);
 for(let i=0;i<model.wheels.length;i++){const w=model.wheels[i],pivot=new THREE.Group(),spin=new THREE.Group();pivot.position.fromArray(w.pivot);root.add(pivot);pivot.add(spin);for(const [k,parent] of [['w'+i,pivot],['s'+i,spin]]){groups[k]=[new THREE.Group(),new THREE.Group()];parent.add(...groups[k])}wheels.push({pivot,spin,R:w.R,front:w.front})}
 const nearGeo=[];
 function mesh(q,lod,i){
  if(!q.t)return;
  // V156 uses the source local geometry and exact source transforms, including
  // multi-material groups (notably the four fitted arch covers). No exterior
  // vertex is collapsed, quantised, or baked into the wrong shader space.
  const share=q.geoRef!==undefined?q.geoRef:(q.sameIndex||q.transportSameIndex156)&&q.share!==undefined?q.share:undefined;
  const g=share!==undefined?nearGeo[share]:new THREE.BufferGeometry();
  if(!g)throw Error('Missing NPC source geometry');
  if(share===undefined){
   if(q.share!==undefined){const src=nearGeo[q.share];for(const [k,v] of Object.entries(src.attributes))g.setAttribute(k,v)}
   else for(const [k,[size,scale,b,repeat,codec,count]] of Object.entries(q.a)){
    if(typeof repeat==='string'){g.setAttribute(k,g.attributes[repeat]);continue}
    let data=scale?Float32Array.from(mnDecode154(b,Int16Array,size,codec,count),v=>v/scale):mnDecode154(b,Float32Array,size,codec,count);
    if(repeat){const full=new Float32Array(repeat*size);for(let n=0;n<repeat;n++)full.set(data,n*size);data=full}
    g.setAttribute(k,new THREE.BufferAttribute(data,size))
   }
   if(!q.nonIndexed)g.setIndex(new THREE.BufferAttribute(mnDecode154(q.i,q.wide?Uint32Array:Uint16Array,1,q.ic,q.t*3),1));
   for(const k of q.groups||[])g.addGroup(k.start,k.count,k.materialIndex);
   if(q.draw)g.setDrawRange(q.draw[0],q.draw[1]??Infinity);
  }
  if(lod===0)nearGeo[i]=g;
  const materials=Array.isArray(q.m)?q.m.map(k=>mats[k]):mats[q.m];
  let m;
  if(q.instances){
   const flat=typeof q.instances==='string'||q.instances instanceof Uint8Array?mnArray153(q.instances,Float32Array):Array.isArray(q.instances[0])?q.instances.flat():q.instances;
   if(flat.length%16||q.instanceCount&&flat.length!==q.instanceCount*16)throw Error('Invalid NPC source instances');
   m=new THREE.InstancedMesh(g,materials,flat.length/16);
   const v=new THREE.Matrix4();for(let k=0;k<m.count;k++)m.setMatrixAt(k,v.fromArray(flat,k*16));m.instanceMatrix.needsUpdate=true;
   if(q.instanceColor){m.instanceColor=new THREE.InstancedBufferAttribute(mnArray153(q.instanceColor,Float32Array),3);m.instanceColor.needsUpdate=true}
  }else m=new THREE.Mesh(g,materials);
  if(q.matrix){m.matrix.fromArray(q.matrix);m.matrixAutoUpdate=false;m.matrixWorldNeedsUpdate=true}
  if(lod===1&&model.eco163?.[i])m.userData.mnEco163=model.eco163[i];
  m.name=q.name||'Mid Night model part';m.userData.mnSource156=q.srcHash||null;m.userData.mnGeoHash156=q.geoHash||null;
  m.userData.mnPaint154=Boolean((Array.isArray(q.m)?q.m:[q.m]).some(k=>model.materials[k].u?.uBodyCol)||g.attributes.aPart);
  m.castShadow=q.shadow&&lod===0;m.receiveShadow=!!(q.receive??q.receiveShadow);m.renderOrder=q.order||0;
  if(q.frustumCulled===false)m.frustumCulled=false;
  groups[q.g][lod].add(m);return m
 }
 model.near.forEach((q,i)=>mesh(q,0,i));model.far.forEach((q,i)=>mesh(q,1,i));
 const wheelDelta158=mnInstallCrewWheels158(groups,wheels,p,dynEnvRT.texture);
 for(const pair of Object.values(groups))pair[1].visible=false;
 // Fit each badge independently to its actual near/far painted bumper.
 // Both LODs share a foil texture, but have their own surface projection.
 const foil154=mnFoil154(p.id==='p930'),side154=p.id==='p930'?1:Math.sign(CARS[p.id].exhaust[0]||-.4);
 const marks154=[];
 for(let lod=0;lod<2;lod++){
  const group=groups.body[lod];group.userData.mnCrewLod154=lod;const shells=group.children.filter(m=>p.id==='p930'?!m.material.transparent:m.userData.mnPaint154||m.geometry.attributes.aExt);
  marks154.push([mnSticker154(group,shells,CARS[p.id],side154,false,foil154,marks154[0]?.[0]?.userData.mnSticker154),mnSticker154(group,shells,CARS[p.id],-1,true,foil154,marks154[0]?.[1]?.userData.mnSticker154)]);
 }
 const visual={root,bodyG,wheels,mnLights171,mnBrake153:brakes,mnLOD153:groups,mnFar153:false,mnWheelDelta158:wheelDelta158,mnStats153:{source:model.sourceTriangles,near:model.near.reduce((a,b)=>a+b.t*(b.instanceCount||1),0)+wheelDelta158[0],far:model.far.reduce((a,b)=>a+b.t*(b.instanceCount||1),0)+wheelDelta158[1]}};
 if(p.id==='rx7')mnPopup171(visual,p.color,mnLights171.head);return visual;
}
// Preserve each original exterior for inspection. For the race only,
 // repeated opaque unmodified materials using the same geometry may share
 // a single instanced draw; their exact original matrices are retained.
function mnBatch156(v){
 let saved=0;
 for(const pair of Object.values(v.mnLOD153||{}))for(const group of pair){
  const bins=new Map();
  for(const m of group.children){
   const mat=m.material;
   if(!m.visible||!m.isMesh||m.isInstancedMesh||Array.isArray(mat)||!mat||mat.transparent||mat.visible===false||mat.userData.mnCustomShader156||m.userData.mnSticker154||!m.geometry)continue;
   const key=m.geometry.uuid+':'+mat.uuid+':'+m.renderOrder+':'+m.castShadow+':'+m.receiveShadow;
   let b=bins.get(key);if(!b)bins.set(key,b=[]);b.push(m)
  }
  for(const b of bins.values())if(b.length>1){
   const a=b[0],mesh=new THREE.InstancedMesh(a.geometry,a.material,b.length);
   for(let i=0;i<b.length;i++){const m=b[i];if(m.matrixAutoUpdate)m.updateMatrix();mesh.setMatrixAt(i,m.matrix);group.remove(m)}
   mesh.name='Mid Night repeated original parts';mesh.instanceMatrix.needsUpdate=true;mesh.frustumCulled=false;mesh.renderOrder=a.renderOrder;mesh.castShadow=a.castShadow;mesh.receiveShadow=a.receiveShadow;
   group.add(mesh);saved+=b.length-1
  }
 }
 v.mnDrawSaved156=saved;return saved
}
// Race-only draw batching and a measured screen-space distant level. The
// standalone inspector and player car always retain their original meshes.
function mnEco163(v){
 const T=THREE;
 let saved=0;
 for(const pair of Object.values(v.mnLOD153||{})){
  const far=pair[1];
  far.traverse(m=>{
   if(!m.isMesh)return;
   m.castShadow=false;
   const q=m.userData.mnEco163;if(!q)return;
   const old=m.geometry,ix=mnArray153(q.i,q.wide?Uint32Array:Uint16Array);
   if(ix.length!==q.t*3||ix.some(n=>n>=old.attributes.position.count))return;
   const g=new T.BufferGeometry();
   for(const [k,a] of Object.entries(old.attributes))g.setAttribute(k,a);
   g.setIndex(new T.BufferAttribute(ix,1));g.boundingSphere=old.boundingSphere?.clone()||null;g.boundingBox=old.boundingBox?.clone()||null;
   m.geometry=g;saved+=(old.index.count-ix.length)/3;
  });
  for(const mount of far.children.filter(m=>m.name==='Mid Night wheel face')){
   const rim=mount.children[0],q=rim?.userData.mnRim158;if(!q)continue;
   const geo=mnRimGeometry158(q.style,q.R,q.hw,q.lugs,true);
   const parts=new Map(geo.parts);
   for(const m of rim.children){
    const part=m.name.split(' ').at(-1),g=parts.get(part);
    if(!g||part==='marks')continue;
    saved+=(m.geometry.index.count-g.index.count)/3;m.geometry=g;m.castShadow=false;
   }
  }
  // These are tiny/deep cabin or sealed engine hardware, not the body,
  // glass, wheels, seat shells, dashboard, or wheelhouse covering.
  for(const m of far.children)if(m.isMesh&&m.visible&&/^(Deformable door card hardware|Batched OEM dashboard details|Factory centre console inlay|930 merged exact detail: 930 (?:leather cross stitch|tuning scale graduations|individual air-cooling cylinder fin|exhaust manifold flange|hex fastener)|930 live articulated (?:ball|boot) batch)/.test(m.name)){
   m.visible=false;const g=m.geometry;saved+=(g.index?.count||g.attributes.position.count)/3*(m.isInstancedMesh?m.count:1)
  }
 }
 v.mnEcoSaved163=saved;return saved
}
// Same-material opaque batches. A custom shader keeps exactly its original
// local coordinate system; plain PBR meshes can share a baked rigid/uniform
// transform. No change to topology, materials, UVs or normal directions.
function mnBatch163(v,verify=null){
 const T=THREE,oldGeos=new Set();let saved=0,batchedTriangles=0;
 function uniform(m){
  const e=m.elements,x=Math.hypot(e[0],e[1],e[2]),y=Math.hypot(e[4],e[5],e[6]),z=Math.hypot(e[8],e[9],e[10]);
  return x>0&&m.determinant()>0&&Math.abs(x-y)<1e-6&&Math.abs(x-z)<1e-6&&Math.abs(e[0]*e[4]+e[1]*e[5]+e[2]*e[6])<1e-6&&Math.abs(e[0]*e[8]+e[1]*e[9]+e[2]*e[10])<1e-6&&Math.abs(e[4]*e[8]+e[5]*e[9]+e[6]*e[10])<1e-6;
 }
 function join(group,items,bake){
  if(items.length<2)return;
  const first=items[0],g=new T.BufferGeometry(),attrs=first.geometry.attributes,n=items.reduce((a,m)=>a+m.geometry.attributes.position.count,0),ni=items.reduce((a,m)=>a+(m.geometry.index?.count||m.geometry.attributes.position.count),0),ids=new (n<=65535?Uint16Array:Uint32Array)(ni);
  const a={},V=new T.Vector3(),N=new T.Matrix3();for(const [k,q] of Object.entries(attrs))a[k]=new q.array.constructor(n*q.itemSize);
  let base=0,out=0;
  for(const m of items){
   const geo=m.geometry,num=geo.attributes.position.count;
   for(const [k,q] of Object.entries(geo.attributes)){
    const dst=a[k],start=base*q.itemSize;dst.set(q.array,start);
    if(!bake||!['position','normal','tangent'].includes(k))continue;
    if(k==='normal')N.getNormalMatrix(m.matrix);
    for(let i=0;i<q.count;i++){
     V.fromBufferAttribute(q,i);if(k==='position')V.applyMatrix4(m.matrix);else if(k==='normal')V.applyNormalMatrix(N);else V.transformDirection(m.matrix);
     const z=start+i*q.itemSize;dst[z]=V.x;dst[z+1]=V.y;dst[z+2]=V.z
    }
   }
   const ix=geo.index?.array;if(ix)for(let i=0;i<ix.length;i++)ids[out++]=base+ix[i];else for(let i=0;i<num;i++)ids[out++]=base+i;
   base+=num;oldGeos.add(geo)
  }
  for(const [k,q] of Object.entries(attrs))g.setAttribute(k,new T.BufferAttribute(a[k],q.itemSize,q.normalized));
  g.setIndex(new T.BufferAttribute(ids,1));g.computeBoundingSphere();
  const mesh=new T.Mesh(g,first.material);mesh.name='Mid Night exact opaque batch 163';mesh.matrixAutoUpdate=false;if(!bake)mesh.matrix.copy(first.matrix);
  mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;mesh.renderOrder=first.renderOrder;mesh.layers.mask=first.layers.mask;mesh.frustumCulled=first.frustumCulled;
  if(verify)verify(items,mesh,bake);for(const m of items)group.remove(m);group.add(mesh);saved+=items.length-1;batchedTriangles+=ids.length/3
 }
 for(const pair of Object.values(v.mnLOD153||{}))for(const group of pair){
  const bins=new Map();
  for(const m of group.children){
   const g=m.geometry,mat=m.material,p=g?.attributes.position;
   if(!m.visible||!m.isMesh||m.isInstancedMesh||!g||!p||Array.isArray(mat)||!mat||mat.transparent||mat.visible===false||m.userData.mnSticker154||m.customDepthMaterial||m.customDistanceMaterial||Object.keys(g.morphAttributes).length||g.drawRange.start!==0||g.drawRange.count<(g.index?.count||p.count)||p.count>60000)continue;
   const entries=Object.entries(g.attributes).sort(([a],[b])=>a.localeCompare(b));if(entries.some(([k,a])=>a.isInterleavedBufferAttribute||a.count!==p.count))continue;
   if(m.matrixAutoUpdate)m.updateMatrix();
   const bake=!mat.userData.mnCustomShader156&&!mat.isShaderMaterial&&entries.every(([k,a])=>['position','normal','tangent','uv','uv2','color'].includes(k)&&(!['position','normal','tangent'].includes(k)||a.array.constructor.name==='Float32Array'&&!a.normalized))&&uniform(m.matrix);
   const key=JSON.stringify([mat.uuid,m.castShadow,m.receiveShadow,m.renderOrder,m.layers.mask,m.frustumCulled,bake?'rigid':m.matrix.elements,entries.map(([k,a])=>[k,a.itemSize,a.normalized,a.array.constructor.name])]);
   if(!bins.has(key))bins.set(key,{bake,m:[]});bins.get(key).m.push(m)
  }
  for(const b of bins.values()){let chunk=[],n=0;for(const m of b.m){const c=m.geometry.attributes.position.count;if(n+c>60000){join(group,chunk,b.bake);chunk=[];n=0}chunk.push(m);n+=c}join(group,chunk,b.bake)}
 }
 // Dispose only old geometries that no other LOD or local object still uses.
 const live=new Set();v.root.traverse(m=>{if(m.geometry)live.add(m.geometry)});
 for(const g of oldGeos)if(!live.has(g))g.dispose();
 v.mnBatchSaved163=saved;v.mnBatchedTriangles163=batchedTriangles;return saved
}
function mnLod163(visual,distance,focal,slow){
 // Maximum projected length, measured in actual framebuffer pixels. The
 // simplified detail is genuinely subpixel; high-DPI close views stay full.
 const pixels=5.1*focal/Math.max(1,distance);
 const threshold=slow?100:75;
 return visual.mnFar153?distance>39&&pixels<threshold*1.22:distance>48&&pixels<threshold
}
// Per-pass whole-group cull, using the camera that actually draws (not the
// forward view for a rear or cube capture). The generous sphere includes
// wheels and shadow footprint; markers and physical actors are independent.
function mnPass163(T,cam,draw,shadowMargin=0){
 const M=T?.midnight146;if(!M?.visuals?.length||!cam?.projectionMatrix||!cam?.matrixWorldInverse)return draw();
 const T3=THREE;cam.updateMatrixWorld(true);
 const f=M.frustum163??=new T3.Frustum(),vp=M.vp163??=new T3.Matrix4(),sphere=M.sphere163??=new T3.Sphere(new T3.Vector3(),4.3);
 f.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 const hidden=[];
 for(const v of M.visuals){const r=v.root;if(!r.visible)continue;sphere.center.copy(r.position);sphere.center.y+=.75;sphere.radius=4.3+shadowMargin;
  if(!f.intersectsSphere(sphere)){r.visible=false;hidden.push(r)}
 }
 try{return draw()}finally{for(const r of hidden)r.visible=true}
}
// First-time shader link, attributes, textures, depth variants and both
// detail levels must finish under the loading cover, not on the highway.
async function mnWarm163(T,renderer,scene,origin,paint,progress=()=>{}){
 const M=T?.midnight146;if(!M?.visuals?.length||M.warmed163)return;
 const T3=THREE,rt=new T3.WebGLRenderTarget(64,48),old=renderer.getRenderTarget(),oldFace=renderer.getActiveCubeFace(),oldMip=renderer.getActiveMipmapLevel(),shadow=renderer.shadowMap.needsUpdate,
  wc=new T3.PerspectiveCamera(60,4/3,.1,1000),states=M.visuals.map(v=>({v,visible:v.root.visible,pos:v.root.position.clone(),q:v.root.quaternion.clone(),lod:Object.values(v.mnLOD153).map(pair=>pair.map(g=>g.visible)),signal:v.mnSignal?.map(s=>s.visible)}));
 let number=0;
 try{
  for(const s of states)s.v.root.visible=false;
  renderer.setRenderTarget(rt);wc.position.set(origin.x+6,origin.y+2.8,origin.z+7);wc.lookAt(origin.x,origin.y+.8,origin.z);wc.updateMatrixWorld(true);
  for(const s of states){
   const v=s.v,r=v.root;r.visible=true;r.position.copy(origin);r.quaternion.identity();for(const x of v.mnSignal||[])x.visible=true;
   const culled=[];r.traverse(m=>{if(m.isMesh||m.isSprite){culled.push([m,m.frustumCulled]);m.frustumCulled=false}});
   try{
    for(let lod=0;lod<2;lod++){
     for(const pair of Object.values(v.mnLOD153)){pair[0].visible=lod===0;pair[1].visible=lod===1}
     r.updateMatrixWorld(true);renderer.compile(scene,wc);renderer.shadowMap.needsUpdate=lod===0;renderer.render(scene,wc);
     progress(++number,states.length*2);await paint();
    }
   }finally{for(const [m,c] of culled)m.frustumCulled=c;r.visible=false}
  }
  // Submission can return while the driver still uploads/links. Finish
  // the loading-only GPU queue once, never during a drive.
  renderer.getContext?.()?.finish?.();M.warmed163=true;
 }finally{
  renderer.setRenderTarget(old,oldFace,oldMip);renderer.shadowMap.needsUpdate=shadow;rt.dispose();
  for(const s of states){const r=s.v.root;r.visible=s.visible;r.position.copy(s.pos);r.quaternion.copy(s.q);Object.values(s.v.mnLOD153).forEach((pair,i)=>pair.forEach((g,j)=>g.visible=s.lod[i][j]));s.v.mnSignal?.forEach((x,i)=>x.visible=s.signal[i]);r.updateMatrixWorld(true)}
 }
}

function mnLamps146(visual,d,isPorsche){
 // All front, rear and turn illumination comes from the existing optics.
 // No camera-facing red/white/amber glow sprites at generic bumper points.
 visual.mnSignal=[];
 // Single soft transparent contact patch anchored on the road.
 const shade=new THREE.Mesh(new THREE.PlaneGeometry(d.W*1.13,d.L*1.08).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:trafficShadow49(),transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));shade.position.y=.016;visual.root.add(shade)
}
async function mnPrepare146(T,grp){
 const M=T?.midnight146;if(!M||M.ready)return;
 const test=QS.get('midnight')==='test'&&!VK.on;
 if((M.run181===false||save.midnight146===true)&&!test)return;
 if(M.prepare)return M.prepare;
 M.prepare=(async()=>{
   const models=[];
   try{
    for(const p of MN146_PROFILES){
      await paint76();
      const v=await mnLoad153(p);mnEco163(v);mnBatch156(v);mnBatch163(v);
      mnLamps146(v,CARS[p.id],p.id==='p930');v.root.name='Mid Night '+p.id;v.root.visible=false;models.push(v);grp.add(v.root)
    }
    if(!grp.parent)throw Error('Map replaced');
    M.visuals=models;M.ready=true;return true
   }catch(error){console.warn('Mid Night models',error);for(const v of models){grp.remove(v.root);disposeTree(v.root,true)}M.visuals=[];M.ready=false;M.prepare=null;return false}
 })();return M.prepare
}
function mnRender146(T,dt,offset=0){
 const M=T.midnight146;if(!M?.visuals)return;const t=clamp(offset,-1/60,0),alpha=1+t*60;
 const cam=typeof camera!=='undefined'?camera:null,ren=typeof renderer!=='undefined'?renderer:null,focal=cam&&ren?.domElement?.height?ren.domElement.height*.5/Math.tan(cam.fov*Math.PI/360):760;
 const slow=typeof emaMs!=='undefined'&&emaMs>25;let active163=0;
 const mix=(a,b)=>a+(b-a)*alpha;
 const roadLights=T.mnRoadLights171;for(const light of roadLights||[])light.w=0;
 for(let i=0;i<M.visuals.length;i++){
  const visual=M.visuals[i],c=M.cars.find(o=>o.id===1000+i),r=visual.root;
  r.visible=!!(c?.alive&&Math.hypot(c.x-veh.x,c.z-veh.z)<(r.visible?610:560));
  if(!r.visible)continue;const dx=c.x-(cam?.position.x??veh.x),dz=c.z-(cam?.position.z??veh.z),dy=c.y-(cam?.position.y??c.y),dist=Math.hypot(dx,dy,dz);if(dist<160)active163++;const far=mnLod163(visual,dist,focal,slow);if(visual.mnLOD153&&far!==visual.mnFar153){visual.mnFar153=far;for(const pair of Object.values(visual.mnLOD153)){pair[0].visible=!far;pair[1].visible=far}}mnSetOptics171(visual,1,c.brake||0,Number(!!c.signal&&Math.floor(performance.now()/420)%2===0));if(visual.porscheBrake148)visual.porscheBrake148.value=c.brake||0;
  const p=c.prev152,heading=p?p.h+Math.atan2(Math.sin(c.h-p.h),Math.cos(c.h-p.h))*alpha:c.h,
   road=p?mix(p.roadPitch,c.roadPitch||0):c.roadPitch||0,
   pitch=p?mix(p.pitch,c.pitch||0):c.pitch||0,
   roll=p?mix(p.roll,c.roll44||0):c.roll44||0,
   wheel=p?mix(p.wheel,c.wheel69||0):c.wheel69||0,
   steer=clamp((c.latA||0)/Math.max(3,c.v)*.45,-.22,.22);
  // Same one-tick delayed committed snapshots as the civilian fleet:
  // interpolate along actual integrated poses, never extrapolate using
  // a stale velocity vector or jerk the car when heading crosses ±pi.
  r.position.set(p?mix(p.x,c.x):c.x,(p?mix(p.y,c.y):c.y)+.015,p?mix(p.z,c.z):c.z);
  r.rotation.set(road,heading,0,'YXZ');
  if(visual.bodyG){visual.bodyG.rotation.x=pitch-road;visual.bodyG.rotation.z=roll}
  for(const w of visual.wheels||[]){
    if(w.spin)w.spin.rotation.x=wheel/(w.R||w.base?.r||c.R);
    if(w.front&&w.pivot)w.pivot.rotation.y=p?mix(p.steer,steer):steer
  }
  if(roadLights?.[i]){const ds=p&&Number.isFinite(p.s)?mnDiff146(c.s,p.s,T.len):0,arc=mnWrap146(p&&Number.isFinite(p.s)?p.s+ds*alpha:c.s,T.len);roadLights[i].set(arc,p&&Number.isFinite(p.lat)?mix(p.lat,c.lat):c.lat,clamp(c.brake||0,0,1),dist<125&&Math.abs(c.lat)<T.halfW+2?1:0)}
 }
 M.active163=active163;
}
