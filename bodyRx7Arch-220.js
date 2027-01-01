
function rx7ArchRows220(ix,start,stations,width){
const rows=Array.from({length:stations},()=>new Int32Array(width+1).fill(-1));
const assign=(i,k,v)=>{if(rows[i][k]!==-1&&rows[i][k]!==v)throw Error('RX7 arch row topology');rows[i][k]=v};
for(let i=0;i<stations-1;i++)for(let k=0;k<width;k++){
const t=start+6*(i*width+k),a=ix[t],positive=ix[t+1]===ix[t+4]&&ix[t+2]===ix[t+3];
const b=positive?ix[t+1]:ix[t+2],c=positive?ix[t+2]:ix[t+1],d=positive?ix[t+5]:ix[t+4];
assign(i,k,a);assign(i+1,k,b);assign(i,k+1,c);assign(i+1,k+1,d);
}
return rows;
}
function rx7ArchRecipe220(m,w,q){
const count=w.seamSamples,paintEnd=m.groups[0].count,linerStart=m.groups[1].start;
if(count<100||paintEnd!==(count-1)*66||linerStart!==paintEnd||m.i.length!==linerStart+(count-1)*6)throw Error('RX7 arch construction schema');
const grid=rx7ArchRows220(m.i,0,count,10),lip=rx7ArchRows220(m.i,(count-1)*60,count,1),liner=rx7ArchRows220(m.i,linerStart,count,1),
orig=m.a.position.v,oldN=m.a.normal.v,P=orig.slice(),N=oldN.slice(),cy=w.center[0],cz=w.center[1],R=.3157,ri=R+.032,cl=x=>Math.max(-.9,Math.min(.9,x)),sm=x=>x*x*(3-2*x);
const oldTheta=grid.map(row=>{const k=row[0]*3;return Math.atan2(orig[k+1]-cy,cz-orig[k+2])});
for(let i=1;i<count;i++){while(oldTheta[i]<oldTheta[i-1]-Math.PI)oldTheta[i]+=2*Math.PI;while(oldTheta[i]>oldTheta[i-1]+Math.PI)oldTheta[i]-=2*Math.PI}
const lo=Math.asin(cl((orig[grid[0][0]*3+1]-R)/ri)),hi=Math.PI-Math.asin(cl((orig[grid[count-1][0]*3+1]-R)/ri)),span=oldTheta[count-1]-oldTheta[0];
const move=(id,y,z)=>{P[id*3+1]=y;P[id*3+2]=z};
for(let i=0;i<count;i++){
const a=lo+(hi-lo)*(oldTheta[i]-oldTheta[0])/span,y=R+ri*Math.sin(a),z=cz-ri*Math.cos(a),k=grid[i][0]*3,dy=y-orig[k+1],dz=z-orig[k+2];
for(let j=0;j<10;j++){const v=grid[i][j],t=1-sm(j/10);move(v,orig[v*3+1]+dy*t,orig[v*3+2]+dz*t)}
for(const v of lip[i])move(v,y,z);
move(liner[i][0],y,z);
const inside=ri-(q<2?.025:-.010);
move(liner[i][1],R+inside*Math.sin(a),cz-inside*Math.cos(a));
}
const v=(a,id)=>new THREE.Vector3().fromArray(a,id*3);
for(let i=0;i<count;i++){
let a=i,b=i;while(a>0&&Math.abs(oldTheta[i]-oldTheta[a])<.040)a--;while(b<count-1&&Math.abs(oldTheta[b]-oldTheta[i])<.040)b++;
for(let j=0;j<10;j++){
const k=grid[i][j],old=v(oldN,k).normalize(),u=v(P,grid[b][j]).sub(v(P,grid[a][j])),w0=v(P,grid[i][Math.min(10,j+1)]).sub(v(P,grid[i][Math.max(0,j-1)])),n=u.cross(w0).normalize();
if(n.lengthSq()<.5)continue;if(n.dot(old)<0)n.negate();
n.lerp(old,sm(Math.max(0,(j-7)/3))).normalize().toArray(N,k*3);
}
}
const sum=new Float32Array(P.length),touch=new Set();
for(let i=(count-1)*60;i<m.i.length;i+=3){const [a,b,c]=m.i.subarray(i,i+3),n=v(P,b).sub(v(P,a)).cross(v(P,c).sub(v(P,a)));for(const k of [a,b,c]){touch.add(k);sum[k*3]+=n.x;sum[k*3+1]+=n.y;sum[k*3+2]+=n.z}}
for(const k of touch){const n=v(sum,k);if(n.lengthSq()>1e-16)n.normalize().toArray(N,k*3)}
for(let i=0;i<count;i++){const k=grid[i][10];P.set(orig.subarray(3*k,3*k+3),3*k);N.set(oldN.subarray(3*k,3*k+3),3*k)}
m.a.position={size:3,v:P};m.a.normal={size:3,v:N};m.archFit220={stations:count,ri,R};return m.archFit220;
}
function rx7ArchEnamel220(wheels){
const a=(q,f)=>{const w=wheels?.[q];return (w?.[f]??(q<2?1.28:-1.145)).toFixed(5)};
return `
 float fdAxle220=Z>0.?(vOP.x>0.?${a(0,'cz')}:${a(1,'cz')}):(vOP.x>0.?${a(2,'cz')}:${a(3,'cz')});
 float fdRad220=length(vec2(Y-.3157,Z-fdAxle220));
 float fdWing220=smoothstep(.328,.353,fdRad220)*(1.-smoothstep(.555,.650,fdRad220))
 *smoothstep(.60,.71,X)*smoothstep(.45,.55,Y)*(1.-smoothstep(.88,.96,Y))
 *smoothstep(.48,.72,vExt)*max(smoothstep(.26,.65,vON.x*sign(vOP.x)),smoothstep(.20,.62,vON.y))
 *(1.-smoothstep(1.70,1.84,Z))*smoothstep(-1.83,-1.69,Z)
 *(1.-smoothstep(.07,.27,max(nativeCov,rubber)))*(1.-cin);
 // Recolour only paint rejected by the baked scan classifier. Preserve the
 // underlying normal and ordinary material response; real liner uses another material.
 fdWing220*=1.-smoothstep(.40,.85,paintW);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(pr0s,uBodyCol,uCustOn),fdWing220);
 paintW=mix(paintW,1.,fdWing220);trimM*=1.-fdWing220;chromeM*=1.-fdWing220;lensM*=1.-fdWing220;
 lampGlowF*=1.-fdWing220;lampGlowA*=1.-fdWing220;lampGlowR*=1.-fdWing220;fitBdr*=1.-fdWing220;
 `;
}
const FD_HOOD220={"x0":0,"dx":0.05,"nx":17,"z0":0.6,"dz":0.05,"nz":29,"Y":[9049,9043,9025,8995,8954,8901,8837,8764,8685,8606,8532,8474,8433,8392,8320,8172,7885,8861,8855,8840,8814,8780,8737,8689,8636,8582,8530,8485,8452,8430,8401,8337,8197,7924,8804,8800,8789,8770,8745,8715,8681,8644,8607,8571,8540,8516,8496,8463,8390,8238,7955,8786,8784,8776,8763,8746,8726,8702,8676,8650,8624,8600,8579,8557,8515,8428,8256,7949,8769,8767,8762,8752,8740,8724,8707,8688,8668,8648,8628,8608,8583,8534,8432,8238,7900,8752,8750,8745,8736,8725,8712,8697,8680,8664,8646,8628,8609,8581,8524,8408,8190,7814,8733,8731,8725,8716,8704,8690,8674,8657,8641,8624,8606,8586,8556,8492,8362,8118,7700,8712,8709,8702,8691,8676,8659,8641,8622,8604,8585,8567,8547,8514,8445,8301,8031,7565,8688,8685,8676,8662,8644,8623,8600,8578,8556,8536,8516,8495,8462,8388,8232,7934,7417,8661,8657,8647,8629,8607,8581,8554,8527,8502,8479,8459,8438,8405,8328,8160,7835,7263,8630,8626,8613,8593,8567,8536,8505,8474,8446,8421,8400,8381,8350,8272,8093,7739,7112,8595,8590,8576,8553,8523,8490,8455,8421,8391,8366,8346,8330,8302,8224,8036,7655,6971,8555,8549,8534,8509,8478,8443,8406,8371,8340,8316,8299,8288,8265,8189,7994,7587,6846,8508,8503,8487,8462,8430,8394,8357,8322,8293,8271,8258,8253,8237,8164,7963,7531,6734,8455,8449,8433,8408,8376,8341,8305,8272,8245,8227,8219,8221,8212,8144,7937,7482,6633,8393,8388,8372,8348,8317,8283,8249,8218,8195,8181,8179,8187,8187,8122,7911,7436,6539,8323,8318,8303,8280,8251,8218,8187,8160,8140,8131,8134,8149,8155,8095,7880,7386,6448,8243,8238,8224,8203,8175,8146,8117,8093,8077,8072,8080,8101,8113,8056,7838,7329,6357,8153,8148,8135,8115,8090,8063,8037,8016,8004,8003,8015,8040,8056,8000,7779,7259,6262,8051,8047,8034,8016,7993,7968,7945,7928,7918,7920,7934,7961,7979,7923,7699,7172,6160,7936,7932,7921,7904,7883,7861,7840,7824,7817,7820,7835,7861,7877,7819,7592,7061,6047,7809,7805,7795,7779,7759,7738,7719,7705,7698,7700,7713,7736,7746,7683,7452,6923,5921,7667,7663,7653,7638,7619,7599,7581,7566,7558,7558,7566,7581,7582,7509,7273,6751,5777,7509,7506,7496,7481,7463,7442,7423,7406,7395,7389,7389,7393,7378,7292,7051,6542,5611,7336,7333,7323,7307,7288,7266,7244,7223,7206,7192,7180,7167,7132,7027,6780,6290,5422,7146,7142,7132,7115,7093,7068,7041,7015,6989,6963,6935,6899,6838,6710,6455,5990,5204,6938,6934,6922,6902,6877,6847,6814,6779,6741,6699,6650,6586,6491,6334,6070,5637,4955,6711,6706,6692,6669,6639,6602,6560,6513,6460,6398,6322,6223,6086,5894,5619,5226,4671,6465,6459,6442,6414,6377,6331,6277,6215,6142,6056,5947,5806,5620,5386,5097,4752,4348]};
function rx7HoodHeight220(x,z){
const t=FD_HOOD220,u=Math.max(0,Math.min(t.nx-1,Math.abs(x)/t.dx)),v=Math.max(0,Math.min(t.nz-1,(z-t.z0)/t.dz)),i=Math.floor(u),j=Math.floor(v),get=(i,j)=>t.Y[Math.max(0,Math.min(t.nz-1,j))*t.nx+Math.max(0,Math.min(t.nx-1,i))],cr=(a,b,c,d,k)=>b+.5*k*(c-a+k*(2*a-5*b+4*c-d+k*(3*(b-c)+d-a))),row=k=>cr(get(i-1,k),get(i,k),get(i+1,k),get(i+2,k),u-i);
return .0001*cr(row(j-1),row(j),row(j+1),row(j+2),v-j);
}
function rx7HoodFair220(shells){
const sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*u*(10+u*(6*u-15))};
const moves=new Map(),key=(x,y,z)=>[x,y,z].map(v=>Math.round(v*2000)).join(':'),normal=(x,z)=>new THREE.Vector3((rx7HoodHeight220(x-.003,z)-rx7HoodHeight220(x+.003,z))/.006,1,(rx7HoodHeight220(x,z-.003)-rx7HoodHeight220(x,z+.003))/.006).normalize();
for(const g of new Set(shells)){
const P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt,paint=g.groups.length?new Uint8Array(P.count):null;
if(paint)for(const r of g.groups)if(r.materialIndex===0)for(let k=r.start;k<r.start+r.count;k++)paint[g.index.getX(k)]=1;
for(let i=0;i<P.count;i++){
if(paint?!paint[i]:E&&E.getX(i)<.37)continue;
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),xx=Math.abs(x);
if(xx>.75||z<.72||z>1.965||y<.56||y>.98||N.getY(i)<.16)continue;
const n=normal(x,z),dot=n.x*N.getX(i)+n.y*N.getY(i)+n.z*N.getZ(i),err=rx7HoodHeight220(x,z)-y;
const w=sm(.72,.86,z)*sm(1.965,1.88,z)*sm(.75,.68,xx)*sm(.56,.64,y)*sm(.070,.039,Math.abs(err))*sm(.20,.62,dot);
if(w<.001)continue;const d=Math.max(-.030,Math.min(.030,err))*w,K=key(x,y,z),q=moves.get(K);
if(!q||w>q.w)moves.set(K,{d,w,n});
}
}
let count=0,maxMove=0;
for(const g of new Set(shells)){
const P=g.attributes.position,N=g.attributes.normal;
for(let i=0;i<P.count;i++){
const q=moves.get(key(P.getX(i),P.getY(i),P.getZ(i)));if(!q)continue;
P.setY(i,P.getY(i)+q.d);const a=new THREE.Vector3().fromBufferAttribute(N,i);
if(a.dot(q.n)>.25){a.lerp(q.n,q.w*.97).normalize();N.setXYZ(i,a.x,a.y,a.z)}
count++;maxMove=Math.max(maxMove,Math.abs(q.d));
}
P.needsUpdate=N.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
}
return {count,maxMove};
}
const FD_ARCH_N220=[[0.08094426,-0.2359689,0.06192617,0.02978642,-0.21032143,0.17811524,-0.03190132,0.06397328,0.07738753,0.05233386,-0.1191578,-0.04144419,-0.01307685,-0.00206694,-0.04947026,-0.03944631,0.04613578,-0.01385623,-5.489e-05,0.01555025,-0.00233106,-0.02617904,-0.03422951,0.02446833,0.00354194,0.00643842,0.01640989,-0.00217012],[0.02685786,-0.0350544,-0.07571362,0.01363456,-0.17670797,0.15824477,0.00852611,0.0628901,-0.02164009,0.03144391,0.01499916,-0.0153921,-0.02640753,-0.00285817,-0.01160083,-0.05296377,0.00198266,-0.01091444,0.00511668,0.00163099,-0.00043156,0.00218232,-0.02889785,-0.00163796,-0.00790787,0.00625709,0.00638379,-0.00015862]];
function rx7ArchShoulderNormals220(shells,wheels){
const C=Math.cos(.59),S=Math.sin(.59),R=.3157,ri=.3477,sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*u*(10+u*(6*u-15))};
const stations=[{cz:wheels?.[0]?.cz??1.26365,x:.8314},{cz:wheels?.[2]?.cz??-1.12793,x:.8799}];
let changed=0;
for(const g of new Set(shells)){
const P=g.attributes.position,N=g.attributes.normal,E=g.attributes.aExt,paint=g.groups.length?new Uint8Array(P.count):null;
if(paint)for(const r of g.groups)if(r.materialIndex===0)for(let k=r.start;k<r.start+r.count;k++)paint[g.index.getX(k)]=1;
for(let i=0;i<P.count;i++){
if(paint?!paint[i]:E&&E.getX(i)<.37)continue;
const x=P.getX(i),y=P.getY(i),z=P.getZ(i),xx=Math.abs(x),s=Math.sign(x),id=z>0?0:1,w=stations[id],vc=R*C-w.x*S;
if(xx<.59||y<.31||y>.94||Math.abs(z-w.cz)>.69)continue;
const calc=(u,v)=>{const a=Math.atan2((v-vc)/C,w.cz-u),r=Math.hypot(u-w.cz,(v-vc)/C),t=(r-ri)/.32,ang=[1,Math.sin(a),Math.cos(a),Math.sin(2*a),Math.cos(2*a),Math.sin(3*a),Math.cos(3*a)];let h=w.x*C+(R+ri*Math.sin(a))*S,j=0;for(let k=1;k<=4;k++)for(const p of ang)h+=FD_ARCH_N220[id][j++]*Math.pow(t,k)*p;return h};
const u=z,v=y*C-xx*S,r=Math.hypot(u-w.cz,(v-vc)/C),a=Math.atan2((v-vc)/C,w.cz-u);
if(r<ri-.01||r>.67||a<-.17||a>Math.PI+.17)continue;
const hu=(calc(u+.003,v)-calc(u-.003,v))/.006,hv=(calc(u,v+.003)-calc(u,v-.003))/.006,n=new THREE.Vector3(s*(C+hv*S),S-hv*C,-hu).normalize(),on=new THREE.Vector3().fromBufferAttribute(N,i),dot=n.dot(on),error=Math.abs(xx*C+y*S-calc(u,v));
let k=sm(ri+.002,ri+.030,r)*(1-sm(.58,.67,r))*sm(.59,.68,xx)*sm(.31,.44,y)*sm(-.17,.08,a)*(1-sm(Math.PI-.08,Math.PI+.17,a))*sm(.16,.54,dot)*(1-sm(.033,.065,error));
if(k<.005)continue;
if(id===0)k*=1-sm(1.72,1.88,z);
on.lerp(n,k*.96).normalize();N.setXYZ(i,on.x,on.y,on.z);changed++;
}
N.needsUpdate=true;
}
return changed;
}
