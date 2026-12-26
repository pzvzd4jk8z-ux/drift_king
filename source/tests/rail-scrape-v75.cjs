const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const s=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
const read=text=>vm.runInNewContext(text.slice(text.indexOf('/*PURE-START*/'),text.indexOf('/*PURE-END*/'))+'\n({Vehicle,CARS,Track,TRACKS})',{console});
const A=read(s), old=process.env.BASELINE?read(fs.readFileSync(process.env.BASELINE,'utf8')):null;
const dt=1/240;
const simple={N:1,query(x,z,i,q){return Object.assign(q,{idx:0,hw:6,lat:x,lx:1,lz:0,tx:0,tz:1,y:0,cx:0,cz:z})}};
function energy(v){return (v.vx*v.vx+v.vz*v.vz)*v.d.mass/2+v.w*v.w*v.I/2}
function rear(A,id,speed,side,angle,inward,yaw,T=simple,i=0,reverse=1){
 const v=new A.Vehicle(A.CARS[id]),lx=T.LX?.[i]??1,lz=T.LZ?.[i]??0,tx=T.TX?.[i]??0,tz=T.TZ?.[i]??1;
 const signedSide=side*reverse,h=Math.atan2(tx*reverse,tz*reverse)-signedSide*angle,sh=Math.sin(h),ch=Math.cos(h);
 const rearX=-v.d.L*.5*sh+signedSide*v.d.W*.5*ch,rearZ=-v.d.L*.5*ch-signedSide*v.d.W*.5*sh;
 const cx=T.X?.[i]??0,cz=T.Z?.[i]??0;
 const hw=T.HW?.[i]??6,rx=-v.d.L*.5*sh+signedSide*v.d.W*.5*ch,rz=-v.d.L*.5*ch-signedSide*v.d.W*.5*sh;
 let lat=side*(hw+(T.rails42?.075:0)+.015)-(rearX*lx+rearZ*lz);
 v.reset(cx+lat*lx,cz+lat*lz,h);v.vx=tx*speed*reverse+side*lx*inward;v.vz=tz*speed*reverse+side*lz*inward;v.w=-signedSide*yaw;v.hint.fill(i);
 const initial=energy(v);v.collide(T,dt);
 const contact=(v.vx+v.w*rz)*(-side*lx)+(v.vz-v.w*rx)*(-side*lz);
 return {v,contact,out:-side*(v.vx*lx+v.vz*lz),tangent:reverse*(v.vx*tx+v.vz*tz),ratio:energy(v)/initial};
}
let n=0,worst=0,largestEnergy=0,originalBounce=0,updatedBounce=0;
const W=new A.Track(A.TRACKS.wangan),i=W.K.findIndex((k,i)=>i>50&&Math.abs(k)<.00001&&W.X[i]<200);
assert(i>0);
for(const id of Object.keys(A.CARS))for(const speed of [15,25,142/3.6])for(const side of [-1,1])for(const reverse of [-1,1])for(const angle of [.15,.3,.43]){
 for(const [approach,yaw] of [[0,.65],[.7,.35],[1.6,.0]]){
  const p=rear(A,id,speed,side,angle,approach,yaw,W,i,reverse);
  assert(p.v.events.some(e=>e.kind70==='rail'),[id,speed,side,reverse,angle,approach,yaw]);
  assert(p.v.sparkContact70&&p.v.rub39,'scratches and localized sparks preserved');
  assert(p.tangent>speed*.95,'keep forward momentum');
  assert(p.ratio<1.0001,'passive impact may not add energy');
  assert(p.out<.35,'glancing rear collision should not eject car');
  assert(p.contact>-.035,'contact may not drive into rail after resolving');
  largestEnergy=Math.max(largestEnergy,p.ratio);worst=Math.max(worst,p.out);n++;
  if(old){const q=rear(old,id,speed,side,angle,approach,yaw,W,i,reverse);originalBounce+=Math.max(0,q.contact);updatedBounce+=Math.max(0,p.contact)}
 }
}
// Continuous real collision integration against a straight rail, with a
// gentle outward normal load representing lateral tyre force, and tail yaw.
for(const side of [-1,1]){
 const v=rear(A,'rx7',142/3.6,side,.27,0,.7).v;
 let contact=0,maxGap=0,tip=0;
 for(let j=0;j<240;j++){
  const yawLoad=-side*.055;
  v.vx+=side*1.1*dt;v.w+=yawLoad*dt;
  v.x+=v.vx*dt;v.z+=v.vz*dt;v.h+=v.w*dt;v.collide(simple,dt);
  if(v.sparkContact70)contact++;
  const edge=Math.abs(v.x)+Math.abs(Math.sin(v.h))*v.d.L/2+Math.abs(Math.cos(v.h))*v.d.W/2;
  maxGap=Math.max(maxGap,6-edge);tip=Math.max(tip,edge-6);
 }
 assert(v.vz>36&&v.z>36&&contact>100&&maxGap<.15&&tip<.012,[side,contact,maxGap,tip]);
 console.log('sustained scrape:',side,'frames',contact,'max gap/penetration',maxGap.toFixed(3),tip.toFixed(3),'travel',v.z.toFixed(2));
}
// A true perpendicular collision retains a positive outward impulse;
// frontal head-on rail hit and normal object/traffic solver remain distinct.
for(const side of [-1,1]){
 const v=new A.Vehicle(A.CARS.chaser);v.reset(side*(6-v.d.L*.5+.02),0,side*Math.PI/2);v.vx=side*20;v.vz=0;
 v.collide(simple,dt);assert(v.events.some(e=>e.kind70==='rail'&&e.slide75===0&&e.vn<-10));assert(v.vx*side<-1);
}
// Verify a deliberate departure is never pulled back onto the rail.
const away=rear(A,'rx7',20,1,.25,-2,0).v;assert(away.events.length===0&&away.vx===-2);
console.log(n,'real Wangan rear corner cases; max outward centre speed',worst.toFixed(3),'m/s; peak energy ratio',largestEnergy.toFixed(5));
if(old)console.log('total separating contact velocity V74 -> V75:',originalBounce.toFixed(2),'->',updatedBounce.toFixed(2));
