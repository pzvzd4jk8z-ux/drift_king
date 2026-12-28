// Neo Project — independently testable event logic, one continuous loop on the real touge route.
const neoWrap177=(s,L)=>((s%L)+L)%L;
function neoDiff177(a,b,L){const x=neoWrap177(a-b,L);return x>L/2?x-L:x}
function neoPoint177(T,s,lat=0){const f=neoWrap177(s,T.len)/T.ds,i=Math.floor(f)%T.N,j=(i+1)%T.N,t=f-Math.floor(f),lx=lerp(T.LX[i],T.LX[j],t),lz=lerp(T.LZ[i],T.LZ[j],t),tx=lerp(T.TX[i],T.TX[j],t),tz=lerp(T.TZ[i],T.TZ[j],t);return{x:lerp(T.X[i],T.X[j],t)+lx*lat,z:lerp(T.Z[i],T.Z[j],t)+lz*lat,y:lerp(T.Y[i],T.Y[j],t),lx,lz,tx,tz,h:Math.atan2(tx,tz),i,k:lerp(T.K[i],T.K[j],t)}}
function neoPlan177(T){
 // Locate a relatively straight, gentle stretch, and reserve the real adjacent terrain.
 const hw=T.halfW,length=84;let best=null;
 for(let a=80;a<T.len-length-90;a+=T.ds*4)for(const side of [-1,1]){
  let score=0,ok=true;
  for(let u=0;u<=length;u+=6){const p=neoPoint177(T,a+u,side*16),q=T.query(p.x,p.z,-1,{}),base=neoPoint177(T,a+u,0);if(Math.abs(neoDiff177(q.s,a+u,T.len))>14||q.lat*side<8){ok=false;break}score+=Math.abs(base.k)*9+Math.abs(neoPoint177(T,a+u+4).y-base.y)*.65}
  if(ok&&(!best||score<best.score))best={a,side,score}
 }
 if(!best)throw Error('Neo Project: no safe real parking location');
 const a=Math.round(best.a/T.ds)*T.ds,b=Math.round((a+length)/T.ds)*T.ds,side=best.side,i0=Math.round(a/T.ds),i1=Math.round(b/T.ds);
 const shape=[[0,hw],[10,hw+3],[23,hw+10],[36,hw+14],[62,hw+14],[74,hw+8],[84,hw]];
 const width=s=>{const u=(s-a)/(b-a)*84;if(u<0||u>84)return hw;let i=0;while(i<shape.length-2&&shape[i+1][0]<u)i++;return lerp(shape[i][1],shape[i+1][1],(u-shape[i][0])/(shape[i+1][0]-shape[i][0]))};
 const M={a,b,side,i0,i1,hw,width,entry:a+25,parkS:[a+45,a+55],parkLat:side*(hw+9),phase:'wait',age:0,loss:0,progress:0,drift:0,near:0,cars:[],ready:false,open:false,done:false,lastS:null,anchorS:null};
 return M
}
function neoReserve177(T,x,z,pad=0){const M=T.neo177;if(!M)return false;const q=T.query(x,z,-1,{});return q.s>=M.a-pad-5&&q.s<=M.b+pad+5&&q.lat*M.side>M.hw-pad-.8&&q.lat*M.side<M.width(clamp(q.s,M.a,M.b))+pad+1.5}
function neoDriveQuery177(T,q){const M=T.neo177;if(!M?.open||q.s<M.a||q.s>M.b||q.lat*M.side<0)return q; q.hw=Math.max(q.hw,M.width(q.s));q.neo177=true;return q}
function neoMakeCoreCar177(T,i,s,lat,v){
 const c={id:1770+i,variant:i?'blue':'red',ps:CREW_POWER185[i?'neo_blue':'neo_red'],s,lat,latV:0,v,accel:0,h:0,yaw:0,steer:0,brake:0,spin44:0,L:4.54,W:2.06,mass:CREW_MASS201[i?'neo_blue':'neo_red'],R:.333,H:1.28,kind95:'sedan',alive:true,onc:false,passed:false,parked:false,jx:0,jz:0,jw44:0,impact44:0};
 if(typeof resetTrafficDamage44==='function')resetTrafficDamage44(c);else c.scratch44=[0,0,0,0];
 neoPose177(T,c,1);return c
}
function neoPose177(T,c,dt){
 const p=neoPoint177(T,c.s,c.lat),ahead=neoPoint177(T,c.s+8,c.lat),k=ahead.k*.65+p.k*.35;
 // Slip is underdamped and changes sign through linked bends, not a series of fixed poses.
 const driftTarget=c.parked||c.branch?0:clamp(k*27,-.38,.38)*sstep(7,16,c.v)*(c.overtaking?.10:1);
 c.yaw=lerp(c.yaw,driftTarget,1-Math.exp(-dt*3.0));
 const slipHead=Math.atan2(c.latV,Math.max(c.v,1));
 c.h=p.h+slipHead+c.yaw;c.steer=lerp(c.steer,clamp(Math.atan(2.649*k)-c.yaw*.82,-.66,.66),1-Math.exp(-dt*7));
 c.x=p.x;c.y=p.y;c.z=p.z;c.vx=p.tx*c.v+p.lx*c.latV;c.vz=p.tz*c.v+p.lz*c.latV;const tilt203=crewTilt203(c.variant==='red'?'neo_red':'neo_blue',c.accel,-c.v*c.v*k);c.pitch=Math.atan2(p.y-ahead.y,8)+tilt203.pitch;c.roll=lerp(c.roll||0,tilt203.roll,1-Math.exp(-dt*12));
 return c
}
// V180: actual Touge curvature ranges from 0 to .039 m⁻¹. A 90 km/h
// straight-line ceiling is absolute; tight bends reduce the road speed to 60–70.
const NEO_TOP180=25,NEO_TIGHT180=60/3.6;
function neoCurveLimit180(k){return lerp(NEO_TOP180,NEO_TIGHT180,sstep(.006,.030,Math.abs(k)))}
function neoPace180(T,s){
 let limit=NEO_TOP180;
 // Look ahead through an actual braking envelope, rather than slowing after
 // entering the corner. No speed boost for catching or passing the player.
 for(const d of [0,6,12,20,30,44]){
  const pace=neoCurveLimit180(neoPoint177(T,s+d).k);
  limit=Math.min(limit,Math.sqrt(pace*pace+2*3.0*Math.max(0,d-4)));
 }
 return limit
}
function neoStartCore177(T,M,p){
 const side=p.lat>=0?-1:1;M.passSide=side;const lane=side*(T.halfW-1.42),a=p.s-48,b=p.s-65;
 M.cars=[neoMakeCoreCar177(T,0,a,lane,neoPace180(T,a)),neoMakeCoreCar177(T,1,b,lane,Math.max(0,neoPace180(T,b)-.6))];M.phase='approach';M.age=0;M.lastS=null
}
function neoResetCore177(M){Object.assign(M,{phase:'wait',age:0,loss:0,progress:0,drift:0,near:0,cars:[],open:false,done:false,lastS:null,anchorS:null});}
function neoTickCore177(T,M,p,dt,test=false){
 if(!M.ready)return null;dt=clamp(dt,0,.06);M.age+=dt;
 if(M.phase==='wait'){
  // Natural trigger is after driving, near the secret meeting stretch. Test mode accelerates only the encounter trigger.
  const gate=neoDiff177(p.s,M.a-245,T.len);
  if(p.speed>5&&(test?M.age>=5&&gate>=-80&&gate<65:M.age>=18&&gate>=-45&&gate<45)){neoStartCore177(T,M,p);return 'start'}return null
 }
 if(M.phase==='done')return null;
 const pair=M.cars;if(!pair.length)return null;
 const lead=pair[0],tail=pair[1];const distances=pair.map(c=>Math.hypot(c.x-p.x,c.z-p.z)),near=Math.min(...distances);
 for(const c of pair){
  if(c.parked){neoPose177(T,c,dt);continue}
  const i=c===lead?0:1,road=neoPoint177(T,c.s,c.lat),roadPace=neoPace180(T,c.s);
  let target=roadPace,lane=clamp(-road.k*20,-1.5,1.5),emergency=false;
  const ahead=neoDiff177(c.s,p.s,T.len),gap=neoDiff177(lead.s,tail.s,T.len),maxLane=T.halfW-1.42;
  const playerAlong=Math.max(0,p.along??p.speed),playerLatV=clamp(p.latV||0,-5,5);
  const predLat=clamp(p.lat+playerLatV*.45,-T.halfW,T.halfW);
  const playerAngle=clamp(Math.abs(p.beta||0)*Math.PI/180,0,Math.PI*.5);
  const playerHalf=(p.W||1.85)*.5*Math.cos(playerAngle)+(p.L||4.5)*.5*Math.sin(playerAngle);
  if(M.phase==='approach'){
   // Change side only while safely behind. Never flip across the player on the basis of a sign change.
   if(i===0&&ahead<-24&&ahead>-65){const current=Math.abs(M.passSide*maxLane-predLat),other=Math.abs(-M.passSide*maxLane-predLat);if(other>current+1.35)M.passSide*=-1}
   lane=M.passSide*maxLane;c.overtaking=true;
   target=roadPace;
   if(i===1)target=clamp(lead.v+(gap-17)*.72,0,roadPace);
   if(ahead>13)c.passed=true;
  }
  if(M.phase==='follow'||M.phase==='qualified'){
   c.overtaking=Math.abs(ahead)<16;
   // Keep a chaseable tandem gap, still obeying the 60–90 km/h road limit.
   target=clamp(playerAlong+3.2+(19-ahead)*.16,Math.min(NEO_TIGHT180,roadPace),roadPace);
   if(i===1)target=clamp(lead.v+(gap-14)*.72,0,roadPace);
   else if(gap>23)target=Math.min(target,tail.v+1.5);
   if(c.overtaking){const sd=Math.abs(c.lat)>.9?Math.sign(c.lat):(p.lat>=0?-1:1);lane=sd*maxLane;}
  }
  // Yield before a rear impact. A pass is permitted only with real lateral clearance,
  // accounting for the width of both cars in a drift and the player's lateral motion.
  if(M.phase!=='exit'&&ahead<0&&ahead>-90){
   const longGap=-ahead,npcHalf=c.W*.5*Math.cos(Math.abs(c.yaw))+c.L*.5*Math.sin(Math.abs(c.yaw));
   const width=playerHalf+npcHalf+.24,actualClear=Math.abs(c.lat-p.lat),futureClear=Math.abs(c.lat+clamp(c.latV,-2,2)*.35-predLat);
   const clear=actualClear>width&&futureClear>width&&Math.abs(c.lat-lane)<.55;
   if(!clear){
    const safe=6.8+Math.max(0,c.v-playerAlong)*.25;
    const cap=Math.sqrt(Math.max(0,playerAlong*playerAlong*.93+2*8.5*Math.max(0,longGap-safe)));
    target=Math.min(target,cap,playerAlong+Math.max(0,longGap-safe)*.65);
    if(longGap<safe+2.0){target=Math.min(target,Math.max(0,playerAlong-2));emergency=true}
   }
  }
  // Own teammate is a physical obstacle too, especially if the lead car yields.
  if(i===1&&gap>0&&gap<48&&M.phase!=='exit'){
   target=Math.min(target,lead.v+Math.max(0,gap-7)*.7);
   if(gap<8.5){target=Math.min(target,Math.max(0,lead.v-2));emergency=true}
  }
  if(M.phase==='exit'){
   const aheadPark=neoDiff177(M.parkS[i],c.s,T.len),at=neoDiff177(c.s,M.a,T.len);
   c.branch=at>=0&&at<M.b-M.a;
   if(c.branch){lane=M.side*Math.min(M.hw+9,Math.max(1.7,M.width(c.s)-2.5));target=clamp(aheadPark*.48,0,10);}
   else{target=clamp(Math.min(target,16),8,17);lane=M.side*1.35}
   if(c.branch&&Math.abs(aheadPark)<1.9&&Math.abs(c.lat-M.parkLat)<1.5&&c.v<2.6){c.parked=true;c.v=0;c.latV=0;c.steer=0;neoPose177(T,c,dt);continue}
  }
  // Response to actual collision impulses, not an abrupt snap back to the spline.
  if(c.jx||c.jz){c.v=clamp(c.v+(c.jx*road.tx+c.jz*road.tz)/c.mass,0,NEO_TOP180);c.latV=clamp(c.latV+(c.jx*road.lx+c.jz*road.lz)/c.mass,-4.5,4.5);c.jx=c.jz=c.jw44=0}
  const targetA=clamp((target-c.v)*(emergency?3.5:1.55),emergency?-13:-8.5,crewAccel185(c.ps,c.mass,c.v,5.2,.72));c.accel=lerp(c.accel,targetA,1-Math.exp(-dt*(emergency?13:5.0)));c.v=clamp(c.v+c.accel*dt,0,NEO_TOP180);
  const laneA=clamp((lane-c.lat)*3.1-c.latV*2.9,-4.2,4.2);c.latV=clamp(c.latV+laneA*dt,-3.6,3.6);c.v=Math.min(c.v,Math.sqrt(Math.max(0,NEO_TOP180*NEO_TOP180-c.latV*c.latV)));c.lat+=c.latV*dt;
  const bound=c.branch?M.width(c.s)-1.5:T.halfW-1.42;
  c.lat=clamp(c.lat,-bound,bound);c.s=neoWrap177(c.s+c.v*dt/Math.max(.78,1-road.k*c.lat),T.len);
  c.brake=sstep(0,-5,c.accel);c.impact44=Math.max(0,c.impact44-dt);neoPose177(T,c,dt)
 }
 if(M.phase==='approach'&&pair.every(c=>c.passed)&&near<65){M.phase='follow';M.age=0;M.anchorS=p.s;M.lastS=p.s;return 'follow'}
 if(M.phase==='approach'&&M.age>75){neoResetCore177(M);return 'retry'}
 if(M.phase==='follow'){
  const ds=M.lastS==null?0:neoDiff177(p.s,M.lastS,T.len);M.lastS=p.s;
  const close=near<67&&p.onRoad&&p.along>1;
  if(ds<-.02)M.progress=Math.max(0,M.progress+ds);if(close){M.loss=Math.max(0,M.loss-dt*1.5);M.near+=dt;const good=clamp(ds,0,Math.max(2,p.speed*dt*2));M.progress+=good;
   if(p.speed>7&&p.beta>=10&&p.beta<65&&p.along>3)M.drift+=good
  }else M.loss+=dt;
  if(M.loss>11){M.progress=0;M.drift=0;M.loss=0;M.anchorS=p.s;return 'lost'}
  // A full loop of legitimate forward travel plus an actual drift-distance quota. No stationary spinning or lap teleport.
  if(M.progress>=T.len&&M.drift>=T.len*.16){M.phase='qualified';M.age=0;return 'qualified'}
  if(M.progress>=T.len&&M.drift<T.len*.16){M.progress=T.len;return null}
 }
 if(M.phase==='qualified'){
  if(near>90){M.loss+=dt;if(M.loss>20){M.phase='follow';M.progress=T.len*.9;M.loss=0;return 'lost'}}else M.loss=0;
  const d=neoDiff177(M.a,lead.s,T.len);if(d>=-3&&d<45){M.phase='exit';M.age=0;M.open=true;return 'exit'}
 }
 if(M.phase==='exit'&&pair.every(c=>c.parked)){
  const inPark=p.s>=M.a+35&&p.s<=M.b-10&&p.lat*M.side>M.hw+5&&p.lat*M.side<M.width(p.s)-1.4;
  if(inPark&&p.speed<2.3){M.done=true;M.phase='done';return 'unlock'}
 }
 return null
}
