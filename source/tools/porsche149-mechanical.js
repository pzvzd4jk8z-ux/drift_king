// V149 — bespoke Porsche 930 mechanical cutaway. All points measured in the
// fitted V148 shell's body frame (+Z nose, -Z rear). No fake front motor, no
// modern coil springs. 1979 3.3 Turbo: torsion-bar MacPherson front, aluminium
// semi-trailing rear, transverse torsion tube/spring plates, rear transaxle & CVs.
// Porsche Classic Originale 01 (wishbone/strut drawings), Porsche Newsroom
// 911 Turbo generations (3.3 air-cooled / charge-air cooler); Speedhunters
// Yoshida 930 2015 photo report documents large rear intercooler and ducting.
function porscheMechanical149(car,d,cust){
 const T=THREE,pi=Math.PI,bg=car.bodyG,frontZ=d.a,rearZ=d.a-d.wb,hw=d.tw/2,R=d.R;
 const under=car.porscheUnder146,engine=car.porscheEngine146;if(!under||!engine||car.def.id!=='p930')return;
 for(const o of [under,engine]){o.traverse(m=>m.geometry?.dispose());o.clear();o.position.set(0,0,0);o.quaternion.identity();o.scale.set(1,1,1)}
 const group=(p,n)=>{const g=new T.Group();g.name='930 '+n;p.add(g);return g};
 const env=dynEnvRT.texture,mats={};
 const mat=(name,color,rough=.58,metal=.38)=>mats[name]||(mats[name]=new T.MeshStandardMaterial({name:'930 '+name,color:C(color),roughness:rough,metalness:metal,envMap:env,envMapIntensity:.85,side:T.DoubleSide}));
 // V175 period-style motorsport hardware: forged arms, green dampers, gold zinc adjustable spring plates.
 const zPlate=mat('custom zinc adjustable spring plate','#a78b4b',.34,.82),anod=mat('custom dark blue anodised locknuts','#253b69',.31,.72),shock=mat('custom gas damper green','#326c4b',.37,.45),racing=mat('custom black chromoly fabricated arms','#242831',.36,.71),lock=mat('custom electroless nickel adjuster','#b5b4aa',.33,.79),mix=mat('custom bronze monoball bearing','#9b7c42',.42,.78);
 const cast=mat('cast aluminium','#838a88',.55,.65),alloy=mat('machined aluminium','#a7aaa7',.36,.74),steel=mat('galvanised steel','#737c80',.46,.72),grey=mat('magnesium crankcase','#5d6260',.62,.55),black=mat('rubber - underseal','#17191b',.85,.04),dark=mat('powder-coated steel','#2b3032',.66,.35),shell=mat('inner body steel','#393b3d',.73,.30),heat=mat('weathered heat shield','#8e8172',.65,.58),copper=mat('hot turbine and exhaust','#6b5043',.66,.65),gold=mat('yellow zinc fasteners','#96845b',.42,.65),brass=mat('oil fittings','#b79655',.42,.68),red=mat('ignition boots','#913e32',.66,.08),fin=mat('dense aluminium cooling fins','#a8aba7',.56,.66),creme=mat('aged reservoir plastic','#cfc6a2',.76,.04);
 for(const o of [...bg.children])if(o.name==='930 tailpipe'||o.name==='930 tailpipe wall'||o.name==='930 exhaust interior'){bg.remove(o);o.geometry?.dispose()}
 const V=(x,y,z)=>new T.Vector3(x,y,z),Y=V(0,1,0);
 const mesh=(p,n,g,m)=>{const o=new T.Mesh(g,m);o.name='930 '+n;o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
 const box=(p,n,x,y,z,w,h,l,m,rx=0,ry=0,rz=0)=>{const o=mesh(p,n,new T.BoxGeometry(w,h,l),m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return o};
 const cyl=(p,n,a,b,r,m,segments=12,r2=r)=>{a=Array.isArray(a)?V(...a):a;b=Array.isArray(b)?V(...b):b;const v=b.clone().sub(a);const o=mesh(p,n,new T.CylinderGeometry(r2,r,v.length(),segments,1),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(Y,v.normalize());return o};
 const ball=(p,n,x,y,z,rx,ry,rz,m)=>{const o=mesh(p,n,new T.SphereGeometry(1,14,9),m);o.position.set(x,y,z);o.scale.set(rx,ry,rz);return o};
 const pipe=(p,n,points,r,m,segments=18,profile=8)=>mesh(p,n,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>V(...q))),segments,r,profile,false),m);
 const ring=(p,n,x,y,z,r,t,m,axis='z',seg=32)=>{let o=mesh(p,n,new T.TorusGeometry(r,t,8,seg),m);o.position.set(x,y,z);if(axis==='x')o.rotation.y=pi/2;if(axis==='y')o.rotation.x=pi/2;return o};
 const bolt=(p,x,y,z,r=.008,axis='y',m=gold)=>{const a=V(x,y,z),b=a.clone();b[axis]+=.009;return cyl(p,'hex fastener',a,b,r,m,6)};
 const plate=(p,n,points,width,m)=>{ // extruded contoured pressed/cast plate in the XZ plane
  const shape=new T.Shape();points.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();const g=new T.ExtrudeGeometry(shape,{depth:width,bevelEnabled:true,bevelSize:.006,bevelThickness:.004,bevelSegments:1,steps:1,curveSegments:2});g.rotateX(-pi/2);return mesh(p,n,g,m)
 };
 // A pressed floor pan, raised tunnel and stamped stiffening channels. The
 // engine is behind the rear axle, so the FRONT contains the flat fuel tank,
 // spare-wheel/luggage tub, steering rack, brake reservoir and oil cooler.
 const monocoque=group(under,'pressed floor & inner structure');
 const pan=plate(monocoque,'floor pan with tapered wheel wells',[[-.60,1.04],[.60,1.04],[.63,.65],[.63,-.50],[.46,-.72],[-.46,-.72],[-.63,-.50],[-.63,.65]],.035,shell);pan.position.y=.185;
 for(const s of [-1,1]){
  box(monocoque,'stamped sill box',s*.654,.247,.18,.108,.125,1.80,shell);
  for(let k=0;k<4;k++)box(monocoque,'pressed floor longitudinal rib',s*(.13+.115*k),.179,.18,.027,.018,1.62,dark);
  for(const z of [-.54,.87])box(monocoque,'front/rear bulkhead',s*.39,.265,z,.42,.16,.075,shell);
 }
 // V175 raised upper transaxle/bulkhead closure: seal cabin, leave lower drivetrain exposed.
 const rearBulk175=plate(monocoque,'raised stamped rear transaxle closure',[[-.46,-.71],[.46,-.71],[.463,-1.25],[.38,-1.34],[-.38,-1.34],[-.463,-1.25]],.018,shell);rearBulk175.position.y=.415;
 box(monocoque,'central shift / clutch tunnel',0,.247,.17,.23,.118,1.84,shell);box(monocoque,'tunnel access seam',0,.179,.17,.136,.013,1.70,dark);
 // V151: Full structural inner wheelhouses behind all four wheels.
 // Actual prepared GLB arch mouth measured about the running wheel centres.
 // For angle 0..180 deg (+Z first), measured radial edge positions in metres:
 // front: open at nose, .355,.350,.345,.335,.335,.335,.335,.340,.340,.345,.360
 // rear:  .385,.365,.355,.355,.345,.340,.340,.345,.360,.365,.375,.380,.390.
 // Those are the OUTER skin edges, not the available tyre sweep. A pressed
 // inboard bulkhead and rounded return make the deep inner arch, with local
 // relief for rack/CV travel; the return tapers inward at the crown rather
 // than forcing a ring into the tyre or poking through the painted fender.
 // Body-mounted (outside porscheUnder146), so structural shell damage is
 // recorded/repaired with the body even if the front fender has fallen off.
 // Remove ONLY the source scan's old opaque inner filler, which otherwise
 // sits ahead of our new wells (ray measured front x=.44, rear x=.55).
 // Subtract four confined wheelhouse boxes from trim__11 by exact triangle
 // clipping. Preserve all painted meshes, source outer fender lips (|x|>.71)
 // and the original source normals/UVs outside these internal cavities.
 for(const old of bg.children.filter(o=>o.isMesh&&o.name==='trim__11')){
  const g=old.geometry,a=g.attributes.position,n=g.attributes.normal,t=g.attributes.uv,idx=g.index;
  const volumes=[];for(const sx of [-1,1])for(const f of [true,false]){const z=f?frontZ:rearZ,x0=f?.36:.445,zz=.438;
   volumes.push([p=>sx*p[0]-x0,p=>.712-sx*p[0],p=>p[1]-.17,p=>(f?.755:.778)-p[1],p=>p[2]-z+zz,p=>z+zz-p[2]])
  }
  // V175: the imported scan also had an opaque, perfectly flat false chassis plate
  // under the entire car. Remove ONLY its low central region; preserve wheelhouse
  // backing, painted shell, sill lips, front/rear bumper seams and actual stamped floor.
  volumes.push([p=>p[0]+.605,p=>.605-p[0],p=>p[1]-.060,p=>.184-p[1],p=>p[2]+1.32,p=>1.70-p[2]]);
  const split=(poly,plane,keep)=>{let out=[];for(let i=0;i<poly.length;i++){let p=poly[i],q=poly[(i+1)%poly.length],a=plane(p),b=plane(q),inside=keep?a>=0:a<0,j=keep?b>=0:b<0;if(inside)out.push(p);if(inside!==j){let w=a/(a-b);out.push(p.map((v,k)=>v+(q[k]-v)*w))}}return out};
  const get=i=>[a.getX(i),a.getY(i),a.getZ(i),n.getX(i),n.getY(i),n.getZ(i),t.getX(i),t.getY(i)],P=[],N=[],UV=[];
  for(let i=0;i<(idx?.count||a.count);i+=3){
   let polys=[[0,1,2].map(j=>get(idx?idx.getX(i+j):i+j))];
   for(const planes of volumes){let keep=[];for(let poly of polys){if(planes.some(f=>poly.every(v=>f(v)<0))){keep.push(poly);continue}for(const f of planes){if(poly.length<3)break;const o=split(poly,f,false);if(o.length>=3)keep.push(o);poly=split(poly,f,true)}}polys=keep}
   for(const poly of polys)for(let k=1;k+1<poly.length;k++)for(const p of [poly[0],poly[k],poly[k+1]]){P.push(...p.slice(0,3));N.push(...p.slice(3,6));UV.push(...p.slice(6,8))}
  }
  const ng=new T.BufferGeometry();ng.setAttribute('position',new T.Float32BufferAttribute(P,3));ng.setAttribute('normal',new T.Float32BufferAttribute(N,3));ng.setAttribute('uv',new T.Float32BufferAttribute(UV,2));ng.normalizeNormals();ng.computeBoundingSphere();g.dispose();old.geometry=ng;
 }
 const houses=group(bg,'structural four pressed wheelhouse wells'),whmat=mat('matte black molded wheelhouse protection','#292b2d',.94,.035);
 whmat.vertexColors=true;whmat.envMapIntensity=.38;
 const blend=(a,t)=>{const j=Math.min(a.length-2,Math.max(0,Math.floor(t*(a.length-1)))),f=t*(a.length-1)-j;const k=f*f*(3-2*f);return a[j]*(1-k)+a[j+1]*k};
 const qFront=[.408,.406,.405,.400,.397,.424,.435,.431,.431,.415,.406,.404,.403];
 const qRear=[.429,.423,.416,.410,.413,.428,.445,.443,.437,.423,.418,.416,.418];
 const rFront=[.398,.420,.432,.444,.436,.433,.438,.444,.455,.472,.438,.418,.412];
 const rRear=[.431,.418,.463,.494,.463,.454,.450,.462,.478,.478,.442,.414,.420];
 const xFront=[.647,.617,.558,.469,.390,.354,.343,.351,.386,.455,.537,.596,.627];
 const xRear=[.655,.638,.607,.534,.493,.493,.493,.493,.493,.538,.601,.633,.650];
 const lower=(f,zz)=>f?.187+.066*Math.max(0,Math.min(1,(zz-1.56)/.24)):.180+.027*Math.max(0,Math.min(1,(-zz-.97)/.40));
 const crown=(f,j)=>{const a=j*pi,q=blend(f?qFront:qRear,j),z=(f?frontZ:rearZ)+q*Math.cos(a),y=R+q*Math.sin(a);return{z,y,q}};
 // V152: aperture lips measured from the real V148 painted shell (25
 // semicircle samples; both sides of the prepared GLB are symmetrical).
 // The inner stamped cap in V151 reached x=.34-.65, while the actual arch
 // edge is x=.80-.88. Bridge that exterior opening with a continuous
 // rolled return / matte undercoated inner lining. The lip sits several
 // millimetres INSIDE the body, overlaps the inner crown and joins the
 // lower front/rear bumper seams. Never fill the wheel aperture itself.
 const lipRFront=[.400,.406,.437,.425,.355,.3525,.350,.345,.3425,.340,.335,.335,.3325,.3325,.3325,.3325,.3325,.335,.3375,.3375,.340,.3425,.345,.350,.3575];
 const lipXFront=[.798,.788,.775,.7882,.8394,.8414,.8429,.8438,.8443,.8444,.8444,.8445,.8444,.8445,.8443,.8436,.8423,.8405,.8383,.8354,.8315,.8262,.819,.8093,.7943];
 const lipRRear=[.3825,.3725,.365,.360,.355,.3525,.3525,.350,.345,.3425,.340,.340,.340,.3425,.345,.3525,.3575,.360,.365,.370,.3725,.375,.3775,.3825,.390];
 const lipXRear=[.8501,.8572,.8635,.8686,.8724,.8752,.8773,.8784,.879,.8791,.8791,.8791,.8791,.8791,.8791,.8791,.879,.8785,.8774,.8757,.8735,.8692,.8623,.8522,.8355];
 const liner152mat=mat('satin black inner fender / underseal liner','#292a2b',.96,.025);liner152mat.vertexColors=true;liner152mat.envMapIntensity=.22;
 const archLiners152=group(bg,'four real inner fender liners');car.porscheArchLiners152=[];
 // Smooth crown endpoints match the deep steel stamping exactly, then
 // follow the measured throat. A few mm of extra radial overlap joins
 // both the stamping and the turned outer metal lip without a light slit.
 const edge152=(f,u)=>[blend(f?lipRFront:lipRRear,u)+(f?.017:.009),blend(f?lipXFront:lipXRear,u)-.004];
 const linerPoint152=(f,u,v)=>{
  const a=u*pi,zc=f?frontZ:rearZ,p=crown(f,u),r0=blend(f?rFront:rRear,u),x0=blend(f?xFront:xRear,u),[r1,x1]=edge152(f,u);
  const x=x0+(x1-x0)*v;
  const k=Math.pow(v,3.8); // domed inner crown, rounded outer roll
  const bonnetRelief=f?.038*Math.exp(-Math.pow((x-.49)/.135,2)-Math.pow((u-.44)/.19,2))*Math.sin(pi*Math.pow(v,.65)):0;
  const rad=r0+(r1-r0)*k+.013*Math.sin(pi*v)-bonnetRelief;
  return[x,R+rad*Math.sin(a),zc+rad*Math.cos(a)]
 };
 for(const sx of [-1,1])for(const f of [true,false]){
  const P=[],UV=[],I=[],COL=[];
  const surface=(nu,nv,fn)=>{const off=P.length/3;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
    const u=i/nu,v=j/nv,p=fn(u,v);P.push(sx*p[0],p[1],p[2]);UV.push(u,v);
    // Faint variation and two narrow pressed ribs, not glossy/flat filler.
    const rib=.025*Math.exp(-Math.pow((v-.30)/.04,2))+.021*Math.exp(-Math.pow((v-.69)/.035,2));
    const noise=.025*Math.sin(i*2.7+j*8.01)*Math.sin(i*7.31-j*2.43);
    const c=.81+rib+noise+.06*v;COL.push(c,c*.994,c*.986);
   }
   for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=off+i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1)}
  };
  surface(48,10,(u,v)=>linerPoint152(f,u,v));
  // The deep housing end closures from V151 reach to the former narrow
  // crown only. Continue each end down to the actual floor line and into
  // the fender/bumper toe, thus sealing the oblique view under its corners.
  for(const end of [0,1])surface(10,8,(u,v)=>{
   const p=linerPoint152(f,end,u),yb=lower(f,p[2]);
   return[p[0],yb+(R-yb)*v,p[2]]
  });
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setAttribute('color',new T.Float32BufferAttribute(COL,3));g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();
  const o=mesh(archLiners152,(f?'front':'rear')+' '+(sx>0?'RH':'LH')+' curved matte inner fender liner',g,liner152mat);
  o.userData.archLiner152=true;o.userData.wheelhouse151=true;o.userData.wheelhouseSide151=sx;o.userData.wheelhouseFront151=f;car.porscheArchLiners152.push(o);
 }

 const wallX=(f,u,v)=>{ // stamped double curvature plus broad raised swages, all behind the wheel's swept inner side
  const ridge=Math.exp(-Math.pow((v-.78)/.055,2))*.005+Math.exp(-Math.pow((v-.27)/.07,2))*.004;
  const web=Math.exp(-Math.pow((u-.24)/.04,2))*.006+Math.exp(-Math.pow((u-.76)/.04,2))*.006;
  return(f?.312:.477)+.010*Math.cos(pi*(u-.5))*(1-v)+ridge+web*Math.sin(pi*v)
 };
 car.porscheWheelhouses151=[];
 for(const sx of [-1,1])for(const f of [true,false]){
  const zc=f?frontZ:rearZ,P=[],I=[],U=[],COL=[];
  const surface=(nu,nv,fn,voidAt)=>{const off=P.length/3,points=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
   const u=i/nu,v=j/nv,p=fn(u,v);P.push(sx*p[0],p[1],p[2]);U.push(u,v);points.push(p);
   const seam=Math.exp(-Math.pow((v-.86)*17,2))*.10,grain=.021*Math.sin(i*12.47+j*6.41)*Math.sin(i*5.13-j*2.7),g=.86+v*.09-seam+grain;
   COL.push(g,g*.991,g*.985)
  }
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=off+i*(nv+1)+j,b=a+nv+1,p0=points[i*(nv+1)+j],p1=points[(i+1)*(nv+1)+j+1];if(voidAt&&voidAt((p0[1]+p1[1])*.5,(p0[2]+p1[2])*.5))continue;I.push(a,b,a+1,b,b+1,a+1)}
  };
  // Broad inner pressed steel face. Narrow rubber-bushed clearances only
  // where the lower front rack and rear drive shaft traverse the wall.
  const slot=(y,z)=>{
   const dz=z-zc;
   return f?((y-.296)/.047)**2+((dz+.215)/.067)**2<1:((y-.315)/.065)**2+(dz/.070)**2<1
  };
  surface(48,24,(u,v)=>{const p=crown(f,u),yb=lower(f,p.z);return[wallX(f,u,v),yb+(p.y-yb)*v,p.z]},slot);
  // Smooth rolled crown: calibrated asymmetrical radius and width follow
  // front fender/strut pocket and rear quarter panel respectively. Most
  // clearance is needed above the wheel at full positive suspension travel.
  surface(48,8,(u,v)=>{
   const p=crown(f,u),a=u*pi,k=v*v*(3-2*v),x0=wallX(f,u,1),x1=blend(f?xFront:xRear,u),r=p.q+(blend(f?rFront:rRear,u)-p.q)*k;
   return[x0+(x1-x0)*v,R+r*Math.sin(a)+.0025*Math.sin(pi*v),zc+r*Math.cos(a)]
  });
  // Rounded leading/trailing end closures connect the crown to the lower
  // chassis return and hide the source opening from quarter-angle cameras.
  for(const u of [0,1])surface(8,10,(v,w)=>{
   const p=crown(f,u),a=u*pi,k=v*v*(3-2*v),x0=wallX(f,u,w),x1=blend(f?xFront:xRear,u),r=p.q+(blend(f?rFront:rRear,u)-p.q)*k,zz=zc+r*Math.cos(a);
   return[x0+(x1-x0)*v,lower(f,zz)+(R-lower(f,zz))*w,zz]
  });
  // Pressed bottom seam folds toward the existing floor pan, never below
  // its lowest edge. This closes the visual slit without a hanging rectangle.
  surface(48,4,(u,v)=>{const p=crown(f,u),yb=lower(f,p.z);return[wallX(f,u,0)-.052*v,yb+.008*Math.sin(pi*v),p.z]});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('color',new T.Float32BufferAttribute(COL,3));g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();
  const o=mesh(houses,(f?'front':'rear')+' '+(sx>0?'RH':'LH')+' stamped inner wheelhouse wall and crown',g,whmat);o.userData.wheelhouse151=true;o.userData.wheelhouseSide151=sx;o.userData.wheelhouseFront151=f;car.porscheWheelhouses151.push(o);
  // Strut anchor is a separate pressed tower; the heavy damper and all live
  // articulated suspension links remain visible in front of the metal wall.
  cyl(monocoque,'strut tower upper attachment',[sx*(hw-.24),R+(f?.335:.39),zc-(f?.045:.12)],[sx*(hw-.24),R+(f?.385:.44),zc-(f?.045:.12)],.085,cast,16)
 }
 const front=group(under,'front luggage tub & crossmember'),rear=group(under,'rear torsion tube & structure');
 // Front fuel tank has a stamped seam and filler, not a visible generic engine.
 const tub176=plate(front,'front luggage tub floor, tapered around wheel openings',[[-.307,1.04],[.307,1.04],[.307,1.60],[.37,1.73],[.43,1.90],[-.43,1.90],[-.37,1.73],[-.307,1.60]],.055,shell);tub176.position.y=.289;
 const tank=plate(front,'pressed front fuel tank',[[-.38,1.76],[.38,1.76],[.291,1.59],[.287,1.14],[-.287,1.14],[-.291,1.59]],.208,dark);tank.position.y=.29;
 box(front,'fuel tank upper press seam',0,.49,1.46,.605,.018,.58,steel);for(const x of [-.29,.29])box(front,'fuel tank retaining straps',x,.506,1.47,.038,.019,.55,dark);
 cyl(front,'fuel filler neck',[.37,.48,1.62],[.45,.575,1.76],.037,steel);ring(front,'fuel filler neck seal',.45,.574,1.76,.040,.006,black,'y');
 box(front,'spare wheel well',0,.258,1.91,.73,.11,.34,shell);ring(front,'rolled spare-wheel well rim',0,.388,1.91,.30,.015,shell,'y');
 box(front,'battery tray',-.34,.38,1.75,.22,.025,.17,dark);box(front,'compact front battery',-.34,.46,1.75,.18,.12,.15,black);for(const x of [-.398,-.282])cyl(front,'battery terminal',[x,.52,1.75],[x,.54,1.75],.014,gold);
 box(front,'brake fluid reservoir',.23,.56,1.00,.112,.10,.079,creme);cyl(front,'brake fluid filler cap',[.23,.61,1.0],[.23,.627,1.0],.026,black);pipe(front,'front brake fluid feed',[[.23,.55,1.0],[.12,.48,1.02],[.04,.42,1.07]],.007,black,10);
 // 930 steering rack is behind the axle. Its two operating rods are live.
 box(front,'front aluminium transmission-less crossmember',0,.24,frontZ-.19,.94,.085,.13,cast);cyl(front,'steering rack housing',[-.31,.30,frontZ-.235],[.31,.30,frontZ-.235],.036,cast,18);
 cyl(front,'pinion tower',[-.16,.301,frontZ-.235],[-.15,.42,frontZ-.27],.024,steel);pipe(front,'steering column',[[ -.15,.42,frontZ-.27],[-.24,.52,1.00],[-.35,.67,.68]],.017,steel,10);
 cyl(rear,'transverse rear torsion bar tube',[-.60,.273,rearZ+.36],[.60,.273,rearZ+.36],.054,dark,20);
 for(const s of [-1,1]){
  cyl(rear,'torsion bar bushing cover',[s*.58,.273,rearZ+.36],[s*.67,.273,rearZ+.36],.062,cast,14);for(let k=0;k<4;k++){const a=k*pi/2;bolt(rear,s*.676,.273+Math.cos(a)*.046,rearZ+.36+Math.sin(a)*.046,.009,'x')}
  box(rear,'rear reinforced engine crossmember mount',s*.43,.37,-1.785,.18,.10,.23,shell);cyl(rear,'rubber engine carrier mounting pad',[s*.45,.37,-1.77],[s*.45,.42,-1.77],.057,black,18);
 }
 // Real dry-sump oil plumbing and front auxiliary oil cooler in the right
 // fender (not a coolant radiator). Oil tank is in the right rear wing.
 const frontOilCooler=group(front,'right fender auxiliary oil cooler');
 box(frontOilCooler,'oil cooler finned heat exchanger',.555,.47,1.865,.18,.31,.095,grey);
 for(let k=0;k<19;k++){const y=.329+.0157*k;box(frontOilCooler,'oil-cooler fins',.555,y,1.865,.192,.005,.112,fin)}
 box(frontOilCooler,'oil cooler end header',.555,.31,1.865,.21,.035,.115,cast);box(frontOilCooler,'oil cooler end header',.555,.63,1.865,.21,.035,.115,cast);
 for(const j of [0,1]){const zoff=j*.042;pipe(front,'longitudinal dry-sump oil feed / return',[[.558,.318+j*.026,1.865],[.58,.26,1.50],[.604,.227,.98],[.604,.224,.30],[.604,.224,-.50],[.59,.30,-1.08],[.64,.45,-1.30-zoff]],.0125,brass,22)}
 const oilTank=group(under,'right rear dry-sump oil tank');ball(oilTank,'shaped oil reservoir',.586,.497,-1.484,.117,.235,.19,dark);box(oilTank,'reservoir pressed central flange',.587,.49,-1.484,.226,.018,.356,black);cyl(oilTank,'dry-sump oil filler neck',[.554,.61,-1.405],[.455,.665,-1.405],.026,steel);cyl(oilTank,'oil filler screw cap',[.455,.665,-1.405],[.455,.684,-1.405],.039,brass);pipe(oilTank,'oil tank return hose',[[.57,.352,-1.50],[.49,.288,-1.47],[.35,.293,-1.56]],.018,black,12);pipe(oilTank,'oil breather',[[.49,.62,-1.43],[.455,.65,-1.5],[.4,.62,-1.65]],.012,black,12);
 // Rear transaxle: ring gear/differential axis on the axle, 4-speed gearbox
 // extending FORWARD ahead of the rear engine. There is no propshaft.
 const transaxle=group(under,'four-speed rear transaxle');
 ball(transaxle,'differential magnesium bell casing',0,.315,rearZ,.195,.149,.22,grey);cyl(transaxle,'differential transverse flange',[-.22,.315,rearZ],[.22,.315,rearZ],.09,cast,18);
 box(transaxle,'four-speed gearbox main case',0,.293,rearZ+.39,.255,.24,.64,grey);ball(transaxle,'rounded gearbox nose',0,.298,rearZ+.72,.123,.111,.16,cast);ball(transaxle,'clutch bell housing',0,.341,rearZ-.225,.196,.17,.17,grey);
 for(let k=0;k<8;k++){const z=rearZ+.12+k*.074;box(transaxle,'gearbox stiffening rib',0,.392,z,.277,.025,.016,cast);for(const s of [-1,1])box(transaxle,'ribbed case side',s*.128,.293,z,.017,.23,.017,cast)}
 cyl(transaxle,'shift selector shaft',[0,.335,rearZ+.71],[0,.32,rearZ+1.00],.023,steel);for(const s of [-1,1]){cyl(transaxle,'CV output flange',[s*.145,.315,rearZ],[s*.228,.315,rearZ],.080,steel,18);for(let k=0;k<6;k++){let a=k*pi/3;bolt(transaxle,s*.23,.315+Math.cos(a)*.056,rearZ+Math.sin(a)*.056,.009,'x')}}
 // Engine lower powertrain remains present even when the rear deck is shut.
 // Upper bay group uses the existing lid-open control. At a damaged/missing
 // rear panel, expose the SAME upper engine rather than drawing a dummy.
 const powertrain=group(under,'lower flat-six, exhaust & KKK turbine');
 const fab=group(powertrain,'fabricated TIG stainless exhaust'),fabOut=[],fabIn=[],fabLip=[];
 const fabM=mat('TIG brushed stainless, heat tint','#dedfe0',.32,.82);fabM.vertexColors=true;const sootM=mat('deep oxidised internal exhaust tube','#464442',.68,.64);
 const cs=[C('#a0a9ad'),C('#b97831'),C('#71468a'),C('#3159a6'),C('#9f7d64')];
 const fabPipe=(name,pts,r,steps=16,N=12,welds=[.28,.65],open=false)=>{
  const path=new T.CatmullRomCurve3(pts.map(q=>V(...q))),frames=path.computeFrenetFrames(steps,false),P=[],Nrm=[],Col=[],I=[],IP=[],IN=[],LP=[],LI=[];
  for(let j=0;j<=steps;j++){const t=j/steps,p=path.getPointAt(t),n=frames.normals[j],b=frames.binormals[j];
   let near=1;for(const w of welds)near=Math.min(near,Math.abs(t-w));
   const base=near<.025?cs[4]:near<.065?cs[3]:near<.10?cs[2]:near<.14?cs[1]:cs[0],fac=Math.max(0,1-near/.18),col=cs[0].clone().lerp(base,fac);
   for(let i=0;i<N;i++){const a=i/N*2*pi,v=n.clone().multiplyScalar(Math.cos(a)).addScaledVector(b,Math.sin(a));const ridge=.0026*Math.exp(-Math.pow(near/.026,2))*(1+.33*Math.sin(a*12));P.push(...p.clone().addScaledVector(v,r+ridge).toArray());Nrm.push(...v.toArray());const c=col.clone();if(open&&t>.78)c.lerp(cs[2].clone().lerp(cs[3],Math.min(1,(t-.78)/.18)),.72*Math.sin(pi*Math.min(1,(t-.78)/.24))+.10);c.multiplyScalar(.94+.06*Math.sin(a*7+t*23));Col.push(c.r,c.g,c.b);if(open){IP.push(...p.clone().addScaledVector(v,r-.003).toArray());IN.push(...v.clone().negate().toArray())}}
  }
  for(let j=0;j<steps;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;I.push(a,b,b+N,a,b+N,a+N)}
  // Consistent outward normals from explicit radial vectors; triangle winding checked against normals.
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nrm,3));g.setAttribute('color',new T.Float32BufferAttribute(Col,3));g.setIndex(I);fabOut.push(g);
  if(open){const ib=[];for(let i=0;i<I.length;i+=3)ib.push(I[i],I[i+2],I[i+1]);const ig=new T.BufferGeometry();ig.setAttribute('position',new T.Float32BufferAttribute(IP,3));ig.setAttribute('normal',new T.Float32BufferAttribute(IN,3));ig.setIndex(ib);fabIn.push(ig);const j=steps*N;for(let i=0;i<N;i++){LP.push(...P.slice((j+i)*3,(j+i+1)*3),...IP.slice((j+i)*3,(j+i+1)*3));let a=i*2,b=((i+1)%N)*2;LI.push(a,b,b+1,a,b+1,a+1)}const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(LP,3));lg.setIndex(LI);lg.computeVertexNormals();fabLip.push(lg)}
 };
 const fabMerge=(arr,mat,tag)=>{if(!arr.length)return;const P=[],N=[],C0=[],I=[];let off=0;for(const q of arr){const p=q.attributes.position,n=q.attributes.normal,c=q.attributes.color;P.push(...p.array);N.push(...n.array);if(c)C0.push(...c.array);for(const j of q.index.array)I.push(off+j);off+=p.count;q.dispose()}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));if(C0.length)g.setAttribute('color',new T.Float32BufferAttribute(C0,3));g.setIndex(I);g.computeBoundingSphere();mesh(fab,tag,g,mat)};
 
 const caseZ=-1.60;
 box(powertrain,'two-piece flat-six split crankcase',0,.345,caseZ,.265,.255,.65,grey);ball(powertrain,'rounded sump',0,.232,caseZ,.165,.075,.29,cast);box(powertrain,'sump cover and gasket',0,.171,caseZ,.238,.027,.45,grey);
 for(let k=0;k<7;k++)box(powertrain,'long crankcase bottom ribs',-.09+k*.03,.163,caseZ,.011,.021,.43,cast);
 for(const s of [-1,1]){
  box(powertrain,'bank air-cooled cylinder head lower casting',s*.302,.339,caseZ,.23,.18,.62,cast);
  for(let k=0;k<3;k++){
   const z=-1.38-k*.209;
   // Each horizontally opposed cylinder truly has its own fin stack, heads,
   // lower valve cover, header flange and curved steel exhaust primary.
   cyl(powertrain,'horizontally-opposed cylinder barrel',[s*.12,.409,z],[s*.36,.409,z],.081,grey,16);
   for(let f=0;f<10;f++){const x=s*(.143+.020*f);cyl(powertrain,'individual air-cooling cylinder fin',[x-s*.004,.409,z],[x+s*.004,.409,z],.100,fin,18)}
   box(powertrain,'finned lower cylinder head casting',s*.351,.332,z,.145,.16,.185,cast);for(let f=0;f<5;f++)box(powertrain,'head cooling rib',s*(.301+.022*f),.335,z,.007,.176,.196,fin);
   box(powertrain,'exhaust manifold flange',s*.345,.246,z,.12,.026,.13,heat);for(const a of [-1,1])bolt(powertrain,s*.345,.235,z+a*.049,.008,'y',steel);
   fabPipe('individual welded primary',[[s*.345,.237,z],[s*(.40+.017*k),.175,z-.02],[s*.398,.153,z-.08],[s*.235,.166,-1.83]],.024,12,10,[.25,.67]);
  }
  box(powertrain,'lower ribbed valve cover',s*.424,.337,caseZ,.065,.132,.575,dark);
  for(let f=0;f<4;f++)box(powertrain,'lower valve cover longitudinal ridge',s*.458,.284+.028*f,caseZ,.014,.010,.555,grey);
  for(let k=0;k<5;k++)for(const y of [.291,.382])bolt(powertrain,s*.469,y,-1.86+k*.13,.009,'x',steel);
  // Period heat exchangers beneath both cylinder banks, not catalyst dummies.
  ball(powertrain,'pressed exhaust heat exchanger shell',s*.320,.185,-1.53,.145,.053,.29,heat);box(powertrain,'heat exchanger crimp seam',s*.32,.182,-1.53,.286,.013,.55,steel);
 }
 // A single rear KKK turbo; two snail volumes and an external wastegate.
 // The turbo's hot inlet meets the exhaust manifold, its compressor outlet
 // meets the rear mounted intercooler via a real pipe.
 const turbo=group(powertrain,'single KKK turbo and wastegate');
 const tc=V(-.286,.29,-1.884);
 for(const [x,r,m,n] of [[-.315,.077,copper,'turbine hot volute'],[-.242,.077,cast,'compressor cold volute']]){
  const pts=[];for(let i=0;i<=28;i++){const a=2*pi*i/28,rp=r*(.83+.18*i/28);pts.push([x,tc.y+rp*Math.cos(a),tc.z+rp*Math.sin(a)])}pipe(turbo,n,pts,.028,m,30,10);cyl(turbo,n+' central case',[x-.042,tc.y,tc.z],[x+.038,tc.y,tc.z],r*.72,m,18)
 }
 cyl(turbo,'bearing oil jacket',[-.285,.29,-1.884],[-.267,.29,-1.884],.048,steel,16);pipe(turbo,'hot turbine inlet collector',[[.235,.166,-1.83],[.07,.166,-1.885],[-.13,.185,-1.9],[-.29,.235,-1.884]],.041,heat,14);
 pipe(turbo,'hot gas crossover to turbine',[[-.235,.166,-1.83],[-.31,.21,-1.91],[-.315,.266,-1.965]],.039,heat,12);
 cyl(turbo,'external wastegate body',[-.17,.23,-1.80],[-.17,.35,-1.80],.049,steel,16);cyl(turbo,'wastegate diaphragm cap',[-.17,.33,-1.80],[-.17,.354,-1.80],.063,gold,20);pipe(turbo,'wastegate bypass',[[-.17,.235,-1.80],[-.12,.196,-1.84],[.06,.21,-1.92]],.027,heat,12);
 cyl(powertrain,'custom small transverse polished muffler',[-.13,.233,-1.914],[.31,.233,-1.914],.071,lock,20);
 for(const x of [-.115,.295]){ring(powertrain,'hand welded can end seam',x,.233,-1.914,.071,.003,heat,'x',22);cyl(powertrain,'V band can end flange',[x-.007,.233,-1.914],[x+.009,.233,-1.914],.075,zPlate,20)}
 fabPipe('turbo to custom compact silencer',[[-.315,.29,-1.94],[-.24,.22,-1.965],[-.12,.233,-1.914]],.041,14,14,[.27,.68]);
 // Single rear-facing, genuinely open flared stainless/titanium pipe. Curves forward before turning to its photographed outlet.
 fabPipe('open welded tail pipe',[[.31,.233,-1.914],[.40,.226,-1.80],[.50,.229,-1.72],[.55,.235,-1.765],[.55,.235,-1.895],[.55,.235,-2.015]],.056,26,24,[.19,.42,.64,.83,.94],true);
 fabMerge(fabOut,fabM,'custom TIG welded outer tubes');fabMerge(fabIn,sootM,'open inner exhaust walls');fabMerge(fabLip,lock,'rolled open exhaust lip');
 
 pipe(powertrain,'rear engine mounting carrier',[[-.45,.41,-1.77],[-.36,.31,-1.93],[0,.28,-1.97],[.36,.31,-1.93],[.45,.41,-1.77]],.028,dark,16,10);
 // Upper period motor casing, cooling fan and six plug leads. The oversized
 // silver intercooler occupies the top of the original Yoshida engine bay.
 box(engine,'upper magnesium crankcase',0,.481,caseZ,.29,.145,.64,grey);for(let i=0;i<7;i++)box(engine,'cast crankcase spine fin',0,.557,-1.32-i*.09,.36,.016,.018,cast);
 for(const s of [-1,1]){
  box(engine,'upper bank head castings',s*.302,.49,caseZ,.236,.13,.61,cast);box(engine,'upper ribbed valve cover',s*.375,.556,caseZ,.117,.071,.594,dark);
  for(let k=0;k<5;k++)box(engine,'parallel magnesium cover rib',s*(.329+k*.023),.598,caseZ,.012,.014,.565,grey);
  for(let k=0;k<5;k++)for(const x of [.328,.419])bolt(engine,s*x,.597,-1.84+k*.12,.008,'y',steel);
  for(let i=0;i<3;i++){const z=-1.38-i*.21;pipe(engine,'long intake manifold runner',[[s*.287,.552,z],[s*.24,.634,z],[s*.14,.671,z],[s*.075,.654,z-.01]],.030,cast,12,11);cyl(engine,'spark plug collar',[s*.34,.57,z],[s*.37,.601,z],.014,red,12);pipe(engine,'six separate ignition HT leads',[[-.135,.66,-1.80],[s*.09,.695,-1.73],[s*.245,.654,z],[s*.37,.602,z]],.006,red,18)}
 }
 box(engine,'cast intake plenum',0,.656,-1.55,.24,.095,.46,cast);cyl(engine,'fuel injection distributor',[-.14,.624,-1.80],[-.14,.69,-1.80],.051,grey,18);for(let k=0;k<6;k++){let a=k*pi/3;pipe(engine,'fuel injection hard line',[[-.14+.025*Math.cos(a),.69,-1.80+.025*Math.sin(a)],[-.11+.045*Math.cos(a),.724,-1.70+.04*Math.sin(a)],[(k<3?-1:1)*.25,.601,-1.39-.21*(k%3)]],.0045,steel,12)}
 // Fan faces rear; pulley axis is longitudinal, no giant vertical radiator.
 const fanCase=group(engine,'11-blade axial cooling-fan housing'),fanY=.615,fanZ=-1.838;
 ring(fanCase,'cast radial cooling-fan shroud',0,fanY,fanZ,.135,.019,grey,'z',48);cyl(fanCase,'deep fan housing', [0,fanY,fanZ+.075],[0,fanY,fanZ+.015],.147,cast,40);ring(fanCase,'machined fan perimeter rim',0,fanY,fanZ-.012,.126,.008,alloy,'z',40);
 const fan=group(fanCase,'rotating engine fan');fan.position.set(0,fanY,fanZ-.027);cyl(fan,'fan central alternator hub',[0,0,.042],[0,0,-.013],.045,cast,20);
 for(let i=0;i<11;i++){
  const P=[],I=[],a=i*2*pi/11;for(let j=0;j<=8;j++){const t=j/8,r=.046+.081*t,ang=a+.37*t;for(const w of [-1,1]){let aa=ang+w*(.16-.045*t);P.push(r*Math.cos(aa),r*Math.sin(aa),.007+.014*(1-t)*w)}}for(let j=0;j<8;j++){const q=j*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();mesh(fan,'curved axial cooling fan blade',g,alloy)
 }
 cyl(fanCase,'fan upper pulley bearing',[0,fanY,fanZ-.017],[0,fanY,fanZ-.054],.035,steel,24);cyl(fanCase,'crankshaft pulley',[0,.402,fanZ-.012],[0,.402,fanZ-.057],.058,steel,26);
 pipe(fanCase,'rubber cooling fan drive belt',[[ -.034,fanY,fanZ-.048],[-.046,.516,fanZ-.048],[-.057,.402,fanZ-.048],[0,.348,fanZ-.048],[.057,.402,fanZ-.048],[.046,.516,fanZ-.048],[.034,fanY,fanZ-.048],[0,fanY+.033,fanZ-.048],[-.034,fanY,fanZ-.048]],.008,black,30);
 const intercooler=group(engine,'large top-mounted charge-air intercooler');
 box(intercooler,'dense intercooler aluminum matrix',0,.748,-1.588,.716,.079,.282,grey);
 for(let f=0;f<57;f++){let x=-.347+.0124*f;box(intercooler,'intercooler cooling fin',x,.796,-1.588,.004,.014,.263,fin)}
 for(let k=0;k<11;k++){let z=-1.708+k*.024;box(intercooler,'thin cross tube in intercooler core',0,.802,z,.699,.004,.006,steel)}
 for(const s of [-1,1]){const x=s*.375;box(intercooler,'welded intercooler side end tank',x,.749,-1.588,.10,.098,.304,alloy);ball(intercooler,'rounded intercooler outer end tank',s*.405,.749,-1.588,.043,.049,.144,cast);box(intercooler,'top brace and folded seam',x,.804,-1.588,.087,.013,.315,cast);for(const z of [-1.724,-1.452])bolt(intercooler,x,.807,z,.008,'y',steel)}
 for(const z of [-1.741,-1.435])box(intercooler,'welded perimeter header',0,.786,z,.74,.032,.024,cast);
 pipe(engine,'compressor discharge to charge cooler',[[-.242,.29,-1.884],[-.378,.36,-1.87],[-.425,.52,-1.78],[-.418,.691,-1.742],[-.377,.744,-1.70]],.031,alloy,24,12);
 pipe(engine,'intercooler outlet to intake plenum',[[.377,.738,-1.488],[.42,.715,-1.43],[.34,.66,-1.387],[.19,.648,-1.405],[.08,.656,-1.46]],.035,alloy,24,12);
 for(const [x,y,z] of [[-.418,.65,-1.75],[.40,.69,-1.426]]){cyl(engine,'black silicone intercooler coupler',[x,y-.025,z],[x,y+.025,z],.037,black,18);ring(engine,'stainless hose clamp',x,y+.020,z,.038,.004,steel,'y',24);ring(engine,'stainless hose clamp',x,y-.020,z,.038,.004,steel,'y',24)}
 box(engine,'period air filter housing',-.436,.558,-1.468,.131,.119,.265,dark);for(let i=0;i<10;i++)box(engine,'air filter lid ridges',-.437,.625,-1.58+.023*i,.117,.008,.013,grey);
 pipe(engine,'NACA cold air feed to intake',[[ -.45,.555,-1.37],[-.512,.617,-1.22],[-.50,.73,-1.04]],.047,black,18,12);pipe(engine,'air intake to turbo compressor',[[-.435,.538,-1.58],[-.478,.433,-1.75],[-.415,.342,-1.869],[-.284,.29,-1.884]],.042,black,22,12);
 pipe(engine,'vacuum hose and wastegate control',[[.10,.673,-1.76],[.24,.60,-1.78],[.25,.53,-1.87],[-.16,.39,-1.82]],.008,black,18);pipe(engine,'oil pressure feed to turbo',[[.20,.47,-1.64],[.03,.44,-1.79],[-.22,.35,-1.88]],.008,brass,16);
 // Efficiently animate genuine joints, not frozen decorative bars. Each
 // endpoint is either a sprung-body pickup or local wheel end transformed
 // through the actual steering/camber and vertical travel of the hub.
 const rig=group(under,'kinematic torsion-bar suspension'),anchors=[],links=[],joints=[],batches=new Map(),wheels=[];
 const anchor=(x,y,z,name)=>{const a={type:'anchor',rest:V(x,y,z),delta:V(0,0,0),name};anchors.push(a);return a};
 const hub=(wi,x,y,z)=>({type:'hub',wi,local:V(x,y,z)}),pivot=(wi,x,y,z)=>({type:'pivot',wi,local:V(x,y,z)});
 const diff=(s)=>({type:'diff',local:V(s*.221,.315,rearZ)});
 const batch=(kind,m)=>{const k=kind+':'+m.uuid;let b=batches.get(k);if(!b){b={kind,m,list:[]};batches.set(k,b)}return b};
 const link=(name,a,b,r,m,kind='rod',flat=1,t0=0,t1=1)=>{const l={name,a,b,r,flat,kind,t0,t1,liveA:null,liveB:null};links.push(l);batch(kind,m).list.push(l);return l};
 const joint=(name,a,r,m)=>{const l={name,p:a,r};joints.push(l);batch('ball',m).list.push(l)};
 for(let wi=0;wi<4;wi++){
  const s=wi%2===0?1:-1,z=wi<2?frontZ:rearZ,isF=wi<2;
  const w={wi,s,z};wheels.push(w);
  const H=(x,y=0,zz=0)=>hub(wi,s*x,y,zz),P=(x,y=0,zz=0)=>pivot(wi,s*x,y,zz);
  const A=(x,y,zz,n)=>anchor(s*x,y,zz,n);
  const hubCenter=H(-.066),innerHub=H(-.125),lower=H(-.117,-.102,.015),upr=H(-.096,.111,-.01);
  link((isF?'Front spindle':'Rear hub carrier')+' knuckle',lower,upr,.049,cast,'cast',.90);link('machined wheel hub collar',innerHub,hubCenter,.066,alloy);
  joint('wheel hub rear bearing',innerHub,.066,steel);joint('lower spherical joint',lower,.034,steel);joint('upper knuckle / damper joint',upr,.034,cast);
  if(isF){
   const frontBush=A(.335,.234,z+.285,'front A-arm forward torsion-bar bushing'),rearBush=A(.33,.25,z-.24,'front A-arm rear torsion-bar support');
   // A-shaped control arm stamped and ribbed, attached along longitudinal torsion rod.
   link('longitudinal front torsion bar',frontBush,rearBush,.032,dark);joint('front A-arm forward bushing',frontBush,.050,mix);joint('front A-arm rear bushing',rearBush,.052,mix);
   link('front pressed A-arm front leg / fabricated chromoly',frontBush,lower,.039,racing,'cast',.68);link('front pressed A-arm rear leg / fabricated chromoly',rearBush,lower,.041,racing,'cast',.68);
   link('front A-arm support bridge',frontBush,rearBush,.025,steel,'rod',.8,.18,.82);
   const top=A(.446,R+.352,z-.047,'MacPherson upper strut mount');link('MacPherson strut lower cartridge',upr,top,.044,shock,'rod',1,0,.67);link('custom strut anodised threaded collar',upr,top,.052,zPlate,'hex',1,.40,.48);link('custom damper lock collar',upr,top,.048,anod,'hex',1,.49,.54);link('MacPherson hard chrome piston',upr,top,.024,alloy,'rod',1,.65,1);link('MacPherson rubber bump stop',upr,top,.038,black,'boot',1,.59,.79);joint('upper strut bearing',top,.054,cast);
   const rack=A(.308,.300,z-.235,'steering rack inner ball joint'),steer=H(-.138,-.026,-.123);link('front rack and pinion steering tie rod',rack,steer,.016,lock);link('turbo tie-rod adjustment sleeve',rack,steer,.023,racing,'hex',1,.34,.68);link('tie rod gold locknut',rack,steer,.024,zPlate,'hex',1,.29,.34);link('tie rod titanium locknut',rack,steer,.024,anod,'hex',1,.68,.73);link('steering rack protective bellows',rack,steer,.037,black,'boot',1,0,.30);joint('outer tie-rod ball joint',steer,.022,cast);
   const sway=A(.37,.244,z-.12,'front anti-roll bar end');link('anti-roll drop link',sway,H(-.177,-.081,.018),.015,steel);joint('anti-roll drop joint',sway,.024,black);
  }else{
   const inner=A(.294,.258,z+.28,'930 semi trailing arm inner chassis pickup'),outer=A(.57,.276,z+.36,'rear torsion spring plate pivot');
   // Forged/cast aluminium banana arm: wider toward hub, not four wishbones.
   link('930 aluminium semi-trailing banana arm inner web',inner,lower,.060,cast,'cast',.76);link('930 semi-trailing arm outer web',outer,lower,.052,cast,'cast',.70);link('semi-trailing arm integral carrier rib',inner,H(-.135,.06,.025),.029,cast,'cast',.75,.14,.95);joint('rear inner trailing-arm bushing',inner,.049,mix);joint('rear torsion spring plate bearing',outer,.061,steel);
   link('rear torsion spring plate',outer,H(-.098,-.035,.090),.042,zPlate,'plate',.64);link('separate height adjustable spring plate insert',outer,H(-.098,-.035,.090),.052,racing,'plate',.67,.43,.91);link('adjustable spring plate eccentric gold fastener',outer,H(-.098,-.035,.090),.045,lock,'hex',.88,.54,.60);link('adjustable spring plate lock screw',outer,H(-.098,-.035,.090),.043,anod,'hex',.88,.64,.69);link('spring plate folded reinforcing web',outer,H(-.105,-.078,.020),.024,dark,'cast',.8,.1,.95);
   const top=A(.44,R+.408,z-.094,'rear separate damper tower'),lo=H(-.115,-.08,-.10);link('rear separate hydraulic damper casing',lo,top,.037,shock,'rod',1,0,.57);link('rear damper collar',lo,top,.045,zPlate,'hex',1,.35,.42);link('rear rebound adjustment lock',lo,top,.042,anod,'hex',1,.48,.54);link('rear polished damper piston',lo,top,.018,alloy,'rod',1,.53,1);link('rear damper bump stop',lo,top,.033,black,'boot',1,.63,.79);joint('rear damper upper mount',top,.045,cast);
   const cv=H(-.152,0,0),out=diff(s);link('driven rear halfshaft',out,cv,.024,steel);link('inner CV joint boot',out,cv,.052,black,'boot',1,0,.25);link('outer CV joint boot',cv,out,.052,black,'boot',1,0,.25);joint('inner CV coupler',out,.067,grey);joint('outer CV stub joint',cv,.057,cast);
   const bar=A(.42,.238,z-.24,'rear anti-roll bar pickup');link('rear anti-roll drop link',bar,H(-.157,-.102,.015),.013,lock);link('adjustable rose-joint drop link sleeve',bar,H(-.157,-.102,.015),.018,anod,'hex',1,.28,.71);joint('rear anti-roll bushing',bar,.026,black)
  }
  // Flexible brake return line follows the non-spinning knuckle, not wheel
  // rotation. A spring clip and nipple ensure the line does not float.
  const anchorBrake=A(.42,R+.17,z-.13,'brake hose hard-line clip'),nip=H(-.088,.071,-.06);link('flexible brake hose / hydraulic connection',anchorBrake,nip,.007,black,'rod');joint('brake hose ferrule',nip,.013,steel)
 }
 cyl(front,'front anti-roll bar transverse length',[-.40,.244,frontZ-.12],[.40,.244,frontZ-.12],.017,steel);cyl(rear,'rear anti-roll bar transverse length',[-.44,.238,rearZ-.24],[.44,.238,rearZ-.24],.018,steel);
 for(const b of batches.values()){
  let g;if(b.kind==='ball')g=new T.SphereGeometry(1,12,8);else if(b.kind==='boot'){const ps=[];for(let i=0;i<=24;i++){let t=i/24;ps.push(new T.Vector2(.64+.25*Math.sin(t*5*pi)**2+.12*(1-t),t-.5))}g=new T.LatheGeometry(ps,12)}else if(b.kind==='plate'){g=new T.BoxGeometry(1.7,1,.72)}else if(b.kind==='hex')g=new T.CylinderGeometry(1,1,1,6,1);else g=new T.CylinderGeometry(1,.82,1,b.kind==='cast'?8:10,1);
  const o=new T.InstancedMesh(g,b.m,b.list.length);o.name='930 live articulated '+b.kind+' batch';o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);rig.add(o);b.mesh=o
 }
 // Batch precise static geometry per material, independently by mechanical
 // assembly, so each remains damageable and does not waste per-part draws.
 for(const o of [monocoque,front,rear,frontOilCooler,oilTank,transaxle,powertrain,turbo,engine,fanCase,fan,intercooler]){
  const keep=[frontOilCooler,turbo,fanCase,fan,intercooler,fab].filter(x=>x!==o);porscheBatch146(o,keep)
 }
 const m=car.porscheMech149={engine,under,front,rear,transaxle,powertrain,oilTank,frontOilCooler,intercooler,fan,rig,mats,wheels,anchors,links,joints,batches,engineShift:V(0,0,0),transShift:V(0,0,0),last:null,damage:0,opened:false};
 // Intercooler and oil cooler fins cannot stay perfectly planar after a hard
 // hit. Their rest geometry is retained independently from the body paint.
 for(const o of [intercooler,frontOilCooler,oilTank]){o.traverse(n=>{if(n.isMesh){n.userData.mechRest149=n.geometry.attributes.position.array.slice();n.userData.mechNorm149=n.geometry.attributes.normal?.array.slice()}})}
 // Existing hood opener closes the rear deck on the move. Keep its references
 // and add a display mode for a previously broken/removed rear deck.
 const originalView=car.porscheEngineView146;
 if(originalView)car.porscheEngineView146=on=>{originalView(on);m.opened=!!on;if(car.porscheDeck146?.userData.gone||car.bumperR?.userData.gone)engine.visible=true};
 syncPorscheMechanical149(car,0,null,true);return m
}
function syncPorscheMechanical149(car,dt=0,veh=null,force=false){
 const m=car?.porscheMech149;if(!m)return;
 const T=THREE,Y=new T.Vector3(0,1,0),obj=m.obj??=new T.Object3D(),inv=m.inv??=new T.Matrix4();
 car.bodyG.updateMatrix();inv.copy(car.bodyG.matrix).invert();const mat=m.wmat??=[],pm=m.pmat??=[],mark=[];
 for(const w of m.wheels){const q=car.wheels?.[w.wi];if(q?.pivot){q.pivot.updateMatrix();q.camber?.updateMatrix();pm[w.wi]??=new T.Matrix4();pm[w.wi].copy(inv).multiply(q.pivot.matrix);mat[w.wi]??=new T.Matrix4();mat[w.wi].copy(pm[w.wi]);if(q.camber)mat[w.wi].multiply(q.camber.matrix)}else{pm[w.wi]??=new T.Matrix4();pm[w.wi].copy(inv).multiply(new T.Matrix4().makeTranslation(w.s*car.def.tw/2,car.def.R,w.z));mat[w.wi]??=new T.Matrix4();mat[w.wi].copy(pm[w.wi])}mark.push(...mat[w.wi].elements)}
 mark.push(m.damage,...m.engineShift.toArray(),...m.transShift.toArray());
 if(m.fan&&m.engine.visible&&veh&&dt>0){const rpm=Number.isFinite(veh.rpm)?veh.rpm:950;m.fan.rotation.z=(m.fan.rotation.z+dt*Math.max(0,rpm)*.10472*1.35)%(Math.PI*2)}
 if(!force&&m.last?.length===mark.length&&m.last.every((v,i)=>Math.abs(v-mark[i])<.00035))return;m.last=mark;
 m.powertrain.position.copy(m.engineShift);m.engine.position.copy(m.engineShift);m.transaxle.position.copy(m.transShift);
 const get=p=>p.type==='anchor'?p.rest.clone().add(p.delta):p.type==='hub'?p.local.clone().applyMatrix4(mat[p.wi]):p.type==='pivot'?p.local.clone().applyMatrix4(pm[p.wi]):p.local.clone().add(m.transShift);
 for(const b of m.batches.values()){
  for(let i=0;i<b.list.length;i++){
   const l=b.list[i];if(l.p){obj.position.copy(get(l.p));obj.quaternion.identity();obj.scale.setScalar(l.r);l.liveP=obj.position.clone()}
   else{const a=get(l.a),z=get(l.b),d=z.clone().sub(a),p=a.clone().addScaledVector(d,l.t0),q=a.clone().addScaledVector(d,l.t1),dir=q.clone().sub(p);obj.position.copy(p).add(q).multiplyScalar(.5);obj.quaternion.setFromUnitVectors(Y,dir.lengthSq()>1e-12?dir.clone().normalize():Y);obj.scale.set(l.r*l.flat,Math.max(.006,dir.length()),l.r);l.liveA=p;l.liveB=q}
   obj.updateMatrix();b.mesh.setMatrixAt(i,obj.matrix)
  }b.mesh.instanceMatrix.needsUpdate=true
 }
 if(car.porscheDeck146?.userData.gone||car.bumperR?.userData.gone)m.engine.visible=true
}
function damagePorscheMechanical149(car,point,normal,energy){
 const m=car?.porscheMech149;if(!m||!point||!normal||!Number.isFinite(energy)||energy<5)return;
 const T=THREE,u=new T.Vector3(normal.x,Number.isFinite(normal.y)?normal.y:0,normal.z).normalize(),strength=Math.min(.12,Math.max(0,(energy-7)*.0032));if(!strength)return;
 (m.impacts149??=[]).push([point.x,point.y,point.z,u.x,u.y,u.z,energy]);
 for(const a of m.anchors){const d=a.rest.clone().sub(point),g=Math.exp(-d.lengthSq()/.19);if(g>.025){a.delta.addScaledVector(u,strength*g*.67);if(a.delta.length()>.12)a.delta.setLength(.12)}}
 if(point.z<-1.30&&energy>13){const gain=Math.exp(-point.x*point.x*3)*Math.min(.065,(energy-13)*.0021);m.engineShift.addScaledVector(u,gain);m.engineShift.z=Math.max(-.075,Math.min(.19,m.engineShift.z));m.engineShift.x=Math.max(-.09,Math.min(.09,m.engineShift.x));m.engineShift.y=Math.max(-.06,Math.min(.055,m.engineShift.y));m.transShift.lerp(m.engineShift,.14)}
 for(const o of [m.intercooler,m.frontOilCooler,m.oilTank]){o.traverse(n=>{const rest=n.userData?.mechRest149,p=n.geometry?.attributes.position;if(!rest||!p)return;let changed=false;for(let i=0;i<p.count;i++){const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2],dx=x-point.x,dy=y-point.y,dz=z-point.z,g=Math.exp(-(dx*dx+dy*dy+dz*dz)/.11);if(g<.05)continue;const k=strength*g*.43;p.setXYZ(i,Math.max(x-.12,Math.min(x+.12,p.getX(i)+u.x*k)),Math.max(y-.09,Math.min(y+.09,p.getY(i)+u.y*k)),Math.max(z-.14,Math.min(z+.14,p.getZ(i)+u.z*k)));changed=true}if(changed){p.needsUpdate=true;n.geometry.computeVertexNormals();n.geometry.computeBoundingSphere()}})}
 m.damage+=energy;syncPorscheMechanical149(car,0,null,true)
}
function resetPorscheMechanical149(car,engineOnly=false){
 const m=car?.porscheMech149;if(!m)return;
 if(!engineOnly)for(const a of m.anchors)a.delta.set(0,0,0);m.impacts149=[];m.engineShift.set(0,0,0);m.transShift.set(0,0,0);m.damage=0;
 for(const o of [m.intercooler,m.frontOilCooler,m.oilTank])o.traverse(n=>{const p=n.geometry?.attributes.position,rest=n.userData?.mechRest149;if(!p||!rest)return;p.array.set(rest);p.needsUpdate=true;const norms=n.userData.mechNorm149;if(norms){n.geometry.attributes.normal.array.set(norms);n.geometry.attributes.normal.needsUpdate=true}else n.geometry.computeVertexNormals();n.geometry.computeBoundingSphere()});
 m.engine.visible=!!m.opened;syncPorscheMechanical149(car,0,null,true)
}
