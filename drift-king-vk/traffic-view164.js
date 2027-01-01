
(()=>{
"use strict";
function trafficTypes43(){
const t=(asset,kind,L,W,H,mass,speed,weight,lights)=>({asset,kind,L,W,H,mass,speed,weight,lights});
return [
t('prius','sedan',4.46,1.745,1.49,1390,31,18,[.65,.67,.85]),
t('swift','hatch',3.84,1.695,1.50,1030,29,14,[.61,.62,.84]),
t('civic','sedan',4.63,1.80,1.42,1320,34,13,[.68,.64,.65]),
t('corolla','sedan',4.27,1.66,1.36,1030,30,10,[.62,.65,.67]),
t('hilux','suv',5.33,1.85,1.81,1830,28,8,[.71,.70,.79]),
t('hiace','kei',4.70,1.69,1.94,1650,27,9,[.60,.66,.82]),
t('jimnyja','suv',3.295,1.395,1.68,980,26,6,[.52,.62,.40]),
t('subaru','wagon',4.31,1.61,1.39,1130,29,4,[.60,.59,.63]),
t('isuzu2','suv',5.30,1.85,1.82,1950,28,4,[.68,.69,.66]),
t('isuzu','truck',8.10,2.43,3.25,8500,25,7,[.92,.76,.42]),
t('rosa','bus',6.99,2.01,2.65,4550,26,7,[.77,.68,.67]),
t('scania-semi','truck',15.7,2.50,3.9,19500,24,5,[.92,.78,.48]),
t('vfr','bike',1.985,.70,1.65,285,38,7,[0,.82,.77])
];
}
function chooseTraffic43(types){
const sum=types.reduce((a,t)=>a+t.weight,0);let r=Math.random()*sum;
for(let i=0;i<types.length;i++){r-=types[i].weight;if(r<0)return i}return 0;
}
const WHEEL69={"prius":{"axes":[[0.308,1.3,0.306,0.306],[0.308,-1.37,0.306,0.306]],"lod":{"near":"/wH/Af8B/wH/Af8BbgH/Av8C/wL/Av8C/wJuAv8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A1QA=","far":"/wH/AaoB/wL/AqoC/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wDVAA=="}},"swift":{"axes":[[0.288,1.122,0.286,0.286],[0.288,-1.326,0.286,0.286]],"lod":{"near":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/ADsA/wH/Af8B/wH/Af8B5gH/Av8C/wL/Av8C/wLmAg==","far":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/ADsA/wH/AaoB/wL/AqoC"}},"civic":{"axes":[[0.317,1.366,0.315,0.315],[0.317,-1.283,0.315,0.315]],"lod":{"near":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wByAP8B/wH/Af8B/wH/AeYB/wL/Av8C/wL/Av8C5gI=","far":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wBEAP8B/wGqAf8C/wKqAg=="}},"corolla":{"axes":[[0.278,1.273,0.276,0.276],[0.278,-1.137,0.276,0.276]],"lod":{"near":"/wH/Af8B/wH/Af8BbgH/Av8C/wL/Av8C/wJuAv8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AwwA=","far":"/wH/AaoB/wL/AqoC/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A5wA="}},"hilux":{"axes":[[0.409,1.863,0.407,0.407],[0.409,-1.392,0.407,0.407]],"lod":{"near":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AQwD/Af8B/wH/Af8B/wH/AccB/wL/Av8C/wL/Av8C/wLHAv8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AMwA=","far":"/wD/AP8A/wD/AP8A/wAUAP8B/wH/AUMB/wL/Av8CQwL/AP8A/wD/AP8AMwA="}},"hiace":{"axes":[[0.357,1.317,0.355,0.355],[0.357,-1.096,0.355,0.355]],"lod":{"near":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A8QD/Af8B/wH/Af8B/wH/AccB/wL/Av8C/wL/Av8C/wLHAv8A/wD/AP8A/wD/AP8A/wD/AP8AJwA=","far":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A6gD/Af8B/wFDAf8C/wL/AkMC/wD/AP8A/wDNAA=="}},"jimnyja":{"axes":[[0.323,1.15,0.321,0.321],[0.323,-0.95,0.321,0.321]],"lod":{"near":"/wH/Af8B/wH/Af8B/wFnAf8C/wL/Av8C/wL/Av8CZwL/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/ADwA","far":"/wH/Af8BIwH/Av8C/wIjAv8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wAlAA=="}},"subaru":{"axes":[[0.3,1.255,0.298,0.298],[0.3,-1.22,0.298,0.298]],"lod":{"near":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A4QD/Af8B/wH/Af8B/wH/Af8BiAH/Av8C/wL/Av8C/wL/Av8CiAL/AP8A/wD/AFgA","far":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8APQD/Af8B/wGDAf8C/wL/AoMC/wDbAA=="}},"isuzu2":{"axes":[[0.317,1.773,0.315,0.315],[0.317,-1.462,0.315,0.315]],"lod":{"near":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8ARQD/Af8B/wH/Af8B/wGGAf8C/wL/Av8C/wL/AoYC/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AG4A","far":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AIkA/wH/AcIB/wL/AsIC/wD/AP8A/wD/ADMA"}},"isuzu":{"axes":[[0.416,2.928,0.414,0.414],[0.418,-1.708,0.416,0.416]],"lod":{"near":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wDrAP8B/wH/Af8B/wH/Af8B/wGIAf8C/wL/Av8C/wL/Av8C/wL/AskC/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A+gA=","far":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/ABoA/wH/Af8BgwH/Av8C/wL/AoQC/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wBRAA=="}},"rosa":{"axes":[[0.365,2.392,0.363,0.363],[0.365,-1.5,0.363,0.363]],"lod":{"near":"/wH/Af8B/wH/Af8B/wHHAf8C/wL/Av8C/wL/Av8C/wL/AgkC/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/AA=","far":"/wH/Af8BQwH/Av8C/wL/AkQC/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A+AA="}},"scania-semi":{"axes":[[0.52,6.482,0.518,0.518],[0.52,3.795,0.518,0.518],[0.52,2.548,0.518,0.518],[0.52,-4.982,0.518,0.518],[0.52,-6.41,0.518,0.518]],"lod":{"near":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wCXAP8B/wH/Af8B/wH/Af8B/wH/AUkB/wL/Av8C/wL/Av8C/wL/Av8C/wKKAv8D/wP/A/8D/wP/A/8D/wP/A/8DigP/BP8E/wT/BP8E/wT/BP8E/wRJBP8F/wX/Bf8F/wX/Bf8F/wX/BUkF/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AK0A","far":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wCpAP8B/wH/AcMB/wL/Av8C/wLEAv8D/wP/A/8DxAP/BP8E/wTDBP8F/wX/BcMF/wD/AP8A/wD/AP8A/wD/AP8A5AA="}},"vfr":{"axes":[[0.288,0.699,0.286,0.286],[0.313,-0.675,0.311,0.311]],"lod":{"near":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wDvAP8B/wH/AfMB/wL/Av8C/wJEAkQA","far":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AtQD/AeEB/wL/AjICLAA="}}};
const FUSED69=new Set(['prius','jimnyja','subaru','rosa','corolla']);
function wheelTags69(name,lod,n){
const a=new Uint8Array(n),data=WHEEL69[name]?.lod[lod];if(!data)return a;
const table='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',b=[];let bits=0,v0=0;
for(const ch of data){if(ch==='=')break;const x=table.indexOf(ch);if(x<0)continue;v0=(v0<<6)|x;bits+=6;if(bits>=8){bits-=8;b.push((v0>>bits)&255)}}
let k=0;for(let j=0;j<b.length;j+=2){const count=b[j],v=b[j+1];a.fill(v,k,k+count);k+=count}
if(k!==n)throw Error('Wheel tags mismatch '+name+' '+lod);return a;
}
function wheelAxis69(ty,id){return (WHEEL69[ty.asset]?.axes||[])[id-1]}
function wheelRotate69(x,y,z,axis,distance){
if(!axis)return [x,y,z];const [cy,cz,ry,rz]=axis,a=distance/ry,co=Math.cos(a),si=Math.sin(a),dy=(y-cy)/ry,dz=(z-cz)/rz;
return [x,cy+(co*dy-si*dz)*ry,cz+(si*dy+co*dz)*rz]
}
const trafficSeams46={
prius:[.79,.58,.82,.59,.48,.69],swift:[.78,.53,.80,.63,.39,.69],
civic:[.79,.60,.83,.62,.43,.70],corolla:[.78,.56,.81,.56,.39,.66],
hilux:[.81,.76,.83,.68,.55,1.20],hiace:[.83,.59,.83,.59,0,0],
jimnyja:[.82,.59,.87,.62,.40,1.02],subaru:[.78,.54,.81,.56,.38,.66],
isuzu2:[.82,.65,.84,.64,.53,1.12],isuzu:[.85,.66,.91,.64,0,0],
rosa:[.87,.63,.89,.64,0,0],'scania-semi':[.92,.70,.94,.67,0,0]
};
function trafficPanel46(ty,x,y,z,nY){
const seam=trafficSeams46[ty.asset];if(!seam)return 0;
const a=Math.abs(x)/(ty.W*.5),t=z/(ty.L*.5),[front,fY,rear,rY,hood,hoodY]=seam;
if(y>.12&&t>front&&y<fY&&(a<.80||t>front+.055))return 1;
if(y>.12&&t<-rear&&y<rY&&(a<.80||t<-rear-.055))return 2;
if(!hood)return 0;
if(y>Math.max(.53,hoodY-.36)&&y<hoodY+.09&&t>Math.max(.30,hood-.06)&&t<front+.035&&a>.78&&Math.abs(nY)<.91)return x>0?3:4;
if(y>hoodY-.17&&y<hoodY+.23&&t>hood&&t<.93&&a<.78&&nY>.34)return 5;
return 0;
}
function partitionTraffic46(geo,ty){
if(typeof trafficPartition224==='function')return trafficPartition224(geo,ty,trafficPanel46,trafficSeams46);
const src=geo.index.array,ap=geo.attributes.position,an=geo.attributes.normal;
const buckets=Array.from({length:6},()=>[]),remap=new Map(),orig=[],panels=[],idx=[];
for(let i=0;i<src.length;i+=3){
const a=src[i],b=src[i+1],c=src[i+2];
const tags=geo.userData.wheel69,wheel=tags?.[a]&&tags[a]===tags[b]&&tags[b]===tags[c];
const auv=geo.attributes.uv,hardware=[a,b,c].every(k=>!tags?.[k]&&auv.getX(k)<-.5&&auv.getY(k)>.70);
let id=wheel||hardware||Math.min(ap.getY(a),ap.getY(b),ap.getY(c))<.10?0:trafficPanel46(ty,(ap.getX(a)+ap.getX(b)+ap.getX(c))/3,(ap.getY(a)+ap.getY(b)+ap.getY(c))/3,(ap.getZ(a)+ap.getZ(b)+ap.getZ(c))/3,(an.getY(a)+an.getY(b)+an.getY(c))/3);
if(id===5){
const seam=trafficSeams46[ty.asset];
if(Math.min(ap.getZ(a),ap.getZ(b),ap.getZ(c))<(seam[4]-.065)*ty.L*.5||Math.max(ap.getY(a),ap.getY(b),ap.getY(c))>seam[5]+.19)id=0;
}
buckets[id].push(a,b,c);
for(const k of [a,b,c]){
const key=k*6+id;let j=remap.get(key);
if(j===undefined){j=orig.length;remap.set(key,j);orig.push(k);panels.push(id)}
idx.push(j)
}
}
const out=new THREE.BufferGeometry();
for(let i=0;i<panels.length;i++)if(buckets[panels[i]].length<9)panels[i]=0;
for(const [name,attr] of Object.entries(geo.attributes)){
const n=attr.itemSize,a=new Float32Array(orig.length*n);
for(let i=0;i<orig.length;i++)for(let j=0;j<n;j++)a[i*n+j]=attr.array[orig[i]*n+j];
out.setAttribute(name,new THREE.BufferAttribute(a,n));
}
const packed=new Float32Array(panels.length*2);for(let i=0;i<panels.length;i++){packed[i*2]=panels[i];packed[i*2+1]=geo.userData.wheel69?.[orig[i]]||0}
out.setAttribute('panel46',new THREE.Float32BufferAttribute(packed,2));out.setIndex(idx);out.computeBoundingSphere();
out.userData.panels46=buckets.map((list,id)=>id&&list.length>=9?list.map(k=>remap.get(k*6+id)):null);
return out
}
function panelGeometry46(geometry,id){
const ids=geometry.userData.panels46?.[id];if(!ids)return null;
const unique=[...new Set(ids)],map=new Map(unique.map((n,i)=>[n,i])),g=new THREE.BufferGeometry();
for(const name of ['position','normal','uv']){
const a=geometry.attributes[name],v=new Float32Array(unique.length*a.itemSize);
for(let i=0;i<unique.length;i++)for(let j=0;j<a.itemSize;j++)v[i*a.itemSize+j]=a.array[unique[i]*a.itemSize+j];
g.setAttribute(name,new THREE.BufferAttribute(v,a.itemSize))
}
g.setIndex(ids.map(n=>map.get(n)));g.computeBoundingBox();return g
}
const trafficAsset44=new Map();
function releaseTraffic142(){
for(const r of trafficAsset44.values())for(const p of [r.map,r.wheelMap,r.near,r.far])if(p)Promise.resolve(p).then(x=>x?.dispose?.(),()=>{});
trafficAsset44.clear()
}
function decodeTraffic156(raw){
if(raw[0]!==84||raw[1]!==82||raw[2]!==49||raw[3]!==53||raw[4]!==54)return raw.byteOffset===0&&raw.byteLength===raw.buffer.byteLength?raw.buffer:raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength);
if(raw.length<12)throw Error('Traffic compact header');
const end=12+new DataView(raw.buffer,raw.byteOffset,raw.byteLength).getUint32(8,true);
if(end>raw.length)throw Error('Traffic compact metadata');
const [n,k,parts]=JSON.parse(new TextDecoder().decode(raw.subarray(12,end))),size=8+n*32+k*4;
if(!Number.isSafeInteger(size)||n<100||k<300||k%3||size>12*1024*1024||parts.length!==4)throw Error('Traffic compact dimensions');
const out=new Uint8Array(size),dv=new DataView(out.buffer);dv.setUint32(0,n,true);dv.setUint32(4,k,true);
let at=8;
for(let i=0;i<4;i++){const [code,offset,length,shape,count]=parts[i];if(offset<0||length<0||end+offset+length>raw.length||count!==[n*3,n*3,n*2,k][i]||shape!==[3,3,2,1][i])throw Error('Traffic compact extent');
const T=i===3?Uint32Array:Float32Array,decoded=mnDecode154(raw.subarray(end+offset,end+offset+length),T,shape,code,count);
out.set(new Uint8Array(decoded.buffer,decoded.byteOffset,decoded.byteLength),at);at+=decoded.byteLength
}
if(at!==size)throw Error('Traffic compact size');return out.buffer
}
async function decodeTraffic142(buffer){
const a=new Uint8Array(buffer);
if(a[0]!==0x1f||a[1]!==0x8b)return buffer;
const raw=await vkGzip140(a,true);return decodeTraffic156(raw)
}
async function trafficGeometry44(name,lod){
const dir=['jimnyja','prius'].includes(name)?'traffic49/':lod==='far'&&name!=='swift'&&name!=='scania-semi'?'traffic48/':'traffic45/';
const url=lod==='park'?'parking66/'+name+'.bin':(name==='vfr'?'traffic76/':dir)+name+'-'+lod+'.bin';
const r=await fetch(url+(lod==='park'||typeof location==='undefined'?'':'?v=172'));if(!r.ok)throw new Error('Traffic '+name+' '+r.status);
const b=await decodeTraffic142(await r.arrayBuffer()),dv=new DataView(b),n=dv.getUint32(0,true),k=dv.getUint32(4,true);
if(n<100||k<300||b.byteLength!==8+n*32+k*4||k%3)throw new Error('Invalid traffic mesh '+name);
const g=new THREE.BufferGeometry();
g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b,8,n*3),3));
g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(b,8+n*12,n*3),3));
g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(b,8+n*24,n*2),2));
const ia=new Uint32Array(b,8+n*32,k);g.setIndex(new THREE.BufferAttribute(n<65536?new Uint16Array(ia):ia,1));
g.userData.wheel69=lod==='park'?null:wheelTags69(name,lod,n);g.computeBoundingSphere();return g;
}
function trafficTexture164(ty){
const map=new THREE.TextureLoader().loadAsync((FUSED69.has(ty.asset)?'traffic164/':'traffic45/')+ty.asset+'.jpg'+(typeof location==='undefined'?'':'?v=172')).then(t=>{t.encoding=THREE.sRGBEncoding;t.anisotropy=typeof renderer!=='undefined'&&renderer?Math.min(MOB?4:8,renderer.capabilities.getMaxAnisotropy()):4;t.minFilter=THREE.LinearMipmapLinearFilter;return t});
const wheelMap=Promise.resolve(null);
return {map,wheelMap}
}
function preloadTraffic44(ty){
let r=trafficAsset44.get(ty.asset);if(r)return r;
const {map,wheelMap}=trafficTexture164(ty);
r={map,wheelMap,far:trafficGeometry44(ty.asset,'far'),near:null};
r.near=r.far.then(()=>trafficGeometry44(ty.asset,'near'));
r.near.catch(e=>console.warn('Traffic high LOD:',ty.asset,e));
trafficAsset44.set(ty.asset,r);return r
}
function trafficLampAnchors49(geo,ty){
const pos=geo.attributes.position,idx=geo.index.array;
const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),point=new THREE.Vector3(),ray=new THREE.Ray();
const [lampX,frontY,rearY]=ty.lights,anchors=[];
for(let k=0;k<4;k++){
const sign=k<2?-1:1,x=k%2?lampX:-lampX,y=k<2?rearY:frontY;
ray.origin.set(x,y,sign*(ty.L*.5+.85));ray.direction.set(0,0,-sign);
let nearest=Infinity,best=null;
for(let i=0;i<idx.length;i+=3){
a.fromBufferAttribute(pos,idx[i]);b.fromBufferAttribute(pos,idx[i+1]);c.fromBufferAttribute(pos,idx[i+2]);
if(x<Math.min(a.x,b.x,c.x)||x>Math.max(a.x,b.x,c.x)||y<Math.min(a.y,b.y,c.y)||y>Math.max(a.y,b.y,c.y))continue;
if(ray.intersectTriangle(a,b,c,false,point)&&point.z*sign>ty.L*.25){
const dist=Math.abs(ray.origin.z-point.z);if(dist<nearest){nearest=dist;best=point.clone()}
}
}
if(!best){
let cost=Infinity;
for(let i=0;i<pos.count;i++){
a.fromBufferAttribute(pos,i);if(a.z*sign<ty.L*.25)continue;
const d=(a.x-x)**2+(a.y-y)**2+.008*(ty.L*.5-sign*a.z)**2;
if(d<cost){cost=d;best=a.clone()}
}
}
if(!best)best=new THREE.Vector3(x,y,sign*ty.L*.46);
best.z+=sign*.028;anchors.push(best)
}
return anchors
}
function trafficShadow49(){
const w=64,h=128,data=new Uint8Array(w*h*4);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
const nx=Math.abs((x+.5)/w*2-1),nz=Math.abs((y+.5)/h*2-1);
const a=(1-sstep(.53,1,nx))*(1-sstep(.65,1,nz))*.82;
data[(y*w+x)*4+3]=Math.round(255*a)
}
const t=new THREE.DataTexture(data,w,h,THREE.RGBAFormat);t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return t
}
function trafficDent65(ty,x,y,z,crush,center){
if(ty.kind==='bike'||!crush)return [x,y,z];
const W=ty.W*.5,L=ty.L*.5,heavy=ty.kind==='truck'||ty.kind==='bus';
const gate=sstep(.12,.38,y)*(1-sstep(heavy?1.26:1.04,heavy?2.16:1.53,y));
const radial=(d,r)=>1-sstep(.12,1,Math.abs(d)/r);
const endDepth=heavy?1.90:1.22,sideDepth=heavy?.58:.52,wr=W*.98+.16,zr=heavy?1.85:1.20;
const f=(1-sstep(.035,endDepth,L-z))*radial(x-center[0]*W,wr)*crush[0],r=(1-sstep(.035,endDepth,L+z))*radial(x-center[1]*W,wr)*crush[1];
const l=(1-sstep(.02,sideDepth,W-x))*radial(z-center[2]*L,zr)*crush[2],b=(1-sstep(.02,sideDepth,W+x))*radial(z-center[3]*L,zr)*crush[3];
const fold=.82+.18*Math.sin(y*18+z*2.7+x*3.1),buck=.57+.43*Math.cos(y*13-z*3.8+x*5.2);
const dz=gate*(-f+r)*fold,dx=gate*(-l+b)*fold,dy=gate*.205*(f+r+l+b)*buck;
return [x+dx,y+dy,z+dz]
}
function trafficOptics172(ty,atlas){
const tile=(u,v)=>`(1.-step(.009,length(vUv-vec2(${u},${v}))))`;
const one=(a)=>tile(...a);
if(atlas){
if(ty.asset==='corolla')return 'float cx172=abs(p44.x),lo172=.525+.021*smoothstep(.70,.79,cx172),hi172=.653-.021*smoothstep(.69,.78,cx172);float cglass172=max(1.-step(.5,tile164),max(1.-step(.5,abs(tile164-12.)),1.-step(.5,abs(tile164-4.))));head172=cglass172*smoothstep(.350,.374,cx172)*(1.-smoothstep(.752,.783,cx172))*smoothstep(1.73,1.79,p44.z)*smoothstep(lo172,lo172+.008,p44.y)*(1.-smoothstep(hi172-.009,hi172,p44.y));tail172=(1.-step(.5,abs(tile164-6.)))*step(p44.z,0.);amber172=1.-step(.5,abs(tile164-7.));';
return 'head172=(1.-step(.5,abs(tile164-5.)))*step(0.,p44.z);tail172=(1.-step(.5,abs(tile164-6.)))*step(p44.z,0.);amber172=1.-step(.5,abs(tile164-7.));';
}
switch(ty.asset){
case 'swift':return `head172=max(${one([.416,.583])},${one([.25,.916])})*step(.61,p44.y)*step(p44.y,.83)*step(1.34,p44.z)*step(.38,abs(p44.x));head172=max(head172,lamp166*(.18+.82*(1.-smoothstep(.65,1.08,d166))));tail172=max(${one([.749,.749])},${one([.083,.749])})*step(.64,p44.y)*step(p44.y,.99)*step(p44.z,-1.43)*step(.29,abs(p44.x));amber172=${one([.583,.416])}*step(1.4,p44.z)*step(.32,abs(p44.x));`;
case 'civic':return `head172=max(max(${one([.1,.7])},${one([.5,.3])}),max(${one([.1,.1])},${one([.1,.5])}))*smoothstep(.38,.47,abs(x44))*step(.57,p44.y)*step(p44.y,.85)*step(1.59,p44.z);tail172=max(${one([.7,.7])},${one([.5,.7])})*step(.68,p44.y)*step(p44.z,-1.55);amber172=${one([.899,.1])}*step(1.55,p44.z);`;
case 'hilux':return `head172=${one([.125,.375])}*step(2.42,p44.z)*step(.68,p44.y)*step(p44.y,1.10)*step(.35,abs(p44.x));tail172=${one([.125,.625])}*step(p44.z,-2.36)*step(.64,abs(p44.x));amber172=${one([.875,.125])}*step(2.25,abs(p44.z));`;
case 'hiace':return 'head172=head166*split166;tail172=rear166*(1.-smoothstep(.31,.33,y44));amber172=max(marker166,rear166*smoothstep(.32,.33,y44));';
case 'isuzu2':return `head172=max(max(${one([.083,.749])},${one([.916,.583])}),max(${one([.749,.583])},lamp166*.58))*step(2.05,p44.z)*step(.70,p44.y)*step(p44.y,1.07)*step(.42,abs(p44.x));head172=max(head172,lamp166*(.20+.80*max(1.-smoothstep(.68,1.08,d166),1.-smoothstep(.68,1.08,d2166))));tail172=${one([.749,.749])}*step(p44.z,-2.4)*step(.55,abs(p44.x));amber172=0.;`;
case 'isuzu':return `head172=lamp166;tail172=${one([.583,.02])}*step(p44.z,-3.87)*step(.70,abs(p44.x));amber172=0.;`;
case 'scania-semi':return 'head172=head168;tail172=step(p44.z,-7.70)*step(.88,abs(p44.x))*smoothstep(.88,.94,p44.y)*(1.-smoothstep(1.02,1.07,p44.y))*smoothstep(.025,.10,diffuseColor.r-diffuseColor.g);amber172=marker168*step(7.05,p44.z);';
case 'vfr':return `head172=max(max(${one([.3,.712])},${one([.5,.712])}),max(${one([.1,.712])},${one([.3,.136])})*.85)*step(.56,p44.z)*smoothstep(.705,.73,p44.y)*(1.-smoothstep(.84,.86,p44.y));tail172=step(p44.z,-.875)*smoothstep(.735,.77,p44.y)*(1.-smoothstep(.84,.855,p44.y))*step(abs(p44.x+.045),.125)*max(max(${one([.1,.903])},${one([.7,.712])}),smoothstep(.12,.34,diffuseColor.r-diffuseColor.g));amber172=0.;`;
default:return '';
}
}
function trafficLampState172(lamps,brake,blink){const base=(brake?4:0)+(blink?8:0);return lamps.map(x=>Math.min(2.1,Math.max(0,x))+base)}
const damageChannels272=['hit44','scar44','partA46','partB46','center46','crush65'];
function intactBatch272(m,g){
const n=m.count;
if(!(n>0)||m.geometry!==g)return false;
for(const k of damageChannels272){
const a=g.attributes[k];
if(!a?.isInstancedBufferAttribute||a.meshPerAttribute!==1||a.itemSize!==4||n>a.count||a.normalized)return false;
const x=a.array;
for(let i=0;i<4*n;i++)if(x[i]!==0)return false;
}
return true
}
function specializeRoad272(sh){
let vs=sh.vertexShader,fs=sh.fragmentShader;
for(const k of damageChannels272){
const s='attribute vec4 '+k+';';
if(vs.split(s).length!==2)return false;
vs=vs.replace(s,'const vec4 '+k+'=vec4(0.);')
}
for(const k of ['vec4 vHit44','vec4 vScar44','float vHide46','float vPane46']){
const s='varying '+k+';';
if(fs.split(s).length!==2)return false;
fs=fs.replace(s,'const '+k+'='+k.split(' ')[0]+'(0.);')
}
sh.vertexShader=vs;sh.fragmentShader=fs;return true
}
function selectRoad272(mat,use){
if(!!mat.defines.DK_INTACT272===use)return;
if(use)mat.defines.DK_INTACT272=1;else delete mat.defines.DK_INTACT272;
mat.needsUpdate=true
}
function specializeParkUndamaged252(sh){
let vs=sh.vertexShader,fs=sh.fragmentShader;
const attrs=['hit44','lamps44','partA46','partB46','center46','crush65'];
const vectors=['vHit44','vScar44','vLamps44'],scalars=['vHide46','vPane46'];
for(const n of attrs){const a='attribute vec4 '+n+';';if(vs.split(a).length!==2)return false;vs=vs.replace(a,'const vec4 '+n+'=vec4(0.);')}
for(const n of vectors){const a='varying vec4 '+n+';';if(fs.split(a).length!==2)return false;fs=fs.replace(a,'const vec4 '+n+'=vec4(0.);')}
for(const n of scalars){const a='varying float '+n+';';if(fs.split(a).length!==2)return false;fs=fs.replace(a,'const float '+n+'=0.;')}
sh.vertexShader=vs;sh.fragmentShader=fs;return true;
}
function trafficMaterial44(ty,map,wheelMap){
const mat=new THREE.MeshPhysicalMaterial({map,metalness:.04,roughness:.47,clearcoat:1,clearcoatRoughness:.27,ior:1.51,reflectivity:.62,envMapIntensity:.85,side:THREE.DoubleSide});
const restored164=FUSED69.has(ty.asset),park204=!!ty.park204;const trafficNight172={value:park204?0:1};mat.userData.trafficNight172=trafficNight172;
const paintTiles164={civic:[[.5,.1]],corolla:[[.3,.1]],swift:[[.916,.416]],hilux:[[.375,.625]],isuzu2:[[.083,.083],[.583,.083],[.583,.749]],isuzu:[[.375,.16]],rosa:[[.625,.375],[.375,.125],[.625,.875],[.875,.875]]}[ty.asset];
const paintUV164=paintTiles164?paintTiles164.map(q=>`(1.-smoothstep(.005,.012,length(vUv-vec2(${q[0]},${q[1]}))))`).join('+'):null;
const W=(ty.W*.5).toFixed(4),L=(ty.L*.5).toFixed(4),H=ty.H.toFixed(4),bike=ty.kind==='bike',heavy=ty.kind==='truck'||ty.kind==='bus';
const fused69=false,axes69=WHEEL69[ty.asset].axes,axisFn69='vec4 wheelAxis69(float id){'+axes69.map((a,i)=>'if(id<'+(i+1.5).toFixed(1)+')return vec4('+a.map(v=>v.toFixed(4)).join(',')+');').join('')+'return vec4(0.,0.,1.,1.);}';
const fusedCode69=fused69?axes69.map((a,i)=>`{
  vec2 wc69=vec2((p44.z-(${a[1].toFixed(4)}))/${a[3].toFixed(4)},(p44.y-${a[0].toFixed(4)})/${a[2].toFixed(4)});
  float rad69=length(wc69),mask69=(1.-smoothstep(.70,.91,rad69))*smoothstep(${(ty.W*.27).toFixed(3)},${(ty.W*.36).toFixed(3)},abs(p44.x));
  if(mask69>.002){float angle69=vWheel69/${a[2].toFixed(4)},c69=cos(angle69),s69=sin(angle69);
   vec2 r69=vec2(c69*wc69.x-s69*wc69.y,s69*wc69.x+c69*wc69.y)/2.08+.5;
   vec2 atlas69=(r69+vec2(step(0.,p44.x),${(1-i).toFixed(1)}))*.5;
   diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(wheelTex69,atlas69).rgb,mask69);
  }}`).join(''):'';
mat.onBeforeCompile=shader=>{
(shader.uniforms||(shader.uniforms={})).fractureMap93={value:glassTexture93()};shader.uniforms.trafficNight172=trafficNight172;
if(fused69)(shader.uniforms||(shader.uniforms={})).wheelTex69={value:wheelMap||map};
shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
  attribute vec4 hit44;attribute vec4 lamps44;attribute vec4 tint44;
  ${park204?'attribute float parkAlarm204;varying float vParkAlarm204;':'attribute vec4 scar44;'}
  attribute vec2 panel46;attribute vec4 partA46;attribute vec4 partB46;attribute vec4 center46;attribute vec4 crush65;
  varying float vHide46;varying float vPane46;varying float vWheel69;varying float vWheelTag69;
  ${axisFn69}
  varying vec4 vHit44;varying vec4 vScar44;varying vec4 vLamps44;varying vec3 vLocal44;varying vec3 vTint44;
  `).replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
  vec4 axle69=wheelAxis69(panel46.y);float ca69=1.,sa69=0.;
  if(panel46.y>.5){float a69=tint44.w/axle69.z;ca69=cos(a69);sa69=sin(a69);vec2 n69=objectNormal.yz*axle69.zw;objectNormal.yz=vec2(ca69*n69.x-sa69*n69.y,sa69*n69.x+ca69*n69.y)/axle69.zw;}
  `).replace('#include <begin_vertex>',`#include <begin_vertex>
  vHit44=hit44;vScar44=${park204?'vec4(0.)':'scar44'};vLamps44=lamps44;vTint44=tint44.xyz;vLocal44=position;vWheel69=tint44.w;vWheelTag69=panel46.y;
  ${park204?'vParkAlarm204=parkAlarm204;':''}
  if(panel46.y>.5){vec2 p69=(position.yz-axle69.xy)/axle69.zw;transformed.yz=vec2(ca69*p69.x-sa69*p69.y,sa69*p69.x+ca69*p69.y)*axle69.zw+axle69.xy;}

  float stage46=panel46.x<.5?0.:panel46.x<1.5?partA46.x:panel46.x<2.5?partA46.y:panel46.x<3.5?partA46.z:panel46.x<4.5?partA46.w:partB46.x;
  vHide46=step(2.99,stage46);
  float x44=position.x/${W},z44=position.z/${L},y44=position.y/${H};
  vPane46=max(max(partB46.y*smoothstep(-.08,.38,z44),partB46.z*smoothstep(-.08,.38,-z44)),partB46.w*max(step(.05,hit44.z)*smoothstep(.35,.8,x44),step(.05,hit44.w)*smoothstep(.35,.8,-x44)));
  // Actual nonuniform crush. Metre-based depth keeps the rear of a long trailer
  // from stretching the dent across its whole length; low cab bumpers remain deformable.
  if(panel46.y<.5&&!(uv.x<-.5&&uv.y>.70)&&dot(crush65,vec4(1.))>.004&&${bike?'false':'true'}){
   float gate65=smoothstep(.12,.38,position.y)*(1.-smoothstep(${heavy?'1.26,2.16':'1.04,1.53'},position.y));
   float width65=${W}*.98+.16,zrad65=${heavy?'1.85':'1.20'},end65=${heavy?'1.90':'1.22'},side65=${heavy?'.58':'.52'};
   float f65=(1.-smoothstep(.035,end65,${L}-position.z))*(1.-smoothstep(.12,1.,abs(position.x-center46.x*${W})/width65))*crush65.x;
   float r65=(1.-smoothstep(.035,end65,${L}+position.z))*(1.-smoothstep(.12,1.,abs(position.x-center46.y*${W})/width65))*crush65.y;
   float l65=(1.-smoothstep(.02,side65,${W}-position.x))*(1.-smoothstep(.12,1.,abs(position.z-center46.z*${L})/zrad65))*crush65.z;
   float b65=(1.-smoothstep(.02,side65,${W}+position.x))*(1.-smoothstep(.12,1.,abs(position.z-center46.w*${L})/zrad65))*crush65.w;
   float fold65=.82+.18*sin(position.y*18.+position.z*2.7+position.x*3.1);
   float buck65=.57+.43*cos(position.y*13.-position.z*3.8+position.x*5.2);
   transformed+=gate65*vec3((-l65+b65)*fold65,.205*(f65+r65+l65+b65)*buck65,(-f65+r65)*fold65);
  }
  if(stage46>=1.99&&stage46<2.99){
   float angle46=stage46-2.;
   if(panel46.x<2.5){
    float side46=panel46.x<1.5?sign(center46.x+.001):sign(center46.y+.001);
    float ax46=-side46*${W}*.78,ay46=.43;vec2 p46=transformed.xy-vec2(ax46,ay46);
    float ca46=cos(-side46*angle46),sa46=sin(-side46*angle46);
    transformed.xy=vec2(ca46*p46.x-sa46*p46.y,sa46*p46.x+ca46*p46.y)+vec2(ax46,ay46);
   }else if(panel46.x<4.5){
    float side46=panel46.x<3.5?1.:-1.;
    transformed.x+=side46*angle46*.28;transformed.y-=angle46*.19;
   }else{
    vec2 p46=transformed.yz-vec2(${(trafficSeams46[ty.asset]?.[5]||.72).toFixed(3)},${L}*.4);
    float ca46=cos(angle46),sa46=sin(angle46);
    transformed.yz=vec2(ca46*p46.x+sa46*p46.y,-sa46*p46.x+ca46*p46.y)+vec2(${(trafficSeams46[ty.asset]?.[5]||.72).toFixed(3)},${L}*.4);
   }
  }
  `);
shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
  varying vec4 vHit44;varying vec4 vScar44;varying vec4 vLamps44;varying vec3 vLocal44;varying vec3 vTint44;
  varying float vHide46;varying float vPane46;varying float vWheel69;varying float vWheelTag69;
  ${axisFn69}
  ${fused69?'uniform sampler2D wheelTex69;':''}
  uniform sampler2D fractureMap93;uniform float trafficNight172;
  ${park204?'varying float vParkAlarm204;':''}
  float hash44(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  `).replace('#include <color_fragment>',`#include <color_fragment>
  if(vHide46>.5)discard;
  vec3 p44=vLocal44;float x44=p44.x/${W},z44=p44.z/${L},y44=p44.y/${H};
  ${fusedCode69}
  float f44=smoothstep(.48,.97,z44),r44=smoothstep(.48,.97,-z44);
  float l44=smoothstep(.55,.95,x44)*(1.-smoothstep(.73,1.,abs(z44))),rr44=smoothstep(.55,.95,-x44)*(1.-smoothstep(.73,1.,abs(z44)));
  float dent44=f44*vHit44.x+r44*vHit44.y+l44*vHit44.z+rr44*vHit44.w;
  float scar44v=l44*vScar44.z+rr44*vScar44.w;
  float body44=smoothstep(.17,.31,y44)*(1.-smoothstep(.71,.95,y44));
  float lightness44=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
  float chroma164=max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b)-min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b);
  ${restored164?`vec2 atlas164=floor(vec2(vUv.x,1.-vUv.y)*vec2(6.,3.));float tile164=atlas164.x+atlas164.y*6.;float paint164=1.-step(.5,tile164);float glazing164=1.-step(.5,abs(tile164-1.));float tire164=1.-step(.5,abs(tile164-14.));float metal164=max(1.-step(.5,abs(tile164-4.)),1.-step(.5,abs(tile164-15.)));`:`float tire164=0.;float metal164=0.;float glazing164=(1.-smoothstep(.055,.20,lightness44))*smoothstep(.49,.60,y44)*(1.-smoothstep(.91,1.,y44))*(1.-smoothstep(.80,.99,abs(z44)));float paint164=${paintUV164?`clamp(${paintUV164},0.,1.)*(1.-step(.5,vWheelTag69))`:`smoothstep(.15,.26,y44)*(1.-glazing164)*smoothstep(.13,.35,lightness44)*(1.-smoothstep(.14,.42,chroma164))`};`}
  ${ty.asset==='isuzu2'?`
   float hood164=1.-step(.008,length(vUv-vec2(.416,.083)));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.87,.88),hood164);paint164=max(paint164,hood164);glazing164*=1.-hood164;
  `:ty.asset==='corolla'&&!restored164?`
   float wind164=1.-step(.008,length(vUv-vec2(.5,.7)));
   glazing164=max(glazing164,wind164);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.050,.064),wind164);
  `:ty.asset==='hilux'?`
   float wind164=1.-step(.008,length(vUv-vec2(.625,.375)));
   glazing164=max(glazing164,wind164); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.032,.050,.064),wind164);paint164*=1.-wind164;
  `:ty.asset==='isuzu'?`
   // Dedicated authored glass from the original FFR source. Old 25-vertex
   // decimated windscreen had overlapping/back-facing triangles and broken normals.
   float cabWind164=step(1.05,vUv.x)*step(vUv.x,1.24);
   float cabGlassTone169=smoothstep(1.93,2.88,p44.y);
   vec3 glass169=mix(vec3(.055,.108,.142),vec3(.139,.216,.255),cabGlassTone169);
   glazing164=cabWind164;diffuseColor.rgb=mix(diffuseColor.rgb,glass169,cabWind164);paint164*=1.-cabWind164;
   float cabPaint169=1.-step(.009,length(vUv-vec2(.375,.16)));
   // Neutral pearl body, metal reflections on the actual original cab panels.
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.80,.83),cabPaint169*.28);
   paint164=max(paint164,cabPaint169);
   float cargo169=1.-step(.010,length(vUv-vec2(.083,.02)));
   float ribs169=1.-step(.010,length(vUv-vec2(.25,.02)));
   float grain169=.985+.007*sin(p44.y*120.)+.004*sin(p44.z*19.+p44.y*2.);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.63,.66)*grain169,cargo169*.65);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.38,.44,.49),ribs169*.78);
   paint164=max(paint164,cargo169*.64);metal164=max(metal164,ribs169*.92);
  `:ty.asset==='scania-semi'?`
   // Scania's original painted cab and authored windscreen are distinct
   // material islands. The old height-band glass classifier missed the
   // entire front windscreen at z/L=.98 and rendered it almost black/matte.
   vec2 ac168=floor(vec2(vUv.x,1.-vUv.y)*vec2(10.,5.));
   float ti168=ac168.x+10.*ac168.y;
   float cab168=(1.-step(.4,abs(ti168-43.)))*smoothstep(4.98,5.25,p44.z)*smoothstep(.79,1.10,p44.y);
   float tone168=.50+.65*smoothstep(.018,.32,lightness44);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.48,.61)*tone168,cab168*.91);
   paint164=max(paint164,cab168*.98);
   float glass168=step(1.05,vUv.x)*step(vUv.x,1.24);
   float tint168=smoothstep(2.06,2.77,p44.y);
   vec3 tintGlass168=mix(vec3(.055,.105,.148),vec3(.128,.201,.250),tint168);
   diffuseColor.rgb=mix(diffuseColor.rgb,tintGlass168,glass168);
   glazing164=glass168;paint164*=1.-glass168;
   float head168=max(1.-step(.4,abs(ti168-34.)),1.-step(.4,abs(ti168-21.)))*smoothstep(7.05,7.40,p44.z)*smoothstep(.49,.70,p44.y)*(1.-smoothstep(1.22,1.29,p44.y))*smoothstep(.61,.82,abs(p44.x));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.62,.66),head168*.90);
   metal164=max(metal164,head168*.65);
   float marker168=1.-step(.4,abs(ti168-22.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.34,.048),marker168);
   float trailer164=step(.51,vUv.x)*(1.-smoothstep(.10,.25,z44))*smoothstep(.30,.39,y44)*smoothstep(.17,.37,lightness44)*(1.-smoothstep(.10,.26,chroma164));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.71,.74,.77),trailer164*.22);
   paint164=max(paint164,trailer164*.42);
  `:''}
  ${ty.asset==='hiace'?`
   // Entire original glass component (constant material island), not a
   // position band that painted the lower half of an otherwise white window.
   float glass45=1.-step(.008,length(vUv-vec2(.25,.25)));
   glazing164=glass45;paint164=(1.-step(.008,length(vUv-vec2(.75,.25))))*(1.-glass45);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.060,.090,.112)+.045*smoothstep(.64,.94,y44),glass45);
  `:ty.asset==='rosa'?`
   float stripe167=paint164*smoothstep(.35,.36,y44)*(1.-smoothstep(.435,.445,y44))*smoothstep(.63,.80,abs(x44))*(1.-smoothstep(.89,.99,abs(z44)));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.025,.16,.095),stripe167);
  `:''}
  ${['hiace','rosa'].includes(ty.asset)?`
   vec4 wheel69=p44.z>0.?vec4(${axes69[0].map(x=>x.toFixed(4)).join(',')}):vec4(${axes69[1].map(x=>x.toFixed(4)).join(',')});
   float radius69=length((p44.yz-wheel69.xy)/wheel69.zw);
   float tire45=smoothstep(.57,.65,radius69)*(1.-smoothstep(1.035,1.15,radius69))*smoothstep(.52,.72,abs(x44));
   if(vWheelTag69>.5)tire45=smoothstep(.55,.64,radius69);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.024,.027,.03),tire45);tire164=max(tire164,tire45);paint164*=1.-tire45;
  `:''}

  // V166: real production model optics by original surface/UV and reference
  // proportions. Keep existing single shader and per-vehicle draw count.
  ${ty.asset==='hiace'?`
   float ff166=smoothstep(.88,.91,z44),xx166=abs(x44);
   float grille166=ff166*(1.-smoothstep(.535,.56,xx166))*smoothstep(.286,.294,y44)*(1.-smoothstep(.396,.403,y44));
   float slats166=.10+.10*step(.48,fract(p44.y*69.));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(slats166*.82,slats166*.95,slats166),grille166);
   float head166=ff166*smoothstep(.57,.59,xx166)*(1.-smoothstep(.87,.89,xx166))*smoothstep(.303,.309,y44)*(1.-smoothstep(.383,.39,y44));
   float split166=smoothstep(.002,.006,abs(y44-.348));
   float optic166=.57+.18*sin(p44.x*115.)*sin(p44.x*115.);
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.10,.12,.13),vec3(optic166,optic166+.04,optic166+.09),split166),head166);
   float marker166=ff166*smoothstep(.87,.90,xx166)*smoothstep(.302,.31,y44)*(1.-smoothstep(.347,.354,y44));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.38,.035),marker166);
   float rear166=smoothstep(.88,.93,-z44)*smoothstep(.70,.77,xx166)*(1.-smoothstep(.95,.99,xx166))*smoothstep(.20,.24,y44)*(1.-smoothstep(.36,.39,y44));
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.55,.025,.02),vec3(.8,.33,.04),smoothstep(.32,.33,y44)),rear166);
   paint164*=1.-max(max(grille166,head166),max(marker166,rear166));metal164=max(metal164,head166*.7);
  `:ty.asset==='corolla'&&!restored164?`
   float ff166=smoothstep(.86,.91,z44),xx166=abs(x44);
   float lens166=ff166*smoothstep(.42,.44,xx166)*(1.-smoothstep(.92,.94,xx166))*smoothstep(.479,.488,y44)*(1.-smoothstep(.595,.603,y44));
   float frame166=ff166*smoothstep(.40,.42,xx166)*(1.-smoothstep(.95,.97,xx166))*smoothstep(.469,.477,y44)*(1.-smoothstep(.605,.612,y44));
   float rib166=.52+.14*sin(p44.x*162.)*sin(p44.x*162.);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.08,.095,.105),frame166);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(rib166,rib166+.05,rib166+.09),lens166);
   float marker166=ff166*smoothstep(.68,.70,xx166)*(1.-smoothstep(.91,.93,xx166))*smoothstep(.334,.34,y44)*(1.-smoothstep(.386,.393,y44));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.39,.033),marker166);
   paint164*=1.-max(frame166,marker166);metal164=max(metal164,lens166*.67);
  `:ty.asset==='swift'?`
   // Rear-window heater/inner trim source material was bright orange and
   // intersected the outer glass in the native render; keep its actual glass tone.
   float glassDots166=(1.-step(.009,length(vUv-vec2(.416,.749))))*smoothstep(.72,.78,-z44)*smoothstep(.65,.67,y44);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.057,.074),glassDots166);glazing164=max(glazing164,glassDots166);
   float housing166=1.-step(.009,length(vUv-vec2(.25,.583)));
   float led166=max(1.-step(.009,length(vUv-vec2(.416,.583))),1.-step(.009,length(vUv-vec2(.583,.749))));
   float dark166=(1.-smoothstep(.10,.24,lightness44))*(1.-paint164);
   float lamp166=max(max(housing166,led166),dark166)*smoothstep(.61,.70,z44)*smoothstep(.46,.51,abs(x44))*(1.-smoothstep(.88,.96,abs(x44)))*smoothstep(.35,.39,y44)*(1.-smoothstep(.57,.61,y44));
   vec2 proj166=(vec2(abs(p44.x),p44.y)-vec2(.574,.704))/vec2(.068,.054);
   float d166=length(proj166);float ring166=smoothstep(.52,.63,d166)*(1.-smoothstep(.86,1.,d166));
   vec3 lens166=mix(vec3(.53,.60,.66),vec3(.105,.14,.18),1.-smoothstep(.38,.60,d166));lens166=mix(lens166,vec3(.87,.91,.94),ring166);
   diffuseColor.rgb=mix(diffuseColor.rgb,lens166,lamp166);metal164=max(metal164,lamp166*.72);
  `:ty.asset==='isuzu2'?`
   float lamp166=(1.-step(.009,length(vUv-vec2(.083,.25))))*smoothstep(.77,.83,z44)*smoothstep(.44,.49,abs(x44));
   float d166=length((vec2(abs(p44.x),p44.y)-vec2(.595,.914))/vec2(.064,.061));
   float d2166=length((vec2(abs(p44.x),p44.y)-vec2(.51,.865))/vec2(.053,.049));
   float ring166=max(smoothstep(.49,.61,d166)*(1.-smoothstep(.85,1.,d166)),smoothstep(.49,.61,d2166)*(1.-smoothstep(.85,1.,d2166)));
   vec3 lens166=mix(vec3(.37,.43,.48),vec3(.10,.13,.16),max(1.-smoothstep(.45,.63,d166),1.-smoothstep(.45,.63,d2166)));
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(lens166,vec3(.9,.93,.95),ring166),lamp166);metal164=max(metal164,lamp166*.74);
  `:ty.asset==='isuzu'?`
   float lamp166=max(1.-step(.009,length(vUv-vec2(.875,.16))),1.-step(.009,length(vUv-vec2(.125,.4))))*smoothstep(.85,.88,z44)*smoothstep(.56,.60,abs(x44))*smoothstep(.29,.31,y44)*(1.-smoothstep(.46,.48,y44));
   float rib166=.54+.17*sin(p44.y*82.)*sin(p44.y*82.);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(rib166,rib166+.04,rib166+.08),lamp166);glazing164*=1.-lamp166;metal164=max(metal164,lamp166*.66);
  `:ty.asset==='civic'?`
   float lamp166=max(1.-step(.009,length(vUv-vec2(.1,.7))),1.-step(.009,length(vUv-vec2(.5,.3))))*smoothstep(.68,.74,z44)*smoothstep(.47,.52,abs(x44))*smoothstep(.38,.41,y44);
   float d166=length((vec2(abs(p44.x),p44.y)-vec2(.57,.685))/vec2(.057,.044));
   float chrome166=.53+.13*sin(p44.x*110.)*sin(p44.x*110.);
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(chrome166,chrome166+.05,chrome166+.09),vec3(.12,.17,.22),1.-smoothstep(.48,.72,d166)),lamp166);metal164=max(metal164,lamp166*.63);
  `:''}
  ${['isuzu2','rosa','jimnyja','hiace'].includes(ty.asset)?`float floor168=(1.-smoothstep(.59,.79,abs(x44)))*(1.-smoothstep(.17,.24,y44))*(1.-smoothstep(.83,.96,abs(z44)));if(vWheelTag69<.5&&vUv.x>=0.&&floor168>.002){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.092,.108,.122),floor168*.86);paint164*=1.-floor168;}`:''}
  float head172=0.,tail172=0.,amber172=0.;
  ${trafficOptics172(ty,restored164)}
  // UV islands are actual optics. Reject wheels, trim and paint from lamp material.
  float optic172=clamp(max(head172,max(tail172,amber172)),0.,1.)*(1.-step(vUv.x,-.5));
  float keep172=1.-step(vUv.x,-.5);head172*=keep172;tail172*=keep172;amber172*=keep172;
  paint164*=1.-optic172;glazing164*=1.-optic172;metal164=max(metal164,optic172*.45);
  ${ty.asset==='corolla'?'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.54,.58),head172*.75);':''}
  float flute172=.76+.24*pow(abs(sin(p44.x*96.+p44.y*40.)),2.);
  float lightTex172=.62+.38*sqrt(clamp(lightness44*2.7,0.,1.));
  float brake172=mod(floor(vLamps44.x/4.),2.),blink172=step(8.,x44>0.?vLamps44.y:vLamps44.x);
  vec4 lampDamage172=mod(vLamps44,4.);
  float frontDamage172=${bike?'max(lampDamage172.x,lampDamage172.y)':'(x44>0.?lampDamage172.y:lampDamage172.x)'};
  float rearDamage172=${bike?'max(lampDamage172.z,lampDamage172.w)':'(x44>0.?lampDamage172.w:lampDamage172.z)'};
  float frontOn172=1.-smoothstep(.38,.67,frontDamage172),rearOn172=1.-smoothstep(.38,.67,rearDamage172);
  float alarm204=${park204?'clamp(vParkAlarm204,0.,1.)':'0.'};
  float drivingLight204=max(trafficNight172,alarm204),signal204=max(blink172,alarm204);
  vec3 emission172=vec3(1.58,1.51,1.38)*head172*frontOn172*drivingLight204*flute172*lightTex172
      +vec3(1.,.017,.005)*tail172*rearOn172*(.78*drivingLight204+1.36*brake172)*lightTex172
      +vec3(1.45,.38,.026)*amber172*signal204*mix(rearOn172,frontOn172,step(0.,z44));
  float bright44=paint164;
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vTint44,bright44*${bike||heavy?'0.14':'.88'});
  // Coherent glass tone, no shiny white baked streaks on the cabin.
  ${restored164||['scania-semi','isuzu'].includes(ty.asset)?'':`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.034,.051,.067),glazing164*.55);`}
  float scrapeLine44=1.-smoothstep(.025,.12,abs(sin(p44.y*116.+p44.z*1.6+sin(p44.z*7.)*.28)));
  float nick44=step(.49,hash44(floor(vec2(p44.z*15.,p44.y*34.))));
  float scraped44=clamp(scar44v*(.35+.65*scrapeLine44)*nick44*body44*1.7,0.,.77);
  float scuff44=clamp(dent44*body44*(.34+.3*nick44),0.,.72);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.12,.13),scuff44*.55);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.49,.50),scraped44);
  // A cracked window is restricted to the dark cabin band. Stop the pattern outside cabin glass.
  float glass44=glazing164;
  // The traffic shell has baked glazing, not the player car's open apertures.
  // Keep the baked shell for LOD integrity; only the glass-coloured cabin is affected.
  if(glass44>.07&&vPane46>.02&&${bike?'false':'true'}){
   float side93=step(.73,abs(x44))*step(abs(z44),.74);
   float lam93=step(0.,z44)*(1.-side93);
   vec2 local93=mix(vec2(p44.x,p44.y),vec2(p44.z,p44.y),side93);
   vec2 center93=mix(vec2(.16,${H}*.64),vec2(0.,${H}*.69),side93);
   vec2 u93=(local93-center93)*.43+.5;
   vec3 crack93=texture2D(fractureMap93,clamp(u93,0.,1.)).rgb;
   float near93=1.-smoothstep(.15+vPane46*.23,.26+vPane46*.68,length(local93-center93));
   float broken93=(1.-lam93)*smoothstep(1.02,1.37,vPane46);
   float ink93=smoothstep(.025,.55,mix(crack93.g,crack93.r,lam93))*mix(.4+.35*near93,near93,lam93);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.025,.034,.039),glass44*broken93*.91);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.49,.51),glass44*ink93*(1.-broken93*.88)*.62);
  }
  float lf44=z44>0.?frontDamage172:rearDamage172;
  float broken44=smoothstep(.55,1.1,lf44)*smoothstep(.70,.98,abs(z44))*smoothstep(.28,.65,abs(x44))*(1.-smoothstep(.55,.82,y44));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.065,.07,.075),broken44*.93);
  // V165: wheel finish belongs to the actual wheel mesh, never to the
  // body texture. Negative U is a constant material code per triangle.
  float optic165=max(optic172,${restored164?'max(max(1.-step(.5,abs(tile164-5.)),1.-step(.5,abs(tile164-6.))),max(1.-step(.5,abs(tile164-7.)),1.-step(.5,abs(tile164-8.))))':ty.asset==='scania-semi'?'head168':'0.'});
  float wheel165=step(vUv.x,-.5),wm165=-vUv.x;
  float wheelRough165=.48,wheelMetal165=.0;
  if(wheel165>.5){
   vec3 col165=vec3(.026,.029,.031);
   if(wm165<2.5||wm165>9.5){
    // Real tire rubber with longitudinal grooves and restrained tread blocks.
    vec4 axis165=wheelAxis69(vWheelTag69);vec2 wr165=(p44.yz-axis165.xy)/axis165.zw;
    float r165=length(wr165),tread165=smoothstep(.94,.985,r165);
    float groove165=1.-smoothstep(.035,.12,abs(fract(abs(p44.x)*42.+.5)-.5));
    float slots165=1.-smoothstep(.02,.09,abs(fract(atan(wr165.x,wr165.y)*6.37+abs(p44.x)*8.)-.5));
    col165*=1.-tread165*(.28*groove165+.12*slots165);wheelRough165=.81;
   }else if(wm165<3.5){col165=${ty.asset==='vfr'?'vec3(.84,.85,.82)':'vec3(.43,.46,.49)'};wheelMetal165=${ty.asset==='vfr'?'.22':'.85'};wheelRough165=.31;}
   else if(wm165<4.5){col165=vec3(.046,.052,.059);wheelMetal165=.32;wheelRough165=.62;}
   else if(wm165<5.5){col165=vec3(.31,.33,.35);wheelMetal165=.72;wheelRough165=.52;}
   else if(wm165<6.5){col165=vec3(.34,.37,.40);wheelMetal165=.65;wheelRough165=.45;}
   else if(wm165<7.5){col165=vec3(.44,.31,.16);wheelMetal165=.76;wheelRough165=.36;}
   else if(wm165<8.5){col165=vec3(.16,.18,.20);wheelMetal165=.60;wheelRough165=.43;}
   else {col165=vec3(.55,.57,.60);wheelMetal165=.87;wheelRough165=.30;}
   if(vWheelTag69<.5&&vUv.y>.70){col165=mix(col165,vec3(.11,.125,.139),wm165<4.5?.52:.16);wheelRough165=max(wheelRough165,.55);}
   diffuseColor.rgb=col165;paint164=0.;glass44=0.;tire164=0.;metal164=0.;dent44=0.;scuff44=0.;scraped44=0.;
  }
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  totalEmissiveRadiance+=emission172;
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
  float lum202=dot(diffuseColor.rgb,vec3(.299,.587,.114));float paintR202=mix(.215,.272,smoothstep(.055,.71,lum202));
  roughnessFactor=clamp(mix(.71,paintR202,paint164)* (1.-.70*glass44) + .24*tire164-.18*metal164+.32*scuff44+.32*scraped44,.12,.95);
  roughnessFactor=mix(roughnessFactor,.24,optic165*(1.-wheel165));
  ${['scania-semi','isuzu'].includes(ty.asset)?`roughnessFactor=mix(roughnessFactor,.155,glass44*(1.-wheel165));`:''}
  roughnessFactor=mix(roughnessFactor,wheelRough165,wheel165);
  `).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
  float mx202=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mn202=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
  float paintM202=clamp(mix(.115,.21,smoothstep(.08,.64,(mx202-mn202)/(mx202+.05))),.12,.78);
  metalnessFactor=mix(metalnessFactor,paintM202,paint164*(1.-wheel165));
  metalnessFactor=mix(metalnessFactor,.20,optic165*(1.-wheel165));
  metalnessFactor=mix(metalnessFactor,wheelMetal165,wheel165);
  `).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
  vec3 face44=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
  if(dot(face44,normal)<0.)face44=-face44;
  normal=normalize(mix(normal,face44,clamp(dent44*body44*.51,0.,.58)));
  `).replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
  #ifdef USE_CLEARCOAT
   float paint49=max(paint164,glass44*${['scania-semi','isuzu'].includes(ty.asset)?'.85':'.28'})*(1.-clamp(scuff44+scraped44,0.,.85));
   material.clearcoat*=max(paint49*mix(.48,.92,paint164),optic165*.36)*(1.-wheel165);
   material.clearcoatRoughness=mix(material.clearcoatRoughness,.074,paint164*(1.-wheel165)*(1.-clamp(scuff44+scraped44,0.,.85)));
  #endif
  `);
