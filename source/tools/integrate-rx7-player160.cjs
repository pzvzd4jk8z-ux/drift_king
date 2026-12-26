const fs=require('fs'),path=require('path'),assert=require('assert');
const file=process.argv[2]||path.resolve(__dirname,'../dist/index.html'),out=process.argv[3]||file;
let s=fs.readFileSync(file,'utf8');
if(s.includes('function rx7Fender160Decode(')){console.log('RX7 player repair already integrated');process.exit(0)}
const replace=(a,b)=>{assert(s.includes(a),'Missing RX7 integration anchor: '+a.slice(0,120));s=s.replace(a,b)};
replace('// V130: a real full-width smooth cover',fs.readFileSync(path.resolve(__dirname,'rx7-fender160-module.js'),'utf8')+'\n// V130: a real full-width smooth cover');
replace('for(let q=0;q<4;q++)stockArchCover130(car,d,gm,kit,wm,blk,q);','for(let q=0;q<4;q++)if(!rx7Fender160Cover(car,d,gm,kit,blk,q))stockArchCover130(car,d,gm,kit,wm,blk,q);');
replace("if(cust.wing!=='stock'&&deck29[d.id])removeWing29(d.id,g);\n  splitBumperSeams137(g,d,W4);posG=g.attributes.position.array;",'rx7Fender160Prepare(g,d,W4,!!cust.wide);posG=g.attributes.position.array;');
replace('initGlb77();\n const work=(async()=>{\n   const ab=await(bufferPromise||glbBuffer77(id,m[1]));','initGlb77();\n const fender160=id===\'rx7\'?loadRx7Fender160():null;\n const work=(async()=>{\n   const ab=await(bufferPromise||glbBuffer77(id,m[1]));');
replace("if(!asset||!asset.pos?.length||!asset.map?.image)throw Error('Неполная 3D-модель '+id);\n   glbAssets[id]=asset;","if(!asset||!asset.pos?.length||!asset.map?.image)throw Error('Неполная 3D-модель '+id);\n   if(fender160)await fender160;\n   glbAssets[id]=asset;");
fs.writeFileSync(out,s);console.log('RX7 player-only repair integrated into',out)
