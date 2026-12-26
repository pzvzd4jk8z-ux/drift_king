const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),THREE=require('../dist/vendor/three.min.js'),zlib=require('zlib'),{createCanvas,Image:NativeImage}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'../dist'),s=fs.readFileSync(process.env.BASE115||root+'/index.html','utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const mod=fs.readFileSync(path.resolve(__dirname,'../tools/midnight146-module.js'),'utf8'),glbAssets={},source=require('./porsche148-asset.cjs')(THREE,'/tmp/mn153-testp');
const tex=new THREE.Texture({width:512,height:512});const out=process.env.OUT;if(out)fs.mkdirSync(out,{recursive:true});
for(const id of ['rx7','supra','r34']){const raw=fs.readFileSync(root+'/models/'+id+'.glb'),len=raw.readUInt32LE(12),j=JSON.parse(raw.subarray(20,20+len)),bin=raw.subarray(28+len),v=j.bufferViews[j.images[0].bufferView],im=new NativeImage();im.src=bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength);if(out){im.file=out+'/'+id+'.jpg';fs.writeFileSync(im.file,bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength))}const x=new THREE.Texture(im);x.encoding=THREE.sRGBEncoding;x.flipY=false;glbAssets[id]={map:x}}
for(const m of source)for(const k of ['map','normalMap'])if(m.material[k]){const x=m.material[k],im=new NativeImage();im.src=fs.readFileSync(x.userData.sourceFile);im.file=x.userData.sourceFile;x.image=im}
const batches=[],cams=[],files=new Map(),foilData={};
function texfile(t){if(!t?.image||!out)return null;if(t.image.file)return {file:t.image.file,flip:!!t.flipY,clampS:t.wrapS!==THREE.RepeatWrapping};if(files.has(t))return files.get(t);
 let im=t.image;if(!im.toBuffer&&im.width&&im.height){const c=createCanvas(im.width,im.height);try{c.getContext('2d').drawImage(im,0,0);im=c}catch{return null}}
 if(!im.toBuffer)return null;const p=out+'/texture-'+files.size+'.png';fs.writeFileSync(p,im.toBuffer('image/png'));const q={file:p,flip:!!t.flipY,clampS:t.wrapS!==THREE.RepeatWrapping};files.set(t,q);return q}
