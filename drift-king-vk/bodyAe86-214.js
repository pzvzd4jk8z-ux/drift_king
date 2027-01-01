
const AE86214=(()=>{
const sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
const rear=[[.30,1.975],[.32,1.979],[.36,1.985],[.40,2.013],[.44,2.061],[.48,2.088],[.52,2.096],[.56,2.097],[.60,2.083],[.64,2.023],[.67,2.021]];
const front=[[.31,2.001],[.36,2.011],[.40,2.017],[.44,2.021],[.48,2.044],[.52,2.088],[.56,2.088],[.60,2.083],[.64,2.088],[.674,2.041],[.70,2.030]];
function curve(a,y){let i=0;while(i<a.length-2&&y>a[i+1][0])i++;const [u,A]=a[i],[v,B]=a[i+1],t=Math.max(0,Math.min(1,(y-u)/(v-u))),p=a[Math.max(0,i-1)],q=a[Math.min(a.length-1,i+2)];
const m=(B-p[1])/(v-p[0])*(v-u),n=(q[1]-A)/(q[0]-u)*(v-u);
return A+t*(m+t*(3*(B-A)-2*m-n+t*(2*(A-B)+m+n)));
}
function depth(end,x,y){const u=Math.abs(x)/.6;return curve(end<0?rear:front,y)-.015*u*u-(end<0?.058:.025)*u**8}
function body(g,d){if(d.id!=='ae86')return;const p=g.attributes.position,n=g.attributes.normal,e=g.attributes.aExt,keys=[],moves=new Map();
for(let i=0;i<p.count;i++){
const x=p.getX(i),X=Math.abs(x),y=p.getY(i),z=p.getZ(i),sg=Math.sign(z);if(X>.652||y<.30||y>.665||Math.abs(z)<1.86)continue;
const key=Math.round(x*1e5)+':'+Math.round(y*1e5)+':'+Math.round(z*1e5);keys[i]=key;
const nz=n.getZ(i)*sg;if((e&&e.getX(i)<.46)||nz<.34)continue;
const t=depth(sg,X,y),err=t-Math.abs(z);
const fit=sm(.34,.66,nz)*sm(.305,.362,y)*(1-sm(sg<0?.598:.570,sg<0?.655:.615,y))*(1-sm(.560,.650,X))*(1-sm(.055,.105,Math.abs(err)))*sm(1.86,1.98,Math.abs(z));
if(fit<.01)continue;
const dz=sg*Math.max(-.043,Math.min(.043,err))*fit*.96,h=.002,
dx=(depth(sg,x-h,y)-depth(sg,x+h,y))/(2*h),dy=(depth(sg,x,y-h)-depth(sg,x,y+h))/(2*h),l=Math.hypot(dx,dy,1);
const old=moves.get(key);if(!old||fit>old.fit)moves.set(key,{dz,fit,nn:[dx/l,dy/l,sg/l]});
}
let changed=0,maxMove=0;
for(let i=0;i<p.count;i++){const m=moves.get(keys[i]);if(!m)continue;const z=p.getZ(i);p.setZ(i,z+m.dz);const [x,y,t]=m.nn,u=n.getX(i),v=n.getY(i),w=n.getZ(i),dot=x*u+y*v+t*w;if(dot>.25){const f=m.fit*.85*sm(.25,.65,dot),a=u*(1-f)+x*f,b=v*(1-f)+y*f,c=w*(1-f)+t*f,l=Math.hypot(a,b,c)||1;n.setXYZ(i,a/l,b/l,c/l);}
if(Math.abs(m.dz)>.0001){changed++;maxMove=Math.max(maxMove,Math.abs(m.dz))}
}p.needsUpdate=n.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();g.userData.ae86Face214={changed,maxMove};return g.userData.ae86Face214;
}
return {body,depth};
})();
function ae86Body214(g,d){return AE86214.body(g,d)}
function ae86Enamel214(){return `
 float aeOuter214=smoothstep(.35,.68,vExt)*(1.-smoothstep(1.48,1.53,vExt))*(1.-cin)
    *(1.-smoothstep(.10,.36,max(nativeCov,rubber)))*step(.5,hasK);
 float aeUpper214=max(smoothstep(.46,.61,X)*smoothstep(.22,.62,abs(vON.x)),smoothstep(.26,.65,vON.y))
    *smoothstep(.725,.765,Y)*(1.-smoothstep(1.95,2.06,abs(Z)));
 // Genuine black pull handle (near aft edge of long front door) and lock.
 float aeHandle214=1.-smoothstep(.024,.046,length(vec2(max(0.,abs(Z+.454)-.058),Y-.854)));
 float aeLock214=1.-smoothstep(.010,.020,length(vec2(Z+.458,Y-.808)));
 aeUpper214*=aeOuter214*(1.-max(aeHandle214,aeLock214))*(1.-smoothstep(.32,.68,opticProt));
 // Uniform clear coat on the cabin metal; no raw UV scan shadows.
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(pr0s,uBodyCol,uCustOn),aeUpper214);
 paintW=mix(paintW,1.,aeUpper214);trimM*=1.-aeUpper214;chromeM*=1.-aeUpper214;lensM*=1.-aeUpper214;
 lampGlowF*=1.-aeUpper214;lampGlowR*=1.-aeUpper214;lampGlowA*=1.-aeUpper214;fitBdr*=1.-aeUpper214;
 `;}
