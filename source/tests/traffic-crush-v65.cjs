const fs=require('fs'),path=require('path'),assert=require('assert'),vm=require('vm'),root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js'),s=fs.readFileSync(root+'/index.html','utf8');
const pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/')),tr=s.slice(s.indexOf('function trafficTypes43()'),s.indexOf('function urbanFacade43('));
const c={THREE,console,performance,MOB:true,C:x=>new THREE.Color(x),glowTex:()=>new THREE.Texture(),fetch:async(url)=>({ok:true,arrayBuffer:async()=>{const b=fs.readFileSync(root+'/'+url);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}})};vm.createContext(c);
const a=vm.runInContext(pure+'\n'+tr+'\n({Vehicle,CARS,trafficTypes43,resetTrafficDamage44,trafficDent65,trafficGeometry44,trafficMaterial44,trafficImpact44})',c);
(async()=>{
 const types=a.trafficTypes43(),samples=[];
 const out=process.env.OUT,batches=[],cams=[];if(out)fs.mkdirSync(out,{recursive:true});
 for(const ty of types.filter(t=>t.kind!=='bike')){
  const pl=new a.Vehicle(a.CARS.s15);pl.reset(0,0,0);pl.vz=30;
  const npc={...ty,x:0,z:pl.d.L/2+ty.L/2-.17,h:0,vx:0,vz:3,cool:0,y:0};
  a.resetTrafficDamage44(npc);assert(pl.bump(npc),ty.asset+' actual OBB collision');assert(pl.events.length===1&&npc.jz>0&&npc.crush65[1]>.08,ty.asset+' reciprocal rear crush');assert(npc.crush65[0]===0);
  const crush=npc.crush65[1],dis=[];
  for(const lod of ['near','far']){
   const g=await a.trafficGeometry44(ty.asset,lod),p=g.attributes.position;let max=0,affected=0,opposite=0;
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),[u,v,w]=a.trafficDent65(ty,x,y,z,npc.crush65,npc.contact46);
    const d=Math.hypot(u-x,v-y,w-z);max=Math.max(max,d);if(d>.035)affected++;if(z>ty.L*.2)opposite=Math.max(opposite,d);
   }
   assert(max>.055&&affected>=3&&opposite<.001,ty.asset+' '+lod+' mesh must visibly deform only impacted end '+JSON.stringify({max,affected,opposite}));dis.push(max)
  }
  samples.push({asset:ty.asset,kind:ty.kind,crush:+crush.toFixed(3),near:+dis[0].toFixed(3),far:+dis[1].toFixed(3)});
  if(out&&['prius','isuzu','scania-semi'].includes(ty.asset)){
   for(const hit of [false,true]){
    const g=await a.trafficGeometry44(ty.asset,'near'),p=g.attributes.position;
    if(hit){for(let i=0;i<p.count;i++)p.setXYZ(i,...a.trafficDent65(ty,p.getX(i),p.getY(i),p.getZ(i),npc.crush65,npc.contact46));g.computeVertexNormals()}
    const arr=[],normal=g.attributes.normal,uv=g.attributes.uv;
    for(const i of g.index.array)arr.push(p.getX(i),p.getY(i),p.getZ(i),normal.getX(i),normal.getY(i),normal.getZ(i),uv.getX(i),uv.getY(i),1,1,1,0,0,0,0);
    const file=out+'/m'+batches.length+'.bin',specimen=ty.asset+(hit?' damaged':' intact');fs.writeFileSync(file,Buffer.from(new Float32Array(arr).buffer));
    batches.push({file,count:arr.length/15,name:specimen,basic:false,alpha:0,map:{file:root+'/traffic45/'+ty.asset+'.jpg',flip:true,clampS:true},normal:null,color:[1,1,1],specimen,woodOnly:false,emit:null,front:false});
    cams.push({specimen,from:[ty.W*1.65,ty.H*1.1,-ty.L*.5-ty.W*2.7],target:[0,ty.H*.45,-ty.L*.5+.7],phase:[0,0,0,0]});
   }
  }
  const side={...ty,x:0,z:0,h:0,vx:0,vz:0,cool:0,y:0};a.resetTrafficDamage44(side);a.trafficImpact44(side,ty.W*.5,0,16000,-20,9,1,0);assert(side.crush65[2]>.06&&side.crush65[3]===0&&side.crush65[0]===0);
  const [u,v,w]=a.trafficDent65(ty,ty.W*.5,.57,0,side.crush65,side.contact46);assert(u<ty.W*.5-.035&&Math.abs(w)<.001);
  a.resetTrafficDamage44(side);assert(side.crush65.every(v=>!v));
 }
 if(out)fs.writeFileSync(out+'/scene.json',JSON.stringify({batches,cams}));
 console.table(samples);
 const cars=samples.filter(t=>!['truck','bus'].includes(t.kind)),heavies=samples.filter(t=>['truck','bus'].includes(t.kind));assert(Math.max(...heavies.map(x=>x.crush))<Math.min(...cars.map(x=>x.crush)));
 console.log('All 12 4+ wheel real traffic models deform at rear in both LODs; side localized; heavy less; player collision events and NPC impulse verified.');
})().catch(e=>{console.error(e);process.exit(1)});
