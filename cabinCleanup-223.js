
(function(root){'use strict';
const ROOM={supra:[-1.26,.69,.60,.55],chaser:[-1.39,.90,.63,.54],rx7:[-1.19,.63,.54,.53],s15:[-1.24,.77,.54,.54],sx180:[-1.32,.49,.59,.53],ae86:[-1.31,.66,.59,.51],r34:[-1.24,.74,.60,.53],s2000:[-.99,.37,.60,.49]};
const AUDITED=new Set(['supra','sx180','s2000','r34']),cache=new Map();
const same=(a,b)=>{if(!a||a.length!==b.length)return false;for(let i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true};
const ISLANDS={supra:[[.240,.580,.845,1.128,-.640,-.438],[.285,.545,.920,1.015,.220,.461]],sx180:[[.380,.491,.970,1.109,-.679,-.581]],s2000:[[0,.117,.795,.975,-.962,-.749]],r34:[[.278,.553,.915,1.141,-.545,-.320]]};
const q=v=>Math.round(v*1000),key=(x,y,z)=>`${q(x)},${q(y)},${q(z)}`;
function islands(p,I,id){const zs=ISLANDS[id]||[];if(!zs.length)return new Set();
const used=new Map(),parent=new Int32Array(p.length/3);parent.fill(-1);
function fp(a){let k=a;while(parent[k]!==k)k=parent[k];while(parent[a]!==a){let t=parent[a];parent[a]=k;a=t}return k}
function join(a,b){a=fp(a);b=fp(b);if(a!==b)parent[b]=a}
for(let t=0;t<I.length;t++){let a=I[t];if(parent[a]!==-1)continue;parent[a]=a;let i=a*3,k=key(p[i],p[i+1],p[i+2]),b=used.get(k);if(b===undefined)used.set(k,a);else join(a,b)}
for(let i=0;i<I.length;i+=3){join(I[i],I[i+1]);join(I[i],I[i+2])}
const cc=new Map();for(let i=0;i<I.length;i+=3){let r=fp(I[i]),c=cc.get(r);if(!c){c={n:0,mi:[Infinity,Infinity,Infinity],ma:[-Infinity,-Infinity,-Infinity],side:0};cc.set(r,c)}c.n++;
for(let j=0;j<3;j++){let v=I[i+j]*3,x=p[v];c.side|=x<-.001?1:x>.001?2:0;for(let k=0;k<3;k++){let a=k===0?Math.abs(x):p[v+k];c.mi[k]=Math.min(c.mi[k],a);c.ma[k]=Math.max(c.ma[k],a)}}}
const bad=new Set();for(const [r,c] of cc){if(c.n>130||c.n<2)continue;for(const b of zs){if(c.mi[0]>=b[0]&&c.ma[0]<=b[1]&&c.mi[1]>=b[2]&&c.ma[1]<=b[3]&&c.mi[2]>=b[4]&&c.ma[2]<=b[5]){bad.add(r);break}}}
const out=new Set();for(let i=0;i<I.length;i+=3)if(bad.has(fp(I[i])))out.add(i);return out;
}
function projection(p,I,axis,zmin,zmax){const u=axis===1?0:1,v=2,step=.055,bins=new Map();
const cell=(x,y)=>Math.floor(x/step)*256+Math.floor(y/step);for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,vl=Math.min(p[a+v],p[b+v],p[c+v]),vh=Math.max(p[a+v],p[b+v],p[c+v]);if(vl>zmax||vh<zmin)continue;const ul=Math.min(p[a+u],p[b+u],p[c+u]),uh=Math.max(p[a+u],p[b+u],p[c+u]);if(uh<-.6||ul>1.5)continue;
const den=(p[b+v]-p[c+v])*(p[a+u]-p[c+u])+(p[c+u]-p[b+u])*(p[a+v]-p[c+v]);if(Math.abs(den)<1e-10)continue;
const q=[p[a+u],p[a+v],p[a+axis],p[b+u],p[b+v],p[b+axis],p[c+u],p[c+v],p[c+axis],den];
for(let x=Math.floor(ul/step);x<=Math.floor(uh/step);x++)for(let y=Math.floor(vl/step);y<=Math.floor(vh/step);y++){let k=x*256+y,ar=bins.get(k);if(!ar)bins.set(k,ar=[]);ar.push(q)}}
return (x,y,sgn)=>{let best=-Infinity,ar=bins.get(cell(x,y));if(!ar)return best;for(const t of ar){let l=((t[4]-t[7])*(x-t[6])+(t[6]-t[3])*(y-t[7]))/t[9],m=((t[7]-t[1])*(x-t[6])+(t[0]-t[6])*(y-t[7]))/t[9],n=1-l-m;if(l<-.00001||m<-.00001||n<-.00001)continue;best=Math.max(best,sgn*(l*t[2]+m*t[5]+n*t[8]))}return best};
}
function select(id,p,I){const room=ROOM[id];if(!room)return {indices:I,removed:0,island:0,connected:0};const det=islands(p,I,id),out=new I.constructor(I.length);let at=0,connected=0;
let roof,side,mask;if(id!=='s2000'&&id!=='r34'){
roof=projection(p,I,1,room[0],room[1]);side=projection(p,I,0,room[0],room[1]);mask=new Uint8Array(p.length/3);
function inside(x,y,z){if(z<room[0]||z>room[1]||y<room[2]||Math.abs(x)>room[3])return false;
return roof(x,z,1)>y+.075 && side(y,z,x<0?-1:1)>Math.abs(x)+.065;
}
for(let i=0;i<I.length;i++){let a=I[i];if(mask[a])continue;let v=a*3;mask[a]=inside(p[v],p[v+1],p[v+2])?2:1}
for(let t=0;t<I.length;t+=3){if(det.has(t))continue;if(mask[I[t]]!==2||mask[I[t+1]]!==2||mask[I[t+2]]!==2)continue;let a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;if(inside((p[a]+p[b]+p[c])/3,(p[a+1]+p[b+1]+p[c+1])/3,(p[a+2]+p[b+2]+p[c+2])/3)){det.add(t);connected++}}
}
for(let t=0;t<I.length;t+=3)if(!det.has(t)){out[at++]=I[t];out[at++]=I[t+1];out[at++]=I[t+2]}
return {indices:out.slice(0,at),removed:det.size,island:det.size-connected,connected};
}
function clean(gm,d,gc,gg,T){if(!gm||!gc||!gg||!AUDITED.has(d.id))return;const g=gm.geometry;if(!g?.index||g.groups.length||g.drawRange.start!==0||g.drawRange.count<g.index.count||g.userData.cabinCleanup223)return;const p=g.attributes.position.array,I=g.index.array;let entry=cache.get(d.id);if(!entry||!same(entry.p,p)||!same(entry.i,I)){entry={p:p.slice(),i:I.slice(),res:select(d.id,p,I)};cache.set(d.id,entry)}const res=entry.res;if(res.removed)g.setIndex(new T.BufferAttribute(res.indices.slice(),1));g.userData={...g.userData,cabinCleanup223:{original:I.length/3,removed:res.removed,island:res.island,connected:res.connected,remaining:res.indices.length/3}};return g.userData.cabinCleanup223}
const api={clean,select};root.DriftKingCabinCleanup223=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis==='object'?globalThis:this);
