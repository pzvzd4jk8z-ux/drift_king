
function r34Rim222(theta,main,k){
const A=Math.cos(theta),B=Math.sin(theta);
const s=main?1-.036*Math.max(0,A)*Math.abs(B)**1.4:1;
return [A*s/(Math.abs(A)**k+Math.abs(B)**k)**(1/k),B*s/(Math.abs(A)**k+Math.abs(B)**k)**(1/k)];
}
function r34TailShadow222(tails){
return tails.map(([x,y,r,z])=>'if(Z< -'+((z-165)/1000).toFixed(4)+'&&length(vec2(X,Y)-vec2('+x+'.0,'+y+'.0)*.001)<'+(r*.000974).toFixed(6)+')discard;').join(' ');
}
function r34LampCuts222(specs,axes,depthOnly=false){
const fmt=n=>n.toFixed(7),vec=v=>'vec3('+v.map(fmt).join(',')+')';
return specs.map(([o,sl,[w,h,k,r,b,t]],i)=>{
const [U,V,N]=axes(sl).map(v=>vec(v.toArray()));
return `{
   vec3 rel222=vec3(X,Y,Z)-${vec(o.map(n=>n*.001))};
   float d222=dot(rel222,${N}),u222=dot(rel222,${U})/${fmt(w*.001)};
   if(abs(u222)<1.36&&d222>-.142&&d222<.134){
    float v222=(dot(rel222,${V})-${fmt(.001*r)}*u222-${fmt(.001*b)}*(1.-2.*u222*u222))/(${fmt(.001*h)}+${fmt(.001*t)}*u222);
    float rad222=pow(pow(abs(u222),${fmt(k)})+pow(abs(v222),${fmt(k)}),1./${fmt(k)});
    vec2 sn222=normalize(vec2(u222,v222)+vec2(1e-8,0.));
    float edge222=rad222/${i===0?'(1.-.036*max(0.,sn222.x)*pow(abs(sn222.y),1.4))':'1.'};
    if(edge222<1.)discard;
    ${depthOnly?'':`if(edge222<1.26&&hasK>.5){diffuseColor.rgb=mix(pr0s,uBodyCol,uCustOn);paintW=1.;lensM=0.;chromeM=0.;trimM=0.;lampGlowF=0.;lampGlowA=0.;}`}
   }
  }`;
}).join('\n')+(depthOnly?'':'if(X>.49&&X<.726&&Z>1.96&&Y>.509&&Y<.644){diffuseColor.rgb=mix(pr0s,uBodyCol,uCustOn);paintW=1.;lensM=0.;trimM=0.;lampGlowF=0.;}');
}
const R34_REAR_SEAT222={
outer:{base:2172,bx:7.55,by:2.44,rows:[[2177,2178,2176,2176,2178,2177,2179,2178,2177,2178,2174,2172,2173,2169,2167,2167,2167,2166,2165,2164,2164,2159,2150,2147,2150,2159,2166,2167,2167,2166,2164,2157,2150,2143,2141,2140,2178,2153,2163,2166,2167,2168,2167,2166,2164,2164,2164,2164,2163,2160,2155,2148,2148,2148,2149,2153,2156,2162,2169,2176,2178,2177,2176,2177],[2169,2178,2178,2178,2178,2176,2173,2170,2165,2176,2175,2167,2173,2171,2168,2165,2162,2159,2157,2175,2176,2172,2167,2162,2156,2154,2150,2146,2144,2144,2144,2145,2152,2160,2172,2175,2152,2141,2147,2153,2158,2162,2165,2167,2169,2170,2170,2170,2168,2164,2160,2156,2155,2153,2152,2143,2138,2139,2139,2148,2139,2147,2153,2159]]},
inner:{base:2185,bx:-3.50,by:-.5,rows:[[2150,2155,2160,2165,2170,2175,2179,2183,2187,2188,2175,2163,2152,2153,2154,2154,2155,2155,2156,2156,2156,2155,2155,2154,2153,2152,2152,2154,2158,2163,2166,2169,2172,2173,2172,2171,2169,2164,2160,2164,2161,2159,2163,2165,2168,2169,2172,2174,2175,2176,2176,2176,2175,2173,2171,2166,2159,2152,2175,2179,2172,2142,2142,2144],[2157,2151,2146,2146,2146,2147,2150,2153,2155,2158,2161,2164,2165,2165,2166,2166,2165,2165,2165,2165,2167,2168,2170,2168,2165,2162,2161,2161,2159,2154,2155,2158,2161,2172,2178,2183,2188,2184,2180,2175,2171,2173,2179,2181,2183,2184,2184,2183,2182,2180,2177,2174,2170,2166,2161,2156,2152,2147,2145,2163,2183,2178,2170,2163]]}
};
function r34RearPlane222(outer,rad,a){if(typeof r34RearPlane223==='function')return r34RearPlane223(outer,rad,a);
const fit=R34_REAR_SEAT222[outer?'outer':'inner'];
return fit.base+rad*(fit.bx*Math.cos(a)+fit.by*Math.sin(a));
}
function r34RearSeat222(outer,side,rad,a){if(typeof r34RearSeat223==='function')return r34RearSeat223(outer,side,rad,a);
const fit=R34_REAR_SEAT222[outer?'outer':'inner'],plane=r34RearPlane222(outer,rad,a);
if(rad<.925)return plane;
const t=(a/(2*Math.PI)*64+64)%64,i=Math.floor(t),u=t-i,j=(i+1)%64,q=fit.rows[side>0?1:0];
const local=k=>.78*q[k]+.22*(q[(k+63)%64]+2*q[k]+q[(k+1)%64])*.25;
const seat=local(i)+(local(j)-local(i))*u-1.6;
const w=Math.min(1,Math.max(0,(rad-.925)/.105)),s=w*w*(3-2*w);
return plane+(seat-plane)*s;
}
function r34Optics222(solid,clear,mark,axes,specs,tails){
const V=THREE.Vector3,black=[.008,.010,.014,.43,.12],gasket=[.015,.018,.021,.64,.04],chrome=[.72,.77,.82,.16,.90],
shade=[.09,.105,.128,.31,.52],bright=[.89,.91,.94,.13,.86],dark=[.038,.046,.057,.27,.68];
const put=(g,p,m)=>{g.pos.push(...p);g.col.push(...m.slice(0,3));g.finish.push(m[3],m[4],m[5]||0)};
function grid(g,n,m,side,fn,reverse=false){
const first=g.pos.length/3,flip=(side<0)!==reverse;
for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
fn(j/n,i/m,i,j);
if(!i||!j)continue;const a=first+(i-1)*(n+1)+j-1,d=a+n+1;
if(!flip)g.idx.push(a,d,a+1,d,d+1,a+1);else g.idx.push(a,a+1,d,d,a+1,d+1);
}
}
for(const [unit,[o,sl,[w,h,k,r,b,t],oldModules,fit]] of specs.entries()){
const [U,VY,N]=axes(sl),[c,ax,ay,xx,yy,xy]=fit,main=unit===0;
const depth=(u,v)=>c+ax*u+ay*v+xx*u*u+yy*v*v+xy*u*v;
const zAt=(x,y)=>{const u=x/w;return depth(u,(y-r*u-b*(1-2*u*u))/(h+t*u));};
const pos=(u,v)=>[w*u,(h+t*u)*v+r*u+b*(1-2*u*u)];
for(const side of [-1,1]){
const finish=mark(solid,clear,side,'front',main),origin=new V(...o);
const vtx=(g,x,y,z,mat)=>{
const p=origin.clone().addScaledVector(U,x).addScaledVector(VY,y).addScaledVector(N,z);
put(g,[p.x*.001*side,p.y*.001,p.z*.001],mat);
};
const rows=(g,table,n=96)=>grid(g,n,table.length-1,side,(a,f,i)=>{
const [rad,dz,mat]=table[i],q=r34Rim222(2*Math.PI*a,main,k),u=q[0]*rad,v=q[1]*rad,[x,y]=pos(u,v);
vtx(g,x,y,depth(u,v)+dz,mat);
});
rows(solid,[[.001,-108,black],[.90,-108,black],[.95,-78,black],[.952,-13,black],[.965,-6,shade],[.978,-3,black],[.989,-3,gasket],[1.015,-4,gasket],[1.018,-104,black]]);
rows(clear,Array.from({length:15},(_,j)=>[.001+.979*j/14,2-3.1*(j/14)**2,black]));
if(main){
for(const [cx,cy,hw,hh,exp,d,bulbHue] of [[-117,1,69,44,3.25,43,[.88,.92,.95]], [39,5,85,47,3.7,46,[.87,.84,.72]]]){
const bowlRows=[.001,.17,.34,.51,.68,.82,.92,1,1.035],prof=[1,.98,.90,.77,.58,.36,.15,.06,.12];
grid(solid,64,bowlRows.length-1,side,(a,f,i,j)=>{
const th=2*Math.PI*a,A=Math.cos(th),B=Math.sin(th),s=bowlRows[i]/(Math.abs(A)**exp+Math.abs(B)**exp)**(1/exp),x=cx+hw*A*s,y=cy+hh*B*s+.025*(x-cx);
const facet=(.58*Math.cos((x-cx)/hw*Math.PI*3)+.18*Math.cos(th*8))*Math.sin(Math.PI*Math.min(1,bowlRows[i]));
const dz=-d*prof[i]-5+facet,lum=.88+.075*Math.cos((x-cx)/hw*Math.PI*1.5)+.035*Math.cos((y-cy)/hh*Math.PI*2);
const mat=i===8?black:i===7?bright:i===6?chrome:[chrome[0]*lum,chrome[1]*lum,chrome[2]*lum,.15,.91];
vtx(solid,x,y,zAt(x,y)+dz,mat);
});
grid(solid,28,6,side,(a,f,i)=>{
const rad=[.1,.95,1,.76,.62,.34,.04][i]*8.4,zz=[-45,-42,-37,-28,-23,-21,-19][i],x=cx+rad*Math.cos(a*2*Math.PI),y=cy+rad*Math.sin(a*2*Math.PI);
vtx(solid,x,y,zAt(x,y)+zz,i<3?dark:i===3?chrome:[...bulbHue,.20,.46,i===6?.54:.17]);
});
}
grid(solid,24,12,side,(a,f,i,j)=>{
const u=.62+.315*a,lim=Math.pow(Math.max(.001,.925**k-Math.abs(u)**k),1/k),v=(2*f-1)*lim,[x,y]=pos(u,v);
const rib=(j%3===0?-.75:j%3===1?.60:.08),mid=.58+.24*Math.cos((f-.5)*Math.PI);
vtx(solid,x,y,zAt(x,y)-12+rib+2.9*Math.sin(a*Math.PI),[.47*mid,.51*mid,.55*mid,.24,.71]);
});
}else{
grid(solid,48,12,side,(a,f,i,j)=>{
const u=(2*a-1)*.924,lim=Math.pow(Math.max(.001,.93**k-Math.abs(u)**k),1/k),v=(2*f-1)*lim,[x,y]=pos(u,v);
const rib=j%4===0?-.9:j%4===2?1.15:0,bright=.65+.26*Math.cos((f-.5)*Math.PI)+.08*Math.cos(j*Math.PI/2);
vtx(solid,x,y,zAt(x,y)-8+rib+2.2*(1-u*u)*Math.cos(v*Math.PI/2),[.89*bright,.215*bright,.012*bright,.23,.33]);
});
}
finish();
}
}
for(const [x,y,R,z] of tails)for(const side of [-1,1]){
const outer=R>90,done=mark(solid,clear,side,'round',outer);
const lens=(r,i,j)=>{
const a=j*Math.PI/32,cell=.93+.026*Math.cos(16*a)+.012*Math.sin(32*a);
if(!outer&&r<.565){const tone=.82+.17*(1-r/.565)**2;return [.95*cell*tone,.29*cell*tone,.008*cell,.23,.28,0];}
if(outer&&r<.41)return [.43*cell*(.83+.18*(1-r/.41)**2),.005*cell,.009*cell,.24,.24,-.91];
const tone=.9+.08*Math.cos((r-.64)*Math.PI*5.2);return [.80*cell*tone,.008*cell,.016*cell,.21,.27,outer?-.73:-.40];
};
const spin=(g,profile)=>{
const start=g.pos.length/3;
profile.forEach(([rad,d,m],i)=>{
for(let j=0;j<64;j++){
const a=j*Math.PI/32,mat=m||lens(rad,i,j);
const rib=g===solid&&!m&&rad>.35&&rad<.90?.12*Math.cos(16*a):0;
put(g,[.001*side*(x+R*rad*Math.cos(a)),.001*(y+R*rad*Math.sin(a)),-.001*((g===clear?r34RearPlane222(outer,rad,a):r34RearSeat222(outer,side,rad,a))+d+rib)],mat);
if(i){const p=start+64*i+j,q=start+64*i+(j+1)%64;if(side>0)g.idx.push(p-64,q-64,p,p,q-64,q);else g.idx.push(p-64,p,q-64,p,q,q-64);}
}
});
};
spin(solid,outer?[
[.001,-1.7,null],[.22,-2.5,null],[.385,-4.5,null],[.410,-7.1,[.25,.004,.008,.27,.25,-.30]],[.438,-7.3,null],[.51,-7.7,null],[.63,-6.8,null],[.79,-5.2,null],[.89,-4.7,null],[.925,-3.6,null],[.948,-2,shade],[.971,-1,gasket],[.996,.4,gasket],[1.032,-.6,gasket],[1.00,-12,black],[.95,-105,black]
]:[
[.001,-1.8,null],[.24,-2.7,null],[.44,-4.5,null],[.545,-6.4,null],[.565,-6.9,dark],[.583,-6.3,null],[.67,-6.5,null],[.78,-5.3,null],[.89,-4.8,null],[.925,-3.6,null],[.948,-2,shade],[.971,-1,gasket],[.996,.4,gasket],[1.032,-.6,gasket],[1.00,-12,black],[.95,-105,black]
]);
spin(clear,Array.from({length:10},(_,i)=>[i*.96/9,8-7*(i/9)**2,black]));
done();
}
return true;
}
