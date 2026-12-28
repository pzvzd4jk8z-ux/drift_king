const fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js');
const s=fs.readFileSync(__dirname+'/../dist/index.html','utf8');
const range=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const a=vm.runInNewContext(range('const lampUnits19=','// mm: centre, radius, depth at bezel, colour.')+range('function chaserFrontFit210','function carOptics(id)')+';({lampUnits19,lampAxes19,lampCuts19,chaserFrontFit210})',{THREE});
const [[o,sl,[w,h,k,r,b,t],modules,F]]=a.lampUnits19.chaser,[U,V,N]=a.lampAxes19(sl),O=new THREE.Vector3(...o),fit=(u,v)=>F[0]+F[1]*u+F[2]*v+F[3]*u*u+F[4]*v*v+F[5]*u*v;
assert.deepEqual(Array.from(F),[41,27,-9,-8,-10,-12]);assert.equal(w,222);assert.equal(h,73);assert.deepEqual(JSON.parse(JSON.stringify(modules)),[[-121,0,47,0],[1,0,51,1],[165,0,40,4]]);
assert(a.lampCuts19('chaser',true).includes('depth19<fitted207+.075'));assert(a.lampCuts19('chaser',true).includes((.993**8).toFixed(7)));assert(!a.lampCuts19('r34',true).includes('fitted207'));
let data=process.argv[2]&&JSON.parse(fs.readFileSync(process.argv[2])),g=new THREE.BufferGeometry();
const pos=[],ext=[],norm=[];let idx=[];
if(data){g.setAttribute('position',new THREE.Float32BufferAttribute(data.pos,3));g.setAttribute('aExt',new THREE.Float32BufferAttribute(data.ext,1));g.setAttribute('normal',new THREE.Float32BufferAttribute(data.nor,3));g.setIndex(data.idx);}
else{for(let side of [-1,1])for(let u of [-1,-.8,0,.8,1])for(let v of [-1,-.6,0,.6,1]){const n=O.clone().addScaledVector(U,u*w).addScaledVector(V,(h+t*u)*v+r*u).addScaledVector(N,fit(u,v)+20);pos.push(.001*n.x*side,.001*n.y,.001*n.z);norm.push(N.x*side,N.y,N.z);ext.push(1);}g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('aExt',new THREE.Float32BufferAttribute(ext,1));g.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3));}
const c={def:{kitUV:[.81,.137]},paint179:new THREE.MeshPhysicalMaterial(),bodyG:new THREE.Group()};const before=g.attributes.position.array.slice();a.chaserFrontFit210(c,g);
assert(c.bodyG.children.length===2);let minDot=1;
for(const m of c.bodyG.children){const p=m.geometry.attributes.position,n=m.geometry.attributes.normal,sg=m.userData.chaserLampFit210;assert.equal(m.material,c.paint179);assert(m.castShadow&&m.receiveShadow);assert.equal(m.geometry.index.count,128*5*6);
for(let i=0;i<p.count;i++){const q=new THREE.Vector3(p.getX(i)*sg,p.getY(i),p.getZ(i)).multiplyScalar(1000).sub(O),u=q.dot(U)/w,v=(q.dot(V)-r*u-b*(1-2*u*u))/(h+t*u),rad=(Math.abs(u)**k+Math.abs(v)**k)**(1/k),actual=q.dot(N),ring=Math.floor(i/129);assert(Math.abs(rad-[1.007,1.018,1.043,1.075,1.11,1.145][ring])<1e-4);assert(Math.abs(actual-fit(u,v)-[-3.1,-2.5,-3.3,-4.8,-7.2,-11.2][ring])<1e-3);minDot=Math.min(minDot,sg*n.getX(i)*N.x+n.getY(i)*N.y+n.getZ(i)*N.z);}
}
console.log('min dot',minDot);assert(minDot>0,'outward painted flange normals');
const p=g.attributes.position.array;let moved=0;for(let i=0;i<p.length;i+=3){let d=Math.hypot(p[i]-before[i],p[i+1]-before[i+1],p[i+2]-before[i+2]);if(d>1e-7){moved++;assert(d<.076);assert(before[i+2]>1.86&&before[i+1]>.61&&before[i+1]<.94);}}
assert(moved>0);console.log('Chaser lamp: 2 matching full painted aperture rings; outward normals min '+minDot.toFixed(3)+'; '+moved+' local metal vertices seated; optical dimensions/modules unchanged');
if(data){fs.writeFileSync('/tmp/chaser210-lamp-seated.json',JSON.stringify({pos:Array.from(p),idx:data.idx,ext:data.ext}));}
