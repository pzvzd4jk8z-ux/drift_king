from pathlib import Path
root=Path(__file__).resolve().parents[1]
p=root/'dist/index.html';s=p.read_text()
def one(a,b):
 global s
 n=s.count(a)
 if n!=1:raise RuntimeError(f'{n}: {a[:110]}')
 s=s.replace(a,b,1)
def ins(a,text):
 global s
 i=s.index(a);s=s[:i]+text+s[i:]
# Insert core into pure game logic (no DOM dependence). Runtime in the real renderer scope.
ins('// Mid Night — a continuous, optional Wangan encounter.',(root/'tools/neo177-core.js').read_text()+'\n')
ins('function buildCar(d,cust){',(root/'tools/neo177-runtime.js').read_text()+'\n')
# Two reward entries, exact wheelbase/pivots and VQ35DE drift physics.
ins('// ---------- модель автомобиля (2D твёрдое тело + шины с кругом трения) ----------',"""
// NEO PROJECT Z33 — two distinct approved BellusMare builds, hidden from normal purchase until the encounter.
for(const [id,n,col,rim,Tmax] of [['neo_red','NISSAN FAIRLADY Z33 · RED','#b62130','#1a1b20',435],['neo_blue','NISSAN FAIRLADY Z33 · BLUE','#245ca8','#666b75',420]]){
 CARS[id]={...CARS.s15,id,name:n,sub:'NEO PROJECT · BELLLUS MARE · FR',defColor:col,rim177:rim,mass:1460,L:4.54,W:2.06,wb:2.649,a:1.3326,tw:1.735,hcg:.43,R:.333,Tmax,xp:.72,redline:7100,idle:900,gears:[3.794,2.324,1.624,1.271,1,.794],fd:3.538,muF:1.16,muR:1.07,Ik:.88,steer:.66,lock:.57,wf:.315,wr:.335,exhaust:[-.44,.44],popups:false,wing:'gt',tail:'slim',stats:[8,9,8],cab:{...CARS.s15.cab,conv:false,base:.78,u0:.29,u1:.73}};
}
""")
one("p930:180000};","p930:180000,neo_red:95000,neo_blue:95000};")
one("function carHidden146(id,book=save){return id==='p930'&&!book.midnight146&&!book.cars?.p930&&!DEV}","function carHidden146(id,book=save){return (id==='p930'&&!book.midnight146&&!book.cars?.p930&&!DEV)||(neoID177(id)&&!book.neo177&&!book.cars?.[id]&&!DEV)}")
one("const ENG_OF={s15:'sr20',sx180:'sr20',supra:'jz2',rx7:'b13',ae86:'a4ge16',r34:'rb26',s2000:'f20c',chaser:'jz1',p930:'flat930'};","ENG.vq35={n:'VQ35DE 3.5 V6 · NEO PROJECT',sh:'VQ35DE',Tmax:435,xp:.72,rl:7100,m:163,t:1,pr:72000};\nconst ENG_OF={s15:'sr20',sx180:'sr20',supra:'jz2',rx7:'b13',ae86:'a4ge16',r34:'rb26',s2000:'f20c',chaser:'jz1',p930:'flat930',neo_red:'vq35',neo_blue:'vq35'};")
one("if(id==='p930')return loadPorsche148();","if(id==='p930')return loadPorsche148();if(neoID177(id))return neoLoad177(id);")
one("id==='p930'?!porscheSource148:!glbAssets[id]","id==='p930'?!porscheSource148:neoID177(id)?!neoAssets177[neoVariant177(id)]:!glbAssets[id]")
one("toast('СЕКРЕТНАЯ МАШИНА · ИЩИ НА WANGAN','#c295dc');return","toast(neoID177(id)?'СЕКРЕТНАЯ МАШИНА · ИЩИ NEO PROJECT НА TOUGE':'СЕКРЕТНАЯ МАШИНА · ИЩИ НА WANGAN','#c295dc');return")
one("...(existing?JSON.parse(JSON.stringify(existing)):{}),","...(neoID177(id)?{camF:7.5,camR:6.0,ride:0,offF:0,offR:0,rimStyle:'neo_stock',rim:CARS[id].rim177,wing:'stock',lip:true,skirts:true,diffu:false}:{}),...(existing?JSON.parse(JSON.stringify(existing)):{}),")
# The original player installation branch uses exact named nodes; the procedural body is removed.
one("  ensureRest72(car);paintCar(car,cust);\n  return car;","  if(neoID177(d.id))neoBuildPlayer177(car,d,cust,det);\n  ensureRest72(car);paintCar(car,cust);\n  return car;")
one("function paintCar(car,cust){\n  const bc=", "function paintCar(car,cust){\n  if(car.neo177){neoPaint177(car,cust);return}\n  const bc=")
one("function applyCustom(car,cust){\n", "function applyCustom(car,cust){\n  if(car.neo177){neoCustom177(car,cust);return}\n")
one("function impact36(c,point,dir,imp,slide){\n","function impact36(c,point,dir,imp,slide){\n if(c.neo177){neoImpact177(c,point,dir,imp,slide);return}\n")
one("function repairCar(car){\n","function repairCar(car){\n  if(car.neo177){neoRepair177(car);return}\n")
one("function initAttach72(c){\n if(c.def.id==='p930')return;","function initAttach72(c){\n if(c.def.id==='p930'||c.neo177)return;")
one("function setCabin(v){if(car.def.id==='p930')","function setCabin(v){if(car.neo177){car.neoModel177.visible=true;return}if(car.def.id==='p930')")
one("if(!car.glb&&car.def.id!=='p930'&&car.dmgF>1.25)","if(!car.neo177&&!car.glb&&car.def.id!=='p930'&&car.dmgF>1.25)")
one("if(!car.glb&&car.def.id!=='p930'&&car.dmgR>1.25)","if(!car.neo177&&!car.glb&&car.def.id!=='p930'&&car.dmgR>1.25)")
one("else if(kind==='rub98'){damageState36(c);applyBodyDent98", "else if(kind==='rub98'&&c.neo177)neoImpact177(c,p,dir,v,t);\n else if(kind==='rub98'){damageState36(c);applyBodyDent98")
one("const edge=car.def.id==='p930'?{y:.98,z:.65}:lowerEdge(car.def.id,0);","const edge=car.def.id==='p930'?{y:.98,z:.65}:car.neo177?{y:.90,z:.47}:lowerEdge(car.def.id,0);")
one("if(id==='p930')return {start:-1.99,end:-.77,top:()=>.84,width:()=>.66};","if(id==='p930')return {start:-1.99,end:-.77,top:()=>.84,width:()=>.66};if(neoID177(id))return {start:.76,end:1.94,top:()=>.74,width:()=>.72};")
one("c.bodyG.localToWorld(c.cabin114.eye.clone())","c.bodyG.localToWorld((c.neoEye177||c.cabin114.eye).clone())")
one("if(g.outside&&car.cabin114){","if(g.outside&&(car.cabin114||car.neo177)){")
one("}else if(camMode===2&&car.cabin114){","}else if(camMode===2&&(car.cabin114||car.neo177)){")
one("car.clT-=dt;if(car.clT<=0){car.clT=.075;drawCluster(car)}","if(car.clCtx){car.clT-=dt;if(car.clT<=0){car.clT=.075;drawCluster(car)}}")
one("if(!(camMode===2&&car.cabin114))","if(!(camMode===2&&(car.cabin114||car.neo177)))")
# Runtime brake lights and actual race hooks.
one("function updateLights(){\n  const p=car.root.position;","function updateLights(){\n  if(car.neoLamps177){car.neoLamps177.front.forEach(m=>m.emissiveIntensity=state==='race'?.7:.06);car.neoLamps177.rear.forEach(m=>m.emissiveIntensity=.08+(veh?.brk||0)*1.5)}\n  const p=car.root.position;")
one("const touge=id==='touge';if(touge)roadsides42(T);","const touge=id==='touge';if(touge){roadsides42(T);T.neo177=neoPlan177(T);const M=T.neo177;for(let i=M.i0;i<M.i1;i++)T.rails42[M.side][i]=1;for(const [key,arr] of T.trunks42)T.trunks42.set(key,arr.filter(p=>!neoReserve177(T,p.x,p.z,1.0)))}")
# Create physical branch before forest and rails. Dynamic rail at the mouth, no post left in entrance.
one("const road=new THREE.Mesh(sweep(T,[[-hw,0.0,0],[hw,0.0,1]],{vs:def.width}),roadMat);road.receiveShadow=true;grp.add(road);","const road=new THREE.Mesh(sweep(T,[[-hw,0.0,0],[hw,0.0,1]],{vs:def.width}),roadMat);road.receiveShadow=true;grp.add(road);if(touge)neoRoad177(T,grp,roadMat);")
one("[-1,1].forEach(sd=>{const m=new THREE.Mesh(mk(sd),rm);m.castShadow=true;m.receiveShadow=true;grp.add(m)});","[-1,1].forEach(sd=>{const M=T.neo177,gate=i=>M&&sd===M.side&&i>=M.i0&&i<M.i1;if(M&&sd===M.side){const o=hw+.12,p=[[sd*o,.43],[sd*(o-.045),.52],[sd*(o+.015),.62],[sd*(o-.045),.73],[sd*o,.82],[sd*(o+.06),.82],[sd*(o+.06),.43]];const m=new THREE.Mesh(sweep(T,p,{closed:true,skip:i=>!T.rails42[sd][i]||gate(i)}),rm);m.castShadow=m.receiveShadow=true;grp.add(m);M.gate=new THREE.Mesh(sweep(T,p,{closed:true,skip:i=>!gate(i)}),rm);M.gate.castShadow=M.gate.receiveShadow=true;grp.add(M.gate)}else{const m=new THREE.Mesh(mk(sd),rm);m.castShadow=true;m.receiveShadow=true;grp.add(m)}});")
one("const mask=T.rails42[sd],end=mask[i]!==mask[(i+T.N-1)%T.N];","const mask=T.rails42[sd],end=mask[i]!==mask[(i+T.N-1)%T.N];if(T.neo177&&sd===T.neo177.side&&i>=T.neo177.i0&&i<T.neo177.i1)return;")
one("terrainH=(x,z)=>{T.query(x,z,-1,o);const d=Math.abs(o.lat);const rh=o.y-0.62;","terrainH=(x,z)=>{T.query(x,z,-1,o);const M=T.neo177;if(M&&o.s>=M.a-7&&o.s<=M.b+7&&o.lat*M.side>hw-1&&o.lat*M.side<M.width(clamp(o.s,M.a,M.b))+3)return o.y-.085;const d=Math.abs(o.lat);const rh=o.y-0.62;")
one("function locate(x,z){if(x<-334||x>334||z<-264||z>264)return false;T.query(x,z,-1,q);return true}","function locate(x,z){if(x<-334||x>334||z<-264||z>264||neoReserve177(T,x,z,2.4))return false;T.query(x,z,-1,q);return true}")
one("T.query(x,z,-1,q);const edge=Math.abs(q.lat)-q.hw;if(edge<.99||edge>7.6)continue;","if(neoReserve177(T,x,z,1.2))continue;T.query(x,z,-1,q);const edge=Math.abs(q.lat)-q.hw;if(edge<.99||edge>7.6)continue;")
one("T.query(x,z,-1,q);const edge=Math.abs(q.lat)-q.hw;if(edge<1.01||edge>13.0)return;","if(neoReserve177(T,x,z,1.2))return;T.query(x,z,-1,q);const edge=Math.abs(q.lat)-q.hw;if(edge<1.01||edge>13.0)return;")
one("const root=(x,z)=>{T.query(x,z,-1,q);const edge=Math.abs(q.lat)-q.hw,floor=T.floor42(x,z)","const root=(x,z)=>{T.query(x,z,-1,q);const edge=neoReserve177(T,x,z,1.2)?-99:Math.abs(q.lat)-q.hw,floor=T.floor42(x,z)")
one("return T.midnight146?mnDriveQuery146(T,q,x,z):q","return T.midnight146?mnDriveQuery146(T,q,x,z):T.neo177?neoDriveQuery177(T,q):q")
# Route temporary road only once open; remove rail physical width check for branch by adapting same query; mask remains true for new outer boundary.
one("if(traffic){mnReset146(T,full);fleetTick68=0;","if(T.neo177)neoReset177(T,full);if(traffic){mnReset146(T,full);fleetTick68=0;")
one("if(selTrack==='wangan'&&track.midnight146){await stage76('Загрузка автомобилей трафика',34);await mnPrepare146(track,trackGroup)}","if(selTrack==='wangan'&&track.midnight146){await stage76('Загрузка автомобилей трафика',34);await mnPrepare146(track,trackGroup)}if(selTrack==='touge'&&track.neo177&&(!save.neo177||QS.get('neo')==='test'&&!VK.on)){await stage76('Подготовка трассы',36);await neoPrepare177(track,trackGroup)}")
one("groundUpdate();syncCar(dt);noroScrape91(dt);","groundUpdate();syncCar(dt);noroScrape91(dt);if(track.neo177){neoPlayerTick177(track,veh,dt);neoRender177(track,dt)}")
one("if(T.midnight146)mnMap152(c,T,sc,h,x,z,dy,full30);","if(T.midnight146)mnMap152(c,T,sc,h,x,z,dy,full30);if(T.neo177)neoMap177(c,T,sc,h,x,z,dy,full30);")
one("if(T.midnight146?.open&&T.midnight146.mapPath){","if(T.neo177?.open&&T.neo177.mapPath){c.strokeStyle='#d5fd50';c.lineWidth=(full30?6:14)/sc;c.stroke(T.neo177.mapPath)}\n if(T.midnight146?.open&&T.midnight146.mapPath){")
one("function updateHUD(dt=1/60,now=performance.now()){","function updateHUD(dt=1/60,now=performance.now()){neoHUD177(track);")
# Unlock notification, visually consistent with cyberpunk UI.
ins('</style>',"""
#neoHud177[hidden],#neoGift177[hidden]{display:none!important}
#neoHud177{position:fixed;top:max(86px,env(safe-area-inset-top) + 72px);left:50%;transform:translateX(-50%);z-index:4;max-width:min(310px,62vw);min-width:170px;padding:8px 13px;background:#1a1025df;border:1px solid #b36dd4;border-left:3px solid #d5fd50;border-radius:4px;pointer-events:none;color:#f6eafd;font:600 12px Arial,sans-serif;box-shadow:0 3px 14px #0005}#neoHud177 span,#neoHud177 b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#neoHud177 b{color:#dcd3ee;font-size:10px;margin:3px 0 4px}#neoHud177 em{display:block;height:3px;background:#4b335e}#neoHud177 i{display:block;background:linear-gradient(90deg,#ac44e8,#d5fd50);height:3px;width:0}#neoGift177{position:fixed;z-index:50;top:50%;left:50%;transform:translate(-50%,-50%);width:min(420px,88vw);padding:20px;background:#20112eed;border:1px solid #ce75d9;box-shadow:0 0 40px #d74e8c55;color:#fff;text-align:center;border-radius:8px}#neoGift177 strong{display:block;margin:4px 0 10px;font-size:21px;color:#d5fd50}#neoGift177 p{margin:8px 0 15px;color:#e5cfea}#neoGift177 button{padding:10px 22px;background:#8b2c88;color:#fff;font-weight:bold;border:1px solid #d374da;border-radius:5px}
@media(max-height:500px){#neoHud177{top:48px;left:55%;padding:5px 10px}}
""")
ins('</body>','<div id="neoHud177" hidden><span>NEO PROJECT</span><b>Парный дрифт</b><em><i></i></em></div><div id="neoGift177" hidden><small>NEO PROJECT / BELLUS MARE</small><strong>ДВЕ FAIRLADY Z33 ОТКРЫТЫ</strong><p>Эксклюзивные RED и BLUE доступны для покупки в гараже.</p><button>Перейти в гараж</button></div>')
# Proper rendering and asset route.
p.write_text(s)
