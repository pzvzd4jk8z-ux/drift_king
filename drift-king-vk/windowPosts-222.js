
function fitWindowPosts222(gl){
const c=gl.sx180;if(c?.left?.[0]){
c.left[0]=[[-158,94.2],[-149,97],[-126,103.1],[-104,109.1],[-96.5,111.2],[-87.4,114.3],[-84.4,112.0],[-83.9,95.3],[-87.1,93.25],[-122,93.3],[-149,93.3]];
delete c.loops;
}
}
function windowPostMaterial222(d,cfg,loopsFn){
if(!cfg?.left)return '';
const loops=loopsFn(cfg),q=x=>(Math.abs(x)<.000001?0:x).toFixed(5);
const atY=(poly,y)=>{const a=[];for(let i=0;i<poly.length;i++){
const p=poly[i],r=poly[(i+1)%poly.length];if((p[1]<=y)!=(r[1]<=y))a.push(p[0]+(r[0]-p[0])*(y-p[1])/(r[1]-p[1]));
}return a;};
const postSide=s=>{
const qq=loops.find(l=>l.s===s&&l.k===2),df=loops.find(l=>l.s===s&&l.k===3);if(!qq||!df)return null;
const low=Math.max(Math.min(...qq.poly.map(t=>t[1])),Math.min(...df.poly.map(t=>t[1])))+.5;
const high=Math.min(Math.max(...qq.poly.map(t=>t[1])),Math.max(...df.poly.map(t=>t[1])))-.5;
if(high-low<3)return null;
const stations=Array.from({length:9},(_,i)=>{const y=low+(high-low)*i/8;return[y*.01,Math.max(...atY(qq.poly,y))*.01,Math.min(...atY(df.poly,y))*.01]});
const field=j=>{let v=q(stations[0][j]);for(let i=1;i<stations.length;i++)v=`mix(${v},${q(stations[i][j])},smoothstep(${q(stations[i-1][0])},${q(stations[i][0])},Y))`;return v;};
const z0=Math.min(...stations.map(t=>t[1])),z1=Math.max(...stations.map(t=>t[2]));
const extent=`smoothstep(${q(z0-.05)},${q(z0-.018)},Z)*(1.-smoothstep(${q(z1+.019)},${q(z1+.05)},Z))*smoothstep(${q(low*.01-.040)},${q(low*.01-.009)},Y)*(1.-smoothstep(${q(high*.01+.010)},${q(high*.01+.060)},Y))`;
const core=`smoothstep(${q(low*.01-.004)},${q(low*.01+.005)},Y)*(1.-smoothstep(${q(high*.01-.005)},${q(high*.01+.004)},Y))*smoothstep(${field(1)}-.001,${field(1)}+.003,Z)*(1.-smoothstep(${field(2)}-.003,${field(2)}+.001,Z))`;
const frontRib=`smoothstep(${field(2)}-.047,${field(2)}-.026,Z)`;
return {extent,core,frontRib};
};
const a=postSide(1),b=postSide(-1),has=!!a&&!!b;
const side=f=>has?`(vOP.x>0.?${a[f]}:${b[f]})`:'0.';
const painted=d.id==='ae86',hasPost=has&&!painted;
return `
  // Side-window raw scan has folded thin triangles that were ignored by
  // the old outward-normal test. Only high-confidence pixels strictly
  // inside the authored glass opening can be removed, never the gasket.
  // Maintain the FD's real exterior handle at the lower aft corner.
  if(sideOpen218>.965&&X>max(.43,minSide218-.045)&&X<.83&&Y>.82${d.id==='rx7'?'&&Z>-.61':''}&&(Z<.14||X<.695))discard;
  float postExtent222=${side('extent')};
  float postCore222=${hasPost?side('core'):'0.'};
  float postFrontRib222=${d.id==='sx180'?side('frontRib'):'1.'};
  // Evaluate the physical outward flank, not a thresholded baked dark
  // texture. Be tolerant to the thin pillar's normal blend at roof edge.
  float postSurface222=smoothstep(minSide218-.045,minSide218-.006,X)*(1.-smoothstep(.795,.835,X))
    *max(smoothstep(.07,.38,vON.x*sign(vOP.x)),smoothstep(.17,.58,vON.y))*max(smoothstep(.10,.52,vExt),float(gl_FrontFacing)*.88);
  float glassProtection222=max(smoothstep(.06,.46,sideOpen218),smoothstep(.42,.64,sideEdge218));
  float postRepair222=postExtent222*postSurface222*(1.-glassProtection222);
  float postRestore222=postRepair222*(1.-smoothstep(.03,.87,postCore222));
  // Restore paint only outside the exact real divider. The old rectangular
  // postZ stripe and gray scan remnants cannot extend onto roof or door.
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(pr0s,uBodyCol,uCustOn),postRestore222);
  paintW=mix(paintW,1.,postRestore222);trimM*=1.-postRestore222;fitBdr*=1.-postRestore222;chromeM*=1.-postRestore222;lensM*=1.-postRestore222;
  lampGlowF*=1.-postRestore222;lampGlowA*=1.-postRestore222;lampGlowR*=1.-postRestore222;
  // Satin exterior garnish: normal PBR response instead of the renderer's
  // absolute near-black window-gasket clamp that flattened a whole pillar.
  float satinPost222=postCore222*postSurface222*(1.-smoothstep(.08,.48,sideOpen218))*(1.-smoothstep(.42,.64,sideEdge218));
  float postMaterial222=smoothstep(.08,.88,satinPost222);
  vec3 darkPost222=mix(vec3(.016,.020,.025),vec3(.037,.042,.049),postFrontRib222);
  diffuseColor.rgb=mix(diffuseColor.rgb,darkPost222,postMaterial222);
  // A real black plastic garnish is moderately satin; the coated RPS13
  // black quarter-glass frit receives a smoother, glass-like environment.
  trimM=mix(trimM,mix(.32,.68,postFrontRib222),postMaterial222);
  paintW*=1.-postMaterial222;chromeM*=1.-postMaterial222;lensM*=1.-postMaterial222;
  fitBdr*=1.-postMaterial222;
  lampGlowF*=1.-postMaterial222;lampGlowA*=1.-postMaterial222;lampGlowR*=1.-postMaterial222;
 `;
}
function fitR34PostGarnish222(d,gm,group,cfg,loopsFn){
if(d.id!=='r34'||!gm?.geometry||!group||!cfg?.left)return null;
const loops=loopsFn(cfg),P=[],I=[],rail=typeof windowSkin220==='function'?windowSkin220(gm):null;
const N=32,M=6,clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const edge=(loop,mesh)=>{
const a=mesh?.geometry.attributes.position,n=loop.poly.length;if(!a||a.count<n)return null;
const base=a.count-n;return Array.from({length:n},(_,i)=>[a.getX(base+i),a.getY(base+i),a.getZ(base+i)]);
};
const atY=(ps,y,rear)=>{let hit=null;for(let i=0;i<ps.length;i++){
const a=ps[i],b=ps[(i+1)%ps.length];if((a[1]<=y)===(b[1]<=y))continue;const t=(y-a[1])/(b[1]-a[1]),z=a[2]+(b[2]-a[2])*t,x=a[0]+(b[0]-a[0])*t;
if(!hit||(rear?z>hit[1]:z<hit[1]))hit=[x,z];
}return hit;};
for(const s of [-1,1]){
const q=loops.find(l=>l.s===s&&l.k===2),a=loops.find(l=>l.s===s&&l.k===3);if(!q||!a)continue;
const Q=edge(q,group.getObjectByName(`r34-quarter_${s}`)),A=edge(a,group.getObjectByName(`r34-door_${s}`));if(!Q||!A)continue;
const lo=Math.max(Math.min(...Q.map(t=>t[1])),Math.min(...A.map(t=>t[1])))+.003,hi=Math.min(Math.max(...Q.map(t=>t[1])),Math.max(...A.map(t=>t[1])))-.003;
if(hi-lo<.15)continue;
const rows=[];for(let i=0;i<=N;i++){
const t=i/N,y=lo+(hi-lo)*t,q=atY(Q,y,true),a=atY(A,y,false);if(!q||!a)break;
const taper=.0015*Math.pow(Math.abs(2*t-1),5);let z0=q[1]+.002+taper,z1=a[1]-.002-taper;if(z1-z0<.010)break;
if(z1-z0>.115){const mid=(z0+z1)*.5;z0=mid-.0575;z1=mid+.0575;}
const row=[];for(let j=0;j<=M;j++){
const u=j/M,z=z0+(z1-z0)*u,blend=clamp((z-q[1])/(a[1]-q[1]),0,1),near=s*(q[0]+(a[0]-q[0])*blend)+.0045,bow=Math.sin(Math.PI*u),sample=rail?.(s,y,z,near);
const target=sample&&sample.error<.022?clamp(sample.x+.001,near-.003,near+.012):near;
row.push([near+(target-near)*bow,y,z]);
}rows.push(row);
}
if(rows.length!==N+1)continue;
for(let pass=0;pass<2;pass++){const next=rows.map(r=>r.map(v=>v.slice()));for(let i=1;i<N;i++)for(let j=1;j<M;j++)next[i][j][0]=(rows[i-1][j][0]+2*rows[i][j][0]+rows[i+1][j][0])/4;for(let i=1;i<N;i++)for(let j=1;j<M;j++)rows[i][j][0]=next[i][j][0];}
const base=P.length/3;
for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
const [x,y,z]=rows[i][j];P.push(s*x,y,z);if(i&&j){const k=base+i*(M+1)+j;if(s>0)I.push(k-M-2,k-1,k,k-M-2,k,k-M-1);else I.push(k-M-2,k,k-1,k-M-2,k-M-1,k)}
}
}
if(!I.length)return null;
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
const m=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({color:new THREE.Color(.037,.042,.049),side:THREE.DoubleSide,roughness:.48,metalness:.035,clearcoat:.32,clearcoatRoughness:.35,envMap:gm.material?.envMap||null,envMapIntensity:.62}));
m.name='R34 fitted satin B-pillar garnish 222';m.userData.noDmg=true;m.userData.postGarnish222=true;group.add(m);return m;
}
