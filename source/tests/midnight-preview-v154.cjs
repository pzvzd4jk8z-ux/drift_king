const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),mod=fs.readFileSync(path.resolve(__dirname,'../tools/midnight154-preview.js'),'utf8');
assert(src.includes(mod),'the exact production viewer is inlined');
const a=src.indexOf('const QSs='),b=src.indexOf('const brn=',a);
for(const [query,result] of [['?midnight=preview',true],['?midnight=preview&model=rx7',true],['?midnight=test',false],['?midnight=preview&vk=1',false],['?midnight=preview&vk_app_id=1',false]])assert.equal(vm.runInNewContext(src.slice(a,b)+'\nmidnightPreview154',{location:{search:query}}),result);
const ids=['p930','rx7','supra','r34'],els=new Map(),ld=[],frames=[],inserted=[],set=(...arr)=>({set(...v){arr.splice(0,arr.length,...v)}});
function el(){return {hidden:true,dataset:{},attrs:{},classList:{add(){},toggle(){}},addEventListener(){},setAttribute(k,v){this.attrs[k]=v},remove(){this.removed=true}}}
const $=id=>{if(!els.has(id))els.set(id,el());return els.get(id)},buttons=ids.map(id=>Object.assign(el(),{dataset:{crew154:id}}));
$('crewPreview154').querySelectorAll=()=>buttons;
const ctx={$ ,URL,location:{href:'https://example.test/?v=154&midnight=preview&model=rx7&lod=far&tutorial=test'},MN146_PROFILES:ids.map(id=>({id})),QS:{get:k=>({model:'rx7',lod:'far'}[k]||null)},CARS:Object.fromEntries(ids.map(id=>[id,{W:1.8,L:4.4}])),GX:2500,GZ:2500,gcam:{},car:null,garageTires: {value:Array.from({length:4},()=>set())},garageFootprint:{value:set()},probe64:{},shadow85:{},renderer:{shadowMap:{}},scene:{add(r){inserted.push(r)}},performance:{now:()=>1},document:{body:{classList:{add(){}}},addEventListener(){}},applyOpts(){},glassTexture93(){},glassFacetTexture96(){},buildGarage(){},enterGarage(){},addEventListener(){},requestAnimationFrame:f=>frames.push(f),gesture116:()=>({clear(){}}),console,clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),
mnLoad153:async p=>{ld.push(p.id);const root={visible:true,position:set()};return {root,bodyG:{},wheels:Array.from({length:4},()=>({pivot:{position:{x:1,z:2}}})),mnLOD153:{body:[{visible:true},{visible:false}]},mnStats153:{near:50000,far:30000}}}};
(async()=>{
 await vm.runInNewContext(mod+'\nbootMidnightPreview154()',ctx);
 assert.deepEqual(ld,['rx7']);assert.equal($('crewTitle154').textContent,'Mazda RX-7 FD');assert.equal($('crewLod154').attrs['aria-pressed'],'true');assert.equal($('crewBack154').href,'https://example.test/?v=154&tutorial=test');
 assert(inserted[0].visible);assert($('loading').removed);assert.equal(frames.length,1);
 for(const id of ['supra','r34','p930']){await buttons.find(b=>b.dataset.crew154===id).onclick();assert.equal(inserted.filter(r=>r.visible).length,1);assert.equal(ctx.car.root,inserted.at(-1))}
 await buttons[1].onclick();assert.deepEqual(ld,['rx7','supra','r34','p930']);assert.equal(ctx.car.root,inserted[0]);assert.equal(inserted.filter(r=>r.visible).length,1);
 $('crewLod154').onclick();assert.equal($('crewLod154').attrs['aria-pressed'],'false');assert.equal($('crewTitle154').textContent,'Mazda RX-7 FD');
 $('crewRear154').onclick();assert(ctx.gcam.yaw>2.7);$('crewSpin154').onclick();assert(ctx.gcam.auto);$('crewFront154').onclick();assert(!ctx.gcam.auto);
 assert(src.includes('if(midnightPreview154){await bootMidnightPreview154();return;}'));
 assert(src.includes("if(typeof midnightPreview154!=='undefined'&&midnightPreview154)return;"));
 console.log('V154 exact production loader, all four inspection models, URLs, LOD switch, orbit, no game/save startup, VK ignored PASS');
})().catch(e=>{console.error(e);process.exit(1)});
