// Original mesh design for the 1979 930 Turbo Yoshida Special homage.
// Metres, +Z forward; no third-party mesh or borrowed car geometry.
function porscheVisual146(car,d,cust,det,mkMesh,real=false){
 const T=THREE, bg=car.bodyG, pi=Math.PI, env=dynEnvRT.texture;
 const kit=cust.porscheKit146!==false, tail=cust.porscheWing146!==false, valance=cust.porscheValance146!==false;
 const color=x=>C(x), mat=(x,r=.55,m=.0)=>new T.MeshStandardMaterial({color:color(x),roughness:r,metalness:m,envMap:env,side:T.DoubleSide});
 const rubber=mat('#111214',.94), satin=mat('#17181a',.67,.17), chrome=mat('#bbc0c4',.16,.94), gunmetal=mat('#62636a',.36,.74);
 const red=mat('#8c141e',.23,.12), amber=mat('#c65e10',.23,.07), reverse=mat('#e2dedd',.25,.25);
 const glass=new T.MeshPhysicalMaterial({color:color('#6e8793'),roughness:.08,metalness:.08,clearcoat:1,transparent:true,opacity:.32,depthWrite:false,envMap:env,envMapIntensity:1.75,side:T.DoubleSide});
 const lampGlass=new T.MeshPhysicalMaterial({color:color('#dce5eb'),roughness:.048,transparent:true,opacity:.42,depthWrite:false,clearcoat:1,envMap:env,envMapIntensity:1.5,side:T.DoubleSide});
 const lens=mat('#b9c9d0',.18,.52), porscheRed=new T.MeshBasicMaterial({color:HDR('#ff1020',2)});car.tailMat=porscheRed;
 const old=[car.body,car.cabin,car.bumperF,car.bumperR,det];old.forEach(m=>{m.parent?.remove(m);m.traverse(o=>{if(o.geometry)o.geometry.dispose()})});
 car.deform.length=0;car.lights.length=0;car.inter.traverse(o=>{if(o.geometry)o.geometry.dispose()});car.inter.clear();car.sw=null;car.clCtx=null;car.clTex=null;
 const bodyPaint=car.partMat;
 const mesh=(g,m,p=bg,name='')=>{let o=new T.Mesh(g,m);o.name=name;o.castShadow=!m.transparent;o.receiveShadow=true;p.add(o);return o};
 const box=(w,h,l,x,y,z,m,p=bg,rz=0)=>{let o=mesh(new T.BoxGeometry(w,h,l),m,p);o.position.set(x,y,z);o.rotation.z=rz;return o};
 const ball=(x,y,z,rx,ry,rz,m,p=bg)=>{let o=mesh(new T.SphereGeometry(1,24,16),m,p);o.position.set(x,y,z);o.scale.set(rx,ry,rz);return o};
 const tube=(pts,r,m,p=bg,n=24)=>{const a=pts.map(q=>new T.Vector3(...q)),curve=a.length===2?new T.LineCurve3(a[0],a[1]):new T.CatmullRomCurve3(a);return mesh(new T.TubeGeometry(curve,n,r,7,false),m,p)};
 const torus=(r,t,x,y,z,m,p=bg)=>{const o=mesh(new T.TorusGeometry(r,t,10,48),m,p);o.position.set(x,y,z);return o};
 const cyl=(r,l,x,y,z,m,p=bg,axis='z',r2=r,n=24)=>{const g=new T.CylinderGeometry(r,r2,l,n,1,true);if(axis==='z')g.rotateX(pi/2);if(axis==='x')g.rotateZ(pi/2);const o=mesh(g,m,p);o.position.set(x,y,z);return o};
 const grid=(nu,nv,fn,flip=false)=>{
  const v=[],uv=[],idx=[],meta=[],co=[];
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,t=j/nv,p=fn(u,t);v.push(...p);uv.push(t,u);meta.push(.5,t);co.push(1,1,1)}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;idx.push(...(flip?[a,a+1,b,a+1,b+1,b]:[a,b,a+1,a+1,b,b+1]))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(co,3));g.setIndex(idx);g.computeVertexNormals();g.userData.meta=new Float32Array(meta);return g;
 };
 const panel=(name,g,kind='porschePanel146',pos=null)=>{
  const m=mkMesh(g,kind,pos);m.name=name;m.userData.origNor=m.geometry.attributes.normal.array.slice();return m
 };
 // Hermite interpolation: smooth longitudinal curvature without ringing or a dented shell.
 const interpP=(rows,z,k)=>{
  let i=0;while(i<rows.length-2&&rows[i+1][0]<z)i++;
  const a=rows[i],b=rows[i+1],h=b[0]-a[0],u=Math.max(0,Math.min(1,(z-a[0])/h)),p=rows[Math.max(0,i-1)],q=rows[Math.min(rows.length-1,i+2)];
  const slope=(l,m,r)=>{let A=(m[k]-l[k])/(m[0]-l[0]||1),B=(r[k]-m[k])/(r[0]-m[0]||1);return A*B>0?2*A*B/(A+B):0};
  const m0=i===0?(b[k]-a[k])/h:slope(p,a,b),m1=i===rows.length-2?(b[k]-a[k])/h:slope(a,b,q);
  return (2*u*u*u-3*u*u+1)*a[k]+(u*u*u-2*u*u+u)*h*m0+(-2*u*u*u+3*u*u)*b[k]+(u*u*u-u*u)*h*m1
 };
 // z, maximum half width, shoulder, centre hood/deck height. The rear
 // hips flare over the rear wheels; front lamps stand in separate raised fenders.
 const rows=[
 [-2.145,.68,.60,.665],[-2.00,.775,.72,.72],[-1.80,.852,.79,.78],[-1.49,.89,.83,.835],[-1.14,.91,.852,.862],[-.92,.907,.86,.862],[-.58,.85,.85,.855],[-.27,.825,.835,.84],[.28,.815,.817,.83],[.58,.80,.808,.804],[.76,.797,.78,.765],[1.04,.813,.771,.675],[1.35,.839,.796,.61],[1.60,.832,.805,.57],[1.78,.803,.775,.56],[1.97,.759,.651,.541],[2.145,.663,.531,.523]];
 const P=(z,k)=>interpP(rows,z,k), minz=-2.145,maxz=2.145;
 const arch=(z,front)=>{const a=front?d.a:-(d.wb-d.a),R=d.R+.061,dx=z-a;return Math.abs(dx)<R?d.R+Math.sqrt(R*R-dx*dx):0};
 const sideLow=z=>Math.max(.22,arch(z,true),arch(z,false));
 const sideX=(z,y)=>{const W=P(z,1),h=P(z,2),u=Math.max(0,Math.min(1,(y-.22)/(h-.22)));return W*(.932+.105*Math.sin(pi*u*.82))};
 const topInner=(z,x)=>{const W=P(z,1),s=P(z,2),h=P(z,3),t=Math.min(1,Math.abs(x)/W);const pod=.255*Math.exp(-Math.pow((Math.abs(x)-.605)/.18,2)-Math.pow((z-1.67)/(z<1.67?.56:.19),2))*Math.max(0,1-Math.pow(Math.abs(x)/W,9));return h+(s-h)*Math.pow(t,3.8)+.014*Math.sin(pi*t)+pod};
 let nose,back,rearWing;
 if(!real){
 // Side lower panel is an arch-cut mesh (wheel openings really exist).
 // Sample arch endpoints densely to avoid sawtooth irregularities.
 for(let sx of [-1,1]){
  const m=panel('930 formed outer quarter / door '+sx,grid(200,24,(u,t)=>{const z=-1.98+3.99*u,low=sideLow(z),high=P(z,2),y=low+(high-low)*t;return [sx*sideX(z,y),y,z]},sx<0));
  if(!car.body)car.body=m;
  // Inner rounded wheelhouse lips track the actual arch radius without touching tire.
  for(let front of [true,false]){
   const zc=front?d.a:-(d.wb-d.a),R=d.R+.061,pts=[],rim=[];
   for(let j=0;j<=34;j++){const a=pi*j/34,z=zc+R*Math.cos(a),y=d.R+R*Math.sin(a),x=sideX(z,y);pts.push([sx*(x+.004),y,z]);rim.push([sx*(x-.027),y,z])}
   // Thin painted return, separate black liner inside; no overlay on tire.
   panel('930 rolled arch',grid(34,5,(u,t)=>{const a=pi*u,z=zc+R*Math.cos(a),y=d.R+R*Math.sin(a),x=sideX(z,y);return [sx*(x+.003-.035*t),y-.006*t,z]},sx>0));
   mesh(grid(34,5,(u,t)=>{const a=pi*u,z=zc+(R-.013*t)*Math.cos(a),y=d.R+(R-.013*t)*Math.sin(a),x=sideX(z,y);return [sx*(x-.033-.155*t),y,z]},sx<0),rubber,bg,'Inner wheelhouse return');
  }
  // Body-specific door seams and rubber sill trim.
  for(const z of [-.52,.62]){
   const pts=[];for(let i=0;i<=12;i++){const y=.255+(P(z,2)-.263)*i/12;pts.push([sx*(sideX(z,y)+.0015),y,z+.015*Math.sin(i/12*pi)])}tube(pts,.0032,satin,bg,12);
  }
  const sill=[];for(let i=0;i<=30;i++){const z=-.49+1.08*i/30;sill.push([sx*(sideX(z,.264)+.002),.264,z])}tube(sill,.011,rubber);
  const x=sx*(sideX(-.37,.717)+.01);box(.028,.035,.15,x,.715,-.37,satin);box(.036,.024,.104,x+sx*.004,.72,-.37,chrome);
 }
 // The old generic loft is completely removed. Real bonnet, rear deck and
 // raised fender crown are separate smooth panels forming a single shell.
 const top=(name,z0,z1,inner=()=>0)=>panel(name,grid(112,60,(u,t)=>{
  const z=z0+(z1-z0)*u,W=P(z,1),v=2*t-1,x=v*W*.988;return [x,topInner(z,x),z]}));
 car.porscheBonnet146=top('930 front luggage lid with raised wings',.70,2.06);
 // Two circular physical openings in the formed fenders. The rubber/chrome
 // rim covers the cut edge; no overlapping body surface across the lamp.
 {const g=car.porscheBonnet146.geometry,p=g.attributes.position,I=g.index.array,ids=[];
  for(let k=0;k<I.length;k+=3){let x=0,y=0,z=0;for(let j=0;j<3;j++){const h=I[k+j];x+=p.getX(h)/3;y+=p.getY(h)/3;z+=p.getZ(h)/3}
   const xx=Math.abs(x)-.602,dy=y-.755,dz=z-1.825,yy=.802*dy-.597*dz,zz=.597*dy+.802*dz;
   if(xx*xx+yy*yy<.141*.141&&zz>-.105&&z>1.55)continue;ids.push(I[k],I[k+1],I[k+2]);
  }g.setIndex(ids);g.computeVertexNormals();car.porscheBonnet146.userData.origNor=g.attributes.normal.array.slice()
 }

 panel('930 curved front scuttle under bonnet edge',grid(42,8,(u,t)=>{const x=(2*u-1)*.71,w=Math.abs(x)/.71,z=2.06+.071*t-.145*Math.pow(w,4)*t,y=topInner(2.06,x)*(1-t)+.541*t;return[x,y,z]}));
 // Between deck and windshield, open cabin centre (no opaque sheet through cabin).
 for(const sx of [-1,1]){
  panel('930 torso / shoulder '+sx,grid(64,15,(u,t)=>{const z=-1.49+2.19*u,W=P(z,1),i=.59+.05*Math.sin(pi*u),x=sx*(i+(W*.988-i)*t);return[x,topInner(z,x),z]},sx<0));
 }
 car.porscheDeck146=top('930 rear engine cover',-2.03,-1.47);
 panel('930 rear reflector body closing face',grid(44,14,(u,t)=>{const x=(2*u-1)*.76,w=Math.abs(x)/.76,z=-2.03-.11*t+.16*Math.pow(w,4)*t,y=topInner(-2.03,x)*(1-t)+.639*t;return[x,y,z]},true));
 car.body=car.deform[0];
 // Gently crowned front and rear bumper shells; only the removable aero
 // carries the extra TBK aperture/projector assembly.
 const face=(front,special)=>grid(44,14,(u,t)=>{
  const s=front?1:-1,x=(2*u-1)*(front?.745:.788),bottom=special?(front?.165:.185):.235,topY=front?.54:.64,y=bottom+(topY-bottom)*t,
   z=s*((front?2.135:2.141)-.16*Math.pow(Math.abs(x)/(front?.745:.788),4)-.045*Math.pow(2*t-1,2)+(special?(.041*Math.sin(pi*t)):0));return[x,y,z]
 },!front);
 car.bumperF=panel(kit?'TBK front bumper':'930 factory front bumper',face(true,kit),'bumper');car.bumperF.userData.end='f';
 car.bumperR=panel('930 rear impact bumper',face(false,false),'bumper');car.bumperR.userData.end='r';
 nose=car.bumperF;back=car.bumperR;
 const ftrim=box(1.34,.062,.025,0,.455,2.145,rubber,nose);ftrim.visible=!kit;
 const rt=box(1.40,.065,.028,0,.565,-2.14,rubber,back);
 const vent=mat('#080b0c',.8,.2);
 if(kit){
  // TBK opening with slanted end walls and physical mesh vanes; not a flat sticker.
  box(.91,.18,.033,0,.35,2.17,vent,nose);
  for(let k=0;k<8;k++)box(.008,.142,.017,-.405+k*.116,.35,2.191,gunmetal,nose);
  for(let k=0;k<4;k++)box(.89,.008,.018,0,.292+k*.039,2.192,satin,nose);
  for(const sx of [-1,1]){
   const g=new T.Group();g.position.set(sx*.566,.378,2.116);g.rotation.y=sx*.15;nose.add(g);
   ball(0,0,0,.149,.112,.021,rubber,g);torus(.078,.008,0,0,.026,chrome,g);ball(0,0,.022,.072,.072,.022,lens,g);ball(0,0,.039,.061,.061,.009,lampGlass,g);
   box(.18,.034,.023,0,-.139,.015,amber,g);
  }
  const lip=panel('TBK low front splitter',grid(42,8,(u,t)=>{const x=(2*u-1)*.753;return[x,.167+.025*Math.pow(Math.abs(x)/.753,3),1.87+.28*t-.12*Math.pow(Math.abs(x)/.753,4)]}),'porschePanel146');
  // Coupled to bumper so it does not stay hanging in space if bumper detaches.
  car.deform.splice(car.deform.indexOf(lip),1);lip.material=satin;nose.add(lip);
 }else{
  box(.52,.105,.02,0,.33,2.150,vent,nose);
  for(const sx of [-1,1])box(.25,.083,.025,sx*.525,.395,2.106,amber,nose)
 }
 for(const sx of [-1,1]){
  // Distinct early-930 rounded headlamps, integrated into fender cap.
  const g=new T.Group();g.position.set(sx*.602,.755,1.825);g.rotation.x=-.64;bg.add(g);
  ball(0,0,-.047,.159,.159,.045,bodyPaint,g);
  torus(.148,.010,0,0,.006,rubber,g);torus(.137,.007,0,0,.016,chrome,g);
  ball(0,0,.018,.13,.13,.021,lens,g);
  for(let k=-4;k<=4;k++){const x=k*.024,y=Math.sqrt(.124*.124-x*x);tube([[x,-y,.023],[x,0,.039],[x,y,.023]],.0018,chrome,g,8)}
  ball(0,0,.032,.132,.132,.012,lampGlass,g);
  // Rear wraparound red/amber assemblies and chrome edge strips.
  const t=new T.Group();t.position.set(sx*.54,.688,-2.087);t.rotation.y=pi-sx*.105;bg.add(t);
  box(.41,.14,.037,0,0,0,satin,t);box(.395,.121,.025,0,0,.022,red,t);
  box(.125,.112,.022,sx*-.132,0,.037,amber,t);box(.066,.082,.022,sx*.151,-.015,.038,reverse,t);
  box(.197,.029,.012,0,.021,.051,porscheRed,t);
  for(let k=0;k<12;k++)box(.006,.105,.007,-.183+k*.033,0,.043,red,t);
  // Black side accordion impact absorbers and rear bumper guards.
  for(let j=0;j<5;j++)box(.03,.16,.019,sx*(.757-.007*j),.40,1.933+j*.025,rubber,nose);
  box(.095,.21,.067,sx*.45,.45,-2.14,rubber,back);
 }
 box(.518,.115,.028,0,.687,-2.116,red);
 box(.31,.125,.02,0,.447,-2.174,satin,back);
 if(valance){
  const v=panel('930 unique rear lower valance',grid(34,11,(u,t)=>{const x=(2*u-1)*.68,y=.175+.065*t+.032*Math.pow(Math.abs(x)/.68,5);return[x,y,-2.079-.098*t+.105*Math.pow(Math.abs(x)/.68,4)]}),'porschePanel146');
  car.deform.splice(car.deform.indexOf(v),1);v.material=bodyPaint;back.add(v);
  // This is a period-correct painted valance, not modern racing diffuser fins.
 }
 // West Germany single left exit. The real mount is behind lower valance.
 car.exhaustPos=[new T.Vector3(-.54,.249,-2.197)];
 cyl(.056,.25,-.54,.249,-2.077,gunmetal,bg,'z');torus(.056,.006,-.54,.249,-2.201,chrome);
 const dk=mesh(new T.CircleGeometry(.050,24),new T.MeshBasicMaterial({color:0x030304}),bg);dk.rotation.y=pi;dk.position.set(-.54,.249,-2.19);
 if(car.flames?.[0])car.flames[0].position.copy(car.exhaustPos[0]);
 // 930 greenhouse. Curved laminated windshield and swept rear quarter,
 // roofs emerge from thick C pillars rather than rectangular black blocks.
 const roofRows=[[-1.50,.592,.858],[-1.25,.58,1.035],[-.98,.562,1.21],[-.70,.553,1.292],[-.42,.552,1.304],[-.12,.552,1.303],[.11,.548,1.282],[.27,.546,1.218],[.46,.564,1.05],[.70,.602,.821]];
 const RW=z=>interpP(roofRows,z,1),RY=z=>interpP(roofRows,z,2);
 const rail=(z,t)=>{const x=(2*t-1)*RW(z);return[x,RY(z)-.055*Math.pow(Math.abs(x)/RW(z),2),z+.035*Math.pow(Math.abs(x)/RW(z),2)]};
 car.cabin=panel('930 roof panel',grid(44,32,(u,t)=>rail(-.87+1.13*u,t)));
 const pane=(name,z0,z1)=>{const o=mesh(grid(33,32,(u,t)=>rail(z0+(z1-z0)*u,t)),glass,bg,name);o.renderOrder=3;return o};
 pane('930 curved front windshield',.26,.70);pane('930 sloped rear window',-1.5,-.87);
 for(const sx of [-1,1]){
  const edge=(z,t)=>{const base=.83-.018*(z>.45?(z-.45)/.25:0),w=.615+(RW(z)-.615)*t,top=RY(z)-.052;return[sx*w,base+(top-base)*t,z+.035*t]};
  mesh(grid(30,13,(u,t)=>edge(-.44+1.073*u,t)),glass,bg,'930 main side glass').renderOrder=3;
  const quarter=mesh(grid(26,12,(u,t)=>edge(-1.43+.97*u,t)),glass,bg,'930 rear quarter pane');quarter.renderOrder=3;
  // A-pillar / C-pillar and opening seals in body paint.
  const frontR=[],rearR=[],topR=[],belt=[];
  for(let i=0;i<=22;i++){
   const k=i/22;frontR.push([sx*RW(.26+.44*k),RY(.26+.44*k)-.047,.26+.44*k+.035]);rearR.push([sx*RW(-1.50+.63*k),RY(-1.50+.63*k)-.047,-1.50+.63*k+.035]);
   const z=-.87+1.13*k;topR.push([sx*RW(z),RY(z)-.048,z+.035]);belt.push([sx*.618,.826,-1.44+2.1*k]);
  }
  tube(frontR,.026,bodyPaint);tube(rearR,.036,bodyPaint);tube(topR,.024,bodyPaint);tube(belt,.012,rubber);
  tube([edge(-.445,0),edge(-.445,1)],.014,satin);
  // Yoshida NACA duct in lieu of one quarter window.
  if(kit&&sx===1){const duct=grid(19,12,(u,t)=>{const z=-.49-.55*u,q=.51+(t-.5)*(.08+.60*u),a=edge(z,q);a[0]+=.007;return a});mesh(duct,satin,bg,'Yoshida NACA intake');const intake=grid(12,9,(u,t)=>{const z=-.94-.09*u,a=edge(z,.24+.53*t);a[0]+=.011;return a});mesh(intake,vent,bg,'NACA throat')}
  const mG=new T.Group();bg.add(mG);mG.position.set(sx*.755,.85,.49);
  tube([[sx*-.075,-.021,0],[sx*.03,.005,0]],.031,bodyPaint,mG,5);
  ball(sx*.045,.016,.005,kit?.119:.102,.057,.085,bodyPaint,mG);
  const mm=ball(sx*.045,.016,-.053,kit?.103:.09,.047,.013,chrome,mG);mm.name='930 polished mirror glass';
 }
 // Original 930 Turbo whale tail / tea tray, removable as one rear assembly.
 rearWing=new T.Group();rearWing.name='930 Yoshida exclusive whale tail';bg.add(rearWing);car.porscheWing146=rearWing;
 if(tail){
  const span=.724;
  mesh(grid(42,14,(u,t)=>{const x=(2*u-1)*.605,w=Math.abs(x)/.605,z=-1.52-.40*t+.02*w*w,y=topInner(-1.55-.36*t,x)+.018+.046*t;return[x,y,z]}),bodyPaint,rearWing,'930 molded spoiler pedestal');
  mesh(grid(42,9,(u,t)=>{const x=(2*u-1)*.692,w=Math.abs(x)/.692;return[x,.786+.124*t+.025*w*w,-1.90-.03*t+.05*w*w]}),bodyPaint,rearWing,'930 rear molded wing support');
  for(const sx of [-1,1])mesh(grid(18,9,(u,t)=>{const z=-1.48-.43*u;return[sx*(.58+.14*t),topInner(z,sx*.58)+.014+(.826+.109*u+.09*Math.sin(pi*u)-topInner(z,sx*.58))*t,z]}),bodyPaint,rearWing,'930 molded spoiler side');
  const g=grid(48,22,(u,t)=>{const x=(2*u-1)*span,w=Math.abs(x)/span,z=-1.36-.61*t+.03*w*w,y=.826+.109*t+.09*Math.sin(pi*t)+.028*w*w;return[x,y,z]});mesh(g,bodyPaint,rearWing,'Tail painted upper plane');
  mesh(grid(48,13,(u,t)=>{const x=(2*u-1)*span,w=Math.abs(x)/span;return[x,.886+.042*t+.032*w*w,-1.96-.10*t+.03*w*w]}),rubber,rearWing,'Rubber trailing edge');
  for(const sx of [-1,1]){
   const pts=[];for(let k=0;k<=20;k++){const t=k/20;pts.push([sx*span,.826+.109*t+.09*Math.sin(pi*t)+.028,-1.36-.61*t+.03])}tube(pts,.028,rubber,rearWing,20);
  }
  for(let k=0;k<14;k++)box(.88,.017,.024,0,.945,-1.47-k*.022,satin,rearWing)
 }else{
  for(let k=0;k<12;k++)box(.73,.014,.025,0,.796,-1.54-k*.027,satin,bg);
 }
 }
 // Create empty assembly roots for the authored V149 replacement. Avoid
 // allocating the superseded cockpit/engine geometry before immediately discarding it.
 if(real&&typeof porscheCabin149==='function'&&typeof porscheMechanical149==='function'){
   for(const [key,name] of [['porscheCabin146','930 cabin assembly'],['porscheUnder146','930 underbody assembly'],['porscheEngine146','930 engine bay']]){const g=new T.Group();g.name=name;bg.add(g);car[key]=g}
   car.porscheEngine146.visible=false;car.porsche146={kit,tail,valance};return car;
 }
 // Native interior, permanently in actual shell; driver LHD.
 const inner=new T.Group();inner.name='930 original-style cabin';bg.add(inner);car.porscheCabin146=inner;
 const burg=mat('#47272a',.78), dark=mat('#151719',.83), flax=mat('#dedbd4',.92), leather=mat('#d5d2cb',.87), beltM=mat('#254e89',.75);
 box(1.26,.05,1.98,0,.29,-.28,dark,inner);
 box(1.21,.21,.12,0,.40,-1.26,burg,inner);box(1.20,.04,.68,0,.67,-1.1,burg,inner);
 box(.19,.21,1.23,0,.42,-.18,dark,inner);
 // Padded dash, five period round instruments across top, driver left.
 ball(0,.762,.425,.61,.112,.235,dark,inner);
 box(1.16,.141,.205,0,.707,.407,burg,inner);
 const dash=new T.Group();dash.position.set(-.34,.79,.289);inner.add(dash);
 for(const [px,r] of [[77,53],[205,64],[381,100],[568,82],[704,53]])torus(r*.000715,.0025,-(px-384)*.57/768,0,0,gunmetal,dash);
 // Canvas gauge cluster kept independently updated by porsche-specific hook.
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=256;car.clCtx=canvas.getContext('2d');const ct=new T.CanvasTexture(canvas);ct.encoding=T.sRGBEncoding;car.clTex=ct;car.cluster114='p930';
 const cm=new T.MeshBasicMaterial({map:ct,side:T.DoubleSide});const cl=mesh(new T.PlaneGeometry(.57,.181),cm,inner,'930 instrument face');cl.position.set(-.34,.79,.292);cl.rotation.y=pi;
 for(let k=0;k<8;k++)box(.021,.016,.014,.14+k*.046,.685,.294,chrome,inner);
 box(.19,.065,.025,.235,.771,.316,satin,inner);
 const sw=new T.Group();sw.position.set(-.365,.734,.04);sw.rotation.x=-.30;inner.add(sw);car.sw=sw;
 torus(.166,.014,0,0,0,dark,sw);box(.246,.031,.023,0,-.01,0,gunmetal,sw);box(.026,.15,.02,0,-.066,0,gunmetal,sw);ball(0,0,-.013,.051,.041,.018,dark,sw);
 for(const sx of [-1,1]){
  const x=sx*.34;
  // Fixed-back racing buckets, pale perforated centre cushions, side bolsters.
  box(.36,.085,.38,x,.405,-.29,burg,inner);ball(x,.455,-.27,.164,.035,.15,flax,inner);
  const seat=new T.Group();seat.position.set(x,.47,-.50);seat.rotation.x=-.18;inner.add(seat);
  ball(0,.245,0,.183,.29,.082,leather,seat);ball(0,.22,.07,.131,.235,.029,flax,seat);
  ball(0,.49,-.018,.133,.125,.065,flax,seat);box(.13,.027,.077,0,.46,.03,dark,seat);
  ball(-.145,.24,.055,.046,.255,.075,leather,seat);ball(.145,.24,.055,.046,.255,.075,leather,seat);
  for(const j of [-1,1])box(.045,.35,.012,j*.067,.28,.112,beltM,seat);
  box(.042,.29,.86,sx*.592,.58,-.06,dark,inner);box(.024,.068,.692,sx*.564,.67,-.05,burg,inner);
  tube([[sx*.542,.57,-.27],[sx*.542,.60,-.20],[sx*.542,.60,.06]],.017,satin,inner,9);
  // Lower padded roll bar around cabin, away from line of sight.
  tube([[sx*.57,.36,-.87],[sx*.49,1.075,-.71],[sx*.42,1.143,-.60]],.025,dark,inner,12);
 }
 tube([[-.42,1.143,-.60],[0,1.157,-.6],[.42,1.143,-.60]],.026,dark,inner);
 tube([[-.53,.39,-1.08],[.46,1.068,-.72]],.018,gunmetal,inner,8);
 tube([[0,.49,.21],[0,.66,.20]],.014,chrome,inner,7);ball(0,.67,.2,.031,.034,.03,dark,inner);
 // Rear mounted air-cooled flat-six. No front engine dummy.
 // Pressed luggage floor, central tunnel, rear powertrain casing and
 // suspension arm geometry visible from the ground rather than emptiness.
 const under=new T.Group();under.name='930 lower pressed chassis and suspension';bg.add(under);car.porscheUnder146=under;
 box(1.13,.052,2.32,0,.225,.11,gunmetal,under);
 box(.75,.041,.88,0,.204,1.53,gunmetal,under);
 box(.91,.042,.60,0,.207,-1.44,gunmetal,under);
 box(.34,.10,.6,0,.277,-1.31,gunmetal,under);
 ball(0,.29,-.92,.17,.126,.18,gunmetal,under);
 for(const sx of [-1,1]){
  const rear=d.wb-d.a;
  tube([[sx*.11,.30,-rear],[sx*.43,.30,-rear],[sx*(d.tw/2-.078),d.R,-rear]],.024,chrome,under,12);
  for(const zc of [d.a,-rear]){
   tube([[sx*.26,.23,zc-.17],[sx*(d.tw/2-.08),d.R-.043,zc],[sx*.31,.22,zc+.21]],.022,gunmetal,under,12);
   tube([[sx*.48,.52,zc],[sx*(d.tw/2-.09),d.R,zc]],.026,satin,under,8);
  }
  tube([[sx*.17,.26,d.a-.10],[sx*(d.tw/2-.08),d.R,d.a]],.014,chrome,under,9)
 }
 const engine=new T.Group();engine.name='930 air-cooled rear engine bay';bg.add(engine);car.porscheEngine146=engine;
 box(1.13,.052,.57,0,.25,-1.65,gunmetal,engine);
 box(.37,.34,.48,0,.463,-1.68,gunmetal,engine);
 for(const sx of [-1,1]){
  for(let k=0;k<3;k++){
   const zz=-1.48-.16*k;box(.255,.157,.142,sx*.271,.50,zz,gunmetal,engine);
   for(let j=0;j<6;j++)box(.268,.008,.144,sx*.271,.437+j*.026,zz,chrome,engine);
   tube([[sx*.31,.46,zz],[sx*.4,.335,zz-.025],[sx*.28,.29,-1.98]],.023,chrome,engine,10);
  }
  box(.125,.13,.49,sx*.418,.55,-1.69,gunmetal,engine)
 }
 torus(.125,.012,0,.55,-1.968,chrome,engine);
 for(let k=0;k<11;k++){const a=k*2*pi/11;box(.023,.10,.018,.062*Math.sin(a),.55+.062*Math.cos(a),-1.974,gunmetal,engine,-a)}
 box(.74,.08,.28,0,.72,-1.76,gunmetal,engine);
 for(let k=0;k<22;k++)box(.016,.09,.28,-.35+k*.033,.725,-1.76,chrome,engine);
 tube([[.35,.74,-1.73],[.45,.68,-1.88],[.31,.53,-1.97]],.052,gunmetal,engine);
 tube([[-.35,.74,-1.73],[-.44,.68,-1.67],[-.31,.53,-1.55]],.048,satin,engine);
 engine.visible=false; // shown when cover raised in rear engine inspection
 if(!real)car.porscheEngineView146=on=>{engine.visible=!!on;const a=on?.92:0,h=new T.Vector3(0,.847,-1.47),dv=h.clone().applyAxisAngle(new T.Vector3(1,0,0),a);h.sub(dv);for(const n of [car.porscheDeck146,rearWing]){n.visible=true;n.rotation.x=a;n.position.copy(h)}};
 // Gold rank is explicitly fictional in this private homage. Do not copy
 // an official Mid Night logo asset. Diagonal text both above exhaust and nose.
 if(!real){
  const c=document.createElement('canvas');c.width=512;c.height=100;const ctx=c.getContext('2d');ctx.clearRect(0,0,512,100);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='italic 700 74px Arial';ctx.fillStyle='#d9ad53';ctx.fillText('Mid Night',256,50);
  const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;const decal=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,side:T.DoubleSide});
  for(const [x,y,z,rotZ,rotY] of [[-.49,.604,-2.168,-.16,pi],[.42,.554,2.12,-.15,0]]){const o=mesh(new T.PlaneGeometry(.26,.052),decal,bg,'Gold Mid Night decal');o.position.set(x,y,z);o.rotation.y=rotY;o.rotation.z=rotZ;o.renderOrder=4}
 }
 car.cabin114={eye:new T.Vector3(-.35,1.095,-.375),lower:.82,upper:1.30};car.eyeY=1.095;car.eyeZ=-.375;car.cockpitZ=-.375;car.clT=0;drawPorscheCluster146(car);
 // Compatibility: headlamps point from the actual curved headlamp assembly.
 car.spots.forEach((s,i)=>s.position.set(i? .602:-.602,.755,1.825));
 if(car.bfLight)car.bfLight.position.set(-.54,.27,-2.22);
 // Use original factory shell as chassis. The installed independent aero
 // can be individually removed without affecting stock geometry.
 car.porsche146={kit,tail,valance};
 if(!real){porscheBatch146(bg,[...car.deform,rearWing,engine,inner,under,car.inter]);porscheBatch146(nose,[]);porscheBatch146(back,[]);porscheBatch146(rearWing,[])}porscheBatch146(under,[]);porscheBatch146(engine,[]);porscheBatch146(inner,[sw,cl]);porscheBatch146(sw,[]);
 return car;
}
// In the common car paint path, porschePanel146 is painted uniformly rather
// than the generic body shader's artificial dark nose. Geometry carries meta
// and vertex colour attributes, original positions and actual damage buffers.

