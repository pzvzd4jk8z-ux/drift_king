// RX-7 FD: the scan has a raised, jagged wiper/scuttle moulding, not an
// additional black dashboard or glass-seal mesh. Settle only this moulding
// below the measured rear bonnet crown; preserve the real glass opening,
// cowl recess, seams, texture coordinates and all other body vertices.
function rx7Cowl160(p,n,I){
 const changed=new Uint8Array(p.length/3),acc=new Float32Array(p.length);
 let count=0,maxDrop=0;
 for(let i=0;i<p.length;i+=3){
  const x=p[i],ax=Math.abs(x),y=p[i+1],z=p[i+2];
  if(ax>.652||z<.51||z>.9||y<.83||y>.984)continue;
  const g=dashLower123('rx7',Math.sign(x)*Math.min(ax,.597)),dz=z-g.z;
  if(dz<-.026||dz>.145)continue;
  // Leave native windscreen vertices exactly in their fitted plane. Only
  // obviously raised (non-glass) flags on the innermost cowl edge qualify.
  const pane=surface('rx7',0,0,x*100,z*100).y;
  if(dz<.003&&y<pane+.022)continue;
  // Rear bonnet measured at z=.80–.93, transverse crown from the intact
  // shell. The wiper recess rolls up towards its shutline from the seal.
  const hood=.875-.080*(z-.825)-.075*x*x;
  const recess=g.y+.004;
  const target=Math.min(hood-.003,lerp(recess,hood-.003,sstep(.020,.093,dz)));
  const w=(1-sstep(.612,.652,ax))*sstep(-.026,.004,dz)*(1-sstep(.096,.145,dz));
  const drop=Math.min(.082,Math.max(0,y-target))*w;
  if(drop>.00008){p[i+1]=y-drop;changed[i/3]=1;count++;maxDrop=Math.max(maxDrop,drop)}
 }
 // Recompute only the settled area's signed, area-weighted normals. Keep
 // original shell topology/UVs and every untouched paint/glazing normal.
 for(let k=0;k<I.length;k+=3){
  const ia=I[k],ib=I[k+1],ic=I[k+2];if(!changed[ia]&&!changed[ib]&&!changed[ic])continue;
  const a=ia*3,b=ib*3,c=ic*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
  for(const i of [ia,ib,ic])if(changed[i]){acc[i*3]+=nx;acc[i*3+1]+=ny;acc[i*3+2]+=nz}
 }
 for(let i=0;i<changed.length;i++)if(changed[i]){
  const j=i*3,len=Math.hypot(acc[j],acc[j+1],acc[j+2]);if(len<1e-10)continue;
  const s=acc[j]*n[j]+acc[j+1]*n[j+1]+acc[j+2]*n[j+2]<0?-1:1;
  n[j]=acc[j]*s/len;n[j+1]=acc[j+1]*s/len;n[j+2]=acc[j+2]*s/len
 }
 return {count,maxDrop}
}

// Two discrete, thin parked wipers on the FD's actual fitted windshield.
// No opaque cover across the glass or raised cowl fence. Their pivots stay
// in the recessed scuttle and each blade follows the original curvature.
function rx7Wipers160(group){
 const T=THREE,rubber=new T.MeshStandardMaterial({color:C('#202326'),roughness:.89,metalness:.015}),armMat=new T.MeshStandardMaterial({color:C('#292c30'),roughness:.63,metalness:.23});
 function bladePoint(x,setback){const e=dashLower123('rx7',x),z=e.z-setback,y=surface('rx7',0,0,x*100,z*100).y;return new T.Vector3(x,y+.005,z)}
 const pipe=(pts,r,mat,name)=>{const geom=new T.TubeGeometry(new T.CatmullRomCurve3(pts),Math.max(4,pts.length*2),r,5,false);const m=frozenMesh(geom,mat,0,name);group.add(m)};
 for(const spec of [{lo:-.49,hi:.01,back:.040,pivot:-.33},{lo:-.09,hi:.46,back:.059,pivot:.35}]){
  const pts=[];for(let i=0;i<=12;i++){const u=i/12;pts.push(bladePoint(lerp(spec.lo,spec.hi,u),spec.back+.004*Math.sin(u*Math.PI)))}
  pipe(pts,.0026,rubber,'FD160 slim parked wiper blade');
  const edge=dashLower123('rx7',spec.pivot),base=new T.Vector3(spec.pivot,edge.y-.002,edge.z+.006),joint=pts[6].clone();joint.y+=.001;
  const mid=base.clone().lerp(joint,.55);mid.y+=.002;
  pipe([base,mid,joint],.0020,armMat,'FD160 low wiper arm');
  const cap=new T.CylinderGeometry(.006,.007,.004,12);cap.translate(base.x,base.y,base.z);group.add(frozenMesh(cap,armMat,0,'FD160 flush wiper spindle'))
 }
}