function exportVisual(id,v){
 for(let lod=0;lod<2;lod++){
 for(const pair of Object.values(v.mnLOD153)){pair[0].visible=lod===0;pair[1].visible=lod===1}v.root.updateMatrixWorld(true);
 const specimen=id+'-'+lod;
 v.root.traverse(m=>{if(!m.isMesh)return;for(let p=m;p;p=p.parent)if(!p.visible)return;
 const g=m.geometry,pp=g.attributes.position,nn=g.attributes.normal,co=g.attributes.color,uv=g.attributes.uv,idx=g.index?.array,limit=idx?.length||pp.count;
 const mats=Array.isArray(m.material)?m.material:[m.material],sections=Array.isArray(m.material)&&g.groups.length?g.groups:[{start:0,count:limit,materialIndex:0}];
 const p=new THREE.Vector3(),n=new THREE.Vector3(),norm=new THREE.Matrix3(),world=new THREE.Matrix4(),instance=new THREE.Matrix4(),uvp=new THREE.Vector2();
 for(const matIdx of new Set(sections.map(s=>s.materialIndex))){const mat=mats[matIdx],arr=[];if(!mat||mat.transparent&&mat.opacity<.26)continue;
 const sh={uniforms:{},vertexShader:'',fragmentShader:''};mat.onBeforeCompile(sh);
 const c0=sh.uniforms.uBodyCol?.value?.clone()||mat.color?.clone()||new THREE.Color('#555');mat.map?.updateMatrix();
 for(let inst=0;inst<(m.isInstancedMesh?m.count:1);inst++){world.copy(m.matrixWorld);if(m.isInstancedMesh){m.getMatrixAt(inst,instance);world.multiply(instance)}norm.getNormalMatrix(world);
 for(const sec of sections.filter(s=>s.materialIndex===matIdx)){const start=Math.max(sec.start,g.drawRange.start),end=Math.min(sec.start+sec.count,g.drawRange.start+g.drawRange.count,limit);
 for(let k=start;k<end;k++){const j=idx?idx[k]:k;p.fromBufferAttribute(pp,j).applyMatrix4(world);if(nn)n.fromBufferAttribute(nn,j).applyMatrix3(norm).normalize();else n.set(0,1,0);uvp.set(uv?uv.getX(j):0,uv?uv.getY(j):0);if(mat.map)uvp.applyMatrix3(mat.map.matrix);arr.push(p.x,p.y,p.z,n.x,n.y,n.z,uvp.x,uvp.y,co&&mat.vertexColors?co.getX(j):1,co&&mat.vertexColors?co.getY(j):1,co&&mat.vertexColors?co.getZ(j):1,0,0,0,0)}}}
 if(!arr.length)continue;const f=out+'/part-'+batches.length+'.bin';fs.writeFileSync(f,Buffer.from(new Float32Array(arr).buffer));batches.push({file:f,count:arr.length/15,name:m.name||'production NPC',basic:!!mat.isMeshBasicMaterial,map:process.env.MATTE154&&m.userData.mnPaint154?null:texfile(mat.map),color:c0.toArray(),alpha:mat.alphaTest||0,normal:null,emit:null,specimen});
 }
 });
 for(const from of [[3.5,1.8,4.7],[3.5,1.7,-4.7]])cams.push({from,target:[0,.60,0],phase:[0,0,0,0],specimen});
 }
}
const ctx={stubTex:tex,save:{midnight146:false},VK:{on:false},QS:{get:()=>null},paint76:async()=>{},glowTex:()=>tex,trafficShadow49:()=>tex,console,THREE,glbAssets,porscheSource148:source,dynEnvRT:{texture:new THREE.Texture()},mkCanvas:createCanvas,C:x=>new THREE.Color(x).convertSRGBToLinear(),glazing:{},glassAtlas:()=>tex,glassTexture93:()=>tex,glassFacetTexture96:()=>tex,glbLoadOne:async()=>{},atob,TextDecoder,Image:class extends NativeImage {set src(v){super.src=Buffer.from(v.split(',')[1],'base64');queueMicrotask(()=>this.onload?.())}},
 fetch:async(file)=>{const b=fs.readFileSync(path.join(root,file.split('?')[0]));return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}},
 vkGzip140:async(b,decode,max)=>{const a=zlib.gunzipSync(b);assert(a.length<max);return a}};