function ae86Fascia214(){return `
 if(vExt<1.50&&hasK>.5){
  float aeRear214=smoothstep(1.63,1.87,-Z)*smoothstep(.18,.29,Y)*(1.-smoothstep(.855,.890,Y));
  aeRear214*=max(smoothstep(.20,.60,-vON.z),smoothstep(.51,.64,X))*smoothstep(.29,.50,vExt)*(1.-cin);
  float aeFwd214=smoothstep(1.61,1.91,Z)*smoothstep(.22,.31,Y)*(1.-smoothstep(.565,.591,Y));
  aeFwd214*=max(smoothstep(.20,.60,vON.z),smoothstep(.51,.65,X))*smoothstep(.29,.50,vExt)*(1.-cin);
  float aeWrap214=max(aeRear214,aeFwd214);
  float aeAA214=clamp(fwidth(Y),.001,.005);
  // Rear bumper crown white; lower black bumper. Rear lamp fascia itself
  // is glossy black and the actual tail lenses and plate are distinct parts.
  float aeTurn214=smoothstep(.33,.80,abs(vON.z));
  float aeRearBand214=mix(.575,.474,aeTurn214);
  float aeRearBlack214=max(1.-smoothstep(aeRearBand214-aeAA214,aeRearBand214+aeAA214,Y),mix(smoothstep(.623-aeAA214,.623+aeAA214,Y)*(1.-smoothstep(.658-aeAA214,.658+aeAA214,Y)),smoothstep(.654-aeAA214,.654+aeAA214,Y)*(1.-smoothstep(.842-aeAA214,.842+aeAA214,Y)),aeTurn214));
  // Front fascia trim remains black; the thin painted shoulder has a crisp
  // continuous return rather than an uneven atlas-derived patch.
  float aeFrontBand214=mix(.575,.544,aeTurn214);
  float aeFrontBlack214=1.-smoothstep(aeFrontBand214-aeAA214,aeFrontBand214+aeAA214,Y);
  float aeBlack214=mix(aeRearBlack214,aeFrontBlack214,step(0.,Z));
  vec3 aePanda214=mix(mix(pr0s,uBodyCol,uCustOn),vec3(.021,.023,.025),aeBlack214);
  diffuseColor.rgb=mix(diffuseColor.rgb,aePanda214,aeWrap214);
  paintW=mix(paintW,1.-aeBlack214*.67,aeWrap214);trimM=mix(trimM,aeBlack214*.62,aeWrap214);
  chromeM*=1.-aeWrap214;lensM*=1.-aeWrap214;lampGlowR*=1.-aeWrap214;lampGlowF*=1.-aeWrap214;lampGlowA*=1.-aeWrap214;fitBdr*=1.-aeWrap214;
 }
 `;}
function ae86SealSeat214(poly,ctr,point,skin,s){
const raw=poly.map(([z,y])=>{
const u=z-ctr[0],v=y-ctr[1],l=Math.hypot(u,v)||1,base=point(z,y).x*s,c=[];
for(const d of [1.0,1.5,2.0]){const hit=skin(s,(y+v*d/l)*.01,(z+u*d/l)*.01);if(hit&&hit.x>.43&&hit.x<.77&&Math.abs(hit.x-base)<.080)c.push(hit.x);}
c.sort((a,b)=>a-b);return c.length?c[c.length>>1]:base+.004;
});
const N=raw.length;return raw.map((x,i)=>(raw[(i+N-2)%N]+2*raw[(i+N-1)%N]+3*x+2*raw[(i+1)%N]+raw[(i+2)%N])/9);
}