if(park204&&MOB)specializeParkUndamaged252(shader);
else if(!park204&&mat.defines?.DK_INTACT272)specializeRoad272(shader);
};
mat.customProgramCacheKey=()=>['traffic204',ty.asset,ty.L,ty.W,ty.H,park204?(MOB?'park-static252':'park'):'road'].join('-');
return mat;
}
function makeRiderGeometry76(mode,far=false){
const pos=[],nor=[],colors=[],up=new THREE.Vector3(0,1,0),A=new THREE.Vector3(),B=new THREE.Vector3(),Q=new THREE.Quaternion();
const suit=0x343b43,cloth=0x2d353d,panel=0x8c3530,armor=0x495056,boot=0x23282d,glove=0x272b30,trim=0x989da1,helmet=0xd4d8dc,visor=0x223843;
const P=mode===0?{hip:[0,0,0],waist:[0,.13,.06],shoulder:[0,.37,.31],neck:[0,.45,.37],head:[0,.58,.43],
el:[.235,.255,.43],hand:[.28,.135,.66],knee:[.23,-.145,.30],ank:[.225,-.425,.04],toe:[.23,-.445,.20]}:
mode===1?{hip:[0,0,0],waist:[0,.08,.105],shoulder:[0,.19,.39],neck:[0,.24,.49],head:[0,.32,.61],
el:[.35,.105,.35],hand:[.47,.05,.57],knee:[.24,-.1,-.28],ank:[.19,-.25,-.61],toe:[.22,-.23,-.72]}:
{hip:[0,0,0],waist:[0,.025,.13],shoulder:[0,.015,.43],neck:[0,.015,.53],head:[0,.035,.67],
el:[.34,.005,.35],hand:[.47,.015,.47],knee:[.20,-.025,-.36],ank:[.28,-.015,-.70],toe:[.28,.005,-.84]};
const p=(a,s=1)=>[a[0]*s,a[1],a[2]],ler=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
function bake(g,col){if(g.index){const a=g;g=a.toNonIndexed();a.dispose()}const pp=g.attributes.position,nn=g.attributes.normal,c=new THREE.Color(col).convertSRGBToLinear();
for(let i=0;i<pp.count;i++){pos.push(pp.getX(i),pp.getY(i),pp.getZ(i));nor.push(nn.getX(i),nn.getY(i),nn.getZ(i));colors.push(c.r,c.g,c.b)}g.dispose()}
function bulge(a,b,rx,rz,col,seg=14,rings=10){
A.fromArray(a);B.fromArray(b);const dir=B.clone().sub(A),len=dir.length();Q.setFromUnitVectors(up,dir.normalize());
const g=new THREE.SphereGeometry(1,far?8:seg,far?5:rings);g.scale(rx,len*.5,rz);g.applyQuaternion(Q);g.translate((a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5);bake(g,col);
}
function jacket(){
const profile=[[0,.148,.096],[.17,.155,.106],[.38,.175,.113],[.63,.197,.118],[.82,.196,.105],[.96,.144,.075],[1,.092,.062]],rr=far?10:16,vs=[],ids=[],cols=[];
A.fromArray(P.hip);B.fromArray(P.neck);const len=B.distanceTo(A);Q.setFromUnitVectors(up,B.clone().sub(A).normalize());
for(const [t,x,z] of profile){for(let j=0;j<rr;j++){const f=j/rr*Math.PI*2;const v1=new THREE.Vector3(Math.cos(f)*x,t*len,Math.sin(f)*z).applyQuaternion(Q).add(A);vs.push(v1.x,v1.y,v1.z);const color=new THREE.Color(Math.abs(Math.cos(f))>.70&&t>.35&&t<.96?panel:suit).convertSRGBToLinear();cols.push(color.r,color.g,color.b)}}
for(let i=1;i<profile.length;i++)for(let j=0;j<rr;j++){const a=(i-1)*rr+j,b=(i-1)*rr+(j+1)%rr,c=i*rr+j,d=i*rr+(j+1)%rr;ids.push(a,c,b,b,c,d)}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.setIndex(ids);g.computeVertexNormals();const h=g.toNonIndexed();for(let i=0;i<h.attributes.position.count;i++){const a=h.attributes.position,b=h.attributes.normal,c=h.attributes.color;pos.push(a.getX(i),a.getY(i),a.getZ(i));nor.push(b.getX(i),b.getY(i),b.getZ(i));colors.push(c.getX(i),c.getY(i),c.getZ(i))}g.dispose();h.dispose();
}
jacket();
bulge([0,-.08,-.035],P.waist,.155,.105,cloth);
const H=P.head,neck=P.neck;
bulge(neck,H,.071,.068,boot,12,8);
const axis=mode===0?new THREE.Euler(-.10,0,0):mode===1?new THREE.Euler(-.8,0,0):new THREE.Euler(-1.38,0,0);
const hq=new THREE.Quaternion().setFromEuler(axis);
function helmetPart(g,col,s,offset){g.scale(...s);g.translate(...offset);g.applyQuaternion(hq);g.translate(...H);bake(g,col)}
helmetPart(new THREE.SphereGeometry(1,20,14),helmet,[.126,.143,.151],[0,0,0]);
helmetPart(new THREE.SphereGeometry(1,20,9,Math.PI*.20,Math.PI*.60,Math.PI*.34,Math.PI*.27),visor,[.128,.145,.154],[0,0,0]);
helmetPart(new THREE.SphereGeometry(1,16,10),helmet,[.101,.061,.084],[0,-.075,.094]);
for(const side of [-1,1]){
const shoulder=p([.15,P.shoulder[1],P.shoulder[2]],side),el=p(P.el,side),hand=p(P.hand,side),hip=p([.092,0,-.015],side),knee=p(P.knee,side),ank=p(P.ank,side),toe=p(P.toe,side);
bulge(ler(shoulder,el,-.11),ler(shoulder,el,1.14),.080,.074,suit);
bulge(ler(el,hand,-.17),ler(el,hand,1.10),.063,.059,panel);
bulge(ler(shoulder,el,-.28),ler(shoulder,el,.38),.094,.080,armor,12,8);
bulge(ler(el,hand,-.24),ler(el,hand,.27),.071,.066,armor,12,8);
bulge(ler(el,hand,.64),ler(el,hand,.80),.067,.061,trim,12,6);
bulge(ler(el,hand,.84),ler(el,hand,1.26),.052,.049,glove,12,8);
bulge(ler(hip,knee,-.12),ler(hip,knee,1.18),.094,.089,cloth);
bulge(ler(knee,ank,-.16),ler(knee,ank,1.13),.068,.064,cloth);
bulge(ler(knee,ank,-.20),ler(knee,ank,.32),.077,.072,armor,12,8);
bulge(ler(knee,ank,.70),ler(knee,ank,1.10),.066,.062,boot,12,8);
bulge(ler(ank,toe,-.28),ler(ank,toe,1.18),.062,.056,boot,14,8);
}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeBoundingSphere();return g;
}
function trafficInstances85(m,count){
m.count=count;m.visible=count>0;
if(count){const a=m.instanceMatrix;a.updateRange.offset=0;a.updateRange.count=count*16;a.needsUpdate=true}
}
function makeRiders76(grp,n){
const sit=makeRiderGeometry76(0),air=makeRiderGeometry76(1),down=makeRiderGeometry76(2),fallen=sit.clone();
fallen.morphAttributes.position=[air.attributes.position,down.attributes.position];
fallen.morphAttributes.normal=[air.attributes.normal,down.attributes.normal];
const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.035,side:THREE.DoubleSide});
const seated=new THREE.InstancedMesh(sit,mat,n);seated.count=0;seated.frustumCulled=false;seated.instanceMatrix.setUsage(THREE.DynamicDrawUsage);grp.add(seated);
const distant=new THREE.InstancedMesh(makeRiderGeometry76(0,true),mat,n);distant.count=0;distant.frustumCulled=false;distant.instanceMatrix.setUsage(THREE.DynamicDrawUsage);grp.add(distant);
const fallmat=mat.clone(),pool=new Map(),tmp=new THREE.Vector3(),unit=new THREE.Vector3(1,1,1),mat4=new THREE.Matrix4();let count=0,farCount=0;
const warmFall=new THREE.Mesh(fallen,fallmat);warmFall.visible=false;warmFall.frustumCulled=false;grp.add(warmFall);
function add(c,y,q,dist){tmp.set(0,.92,-.22).applyQuaternion(q);tmp.x+=c.x;tmp.y+=y;tmp.z+=c.z;mat4.compose(tmp,q,unit);if(dist<85)seated.setMatrixAt(count++,mat4);else distant.setMatrixAt(farCount++,mat4)}
function falls(c,dist,offset){
const r=c.rider76;if(!r||dist>210)return;
let m=pool.get(c.id);if(!m){m=new THREE.Mesh(fallen,fallmat);m.frustumCulled=false;grp.add(m);pool.set(c.id,m)}
m.visible=true;
const t=clamp(1+offset*60,0,1);m.position.set(lerp(r.prevX,r.x,t),lerp(r.prevY,r.y,t),lerp(r.prevZ,r.z,t));
m.rotation.set(r.pitch,r.h,r.roll,'YXZ');
const launch=sstep(0,.32,r.air),land=r.phase?sstep(0,.22,r.settle+.025):0;
m.morphTargetInfluences[0]=launch*(1-land);m.morphTargetInfluences[1]=land;
}
return {begin(){count=farCount=0;for(const m of pool.values())m.visible=false},add,falls,end(){trafficInstances85(seated,count);trafficInstances85(distant,farCount)},seated,distant,fallen,warmFall,pool}
}
function trafficMesh164(geo,tex,ty,wheelMap,n){
const geometry=partitionTraffic46(geo,ty);
for(const name of ['hit44','scar44','lamps44','partA46','partB46','center46','crush65','tint44'])geometry.setAttribute(name,new THREE.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(THREE.DynamicDrawUsage));
const map=tex.clone();map.needsUpdate=true;
const m=new THREE.InstancedMesh(geometry,trafficMaterial44(ty,map,wheelMap),n);m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
if(MOB&&!m.receiveShadow){m.material.defines={...(m.material.defines||{}),DK_STATIC_NORECEIVE247:1};m.material.needsUpdate=true;m.onBeforeRender=guardRoadReceive248}
return m
}
const trafficPanelDent237=new WeakMap();
function prepareTrafficPanelDents237(geometry,ty,templates){
if(!templates||ty.kind==='bike')return;
const W=ty.W*.5,L=ty.L*.5,heavy=ty.kind==='truck'||ty.kind==='bus',end=heavy?1.90:1.22,side=heavy?.58:.52;
const map=new Map();for(const [id,g] of templates){const a=g.attributes.position,q=new Float64Array(a.count*7);
for(let i=0;i<a.count;i++){const k=i*7,x=a.getX(i),y=a.getY(i),z=a.getZ(i);
q[k]=sstep(.12,.38,y)*(1-sstep(heavy?1.26:1.04,heavy?2.16:1.53,y));
q[k+1]=1-sstep(.035,end,L-z);q[k+2]=1-sstep(.035,end,L+z);
q[k+3]=1-sstep(.02,side,W-x);q[k+4]=1-sstep(.02,side,W+x);
q[k+5]=.82+.18*Math.sin(y*18+z*2.7+x*3.1);q[k+6]=.57+.43*Math.cos(y*13-z*3.8+x*5.2);
}map.set(id,{q,template:g,position:a,version:a.version});
}trafficPanelDent237.set(geometry,map)
}
function dentDetachedTraffic237(source,id,g,ty,crush,center){
const a=g.attributes.position,rec=trafficPanelDent237.get(source)?.get(id);
if(!crush||!center||!rec||rec.template.attributes.position!==rec.position||rec.position.version!==rec.version||a.count*7!==rec.q.length){
for(let i=0;i<a.count;i++){const p=trafficDent65(ty,a.getX(i),a.getY(i),a.getZ(i),crush,center);a.setXYZ(i,...p)}return false
}
const q=rec.q,W=ty.W*.5,L=ty.L*.5,heavy=ty.kind==='truck'||ty.kind==='bus',wr=W*.98+.16,zr=heavy?1.85:1.20;
const cx=center[0]*W,cr=center[1]*W,cz=center[2]*L,cb=center[3]*L;
const radial=(d,r)=>1-sstep(.12,1,Math.abs(d)/r);
for(let i=0;i<a.count;i++){const k=i*7,x=a.getX(i),y=a.getY(i),z=a.getZ(i),gate=q[k],fold=q[k+5],buck=q[k+6];
const f=q[k+1]*radial(x-cx,wr)*crush[0],r=q[k+2]*radial(x-cr,wr)*crush[1],l=q[k+3]*radial(z-cz,zr)*crush[2],b=q[k+4]*radial(z-cb,zr)*crush[3];
const dz=gate*(-f+r)*fold,dx=gate*(-l+b)*fold,dy=gate*.205*(f+r+l+b)*buck;
a.setXYZ(i,x+dx,y+dy,z+dz)
}return true
}
function mnArray153(b,T){if(typeof b!=='string'){const bytes=b.slice();return new T(bytes.buffer)}const x=atob(b),a=new Uint8Array(x.length);for(let i=0;i<x.length;i++)a[i]=x.charCodeAt(i);return new T(a.buffer)}
function mnDecode154(b,T,shape,code,count){
if(!code)return mnArray153(b,T);
if(!Number.isSafeInteger(count)||count<=0||count>9e6||!Number.isInteger(shape)||shape<1||shape>4||count%shape)throw Error('Invalid NPC mesh codec');
const x=mnArray153(b,Uint8Array),out=new T(count),width=T.BYTES_PER_ELEMENT,rows=count/shape;
if(code==='s'||code==='ds'||code==='xs'){
if(x.length!==count*width)throw Error('NPC mesh plane length');
const bytes=new Uint8Array(out.buffer);
for(let k=0;k<shape;k++)for(let w=0;w<width;w++)for(let r=0;r<rows;r++)bytes[(r*shape+k)*width+w]=x[(k*width+w)*rows+r];
if(code==='ds')for(let i=shape;i<count;i++)out[i]+=out[i-shape];
if(code==='xs'){if(width!==4)throw Error('NPC float codec width');const bits=new Uint32Array(out.buffer);for(let i=shape;i<count;i++)bits[i]^=bits[i-shape]}
return out
}
if(code!=='dv'&&code!=='v'&&code!=='tri')throw Error('Unknown NPC mesh codec');
const stride=code==='tri'?3:shape;
let at=0;
for(let i=0;i<count;i++){
let u=0,shift=0,v;
do{if(at>=x.length||shift>=35)throw Error('Truncated NPC mesh codec');v=x[at++];u+=(v&127)*2**shift;shift+=7}while(v&128);
const n=u%2?-(Math.floor(u/2)+1):Math.floor(u/2);
out[i]=n+(code==='v'||i<stride?0:out[i-stride])
}
if(at!==x.length)throw Error('NPC mesh codec trailing bytes');
return out
}
function vkCodecFallback140(){
if(globalThis.DKPako140)return Promise.resolve(globalThis.DKPako140);
if(!vkCodec140)vkCodec140=new Promise((res,rej)=>{
const script=document.createElement('script');script.src='vendor/pako140.js';script.async=true;
const timer=setTimeout(()=>{script.remove();rej(new Error('VK compression unavailable'))},8000);
script.onload=()=>{clearTimeout(timer);globalThis.DKPako140?res(globalThis.DKPako140):rej(new Error('VK compression unavailable'))};
script.onerror=()=>{clearTimeout(timer);rej(new Error('VK compression unavailable'))};
document.head.appendChild(script)
}).catch(e=>{vkCodec140=null;throw e});
return vkCodec140
}
async function vkGzip140(bytes,decode=false,limit=VK140.rawMax){
const Stream=decode?globalThis.DecompressionStream:globalThis.CompressionStream;
if(Stream){
const reader=new Blob([bytes]).stream().pipeThrough(new Stream('gzip')).getReader(),chunks=[];let total=0;
try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;
if(decode&&total>limit){await reader.cancel();throw new Error('VK save expands beyond safe size')}chunks.push(value)}
}finally{reader.releaseLock()}
const out=new Uint8Array(total);let at=0;for(const c of chunks){out.set(c,at);at+=c.length}return out
}
const p=await vkCodecFallback140();if(!decode)return p.gzip(bytes,{level:6});
const inf=new p.Inflate({windowBits:31}),chunks=[];let n=0;
inf.onData=c=>{n+=c.length;if(n>limit)throw new Error('VK save expands beyond safe size');chunks.push(c)};
inf.push(bytes,true);if(inf.err)throw new Error('Invalid gzip save');
const out=new Uint8Array(n);let at=0;for(const c of chunks){out.set(c,at);at+=c.length}return out
}
function gesture116(actions){
const ptrs=new Map();let mode=null,pinch=0,lastTap=null,hadPinch=false;
const span=()=>{const v=[...ptrs.values()];return v.length===2?Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y):0};
const clear=()=>{ptrs.clear();pinch=0;mode=null;hadPinch=false;lastTap=null};
const begin=(id,x,y,t,m)=>{
if(mode!==m){clear();mode=m}if(ptrs.size>=2||ptrs.has(id))return false;
ptrs.set(id,{x,y,x0:x,y0:y,t,moved:false});
if(ptrs.size===2){pinch=span();hadPinch=true;for(const p of ptrs.values())p.moved=true;lastTap=null}
else hadPinch=false;return true
};
const move=(id,x,y,m)=>{
if(mode!==m){clear();return false}const p=ptrs.get(id);if(!p)return false;
const dx=x-p.x,dy=y-p.y;p.x=x;p.y=y;if(Math.hypot(x-p.x0,y-p.y0)>7)p.moved=true;
if(ptrs.size===2){const d=span();if(pinch>=8&&d>=8)actions.zoom(mode,pinch/d);pinch=d}
else if(ptrs.size===1){if(dx||dy)actions.drag(mode,dx,dy)}return true
};
const end=(id,x,y,t,m,cancel=false)=>{
const p=ptrs.get(id);if(!p)return;ptrs.delete(id);pinch=0;
if(!cancel&&mode===m&&!hadPinch&&!p.moved&&t-p.t<270){
if(lastTap&&lastTap.mode===mode&&t-lastTap.t<320&&Math.hypot((x??p.x)-lastTap.x,(y??p.y)-lastTap.y)<30){actions.reset(mode);lastTap=null}
else lastTap={mode,x:x??p.x,y:y??p.y,t}
}else lastTap=null;
if(ptrs.size===0)hadPinch=false;
};
return {begin,move,end,clear,count:()=>ptrs.size}
}
const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,sstep=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t)},TAU=Math.PI*2;
const MOB=/iPhone|iPad|Android/i.test(navigator.userAgent),VK140={rawMax:24*1024*1024};let vkCodec140=null,renderer=null;
const neutral164=new THREE.DataTexture(new Uint8Array([0,0,128,255]),1,1);neutral164.needsUpdate=true;function glassTexture93(){return neutral164}
const names164={prius:'Toyota Prius',swift:'Suzuki Swift',civic:'Honda Civic',corolla:'Toyota Corolla 90',hilux:'Toyota Hilux',hiace:'Toyota Hiace 1982',jimnyja:'Suzuki Jimny JA11',subaru:'Subaru DL 4WD',isuzu2:'Isuzu D-Max',isuzu:'Isuzu FFR',rosa:'Mitsubishi Fuso Rosa','scania-semi':'Scania · полуприцеп',vfr:'Honda VFR'};
function trafficViewModel164(query,types){return types.find(t=>t.asset===query.get('model'))||types[0]}
async function bootTraffic164(){
const query=new URLSearchParams(location.search),types=trafficTypes43(),select=$('model164'),title=$('title164'),status=$('status164'),stage=$('stage164'),canvas=$('gl164'),spin=$('spin164'),lodButton=$('lod164');
const back=new URL('./',location.href);back.searchParams.set('v','172');for(const k of ['tutorial','midnight'])if(query.has(k))back.searchParams.set(k,query.get(k));$('back164').href=back.href;
for(const t of types){const o=document.createElement('option');o.value=t.asset;o.textContent=names164[t.asset];select.appendChild(o)}
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})}catch(e){stage.textContent='Для осмотра нужна поддержка WebGL. Открой ссылку в Safari или Chrome.';status.textContent='WebGL недоступен';return}
const linear=c=>new THREE.Color(c).convertSRGBToLinear();renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene();scene.background=linear('#363a45');const camera=new THREE.PerspectiveCamera(39,1,.04,140);
const hemi172=new THREE.HemisphereLight(linear(0xe4eeff),linear(0x736866),1.08);scene.add(hemi172);const key=new THREE.DirectionalLight(linear(0xfff3e7),1.72);key.position.set(6,10,7);scene.add(key);
const fill=new THREE.DirectionalLight(linear(0xc0d9ff),.68);fill.position.set(-5,5,-4);scene.add(fill);const lower168=new THREE.DirectionalLight(linear(0xe4efff),.86);lower168.position.set(1,-8,2);lower168.visible=false;scene.add(lower168);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshStandardMaterial({color:linear(0x545962),roughness:.92}));floor.rotation.x=-Math.PI/2;scene.add(floor);
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:trafficShadow49(),transparent:true,opacity:.83,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));shadow.position.y=.008;scene.add(shadow);
const env=new THREE.Scene();env.background=new THREE.Color(.045,.050,.064);const panel=(w,h,p,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(...c),side:THREE.DoubleSide}));m.position.set(...p);m.lookAt(0,1,0);env.add(m)};
panel(2.2,12,[-6,7,0],[1.55,1.62,1.76]);panel(2.3,11,[6,7,0],[1.48,1.53,1.64]);panel(6,2,[0,4,-8],[1.15,1.20,1.28]);panel(6,2,[0,4,8],[1.34,1.27,1.18]);const pmrem=new THREE.PMREMGenerator(renderer);
let environment=null,active=null,ty=trafficViewModel164(query,types),far=query.get('lod')==='far',yaw=.92,pitch=.23,dist=ty.L*1.35,focus=ty.H*.5,focusX=0,focusZ=0,wheelFocus165=false,wheelAxle165=0,under167=false,cabFocus168=false,auto=false,req=0,last=0,pending=false;
let night172=query.get("night")==="1",brake172=false;
const cache=new Map(),loads=new Map();const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(render)}};
function render(now){pending=false;if(auto){yaw+=(Math.min(.05,(now-last)/1e3)||0)*.35;schedule()}last=now;let cp=Math.cos(pitch);camera.position.set(focusX+Math.sin(yaw)*cp*dist,under167?focus+Math.sin(pitch)*dist:Math.max(.09,focus+Math.sin(pitch)*dist),focusZ+Math.cos(yaw)*cp*dist);camera.lookAt(focusX,focus,focusZ);renderer.render(scene,camera)}
function optics172(draw=true){if(active){active.mesh.material.userData.trafficNight172.value=night172?1:0;const a=active.mesh.geometry.attributes.lamps44;a.setXYZW(0,...trafficLampState172([0,0,0,0],brake172,false));a.needsUpdate=true;}scene.background=linear(night172?0x10131c:0x363a45);hemi172.intensity=night172?.35:1.08;key.intensity=night172?.38:1.72;fill.intensity=night172?.20:.68;$('night172').setAttribute('aria-pressed',String(night172));$('brake172').setAttribute('aria-pressed',String(brake172));if(draw)schedule();}
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=2*Math.atan(.3443*Math.max(1,1.22/camera.aspect))*180/Math.PI;camera.updateProjectionMatrix();schedule()}
function stop(){auto=false;spin.setAttribute('aria-pressed','false')}function reset(draw=true){stop();under167=false;cabFocus168=false;lower168.visible=false;floor.visible=shadow.visible=true;wheelFocus165=false;focusX=focusZ=0;$('wheel165').setAttribute('aria-pressed','false');yaw=.92;pitch=.23;focus=ty.H*.49;dist=Math.max(2.8,ty.L*1.37);if(draw)schedule()}
function focusWheel165(i=0,draw=true){if(!active)return;stop();under167=false;cabFocus168=false;lower168.visible=false;floor.visible=shadow.visible=true;const axes=WHEEL69[ty.asset].axes,w=axes[clamp(i,0,axes.length-1)];wheelAxle165=clamp(i,0,axes.length-1);wheelFocus165=true;const a=active.mesh.geometry.attributes.position,tag=active.mesh.geometry.attributes.panel46,selected=wheelAxle165+1;let out=0;for(let j=0;j<a.count;j++)if(tag.getY(j)===selected)out=Math.max(out,a.getX(j));focusX=out-.008;focusZ=w[1];focus=w[0]+.012;yaw=Math.PI/2-.16;pitch=.11;dist=clamp(w[2]/(Math.tan(camera.fov*Math.PI/360)*Math.max(.55,Math.min(camera.aspect,1))*.72),.72,2.1);$('wheel165').setAttribute('aria-pressed','true');if(draw)schedule()}
function build(t,lod){const id=t.asset+':'+lod;if(cache.has(id))return Promise.resolve(cache.get(id));if(loads.has(id))return loads.get(id);const tex=trafficTexture164(t);const p=Promise.all([trafficGeometry44(t.asset,lod),tex.map,tex.wheelMap]).then(([geo,map,wheel])=>{const mesh=trafficMesh164(geo,map,t,wheel,1);mesh.setMatrixAt(0,new THREE.Matrix4().makeTranslation(0,.012,0));mesh.instanceMatrix.needsUpdate=true;const tint=mesh.geometry.attributes.tint44;tint.setXYZW(0,.94,.96,.98,0);tint.needsUpdate=true;
const root=new THREE.Group();root.add(mesh);if(t.kind==='bike'){const rider=new THREE.Mesh(makeRiderGeometry76(0,lod==='far'),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.035,side:THREE.DoubleSide}));rider.position.set(0,.932,-.22);root.add(rider)}root.visible=false;scene.add(root);const v={root,mesh,map,wheel,geo};cache.set(id,v);return v});loads.set(id,p);p.finally(()=>loads.delete(id)).catch(()=>{});return p}
function disposeOld(){while(cache.size>3){const [id,v]=[...cache.entries()].find(([k,q])=>q!==active)||[];if(!v)break;scene.remove(v.root);v.root.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.map?.dispose?.();m.material.dispose()}});v.geo.dispose();v.map.dispose();v.wheel?.dispose();cache.delete(id)}}
async function show(t,lod=far?'far':'near',same=false){const stamp=++req;ty=t;far=lod==='far';select.value=t.asset;title.textContent=names164[t.asset];$('cab168').hidden=!['scania-semi','isuzu'].includes(t.asset);$('count164').textContent=(types.indexOf(t)+1)+' / '+types.length;lodButton.textContent=far?'Дальняя LOD':'Ближняя LOD';lodButton.setAttribute('aria-pressed',String(far));stage.hidden=false;stage.textContent='Загрузка модели…';status.textContent='Загружаю '+names164[t.asset]+'…';if(!same)reset(false);
try{const task=build(t,lod);if(!environment){environment=pmrem.fromScene(env,.06,.1,40);scene.environment=environment.texture}const v=await task;if(stamp!==req){disposeOld();return}if(active)active.root.visible=false;active=v;active.root.visible=true;optics172(false);if(wheelFocus165)focusWheel165(wheelAxle165,false);else if(query.get('wheel')==='1'&&stamp===1)focusWheel165(0,false);shadow.scale.set(t.W*1.27,1,t.L*1.09);status.textContent=Math.round(v.mesh.geometry.index.count/3).toLocaleString('ru')+' треугольников · модель из игры';stage.textContent='Подготовка материалов…';await new Promise(r=>requestAnimationFrame(r));if(stamp!==req)return;render(performance.now());stage.hidden=true;disposeOld()}catch(e){if(stamp!==req)return;console.error(e);stage.hidden=false;stage.textContent='Не удалось загрузить модель. Выбери её ещё раз.';status.textContent='Ошибка загрузки'}}
select.onchange=()=>show(types.find(t=>t.asset===select.value)||types[0]);$('prev164').onclick=()=>show(types[(types.indexOf(ty)+types.length-1)%types.length]);$('next164').onclick=()=>show(types[(types.indexOf(ty)+1)%types.length]);lodButton.onclick=()=>show(ty,far?'near':'far',true);function angle167(y,p,under=false){reset(false);yaw=y;pitch=p;under167=under;lower168.visible=under;floor.visible=shadow.visible=!under;schedule()}
$('night172').onclick=()=>{night172=!night172;optics172()};$('brake172').onclick=()=>{brake172=!brake172;optics172()};
$('front164').onclick=()=>wheelFocus165?focusWheel165(0):angle167(0,.08);$('rear164').onclick=()=>wheelFocus165?focusWheel165(WHEEL69[ty.asset].axes.length-1):angle167(Math.PI,.08);
$('left167').onclick=()=>angle167(Math.PI/2,.08);$('right167').onclick=()=>angle167(-Math.PI/2,.08);$('three167').onclick=()=>angle167(Math.PI/4,.27);
$('top167').onclick=()=>angle167(0,1.52);$('bottom167').onclick=()=>angle167(0,-1.45,true);$('cab168').onclick=()=>{reset(false);cabFocus168=true;focusZ=ty.asset==='scania-semi'?6.56:3.18;focus=ty.asset==='scania-semi'?2.08:1.88;yaw=.68;pitch=.21;dist=ty.asset==='scania-semi'?5.1:4.2;schedule()};
$('wheel165').onclick=()=>wheelFocus165?reset():focusWheel165();spin.onclick=()=>{if(wheelFocus165)reset(false);auto=!auto;spin.setAttribute('aria-pressed',String(auto));last=performance.now();schedule()};
const gesture=gesture116({drag:(_m,dx,dy)=>{stop();yaw-=dx*.008;if(wheelFocus165)yaw=clamp(yaw,Math.PI/2-.67,Math.PI/2+.67);pitch=clamp(pitch+dy*.006,under167?-1.52:-.08,wheelFocus165?.65:1.52);schedule()},zoom:(_m,r)=>{if(Number.isFinite(r)&&r>0){dist=clamp(dist*r,wheelFocus165?.50:cabFocus168?1.5:Math.max(.9,ty.L*.32),wheelFocus165?3.2:ty.L*3.4);schedule()}},reset});const mode='garageOrbit';canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(gesture.begin(e.pointerId,e.clientX,e.clientY,e.timeStamp,mode)){e.preventDefault();try{canvas.setPointerCapture(e.pointerId)}catch{}}},{passive:false});canvas.addEventListener('pointermove',e=>{if(gesture.move(e.pointerId,e.clientX,e.clientY,mode))e.preventDefault()},{passive:false});for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>gesture.end(e.pointerId,e.clientX,e.clientY,e.timeStamp,mode,type!=='pointerup'));canvas.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist*Math.exp(clamp(e.deltaY,-180,180)*.0017),wheelFocus165?.50:cabFocus168?1.5:Math.max(.9,ty.L*.32),wheelFocus165?3.2:ty.L*3.4);schedule()},{passive:false});addEventListener('resize',resize);addEventListener('blur',gesture.clear);document.addEventListener('visibilitychange',()=>{gesture.clear();if(document.hidden)stop();else schedule()});resize();await show(ty)
}
bootTraffic164().catch(e=>{console.error(e);document.getElementById("stage164").textContent="Не удалось открыть просмотрщик"});
})();
