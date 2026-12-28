// Drift King: individually fitted, LHD 1979 930 Yoshida-inspired cockpit.
// Original geometry, not an extracted commercial interior. Metres; +Z forward.
function porscheCabin149(car,d,cust){
 const T=THREE,U=Math.PI*2,pi=Math.PI,inner=car.porscheCabin146;
 if(!inner||!car.porsche148)return;
 // The source is mostly exterior with some old cockpit blocking surfaces in trim__11.
 // Subtract only the enclosed cockpit volume (triangle clipping, no visible
 // exterior mesh alteration). Keep the original cowl and windshield sealing lip.
 car.bodyG.traverse(o=>{
  if(!o.isMesh||o.name!=='trim__11')return;
  const g=o.geometry,pp=g.attributes.position,nn=g.attributes.normal,uv=g.attributes.uv,idx=g.index;
  const planes=[q=>.602-q[0],q=>.602+q[0],q=>q[1]-.35,q=>.89-q[1],q=>q[2]+1.02,q=>.790-q[2]-.26*q[0],q=>.790-q[2]+.26*q[0]];
  const cut=(poly,f,inside)=>{const a=[];for(let i=0;i<poly.length;i++){let p=poly[i],q=poly[(i+1)%poly.length],fp=f(p),fq=f(q),ip=inside?fp>=0:fp<0,iq=inside?fq>=0:fq<0;if(ip)a.push(p);if(ip!==iq){const t=fp/(fp-fq);a.push(p.map((x,k)=>x+(q[k]-x)*t))}}return a};
  const P=[],N=[],UV=[],emit=p=>{for(let i=1;i+1<p.length;i++)for(const a of [p[0],p[i],p[i+1]]){P.push(...a.slice(0,3));N.push(...a.slice(3,6));UV.push(...a.slice(6,8))}};
  const get=i=>[pp.getX(i),pp.getY(i),pp.getZ(i),nn.getX(i),nn.getY(i),nn.getZ(i),uv.getX(i),uv.getY(i)];
  for(let i=0;i<(idx?.count||pp.count);i+=3){let poly=[0,1,2].map(k=>get(idx?idx.getX(i+k):i+k));for(const f of planes){if(poly.length<3)break;emit(cut(poly,f,false));poly=cut(poly,f,true)}}
  const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(P,3));h.setAttribute('normal',new T.Float32BufferAttribute(N,3));h.setAttribute('uv',new T.Float32BufferAttribute(UV,2));h.normalizeNormals();h.computeBoundingSphere();o.geometry=h;g.dispose();
 });
 const oldMats=new Set();inner.traverse(o=>{if(o.isMesh){o.geometry.dispose();oldMats.add(o.material)}});inner.clear();for(const m of oldMats)m.dispose();car.clTex?.dispose();inner.name='930 1979 bespoke full cockpit';car.porscheCabin149=inner;
 const mat=(color,r=.83,metalness=0)=>new T.MeshStandardMaterial({color:C(color),roughness:r,metalness,side:T.DoubleSide,envMap:dynEnvRT.texture,envMapIntensity:.35});
 const black=mat('#202124',.83),rubber=mat('#0e1012'),vinyl=mat('#29272a',.72),carpet=mat('#222124',.97),burg=mat('#4b282f',.82),burgTrim=mat('#5a3037',.76),white=mat('#ddd8ce',.78),ivory=mat('#c9c4ba',.93),blue=mat('#1f4b94',.72),blueEdge=mat('#3f72c1'),steel=mat('#717678',.45,.65),chrome=mat('#b6b9b6',.32,.82),anod=mat('#3d4244',.58,.5),glass=mat('#242729',.31,.45),stitch=mat('#92888b'),warm=mat('#d7d2c7');
 // Original tiled material patterns: low-contrast pebble grain, wool loop
 // carpet and punched leather (no additional texture download, no alpha holes).
 // Reuse a single monochrome map for colour and roughness. UV's remain
 // independent across each trim panel even after the existing mesh batching.
 const finish151=(kind,repeat)=>{const n=128,a=new Uint8Array(n*n*4),hash=(x,y)=>{let h=Math.imul(x+37,374761393)+Math.imul(y+71,668265263);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const f=hash(x,y),cell=hash(x>>2,y>>2),u=x%8-3.5,v=y%8-3.5;
   let c=kind==='grain'?225+18*f+10*cell:kind==='carpet'?190+40*f+18*(Math.sin(x*2.7+y*.8)*.5+.5):kind==='perforated'?235+13*f-69*Math.exp(-(u*u+v*v)*.7):220+25*f+9*(Math.sin(x*Math.PI/2)*Math.cos(y*Math.PI/2)*.5+.5);
   const i=(y*n+x)*4;a[i]=a[i+1]=a[i+2]=Math.min(255,c);a[i+3]=255}
  const tex=new T.DataTexture(a,n,n,T.RGBAFormat,T.UnsignedByteType);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(repeat,repeat);tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.anisotropy=4;tex.needsUpdate=true;return tex};
 const grain151=finish151('grain',6),wool151=finish151('carpet',7),punch151=finish151('perforated',2),fabric151=finish151('fabric',4);
 for(const m of [vinyl,burg,black,burgTrim])m.map=grain151;
 carpet.map=wool151;ivory.map=punch151;blue.map=fabric151;
 const perforated151=mat('#391d25',.95);perforated151.map=punch151;
 const seam151=mat('#26171a',.91),silver151=mat('#949597',.57,.57),red151=mat('#b42c24',.78),display151=mat('#3f5147',.65);
 const mesh=(g,m,p=inner,n='')=>{let o=new T.Mesh(g,m);o.name='930 '+n;o.receiveShadow=true;p.add(o);return o};
 const grp=(n,p=inner)=>{const o=new T.Group();o.name='930 '+n;p.add(o);return o};
 const box=(w,h,l,x,y,z,m,p=inner,n='detail')=>{const o=mesh(new T.BoxGeometry(w,h,l),m,p,n);o.position.set(x,y,z);return o};
 const ball=(x,y,z,rx,ry,rz,m,p=inner,n='padding')=>{const o=mesh(new T.SphereGeometry(1,16,10),m,p,n);o.position.set(x,y,z);o.scale.set(rx,ry,rz);return o};
 const tube=(pts,r,m,p=inner,n='tube',steps=16)=>{const cr=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)));return mesh(new T.TubeGeometry(cr,steps,r,8,false),m,p,n)};
 const rod=(a,b,r,m,p=inner,n='rod')=>{let aa=new T.Vector3(...a),bb=new T.Vector3(...b),delta=bb.clone().sub(aa);const o=mesh(new T.CylinderGeometry(r,r,delta.length(),10,1),m,p,n);o.position.copy(aa.add(bb).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return o};
 const ring=(r,th,x,y,z,m,p=inner,n='bezel')=>{const o=mesh(new T.TorusGeometry(r,th,7,40),m,p,n);o.position.set(x,y,z);return o};
 const grid=(nu,nv,fn,m,p=inner,n='surface')=>{const a=[],uv=[],ii=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const v=fn(i/nu,j/nv);a.push(...v);uv.push(i/nu,j/nv)}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const k=i*(nv+1)+j,q=k+nv+1;ii.push(k,k+1,q,k+1,q+1,q)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ii);g.computeVertexNormals();return mesh(g,m,p,n)};
 // Low profile rounded rectangle: the radius is in real metres, rather
 // than stretching a cube; modelled lip catches highlights at oblique angles.
 const roundedShape151=(w,h,r)=>{const a=w/2,b=h/2,t=Math.min(r,a,b),s=new T.Shape();s.moveTo(-a+t,-b);s.lineTo(a-t,-b);s.quadraticCurveTo(a,-b,a,-b+t);s.lineTo(a,b-t);s.quadraticCurveTo(a,b,a-t,b);s.lineTo(-a+t,b);s.quadraticCurveTo(-a,b,-a,b-t);s.lineTo(-a,-b+t);s.quadraticCurveTo(-a,-b,-a+t,-b);s.closePath();return s};
 const rounded151=(w,h,depth,r,x,y,z,m,p=inner,n='moulded trim')=>{const shape=roundedShape151(w,h,r),geo=new T.ExtrudeGeometry(shape,{depth,steps:1,bevelEnabled:false,curveSegments:5});geo.translate(0,0,-depth/2);const uv=geo.attributes.uv,v=geo.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,v.getX(i)/w+.5,v.getY(i)/h+.5);const o=mesh(geo,m,p,n);o.position.set(x,y,z);return o};
 const bezel151=(w,h,r,th,x,y,z,m,p=inner,n='rounded lip')=>{const a=roundedShape151(w,h,r),b=roundedShape151(w-th*2,h-th*2,Math.max(.001,r-th));a.holes.push(new T.Path(b.getPoints(8).reverse()));const o=mesh(new T.ShapeGeometry(a,6),m,p,n);o.position.set(x,y,z);return o};
 const staticG=grp('trim, dash and carpet');
 // Tunnel and bulkheads close wheel wells from inside; curved sections stay within actual 930 shell.
 grid(16,18,(u,v)=>{const z=-.73+1.36*v,h=.457+.108*Math.max(0,Math.min(1,(z+.63)/.16));return[(2*u-1)*h,.305,z]},carpet,staticG,'floor carpet fitted around wheelhouse');box(.18,.12,1.19,0,.354,-.04,carpet,staticG,'covered transmission tunnel');
 grid(20,12,(u,v)=>{const y=.316+v*.45,h=.457+.103*Math.max(0,Math.min(1,(y-.66)/.105)),x=(2*u-1)*h,z=-.74-.21*Math.sin(v*pi*.5)+.12*Math.pow(Math.abs(x)/.56,2);return[x,y,z]},carpet,staticG,'rear pressed bulkhead and carpet');
 grid(24,12,(u,v)=>{const x=(u-.5)*1.06,z=-.89-v*.23,y=.756+.023*v-.013*(x/.53)**2;return[x,y,z]},carpet,staticG,'rear carpeted parcel shelf');
 for(const sx of [-1,1]){
  // Inner wheel-house cover: custom varying profile follows floor and rear bench, not a flat wall.
  grid(18,12,(u,v)=>{const z=-1.05+u*.44,y=.31+v*(.34+.08*Math.sin(u*pi)),x=sx*(.456-.090*Math.sin(v*pi*.83)*Math.sin(u*pi));return[x,y,z]},burg,staticG,'covered rear wheelhouse');
  box(.08,.035,1.02,sx*.525,.33,.02,vinyl,staticG,'inner sill trim');
  box(.34,.012,.37,sx*.335,.32,.115,rubber,staticG,'ribbed footwell mat');for(let k=0;k<15;k++)box(.325,.004,.008,sx*.335,.329,-.05+.021*k,vinyl,staticG,'floor mat rib');
 }
 // Curved front dash fitted under lower scanned windshield, not a detached rectangular pod.
 grid(40,18,(u,v)=>{const x=(u-.5)*1.16,f=Math.pow(Math.abs(x)/.58,2),z=.265+.539*v-.182*f*v,y=.803+.022*Math.sin(pi*v)-.020*f+.038*v;return[x,y,z]},black,staticG,'moulded padded dash cap');
 grid(40,8,(u,v)=>{const x=(u-.5)*1.16,f=Math.pow(Math.abs(x)/.58,2),y=.68+v*(.125-.020*f),z=.275+.012*f-.027*Math.sin(v*pi);return[x,y,z]},vinyl,staticG,'rolled padded dash front');
 grid(34,8,(u,v)=>{const x=(u-.5)*1.14,f=Math.pow(Math.abs(x)/.57,2);return[x,.68+.026*v,.278+.23*v-.05*f]},black,staticG,'dash underside');
 // Instrument binnacle: three larger and two smaller separate round VDO-inspired gauges.
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256;car.clCtx=canvas.getContext('2d');const tex=new T.CanvasTexture(canvas);tex.encoding=T.sRGBEncoding;tex.anisotropy=4;car.clTex=tex;car.cluster114='p930';
 const dialMat=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide});
 // +Z is forward, camera right is -X: driver side is +X for this LHD Porsche.
 const dials=[[.552,.048],[.445,.057],[.326,.067],[.191,.062],[.073,.046]];
 const brow=x=>.810+.072*Math.exp(-Math.pow((x-.325)/.268,4));
 grid(42,9,(u,v)=>{const x=.026+.575*u;return[x,.712+(brow(x)-.712)*v,.251+.013*Math.sin(v*pi*.5)]},black,staticG,'continuous padded instrument binnacle fascia');
 grid(42,12,(u,v)=>{const x=.026+.575*u,f=(x/.58)**2;return[x,brow(x)*(1-v)+(.817-.020*f)*v,.264+.160*v]},black,staticG,'instrument brow blending into dash');
 for(let k=0;k<5;k++){
  let [x,r]=dials[k],y=.79+(k===2?.014:0),z=.248;
  const bevel=ring(r+.002,.005,x,y,z-.012,anod,staticG,'rolled gauge bezel');
  ring(r-.005,.0015,x,y,z-.017,steel,staticG,'inner bezel lip');
  const g=new T.CircleGeometry(r-.004,48),uv=g.attributes.uv;for(let i=0;i<uv.count;i++){const u=uv.getX(i),v=uv.getY(i);uv.setXY(i,(k+.08+.84*u)/5,.08+.84*v)}
  const disc=mesh(g,dialMat,inner,'individual working gauge '+k);disc.rotation.y=pi;disc.position.set(x,y,z-.018);
 }
 // Period 930/959-inspired black VDO faces. The real Turbo has paired
 // oil/fuel instruments left, tachometer with boost inset, speedo and clock.
 // Preserve the game's live values, with 350 km/h Yoshida speedometer.
 car.drawCluster149=(speed=0,rpm=0,temp=.50,boost=0)=>{
  const c=car.clCtx,W=1024,H=256,w=W/5;c.clearRect(0,0,W,H);c.fillStyle='#0c0d0e';c.fillRect(0,0,W,H);c.textAlign='center';c.textBaseline='middle';
  const arc=(x,y,r,a,b,col,l)=>{c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.arc(x,y,r,a,b);c.stroke()};
  const txt=(x,y,v,size=13,col='#e9e5d7')=>{c.font=size+'px Arial';c.fillStyle=col;c.fillText(v,x,y)};
  const line=(x,y,a,r0,r1,col,l)=>{c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.stroke()};
  const map=(v,a,b)=>a+(b-a)*Math.max(0,Math.min(1,v));
  const needle=(x,y,a,r=55)=>{line(x,y,a,-8,r,'#e56a42',3.3);c.beginPath();c.arc(x,y,5.2,0,U);c.fillStyle='#343638';c.fill()};
  for(let k=0;k<5;k++){const x=(k+.5)*w,y=128;
   c.fillStyle='#111315';c.beginPath();c.arc(x,y,85,0,U);c.fill();arc(x,y,82,0,U,'#393c3f',1.8);
   if(k===2||k===3){const rpmDial=k===2,max=rpmDial?8:350,step=rpmDial?8:14,a0=.72*pi,a1=2.28*pi;
    if(rpmDial)arc(x,y,76,map(7.05/8,a0,a1),a1,'#ae3025',5);
    for(let n=0;n<=step*5;n++){let f=n/(step*5),a=map(f,a0,a1),big=n%5===0;line(x,y,a,big?65:73,78,'#d7d4cb',big?2.3:.85);if(big&&(rpmDial||n%10===0||n===step*5))txt(x+Math.cos(a)*53,y+Math.sin(a)*53,String(Math.round(max*f)),rpmDial?14:12)}
    txt(x,y+21,rpmDial?'1/min x 1000':'km/h',10);
    if(rpmDial){const cy=y+44;arc(x,cy,20,pi,U,'#d0ccc0',1.3);for(let n=0;n<5;n++)line(x,cy,pi+n*pi/4,15,20,'#d0ccc0',1);txt(x,cy+8,'bar',8);needle(x,cy,map(boost,pi,U),17)}
    else{c.fillStyle='#303134';c.fillRect(x-25,y+41,50,12);txt(x,y+47,'093079',10);c.fillStyle='#25282a';c.fillRect(x-17,y+57,34,11);txt(x,y+63,'012.4',9)}
    needle(x,y,map((rpmDial?rpm/1000:speed)/max,a0,a1),64);
   }else if(k===4){for(let n=0;n<60;n++){const a=n*U/60-pi/2;line(x,y,a,n%5===0?66:76,79,'#d6d4c8',n%5===0?2:1);if(n%15===0)txt(x+Math.cos(a)*55,y+Math.sin(a)*55,n===0?'12':String(n/5),14)}txt(x,y+34,'Quartz',10);needle(x,y,-pi/2+pi/2,44);needle(x,y,-pi/2+pi/6,63)}
   else{const entries=k===0?[[.72,'TANK','R','1/1'],[.68,'OEL','MIN','MAX']]:[[temp,'°C','60','150'],[Math.min(1,.22+rpm/9000),'bar','0','5']];for(let q=0;q<2;q++){const cy=y+(q?36:-33),d=entries[q],a=pi,b=U;arc(x,cy,39,a,b,'#d6d2c5',2);for(let n=0;n<=10;n++)line(x,cy,a+n*pi/10,n%5===0?29:34,39,'#dedace',n%5===0?2:1);txt(x-30,cy+10,d[2],9);txt(x+30,cy+10,d[3],9);txt(x,cy+8,d[1],11);needle(x,cy,map(d[0],a,b),34)}if(k===1){c.beginPath();c.arc(x,y+63,3.8,0,U);c.fillStyle=temp>.93?'#f36640':'#4d1f17';c.fill()}}
  }tex.needsUpdate=true;
 };
 // G-series fascia: long recessed vinyl band and low padded rail, not
 // a row of floating rectangles. Two central ventilation outlets, individual
 // tiny edge outlets, period cassette/radio, HVAC levers and left ignition.
 const facia151=grid(56,10,(u,v)=>{const x=(u-.5)*1.13,f=(x/.565)**2;return[x,.642+.084*v,.258+.023*f-.009*Math.sin(pi*v)]},vinyl,staticG,'continuous upholstered lower fascia');
 grid(56,12,(u,v)=>{const a=v*U,x=(u-.5)*1.13,f=(x/.565)**2;return[x,.619+.026*Math.sin(a)+.008*f,.251+.014*Math.cos(a)+.024*f]},white,staticG,'Yoshida wide ivory lower dashboard bolster');
 const vent=(x,y,z,w,h,p=staticG)=>{rounded151(w,h,.016,.006,x,y,z,rubber,p,'vent moulded recess');
  bezel151(w+.006,h+.006,.008,.003,x,y,z-.011,black,p,'vent rounded frame');
  for(let j=0;j<5;j++){const row=box(w*.89,.0026,.009,x,y-h*.33+j*h*.165,z-.012,anod,p,'angled louvre');row.rotation.x=-.35}
  for(let s of [-1,1])box(.003,h*.77,.005,x+s*w*.42,y,z-.012,vinyl,p,'vent vertical guide');rounded151(.007,.017,.007,.002,x+w*.14,y,z-.018,rubber,p,'vent sliding adjuster')};
 vent(-.102,.777,.246,.103,.040);vent(-.215,.777,.246,.103,.040);vent(-.542,.769,.275,.047,.044);vent(.567,.716,.258,.028,.030);
 // Glovebox with deep seam and gently rounded leather face. Latch sits
 // recessed in its central housing, continuous top hinge and two fasteners.
 rounded151(.313,.070,.013,.008,-.377,.712,.253,seam151,staticG,'glove compartment dark seal');
 rounded151(.303,.061,.012,.006,-.377,.712,.246,vinyl,staticG,'glove compartment upholstered lid');
 rounded151(.052,.017,.004,.004,-.377,.731,.237,black,staticG,'recessed glovebox latch surround');
 rounded151(.040,.010,.005,.002,-.377,.731,.234,anod,staticG,'glovebox latch handle');
 tube([[-.528,.686,.239],[-.377,.685,.237],[-.227,.686,.239]],.0014,seam151,staticG,'glovebox hinge seam',12);
 // Period radio fitted at driver-accessible centre. Recessed cassette slot,
 // tuning-frequency strip, flush numbered preset keys and knurled knobs.
 const rx=-.077,ry=.715,rz=.235;
 rounded151(.185,.050,.020,.006,rx,ry,rz,black,staticG,'radio body flush mount');
 bezel151(.18,.046,.005,.0025,rx,ry,rz-.012,anod,staticG,'radio surround');
 rounded151(.107,.011,.002,.0015,rx,ry+.012,rz-.012,display151,staticG,'analogue radio tuning scale');
 for(let k=0;k<15;k++)box(.001,.004+(k%5===0?.003:0),.001,rx-.048+k*.0068,ry+.012,rz-.014,silver151,staticG,'tuning scale graduations');
 const tuneNeedle=box(.0015,.008,.001,rx+.017,ry+.012,rz-.015,red151,staticG,'tuning marker');
 rounded151(.078,.008,.004,.0015,rx,ry-.003,rz-.014,rubber,staticG,'cassette slot');
 for(let k=0;k<6;k++)rounded151(.014,.007,.005,.0015,rx-.044+k*.0175,ry-.016,rz-.015,anod,staticG,'radio preset key');
 const knob151=(x,y,z,r,len,m,p=staticG,n='control knob')=>{const o=mesh(new T.CylinderGeometry(r*.92,r,len,16,1),m,p,n);o.rotation.x=pi/2;o.position.set(x,y,z);return o};
 for(const sx of [-1,1]){knob151(rx+sx*.074,ry-.001,rz-.016,.011,.011,rubber,staticG,'ribbed concentric radio knob');ring(.007,.001,rx+sx*.074,ry-.001,rz-.023,silver151,staticG,'knob chrome highlight');}
 // Stock horizontal climate slider bank with coloured temperature scale.
 rounded151(.181,.041,.013,.004,-.080,.663,.243,black,staticG,'heating and ventilation control bank');
 for(let j=0;j<3;j++){const y=.675-j*.012;rounded151(.151,.0035,.003,.001,-.08,y,.235,rubber,staticG,'recessed ventilation slider');
  for(let k=0;k<7;k++)box(.001,.003,.002,-.146+k*.020,y+.004,.234,j===2?(k>3?red151:blueEdge):silver151,staticG,'temperature scale');
  rounded151(.017,.010,.009,.002,-.126+j*.041,y,.229,j===2?red151:anod,staticG,'slider lever with grip')}
 // Ignition correctly on the left of the wheel, and headlight / fog / rear
 // demister pull-switches beneath instrument fascia. No obstructive extras.
 knob151(.530,.661,.232,.014,.009,steel,staticG,'ignition barrel');ring(.012,.002,.530,.661,.226,anod,staticG,'ignition lock collar');box(.003,.012,.001,.530,.661,.225,rubber,staticG,'key blade opening');
 for(let j=0;j<3;j++){const x=.206-j*.037;knob151(x,.668,.232,.010,.014,rubber,staticG,'factory pull switch');box(.009,.0015,.002,x,.669,.224,j===1?red151:silver151,staticG,'switch symbol')}
 // Defrost outlets are bounded by cap and glass, not a wall above the hood.
 for(const sx of [-1,1]){const x=sx*.30,z=.682-.145*(x/.56)**2,y=.842-.020*(x/.58)**2;
  const grille=rounded151(.285,.034,.002,.004,x,y,z,black,staticG,'flush windscreen demister inset');grille.rotation.x=-pi/2;
  for(let j=0;j<17;j++){const xx=x-.131+j*.0164,zz=z+.026*((xx-x)/.14)*sx,yy=.844-.020*(xx/.58)**2;const o=box(.003,.0025,.024,xx,yy,zz,anod,staticG,'demister slot rib');o.rotation.y=sx*.10}
 }
 // Period 350mm three-spoke sports wheel (Prototipo proportions: 30mm
 // leather grip, 39mm dish). Rim and hub are deliberately separate planes;
 // real through-holes, not painted circles, and a single centred steering axis.
 const sw=grp('three spoke sport steering wheel');car.sw=sw;sw.position.set(.325,.79,.073);sw.rotation.set(.235,0,0,'XYZ');
 const wr=.160,grip=.0148,metal=mat('#303236',.48,.65),leather=mat('#151719',.89),thread=mat('#696462',.92),horn=mat('#141517',.65);
 const rim=mesh(new T.TorusGeometry(wr,grip,12,72),leather,sw,'350mm leather steering rim');rim.scale.z=.97;
 // Inner-face seam: short paired threads follow the round grip. All are
 // batched into one tiny mesh below, without a bright ring around the wheel.
 for(let k=0;k<88;k++){const a=k*U/88,rad=wr-.0116,x=rad*Math.cos(a),y=rad*Math.sin(a);
  for(const s of [-1,1]){const st=box(.0042,.00115,.0012,x,y,-.0089,thread,sw,'leather cross stitch');st.rotation.z=a+pi/2+s*.54}
 }
 // Progressive lightening bores in three shaped, gently dished aluminium spokes.
 // Geometry projects from rim z=0 to the hub z=+.039 (away from driver).
 for(const angle of [0,pi,-pi/2]){
  const shape=new T.Shape();shape.moveTo(.037,-.024);shape.quadraticCurveTo(.067,-.024,.089,-.018);
  shape.lineTo(.142,-.013);shape.quadraticCurveTo(.151,-.016,.158,-.017);
  shape.lineTo(.158,.017);shape.quadraticCurveTo(.151,.016,.142,.013);shape.lineTo(.089,.018);
  shape.quadraticCurveTo(.067,.024,.037,.024);shape.closePath();
  for(const [x,r] of [[.064,.0105],[.098,.0090],[.128,.0065]]){const hole=new T.Path();hole.absarc(x,0,r,0,U,true);shape.holes.push(hole)}
  const g=new T.ExtrudeGeometry(shape,{depth:.004,steps:1,bevelEnabled:true,bevelThickness:.001,bevelSize:.0008,bevelSegments:1,curveSegments:12}),a=g.attributes.position;
  for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i);let dish=.039*Math.max(0,Math.min(1,(.151-x)/.111));a.setZ(i,dish+z-.002)}
  a.needsUpdate=true;g.computeVertexNormals();const spoke=mesh(g,metal,sw,'dished drilled aluminium spoke');spoke.rotation.z=angle;
 }
 // Six fasteners surround an inset horn button; the dish adapter is attached
 // concentrically to a fixed column. Spin affects the complete assembly only.
 const cyl=(r0,r1,h,z,m,n)=>{let o=mesh(new T.CylinderGeometry(r0,r1,h,32,1),m,sw,n);o.rotation.x=pi/2;o.position.z=z;return o};
 cyl(.051,.052,.009,.040,metal,'hub mounting plate');cyl(.039,.039,.037,.057,rubber,'splined hub adapter');
 cyl(.031,.032,.011,.029,horn,'inset rubber horn button');
 ring(.029,.00125,0,0,.022,anod,sw,'horn button raised bezel');
 for(let i=0;i<6;i++){const t=U*i/6+pi/6,o=mesh(new T.CylinderGeometry(.0031,.0031,.0025,8),steel,sw,'hub fastener');o.rotation.x=pi/2;o.position.set(.0425*Math.cos(t),.0425*Math.sin(t),.034)}
 const badge=box(.015,.006,.001,0,0,.022,mat('#b69b50',.58,.35),sw,'muted brass horn emblem');
 const colAt=z=>[sw.position.x,sw.position.y-Math.sin(sw.rotation.x)*z,sw.position.z+Math.cos(sw.rotation.x)*z];
 rod(colAt(.074),colAt(.208),.024,vinyl,staticG,'fixed concentric steering column');
 rod(colAt(.163),colAt(.220),.041,rubber,staticG,'column grommet at lower dashboard');
 // 911's classic floor-hinged pedals and four-speed manual transaxle.
 // Raised carpeted tunnel ends in a moulded low console and a stacked,
 // flexible leather gaiter rather than the old spherical rubber lump.
 for(const [x,w] of [[.397,.047],[.326,.054],[.252,.038]]){rod([x,.32,.30],[x,.403,.285],.009,steel,staticG,'floor-hinged pedal lever');const p=rounded151(w,.079,.011,.004,x,.401,.279,anod,staticG,'perforated pedal plate');p.rotation.x=.22;for(let k=0;k<5;k++)box(w*.81,.003,.005,x,.373+k*.014,.272,rubber,staticG,'pedal grip rib');rod([x,.323,.29],[x+.017,.323,.29],.007,steel,staticG,'pedal pivot')}
 grid(18,18,(u,v)=>{const a=(u-.5)*pi,z=-.30+v*.78,shoulder=.098-.016*Math.sin(pi*v),x=Math.sin(a)*shoulder,y=.365+Math.cos(a)*(.095+.054*Math.sin(v*pi*.75));return[x,y,z]},vinyl,staticG,'upholstered centre tunnel cowl');
 grid(18,8,(u,v)=>{const x=(u-.5)*.177,y=.43+v*.185,z=.405-.14*v+.028*(x/.0885)**2;return[x,y,z]},vinyl,staticG,'period auxiliary console apron');
 const consolePad=rounded151(.134,.071,.008,.006,0,.563,.285,black,staticG,'console ambient and heater control face');consolePad.rotation.x=.36;
 knob151(-.033,.565,.276,.017,.011,anod,staticG,'air conditioning thermostat');knob151(.032,.565,.276,.015,.011,rubber,staticG,'heater blower control');for(let i=0;i<5;i++){const a=i*pi/4;box(.0025,.003,.002,-.033+.024*Math.cos(a),.565+.024*Math.sin(a),.273,silver151,staticG,'console dial graduations')}
 const gaiterRim=rounded151(.143,.126,.008,.011,0,.485,.12,black,staticG,'gear gaiter mounting ring');gaiterRim.rotation.x=-pi/2;
 grid(40,18,(u,v)=>{const a=u*U,r=.066*(1-v)+.014*v+.006*Math.sin(v*pi*6.5)*Math.sin(pi*v),y=.489+v*.079-.005*Math.cos(a*4)*Math.sin(pi*v);return[r*Math.cos(a),y,.120-.026*v+.84*r*Math.sin(a)]},rubber,staticG,'pleated leather four-speed gaiter');
 rod([0,.549,.094],[.006,.647,.082],.011,chrome,staticG,'manual gear selector stem');
 ball(.006,.650,.082,.030,.029,.030,black,staticG,'leather shift knob');
 const pattern=rounded151(.033,.026,.002,.004,.006,.679,.082,anod,staticG,'four-speed shift pattern medallion');pattern.rotation.x=-pi/2;
 for(let k=0;k<3;k++)box(.0013,.0009,.016,.006+(k-1)*.008,.681,.082,silver151,staticG,'shift gate engraved line');box(.018,.0009,.0013,.006,.681,.082,silver151,staticG,'shift gate engraved crossbar');
 box(.067,.051,.23,.097,.424,-.16,anod,staticG,'hydraulic handbrake base');const hb=grp('hydraulic handbrake lever');hb.position.set(.097,.45,-.08);rod([0,0,0],[0,.204,-.045],.012,steel,hb,'handbrake lever');rod([0,.156,-.034],[0,.245,-.055],.017,rubber,hb,'grip');car.porscheHandbrake149=hb;
 // V152: Yoshida Specials photographed by Dino Dalle Carbonare (Speedhunters,
 // 2015 dealer visit; images 25 and 18). The actual Recaro-style Lollipop
 // buckets are WHITE smooth leather, continuous ovoid headrest, huge curved
 // shoulder wings, narrow waist, horizontal padded quilting and blue Willans.
 // The 2021 DLEDMV article's photos 012, 013, 021 corroborate the door scheme
 // and actual rectangular recess in the center of the white seat base.
 const seatLeather152=mat('#d7d6ca',.74),seatEdge152=mat('#b7b7ad',.82),seatBack152=mat('#cccac0',.72),seatSeam152=mat('#9a9990',.92),cardLeather152=mat('#d2cfc0',.72),cardSeam152=mat('#9e998c',.91);
 seatLeather152.map=grain151;seatBack152.map=grain151;cardLeather152.map=grain151;
 const labelCanvas152=document.createElement('canvas');labelCanvas152.width=64;labelCanvas152.height=256;
 const lc=labelCanvas152.getContext('2d');lc.fillStyle='#202326';lc.fillRect(0,0,64,256);lc.strokeStyle='#898e90';lc.lineWidth=2;lc.strokeRect(4,4,56,248);
 lc.fillStyle='#d5d9d4';lc.font='bold 17px sans-serif';lc.textAlign='center';lc.textBaseline='middle';for(let i=0;i<7;i++)lc.fillText('WILLANS'[i],32,20+i*36);
 const labelTex152=new T.CanvasTexture(labelCanvas152);labelTex152.encoding=T.sRGBEncoding;labelTex152.anisotropy=4;const labelMat152=new T.MeshStandardMaterial({map:labelTex152,roughness:.86,side:T.DoubleSide});
 // Monotonic cubic width samples trace the photographed silhouette rather
 // than assembling cylinders, spheres and exaggerated separate cushions.
 const softProfile152=(k,h)=>{let j=0;while(j<k.length-2&&h>k[j+1][0])j++;const a=k[j],b=k[j+1],f=Math.max(0,Math.min(1,(h-a[0])/(b[0]-a[0]))),p=k[Math.max(0,j-1)],q=k[Math.min(k.length-1,j+2)],m0=(b[1]-p[1])/(b[0]-p[0]),m1=(q[1]-a[1])/(q[0]-a[0]),d=b[0]-a[0];
  return Math.max(.001,(2*f*f*f-3*f*f+1)*a[1]+(f*f*f-2*f*f+f)*d*m0+(-2*f*f*f+3*f*f)*b[1]+(f*f*f-f*f)*d*m1)};
 for(const sx of [-1,1]){
  const seat=grp((sx>0?'driver':'passenger')+' Yoshida white fixed-back lollipop bucket');seat.position.set(sx*.326,.316,-.255);
  for(const a of [-1,1])box(.033,.032,.37,a*.132,.018,0,steel,seat,'seat rail');
  // Oval top, integral neck and shoulder wings with a continuous rounded
  // cross-section. Front and back surfaces meet at same edge positions.
  const profile=[[0,.155],[.115,.165],[.225,.133],[.322,.145],[.405,.189],[.461,.214],[.495,.202],[.525,.166],[.545,.112],[.561,.087],[.596,.102],[.651,.112],[.707,.101],[.747,.077],[.776,.047],[.789,.0015]];
  const widthAt=h=>softProfile152(profile,h),backZ=h=>-.144-.148*h,headBlend=h=>Math.max(0,Math.min(1,(h-.51)/.08)),headTaper=h=>Math.min(1,widthAt(h)/.102);
  const frontZ=(x,h)=>{const a=Math.min(1,Math.abs(x)/widthAt(h)),hd=headBlend(h),bell=Math.sqrt(Math.max(0,1-a*a)),waist=1-Math.min(1,Math.abs(h-.32)/.32),wing=.020+.110*waist;
   // Narrow padded center in the torso; wing edge sweeps toward driver.
   return backZ(h)+(1-hd)*(wing*Math.pow(a,2.4)+.025*bell+.0035*Math.sin(h/.042*pi)**2*bell*(1-Math.min(1,a*2)))+hd*headTaper(h)*(.044*bell-.018*a*a)};
  const backSideZ=(x,h)=>{const a=Math.min(1,Math.abs(x)/widthAt(h)),hd=headBlend(h),bell=Math.sqrt(Math.max(0,1-a*a)),edge=frontZ(Math.sign(x||1)*widthAt(h),h);return edge-(.060-.014*hd)*(1-hd+hd*headTaper(h))*bell-(1-hd)*.073*Math.pow(1-a,1.4)};
  const shell=grid(40,40,(u,v)=>{const h=.789*v,x=(2*u-1)*widthAt(h);return[x,.060+h,frontZ(x,h)]},seatLeather152,seat,'continuous white leather front of lollipop bucket');
  grid(32,40,(u,v)=>{const h=.789*v,x=(2*u-1)*widthAt(h);return[x,.060+h,backSideZ(x,h)]},seatBack152,seat,'shaped fixed-back leather covered shell');
  // Single fine edge welt follows full seat and oval headrest perimeter.
  for(const a of [-1,1]){const pt=[];for(let i=0;i<=60;i++){let h=.789*i/60;pt.push([a*(widthAt(h)-.0018),.060+h,frontZ(a*widthAt(h),h)+.0008])}tube(pt,.0017,seatEdge152,seat,'continuous side edge leather welt',60)}
  // Center backrest has actual transverse sewn panels. No separate sphere,
  // punched race headrest or fantasy detachable head cushion.
  for(let j=0;j<7;j++){const h=.118+j*.050,ww=Math.min(widthAt(h)*.62,.105),pt=[];for(let i=0;i<=20;i++){const x=-ww+2*ww*i/20;pt.push([x,.060+h,frontZ(x,h)+.0018])}tube(pt,.00105,seatSeam152,seat,'horizontal sewn leather backrest channel',20)}
  for(const a of [-1,1]){const pt=[];for(let i=0;i<=36;i++){const h=.085+.454*i/36,x=a*Math.min(.103,widthAt(h)*.68);pt.push([x,.060+h,frontZ(x,h)+.0015])}tube(pt,.00115,seatSeam152,seat,'sewn shoulder-to-waist seam',36)}
  // Separate continuous molded lower bowl and padded cushion. The reference
  // shows a square-sided rectangular belt recess cut into the thigh cushion.
  const base=(x,z)=>{let q=x/.178,t=(z+.025)/.23;return .087+.024*Math.max(0,1-t*t)+.079*Math.pow(Math.min(1,Math.abs(q)),3)*(.76+.24*Math.max(0,1-t*t))+.010*Math.sin(Math.PI*(z+.21)/.4)};
  const patch=(xa,xb,za,zb,nu,nv)=>grid(nu,nv,(u,v)=>{let x=xa+(xb-xa)*u,z=za+(zb-za)*v;return[x,base(x,z),z]},seatLeather152,seat,'white seat base padded panel');
  const xa=-.043,xb=.043,za=.056,zb=.146;
  patch(-.178,xa,-.192,.204,14,30);patch(xb,.178,-.192,.204,14,30);patch(xa,xb,-.192,za,8,18);patch(xa,xb,zb,.204,8,8);
  grid(28,9,(u,v)=>{const x=-.178+.356*u,z=.204-.388*v;return[x,.037+.019*Math.cos(Math.PI*(x/.356)),z]},seatBack152,seat,'side and underside of rigid base shell');
  for(const a of [-1,1]){grid(24,7,(u,v)=>{const z=-.192+.396*u,x=a*(.178+.009*Math.sin(Math.PI*v)-.028*v*v);return[x,(1-v)*base(a*.178,z)+v*.048,z]},seatLeather152,seat,'rolled padded thigh-side bolster edge')}
  for(const z of [-.192,.204])grid(24,7,(u,v)=>{const x=-.178+.356*u;return[x,(1-v)*base(x,z)+v*.048,z+(z>0?1:-1)*(.012*Math.sin(Math.PI*v)-.020*v*v)]},seatLeather152,seat,'rounded seat base end fascia');
  // Recess walls curve down to reveal the dark interior of the real slot.
  for(const x of [xa,xb])grid(3,10,(u,v)=>{let z=za+(zb-za)*v;return[x+(x<0?1:-1)*.005*u,(1-u)*base(x,z)+u*.064,z]},seatEdge152,seat,'recess inner leather side');
  for(const z of [za,zb])grid(10,3,(u,v)=>{let x=xa+(xb-xa)*u;return[x,(1-v)*base(x,z)+v*.064,z+(z===za?1:-1)*.005*v]},seatEdge152,seat,'recess inner leather end');
  box(.078,.002,.081,0,.063,.101,vinyl,seat,'recess shadow floor');
  const seamBase=(x,z)=>[x,base(x,z)+.0014,z];
  for(const a of [-1,1]){const pt=[];for(let i=0;i<24;i++)pt.push(seamBase(a*.126,-.18+.37*i/23));tube(pt,.00125,seatSeam152,seat,'seat lower bolster stitching',24)}
  for(const z of [-.075,-.025,.028]){const pt=[];for(let i=0;i<=16;i++)pt.push(seamBase(-.114+.228*i/16,z));tube(pt,.0011,seatSeam152,seat,'seat lower center cross stitch',16)}
  // Shoulder webs lie against the actual modeled front shell. The photo
  // shows blue webbing with narrow black vertically lettered WILLANS badges
  // and black three-bar length adjusters before descending to lap buckle.
  for(const a of [-1,1]){
   const hx=h=>a*(.071+.044*Math.max(0,Math.min(1,(h-.30)/.24))),strapPoint=(u,v)=>{let h=.105+.409*v,x=hx(h)+(u-.5)*.043;return[x,.061+h,frontZ(x,h)+.004]};
   grid(5,32,strapPoint,blue,seat,'Yoshida blue shoulder webbing');
   grid(5,12,(u,v)=>{let p=strapPoint(.12+.76*u,.27+.35*v);p[2]+=.002;return p},labelMat152,seat,'black vertical Willans shoulder patch');
   const adjust=rounded151(.050,.027,.010,.005,a*.068,.060+.155,frontZ(a*.068,.155)+.008,vinyl,seat,'black shoulder length adjuster');
   box(.038,.008,.004,a*.068,.060+.155,frontZ(a*.068,.155)+.016,steel,seat,'adjuster inset crossbar');
   const from=strapPoint(.5,0),to=[a*.027,.134,.034],strap=new T.CatmullRomCurve3([new T.Vector3(...from),new T.Vector3(a*.064,.14,-.080),new T.Vector3(...to)]);
   grid(5,14,(u,v)=>{let p=strap.getPoint(v);return[p.x+(u-.5)*.042,p.y,p.z+.001]},blue,seat,'shoulder web tracks to lap release');
   const upper=strapPoint(.5,1),p1=[a*.112,.060+.538,frontZ(a*.112,.538)-.005],p2=[a*.112,.49,-.355],p3=[a*.126,.455,-.396],rearWeb=new T.CatmullRomCurve3([upper,p1,p2,p3].map(p=>new T.Vector3(...p)));
   grid(4,16,(u,v)=>{let p=rearWeb.getPoint(v);return[p.x+(u-.5)*.043,p.y+.002,p.z]},blue,seat,'rear blue harness run to padded roll cage');
   grid(4,16,(u,v)=>{let x=a*(.025+.141*v),z=.033+.013*v+(u-.5)*.047;return[x,base(x,z)+.006+.012*Math.sin(pi*v),z]},blue,seat,'white basin fitted blue lap webbing');
  }
  const buckle=rounded151(.064,.046,.017,.007,0,.149,.034,vinyl,seat,'Willans camlock release');buckle.rotation.x=-pi/2;
  porscheBatch146(seat,[]);
 }
 // Yoshida actual white/cream custom door upholstery (photo 012 has
 // vertically stitched white channels behind the padded dark-burgundy rail;
 // 013 & 021 reveal frontward black circular speaker and contrasting black
 // lower pocket with thin cream rolled bead). Not a stock full burgundy card.
 car.porscheDoorCards149={};
 for(const s of [-1,1]){
  const g=grp((s<0?'left':'right')+' Yoshida white and burgundy door trim');car.porscheDoorCards149[s]=g;
  const edge=u=>Math.pow(Math.abs(u-.5)*2,2),surface=(u,v)=>{const z=-.395+u*.925,y=.352+v*(.444-.028*edge(u)),x=s*(.607-.022*Math.sin(v*pi)-.050*Math.pow(Math.abs(u-.50)*2,3));return[x,y,z]};
  grid(24,18,surface,vinyl,g,'dark door card substrate');
  // White leather inset with broad individually padded vertical pleats.
  // Keep the speaker region forward of the pleated field smooth.
  const whiteSurface=(u,v)=>{const p=surface(.037+.926*u,.205+.635*v),quilt=(u<=.73?.003*Math.pow(Math.sin(pi*10*u/.73),2):0)*Math.sin(pi*v);p[0]-=s*(.005+quilt+.005*Math.sin(pi*u)*Math.sin(pi*v));return p};
  grid(56,16,whiteSurface,cardLeather152,g,'cream leather tailored door face');
  for(let k=1;k<10;k++){const u=.73*k/10,pts=[];for(let i=0;i<=22;i++){let p=whiteSurface(u,i/22);p[0]-=s*.001;pts.push(p)}tube(pts,.0009,cardSeam152,g,'white leather vertical pleat seam',22)}
  for(const v of [0,1]){const pts=[];for(let i=0;i<32;i++){const p=whiteSurface(i/31,v);p[0]-=s*.0013;pts.push(p)}tube(pts,.0021,cardLeather152,g,'cream leather upper and lower piping',32)}
  for(const u of [0,1]){const pts=[];for(let i=0;i<13;i++){const p=whiteSurface(u,i/12);p[0]-=s*.0011;pts.push(p)}tube(pts,.0021,cardLeather152,g,'cream leather end welt',13)}
  grid(36,12,(u,v)=>{const z=-.37+u*.88,y=.68+.10*v-.023*edge(u),x=s*(.577+.035*v-.05*Math.pow(Math.abs(u-.5)*2,3));return[x,y,z]},burg,g,'distinctive burgundy padded upper window ledge');
  const topPts=[];for(let i=0;i<24;i++){let u=i/23;topPts.push([s*(.606-.05*Math.pow(Math.abs(u-.5)*2,3)),.78-.023*edge(u),-.36+u*.86])}tube(topPts,.007,rubber,g,'inner door window wiper seal',26);
  // Slim, low door pull and pocket edge do not obscure the white panel.
  grid(30,18,(u,v)=>{const a=v*U,z=-.25+.46*u,k=Math.sin(pi*u),y=.481+.016*Math.cos(pi*u)+(.015+.007*k)*Math.sin(a),x=s*(.575-.021*k+(.016+.012*k)*Math.cos(a));return[x,y,z]},vinyl,g,'dark low slim padded armrest');
  tube([[s*.569,.493,.13],[s*.54,.515,.178],[s*.542,.557,.225],[s*.569,.575,.275]],.0105,vinyl,g,'small low door pull',18);
  const esc=rounded151(.082,.036,.004,.006,s*.583,.657,.351,vinyl,g,'dark door latch surround');esc.rotation.y=s*pi/2;
  box(.012,.012,.049,s*.577,.656,.351,anod,g,'recessed opening latch');
  grid(30,12,(u,v)=>{const z=-.355+.72*u,y=.356+.097*v-.010*edge(u),x=s*(.598-(.017+.024*Math.sin(pi*u))*Math.sin(v*pi*.53));return[x,y,z]},vinyl,g,'black lower door pocket');
  const binEdge=[];for(let i=0;i<28;i++){const u=i/27;binEdge.push([s*(.598-(.017+.024*Math.sin(pi*u))*.996),.453-.010*edge(u),-.355+.72*u])}
  tube(binEdge,.004,cardLeather152,g,'thin ivory contrast bead above black pocket',28);
  const switchInset=rounded151(.052,.025,.004,.004,s*.539,.497,.176,vinyl,g,'period window switch inset');switchInset.rotation.y=s*pi/2;
  for(let j=0;j<(s>0?2:1);j++){const z=.162+j*.023,o=rounded151(.018,.014,.004,.002,s*.536,.497,z,anod,g,'compact window rocker');o.rotation.y=s*pi/2}
  const speaker=mesh(new T.CylinderGeometry(.066,.066,.010,40),rubber,g,'observed black recessed round front speaker');speaker.rotation.z=pi/2;speaker.position.set(s*.571,.516,.374);
  const grille=mesh(new T.CircleGeometry(.061,40),black,g,'black round speaker mesh');grille.rotation.y=-s*pi/2;grille.position.set(s*.564,.516,.374);
  const edging=ring(.064,.0021,s*.562,.516,.374,rubber,g,'speaker slim black retaining edge');edging.rotation.y=-s*pi/2;
  porscheBatch146(g,[]);
 }
 // Perforated headliner, shaped roof side rails, padded sun-visors and
 // cabin lamp. Keep A pillar lining narrow and within original scanned aperture.
 grid(28,22,(u,v)=>{const x=(u-.5)*1.0,z=-.72+v*1.03,y=1.228-.093*Math.pow(Math.abs(x)/.50,2)-.023*Math.pow(Math.abs(v-.5)*2,2);return[x,y,z]},perforated151,staticG,'fitted perforated headliner');
 for(const sx of [-1,1]){
  tube([[sx*.492,1.116,-.72],[sx*.505,1.118,-.42],[sx*.506,1.114,-.10],[sx*.490,1.111,.21]],.010,burgTrim,staticG,'sewn roof edge piping',22);
  const visor=rounded151(.292,.065,.016,.012,sx*.298,1.184,.312,black,staticG,'fold-up padded sun visor');visor.rotation.x=-.43;
  rod([sx*.47,1.179,.32],[sx*.44,1.18,.32],.006,anod,staticG,'visor pivot');
  const clip=rounded151(.025,.013,.012,.003,sx*.136,1.180,.322,vinyl,staticG,'visor retaining clip');clip.rotation.x=-.43;
  for(let k=0;k<7;k++)box(.003,.001,.008,sx*.20+k*.007,1.151,.305,stitch,staticG,'sun visor seam');
  tube([[sx*.472,1.111,.20],[sx*.512,1.036,.32],[sx*.543,.932,.43],[sx*.570,.839,.53]],.011,burgTrim,staticG,'thin A pillar inner leather lining',22)
 }
 const overhead=rounded151(.070,.028,.010,.005,0,1.200,-.19,black,staticG,'roof courtesy-lamp housing');overhead.rotation.x=pi/2;
 const lens=rounded151(.055,.019,.006,.004,0,1.193,-.19,warm,staticG,'translucent fluted courtesy lamp');lens.rotation.x=pi/2;
 for(let i=0;i<10;i++)box(.0012,.0014,.015,-.024+i*.0051,1.189,-.19,ivory,staticG,'courtesy lens fluting')
 rod([0,1.18,.315],[0,1.105,.255],.012,black,staticG,'centre mirror stalk');rounded151(.235,.064,.022,.010,0,1.101,.246,black,staticG,'centre rear-view housing');const mirror=mesh(new T.PlaneGeometry(.217,.050),glass,inner,'centre rear-view mirror face');mirror.rotation.y=pi;mirror.position.set(0,1.101,.232);car.porscheCenterMirror149=mirror;
 // Padded rear competition cage, kept behind driver's view and anchored to rear body, unlike generic full front bars.
 const cage=grp('padded rear competition roll cage');
 for(const s of [-1,1]){
  tube([[s*.51,.357,-.62],[s*.514,.78,-.62],[s*.455,1.102,-.64],[s*.37,1.164,-.64],[0,1.175,-.64]],.023,anod,cage,'rear main hoop',24);
  tube([[s*.512,.78,-.62],[s*.455,1.102,-.64],[s*.37,1.164,-.64]],.032,rubber,cage,'impact padding',12);
  rod([s*.46,1.08,-.64],[s*.46,.51,-1.02],.019,anod,cage,'rear diagonal stay');
  box(.083,.012,.085,s*.51,.35,-.62,steel,cage,'hoop mounting plate');
 }
 rod([-.48,.55,-.67],[.48,1.09,-.65],.018,anod,cage,'diagonal brace');rod([-.48,.77,-.65],[.48,.77,-.65],.020,anod,cage,'harness bar');
 porscheBatch146(staticG,[]);porscheBatch146(cage,[]);porscheBatch146(sw,[]);porscheBatch146(hb,[]);
 car.cabin114={eye:new T.Vector3(.325,1.067,-.355),lower:.82,upper:1.24};car.eyeY=1.067;car.eyeZ=-.355;car.cockpitZ=-.355;car.clT=0;
 car.drawCluster149(0,0,.5,0);
 return car;
}
