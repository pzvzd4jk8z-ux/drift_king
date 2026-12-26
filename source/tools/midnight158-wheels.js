// Original 3D interpretations of period BBS LM, VOLK TE37, WORK Meister S1
// and SSR Professor SP1. References: bbs-japan.co.jp/en/products/1142/,
// rayswheels.co.jp/en/products/brand/detail/115, work-wheels.co.jp/en/search/detail/57/,
// ssr-wheels.com/sp1/. No external wheel model or product texture.
const MN_WHEEL158={
 mn_bbs_lm:{name:'BBS LM',color:'#c6a45e',kind:'lm',bolt:20,deep:.043,rough:.27},
 mn_volk_te37:{name:'VOLK TE37',color:'#926f49',kind:'te37',bolt:0,deep:.015,rough:.32},
 mn_work_meister_s1:{name:'WORK Meister S1',color:'#c5c6c7',kind:'meister',bolt:36,deep:.054,rough:.22},
 mn_ssr_sp1:{name:'SSR Professor SP1',color:'#747b85',kind:'sp1',bolt:30,deep:.040,rough:.24}
};
const MN_CREW_WHEEL158={p930:'mn_bbs_lm',rx7:'mn_volk_te37',supra:'mn_work_meister_s1',r34:'mn_ssr_sp1'};
function mnRimSpec158(id){return Object.prototype.hasOwnProperty.call(MN_WHEEL158,id)?MN_WHEEL158[id]:null}
function mnRimUnlocked158(id,profile){return !mnRimSpec158(id)||profile?.midnight146===true}
function mnRimLugs158(d){return d.id==='ae86'||d.id==='s13'||d.id==='sx180'||d.id==='180sx'?4:5}
const MN_RIM_CACHE158=new Map(),MN_RIM_ATLAS159=new Map();let MN_MACHINED159=null;
// Four genuine wheel construction styles, six (at most seven) merged
// material passes. UVs are retained for fine machining and one label atlas.
function mnRimMerge158(list){
 const T=THREE,pos=[],normal=[],uv=[],idx=[];let off=0;
 for(const g of list){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,a=g.index?.array;
  for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));normal.push(n.getX(i),n.getY(i),n.getZ(i));uv.push(u?u.getX(i):Math.atan2(p.getZ(i),p.getX(i))/(2*Math.PI)+.5,u?u.getY(i):Math.hypot(p.getX(i),p.getZ(i))/.30)}
  if(a)for(const v of a)idx.push(v+off);else for(let i=0;i<p.count;i++)idx.push(i+off);
  off+=p.count;g.dispose()
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeBoundingSphere();return g
}
// Very fine concentric machining texture, only in roughness (no painted
// metallic stripes). Shared by all wheels, tiled along the turned profile.
function mnMachined159(){
 if(MN_MACHINED159)return MN_MACHINED159;
 const T=THREE,w=32,h=128,a=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=Math.round(200+24*Math.sin(y*Math.PI*.71)+9*Math.sin(y*2.35)+(Math.sin(x*92.1+y*17.82)*.5)*12),i=(y*w+x)*4;a[i]=a[i+1]=a[i+2]=q;a[i+3]=255}
 const tex=new T.DataTexture(a,w,h,T.RGBAFormat,T.UnsignedByteType);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;return MN_MACHINED159=tex
}
function mnAtlas159(style){
 if(MN_RIM_ATLAS159.has(style))return MN_RIM_ATLAS159.get(style);
 const T=THREE,s=mnRimSpec158(style),cv=typeof mkCanvas==='function'?mkCanvas(512,256):Object.assign(document.createElement('canvas'),{width:512,height:256}),c=cv.getContext('2d');
 c.clearRect(0,0,512,256);c.textAlign='center';c.textBaseline='middle';
 const brand={lm:'BBS',te37:'RAYS',meister:'WORK',sp1:'SSR'}[s.kind],model={lm:'LM',te37:'VOLK RACING',meister:'MEISTER S1',sp1:'PROFESSOR SP1'}[s.kind];
 const capColor=s.kind==='lm'?'#f4cb70':s.kind==='meister'?'#dcdfe5':'#e6e9ed';
 // Hand drawn condensed motorsport lettering, independent of system
 // fonts. Atlas proportions are fitted to their actual physical label UVs.
 const font={A:[[0,16,5,0,10,16],[2,11,8,11]],B:[[0,16,0,0,6,0,10,3,10,6,6,8,0,8],[6,8,10,11,10,14,6,16,0,16]],C:[[10,1,3,0,0,4,0,12,3,16,10,15]],D:[[0,16,0,0,6,0,10,4,10,12,6,16,0,16]],E:[[10,0,0,0,0,16,10,16],[0,8,8,8]],F:[[0,16,0,0,10,0],[0,8,8,8]],G:[[10,1,3,0,0,4,0,12,3,16,10,15,10,9,5,9]],H:[[0,0,0,16],[10,0,10,16],[0,8,10,8]],I:[[1,0,9,0],[5,0,5,16],[1,16,9,16]],J:[[10,0,10,12,7,16,3,16,0,12]],K:[[0,0,0,16],[10,0,0,9,10,16]],L:[[0,0,0,16,10,16]],M:[[0,16,0,0,5,10,10,0,10,16]],N:[[0,16,0,0,10,16,10,0]],O:[[3,0,7,0,10,3,10,13,7,16,3,16,0,13,0,3,3,0]],P:[[0,16,0,0,7,0,10,3,10,6,7,9,0,9]],R:[[0,16,0,0,7,0,10,3,10,6,7,9,0,9],[6,9,10,16]],S:[[10,1,3,0,0,3,0,6,3,8,7,9,10,12,10,14,7,16,0,15]],T:[[0,0,10,0],[5,0,5,16]],U:[[0,0,0,12,3,16,7,16,10,12,10,0]],V:[[0,0,5,16,10,0]],W:[[0,0,2,16,5,7,8,16,10,0]],Y:[[0,0,5,8,10,0],[5,8,5,16]],E:[[10,0,0,0,0,16,10,16],[0,8,8,8]],'1':[[2,4,5,0,5,16],[1,16,9,16]],'3':[[0,0,9,0,10,4,6,8,10,10,10,14,7,16,0,16]],'7':[[0,0,10,0,4,16]],'.':[[5,15,5,16]],'/':[[0,16,10,0]],'•':[[5,8,5,8.2]],'-':[[1,8,9,8]]};
 function title(txt,cy,h,fill,max=460,weight=4){const chars=[...txt.toUpperCase()],units=chars.reduce((n,k)=>n+(k===' '?6:13),0)-3,dx=max/Math.max(1,units),dy=h/16;let x=(512-max)*.5;
  c.strokeStyle=fill;c.lineWidth=weight;c.lineCap='round';c.lineJoin='round';
  for(const k of chars){for(const path of font[k]||[]){c.beginPath();for(let i=0;i<path.length;i+=2){const px=x+path[i]*dx,py=cy-h*.5+path[i+1]*dy;if(i)c.lineTo(px,py);else c.moveTo(px,py)}c.stroke()}x+=(k===' '?6:13)*dx}
 }
 title(brand,39,49,capColor,420,9);title(model,80,14,capColor,360,3);
 const side=s.kind==='meister'?'#234b83':s.kind==='sp1'?'#d9e3eb':s.kind==='te37'?'#26303b':'#dfbb66';
 title(s.kind==='te37'?'VOLK':s.kind==='meister'?'WORK':s.kind==='sp1'?'SSR':'BBS LM',119,31,side,440,6);
 title(s.kind==='te37'?'RAYS':s.kind==='meister'?'MEISTER S1':s.kind==='sp1'?'SP1':'LE MANS',150,13,side,310,3);
 title('MID NIGHT / LIMITED SERIES',199,25,s.kind==='te37'?'#303b42':'#34404a',468,4);title('JAPAN / MOTORSPORT',228,12,s.kind==='te37'?'#303b42':'#34404a',420,3);
 const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=4;t.needsUpdate=true;MN_RIM_ATLAS159.set(style,t);return t
}
function mnRimGeometry158(style,R,hw,lugs,distant163=false){
 const T=THREE,s=mnRimSpec158(style);if(!s)return null;
 const key=[style,R.toFixed(5),hw.toFixed(5),lugs,distant163?1:0].join(':');if(MN_RIM_CACHE158.has(key))return MN_RIM_CACHE158.get(key);
 const tau=2*Math.PI,rr=R-.105,yLip=hw*.96,deep=Math.min(s.deep,hw*.6),faceY=yLip-deep,
 hubY=faceY-(s.kind==='te37'?.037:s.kind==='meister'?.023:s.kind==='sp1'?.020:.012);
 const face=[],lip=[],barrel=[],bright=[],dark=[],marks=[];
 const lathe=(pts,arr,segments=56,dx=0,dz=0)=>{const g=new T.LatheGeometry(pts.map(v=>new T.Vector2(v[0],v[1])),distant163?Math.max(8,Math.ceil(segments*.53)):segments);if(dx||dz)g.translate(dx,0,dz);arr.push(g)};
 const cyl=(r,h,x,y,z,arr,n=10,r2=r)=>{const g=new T.CylinderGeometry(r,r2,h,n,1);g.translate(x,y,z);arr.push(g)};
 // Full inner barrel, tyre bead and outer step remain at immutable original
 // radius & width. Forged TE37 is one piece; all other models have actual
 // separate outer lip and retaining ring, with visibly different finishes.
 lathe([[rr-.008,-hw*.95],[rr,-hw*.94],[rr,yLip-.018],[rr-.006,yLip-.019],[rr-.011,-hw*.89],[rr-.008,-hw*.95]],s.kind==='te37'?face:barrel,48);
 if(s.kind==='te37'){
  lathe([[rr-.012,yLip-.021],[rr-.006,yLip-.018],[rr-.002,yLip-.006],[rr,yLip],[rr-.003,yLip+.004],[rr-.009,yLip+.004],[rr-.014,yLip-.001],[rr-.018,faceY+.001],[rr-.023,faceY-.003],[rr-.025,faceY-.011],[rr-.012,yLip-.021]],face,56)
 }else{
  // Distinct polished turned contours: proud flange, machined slot,
  // rounded or square step, deep tapered trough, real seat for bolts.
  const ledge=s.kind==='meister'?.010:s.kind==='sp1'?.013:.008;
  lathe([[rr-.011,yLip-.019],[rr-.003,yLip-.010],[rr,yLip],[rr-.002,yLip+.004],[rr-.007,yLip+.006],[rr-.010,yLip+.004],[rr-.013,yLip+.001],[rr-.013,yLip-.002],[rr-.016,yLip-.005],[rr-.018,yLip-.007],[rr-.018,yLip-.010],[rr-.021,yLip-.014],[rr-.023,faceY+ledge],[rr-.025,faceY+.006],[rr-.032,faceY+.002],[rr-.035,faceY-.004],[rr-.011,yLip-.019]],lip,48);
  // BBS LM has a gold disk assembly band; Meister and Professor use
  // exposed polished fasteners at the actual joint of their three pieces.
  lathe([[rr-.038,faceY-.005],[rr-.021,faceY-.005],[rr-.021,faceY+.003],[rr-.025,faceY+.006],[rr-.035,faceY+.005],[rr-.038,faceY+.001],[rr-.038,faceY-.005]],s.kind==='lm'?face:s.kind==='sp1'?barrel:lip,48);
  lathe([[rr-.032,faceY+.003],[rr-.030,faceY+.006]],bright,48)
 }
 const hubR=rr*(s.kind==='lm'?.31:s.kind==='te37'?.32:s.kind==='meister'?.35:.34),capR=rr*.118,lugR=hubR*.64,lugHole=Math.min(.0095,rr*.044);
 // Actual cut-out lug bores and central cap opening, with bevelled edges.
 // A thin disk with through openings (not dark dots painted onto a disc).
 const shape=new T.Shape();shape.absarc(0,0,hubR,0,tau,false);
 const addHole=(x,z,r)=>{const h=new T.Path();h.absarc(x,-z,r,0,tau,true);shape.holes.push(h)};
 addHole(0,0,capR*.93);
 for(let i=0;i<lugs;i++){const a=(i+.5)*tau/lugs;addHole(Math.cos(a)*lugR,Math.sin(a)*lugR,lugHole)}
 const disk=new T.ExtrudeGeometry(shape,{depth:.012,bevelEnabled:true,bevelThickness:.0013,bevelSize:.0011,bevelSegments:1,curveSegments:distant163?6:10,steps:1});disk.rotateX(-Math.PI/2);disk.translate(0,hubY-.009,0);face.push(disk);
 // Distinct sculpted concavity, wide root fillets, chamfered sides and
 // broad central forging ridge; actual open air between spokes.
 const rise=q=>{const t=Math.max(0,Math.min(1,(q-.25)/.66));return hubY+(faceY-hubY)*(s.kind==='te37'?t*t:s.kind==='meister'?(t*t*(3-2*t)):t)+.004};
 function spoke(angle,start,end,widths,bend,curve=0){
  const pos=[],ix=[],steps=distant163?(s.kind==='lm'?2:3):s.kind==='lm'?3:5,section=8;
  for(let j=0;j<=steps;j++){const t=j/steps,q=start+(end-start)*t,r=rr*q,a=angle+bend*t,x=Math.cos(a),z=Math.sin(a),w=rr*(t<.5?widths[0]+(widths[1]-widths[0])*2*t:widths[1]+(widths[2]-widths[1])*(2*t-1));
   const oy=rise(q)+curve*Math.sin(Math.PI*t)-.008*Math.pow(1-t,5),th=s.kind==='lm'?.010:s.kind==='te37'?.017:.015,bevel=s.kind==='sp1'?.72:.58,top=s.kind==='lm'?.0025:s.kind==='meister'?.007:.005;
   for(const [u,v] of [[-1,-th],[-1,-.002],[-.83,.002],[-bevel,top],[bevel,top],[.83,.002],[1,-.002],[1,-th]])pos.push(r*x-z*w*u,oy+v,r*z+x*w*u);
   if(j)for(let k=0;k<section;k++){const a=(j-1)*section+k,b=(j-1)*section+(k+1)%section;ix.push(a,b,a+section,b,b+section,a+section)}
  }
  for(let k=1;k<section-1;k++){ix.push(0,k+1,k);const a=steps*section;ix.push(a,a+k,a+k+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();face.push(g)
 }
 if(s.kind==='lm'){
  for(let i=0;i<10;i++){const a=i*tau/10;spoke(a,.25,.49,[.070,.058,.050],0,.001);for(const q of [-1,1])spoke(a,.39,.91,[.049,.042,.037],q*.228,.001)}
 }else if(s.kind==='te37'){
  for(let i=0;i<6;i++)spoke(i*tau/6,.27,.94,[.151,.123,.142],.006,.003)
 }else if(s.kind==='meister'){
  for(let i=0;i<5;i++)spoke(i*tau/5,.30,.88,[.175,.166,.133],.012,.004)
 }else{
  for(let i=0;i<5;i++)spoke(i*tau/5,.30,.90,[.165,.111,.135],-.004,.001)
 }
 // Lug pockets really continue below the centre face, with a machined
 // bevel and dark internal wall. Hex lug heads sit down inside the bores.
 for(let i=0;i<lugs;i++){const a=(i+.5)*tau/lugs,x=Math.cos(a)*lugR,z=Math.sin(a)*lugR;
  lathe([[lugHole+.001,hubY+.002],[lugHole,hubY+.001],[lugHole-.001,hubY-.004],[lugHole-.003,hubY-.010],[.001,hubY-.010]],dark,12,x,z);
  cyl(lugHole*.61,.007,x,hubY-.003,z,bright,6,lugHole*.68);
  cyl(lugHole*.31,.001,x,hubY+.001,z,dark,8)
 }
 const capTop=hubY+.015;
 lathe([[capR*.91,hubY-.005],[capR+.001,hubY-.003],[capR+.001,hubY+.010],[capR*.94,capTop],[.001,capTop]],dark,28);
 lathe([[capR-.001,hubY+.010],[capR+.002,hubY+.010],[capR+.002,hubY+.013],[capR-.001,hubY+.013]],bright,28);
 // Real flanged hex-head pierce bolts, each with a bevelled head and socket.
 // Gold BBS disk receives dark bolts, polished Work gets silver heads with
 // dark socket recess; graphite SSR uses silver fasteners against its barrel.
 function pierce(x,y,z){
  if(distant163){lathe([[0,y+.0025],[.0031,y+.0025]],s.kind==='lm'?dark:bright,6,x,z);return}
  const p=[],ix=[],n=6;
  for(const [r,h] of [[.0037,0],[.0031,.0033],[.00120,.0033],[.00120,.0018]])for(let k=0;k<n;k++){const a=k*tau/n;p.push(x+r*Math.cos(a),y+h,z+r*Math.sin(a))}
  for(let j=0;j<3;j++)for(let k=0;k<n;k++){const a=j*n+k,b=j*n+(k+1)%n;ix.push(a,b,a+n,b,b+n,a+n)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();(s.kind==='lm'?dark:bright).push(g);
  const c=[],ci=[];for(let k=0;k<n;k++){const a=k*tau/n;c.push(x+.0012*Math.cos(a),y+.00185,z+.0012*Math.sin(a))}for(let k=1;k<n-1;k++)ci.push(0,k+1,k);
  const floor=new T.BufferGeometry();floor.setAttribute('position',new T.Float32BufferAttribute(c,3));floor.setIndex(ci);floor.computeVertexNormals();dark.push(floor);if(s.kind!=='lm')lathe([[.0037,y+.0005],[.0042,y+.0005]],dark,6,x,z)
 }
 for(let i=0;i<s.bolt;i++){const a=(i+.5)*tau/s.bolt,r=rr-.029;pierce(Math.cos(a)*r,faceY+.005,Math.sin(a)*r)}
 // Brass threaded valve with black rubber foot and polished cap.
 cyl(.0035,.004,rr*.865,yLip-.014,0,dark,10);cyl(.0021,.011,rr*.865,yLip-.007,0,bright,10);cyl(.0030,.004,rr*.865,yLip+.0004,0,dark,8);
 // A compact transparent atlas mapped onto the cap, actual spoke face,
 // and a curved machined lip arc. No floating label plates or embossed
 // text made from hundreds of tiny geometry blocks.
 const labelGrid=(nu,nv,fn,region)=>{const pos=[],uv=[],ix=[];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=fn(u,v);pos.push(...p);uv.push(region[0]+(region[2]-region[0])*u,1-(region[3]+(region[1]-region[3])*v))}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i;ix.push(k,k+1,k+nu+1,k+1,k+nu+2,k+nu+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();marks.push(g)
 };
 const faceGeo=mnRimMerge158(face),probeMat=new T.MeshBasicMaterial({side:T.DoubleSide}),probe=new T.Mesh(faceGeo,probeMat),ray=new T.Raycaster();probe.updateMatrixWorld(true);
 const capW=capR*1.72,capH=capR*1.00;
 labelGrid(1,1,(u,v)=>[-(v-.5)*capH,capTop+.0008,-(u-.5)*capW],[.0,0,1,.383]);
 if(s.kind!=='lm'){
  // Project the marking onto the very triangles of the sculpted spoke, not
  // its mathematical centreline approximation. The logo never floats or
  // clips into a chamfer, even with different axle radii.
  const ang=.006,ca=Math.cos(ang),sa=Math.sin(ang),q0=.48,q1=.80,half=rr*(s.kind==='meister'?.080:.067);
  labelGrid(8,3,(u,v)=>{const q=q0+(q1-q0)*u,r=q*rr,w=(v-.5)*half*2,x=r*ca-w*sa,z=r*sa+w*ca;
   ray.set(new T.Vector3(x,hw+.2,z),new T.Vector3(0,-1,0));const h=ray.intersectObject(probe,false)[0];
   return[x,(h?h.point.y:rise(q)+.007)+.00085,z]},[0,.398,1,.625])
 }
 probeMat.dispose();
 // Tiny engraving follows actual outer flange profile; texture only letters.
 const mr=rr-.0085,mh=.006,labelAngle=.70;
 labelGrid(12,1,(u,v)=>{const a=Math.PI*.24+(u-.5)*labelAngle,r=mr+(v-.5)*mh;
  const d=rr-r,h=s.kind==='te37'?(d<=.009?.004:.004-(d-.009)):(d<=.007?.006:d<=.010?.006-(d-.007)*.667:.004-(d-.010));return[Math.cos(a)*r,yLip+h+.0008,Math.sin(a)*r]},[0,.685,1,.94]);
 const parts=[['face',faceGeo],...(lip.length?[['lip',mnRimMerge158(lip)]]:[]),...(barrel.length?[['barrel',mnRimMerge158(barrel)]]:[]),['bright',mnRimMerge158(bright)],['dark',mnRimMerge158(dark)],['marks',mnRimMerge158(marks)]];
 const result={parts,hubY,rotorY:hubY-.052,rr,lugCount:lugs,spokeCount:s.kind==='lm'?10:s.kind==='te37'?6:5,bolts:s.bolt,triangles:parts.reduce((n,[k,g])=>n+g.index.count/3,0)};
 if(MN_RIM_CACHE158.size>40)MN_RIM_CACHE158.delete(MN_RIM_CACHE158.keys().next().value);
 MN_RIM_CACHE158.set(key,result);return result
}
function mnRimBuild158(parent,style,R,hw,lugs,color,env,faceMat=null){
 const T=THREE,s=mnRimSpec158(style),g=mnRimGeometry158(style,R,hw,lugs);if(!s||!g)return null;
 const linear=x=>new T.Color(x).convertSRGBToLinear(),mat=(x,r,m)=>new T.MeshPhysicalMaterial({color:linear(x),roughness:r,metalness:m,envMap:env,envMapIntensity:1.55,clearcoat:.32,clearcoatRoughness:.16,side:T.DoubleSide});
 const f=faceMat||mat(color||s.color,s.rough,.82);f.roughness=s.rough;f.metalness=s.kind==='te37'?.70:.84;f.clearcoat=s.kind==='te37'?.29:.48;f.clearcoatRoughness=.19;f.side=T.DoubleSide;
 const machined=mnMachined159(),polish=mat('#d6dde3',.18,.95);polish.roughnessMap=machined;
 const label=new T.MeshStandardMaterial({map:mnAtlas159(style),color:0xffffff,roughness:.43,metalness:.12,transparent:true,alphaTest:.1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:T.DoubleSide});
 const materials={face:f,lip:polish,barrel:mat(s.kind==='sp1'?'#343a41':'#707982',.29,.82),bright:mat('#b9c3cb',.23,.89),dark:mat('#252930',.41,.56),marks:label};
 materials.bright.roughnessMap=machined;
 const group=new T.Group();group.name='Mid Night '+s.name+' · forged rim';group.userData.mnRim158={style,R,hw,lugs,spokes:g.spokeCount,bolts:g.bolts,triangles:g.triangles};
 parent.add(group);
 for(const [k,geo] of g.parts){const m=new T.Mesh(geo,materials[k]);m.name=s.name+' '+k;m.castShadow=k!=='marks';m.receiveShadow=true;if(k==='marks')m.renderOrder=5;group.add(m)}
 return {group,rimMat:f,rotorY:g.rotorY,triangles:g.triangles}
}
// Exact NPC source tyre/rotor/caliper geometry stays intact. The original
// wheel build emitted seven rotating meshes in stable order (tyre, barrel,
// cap, spokes, drilled rotor holes, rim hardware, rotor). Keep the original
// tyre, drilled holes and rotor visible; retain old rim provenance inactive.
function mnInstallCrewWheels158(groups,wheels,p,env){
 const T=THREE,style=MN_CREW_WHEEL158[p.id],spec=mnRimSpec158(style),delta=[0,0];if(!spec)return delta;
 for(let i=0;i<wheels.length;i++)for(let lod=0;lod<2;lod++){
  const group=groups['s'+i][lod],parts=group.children.filter(m=>m.isMesh&&m.geometry?.attributes.position);
  if(parts.length!==7)throw Error('Mid Night wheel source layout '+p.id+':'+i+':'+parts.length);
  const tire=parts[0],rotor=parts[6];tire.geometry.computeBoundingBox();const b=tire.geometry.boundingBox,
   R=Math.max(Math.abs(b.min.x),Math.abs(b.max.x),Math.abs(b.min.z),Math.abs(b.max.z)),hw=Math.max(Math.abs(b.min.y),Math.abs(b.max.y));
  const mount=new T.Group();mount.name='Mid Night wheel face';if(tire.matrixAutoUpdate)tire.updateMatrix();mount.matrix.copy(tire.matrix);mount.matrixAutoUpdate=false;group.add(mount);
  const rim=mnRimBuild158(mount,style,R,hw,mnRimLugs158({id:p.id}),spec.color,env);
  if(!rim)throw Error('Mid Night wheel generation failed');
  for(const old of [parts[1],parts[2],parts[3],parts[5]]){old.visible=false;old.userData.mnOldRim158=true;delta[lod]-=(old.geometry.index?.count||old.geometry.attributes.position.count)/3}
  tire.userData.mnTire158=true;rotor.userData.mnRotor158=true;parts[4].userData.mnBrakeHoles158=true;delta[lod]+=rim.triangles;
  if(lod===1){const label=rim.group.children.find(m=>m.name.endsWith(' marks'));if(label){label.visible=false;delta[lod]-=(label.geometry.index?.count||0)/3}}
  wheels[i].mnRimStyle158=style;wheels[i].mnRimRadius158=R;wheels[i].mnRimWidth158=hw*2;
 }
 return delta
}
