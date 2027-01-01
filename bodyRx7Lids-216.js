
const rx7LidPlanes216=(()=>{
const paths=[
[[.490,1.535],[.542,1.515],[.662,1.515],[.728,1.550],4],
[[.728,1.550],[.780,1.577],[.795,1.635],[.776,1.687],4],
[[.776,1.687],[.751,1.793],[.690,1.901],[.607,1.933],5],
[[.607,1.933],[.553,1.949],[.494,1.943],[.467,1.918],4],
[[.467,1.918],[.446,1.898],[.447,1.866],[.448,1.837],3],
[[.448,1.837],[.451,1.748],[.460,1.650],[.474,1.570],3],
[[.474,1.570],[.477,1.551],[.483,1.539],[.490,1.535],3]
];
const points=[];
for(const [a,b,c,d,N] of paths)for(let i=0;i<N;i++){
const t=i/N,u=1-t;points.push(a.map((x,j)=>u*u*u*x+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j]));
}
return points.map(([x,z],i)=>{const [X,Z]=points[(i+1)%points.length],dx=X-x,dz=Z-z,l=Math.hypot(dx,dz),nx=dz/l,nz=-dx/l;return [nx,nz,nx*x+nz*z]});
})();
function rx7LidDistance216(x,z){x=Math.abs(x);let d=-1;for(const [a,b,c] of rx7LidPlanes216)d=Math.max(d,a*x+b*z-c);return d}
const lidGLSL215=lidGLSL07;
lidGLSL07=function(id){
const base=lidGLSL215(id);if(id!=='rx7')return base;
const f=x=>x.toFixed(7),planes=rx7LidPlanes216.map(([a,b,c])=>`fd216=max(fd216,dot(vec2(${f(a)},${f(b)}),vec2(x07,z07))-(${f(c)}));`).join('');
const start=base.indexOf('if(f07&&z07>1.54&&x07>.412){'),end=base.indexOf('  }',start);
if(start<0||end<0)return base;
const field=`if(f07&&z07>1.485&&x07>.395){float fd216=-1.;${planes}
    seam07=min(fd216>.003?seam07:1.,abs(fd216));
   }`;
return base.slice(0,start)+field+base.slice(end+3);
};
function rx7LidPaint216(){return `
 float lidPaint216=smoothstep(.35,.52,vExt)*smoothstep(.38,.60,vON.y)*smoothstep(.608,.683,Y)
 *smoothstep(.386,.437,X)*(1.-smoothstep(.777,.817,X))*smoothstep(1.46,1.53,Z)*(1.-smoothstep(1.945,2.018,Z));
 lidPaint216*=1.-smoothstep(.10,.30,max(winMask,fitBdr));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(pr0s,uBodyCol,uCustOn),lidPaint216);
 paintW=mix(paintW,1.,lidPaint216);trimM*=1.-lidPaint216;chromeM*=1.-lidPaint216;lensM*=1.-lidPaint216;
 lampGlowF*=1.-lidPaint216;lampGlowA*=1.-lidPaint216;lampGlowR*=1.-lidPaint216;
 `}
const rx7LidHeight216=[
[809,808,808,805,818,811],[803,803,802,800,812,805],
[796,796,796,794,807,796],[789,790,789,790,797,785],
[781,781,782,781,785,771],[772,772,773,771,772,755],
[761,763,763,761,758,740],[750,751,752,744,738,704],
[738,739,739,730,714,656],[725,726,724,710,684,570],
[710,711,705,686,647,536],[695,690,680,657,597,517],
[671,661,650,625,580,510],[649,637,618,584,548,490],
[624,606,580,544,500,450]
];
function rx7LidSurface216(x,z){
const sample=(a,t)=>{t=Math.max(0,Math.min(a.length-1.00001,t));let i=Math.floor(t),u=t-i,A=a[i],B=a[i+1],m=(B-a[Math.max(0,i-1)])*.5,n=(a[Math.min(a.length-1,i+2)]-A)*.5,v=A+u*(m+u*(3*(B-A)-2*m-n+u*(m+n-2*(B-A))));return Math.max(Math.min(A,B),Math.min(Math.max(A,B),v))};
const u=(Math.abs(x)-.39)/.08,t=(z-1.43)/.04;
const k=Math.max(0,Math.min(rx7LidHeight216.length-1.00001,t)),i=Math.floor(k),start=Math.max(0,i-1),end=Math.min(rx7LidHeight216.length-1,i+2),q=[];
for(let j=start;j<=end;j++)q.push(sample(rx7LidHeight216[j],u));
return sample(q,k-start)*.001;
}
function rx7LidFair216(shells){
const sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
const field=(x,y,z)=>{let a=Math.abs(x);if(a<.37||a>.81||z<=1.43||z>=1.99||y<=.55||y>.90)return null;
const h=rx7LidSurface216(x,z),dy=h-y;
const w=sm(.37,.445,a)*sm(.81,.765,a)*sm(1.43,1.54,z)*sm(1.99,1.93,z)*sm(.55,.625,y)*sm(.074,.026,Math.abs(dy));
if(!w)return null;return {w,dy:Math.max(-.022,Math.min(.022,dy))*w};
};
const key=(x,y,z)=>`${Math.round(x*1e5)}/${Math.round(y*1e5)}/${Math.round(z*1e5)}`,keep=new Map();let changed=0,maxMove=0;
for(const g of new Set(shells)){
if(!g?.attributes.position||!g.attributes.normal||g.userData.lids216)continue;
const p=g.attributes.position,n=g.attributes.normal,e=g.attributes.aExt;
const painted=g.groups.length?new Uint8Array(p.count):null;
if(painted&&g.index)for(const r of g.groups)if(r.materialIndex===0)for(let k=r.start;k<r.start+r.count;k++)painted[g.index.getX(k)]=1;
for(let i=0;i<p.count;i++){
if(painted?!painted[i]:e&&e.getX(i)<.37)continue;if(n.getY(i)<.12)continue;
const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=field(x,y,z);if(q)keep.set(key(x,y,z),q);
}
}
for(const g of new Set(shells)){
if(!g?.attributes.position||!g.attributes.normal||g.userData.lids216)continue;
const p=g.attributes.position,n=g.attributes.normal;let count=0;
for(let i=0;i<p.count;i++){
const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(z<=1.43||z>=1.99||Math.abs(x)<.37||Math.abs(x)>.81)continue;
const q=keep.get(key(x,y,z));if(!q)continue;
p.setY(i,y+q.dy);
const d=.002,nx=(rx7LidSurface216(x-d,z)-rx7LidSurface216(x+d,z))/(2*d),nz=(rx7LidSurface216(x,z-d)-rx7LidSurface216(x,z+d))/(2*d),l=Math.hypot(nx,1,nz),w=q.w*sm(.12,.56,n.getY(i))*.86;
const X=n.getX(i)*(1-w)+nx/l*w,Y=n.getY(i)*(1-w)+w/l,Z=n.getZ(i)*(1-w)+nz/l*w,N=Math.hypot(X,Y,Z)||1;n.setXYZ(i,X/N,Y/N,Z/N);
count++;changed++;maxMove=Math.max(maxMove,Math.abs(q.dy));
}
p.needsUpdate=n.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();g.userData.lids216={changed:count};
}
return {changed,maxMove};
}
