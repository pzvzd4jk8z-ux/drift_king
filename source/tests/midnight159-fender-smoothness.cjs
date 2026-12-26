/* Independent RX7 fender highlight continuity: cast oblique rays through the
 * actual indexed exterior and compare neighboring interpolated normals and
 * local height curvature. No reliance on geometry metadata or triangle count. */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),cp=require('child_process'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const {shellIndices,archIndices,tireMeasure}=require('../tools/midnight157-arches.cjs');
const {projection,C,S}=require('../tools/midnight158-fender.cjs');
const root=path.resolve(__dirname,'..'),before=JSON.parse(zlib.gunzipSync(cp.execFileSync('git',['show','c0e04773272b8c791c2a45acefffd258160e4042:dist/midnight153/rx7.bin'],{cwd:root,maxBuffer:40e6}))),after=JSON.parse(zlib.gunzipSync(fs.readFileSync(process.env.MN159_ASSET||path.join(root,'dist/midnight153/rx7.bin'))));
function nAt(h,s){const {t,w}=h,attr=t.g.attrs.normal.v,v=new THREE.Vector3();for(let j=0;j<3;j++){const k=t.vi[j]*3;v.addScaledVector(new THREE.Vector3(attr[k],attr[k+1],attr[k+2]),w[j])}v.normalize();if(v.x*s*C+v.y*S<0)v.negate();return v}
const pct=(a,q)=>a.slice().sort((x,y)=>x-y)[Math.min(a.length-1,Math.floor(q*a.length))];
function summarize(m){const cache=new Map(),ids=[...shellIndices(m),...archIndices(m)],result=[];
 for(let i=0;i<4;i++){const [x,cy,cz]=m.wheels[i].pivot,s=Math.sign(x),tr=tireMeasure(m,i,cache),rad=m.archRepair158.wheels[i].radius,vc=cy*C-(tr.x+.012)*S,r=projection(m,ids,s,cz,cache),ds=.018,angs=[],rough=[],height=[];let pts=0;
  const valid=h=>h&&Math.abs(h.p[0])>Math.abs(x)-.045&&h.p[1]>cy+.095&&Math.hypot(h.p[1]-cy,h.p[2]-cz)>rad+.016&&Math.hypot(h.p[1]-cy,h.p[2]-cz)<rad+.235;
  for(let u=cz-.48;u<=cz+.48;u+=ds)for(let v=vc+.105;v<=vc+.55;v+=ds){const a=r.hit(u,v),b=r.hit(u+ds,v),c=r.hit(u-ds,v),d=r.hit(u,v+ds),e=r.hit(u,v-ds);if(![a,b,c,d,e].every(valid))continue;pts++;const n=nAt(a,s),nb=nAt(b,s),nc=nAt(c,s),nd=nAt(d,s),ne=nAt(e,s);for(const q of [nb,nc,nd,ne])angs.push(n.angleTo(q)*180/Math.PI);rough.push(nb.clone().add(nc).addScaledVector(n,-2).length(),nd.clone().add(ne).addScaledVector(n,-2).length());height.push(Math.abs(b.h+c.h-2*a.h)*1000,Math.abs(d.h+e.h-2*a.h)*1000)}
  result.push({pts,angular90:pct(angs,.90),angular95:pct(angs,.95),rough90:pct(rough,.90),rough95:pct(rough,.95),height95:pct(height,.95)});
 }return result}
const a=summarize(before),b=summarize(after);for(let i=0;i<4;i++)console.log('RX7 wheel',i,'V158',JSON.stringify(a[i]),'V159',JSON.stringify(b[i]));
if(process.env.STRICT159){for(let i=0;i<4;i++){assert(b[i].pts>a[i].pts*.70);assert(b[i].rough95<a[i].rough95*.45,'fender normal ripple should be reduced '+i);assert(b[i].height95<a[i].height95*.95,'fender geometric curvature should become smoother '+i)}}
