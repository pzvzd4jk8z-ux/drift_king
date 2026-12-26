const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),THREE=require('../dist/vendor/three.min.js');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const chunk=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const ctx={console,THREE,state:'race',selTrack:'arena',camMode:0,front37:false,fly:{on:false,after:0},camY:null,cq2:{},cHint:0,car:{root:new THREE.Object3D()},veh:{speed:19,vx:0,vz:0,h:0},camera:new THREE.PerspectiveCamera(),finalPass:{uniforms:{blur:{},streak:{},center:{value:new THREE.Vector2()}}},rnd:()=>0};
const code=pure+chunk('function roadAhead(idx,h,dist){','// ---------- игровой цикл ----------')+'\n({Track,TRACKS,noroPrepare88,noroDriveQuery88,noroPlane88,noroSurface88,noroLapTick88,noroResetLap88,noroWorld90,NORO_SCALE90,updateCamera,roadAhead,resetCam:()=>{camInit=false;camY=null}})';
const a=vm.runInNewContext(code,ctx),T=new a.Track(a.TRACKS.arena),rr=a.noroPrepare88(T);
ctx.track=T;ctx.gHeight=(x,z)=>{const q=a.noroDriveQuery88(T,x,z,-1,{});return a.noroPlane88(T,x,z)-(Math.abs(q.lat)>q.hw?.6:0)};
let max=0,old=0,cases=0,wrong=0;
for(const R of rr)for(const dir of [-1,1])for(const front of [false,true]){
 a.resetCam();ctx.front37=front;
 for(let k=0;k<R.N;k++){const i=dir===1?k:R.N-1-k,x=R.X[i],z=R.Z[i],h=Math.atan2(R.TX[i]*dir,R.TZ[i]*dir),y=a.noroSurface88(T,x,z);ctx.cHint=i;Object.assign(ctx.veh,{x,z,h,vx:Math.sin(h)*19,vz:Math.cos(h)*19});ctx.car.root.position.set(x,y+.02,z);a.updateCamera(1/60);
  const c=ctx.camera.position,lift=c.y-y;max=Math.max(max,lift);assert(lift<2.30&&lift>1.55,'chase camera rose high: '+lift);
  const q=T.query(c.x,c.z,i,{}),prev=q.y+.8-y;old=Math.max(old,prev);if(prev>2.3)wrong++;
  const ahead=a.roadAhead(i,h,26);assert(Number.isFinite(ahead));cases++;
 }
}
assert(wrong>0&&old>3.0);
a.noroResetLap88(T);let R=rr[2],result=[];
for(let i=3;i<R.N+15;i++){const k=(R.N-i%R.N)%R.N,hit=a.noroLapTick88(T,R.X[k],R.Z[k],-R.TX[k]*20,-R.TZ[k]*20);if(hit>=0)result.push(hit)}
assert.deepEqual(result,[2],'historical counterclockwise short route must count');
assert(rr[1].len>rr[0].len+125&&rr[2].len<rr[0].len-350);
for(const [px,pz,w,l,rot] of [[566,608,8,11,0],[468,508,6.6,4,Math.PI/2],[475,546,4.5,5,0],[355,719,4,1,0],[609,689,2,2,0]]){
 const [x,z]=a.noroWorld90(px,pz),ang=Math.atan2(T.TX[0],T.TZ[0])+rot;
 for(let i=-1;i<=1;i+=.25)for(let j=-1;j<=1;j+=.25){const X=x+Math.cos(ang)*w*i+Math.sin(ang)*l*j,Z=z-Math.sin(ang)*w*i+Math.cos(ang)*l*j,q=a.noroDriveQuery88(T,X,Z,-1,{});assert(Math.abs(q.lat)>q.hw+2,'historic structure intruded onto race route')}
}
console.log({chaseCameraSamples:cases,maxChaseLift:max,oldPrimaryRouteLift:old,oldHighCameraCases:wrong,historicalReverseShort:result,routeLengths:rr.map(r=>r.len),historicalBuildingFootprintSamples:405});
