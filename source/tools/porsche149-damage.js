// Split by original source triangles only: no remesh, smoothing, added surfaces
// or changed rest coordinates. The welded rear quarter and cowl stay structural.
function splitPorscheFender149(c,m,left,right,paint=false){
 const T=THREE,g=m.geometry,idx=g.index?.array;if(!idx)return [];
 const a=g.attributes.position,parts=[[],[],[]],group=[null,left,right];
 for(let i=0;i<idx.length;i+=3){
  const ia=idx[i],ib=idx[i+1],ic=idx[i+2];
  const x=(a.getX(ia)+a.getX(ib)+a.getX(ic))/3,y=(a.getY(ia)+a.getY(ib)+a.getY(ic))/3,z=(a.getZ(ia)+a.getZ(ib)+a.getZ(ic))/3;
  // Front edge of the door runs to z=.837; bonnet is separately sourced and
  // extends x=.572. Preserve the cowl, sill and front central lock carrier.
  const gate=paint?z>.855&&Math.abs(x)>.46&&y<.91:z>1.78&&Math.abs(x)>.475&&y>.46;
  const n=gate?(x<0?1:2):0;parts[n].push(ia,ib,ic)
 }
 if(!parts[1].length||!parts[2].length||!parts[0].length)return [];
 const whole=g.index.clone();const made=[];
 for(let n=1;n<3;n++){
  const map=new Map(),orig=[],inds=[];for(const old of parts[n]){if(!map.has(old)){map.set(old,orig.length);orig.push(old)}inds.push(map.get(old))}
  const dg=new T.BufferGeometry();
  for(const [key,v] of Object.entries(g.attributes)){const size=v.itemSize,buf=new v.array.constructor(orig.length*size);for(let i=0;i<orig.length;i++)for(let j=0;j<size;j++)buf[i*size+j]=v.array[orig[i]*size+j];dg.setAttribute(key,new T.BufferAttribute(buf,size,v.normalized))}
  dg.setIndex(inds);dg.computeBoundingSphere();
  const o=new T.Mesh(dg,m.material);o.name=(paint?'930 detachable front fender ':m.name+' fender optics ')+(n===1?'L':'R');o.castShadow=m.castShadow;o.receiveShadow=m.receiveShadow;o.renderOrder=m.renderOrder;o.position.copy(m.position);o.quaternion.copy(m.quaternion);o.scale.copy(m.scale);
  if(paint){
   const meta=g.userData.meta;if(meta){dg.userData.meta=new Float32Array(orig.length*2);for(let i=0;i<orig.length;i++){dg.userData.meta[i*2]=meta[orig[i]*2];dg.userData.meta[i*2+1]=meta[orig[i]*2+1]}}
   o.userData={...m.userData,orig:dg.attributes.position.array.slice(),origNor:dg.attributes.normal.array.slice(),dmg:new Float32Array(orig.length),gone:false,normalParent149:m,normalMap149:orig};c.deform.push(o)
  }
  group[n].add(o);made.push(o)
 }
 g.setIndex(parts[0]);
 // For intact and loosely dented metal both pieces use the exact same
 // full-shell normal field, eliminating shading seams along original edges.
 if(paint)m.userData.fullNormalIndex149=whole;
 return made;
}
// Porsche 930: body coordinate deformation and actual detachable sheet assemblies.
// All rest coordinates are immutable. Structural fenders, roof, pillar and sill
// panels deform together; removable lids, doors and bumpers retain their seams.
function initPorscheDamage149(c){
 if(c.porscheDamage149)return c.porscheDamage149;
 const T=THREE,bg=c.bodyG,parts={},records=[],pivot=(x,y,z)=>new T.Vector3(x,y,z);
 const nodes={front:c.bumperF,rear:c.bumperR,bonnet:c.porscheBonnet146,deck:c.porscheDeck146,wing:c.porscheWing146};
 const wrap=(name,parent=bg)=>{let g=new T.Group();g.name='930 '+name+' damage hinge';parent.add(g);return g};
 const attach=(n,g)=>{if(n&&n.parent!==g){n.updateMatrixWorld(true);g.attach(n)}};
 const bonnet=wrap('front luggage lid'),deck=wrap('rear engine lid'),doorL=wrap('left door'),doorR=wrap('right door'),fenderL=wrap('left front bolt-on fender'),fenderR=wrap('right front bolt-on fender');
 attach(nodes.bonnet,bonnet);attach(nodes.deck,deck);attach(nodes.wing,deck);
 const def=(key,node,h,axis,limits)=>{if(node)parts[key]={key,node,parent:node.parent,home:node.position.clone(),q:node.quaternion.clone(),scale:node.scale.clone(),pivot:h,axis,limits,stage:0,load:0,angle:0,side:1,wind:0,rate:0}};
 def('front',nodes.front,pivot(0,.35,1.96),'z',[10,25,48]);def('rear',nodes.rear,pivot(0,.35,-1.80),'z',[10,25,48]);
 def('bonnet',bonnet,pivot(0,.76,.82),'x',[11,29,79]);def('deck',deck,pivot(0,.862,-1.297),'x',[12,29,79]);def('wing',nodes.wing,pivot(0,.82,-1.60),'z',[10,25,58]);
 def('doorL',doorL,pivot(-.75,.65,.56),'y',[10,29,75]);def('doorR',doorR,pivot(.75,.65,.56),'y',[10,29,75]);
 def('fenderL',fenderL,pivot(-.65,.73,.92),'y',[12,31,66]);def('fenderR',fenderR,pivot(.65,.73,.92),'y',[12,31,66]);
 const exteriorOptics=[];for(const n of bg.children)if(n.isMesh&&/^frontLamp__|^frontTrim__/.test(n.name))exteriorOptics.push(n);
 splitPorscheFender149(c,c.body,fenderL,fenderR,true);for(const n of exteriorOptics)splitPorscheFender149(c,n,fenderL,fenderR,false);
 const exclude=new Set([c.porscheEngine146,c.porscheUnder146,c.porscheCabin146,c.inter,c.porscheMech149?.front,c.porscheMech149?.powertrain].filter(Boolean));
 const exterior=[];function collect(n){if(exclude.has(n))return;if(n.isMesh&&n.geometry?.attributes.position)exterior.push(n);for(const ch of n.children)collect(ch)}collect(bg);
 for(const m of exterior){
  const n=m.name||'',g=m.geometry,a=g.attributes.position;const box=g.boundingBox||(g.computeBoundingBox(),g.boundingBox),sx=box.min.x+box.max.x;
  if(n==='930 left headlamp rim')attach(m,fenderL);if(n==='930 right headlamp rim')attach(m,fenderR);
  if(m.userData.archLiner152&&m.userData.wheelhouseFront151)attach(m,m.userData.wheelhouseSide151<0?fenderL:fenderR);
  if(n==='930 door left'||n==='930 left painted mirror'||n.startsWith('mirrorGlassL')||n==='930 main side glass'&&sx<0)attach(m,doorL);
  if(n==='930 door right'||n==='930 right painted mirror'||n.startsWith('mirrorGlassR')||n==='930 main side glass'&&sx>0)attach(m,doorR);
 }
 for(const side of [-1,1]){const n=c.porscheMirrorGlass149?.[side]?.surface;if(n)attach(n,side<0?doorL:doorR);const marker=c.porscheMirrorGlass149?.[side]?.marker;if(marker)attach(marker,side<0?doorL:doorR)}
 // Cockpit hook exports complete card groups; otherwise use no generic guesses.
 if(c.porscheDoorCards149){for(const side of [-1,1]){const n=c.porscheDoorCards149[side];if(n){attach(n,side<0?doorL:doorR);n.traverse(m=>{if(m.isMesh&&m.geometry?.attributes.position)exterior.push(m)})}}}
 bg.updateWorldMatrix(true,true);const invBody=bg.matrixWorld.clone().invert();
 for(const m of exterior){
  const a=m.geometry.attributes,base=a.position.array.slice(),normal=a.normal?.array.slice(),mat=invBody.clone().multiply(m.matrixWorld),inv=mat.clone().invert(),xyz=new Float32Array(base.length),v=new T.Vector3();
  for(let i=0;i<base.length;i+=3){v.fromArray(base,i).applyMatrix4(mat);v.toArray(xyz,i)}
  let part=null;for(let p=m;p&&p!==bg;p=p.parent){const hit=Object.values(parts).find(q=>q.node===p);if(hit){part=hit;break}}
  records.push({m,base,normal,xyz,inv,part,visible:m.visible});
 }
 const q={parts,records,inspect:false};c.porscheDamage149=q;
 c.porscheEngineView146=on=>{q.inspect=!!on;posePorsche149(c)};
 return q;
}
function posePorsche149(c){
 const q=c.porscheDamage149;if(!q)return;const T=THREE;
 for(const p of Object.values(q.parts)){
  if(p.stage===3)continue;
  const n=p.node,inspect=p.key==='deck'&&q.inspect;
  let a=inspect?Math.max(.94,p.angle):p.angle;const s=p.key==='bonnet'?-1:p.key==='doorR'||p.key==='fenderR'?-1:p.key==='doorL'||p.key==='fenderL'?1:p.key==='deck'?1:p.side;
  const axis=new T.Vector3(p.axis==='x'?1:0,p.axis==='y'?1:0,p.axis==='z'?1:0);
  n.quaternion.copy(p.q).premultiply(new T.Quaternion().setFromAxisAngle(axis,a*s));
  n.position.copy(p.home).sub(p.pivot.clone().applyAxisAngle(axis,a*s)).add(p.pivot);
  n.scale.copy(p.scale);
 }
 if(c.porscheMech149)c.porscheMech149.opened=q.inspect;if(c.porscheEngine146)c.porscheEngine146.visible=q.inspect||q.parts.deck?.stage>=2||q.parts.rear?.stage===3;
}
function dropPorsche149(c,p,dir,energy){
 if(p.stage===3&&p.gone)return;
 p.stage=3;p.gone=true;p.node.userData.gone=true;
 p.node.traverse(m=>{if(m.isMesh)m.userData.gone=true});
 if(c.replaying37||state!=='race'){p.node.visible=false;p.node.traverse(m=>{m.visible=false});return}
 c.root.updateMatrixWorld(true);scene.attach(p.node);
 const vx=typeof veh!=='undefined'?(veh?.vx||0):0,vz=typeof veh!=='undefined'?(veh?.vz||0):0;
 c.debris.push({mesh:p.node,v:new THREE.Vector3(vx-dir.x*1.1,2.4+energy*.035,vz-dir.z*1.1),w:new THREE.Vector3(2.4*p.side,1.7,-2.8*p.side),life:14});
}
function porscheLoad149(c,p,energy,point,normal){
 if(!p||p.stage===3||energy<=.05)return;
 p.load+=energy;p.side=point.x<0?-1:1;
 const stage=p.load>=p.limits[2]?3:p.load>=p.limits[1]?2:p.load>=p.limits[0]?1:0;
 if(stage>=2&&p.stage<2){p.angle=p.key==='bonnet'?.34:p.key==='deck'?.25:p.key.startsWith('door')?.19:p.key==='wing'?.20:.09;p.rate=0}
 p.stage=Math.max(p.stage,Math.min(2,stage));if(stage===3)dropPorsche149(c,p,normal,energy);
}
function deformPorsche149(c,point,dir,energy,slide=0,rub=false){
 const q=initPorscheDamage149(c),T=THREE,amp=clamp((energy-1.6)*.0123,0,.395);
 if(!amp)return;
 const nx=dir.x,nz=dir.z,tx=nz,tz=-nx,wide=clamp(point.half95??.29,.19,.53),severe=sstep(19,35,energy),v=new T.Vector3();
 for(const r of q.records){
  const m=r.m;if(m.userData.gone||r.part?.gone||!r.visible)continue;
  const g=m.geometry,a=g.attributes.position,p=a.array,o=r.base,b=r.xyz,damage=m.userData.dmg,structural151=m.userData.wheelhouse151?.58:1;let altered=false;
  for(let i=0;i<p.length;i+=3){
   const x=b[i],y=b[i+1],z=b[i+2],dx=x-point.x,dy=y-point.y,dz=z-point.z;
   const near=dx*nx+dz*nz,t=dx*tx+dz*tz,spread=.32+wide+energy*.011;
   const rf=(t/spread)**2+(dy/(.24+energy*.011))**2+(near/(.43+energy*.027))**2;
   const core=Math.exp(-rf*1.8),lip=Math.exp(-((rf-1.40)**2)/.48)*.24;
   const fold=Math.sin(t*10+dy*14+near*4)*Math.exp(-rf*.92),long=(.05*severe*Math.exp(-((z-point.z)**2)/6.7));
   const crush=amp*(core-lip+long),cross=amp*(fold*.16+core*.13*Math.tanh(t*4)),up=amp*(fold*.22+core*.31*Math.tanh(dy*6)+severe*.06*Math.tanh(dz*3));
   if(Math.abs(crush)+Math.abs(cross)+Math.abs(up)<.00014)continue;
   v.set(nx*crush+tx*cross,up,nz*crush+tz*cross).multiplyScalar(structural151);
   // Apply inverse linear transform without translation (old position stays in source space).
   const e=r.inv.elements,ax=e[0]*v.x+e[4]*v.y+e[8]*v.z,ay=e[1]*v.x+e[5]*v.y+e[9]*v.z,az=e[2]*v.x+e[6]*v.y+e[10]*v.z;
   p[i]=o[i]+clamp(p[i]-o[i]+ax,-.51,.51);p[i+1]=o[i+1]+clamp(p[i+1]-o[i+1]+ay,-.34,.34);p[i+2]=o[i+2]+clamp(p[i+2]-o[i+2]+az,-.58,.58);
   if(damage)damage[i/3]=clamp(damage[i/3]+amp*(rub?.9:.35)*core,0,.67);altered=true;
  }
  if(altered){a.needsUpdate=true;const full=m.userData.fullNormalIndex149,sub=g.index,parent=m.userData.normalParent149;if(full){g.setIndex(full);g.computeVertexNormals();g.setIndex(sub)}else if(parent){const src=parent.geometry.attributes.normal,dst=g.attributes.normal,map=m.userData.normalMap149;for(let i=0;i<map.length;i++)dst.setXYZ(i,src.getX(map[i]),src.getY(map[i]),src.getZ(map[i]));dst.needsUpdate=true}else g.computeVertexNormals();g.computeBoundingSphere();if(damage)paintMesh(m,C(cust.body),cust)}
 }
}
function impactPorsche149(c,point,dir,imp,slide=0,rub=false){
 const h=damageState36(c),d=c.def,q=initPorscheDamage149(c),p=q.parts,energy=clamp(imp*(1+.10*sstep(5,26,slide)),0,36);
 if(energy<=1.6)return;
 const normal=new THREE.Vector3(dir.x,0,dir.z).normalize();if(normal.lengthSq()<.5)return;
 deformPorsche149(c,point,normal,energy,slide,rub);if(rub)return;
 porscheCrack146(c,point,normal,energy);
 const x=Math.abs(point.x),z=point.z,end=sstep(1.25,1.79,Math.abs(z)),side=point.x<0?'L':'R',lat=Math.abs(normal.x),low=1-sstep(.66,1.09,point.y),flank=sstep(.3,.72,x),high=sstep(.53,.91,point.y);
 const load=(key,e)=>porscheLoad149(c,p[key],e,point,normal);
 if(end>0){
  const id=z>0?0:1,key=z>0?'front':'rear';
  load(key,energy*end*(.72+.28*low)*(1-.16*lat));h.parts[id].stage=p[key].stage;h.parts[id].load=p[key].load;
  const lid=z>0?'bonnet':'deck';load(lid,energy*end*(.43+.58*high)*(1-.45*lat));
  if(z>0){h.parts[6].stage=p.bonnet.stage;h.parts[6].load=p.bonnet.load}
  else if(c.porsche146?.tail)load('wing',energy*end*(.18+.82*high));
 }
 if(flank>.1){
  const door=1-sstep(.46,1.13,Math.abs(z+.08)),rock=1-sstep(.37,.69,point.y);
  load('door'+side,energy*flank*door*(.55+.45*lat)*(1-.45*rock));
  const si=point.x<0?8:7,fi=(z>0?2:4)+(point.x<0?1:0);
  for(const [id,e] of [[si,energy*door*rock*flank],[fi,energy*flank*(1-.82*door)]]){let pp=h.parts[id];pp.load+=e;pp.stage=pp.load>28?2:pp.load>9?1:0}
  if(z>.84){const w=energy*flank*sstep(.65,1.10,z)*(.68+.32*lat);load('fender'+side,w);h.parts[fi].stage=p['fender'+side].stage;h.parts[fi].load=p['fender'+side].load;if(p['fender'+side].gone)c.spots[point.x>0?1:0].intensity=0}
 }
 if(energy>13&&z< -d.L*.28){
  if(typeof punctureOil149==='function')punctureOil149(c,point,energy);
  else{h.oil146??={loss:0,temp:91,wear:0,seized:false};h.oil146.loss=clamp(h.oil146.loss+(energy-13)*.009,0,1)}
 }
 if(typeof damagePorscheMechanical149==='function')damagePorscheMechanical149(c,point,normal,energy);
 if(energy>15&&point.z>1.47&&point.x>.31&&point.y<.81&&typeof punctureOil149==='function')punctureOil149(c,point,energy);
 if(end&&energy>13&&z>0){const j=point.x>0?1:0;c.spots[j].intensity=0;h.lamp37??=[0,0,0,0];h.lamp37[j]=Math.max(h.lamp37[j],energy)}
 posePorsche149(c);
}
function animatePorsche149(c,dt,speed=0){
 const q=c.porscheDamage149;if(!q)return;
 for(const p of Object.values(q.parts)){
  if(p.stage!==2)continue;
  const race=state==='race'&&!c.replaying37,base=p.key==='bonnet'?.34:p.key==='deck'?.25:p.key.startsWith('door')?.19:p.key==='wing'?.20:.09;
  const target=p.key==='bonnet'?base+(race?.84*sstep(3,19,speed):0):base;
  if(!race){p.angle=base;p.rate=0;continue}
  const step=Math.min(.034,dt);p.rate+=(30*(target-p.angle)-9*p.rate)*step;p.angle=clamp(p.angle+p.rate*step,0,1.36);
  // A loose front lid under sustained wind can fly away; the deck is rear hinged.
  if(p.key==='bonnet'){p.wind+=Math.max(0,speed-20)*step;if(p.wind>7.5){dropPorsche149(c,p,new THREE.Vector3(0,0,-1),25);c.hit36.parts[6].stage=3;savePorschePose149(c)}}
 }
 posePorsche149(c);
}
function savePorschePose149(c){
 if(!c.porscheDamage149||typeof save==='undefined')return;const log=save.damage37?.[c.def.id];if(!log)return;
 log.pose149=Object.fromEntries(Object.entries(c.porscheDamage149.parts).filter(([k,p])=>p.stage).map(([k,p])=>[k,{stage:p.stage,load:p.load,side:p.side,wind:p.wind}]));
}
function restorePorschePose149(c,log){
 if(!log.pose149)return;const q=initPorscheDamage149(c);
 for(const [k,v] of Object.entries(log.pose149)){const p=q.parts[k];if(!p)continue;p.load=Math.max(p.load,Number(v.load)||0);p.side=v.side<0?-1:1;p.wind=Math.max(0,Number(v.wind)||0);if(v.stage===3&&!p.gone)dropPorsche149(c,p,new THREE.Vector3(),0)}
 if(q.parts.bonnet?.gone)damageState36(c).parts[6].stage=3;for(const [k,id] of [['fenderR',2],['fenderL',3]])if(q.parts[k]?.gone)damageState36(c).parts[id].stage=3;posePorsche149(c);
}
function restorePorscheDamage149(c){
 const q=c.porscheDamage149;if(!q)return;
 for(const p of Object.values(q.parts)){p.parent.add(p.node);p.node.position.copy(p.home);p.node.quaternion.copy(p.q);p.node.scale.copy(p.scale);p.node.visible=true;p.node.userData.gone=false;p.stage=0;p.load=0;p.angle=0;p.rate=0;p.wind=0;p.gone=false;for(let i=c.debris.length-1;i>=0;i--)if(c.debris[i].mesh===p.node)c.debris.splice(i,1)}
 for(const r of q.records){const {m,base,normal,visible}=r,a=m.geometry.attributes;a.position.array.set(base);a.position.needsUpdate=true;if(normal){a.normal.array.set(normal);a.normal.needsUpdate=true}m.geometry.computeBoundingSphere();m.visible=visible;m.userData.gone=false}
 q.inspect=false;posePorsche149(c);if(typeof resetPorscheMechanical149==='function')resetPorscheMechanical149(c);
}