function drawPorscheCluster146(car,speed=0,rpm=0,temp=.5,boost=0){
 if(car.drawCluster149){car.drawCluster149(speed,rpm,temp,boost);return}const c=car.clCtx;if(!c)return;
 c.clearRect(0,0,768,256);c.fillStyle='#141719';c.fillRect(0,0,768,256);
 const dials=[[77,53,.71,1,'FUEL'],[205,64,temp,1,'OIL TEMP'],[381,100,rpm/1000,8,'x1000 r/min'],[568,82,speed,340,'km/h'],[704,53,boost,1,'BOOST']];
 for(const [x,r,v,maximum,label] of dials){
  const y=128;c.fillStyle='#242729';c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();c.fillStyle='#090b0d';c.beginPath();c.arc(x,y,r-5,0,2*Math.PI);c.fill();
  const ticks=label==='km/h'?17:label==='x1000 r/min'?8:4;
  for(let i=0;i<=ticks*4;i++){const f=i/(ticks*4),a=.76*Math.PI+1.48*Math.PI*f,big=i%4===0,cx=Math.cos(a),sy=Math.sin(a);
   c.strokeStyle=label==='x1000 r/min'&&f>.78?'#dc583b':'#e7e2d6';c.lineWidth=big?2.3:1.15;c.beginPath();c.moveTo(x+cx*(r-8),y+sy*(r-8));c.lineTo(x+cx*(r-(big?18:13)),y+sy*(r-(big?18:13)));c.stroke();
   if(big&&r>58){c.font='12px Arial';c.fillStyle='#e7e2d6';c.textAlign='center';c.textBaseline='middle';c.fillText(String(Math.round(maximum*f)),x+cx*(r-30),y+sy*(r-30))}
  }
  c.font='10px Arial';c.fillStyle='#e7e2d6';c.textAlign='center';c.fillText(label,x,y+r*.42);
  const a=.76*Math.PI+1.48*Math.PI*Math.max(0,Math.min(1,v/maximum));c.strokeStyle='#e15a33';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+(r-14)*Math.cos(a),y+(r-14)*Math.sin(a));c.stroke();c.fillStyle='#aeada4';c.beginPath();c.arc(x,y,4,0,2*Math.PI);c.fill()
 }
 car.clTex.needsUpdate=true;
}


