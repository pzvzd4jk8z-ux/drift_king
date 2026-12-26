const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'../dist'),THREE=require(root+'/vendor/three.min.js'),s=fs.readFileSync(root+'/index.html','utf8');
const take=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
const c=vm.runInNewContext(take('/*PURE-START*/','/*PURE-END*/')+'\n'+take('function rng41(seed)','function scenery41(')+take('function autumnTint57(','// Habitat-based forest growth.')+take('const forestWind60=','// Preserve coverage of small leaves')+'\n({stemShape61,limbJoint61,woodyRadius61,branchBuffer59,buildTree59,forestMesh59,windMaterial60})',{THREE});
let sumBroad=0,sumConifer=0,pairs=0,maxBroad=0;
for(let i=0;i<36;i++){
 const t={x:i*3.71-31,z:Math.sin(i*1.3)*48,y:3,a:i*1.715,h:10+(i%13),w:12,radius:.22,leanX:.31,leanZ:.15,k:2,edge:4};
 const base=c.stemShape61(t,0);assert(Math.hypot(...base)<1e-10);
 const broad=Math.max(...Array.from({length:19},(_,j)=>Math.hypot(...c.stemShape61(t,(j+1)/20))));
 const cedar=Math.max(...Array.from({length:19},(_,j)=>Math.hypot(...c.stemShape61({...t,k:0},(j+1)/20))));
 assert(broad<t.h*.19&&cedar<t.h*.05);sumBroad+=broad;sumConifer+=cedar;maxBroad=Math.max(maxBroad,broad);
 if(i%3===0)for(const k of [0,2,5]){
  const w=c.branchBuffer59(),l=c.branchBuffer59();c.buildTree59({...t,k},w,l,true);
  assert(w.seams.length>0&&w.v.every(Number.isFinite)&&l.v.every(Number.isFinite));
  for(let j=0;j<w.seams.length;j+=2){
   const a=w.seams[j],b=w.seams[j+1];for(let z=0;z<3;z++)assert(Math.abs(w.v[a*3+z]-w.v[b*3+z])<1e-8,'closed bark circumference');
   for(let z=0;z<4;z++)assert.equal(w.wind[a*4+z],w.wind[b*4+z],'identical wind at joined UV seam');pairs++;
  }
  const m=c.forestMesh59(w,c.windMaterial60(new THREE.MeshStandardMaterial(),false),'test',false),n=m.geometry.attributes.normal;
  for(let j=0;j<w.seams.length;j+=2){const a=w.seams[j],b=w.seams[j+1];assert(Math.hypot(n.getX(a)-n.getX(b),n.getY(a)-n.getY(b),n.getZ(a)-n.getZ(b))<1e-6,'smooth bark seam')}
 }
}
assert(sumBroad>sumConifer*2.7&&maxBroad>.65);console.log('average static curved stem displacement, broadleaf', (sumBroad/36).toFixed(2),'m, cedar',(sumConifer/36).toFixed(2),'m; closed and normal-matched seams',pairs);
const rootA=new THREE.Vector3(0,0,0),tip=new THREE.Vector3(3,2,1),mid=c.limbJoint61(rootA,tip,1.3,false);
assert(mid.distanceTo(rootA.clone().lerp(tip,.48))>.15);
console.log('V61 asymmetrical forks, fixed root and bark seams passed');