const badge154=fs.readFileSync(path.resolve(__dirname,'../tools/porsche148-upgrade.js'),'utf8').split('// Authentic 930 body geometry')[0];
const a=vm.runInNewContext(pure+'\n'+badge154+'\nglassTexture93=()=>stubTex;glassFacetTexture96=()=>stubTex;\n'+mod+'\n({CARS,MN146_PROFILES,mnLoad153,mnPrepare146,MN_CREW_WHEEL158,mnRimGeometry158,mnEco163,mnBatch156,mnBatch163,mnLod163,mnPass163,mnWarm163})',ctx);
(async()=>{for(const id of process.env.ONLY?.split(',')||['rx7','supra','r34','p930']){
 const p=a.MN146_PROFILES.find(p=>p.id===id),v=await a.mnLoad153(p);v.root.updateMatrixWorld(true);
 assert.equal(v.wheels.length,4,id+' rotating wheels');
 const style158=a.MN_CREW_WHEEL158[id];
 for(let i=0;i<4;i++){const w=v.wheels[i];assert.equal(w.mnRimStyle158,style158);
  for(let lod=0;lod<2;lod++){const g=v.mnLOD153['s'+i][lod],tire=g.children.find(m=>m.userData.mnTire158),rotor=g.children.find(m=>m.userData.mnRotor158),holes=g.children.find(m=>m.userData.mnBrakeHoles158),old=g.children.filter(m=>m.userData.mnOldRim158),mount=g.children.find(m=>m.name==='Mid Night wheel face');
   assert(tire?.visible&&rotor?.visible&&holes?.visible&&old.length===4&&old.every(m=>!m.visible));assert.deepEqual(mount.matrix.elements,tire.matrix.elements);
   const rim=mount.children[0],meta=rim.userData.mnRim158;assert.equal(meta.style,style158);assert.equal(meta.R,w.mnRimRadius158);assert.equal(meta.hw*2,w.mnRimWidth158);
   const generated=a.mnRimGeometry158(style158,meta.R,meta.hw,meta.lugs);assert.equal(generated.parts.length,rim.children.length);generated.parts.forEach(([k,geo],n)=>assert.strictEqual(rim.children[n].geometry,geo));assert.equal(meta.triangles,generated.triangles);
  }
 }
 console.log(id,style158,'4 actual source wheels with retained tyres, drilled brakes, original pivots and shared player-rim geometry PASS',v.mnWheelDelta158);

 assert(v.mnStats153.near<=v.mnStats153.source&&v.mnStats153.far<=v.mnStats153.near);
 // Three r147's Box3.setFromObject sees raw unit instanced geometry rather
 // than individual suspension joint matrices; measure actual rendered bounds.
 const bound=new THREE.Box3(),box=new THREE.Box3(),wm=new THREE.Matrix4(),im=new THREE.Matrix4();
 v.root.traverse(m=>{if(!m.isMesh)return;m.geometry.computeBoundingBox();for(let i=0;i<(m.isInstancedMesh?m.count:1);i++){wm.copy(m.matrixWorld);if(m.isInstancedMesh){m.getMatrixAt(i,im);wm.multiply(im)}box.copy(m.geometry.boundingBox).applyMatrix4(wm);bound.union(box)}});

 assert(bound.min.y>-.20&&bound.max.y<2.1,JSON.stringify(bound));
 assert(bound.getSize(new THREE.Vector3()).z<a.CARS[id].L+.8);
 const decals=v.mnLOD153.body.map(group=>group.children.filter(o=>o.userData.mnSticker154));
 assert(decals.every(row=>row.length===2),id+' fitted front/rear foil decals in both LODs '+decals.map(row=>row.length));
 foilData[id]=decals.map(row=>row.map(m=>({o:m.userData.mnSticker154,p:Array.from(m.geometry.attributes.position.array)})));
 for(const row of decals)for(const m of row){const q=m.userData.mnSticker154,pp=m.geometry.attributes.position;assert(pp.count===65);assert(m.material.map.image.width===640&&m.material.map.image.height===192);assert(m.material.emissiveMap===m.material.map);assert(q.w>=.22&&q.h>.06);assert(m.material.transparent&&m.material.alphaTest>0&&!m.material.depthWrite);const pixels=m.material.map.image.getContext('2d').getImageData(0,0,640,192).data;let ink=0;for(let i=3;i<pixels.length;i+=4)if(pixels[i]>200)ink++;assert(ink>6000&&ink<640*192*.50,'only letter strokes, not an opaque rectangle');for(const i of [3,639*4+3,(640*191)*4+3,pixels.length-1])assert.equal(pixels[i],0);assert(q.front?pp.getZ(32)>a.CARS[id].L*.3:pp.getZ(32)<-a.CARS[id].L*.3);console.log(id,'foil',q.front?'front':'rear',q.x.toFixed(3),q.y.toFixed(3),q.w.toFixed(3),pp.getZ(32).toFixed(3))}

 let compiled=0,painted=false;
 v.root.traverse(m=>{if(!m.isMesh)return;assert(m.geometry.attributes.position.array.every(Number.isFinite));for(const mat of (Array.isArray(m.material)?m.material:[m.material])){const q={uniforms:{},vertexShader:'',fragmentShader:''};mat.onBeforeCompile(q);if(q.vertexShader){compiled++;for(const match of q.vertexShader.matchAll(/attribute\s+(?:vec[234]|float)\s+(a[A-Z]\w*)\s*;/g)){assert(m.geometry.attributes[match[1]],id+' missing shader attr '+match[1])}if(q.uniforms.uBodyCol||q.uniforms.porschePaint148)painted=true;for(const u of Object.values(q.uniforms))assert(u.value!==undefined)}}});
 assert(compiled>0,id+' production material shader preserved');
 for(const w of v.wheels){assert(w.spin.children[0].children.length>0&&w.spin.children[1].children.length>0);assert(w.R>.2&&w.R<.5);}
 if(out)exportVisual(id,v);console.log(id,v.mnStats153,'size',bound.getSize(new THREE.Vector3()).toArray(),'shader draws',compiled,'paint',painted);
 if(process.env.QA163){
  function stats(lod){for(const pair of Object.values(v.mnLOD153)){pair[0].visible=lod===0;pair[1].visible=lod===1}let draws=0,tri=0;
   v.root.traverse(m=>{if(!m.isMesh)return;for(let p=m;p;p=p.parent)if(!p.visible)return;const g=m.geometry,count=Math.min(g.drawRange.count,g.index?.count||g.attributes.position.count);draws+=Array.isArray(m.material)?g.groups.length:1;tri+=count/3*(m.isInstancedMesh?m.count:1)});return {draws,tri}}
  const baseline=await a.mnLoad153(p);a.mnBatch156(baseline);
  const before=(()=>{const ret=[];for(let lod=0;lod<2;lod++){for(const pair of Object.values(baseline.mnLOD153)){pair[0].visible=lod===0;pair[1].visible=lod===1}let draws=0,tri=0;baseline.root.traverse(m=>{if(!m.isMesh)return;for(let q=m;q;q=q.parent)if(!q.visible)return;const g=m.geometry;draws+=Array.isArray(m.material)?g.groups.length:1;tri+=Math.min(g.drawRange.count,g.index?.count||g.attributes.position.count)/3*(m.isInstancedMesh?m.count:1)});ret.push({draws,tri})}return ret})();a.mnEco163(v);a.mnBatch156(v);let maxPositionError=0,maxNormalError=0,checked=0;
  a.mnBatch163(v,(items,m,bake)=>{
   const a=m.geometry.attributes,ix=m.geometry.index.array,P=new THREE.Vector3(),Q=new THREE.Vector3(),N=new THREE.Matrix3();let j=0;
   for(const src of items){const old=src.geometry,op=old.attributes.position,on=old.attributes.normal,index=old.index?.array||Uint32Array.from({length:op.count},(_,i)=>i);
    for(const k of index){const z=ix[j++];P.fromBufferAttribute(op,k).applyMatrix4(src.matrix);Q.fromBufferAttribute(a.position,z).applyMatrix4(m.matrix);
     maxPositionError=Math.max(maxPositionError,P.distanceTo(Q));if(on&&a.normal){P.fromBufferAttribute(on,k).applyNormalMatrix(N.getNormalMatrix(src.matrix));Q.fromBufferAttribute(a.normal,z).applyNormalMatrix(N.getNormalMatrix(m.matrix));maxNormalError=Math.max(maxNormalError,P.distanceTo(Q))}
     for(const [name,v] of Object.entries(old.attributes)){if(['position','normal','tangent'].includes(name))continue;for(let i=0;i<v.itemSize;i++)assert.equal(v.array[k*v.itemSize+i],a[name].array[z*v.itemSize+i])}checked++
    }
   }assert.equal(j,ix.length);
  });
  assert(maxPositionError<2e-6&&maxNormalError<2e-5,id+' accurate world position/normal '+[maxPositionError,maxNormalError]);
  const after=[stats(0),stats(1)];
  assert.equal(after[0].tri,before[0].tri,id+' near all triangles unchanged');
  assert(after[0].draws<before[0].draws*.9,id+' meaningful near draw call reduction');
  assert(after[1].draws<before[1].draws*.85&&after[1].tri<before[1].tri*.86,id+' meaningful distant reductions');
  assert.equal(before[1].tri-after[1].tri,v.mnEcoSaved163,id+' exact triangle accounting');
  console.log('QA163 '+id,JSON.stringify({before,after,merged:v.mnBatchSaved163,instanced:v.mnDrawSaved156,eco:v.mnEcoSaved163,maxPositionError,maxNormalError,checked}));if(out)exportVisual(id+'-eco',v);
 }

}
if(out){fs.writeFileSync(out+'/scene.json',JSON.stringify({batches,cams}));fs.writeFileSync(out+'/foil-data.json',JSON.stringify(foilData))}
if(!process.env.ONLY){const scene=new THREE.Scene(),group=new THREE.Group(),T={midnight146:{}};scene.add(group);assert(await a.mnPrepare146(T,group));assert(T.midnight146.ready&&T.midnight146.visuals.length===4&&group.children.length===4);assert(T.midnight146.visuals.every(v=>!v.root.visible));console.log('Production mnPrepare146 four real model files in one convoy PASS')}
})().catch(err=>{console.error(err);process.exit(1)});
