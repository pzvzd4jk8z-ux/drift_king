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
const a=vm.runInNewContext(pure+'\n'+badge154+'\nglassTexture93=()=>stubTex;glassFacetTexture96=()=>stubTex;\n'+mod+'\n({CARS,MN146_PROFILES,mnLoad153,mnPrepare146,mnParse156})',ctx);
const crypto=require('crypto'),sha=()=>crypto.createHash('sha256'),bytes=x=>Buffer.from(x.buffer,x.byteOffset,x.byteLength);
function hashDraw(g){
 const at=Object.keys(g.attributes).sort(),groups=g.groups.map(q=>({start:q.start,count:q.count,materialIndex:q.materialIndex})),draw=[g.drawRange.start,Number.isFinite(g.drawRange.count)?g.drawRange.count:null],idx=g.index?.array||Uint32Array.from({length:g.attributes.position.count},(_,i)=>i);
 const h=sha();h.update(JSON.stringify({groups,draw,attrs:at}));
 for(const k of at){const attr=g.attributes[k],size=attr.itemSize,bits=new Uint32Array(attr.array.buffer,attr.array.byteOffset,attr.array.length),expanded=new Uint32Array(idx.length*size);
  for(let i=0;i<idx.length;i++)expanded.set(bits.subarray(idx[i]*size,idx[i]*size+size),i*size);
  h.update(JSON.stringify([k,size,idx.length]));h.update(bytes(expanded))
 }
 return h.digest('hex')
}
(async()=>{
 for(const id of process.env.ONLY?.split(',')||['rx7','supra','r34','p930']){
  const p=a.MN146_PROFILES.find(p=>p.id===id),v=await a.mnLoad153(p);v.root.updateMatrixWorld(true);
  const buffer=zlib.gunzipSync(fs.readFileSync(root+'/midnight153/'+id+'.bin')),model=a.mnParse156(new Uint8Array(buffer));assert.equal(model.method,'exact-player156');
  assert.equal(model.sourceManifest.length,model.near.length);assert.equal(v.wheels.length,4);
  // All original player mesh objects are represented; only specifically
  // marked, named interior details may have fewer triangles.
  let exact=0,interior=0,arch=0,instances=0,nearMeshes=[];
  for(let lod=0;lod<2;lod++){
   const data=lod===0?model.near:model.far,used=new Map();
   for(let i=0;i<data.length;i++){const q=data[i];if(!q.t){assert(lod===1&&q.omittedInterior);continue}
    const group=v.mnLOD153[q.g][lod],list=group.children.filter(m=>m.isMesh&&m.userData.mnSource156===q.srcHash),key=q.g+':'+q.srcHash,n=used.get(key)||0,m=list[n];assert(m,id+' missing source mesh '+q.name);used.set(key,n+1);
    assert.deepEqual(Array.from(m.matrix.elements),Array.from(q.matrix),id+' local transform exact '+q.name);
    assert.equal(m.matrixAutoUpdate,false);
    assert.equal(JSON.stringify(m.geometry.groups),JSON.stringify(q.groups),id+' actual geometry draw groups '+q.name);
    assert.equal(m.geometry.drawRange.start,q.draw[0]);assert.equal(m.geometry.drawRange.count,q.draw[1]??Infinity);
    assert.equal(Array.isArray(m.material),Array.isArray(q.m));if(Array.isArray(q.m))assert.equal(m.material.length,q.m.length);
    assert.equal(m.renderOrder,q.order);assert.equal(m.receiveShadow,!!q.receive);if(!lod)assert.equal(m.castShadow,!!q.shadow);
    const got=hashDraw(m.geometry),want=q.arch157?q.drawHash157:q.optimizedInterior?q.drawHash:q.sourceDrawHash;
    assert.equal(got,want,id+' exact rendered corner attribute bytes '+q.name);
    if(!lod){
     const original=model.sourceManifest[i];assert.equal(original.srcHash,q.srcHash);assert.equal(original.sourceDrawHash,q.sourceDrawHash);
     if(q.arch157){assert(id!=="p930"&&q.g==="body");assert(["native-shell-wheel-band","formed-painted-wheel-arch"].includes(q.arch157.kind));assert(q.arch157.oldGeoHash&&q.drawHash157);exact++;}else if(!q.optimizedInterior){assert.equal(q.t,original.triangles);const h=sha().update(got).update(bytes(Float64Array.from(m.matrix.elements))).update(JSON.stringify([m.renderOrder,m.castShadow,m.receiveShadow,q.name])).digest('hex');assert.equal(h,q.srcHash,id+' exact source transform + draw hash');exact++}
     else interior++;
     if(/^Fitted smooth stock arch cover/.test(q.name)){assert(Array.isArray(m.material));assert(m.geometry.groups.length>=2);assert(m.geometry.groups.every(x=>x.materialIndex===0||x.materialIndex===1));assert(!q.optimizedInterior);arch++}
     if(q.instanceCount){assert(m.isInstancedMesh);assert.equal(m.count,q.instanceCount);const orig=typeof q.instances==='string'?Buffer.from(q.instances,'base64'):Buffer.from(q.instances);assert(bytes(m.instanceMatrix.array).equals(orig),id+' exact instance matrices');instances+=m.count}
     nearMeshes[i]=m
    }else if(!q.optimizedInterior)assert.equal(m.geometry,nearMeshes[q.share].geometry,id+' far same exterior geometry')
   }
  }
  assert.equal(arch,id==='p930'?0:4);assert(exact>120&&interior>0,id+' source meshes');if(out)exportVisual(id,v);
  console.log(id,'exact source/loader corner streams',exact,'near exterior mesh objects;',arch,'two-material original arch covers;',interior,'interior-only reduced components;',instances,'original instances',v.mnStats153);
 }
 if(out)fs.writeFileSync(out+'/scene.json',JSON.stringify({batches,cams}));
 console.log('Exact untouched source and locally repaired arch Float32 shader attributes, transforms, material groups and near/far exterior identity PASS')
})().catch(err=>{console.error(err);process.exit(1)});