// Combine static details with matching material and render order into indexed
// meshes. No vertex decimation: the exact original detail stays visible.
function porscheBatch146(parent,excluded){
 const T=THREE,skip=new Set(excluded),groups=new Map();
 parent.updateWorldMatrix(true,true);const inv=parent.matrixWorld.clone().invert();
 function take(o){
  if(skip.has(o)||!o.visible)return;
  if(o.isMesh&&o.geometry?.attributes.position&&!o.children.length&&!Array.isArray(o.material)&&!o.material.transparent){
   const key=o.material.uuid+':'+o.renderOrder+':'+o.castShadow;
   if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o);
  }else for(const c of [...o.children])take(c);
 }
 for(const o of [...parent.children])take(o);
 for(const a of groups.values()){
  if(a.length<2)continue;
  const P=[],N=[],UV=[],I=[];let off=0;
  for(const o of a){
   const g=o.geometry,pp=g.attributes.position,nn=g.attributes.normal,uu=g.attributes.uv,v=new T.Vector3(),n=new T.Vector3(),m=inv.clone().multiply(o.matrixWorld),nm=new T.Matrix3().getNormalMatrix(m);
   for(let j=0;j<pp.count;j++){v.fromBufferAttribute(pp,j).applyMatrix4(m);if(nn)n.fromBufferAttribute(nn,j).applyMatrix3(nm).normalize();else n.set(0,1,0);P.push(...v.toArray());N.push(...n.toArray());UV.push(uu?uu.getX(j):0,uu?uu.getY(j):0)}
   if(g.index){for(let j=0;j<g.index.count;j++)I.push(off+g.index.getX(j))}else for(let j=0;j<pp.count;j++)I.push(off+j);
   off+=pp.count;
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('normal',new T.Float32BufferAttribute(N,3));geo.setAttribute('uv',new T.Float32BufferAttribute(UV,2));geo.setIndex(I);geo.computeBoundingSphere();
  const o=new T.Mesh(geo,a[0].material);o.name='930 merged exact detail: '+(a[0].name||'hardware');o.castShadow=a[0].castShadow;o.receiveShadow=a[0].receiveShadow;o.renderOrder=a[0].renderOrder;parent.add(o);
  for(const m of a){m.parent?.remove(m);m.geometry.dispose()}
 }
}
