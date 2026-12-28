const fs=require('fs'),vm=require('vm'),assert=require('assert');
const s=fs.readFileSync('dist/index.html','utf8'),chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const pure=chunk('/*PURE-START*/','/*PURE-END*/'),neo=fs.readFileSync('tools/neo177-core.js','utf8'),mn=fs.readFileSync('tools/midnight146-module.js','utf8');
assert(s.includes(neo.trim())&&s.includes(mn.trim()));
const defs=chunk("let state='menu',veh=null,car=null,cust=",'let selCar='),eng=chunk('const ENG={','const REBUILD='),chassis=chunk('const TUNE=','// ---------- тюнинг двигателя'),grip=chunk('function applyGrip(){','function groundUpdate(){');
const a=vm.runInNewContext(pure+'\n'+neo+'\n'+mn+'\n'+defs+chassis+eng+grip+`
let selCar='s15',PV=null; let save={money:999999,cars:{},parts:{},motors28:{stock:{},installed:{}}};
({CARS,CREW_MASS201,CREW_POWER185,Track,TRACKS,Vehicle,mnMakeCar146,MN146_PROFILES,neoMakeCoreCar177,crewAccel185,weightReduction201,
player(id,lvl){selCar=id;cust=JSON.parse(JSON.stringify(DEFAULT_CUST86));cust.tune.weight=lvl;veh=new Vehicle(CARS[id]);applyGrip();return veh;}})
`,{console,updateInfo:()=>{}});
const expected={p930:1150,rx7:1200,supra:1380,r34:1440,neo_red:1360,neo_blue:1360};
const previous={p930:1280,rx7:1280,supra:1510,r34:1560,neo_red:1460,neo_blue:1460};
const highway=new a.Track(a.TRACKS.wangan),mountain=new a.Track(a.TRACKS.touge);
for(const [i,p] of a.MN146_PROFILES.entries()){
 const c=a.mnMakeCar146(highway,p,i,150,2,52);assert.equal(c.mass,expected[p.id]);assert.equal(c.profile.ps,a.CREW_POWER185[p.id]);
 assert(a.crewAccel185(p.ps,c.mass,65,20)>a.crewAccel185(p.ps,previous[p.id],65,20));console.log('Mid Night '+p.id+': '+previous[p.id]+' -> '+c.mass+' kg');
}
for(let i=0;i<2;i++){const c=a.neoMakeCoreCar177(mountain,i,100,0,20);assert.equal(c.mass,1360);assert(a.crewAccel185(c.ps,c.mass,32,20)>a.crewAccel185(c.ps,1460,32,20))}
for(const id of ['p930','neo_blue','rx7','supra','r34','s15']){
 const target=(id==='p930'||id==='neo_blue')?expected[id]:a.CARS[id].mass;
 for(let l=0;l<=3;l++){
 const v=a.player(id,l),mass=target-a.weightReduction201(id,l);
 assert.equal(v.d.mass,mass);assert.equal(v.I,mass*(v.d.L*v.d.L+v.d.W*v.d.W)/12*v.d.Ik);
 }
}
assert.equal(a.CARS.rx7.mass,1280);assert.equal(a.CARS.supra.mass,1510);assert.equal(a.CARS.r34.mass,1560);
assert.deepEqual([0,1,2,3].map(l=>a.weightReduction201('p930',l)),[0,10,20,35]);assert.deepEqual([0,1,2,3].map(l=>a.weightReduction201('neo_blue',l)),[0,15,30,50]);assert.deepEqual([0,1,2,3].map(l=>a.weightReduction201('r34',l)),[0,40,80,120]);
assert(s.includes("mass:e.mass-weightReduction201(selCar,cust.tune.weight)")&&s.includes("b.firstChild.nodeValue='−'+weightReduction201(selCar,i)"));
console.log('Both secret player cars, all six NPCs, mass-dependent inertia and acceleration, stock donor preservation, stage options and garage preview PASS');
