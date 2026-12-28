// Generated from production model code. Do not edit by hand.
(()=>{
"use strict";

const SPLIT155={"rx7":{"source":"models/rx7.glb","size":1384380,"images":{"0":{"file":"midnight155-textures/rx7-0.jpg","offset":1196856,"size":187523}}},"supra":{"source":"models/supra.glb","size":1629740,"images":{"0":{"file":"midnight155-textures/supra-0.jpg","offset":1440884,"size":188856}}},"r34":{"source":"models/r34.glb","size":1363404,"images":{"0":{"file":"midnight155-textures/r34-0.jpg","offset":1177836,"size":185568}}},"p930":{"source":"models/p930-shell148.glb","size":8684184,"images":{"0":{"file":"midnight155-textures/p930-0.png","offset":44084,"size":800294},"2":{"file":"midnight155-textures/p930-2.png","offset":1367212,"size":967472},"4":{"file":"midnight155-textures/p930-4.png","offset":2337128,"size":546115},"5":{"file":"midnight155-textures/p930-5.png","offset":2883244,"size":782212}}}};

const CARS={
  s15:{cabin:[-0.9,0.7,0.6,1.1],id:'s15',pilB:[-0.58,-0.40],pilAC:[0.43,0.65,-0.94,0.60],win:{y0:0.91,z0:-1.48,z1:0.85,xMax:0.72,rz0:-0.92,rz1:0.22},lockZ:[[0.78,2.14,0.5,0.6],[0.25,-0.95,1.2,0.8]],carbonZ:[[0.78,2.14,0.68,'h'],[0.25,-0.95,0.58,'r',1.2],[-1.65,-2.45,0.62,'t',0.64]],matchTrack:0.06,kitUV:[0.8818, 0.2227],wingBox:{z:-1.7,y:1.0,s:0},name:'NISSAN SILVIA S15',sub:'SR20DET · FR · 1240 кг',
    mass:1240,L:4.45,W:1.70,wb:2.525,a:1.19,tw:1.48,hcg:0.46,R:0.31,Tmax:330,xp:0.62,redline:7200,idle:900,
    gears:[3.626,2.185,1.541,1.213,1.0,0.767],fd:4.08,muF:1.12,muR:1.0,Ik:0.82,steer:0.64,lock:0.55,
    defColor:'#e9edf2',stats:[6,9,6],wf:0.215,wr:0.245,exhaust:[-0.40],tail:'rect',
    body:[[0,.66,.30,.86],[.06,.76,.24,.93],[.15,.83,.2,.97],[.3,.85,.2,.98],[.5,.85,.2,.98],[.65,.85,.2,.97],[.78,.84,.2,.92],[.88,.80,.2,.84],[.95,.74,.24,.79],[1,.66,.3,.74]],
    cab:{u0:.30,u1:.72,base:.88,w:[[0,.60],[.2,.72],[.5,.745],[.8,.72],[1,.60]],top:[[0,.97],[.1,1.12],[.25,1.26],[.5,1.30],[.75,1.26],[.9,1.14],[1,.97]]},
    wing:'small',popups:false},
  supra:{winMode:'fit',sideCut:[-1.02,-0.72],pilB:[-0.72,-0.44],win:{y0:0.95,z0:-1.62,z1:0.72,cowlZ:0.49,xMax:0.74,rz0:-0.94,rz1:0.08},cabinDark:0.3,cabin:[[-1.05,0.68,0.44,1.08],[-1.05,0.68,0.76,0.9]],id:'supra',carbonZ:[[0.68,2.17,0.63,'h'],[0.1,-1.05,0.58,'r',1.17],[-1.6,-2.45,0.62,'t',0.64]],symAll:1,symInt:[0.58,0.45,1.0,-1.1,0.65],symKeep:[-0.65,0.0,0.55,1.08,-0.15,0.6],symSide:1,symRZ:0.87,smoothWide:[14,1],symGain:[1.1,1.0,1.0],smoothSide:[9,1.3],archCover:1,kitUV:[0.833, 0.7553],paintBoxes:[{x0:0,x1:0.82,y0:0.66,y1:0.99,z:-1.9},{x0:0.27,x1:0.6,y0:0.15,y1:0.46,z:-2.0}],wingBox:{z:-1.66,y:1.03,s:0.1},ex:0.03,glbTail:'a80',sq:[0.85,0.8],wfix:{xc:0.755,cy:0.36,zf:1.27,zr:-1.28,r:0.335,hw:0.11},name:'TOYOTA SUPRA MK4',sub:'2JZ-GTE · FR · 1510 кг',
    mass:1510,L:4.51,W:1.81,wb:2.55,a:1.28,tw:1.52,hcg:0.5,R:0.325,Tmax:470,xp:0.58,redline:7000,idle:900,
    gears:[3.827,2.36,1.685,1.312,1.0,0.793],fd:3.13,muF:1.1,muR:1.02,Ik:1.0,steer:0.58,lock:0.6,
    defColor:'#d1161d',stats:[9,6,8],wf:0.225,wr:0.265,exhaust:[0.42],tail:'round2',
    body:[[0,.70,.30,.92],[.06,.82,.24,.98],[.15,.88,.2,1.0],[.3,.9,.2,1.0],[.5,.9,.2,.98],[.65,.9,.2,.96],[.78,.88,.2,.90],[.88,.84,.2,.84],[.95,.78,.24,.80],[1,.70,.3,.74]],
    cab:{u0:.28,u1:.86,base:.90,w:[[0,.66],[.2,.76],[.5,.78],[.8,.74],[1,.62]],top:[[0,.98],[.12,1.14],[.25,1.24],[.45,1.28],[.65,1.24],[.82,1.13],[1,.96]]},
    wing:'gt',popups:false},
  rx7:{glassK:1.14,pilB:[-1.09,-0.77],pilAC:[0.34,0.70,-1.44,0.25],win:{y0:0.87,z0:-1.78,z1:0.88,xMax:0.72,rz0:-0.87,rz1:0.10},id:'rx7',carbonZ:[[0.5,2.06,0.72,'h'],[0.1,-0.95,0.68,'p',1.1],[-1.85,-2.45,0.66,'t',0.64]],kitUV:[0.0368, 0.3955],tyreMul:1.07,wingBox:{z:-1.62,y:0.882,s:0},ex:0.035,sq:[0.6,0.88],name:'MAZDA RX-7 FD',sub:'13B-REW · FR · 1280 кг',
    mass:1280,L:4.28,W:1.76,wb:2.43,a:1.215,tw:1.5,hcg:0.44,R:0.31,Tmax:360,xp:0.7,redline:8000,idle:950,
    gears:[3.483,2.015,1.391,1.0,0.719],fd:4.1,muF:1.14,muR:1.04,Ik:0.78,steer:0.68,lock:0.5,
    defColor:'#ffcc00',stats:[7,8,9],wf:0.22,wr:0.25,exhaust:[-0.45,0.45],tail:'round2',
    body:[[0,.68,.28,.90],[.06,.80,.22,.95],[.15,.87,.2,.97],[.3,.88,.2,.96],[.5,.88,.2,.93],[.65,.87,.2,.88],[.78,.86,.2,.82],[.88,.82,.2,.76],[.95,.76,.22,.72],[1,.68,.28,.68]],
    cab:{u0:.38,u1:.78,base:.84,w:[[0,.60],[.2,.70],[.5,.72],[.8,.68],[1,.56]],top:[[0,.88],[.12,1.02],[.3,1.14],[.5,1.19],[.7,1.13],[.88,1.0],[1,.9]]},
    wing:'duck',popups:true},
  ae86:{id:'ae86',glassK:1.24,pilB:[-0.71,-0.51],pilAC:[0.42,0.62,-1.52,0.20],win:{y0:0.93,z0:-1.58,z1:0.92,xMax:0.69,rz0:-1.00,rz1:0.14},carbonZ:[[0.72,2.02,0.65,'h'],[0.2,-1.95,0.8,'p',1.02],[-1.88,-2.45,0.56,'t',0.64]],flareTex:true,kitUV:[0.4521, 0.9006],ex:0.05,sq:[0.6,0.77],name:'TOYOTA TRUENO AE86',sub:'4A-GE 16V · FR · 950 кг',
    mass:950,L:4.20,W:1.63,wb:2.40,a:1.12,tw:1.40,hcg:0.46,R:0.29,Tmax:148,xp:0.69,redline:7600,idle:900,
    gears:[3.587,2.022,1.384,1.0,0.861],fd:4.3,muF:1.08,muR:0.98,Ik:0.78,steer:0.70,lock:0.5,
    defColor:'#f4f4f2',stats:[3,10,7],wf:0.19,wr:0.19,exhaust:[-0.38],tail:'wrap',
    body:[[0,.62,.30,.86],[.06,.72,.26,.90],[.15,.78,.22,.92],[.3,.80,.22,.92],[.5,.80,.22,.92],[.7,.80,.22,.92],[.82,.79,.22,.90],[.92,.76,.24,.84],[.97,.72,.28,.78],[1,.64,.3,.72]],
    cab:{u0:.28,u1:.80,base:.88,w:[[0,.60],[.15,.70],[.5,.72],[.85,.70],[1,.60]],top:[[0,.93],[.1,1.20],[.22,1.33],[.5,1.35],[.8,1.32],[.93,1.2],[1,.95]]},
    wing:'duck',popups:true},
  r34:{winMode:'fit',sideCut:[-0.95,-0.62],pilB:[-0.63,-0.38],cabin:[-1.1,0.4,0.62,1.1],id:'r34',win:{y0:0.97,z0:-1.52,z1:0.78,cowlZ:0.54,xMax:0.74,rz0:-0.96,rz1:0.20},carbonZ:[[0.4,2.22,0.7,'h'],[0.2,-1.05,0.58,'r',1.2],[-1.1,-2.45,0.7,'t',0.64]],smoothSide:[4,0.7],rollRear:[-0.025,-1.75,-2.0],archCover:1,kitUV:[0.7102, 0.6502],wingBox:{z:-1.62,y:1.023,s:0.1},symWarp:[0.05,0.05],ex:0.015,sq:[0.65,0.73],name:'NISSAN SKYLINE GT-R R34',sub:'RB26DETT · FR-конверсия · 1560 кг',
    mass:1560,L:4.60,W:1.785,wb:2.665,a:1.36,tw:1.52,hcg:0.5,R:0.33,Tmax:500,xp:0.6,redline:8000,idle:950,
    gears:[3.827,2.36,1.685,1.312,1.0,0.793],fd:3.54,muF:1.1,muR:1.02,Ik:1.0,steer:0.58,lock:0.6,
    defColor:'#1f3a93',stats:[10,5,8],wf:0.235,wr:0.265,exhaust:[-0.45,0.45],tail:'round2',hood:'vent',
    body:[[0,.70,.32,.93],[.06,.82,.25,.99],[.15,.88,.2,1.0],[.3,.89,.2,1.0],[.5,.89,.2,.99],[.65,.89,.2,.97],[.78,.88,.2,.92],[.88,.85,.2,.86],[.95,.80,.24,.82],[1,.72,.3,.76]],
    cab:{u0:.30,u1:.77,base:.92,w:[[0,.66],[.2,.76],[.5,.775],[.8,.74],[1,.62]],top:[[0,.98],[.1,1.14],[.25,1.28],[.5,1.36],[.75,1.30],[.9,1.16],[1,.98]]},
    wing:'gt',popups:false},
  sx180:{winMode:'fit',sideCut:[-1.20,-0.71],pilB:[-0.71,-0.39],cabin:[-1.1,0.5,0.64,1.08],id:'sx180',win:{y0:0.93,z0:-1.62,z1:0.74,cowlZ:0.50,xMax:0.71,rz0:-1.01,rz1:-0.02},carbonZ:[[0.5,2.18,0.68,'h'],[0.0,-1.25,0.58,'r',1.15],[-1.3,-2.45,0.66,'t',0.64]],symAll:1,symInt:[0.58,0.45,0.98,-1.25,0.6],symSide:0.9,symRZ:0.80,smoothWide:[14,1],smoothSide:[8,1.0],archCover:1,kitUV:[0.8411, 0.1481],wingBox:{z:-1.6,y:0.916,s:0},ex:0.02,sq:[0.62,0.80],name:'NISSAN 180SX (S13)',sub:'SR20DET · FR · 1190 кг',
    mass:1190,L:4.52,W:1.69,wb:2.425,a:1.13,tw:1.46,hcg:0.45,R:0.305,Tmax:300,xp:0.62,redline:7200,idle:900,
    gears:[3.321,1.902,1.308,1.0,0.759],fd:4.363,muF:1.1,muR:1.0,Ik:0.8,steer:0.66,lock:0.55,
    defColor:'#d8dade',stats:[6,9,7],wf:0.205,wr:0.235,exhaust:[-0.40],tail:'wrap',
    body:[[0,.66,.30,.88],[.06,.76,.24,.92],[.15,.82,.2,.95],[.3,.84,.2,.95],[.5,.84,.2,.95],[.65,.84,.2,.94],[.78,.83,.2,.88],[.88,.79,.2,.80],[.95,.73,.24,.75],[1,.65,.3,.70]],
    cab:{u0:.32,u1:.80,base:.88,w:[[0,.60],[.2,.71],[.5,.735],[.8,.70],[1,.58]],top:[[0,.95],[.1,1.10],[.22,1.24],[.5,1.29],[.78,1.24],[.92,1.12],[1,.96]]},
    wing:'small',popups:true},
  s2000:{winMode:'windshieldOnly',cabin:[-0.9,0.3,0.6,1.1],id:'s2000',win:{y0:0.95,z0:-0.10,z1:0.48,cowlZ:0.26,xMax:0.66,rz0:-0.20,rz1:0.04,conv:1},carbonZ:[[0.3,1.97,0.62,'h'],[-1.1,-2.45,0.6,'t',0.64]],smoothSide:[4,0.7],archCover:1,kitUV:[0.0679, 0.7799],ex:0.01,sq:[0.62,0.85],name:'HONDA S2000 (AP1)',sub:'F20C · FR · 1260 кг · 9000 об/мин',
    mass:1260,L:4.11,W:1.75,wb:2.40,a:1.2,tw:1.51,hcg:0.44,R:0.31,Tmax:208,xp:0.8,redline:9000,idle:1000,
    gears:[3.133,2.045,1.481,1.161,0.970,0.810],fd:4.1,muF:1.1,muR:1.0,Ik:0.78,steer:0.66,lock:0.5,
    defColor:'#b8bcc4',stats:[5,8,10],wf:0.205,wr:0.225,exhaust:[-0.4,0.4],tail:'slim',conv:true,
    body:[[0,.66,.28,.82],[.06,.78,.24,.88],[.15,.85,.2,.92],[.3,.87,.2,.93],[.5,.87,.2,.92],[.65,.87,.2,.91],[.78,.86,.2,.86],[.88,.82,.2,.78],[.95,.76,.22,.74],[1,.68,.28,.70]],
    cab:{conv:true,u0:.41,u1:.50,base:.9,w:[[0,.62],[.3,.72],[.7,.72],[1,.62]],top:[[0,1.1],[1,1.1]]},
    wing:'none',popups:false},
  chaser:{id:'chaser',glassK:0.94,pilB:[-0.38,-0.18],pilAC:[0.50,0.60,-1.08,0.45],win:{y0:0.99,z0:-1.68,z1:1.06,xMax:0.74,rz0:-1.07,rz1:0.34},carbonZ:[[0.85,2.31,0.62,'h'],[0.3,-1.1,0.58,'r',1.25],[-1.65,-2.5,0.62,'t',0.64]],ringOld:true,kitUV:[0.8109, 0.1373],ex:0.04,noflush:true,sq:[0.75,0.77],wadj:{3:{cz:-1.11,cy:0.375,cx:0.06}},name:'TOYOTA CHASER TOURER V (JZX100)',sub:'1998–2001 · 1JZ-GTE · FR · 1480 кг',
    mass:1480,L:4.78,W:1.755,wb:2.70,a:1.32,tw:1.5,hcg:0.52,R:0.325,Tmax:400,xp:0.6,redline:7200,idle:900,
    gears:[3.827,2.36,1.685,1.312,1.0,0.793],fd:3.769,muF:1.08,muR:1.02,Ik:1.0,steer:0.56,lock:0.6,
    defColor:'#e8e8ea',stats:[8,5,8],wf:0.22,wr:0.245,exhaust:[-.468],tail:'rect',
    body:[[0,.68,.30,.95],[.06,.78,.24,.98],[.15,.84,.2,.99],[.3,.86,.2,.99],[.5,.86,.2,.97],[.65,.86,.2,.93],[.78,.85,.2,.88],[.88,.82,.2,.82],[.95,.76,.24,.78],[1,.68,.3,.74]],
    cab:{u0:.30,u1:.74,base:.9,w:[[0,.62],[.2,.74],[.5,.76],[.8,.72],[1,.60]],top:[[0,.99],[.12,1.14],[.28,1.33],[.5,1.40],[.75,1.33],[.9,1.15],[1,.99]]},
    wing:'small',popups:false},
  p930:{id:'p930',name:'PORSCHE 911 TURBO (930)',sub:'YOSHIDA SPECIAL · RR · 1150 кг',L:4.29,W:1.775,wb:2.272,a:1.35,tw:1.39,hcg:.43,R:.315,mass:CREW_MASS201.p930,Tmax:752,xp:.73,redline:7100,idle:950,
    gears:[2.25,1.304,.893,.656],fd:4.22,muF:1.18,muR:1.24,Ik:.85,steer:.58,lock:.43,defColor:'#671f30',stats:[10,7,9],wf:.225,wr:.285,exhaust:[-.49],tail:'rect',
    body:[[0,.69,.27,.68],[.07,.84,.21,.78],[.20,.887,.19,.88],[.36,.81,.19,.88],[.52,.78,.19,.86],[.68,.78,.20,.84],[.81,.80,.20,.78],[.93,.75,.22,.71],[1,.64,.27,.58]],
    cab:{u0:.25,u1:.68,base:.84,w:[[0,.53],[.2,.65],[.5,.69],[.8,.66],[1,.58]],top:[[0,.88],[.15,1.05],[.3,1.22],[.5,1.31],[.73,1.30],[.88,1.15],[1,.9]]},wing:'none',popups:false}
};


// NEO PROJECT Z33 — one garage car; both original variants remain in the tandem NPC event.
for(const [id,n,col,rim,Tmax] of [['neo_blue','NISSAN FAIRLADY Z33','#245ca8','#666b75',460]]){
 CARS[id]={...CARS.s15,id,name:n,sub:'NEO PROJECT · BELLUS MARE · FR · 1360 кг',defColor:col,rim177:rim,mass:CREW_MASS201[id],L:4.54,W:2.06,wb:2.649,a:1.3326,tw:1.735,hcg:.43,R:.333,Tmax,xp:.794,redline:7100,idle:900,gears:[3.794,2.324,1.624,1.271,1,.794],fd:3.538,muF:1.16,muR:1.07,Ik:.88,steer:.66,lock:.57,wf:.315,wr:.335,exhaust:[-.44,.44],popups:false,wing:'gt',tail:'slim',stats:[8,9,8],cab:{...CARS.s15.cab,conv:false,base:.78,u0:.29,u1:.73}};
}
// V185: metric engine PS, not wheel horsepower. Engine and crew use the same unit.
function peakPSPerNm185(xp,rl){let best=0;for(let x=.30;x<=.990001;x+=.01){
 best=Math.max(best,Math.max(.3,1-((x-xp)/.55)**2)*x*rl/7127)
}return best}
const CREW_POWER185=Object.freeze({
 p930:610,rx7:500,supra:650,r34:650,neo_red:390,neo_blue:400
});
function crewAccel185(ps,mass,v,traction,cda=.70){
 // Wheel power divided by road speed, less rolling and aero resistance.
 // AI road/passing/parking authority stays separate from engine capability.
 const speed=Math.max(0,v),available=ps*735.49875*.88/Math.max(8,speed)-.5*1.225*cda*speed*speed-.012*mass*9.81;
 return Math.min(traction,Math.max(0,available/mass))
}
// V203: individual sprung mass response; spring rates are calibrated game
// wheel rates (N/mm), not claimed manufacturer measurements.
const SUSP203=Object.freeze({
 s15:{f:39,r:34,roll:2.55,pitch:1.55,hz:2.15,damp:.78,bump:.064,droop:.084,share:.52},
 sx180:{f:35,r:31,roll:2.75,pitch:1.62,hz:2.02,damp:.76,bump:.068,droop:.086,share:.52},
 ae86:{f:29,r:26,roll:2.88,pitch:1.70,hz:2.00,damp:.77,bump:.070,droop:.090,share:.51},
 s2000:{f:49,r:43,roll:1.95,pitch:1.10,hz:2.45,damp:.84,bump:.052,droop:.069,share:.52},
 chaser:{f:41,r:35,roll:3.05,pitch:1.82,hz:1.92,damp:.82,bump:.063,droop:.091,share:.53},
 rx7:{f:46,r:41,roll:2.02,pitch:1.20,hz:2.40,damp:.82,bump:.055,droop:.074,share:.51},
 supra:{f:49,r:43,roll:2.29,pitch:1.34,hz:2.24,damp:.83,bump:.058,droop:.077,share:.53},
 r34:{f:50,r:44,roll:2.32,pitch:1.32,hz:2.26,damp:.83,bump:.058,droop:.078,share:.54},
 p930:{f:59,r:76,roll:1.37,pitch:.85,hz:2.68,damp:.87,bump:.044,droop:.060,share:.48},
 neo_blue:{f:83,r:70,roll:1.14,pitch:.76,hz:2.90,damp:.89,bump:.038,droop:.055,share:.53},
 neo_red:{f:83,r:70,roll:1.14,pitch:.76,hz:2.90,damp:.89,bump:.038,droop:.055,share:.53}
});
function suspPercent203(x){return clamp(Number.isFinite(+x)?+x:100,75,150)}
function suspConfig203(id,t={}){
 const b=SUSP203[id]||SUSP203.s15,stage=clamp(Number(t.susp)||0,0,2)|0;
 const stageGain=[1,1.42,1.86][stage],f=stageGain*suspPercent203(t.suspF203??100)/100,r=stageGain*suspPercent203(t.suspR203??100)/100;
 const avg=(f+r)*.5,damp=clamp((b.damp+stage*.045)*suspPercent203(t.suspDamp203??100)/100,.63,1.30);
 const share=clamp(b.share*f/(b.share*f+(1-b.share)*r),.40,.64);
 return {id,stage,fRate:b.f*f,rRate:b.r*r,roll:b.roll*Math.PI/180/avg,pitch:b.pitch*Math.PI/180/avg,
  hz:b.hz*Math.sqrt(avg),damp,share,bump:b.bump/Math.sqrt(avg),droop:b.droop/Math.sqrt(avg),
  responseF:clamp(1+.16*Math.log(f),.91,1.30),responseR:clamp(1+.16*Math.log(r),.91,1.30)}
}
function suspState203(){return {roll:0,rv:0,pitch:0,pv:0,heave:0,hv:0,road:null,roadV:0}}
function damped203(x,v,target,hz,z,dt){
 const w=2*Math.PI*hz;
 // stable semi-implicit oscillator at the simulation's 240 Hz step.
 const n=Math.max(1,Math.ceil(dt*120)),h=dt/n;
 for(let i=0;i<n;i++){v+=(w*w*(target-x)-2*z*w*v)*h;x+=v*h}
 return [x,v]
}
function suspStep203(v,dt){
 const p=v.susp203||(v.susp203=suspConfig203(v.base.id)),q=v.suspState203||(v.suspState203=suspState203());
 const roll=clamp(v.ayF/9.81,-1.25,1.25)*p.roll,pitch=-clamp(v.axF/9.81,-1.3,1.3)*p.pitch;
 // The actual body roll is slower than tire lateral response; it recovers
 // through the damper rather than snapping or rocking at every steering tap.
 [q.roll,q.rv]=damped203(q.roll,q.rv,roll,p.hz,p.damp,dt);
 [q.pitch,q.pv]=damped203(q.pitch,q.pv,pitch,p.hz*.92,p.damp,dt);
}
function suspRoad203(q,p,ground,dt,flying){
 if(flying||q.road===null||Math.abs(q.road-ground)>.55){q.road=ground;q.roadV=0;return 0}
 [q.road,q.roadV]=damped203(q.road,q.roadV,ground,p.hz*1.12,p.damp,Math.min(dt,.065));
 return clamp(q.road-ground,-Math.min(.045,p.bump*.72),Math.min(.065,p.droop*.80));
}
function crewTilt203(id,ax,ay){
 // Their chassis are purpose-built, with short, stiff suspension. Do not alter encounter pace.
 const b=id==='p930'?[1.20,.78]:id==='rx7'?[1.40,.83]:id==='supra'?[1.52,.94]:id==='r34'?[1.43,.88]:[.98,.70],K=Math.PI/180/9.81;
 return {pitch:clamp(-ax*b[1]*K,-.040,.040),roll:clamp(ay*b[0]*K,-.045,.045)}
}

const glazing={
 chaser:{
  native:true,
  front:[[0,100],[20,98.8],[38,95.3],[50,91.6],[57,88.4],[60.1,85.3],[60,79],[58.5,69],[55,48],[52.1,33],[50.5,28.2],[47.4,27.1],[36,28.1],[22,29.3],[11,29.9],[0,30.1]],
  back:[[0,-159],[20,-158.6],[38,-156.9],[49,-154.8],[53,-152.8],[54,-149],[53.4,-143],[48,-116],[46,-111.1],[43,-109.4],[37,-109.5],[22,-110.7],[0,-111.4]],
  f:[0,142,-.276,-.00110,.00225,.000004],r:[110,132,-.445,-.00066,.0021,0],
  // Door split follows the actual B-post on each side.
  left:[
   [[-114,104],[-108,110],[-95,120],[-83,128],[-75,129.8],[-44,130.3],[-38,129],[-36,120],[-34,105],[-36,101.4],[-58,101.9],[-90,102.4]],
   [[-31,129.8],[-17,130.4],[4,129.7],[13,128],[23,123],[42,110],[48,104],[46,100.9],[20,100.45],[-6,100.72],[-25,101.15],[-27,105]]],
  right:[
   [[-105.5,103.4],[-98,110],[-86,121],[-75,128.8],[-65,130.3],[-31,130.6],[-24,129.6],[-23,120],[-20,104.2],[-23,101],[-50,101.3],[-80,101.9]],
   [[-17.5,129.9],[-6,130.2],[14,129.5],[23,127.6],[32,122],[52,109],[58,102.7],[53,100.05],[24,100],[-2,100.32],[-11,100.65],[-13,104]]],
  dash:[.608,.022,.016],style:[.055,.99]
 },
 supra:{
  // A80. Short roof, bowed scuttle, progressively tighter returns at the lower corners.
  front:[[0,77.4],[15,76.8],[31,74.3],[46,70.5],[55.4,66.8],[60,63.9],[61.8,60.9],[61.8,56.8],[59.8,47],[55.6,30],[50.4,11.4],[48.3,6.8],[44.5,4.2],[34,3.8],[18,4.1],[0,4.6]],
  back:[[0,-168.1],[16,-167.4],[30,-165.7],[40,-162.9],[46,-159.1],[49.6,-154],[51,-147],[50.6,-139],[49.2,-129],[47,-119.5],[44,-112],[40.6,-107.7],[35.2,-104.5],[28,-102.8],[16,-101.5],[0,-101.1]],
  f:[0,128.4,-.267,-.00096,.0023,.000003],r:[100,123.6,-.224,-.00102,.00213,0],
  left:[
   [[-96,103.5],[-94,106.4],[-86,110],[-73.4,114.4],[-69.5,114.8],[-68.4,111.7],[-68.6,101.5],[-70.5,98.6],[-84.4,98.9],[-93,101]],
   [[-64,116.7],[-57,119],[-42,121.5],[-29,121.6],[-18,120.4],[-6,117.4],[10,112],[27,105.6],[36.3,100],[34,97.25],[4,96.98],[-24,97.2],[-57,97.95],[-62.4,99.6]]],
  dash:[.607,.026,.016],style:[.059,.97]
 },
 rx7:{
  native:true,
  front:[[0,70.8],[16,70.1],[30,68.4],[44,65.4],[54,62.1],[59,59.1],[60.5,55],[59.9,46],[57.4,26],[54,7],[52,1.2],[48,-.4],[34,.8],[18,2.1],[0,2.6]],
  // FD hatch. The returns and the rear edge turn forward before the painted ledge.
  back:[[0,-154.1],[22,-153.7],[36,-152.4],[44,-150.5],[48,-148],[51,-143],[55,-137],[57.9,-129],[59.7,-118],[60.1,-109],[58.8,-103],[55,-98.8],[48,-96.8],[30,-95],[0,-94.5]],
  f:[0,117,-.31,-.0019,.0022,.000003],r:[95,114.2,-.33,-.00046,.0017,.000009],
  left:[[[-76,90.4],[-76,98],[-72.8,105.8],[-66,110.5],[-52,112.5],[-34,112.7],[-20,112],[-8,110],[5,106.7],[19,101],[34,94.1],[39,88.2],[34,86.9],[12,87.1],[-20,87.7],[-52,88.5],[-71,89]],
    [[-60,107],[-67,103],[-71,97],[-72,91.1],[-69,89.6],[-46,88.7],[-17,88],[12,87.4],[31,87.25],[35,88.75],[20,97.4],[3,104.5],[-13,108.6],[-31,110.5],[-48,110]]],
  dash:[.541,.03,.021],style:[.059,1.04]
 },
 r34:{
  front:[[0,78.5],[26,77.7],[47,75.2],[58,72.4],[63.2,69.2],[63.7,65.8],[59,45],[55.3,25],[52,17.8],[48,16.3],[31,17.3],[15,18.3],[0,18.6]],
  back:[[0,-139.7],[27,-139.5],[46,-138.8],[50.4,-136.9],[51.1,-134],[47,-111.5],[45,-104],[41,-101.6],[26,-101.2],[12,-101.3],[0,-101.45]],
  f:[18,130.3,-.393,-.00136,.00192,.000006],r:[100,126.9,-.401,-.00125,.00151,0],
  left:[
   [[-102.4,103.7],[-98.9,107.1],[-87,114.3],[-73.8,121.5],[-65,124],[-60.7,123.1],[-61,118.6],[-63.1,103.3],[-65,100.45],[-96,100.99]],
   [[-54.9,101],[-53.3,110],[-51,123.8],[-46.7,125.3],[-29,125.7],[-6.3,124.4],[6.8,121.7],[18.6,116.8],[40,106.8],[46,101.1],[44.6,99.1],[12,98.85],[-17,99],[-45.9,99.65]]],
  right:[
   [[-101.6,103],[-98,107.8],[-86,115.5],[-72.5,122.4],[-64,124.7],[-59.9,123.8],[-60.6,118],[-63,103.6],[-65,100.6],[-95,100.97]],
   [[-55.5,101],[-53.9,110],[-51.2,124.5],[-46.8,126],[-27,126.5],[-3,125],[8,121.6],[22,115.4],[43,105.8],[47,100.9],[44.5,99.15],[-8,98.9],[-50,99.6]]],
  dash:[.63,.028,.018],style:[.056,.99]
 },
 s15:{
  native:true,
  front:[[0,85.5],[24,84.1],[45,81],[60,75.7],[64,71.8],[63,59],[59.5,42],[55,25.6],[51,22.4],[45,22.1],[30,23.5],[15,24.5],[0,24.8]],
  back:[[0,-155.6],[24,-155],[44,-153],[51.6,-151],[53.9,-146.5],[54.1,-134],[53.7,-121],[52.5,-101],[49,-90.5],[45,-88],[27,-88.2],[0,-89.2]],
  f:[25,125.9,-.539,-.00096,.00172,.000004],r:[88,127,-.286,-.00132,.00145,0],
  left:[
   [[-95.6,101.7],[-92.4,107.5],[-82.5,113],[-70,117.1],[-57,119.9],[-53.5,119.9],[-52.6,115],[-49.85,96.2],[-52,94.7],[-68,95.7],[-80,97.1],[-93.5,99.8]],
   [[-45.9,120],[-36,121.2],[-12,121.5],[2,120.5],[12,117],[27,108.2],[41,98.2],[46,92],[43,89.5],[17,90.8],[-19,92.45],[-42.5,94.25]]],
  dash:[.593,.025,.014],style:[.055,1.02]
 },
 ae86:{
  native:true,
  front:[[0,75.2],[20,74.6],[39,72.9],[54,70.6],[61.1,68.8],[62.7,66.1],[59.1,48],[52.15,20],[49.1,11.8],[45.9,9.5],[36,9.6],[21,10],[0,10.25]],
  back:[[0,-175],[29,-174.4],[43.2,-173.6],[45.5,-172.2],[44.7,-157],[41.4,-122],[40.6,-119.1],[28,-119],[0,-120.3]],
  f:[9,128,-.341,-.00134,.00152,.000003],r:[120,122,-.33,-.00089,.00163,0],
  left:[
   [[-154,94.4],[-146,98.8],[-121,109.7],[-96,118.7],[-79,122.4],[-69,122.3],[-67,119],[-65.9,95],[-68.5,91.38],[-96,91.71],[-124,92.1],[-151,92.8]],
   [[-54.3,123.3],[-39,124.1],[-7,124.1],[1.2,122.4],[19,115.4],[38,105.5],[51.8,96.1],[51,93.1],[41,92.15],[4,91.75],[-27,91.56],[-48,91.56],[-51.6,93.3]]],
  right:[
   [[-158,94.2],[-150,98.9],[-127,109],[-103,117.7],[-86,122.2],[-73,122.5],[-71.5,119],[-73,95],[-75,91.35],[-99,91.55],[-127,92.02],[-154,92.69]],
   [[-54.8,123.1],[-41,123.9],[-13,124],[-3,122.1],[18,113.8],[36,103.2],[46.9,95.3],[46,92.8],[36,92.05],[4,91.56],[-27,91.45],[-51,91.41],[-56.2,93.1]]],
  dash:[.57,.026,.018],style:[.075,.88]
 },
 sx180:{
  front:[[0,56.7],[16,55.8],[38,53.8],[54,51],[60.8,49],[62.5,46],[60.6,36],[55.6,15],[50.2,-.9],[47.6,-3.2],[36,-3.55],[16,-4.1],[0,-4.25]],
  back:[[0,-178],[28,-177.4],[44,-176],[48.1,-174],[47.6,-158],[43.4,-124],[41.9,-116.7],[39,-116.1],[24,-117.1],[12,-117.7],[0,-117.9]],
  f:[-5,125.5,-.4,-.00115,.00209,.000004],r:[112,121.2,-.331,-.00101,.00198,0],
  left:[
   [[-158,94.2],[-149,97],[-126,103.1],[-104,109.1],[-97,110.4],[-94.2,108.6],[-93.6,95.5],[-96.6,93.25],[-122,93.3],[-149,93.3]],
   [[-67.6,118.4],[-65,120],[-47,121.5],[-27,121.4],[-14.3,119.4],[2,113],[24,103.1],[36.9,95.4],[36.7,91.8],[7,91],[-26,91.15],[-53.6,91.5],[-59.5,93.2]]],
  dash:[.611,.025,.016],style:[.07,.94]
 },
 s2000:{
  // AP1 with the roof stowed and both doors' windows lowered.
  front:[[0,46.6],[17,45.6],[35,43.2],[48,39.6],[55.6,35.6],[57.8,31.8],[57.2,25],[54.1,14.2],[51.8,8.5],[49.1,2.4],[46.7,-2.1],[44.5,-3.6],[37,-3.35],[28,-2.65],[15,-1.85],[0,-1.37]],
  f:[0,125.65,-.565,-.00024,.00232,.000042],
  dash:[.559,.019,.025],style:[.077,.79]
 }
};


function windowLoops(cfg){
 if(cfg.loops)return cfg.loops;
 const loops=[];
 function trace(points,k,s=0){
  const curve=new THREE.CatmullRomCurve3(points.map(([a,b])=>new THREE.Vector3(a,b,0)),true,'centripetal');
  const poly=curve.getSpacedPoints(k<2?152:104).slice(0,-1).map(p=>[p.x,p.y]);
  if(k<2){
   // Pair the samples as well as the control points. Keep the two centre points fixed.
   for(let j=1;j<poly.length/2;j++)poly[poly.length-j]=[-poly[j][0],poly[j][1]];
   poly[0][0]=poly[poly.length/2][0]=0;
  }
  loops.push({poly,k,s});
 }
 for(const [k,path] of [cfg.front,cfg.back].entries())if(path){
  const ring=path.concat(path.slice(1,-1).reverse().map(([x,z])=>[-x,z]));
  trace(ring,k);
 }
 if(cfg.left)for(const s of [1,-1]){
  const side=s<0&&cfg.right?cfg.right:cfg.left;
  if(side.length===2&&cfg===glazing.rx7)trace(side[s>0?0:1],3,s);
  else side.forEach((path,j)=>trace(path,j+2,s));
 }
 return cfg.loops=loops;
}
// Native glazing. The same coverage and depth tests drive the body and the clear coat.
// Plan projection remains single-valued even at the shallow bottom edge of a liftback.
const glassAtlasCache=new Map();
function glassAtlas(cfg){
 if(glassAtlasCache.has(cfg))return glassAtlasCache.get(cfg);
 const c=document.createElement('canvas'),W=1024,H=1024;
 c.width=W;c.height=H;
 const ctx=c.getContext('2d',{willReadFrequently:true}),pixels=new Uint8Array(W*H*4);
 // Red and green hold separate apertures, blue and alpha the corresponding rubber.
 // Top view on left. Right column has separate +X / -X elevations.
 for(const {k,s,poly} of windowLoops(cfg)){
  const side=k>=2,scale=side?2:3;
  const px=(a,b)=>side?[512+2*(a+180),(s>0?0:512)+2*(b-65)]:[246+3*a,560+3*b];
  const points=poly.map(q=>px(...q)),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x=Math.floor(Math.min(...xs))-9,y=Math.floor(Math.min(...ys))-9,
   w=Math.ceil(Math.max(...xs))-x+10,h=Math.ceil(Math.max(...ys))-y+10;
  ctx.clearRect(x,y,w,h);ctx.beginPath();
  points.forEach(([a,b],n)=>n?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();
  ctx.fillStyle=ctx.strokeStyle='#fff';ctx.fill();ctx.lineJoin='round';
  const inner=ctx.getImageData(x,y,w,h).data;
  ctx.lineWidth=2*scale*(side?.32:k===0?.85:.57);ctx.stroke();
  const outer=ctx.getImageData(x,y,w,h).data;
  // Reserve the low end of the rim channel for restoring baked grey paint.
  ctx.lineWidth=2*scale*(side?2.75:2.1);ctx.stroke();
  const surround=ctx.getImageData(x,y,w,h).data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const off=4*((j+y)*W+x+i)+(k%2),src=(j*w+i)*4+3;
   pixels[off]=Math.max(pixels[off],inner[src]);
   pixels[off+2]=Math.max(pixels[off+2],outer[src],Math.round(.22*surround[src]));
  }
 }
 const tex=new THREE.DataTexture(pixels,W,H);
 tex.minFilter=tex.magFilter=THREE.LinearFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
 glassAtlasCache.set(cfg,tex);return tex;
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

const MN146_PROFILES=[
 {id:'p930',ps:CREW_POWER185.p930,color:'#682338',rim:'#c4a26b',accel:8.6,brake:9.6,grip:1.13,lane:1,gap:112},
 {id:'rx7',ps:CREW_POWER185.rx7,color:'#254b90',rim:'#bd995d',accel:8.0,brake:9.3,grip:1.12,lane:3,gap:87},
 {id:'supra',ps:CREW_POWER185.supra,color:'#bcc4ca',rim:'#686c74',accel:7.8,brake:9.6,grip:1.10,lane:0,gap:62},
 {id:'r34',ps:CREW_POWER185.r34,color:'#393f49',rim:'#9fa5ad',accel:8.2,brake:10.1,grip:1.16,lane:4,gap:36}
];

// Original 3D interpretations of period BBS LM, VOLK TE37, WORK Meister S1
// and SSR Professor SP1. References: bbs-japan.co.jp/en/products/1142/,
// rayswheels.co.jp/en/products/brand/detail/115, work-wheels.co.jp/en/search/detail/57/,
// ssr-wheels.com/sp1/. No external wheel model or product texture.
const MN_WHEEL158={
 mn_bbs_lm:{name:'BBS LM',color:'#c6a45e',kind:'lm',bolt:20,deep:.043,rough:.27},
 mn_volk_te37:{name:'VOLK TE37',color:'#926f49',kind:'te37',bolt:0,deep:.015,rough:.32},
 mn_work_meister_s1:{name:'WORK Meister S1',color:'#c5c6c7',kind:'meister',bolt:36,deep:.054,rough:.22},
 mn_ssr_sp1:{name:'SSR Professor SP1',color:'#747b85',kind:'sp1',bolt:30,deep:.040,rough:.24}
};
const MN_CREW_WHEEL158={p930:'mn_bbs_lm',rx7:'mn_volk_te37',supra:'mn_work_meister_s1',r34:'mn_ssr_sp1'};
function mnRimSpec158(id){return Object.prototype.hasOwnProperty.call(MN_WHEEL158,id)?MN_WHEEL158[id]:null}
function mnRimUnlocked158(id,profile){return !mnRimSpec158(id)||profile?.midnight146===true}
function mnRimLugs158(d){return d.id==='ae86'||d.id==='s13'||d.id==='sx180'||d.id==='180sx'?4:5}
const MN_RIM_CACHE158=new Map(),MN_RIM_ATLAS159=new Map();let MN_MACHINED159=null;
// Four genuine wheel construction styles, six (at most seven) merged
// material passes. UVs are retained for fine machining and one label atlas.
function mnRimMerge158(list){
 const T=THREE,pos=[],normal=[],uv=[],idx=[];let off=0;
 for(const g of list){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,a=g.index?.array;
  for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));normal.push(n.getX(i),n.getY(i),n.getZ(i));uv.push(u?u.getX(i):Math.atan2(p.getZ(i),p.getX(i))/(2*Math.PI)+.5,u?u.getY(i):Math.hypot(p.getX(i),p.getZ(i))/.30)}
  if(a)for(const v of a)idx.push(v+off);else for(let i=0;i<p.count;i++)idx.push(i+off);
  off+=p.count;g.dispose()
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeBoundingSphere();return g
}
// Very fine concentric machining texture, only in roughness (no painted
// metallic stripes). Shared by all wheels, tiled along the turned profile.
function mnMachined159(){
 if(MN_MACHINED159)return MN_MACHINED159;
 const T=THREE,w=32,h=128,a=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=Math.round(200+24*Math.sin(y*Math.PI*.71)+9*Math.sin(y*2.35)+(Math.sin(x*92.1+y*17.82)*.5)*12),i=(y*w+x)*4;a[i]=a[i+1]=a[i+2]=q;a[i+3]=255}
 const tex=new T.DataTexture(a,w,h,T.RGBAFormat,T.UnsignedByteType);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;return MN_MACHINED159=tex
}
function mnAtlas159(style){
 if(MN_RIM_ATLAS159.has(style))return MN_RIM_ATLAS159.get(style);
 const T=THREE,s=mnRimSpec158(style),cv=typeof mkCanvas==='function'?mkCanvas(512,256):Object.assign(document.createElement('canvas'),{width:512,height:256}),c=cv.getContext('2d');
 c.clearRect(0,0,512,256);c.textAlign='center';c.textBaseline='middle';
 const brand={lm:'BBS',te37:'RAYS',meister:'WORK',sp1:'SSR'}[s.kind],model={lm:'LM',te37:'VOLK RACING',meister:'MEISTER S1',sp1:'PROFESSOR SP1'}[s.kind];
 const capColor=s.kind==='lm'?'#f4cb70':s.kind==='meister'?'#dcdfe5':'#e6e9ed';
 // Hand drawn condensed motorsport lettering, independent of system
 // fonts. Atlas proportions are fitted to their actual physical label UVs.
 const font={A:[[0,16,5,0,10,16],[2,11,8,11]],B:[[0,16,0,0,6,0,10,3,10,6,6,8,0,8],[6,8,10,11,10,14,6,16,0,16]],C:[[10,1,3,0,0,4,0,12,3,16,10,15]],D:[[0,16,0,0,6,0,10,4,10,12,6,16,0,16]],E:[[10,0,0,0,0,16,10,16],[0,8,8,8]],F:[[0,16,0,0,10,0],[0,8,8,8]],G:[[10,1,3,0,0,4,0,12,3,16,10,15,10,9,5,9]],H:[[0,0,0,16],[10,0,10,16],[0,8,10,8]],I:[[1,0,9,0],[5,0,5,16],[1,16,9,16]],J:[[10,0,10,12,7,16,3,16,0,12]],K:[[0,0,0,16],[10,0,0,9,10,16]],L:[[0,0,0,16,10,16]],M:[[0,16,0,0,5,10,10,0,10,16]],N:[[0,16,0,0,10,16,10,0]],O:[[3,0,7,0,10,3,10,13,7,16,3,16,0,13,0,3,3,0]],P:[[0,16,0,0,7,0,10,3,10,6,7,9,0,9]],R:[[0,16,0,0,7,0,10,3,10,6,7,9,0,9],[6,9,10,16]],S:[[10,1,3,0,0,3,0,6,3,8,7,9,10,12,10,14,7,16,0,15]],T:[[0,0,10,0],[5,0,5,16]],U:[[0,0,0,12,3,16,7,16,10,12,10,0]],V:[[0,0,5,16,10,0]],W:[[0,0,2,16,5,7,8,16,10,0]],Y:[[0,0,5,8,10,0],[5,8,5,16]],E:[[10,0,0,0,0,16,10,16],[0,8,8,8]],'1':[[2,4,5,0,5,16],[1,16,9,16]],'3':[[0,0,9,0,10,4,6,8,10,10,10,14,7,16,0,16]],'7':[[0,0,10,0,4,16]],'.':[[5,15,5,16]],'/':[[0,16,10,0]],'•':[[5,8,5,8.2]],'-':[[1,8,9,8]]};
 function title(txt,cy,h,fill,max=460,weight=4){const chars=[...txt.toUpperCase()],units=chars.reduce((n,k)=>n+(k===' '?6:13),0)-3,dx=max/Math.max(1,units),dy=h/16;let x=(512-max)*.5;
  c.strokeStyle=fill;c.lineWidth=weight;c.lineCap='round';c.lineJoin='round';
  for(const k of chars){for(const path of font[k]||[]){c.beginPath();for(let i=0;i<path.length;i+=2){const px=x+path[i]*dx,py=cy-h*.5+path[i+1]*dy;if(i)c.lineTo(px,py);else c.moveTo(px,py)}c.stroke()}x+=(k===' '?6:13)*dx}
 }
 title(brand,39,49,capColor,420,9);title(model,80,14,capColor,360,3);
 const side=s.kind==='meister'?'#234b83':s.kind==='sp1'?'#d9e3eb':s.kind==='te37'?'#26303b':'#dfbb66';
 title(s.kind==='te37'?'VOLK':s.kind==='meister'?'WORK':s.kind==='sp1'?'SSR':'BBS LM',119,31,side,440,6);
 title(s.kind==='te37'?'RAYS':s.kind==='meister'?'MEISTER S1':s.kind==='sp1'?'SP1':'LE MANS',150,13,side,310,3);
 title('MID NIGHT / LIMITED SERIES',199,25,s.kind==='te37'?'#303b42':'#34404a',468,4);title('JAPAN / MOTORSPORT',228,12,s.kind==='te37'?'#303b42':'#34404a',420,3);
 const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=4;t.needsUpdate=true;MN_RIM_ATLAS159.set(style,t);return t
}
function mnRimGeometry158(style,R,hw,lugs,distant163=false){
 const T=THREE,s=mnRimSpec158(style);if(!s)return null;
 const key=[style,R.toFixed(5),hw.toFixed(5),lugs,distant163?1:0].join(':');if(MN_RIM_CACHE158.has(key))return MN_RIM_CACHE158.get(key);
 const tau=2*Math.PI,rr=R-.105,yLip=hw*.96,deep=Math.min(s.deep,hw*.6),faceY=yLip-deep,
 hubY=faceY-(s.kind==='te37'?.037:s.kind==='meister'?.023:s.kind==='sp1'?.020:.012);
 const face=[],lip=[],barrel=[],bright=[],dark=[],marks=[];
 const lathe=(pts,arr,segments=56,dx=0,dz=0)=>{const g=new T.LatheGeometry(pts.map(v=>new T.Vector2(v[0],v[1])),distant163?Math.max(8,Math.ceil(segments*.53)):segments);if(dx||dz)g.translate(dx,0,dz);arr.push(g)};
 const cyl=(r,h,x,y,z,arr,n=10,r2=r)=>{const g=new T.CylinderGeometry(r,r2,h,n,1);g.translate(x,y,z);arr.push(g)};
 // Full inner barrel, tyre bead and outer step remain at immutable original
 // radius & width. Forged TE37 is one piece; all other models have actual
 // separate outer lip and retaining ring, with visibly different finishes.
 lathe([[rr-.008,-hw*.95],[rr,-hw*.94],[rr,yLip-.018],[rr-.006,yLip-.019],[rr-.011,-hw*.89],[rr-.008,-hw*.95]],s.kind==='te37'?face:barrel,48);
 if(s.kind==='te37'){
  lathe([[rr-.012,yLip-.021],[rr-.006,yLip-.018],[rr-.002,yLip-.006],[rr,yLip],[rr-.003,yLip+.004],[rr-.009,yLip+.004],[rr-.014,yLip-.001],[rr-.018,faceY+.001],[rr-.023,faceY-.003],[rr-.025,faceY-.011],[rr-.012,yLip-.021]],face,56)
 }else{
  // Distinct polished turned contours: proud flange, machined slot,
  // rounded or square step, deep tapered trough, real seat for bolts.
  const ledge=s.kind==='meister'?.010:s.kind==='sp1'?.013:.008;
  lathe([[rr-.011,yLip-.019],[rr-.003,yLip-.010],[rr,yLip],[rr-.002,yLip+.004],[rr-.007,yLip+.006],[rr-.010,yLip+.004],[rr-.013,yLip+.001],[rr-.013,yLip-.002],[rr-.016,yLip-.005],[rr-.018,yLip-.007],[rr-.018,yLip-.010],[rr-.021,yLip-.014],[rr-.023,faceY+ledge],[rr-.025,faceY+.006],[rr-.032,faceY+.002],[rr-.035,faceY-.004],[rr-.011,yLip-.019]],lip,48);
  // BBS LM has a gold disk assembly band; Meister and Professor use
  // exposed polished fasteners at the actual joint of their three pieces.
  lathe([[rr-.038,faceY-.005],[rr-.021,faceY-.005],[rr-.021,faceY+.003],[rr-.025,faceY+.006],[rr-.035,faceY+.005],[rr-.038,faceY+.001],[rr-.038,faceY-.005]],s.kind==='lm'?face:s.kind==='sp1'?barrel:lip,48);
  lathe([[rr-.032,faceY+.003],[rr-.030,faceY+.006]],bright,48)
 }
 const hubR=rr*(s.kind==='lm'?.31:s.kind==='te37'?.32:s.kind==='meister'?.35:.34),capR=rr*.118,lugR=hubR*.64,lugHole=Math.min(.0095,rr*.044);
 // Actual cut-out lug bores and central cap opening, with bevelled edges.
 // A thin disk with through openings (not dark dots painted onto a disc).
 const shape=new T.Shape();shape.absarc(0,0,hubR,0,tau,false);
 const addHole=(x,z,r)=>{const h=new T.Path();h.absarc(x,-z,r,0,tau,true);shape.holes.push(h)};
 addHole(0,0,capR*.93);
 for(let i=0;i<lugs;i++){const a=(i+.5)*tau/lugs;addHole(Math.cos(a)*lugR,Math.sin(a)*lugR,lugHole)}
 const disk=new T.ExtrudeGeometry(shape,{depth:.012,bevelEnabled:true,bevelThickness:.0013,bevelSize:.0011,bevelSegments:1,curveSegments:distant163?6:10,steps:1});disk.rotateX(-Math.PI/2);disk.translate(0,hubY-.009,0);face.push(disk);
 // Distinct sculpted concavity, wide root fillets, chamfered sides and
 // broad central forging ridge; actual open air between spokes.
 const rise=q=>{const t=Math.max(0,Math.min(1,(q-.25)/.66));return hubY+(faceY-hubY)*(s.kind==='te37'?t*t:s.kind==='meister'?(t*t*(3-2*t)):t)+.004};
 function spoke(angle,start,end,widths,bend,curve=0){
  const pos=[],ix=[],steps=distant163?(s.kind==='lm'?2:3):s.kind==='lm'?3:5,section=8;
  for(let j=0;j<=steps;j++){const t=j/steps,q=start+(end-start)*t,r=rr*q,a=angle+bend*t,x=Math.cos(a),z=Math.sin(a),w=rr*(t<.5?widths[0]+(widths[1]-widths[0])*2*t:widths[1]+(widths[2]-widths[1])*(2*t-1));
   const oy=rise(q)+curve*Math.sin(Math.PI*t)-.008*Math.pow(1-t,5),th=s.kind==='lm'?.010:s.kind==='te37'?.017:.015,bevel=s.kind==='sp1'?.72:.58,top=s.kind==='lm'?.0025:s.kind==='meister'?.007:.005;
   for(const [u,v] of [[-1,-th],[-1,-.002],[-.83,.002],[-bevel,top],[bevel,top],[.83,.002],[1,-.002],[1,-th]])pos.push(r*x-z*w*u,oy+v,r*z+x*w*u);
   if(j)for(let k=0;k<section;k++){const a=(j-1)*section+k,b=(j-1)*section+(k+1)%section;ix.push(a,b,a+section,b,b+section,a+section)}
  }
  for(let k=1;k<section-1;k++){ix.push(0,k+1,k);const a=steps*section;ix.push(a,a+k,a+k+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();face.push(g)
 }
 if(s.kind==='lm'){
  for(let i=0;i<10;i++){const a=i*tau/10;spoke(a,.25,.49,[.070,.058,.050],0,.001);for(const q of [-1,1])spoke(a,.39,.91,[.049,.042,.037],q*.228,.001)}
 }else if(s.kind==='te37'){
  for(let i=0;i<6;i++)spoke(i*tau/6,.27,.94,[.151,.123,.142],.006,.003)
 }else if(s.kind==='meister'){
  for(let i=0;i<5;i++)spoke(i*tau/5,.30,.88,[.175,.166,.133],.012,.004)
 }else{
  for(let i=0;i<5;i++)spoke(i*tau/5,.30,.90,[.165,.111,.135],-.004,.001)
 }
 // Lug pockets really continue below the centre face, with a machined
 // bevel and dark internal wall. Hex lug heads sit down inside the bores.
 for(let i=0;i<lugs;i++){const a=(i+.5)*tau/lugs,x=Math.cos(a)*lugR,z=Math.sin(a)*lugR;
  lathe([[lugHole+.001,hubY+.002],[lugHole,hubY+.001],[lugHole-.001,hubY-.004],[lugHole-.003,hubY-.010],[.001,hubY-.010]],dark,12,x,z);
  cyl(lugHole*.61,.007,x,hubY-.003,z,bright,6,lugHole*.68);
  cyl(lugHole*.31,.001,x,hubY+.001,z,dark,8)
 }
 const capTop=hubY+.015;
 lathe([[capR*.91,hubY-.005],[capR+.001,hubY-.003],[capR+.001,hubY+.010],[capR*.94,capTop],[.001,capTop]],dark,28);
 lathe([[capR-.001,hubY+.010],[capR+.002,hubY+.010],[capR+.002,hubY+.013],[capR-.001,hubY+.013]],bright,28);
 // Real flanged hex-head pierce bolts, each with a bevelled head and socket.
 // Gold BBS disk receives dark bolts, polished Work gets silver heads with
 // dark socket recess; graphite SSR uses silver fasteners against its barrel.
 function pierce(x,y,z){
  if(distant163){lathe([[0,y+.0025],[.0031,y+.0025]],s.kind==='lm'?dark:bright,6,x,z);return}
  const p=[],ix=[],n=6;
  for(const [r,h] of [[.0037,0],[.0031,.0033],[.00120,.0033],[.00120,.0018]])for(let k=0;k<n;k++){const a=k*tau/n;p.push(x+r*Math.cos(a),y+h,z+r*Math.sin(a))}
  for(let j=0;j<3;j++)for(let k=0;k<n;k++){const a=j*n+k,b=j*n+(k+1)%n;ix.push(a,b,a+n,b,b+n,a+n)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();(s.kind==='lm'?dark:bright).push(g);
  const c=[],ci=[];for(let k=0;k<n;k++){const a=k*tau/n;c.push(x+.0012*Math.cos(a),y+.00185,z+.0012*Math.sin(a))}for(let k=1;k<n-1;k++)ci.push(0,k+1,k);
  const floor=new T.BufferGeometry();floor.setAttribute('position',new T.Float32BufferAttribute(c,3));floor.setIndex(ci);floor.computeVertexNormals();dark.push(floor);if(s.kind!=='lm')lathe([[.0037,y+.0005],[.0042,y+.0005]],dark,6,x,z)
 }
 for(let i=0;i<s.bolt;i++){const a=(i+.5)*tau/s.bolt,r=rr-.029;pierce(Math.cos(a)*r,faceY+.005,Math.sin(a)*r)}
 // Brass threaded valve with black rubber foot and polished cap.
 cyl(.0035,.004,rr*.865,yLip-.014,0,dark,10);cyl(.0021,.011,rr*.865,yLip-.007,0,bright,10);cyl(.0030,.004,rr*.865,yLip+.0004,0,dark,8);
 // A compact transparent atlas mapped onto the cap, actual spoke face,
 // and a curved machined lip arc. No floating label plates or embossed
 // text made from hundreds of tiny geometry blocks.
 const labelGrid=(nu,nv,fn,region)=>{const pos=[],uv=[],ix=[];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=fn(u,v);pos.push(...p);uv.push(region[0]+(region[2]-region[0])*u,1-(region[3]+(region[1]-region[3])*v))}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i;ix.push(k,k+1,k+nu+1,k+1,k+nu+2,k+nu+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();marks.push(g)
 };
 const faceGeo=mnRimMerge158(face),probeMat=new T.MeshBasicMaterial({side:T.DoubleSide}),probe=new T.Mesh(faceGeo,probeMat),ray=new T.Raycaster();probe.updateMatrixWorld(true);
 const capW=capR*1.72,capH=capR*1.00;
 labelGrid(1,1,(u,v)=>[-(v-.5)*capH,capTop+.0008,-(u-.5)*capW],[.0,0,1,.383]);
 if(s.kind!=='lm'){
  // Project the marking onto the very triangles of the sculpted spoke, not
  // its mathematical centreline approximation. The logo never floats or
  // clips into a chamfer, even with different axle radii.
  const ang=.006,ca=Math.cos(ang),sa=Math.sin(ang),q0=.48,q1=.80,half=rr*(s.kind==='meister'?.080:.067);
  labelGrid(8,3,(u,v)=>{const q=q0+(q1-q0)*u,r=q*rr,w=(v-.5)*half*2,x=r*ca-w*sa,z=r*sa+w*ca;
   ray.set(new T.Vector3(x,hw+.2,z),new T.Vector3(0,-1,0));const h=ray.intersectObject(probe,false)[0];
   return[x,(h?h.point.y:rise(q)+.007)+.00085,z]},[0,.398,1,.625])
 }
 probeMat.dispose();
 // Tiny engraving follows actual outer flange profile; texture only letters.
 const mr=rr-.0085,mh=.006,labelAngle=.70;
 labelGrid(12,1,(u,v)=>{const a=Math.PI*.24+(u-.5)*labelAngle,r=mr+(v-.5)*mh;
  const d=rr-r,h=s.kind==='te37'?(d<=.009?.004:.004-(d-.009)):(d<=.007?.006:d<=.010?.006-(d-.007)*.667:.004-(d-.010));return[Math.cos(a)*r,yLip+h+.0008,Math.sin(a)*r]},[0,.685,1,.94]);
 const parts=[['face',faceGeo],...(lip.length?[['lip',mnRimMerge158(lip)]]:[]),...(barrel.length?[['barrel',mnRimMerge158(barrel)]]:[]),['bright',mnRimMerge158(bright)],['dark',mnRimMerge158(dark)],['marks',mnRimMerge158(marks)]];
 const result={parts,hubY,rotorY:hubY-.052,rr,lugCount:lugs,spokeCount:s.kind==='lm'?10:s.kind==='te37'?6:5,bolts:s.bolt,triangles:parts.reduce((n,[k,g])=>n+g.index.count/3,0)};
 if(MN_RIM_CACHE158.size>40)MN_RIM_CACHE158.delete(MN_RIM_CACHE158.keys().next().value);
 MN_RIM_CACHE158.set(key,result);return result
}
function mnRimBuild158(parent,style,R,hw,lugs,color,env,faceMat=null){
 const T=THREE,s=mnRimSpec158(style),g=mnRimGeometry158(style,R,hw,lugs);if(!s||!g)return null;
 const linear=x=>new T.Color(x).convertSRGBToLinear(),mat=(x,r,m)=>new T.MeshPhysicalMaterial({color:linear(x),roughness:r,metalness:m,envMap:env,envMapIntensity:1.55,clearcoat:.32,clearcoatRoughness:.16,side:T.DoubleSide});
 const f=faceMat||mat(color||s.color,s.rough,.82);f.roughness=s.rough;f.metalness=s.kind==='te37'?.70:.84;f.clearcoat=s.kind==='te37'?.29:.48;f.clearcoatRoughness=.19;f.side=T.DoubleSide;
 const machined=mnMachined159(),polish=mat('#d6dde3',.18,.95);polish.roughnessMap=machined;
 const label=new T.MeshStandardMaterial({map:mnAtlas159(style),color:0xffffff,roughness:.43,metalness:.12,transparent:true,alphaTest:.1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:T.DoubleSide});
 const materials={face:f,lip:polish,barrel:mat(s.kind==='sp1'?'#343a41':'#707982',.29,.82),bright:mat('#b9c3cb',.23,.89),dark:mat('#252930',.41,.56),marks:label};
 materials.bright.roughnessMap=machined;
 const group=new T.Group();group.name='Mid Night '+s.name+' · forged rim';group.userData.mnRim158={style,R,hw,lugs,spokes:g.spokeCount,bolts:g.bolts,triangles:g.triangles};
 parent.add(group);
 for(const [k,geo] of g.parts){const m=new T.Mesh(geo,materials[k]);m.name=s.name+' '+k;m.castShadow=k!=='marks';m.receiveShadow=true;if(k==='marks')m.renderOrder=5;group.add(m)}
 return {group,rimMat:f,rotorY:g.rotorY,triangles:g.triangles}
}
// Exact NPC source tyre/rotor/caliper geometry stays intact. The original
// wheel build emitted seven rotating meshes in stable order (tyre, barrel,
// cap, spokes, drilled rotor holes, rim hardware, rotor). Keep the original
// tyre, drilled holes and rotor visible; retain old rim provenance inactive.
function mnInstallCrewWheels158(groups,wheels,p,env){
 const T=THREE,style=MN_CREW_WHEEL158[p.id],spec=mnRimSpec158(style),delta=[0,0];if(!spec)return delta;
 for(let i=0;i<wheels.length;i++)for(let lod=0;lod<2;lod++){
  const group=groups['s'+i][lod],parts=group.children.filter(m=>m.isMesh&&m.geometry?.attributes.position);
  if(parts.length!==7)throw Error('Mid Night wheel source layout '+p.id+':'+i+':'+parts.length);
  const tire=parts[0],rotor=parts[6];tire.geometry.computeBoundingBox();const b=tire.geometry.boundingBox,
   R=Math.max(Math.abs(b.min.x),Math.abs(b.max.x),Math.abs(b.min.z),Math.abs(b.max.z)),hw=Math.max(Math.abs(b.min.y),Math.abs(b.max.y));
  const mount=new T.Group();mount.name='Mid Night wheel face';if(tire.matrixAutoUpdate)tire.updateMatrix();mount.matrix.copy(tire.matrix);mount.matrixAutoUpdate=false;group.add(mount);
  const rim=mnRimBuild158(mount,style,R,hw,mnRimLugs158({id:p.id}),spec.color,env);
  if(!rim)throw Error('Mid Night wheel generation failed');
  for(const old of [parts[1],parts[2],parts[3],parts[5]]){old.visible=false;old.userData.mnOldRim158=true;delta[lod]-=(old.geometry.index?.count||old.geometry.attributes.position.count)/3}
  tire.userData.mnTire158=true;rotor.userData.mnRotor158=true;parts[4].userData.mnBrakeHoles158=true;delta[lod]+=rim.triangles;
  if(lod===1){const label=rim.group.children.find(m=>m.name.endsWith(' marks'));if(label){label.visible=false;delta[lod]-=(label.geometry.index?.count||0)/3}}
  wheels[i].mnRimStyle158=style;wheels[i].mnRimRadius158=R;wheels[i].mnRimWidth158=hw*2;
 }
 return delta
}

function mnArray153(b,T){if(typeof b!=='string'){const bytes=b.slice();return new T(bytes.buffer)}const x=atob(b),a=new Uint8Array(x.length);for(let i=0;i<x.length;i++)a[i]=x.charCodeAt(i);return new T(a.buffer)}
// Lossless byte-plane and signed delta codecs; NPC files only.
// Exact original integer/float bit patterns after decoding.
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

// Production binary transport strips base64 overhead; byte streams are unchanged.
function mnParse156(raw){
 if(raw[0]!==77||raw[1]!==78||raw[2]!==49||raw[3]!==53||raw[4]!==54)return JSON.parse(new TextDecoder().decode(raw));
 if(raw.length<12)throw Error('NPC binary header');
 const n=new DataView(raw.buffer,raw.byteOffset,raw.byteLength).getUint32(8,true),base=12+n;
 if(n===0||base>raw.length)throw Error('NPC binary metadata');
 const model=JSON.parse(new TextDecoder().decode(raw.subarray(12,base)));
 const pull=ref=>{if(!Array.isArray(ref)||ref.length!==2||!ref.every(Number.isSafeInteger)||ref[0]<0||ref[1]<0||base+ref[0]+ref[1]>raw.length)throw Error('NPC binary extent');return raw.subarray(base+ref[0],base+ref[0]+ref[1])};
 for(const lod of [model.near,model.far])for(const q of lod){if(q.i)q.i=pull(q.i);if(Array.isArray(q.instances))q.instances=pull(q.instances);if(Array.isArray(q.instanceColor))q.instanceColor=pull(q.instanceColor);for(const attr of Object.values(q.a||{}))if(attr[2])attr[2]=pull(attr[2])}
 for(const q of model.textures)if(Array.isArray(q.data))q.data=pull(q.data);
 return model
}
function mnTextureSettings156(t,q){
 if(!t)return null;
 for(const k of ['flipY','encoding','wrapS','wrapT','rotation','minFilter','magFilter','generateMipmaps','anisotropy','premultiplyAlpha','unpackAlignment','matrixAutoUpdate'])if(q[k]!==undefined)t[k]=q[k];
 if(q.repeat)t.repeat.fromArray(q.repeat);if(q.offset)t.offset.fromArray(q.offset);if(q.center)t.center.fromArray(q.center);if(q.matrix)t.matrix.fromArray(q.matrix);
 t.needsUpdate=true;return t
}
async function mnTexture153(q,id){
 if(q.source?.startsWith('source:')){const a=glbAssets[id];return mnTextureSettings156(a.map.clone(),q)}
 if(q.source?.startsWith('porsche:')){const [,name,k]=q.source.split(':');const m=porscheSource148.find(o=>o.name===name);if(!m?.material?.[k])throw Error('Missing Porsche material '+name);return mnTextureSettings156(m.material[k].clone(),q)}
 if(q.special==='opening')return glassAtlas(glazing[id]);
 if(q.special==='fracture')return glassTexture93();
 if(q.special==='facet')return glassFacetTexture96();
 let t;
 if(q.png){const im=await new Promise((ok,no)=>{const a=new Image();a.onload=()=>ok(a);a.onerror=no;a.src='data:image/png;base64,'+q.png});t=new THREE.Texture(im)}
 else if(q.data)t=new THREE.DataTexture(mnArray153(q.data,Uint8Array),q.w,q.h,q.format,q.type);
 else return null;
 return mnTextureSettings156(t,q);
}
// V171 — actual luminous optical surfaces. No camera-facing billboards.
// Only the four prepared crew material instances; player and source binaries unchanged.
function mnOpticShader171(q,id){
 let fs=q.fs;if(!fs)return null;
 const oldLamp='outgoingLight+=max(0.,-spec19.z)*(.12+2.6*stop20)*vec3(1.,.008,.003)+(1.-dkShowroom)*(spec19.z>2.?0.:max(0.,spec19.z))*vec3(3.2,3.05,2.77);';
 const oldBody='totalEmissiveRadiance+=vec3(0.49,0.48,0.45)*lampGlowF+vec3(1.05,0.035,0.019)*lampGlowR*(0.16+1.66*uBrake)*winRoof.w+vec3(1.05,0.46,0.04)*lampGlowA;';
 const old930='totalEmissiveRadiance+=diffuseColor.rgb*(.18*pigment153+.12*head153)+vec3(.85,.025,.008)*uPorscheBrake148*stop148+vec3(.80,.87,.90)*head153*hOn153*.68;';
 if(fs.includes(oldLamp)){
  const special=id==='r34'?[
   'float r171=min(length(vec2(abs(loc37.x)-.570,loc37.y-.872)/.099),length(vec2(abs(loc37.x)-.383,loc37.y-.872)/.075));',
   'float ring171=smoothstep(.43,.64,r171)*(1.-smoothstep(.79,.92,r171));',
   'red171*=mix(.48,1.,ring171);',
   'float inner171=1.-smoothstep(.43,.56,length(vec2(abs(loc37.x)-.383,loc37.y-.872)/.075));',
   'float turnRear171=inner171*rear171;',
   'float turnFront171=front171*smoothstep(.50,.54,abs(loc37.x))*(1.-smoothstep(.68,.73,abs(loc37.x)))*smoothstep(.52,.54,loc37.y)*(1.-smoothstep(.61,.64,loc37.y))*clear171;',
   'indicator171=max(turnFront171,turnRear171);',
   'red171*=1.-turnRear171*sideSignal171*.92;',
   'white171*=1.-turnFront171*sideSignal171;'
  ].join('\n'):id==='supra'?[
   'float turnFront171=front171*smoothstep(.53,.56,abs(loc37.x))*(1.-smoothstep(.70,.74,abs(loc37.x)))*smoothstep(.49,.51,loc37.y)*(1.-smoothstep(.58,.61,loc37.y))*clear171;',
   'indicator171=max(amber171,turnFront171);',
   'white171*=1.-turnFront171*sideSignal171;'
  ].join('\n'):'white171*=.23;indicator171=amber171;';
  fs=fs.replace(oldLamp,[
   'float front171=step(1.0,loc37.z),rear171=step(loc37.z,-1.0);',
   'float sideSignal171=mnSignal171*step(0.,loc37.x);',
   'float stop171=clamp(stop20,0.,1.);',
   'float red171=max(0.,-spec19.z)*rear171;',
   'float white171=(spec19.z>2.?0.:max(0.,spec19.z))*front171;',
   'float ratio171=diffuseColor.g/max(.001,diffuseColor.r);',
   'float amber171=smoothstep(.055,.20,diffuseColor.r)*smoothstep(.09,.19,ratio171)*(1.-smoothstep(.50,.75,ratio171))*(1.-smoothstep(.04,.12,diffuseColor.b))*step(abs(spec19.z),.025);',
   'float clear171=smoothstep(.16,.42,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)))*(1.-smoothstep(.14,.46,abs(diffuseColor.r-diffuseColor.b)));',
   'float indicator171=0.;',
   special,
   'float redDrive171=.58*mnHead171+1.55*stop171;',
   'outgoingLight+=red171*redDrive171*vec3(1.0,.012,.004)+white171*mnHead171*vec3(2.35,2.23,2.03);',
   'outgoingLight=mix(outgoingLight,outgoingLight*.38+vec3(1.76,.50,.024),clamp(indicator171*sideSignal171,0.,1.));'
  ].join('\n'));
 }else if(fs.includes(oldBody)){
  fs=fs.replace(oldBody,'totalEmissiveRadiance+=vec3(.10,.096,.088)*lampGlowF*mnHead171+vec3(.40,.010,.004)*lampGlowR*(.20*mnHead171+.75*clamp(uBrake,0.,1.))*winRoof.w+vec3(1.18,.34,.015)*lampGlowA*mnSignal171*step(0.,vOP.x);');
 }else if(fs.includes(old930)){
  fs=fs.replace(old930,[
   'float ratio171=org153.g/max(.001,org153.r);',
   'float amber171=pigment153*smoothstep(.08,.16,ratio171)*(1.-smoothstep(.58,.88,ratio171));',
   'float tail171=rear153*pigment153*(1.-amber171)*smoothstep(.28,.92,vPorscheLampX148);',
   'float tex171=.35+.65*sqrt(clamp(peak153*2.7,0.,1.));',
   'float turn171=amber171*mnSignal171*step(0.,vPorscheLampRest153.x)*max(rear153,step(1.72,vPorscheLampRest153.z));',
   'totalEmissiveRadiance+=vec3(.86,.016,.005)*tail171*tex171*(.64*mnHead171+1.95*clamp(uPorscheBrake148,0.,1.)*stop148);',
   'totalEmissiveRadiance+=vec3(1.60,1.48,1.28)*head153*hOn153*mnHead171*(.44+.56*flutes153);',
   'totalEmissiveRadiance+=vec3(1.72,.47,.02)*turn171*tex171;'
  ].join('\n'));
 }else return null;
 return 'uniform float mnHead171;uniform float mnSignal171;\n'+fs
}
// FD rectangular raised road headlamps fitted to the actual hood position.
// Two small combined real meshes, no billboard; crew only.
function mnPopup171(visual,color,head){
 const T=THREE,pos=[],nor=[],colors=[],ix=[],lp=[],ln=[],lu=[],li=[];
 const bodyCol=new T.Color(color).convertSRGBToLinear(),dark=new T.Color(.014,.019,.025),metal=new T.Color(.40,.44,.49);
 const face=(points,col)=>{
  const o=pos.length/3,vs=points.map(a=>new T.Vector3(...a));let n=new T.Vector3().subVectors(vs[1],vs[0]).cross(new T.Vector3().subVectors(vs[2],vs[0])).normalize();
  for(const p of vs){pos.push(p.x,p.y,p.z);nor.push(n.x,n.y,n.z);colors.push(col.r,col.g,col.b)}for(let i=1;i<points.length-1;i++)ix.push(o,o+i,o+i+1)
 };
 const lens=(cx,cy,z,w,h)=>{
  const o=lp.length/3,N=48;lp.push(cx,cy,z+.010);ln.push(0,0,1);lu.push(.5,.5);
  for(let k=0;k<N;k++){const a=k*Math.PI*2/N,ca=Math.cos(a),sa=Math.sin(a),s=Math.pow(Math.abs(ca)**5+Math.abs(sa)**5,-.2);const u=ca*s,v=sa*s;
   lp.push(cx+u*w*.5,cy+v*h*.5,z);ln.push(u*.055,v*.075,1);lu.push(.5+.5*u,.5+.5*v);
   li.push(o,o+1+k,o+1+((k+1)%N))
  }
 };
 for(const s of [-1,1]){
  const cx=s*.564,x0=cx-.154,x1=cx+.154,z0=1.558,z1=1.878,y0=.677,y1=.808,y2=.907;
  const A=[x0,y0,z1],B=[x1,y0,z1],C=[x1,y2,z1],D=[x0,y2,z1],E=[x0,y1-.022,z0],F=[x1,y1-.022,z0],G=[x1,y1+.007,z0],H=[x0,y1+.007,z0];
  face([D,C,G,H],bodyCol);face([A,D,H,E],dark);face([B,F,G,C],dark);face([E,H,G,F],bodyCol);face([A,B,C,D],dark);
  const cxw=.135,cy=.814,hh=.060,Z=z1+.002;
  face([[cx-cxw-.008,cy-hh-.008,Z],[cx+cxw+.008,cy-hh-.008,Z],[cx+cxw+.008,cy+hh+.008,Z],[cx-cxw-.008,cy+hh+.008,Z]],metal);
  lens(cx,cy,Z+.003,.270,.120);
 }
 const mesh=(p,n,ix,mat,name,uv,col)=>{
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(col)g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.name=name;return m
 };
 const shell=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.34,metalness:.22,envMap:dynEnvRT?.texture||null,envMapIntensity:.85});
 const light=new T.MeshStandardMaterial({color:new T.Color(.47,.52,.56),roughness:.21,metalness:.24,side:T.DoubleSide,envMap:dynEnvRT?.texture||null,envMapIntensity:.9});
 light.onBeforeCompile=sh=>{
  sh.uniforms.mnHead171=head;
  sh.vertexShader='varying vec2 uvFD171;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nuvFD171=uv;');
  sh.fragmentShader='varying vec2 uvFD171;uniform float mnHead171;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',[
    '#include <emissivemap_fragment>',
    'vec2 v=uvFD171-.5;',
    'float flute=.72+.20*sin(uvFD171.x*102.)*sin(uvFD171.x*102.)+.08*sin(uvFD171.y*46.);',
    'float core=.55+.45*(1.-smoothstep(.02,.48,length(v*vec2(.92,1.65))));',
    'totalEmissiveRadiance+=vec3(1.94,1.79,1.52)*mnHead171*flute*core;'
  ].join('\n'));
 };
 light.customProgramCacheKey=()=> 'MN171-FD-raised-fluted-lens';
 const group=new T.Group();group.name='Mid Night RX-7 raised headlamp pair';group.add(mesh(pos,nor,ix,shell,'FD painted hinged lids and reflector frames',null,colors),mesh(lp,ln,li,light,'FD rectangular fluted beam faces',lu));
 visual.bodyG.add(group);visual.mnPopup171=group;return group
}
function mnSetOptics171(v,head=1,brake=0,signal=0){
 if(v?.mnLights171){v.mnLights171.head.value=head;v.mnLights171.signal.value=signal}
 for(const u of v?.mnBrake153||[])u.value=brake;
 if(v?.mnPopup171)v.mnPopup171.visible=head>.5;
}

function mnCoat202(fs,u,m){
 if(!fs||m.isMeshPhysicalMaterial!==true)return fs;
 if(fs.includes('float paintW=')&&fs.includes('float coatWeightDK=')){m.envMapIntensity=1.46;return fs}
 if(fs.includes('float pPaint=')&&fs.includes('uFinish146')){
  // The Porsche's captured native shell predates the shared scan lacquer.
  m.envMapIntensity=1.46;m.ior=1.51;m.reflectivity=.62;
  fs=fs.replace('mix(0.19,0.26,smoothstep(0.05,0.65,bLum))','mix(.215,.272,smoothstep(.055,.71,bLum))')
    .replace('mix(0.18,0.44,smoothstep(0.12,0.55,bSat))+0.32*flakeV','mix(.115,.21,smoothstep(.08,.64,bSat))');
  if(!fs.includes('float coatWeightDK=')){
   u.dkShowroom=finalPass.uniforms.showroom;
   fs=fs.replace('#include <common>','#include <common>\nuniform float dkShowroom;')
     .replace('#include <output_fragment>','float flankWeight22=0.;float coatWeightDK=pPaint;'+lacquerLight+'\n#include <output_fragment>')
     .replace('material.clearcoatRoughness=clamp(mix(mix(material.clearcoatRoughness,0.0525,pGlass),0.45,pTrim),0.0525,1.0);','material.clearcoatRoughness=mix(clamp(mix(mix(material.clearcoatRoughness,0.0525,pGlass),0.45,pTrim),0.0525,1.0),.074,pPaint);');
  }
  return fs;
 }
 if(fs.includes('uKitSatin')&&fs.includes('float coatWeightDK=')){
  m.envMapIntensity=1.46;
  return fs.replace('mix(.212,.267,smoothstep(.055,.71,bLum))','mix(.215,.272,smoothstep(.055,.71,bLum))').replace('clamp(pM,0.14,0.78)','clamp(pM,0.12,0.78)').replace(':.078,0.24,uKitSatin)',':.074,0.24,uKitSatin)');
 }
 return fs;
}
async function mnLoad153(p){
 const res=await fetch('midnight153/'+p.id+'.bin?v=172');if(!res.ok)throw Error('NPC asset '+res.status);
 const a=new Uint8Array(await res.arrayBuffer()),raw=a[0]===31&&a[1]===139?await vkGzip140(a,true,24*1024*1024):a;
 const model=mnParse156(raw);if(model.id!==p.id||!model.near?.length||!model.far?.length)throw Error('Invalid Mid Night asset');
 if(model.textures.some(q=>q.source))await glbLoadOne(p.id);
 const tx=await Promise.all(model.textures.map(q=>mnTexture153(q,p.id))),brakes=[],mnLights171={head:{value:1},signal:{value:0}};
 const tex=k=>k==='env'?dynEnvRT.texture:k===null?null:tx[k];
 const val=q=>Array.isArray(q)?q.map(val):q&&typeof q==='object'?('t'in q?tex(q.t):q.c?new THREE.Color().fromArray(q.c):q.v?new THREE[q.kind]().fromArray(q.v):null):q;
 const mats=model.materials.map((q,i)=>{
  const K=THREE[q.type]||THREE.MeshStandardMaterial,m=new K(q.props);
  if(q.color)m.color.fromArray(q.color);if(q.emissive&&m.emissive)m.emissive.fromArray(q.emissive);if(q.normalScale&&m.normalScale)m.normalScale.fromArray(q.normalScale);
  for(const k of ['clearcoatNormalScale','specularColor','attenuationColor'])if(q[k]&&m[k]?.fromArray)m[k].fromArray(q[k]);if(q.defines)m.defines={...q.defines};
  for(const [k,t] of Object.entries(q.tex))m[k]=tex(t);
  if(q.vs){m.userData.mnCustomShader156=true;const u={},fs171=mnOpticShader171(q,p.id);if(fs171){u.mnHead171=mnLights171.head;u.mnSignal171=mnLights171.signal;}for(const [k,v] of Object.entries(q.u)){u[k]={value:val(v)};if(/brake/i.test(k)&&typeof u[k].value==='number')brakes.push(u[k]);if(k==='uPorscheHead153')u[k].value.set(1,1)}
   const fs202=mnCoat202(fs171||q.fs,u,m);
   if(q.rawShader){m.uniforms=u;m.vertexShader=q.vs;m.fragmentShader=fs202}else{m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,u);sh.vertexShader=q.vs;sh.fragmentShader=fs202};m.customProgramCacheKey=()=> 'mn202:'+p.id+':'+i}
  }
  return m;
 });
 const root=new THREE.Group(),bodyG=new THREE.Group(),groups={body:[new THREE.Group(),new THREE.Group()]},wheels=[];root.rotation.order='YXZ';root.add(bodyG);bodyG.add(...groups.body);
 for(let i=0;i<model.wheels.length;i++){const w=model.wheels[i],pivot=new THREE.Group(),spin=new THREE.Group();pivot.position.fromArray(w.pivot);root.add(pivot);pivot.add(spin);for(const [k,parent] of [['w'+i,pivot],['s'+i,spin]]){groups[k]=[new THREE.Group(),new THREE.Group()];parent.add(...groups[k])}wheels.push({pivot,spin,R:w.R,front:w.front})}
 const nearGeo=[];
 function mesh(q,lod,i){
  if(!q.t)return;
  // V156 uses the source local geometry and exact source transforms, including
  // multi-material groups (notably the four fitted arch covers). No exterior
  // vertex is collapsed, quantised, or baked into the wrong shader space.
  const share=q.geoRef!==undefined?q.geoRef:(q.sameIndex||q.transportSameIndex156)&&q.share!==undefined?q.share:undefined;
  const g=share!==undefined?nearGeo[share]:new THREE.BufferGeometry();
  if(!g)throw Error('Missing NPC source geometry');
  if(share===undefined){
   if(q.share!==undefined){const src=nearGeo[q.share];for(const [k,v] of Object.entries(src.attributes))g.setAttribute(k,v)}
   else for(const [k,[size,scale,b,repeat,codec,count]] of Object.entries(q.a)){
    if(typeof repeat==='string'){g.setAttribute(k,g.attributes[repeat]);continue}
    let data=scale?Float32Array.from(mnDecode154(b,Int16Array,size,codec,count),v=>v/scale):mnDecode154(b,Float32Array,size,codec,count);
    if(repeat){const full=new Float32Array(repeat*size);for(let n=0;n<repeat;n++)full.set(data,n*size);data=full}
    g.setAttribute(k,new THREE.BufferAttribute(data,size))
   }
   if(!q.nonIndexed)g.setIndex(new THREE.BufferAttribute(mnDecode154(q.i,q.wide?Uint32Array:Uint16Array,1,q.ic,q.t*3),1));
   for(const k of q.groups||[])g.addGroup(k.start,k.count,k.materialIndex);
   if(q.draw)g.setDrawRange(q.draw[0],q.draw[1]??Infinity);
  }
  if(lod===0)nearGeo[i]=g;
  const materials=Array.isArray(q.m)?q.m.map(k=>mats[k]):mats[q.m];
  let m;
  if(q.instances){
   const flat=typeof q.instances==='string'||q.instances instanceof Uint8Array?mnArray153(q.instances,Float32Array):Array.isArray(q.instances[0])?q.instances.flat():q.instances;
   if(flat.length%16||q.instanceCount&&flat.length!==q.instanceCount*16)throw Error('Invalid NPC source instances');
   m=new THREE.InstancedMesh(g,materials,flat.length/16);
   const v=new THREE.Matrix4();for(let k=0;k<m.count;k++)m.setMatrixAt(k,v.fromArray(flat,k*16));m.instanceMatrix.needsUpdate=true;
   if(q.instanceColor){m.instanceColor=new THREE.InstancedBufferAttribute(mnArray153(q.instanceColor,Float32Array),3);m.instanceColor.needsUpdate=true}
  }else m=new THREE.Mesh(g,materials);
  if(q.matrix){m.matrix.fromArray(q.matrix);m.matrixAutoUpdate=false;m.matrixWorldNeedsUpdate=true}
  if(lod===1&&model.eco163?.[i])m.userData.mnEco163=model.eco163[i];
  m.name=q.name||'Mid Night model part';m.userData.mnSource156=q.srcHash||null;m.userData.mnGeoHash156=q.geoHash||null;
  m.userData.mnPaint154=Boolean((Array.isArray(q.m)?q.m:[q.m]).some(k=>model.materials[k].u?.uBodyCol)||g.attributes.aPart);
  m.castShadow=q.shadow&&lod===0;m.receiveShadow=!!(q.receive??q.receiveShadow);m.renderOrder=q.order||0;
  if(q.frustumCulled===false)m.frustumCulled=false;
  groups[q.g][lod].add(m);return m
 }
 model.near.forEach((q,i)=>mesh(q,0,i));model.far.forEach((q,i)=>mesh(q,1,i));
 const wheelDelta158=mnInstallCrewWheels158(groups,wheels,p,dynEnvRT.texture);
 for(const pair of Object.values(groups))pair[1].visible=false;
 // Fit each badge independently to its actual near/far painted bumper.
 // Both LODs share a foil texture, but have their own surface projection.
 const foil154=mnFoil154(p.id==='p930'),side154=p.id==='p930'?1:Math.sign(CARS[p.id].exhaust[0]||-.4);
 const marks154=[];
 for(let lod=0;lod<2;lod++){
  const group=groups.body[lod];group.userData.mnCrewLod154=lod;const shells=group.children.filter(m=>p.id==='p930'?!m.material.transparent:m.userData.mnPaint154||m.geometry.attributes.aExt);
  marks154.push([mnSticker154(group,shells,CARS[p.id],side154,false,foil154,marks154[0]?.[0]?.userData.mnSticker154),mnSticker154(group,shells,CARS[p.id],-1,true,foil154,marks154[0]?.[1]?.userData.mnSticker154)]);
 }
 const visual={root,bodyG,wheels,mnLights171,mnBrake153:brakes,mnLOD153:groups,mnFar153:false,mnWheelDelta158:wheelDelta158,mnStats153:{source:model.sourceTriangles,near:model.near.reduce((a,b)=>a+b.t*(b.instanceCount||1),0)+wheelDelta158[0],far:model.far.reduce((a,b)=>a+b.t*(b.instanceCount||1),0)+wheelDelta158[1]}};
 if(p.id==='rx7')mnPopup171(visual,p.color,mnLights171.head);return visual;
}
// Preserve each original exterior for inspection. For the race only,
 // repeated opaque unmodified materials using the same geometry may share
 // a single instanced draw; their exact original matrices are retained.
function mnBatch156(v){
 let saved=0;
 for(const pair of Object.values(v.mnLOD153||{}))for(const group of pair){
  const bins=new Map();
  for(const m of group.children){
   const mat=m.material;
   if(!m.visible||!m.isMesh||m.isInstancedMesh||Array.isArray(mat)||!mat||mat.transparent||mat.visible===false||mat.userData.mnCustomShader156||m.userData.mnSticker154||!m.geometry)continue;
   const key=m.geometry.uuid+':'+mat.uuid+':'+m.renderOrder+':'+m.castShadow+':'+m.receiveShadow;
   let b=bins.get(key);if(!b)bins.set(key,b=[]);b.push(m)
  }
  for(const b of bins.values())if(b.length>1){
   const a=b[0],mesh=new THREE.InstancedMesh(a.geometry,a.material,b.length);
   for(let i=0;i<b.length;i++){const m=b[i];if(m.matrixAutoUpdate)m.updateMatrix();mesh.setMatrixAt(i,m.matrix);group.remove(m)}
   mesh.name='Mid Night repeated original parts';mesh.instanceMatrix.needsUpdate=true;mesh.frustumCulled=false;mesh.renderOrder=a.renderOrder;mesh.castShadow=a.castShadow;mesh.receiveShadow=a.receiveShadow;
   group.add(mesh);saved+=b.length-1
  }
 }
 v.mnDrawSaved156=saved;return saved
}

// Original game-drawn transparent brush lettering inspired by documented period club lettering.
// Physical diagonal bumper placement: https://www.midnightracingteam.jp/en/about-midnight/
// Photo reference: https://commons.wikimedia.org/wiki/File:Mid_Night.jpg
// No photograph or third-party logo texture is embedded.
function mnFoil154(gold=false){
 const T=THREE,cv=mkCanvas(640,192),c=cv.getContext('2d');
 c.clearRect(0,0,640,192);
 // Letter strokes only. The transparent gaps stay transparent at every mip
 // level; no plate, foil backing, border, outline or dark lettering.
 const foil=c.createLinearGradient(0,16,600,183);
 const colors=gold?['#c0933d','#ffe2a1','#d5a74d','#ffdc80','#c69840']:['#bcc8d1','#f5fbff','#c6d2dd','#eff7ff','#b8c5ce'];
 colors.forEach((v,i)=>foil.addColorStop(i/4,v));c.strokeStyle=foil;c.fillStyle=foil;c.lineCap='round';c.lineJoin='round';
 c.translate(0,-29);
 function pen(w,draw){c.lineWidth=w*1.16;c.beginPath();draw(c);c.stroke()}
 const M=(p,x,y)=>p.moveTo(x,y),L=(p,x,y)=>p.lineTo(x,y),Q=(p,a,b,x,y)=>p.quadraticCurveTo(a,b,x,y),B=(p,a,b,d,e,x,y)=>p.bezierCurveTo(a,b,d,e,x,y);
 // Large sweeping M and N capitals, attached lower-case brush forms.
 pen(16,p=>{M(p,31,115);B(p,59,80,89,53,102,62);B(p,112,71,82,117,54,170);Q(p,79,128,112,97);B(p,143,69,166,63,156,84);Q(p,144,113,113,158);Q(p,155,100,184,81);B(p,213,65,191,100,175,125);B(p,151,164,168,173,196,144)});
 pen(14,p=>{M(p,194,144);Q(p,207,129,223,99);Q(p,208,129,204,147);Q(p,200,163,231,141)});
 pen(12,p=>{M(p,231,141);B(p,245,113,269,101,278,112);B(p,290,127,263,156,245,152);Q(p,227,147,244,124);M(p,279,116);Q(p,301,76,306,55);Q(p,279,110,270,141);Q(p,265,157,293,137)});
 c.beginPath();c.ellipse(232,77,8,11,.42,0,Math.PI*2);c.fill();
 pen(16,p=>{M(p,305,103);B(p,321,72,349,47,359,54);B(p,367,62,349,93,328,151);Q(p,351,113,383,83);B(p,402,65,422,51,432,60);Q(p,410,83,398,117);Q(p,383,149,393,155);Q(p,409,160,427,139)});
 pen(13,p=>{M(p,425,140);Q(p,441,118,449,95);Q(p,436,119,435,144);Q(p,436,158,459,139)});
 c.beginPath();c.ellipse(460,74,7.5,10,.42,0,Math.PI*2);c.fill();
 pen(13,p=>{M(p,457,142);B(p,468,113,491,100,501,112);B(p,514,126,486,154,472,151);Q(p,459,150,471,130);M(p,501,116);B(p,488,143,480,177,457,191);B(p,438,202,427,186,444,175);Q(p,465,159,507,136)});
 pen(14,p=>{M(p,506,137);Q(p,528,95,542,57);Q(p,516,114,506,151);Q(p,535,115,547,111);Q(p,565,109,550,136);Q(p,534,162,568,136)});
 pen(13,p=>{M(p,567,138);Q(p,582,108,596,82);M(p,565,113);Q(p,588,112,610,108);M(p,581,110);Q(p,565,142,575,151);Q(p,586,157,611,136)});
 const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=4;tex.needsUpdate=true;
 return tex
}
// Raycast a compact grid on contiguous painted panel, reject gaps and strong
// steps. No arbitrary z fallback: sticker must really be attached to a panel.
// Cylindrical bumper curvature is preserved at every subdivision.
// Baked via the same projection on production NPC near/far mesh buffers; 0.12 mm quantization.
const MN_FOIL_GEOMETRY154={"rx7":[[[-0.5,0.47,0.36,0.108,-1,0,"V/U8DNS8Y/RuDMe8cvOcDMO8gvLNDLy8jfH/DMe8sfAUDdq9pO9RDXO9su59DbG9v+2sDfK9zezaDUC+2OsIDqK+5Oo4DiO/8OlmDsm/fvUTDau8i/RDDa28mvNxDbC8qPKnDbq8t/HWDc28wfD7DQS9ze8qDjO93e5YDmu96O2HDqS99+y1DvS9BOzjDk++D+sSD8y+GOpBD2S/pvXtDXq8tPQaDn+8wvNKDoy80fJ4Dpq83vGpDqy86/DXDs+8+e8FD/q8Bu8yDy+9Fe5hD2i9Ie2PD7O9Ley/Dwi+OevsD3y+ReodEBa/0PXGDki83/T1Dky87PMkD1y8+vJTD268B/KCD4a8FvGwD6a8I/DeD868MO8NEPy8P+49EDO9TO1qEHi9V+yZENC9YuvNEEK+cer8ENW++vWgDxu8CPXPDyC8FfT9Dy68I/MtEES8MfJcEGG8QPGKEIC8TfC4EKO8Wu/oENe8aO4WERC9dO1MEWC9hOyJEdW9lOu9EXe+n+rtEWO/",0],[-0.44,0.525,0.36,0.108,-1,1,"i+z0Dfk/f+0eDnFAb+5XDt1AX++MDkNBU/C4DqFBRPHnDvdBNvIXD0pCKPNJD5RCGfR3D9ZCDPWnDwxD//XWDzhD8fYKEFxD4/c4EHVDXuzbDvw/Ue0KD3ZARO43D+JANu94DztBKfCfD4lBGvHCD85BC/L4DyxC/PIjEHZC8PNVELdC4/SGEOVC1vW0EApDx/bmECJDufcWETZDP+zKD78/Ju3eDzpAG+4lEKtADO9JEAlB/u95EFhB7/CnEKFB4fHVEOtB1PIIES5CxvM3EWJCufRlEYtCq/WWEaJCnvbGEbBCj/f3EbFCCeyaEH4//ezJEPQ/8O35EFRA4u4nEahA0+9WEf5Ax/CJET9BuPG3EXhBq/LpEaZBnfMXEspBkPRIEthBgvV2EuBBdPakEudBZvfUEuJB3+t4Efw+0+yoEW4/xu3XEcg/ue4IEhlAq+82El9AnvBlEpJAkfGWErhAgvLDEttAdfPyEvBAZvQhE/1AWPVPEwlBS/aAEwJBPfevE+9A",0]],[[-0.5,0.47,0.36,0.108,-1,0,"V/U8DNS8Y/RuDMe8cvOcDMO8gvLNDLy8jfH/DMe8sfAUDdq9pO9RDXO9su59DbG9v+2sDfK9zezaDUC+2OsIDqK+5Oo4DiO/8OlmDsm/fvUTDau8i/RDDa28mvNxDbC8qPKnDbq8t/HWDc28wfD7DQS9ze8qDjO93e5YDmu96O2HDqS99+y1DvS9BOzjDk++D+sSD8y+GOpBD2S/pvXtDXq8tPQaDn+8wvNKDoy80fJ4Dpq83vGpDqy86/DXDs+8+e8FD/q8Bu8yDy+9Fe5hD2i9Ie2PD7O9Ley/Dwi+OevsD3y+ReodEBa/0PXGDki83/T1Dky87PMkD1y8+vJTD268B/KCD4a8FvGwD6a8I/DeD868MO8NEPy8P+49EDO9TO1qEHi9V+yZENC9YuvNEEK+cer8ENW++vWgDxu8CPXPDyC8FfT9Dy68I/MtEES8MfJcEGG8QPGKEIC8TfC4EKO8Wu/oENe8aO4WERC9dO1MEWC9hOyJEdW9lOu9EXe+n+rtEWO/",0],[-0.44,0.525,0.36,0.108,-1,1,"i+z0Dfk/f+0eDnFAb+5XDt1AX++MDkNBU/C4DqFBRPHnDvdBNvIXD0pCKPNJD5RCGfR3D9ZCDPWnDwxD//XWDzhD8fYKEFxD4/c4EHVDXuzbDvw/Ue0KD3ZARO43D+JANu94DztBKfCfD4lBGvHCD85BC/L4DyxC/PIjEHZC8PNVELdC4/SGEOVC1vW0EApDx/bmECJDufcWETZDP+zKD78/Ju3eDzpAG+4lEKtADO9JEAlB/u95EFhB7/CnEKFB4fHVEOtB1PIIES5CxvM3EWJCufRlEYtCq/WWEaJCnvbGEbBCj/f3EbFCCeyaEH4//ezJEPQ/8O35EFRA4u4nEahA0+9WEf5Ax/CJET9BuPG3EXhBq/LpEaZBnfMXEspBkPRIEthBgvV2EuBBdPakEudBZvfUEuJB3+t4Efw+0+yoEW4/xu3XEcg/ue4IEhlAq+82El9AnvBlEpJAkfGWErhAgvLDEttAdfPyEvBAZvQhE/1AWPVPEwlBS/aAEwJBPfevE+9A",0]]],"supra":[[[0.44,0.47,0.34,0.10200000000000001,1,0,"LRNkDPe8SRKRDHC8ZRG4DOi7fxDjDGW7mg8QDfC6sw4+DYu6zw1qDT+66wyWDfS5AwzCDbK5HwvrDVK5OwoXDiK5VglDDve4cghvDtG4VxM1Dey8cxJhDVK8jRGIDca7qRC0DTy7wQ/gDdW62w4MDnK69g03DiS6Eg1jDtm5KQyODo65Sgu6Diu5YgrmDve4fgkSD824mQg9D6i4fhMEDgS9oBIuDn68tBFVDrK7zhCCDim76A+tDr66Bg/YDlu6Hg4EDwm6Og0wD765VgxcD3O5dQuIDw65igq0D9O4pQngD6q4wQgMEIa4ohPWDjG9yBL7Dpy85BEnD6O79RBPDxm7EBB6D6e6LQ+mD0S6RQ7SD+65YQ39D6O5fQwpEFi5nAtWEPm4sQqCELe4zQmuEI646AjaEGq4zhOfD2+97xLID7m8CxL0D8G7HREcEAi7OBBHEJG6VQ9zEC26bA6fENO5iQ3LEIi5pQz2EDy5xgskEe+42QpQEaK49Al8EXm4EAmoEVa4",0],[-0.5,0.32499999999999996,0.26,0.078,-1,1,"FuxYCFxDxex5CNlDc+2bCFdEIe68CNRE0O7eCFFFge8GCahFLvAwCftF3fBSCUpGi/FzCZlGP/KPCctG7fKyCfpGnPPUCShHS/T2CVNH8usBCUFDoOwhCetDVO1DCXBEAu5kCd5Es+6HCUpFYe+oCaFFEPDICfhFv/DqCUtGcfEMCpRGIPIuCsZGz/JPCvRGffNxCiJHLPSTCk1H0+udCSNDgey+CdJDNO3hCVpE5O0BCtBEle4kCjhFQ+9FCo9F8e9nCuZFoPCICj5GU/GqCopGAvLLCrxGsPLsCu5GYPMOCxxHD/QxC0RHtes5CgtDY+xbCrpDFu1+CkFExO2fCr1Ed+7BCidFJe/iCn5F0+8MC9JFgfAuCyNGNfFHC39G5PFlC7NGlPKJC+RGQvOrCwpH8fPMCy9HmOvNCgBDRuz8CppD/OwNCydErO0qC5hEW+5LCwpFCe9tC3xFtu+ZC95FZPC9CzVGF/HiC3lGxfEEDK9Gd/ImDN1GJPNIDANH0/NpDChH",0]],[[0.44,0.47,0.34,0.10200000000000001,1,0,"LRNkDPe8SRKRDHC8ZRG4DOi7fxDjDGW7mg8QDfC6sw4+DYu6zw1qDT+66wyWDfS5AwzCDbK5HwvrDVK5OwoXDiK5VglDDve4cghvDtG4VxM1Dey8cxJhDVK8jRGIDca7qRC0DTy7wQ/gDdW62w4MDnK69g03DiS6Eg1jDtm5KQyODo65Sgu6Diu5YgrmDve4fgkSD824mQg9D6i4fhMEDgS9oBIuDn68tBFVDrK7zhCCDim76A+tDr66Bg/YDlu6Hg4EDwm6Og0wD765VgxcD3O5dQuIDw65igq0D9O4pQngD6q4wQgMEIa4ohPWDjG9yBL7Dpy85BEnD6O79RBPDxm7EBB6D6e6LQ+mD0S6RQ7SD+65YQ39D6O5fQwpEFi5nAtWEPm4sQqCELe4zQmuEI646AjaEGq4zhOfD2+97xLID7m8CxL0D8G7HREcEAi7OBBHEJG6VQ9zEC26bA6fENO5iQ3LEIi5pQz2EDy5xgskEe+42QpQEaK49Al8EXm4EAmoEVa4",0],[-0.5,0.32499999999999996,0.26,0.078,-1,1,"FuxYCFxDxex5CNlDc+2bCFdEIe68CNRE0O7eCFFFge8GCahFLvAwCftF3fBSCUpGi/FzCZlGP/KPCctG7fKyCfpGnPPUCShHS/T2CVNH8usBCUFDoOwhCetDVO1DCXBEAu5kCd5Es+6HCUpFYe+oCaFFEPDICfhFv/DqCUtGcfEMCpRGIPIuCsZGz/JPCvRGffNxCiJHLPSTCk1H0+udCSNDgey+CdJDNO3hCVpE5O0BCtBEle4kCjhFQ+9FCo9F8e9nCuZFoPCICj5GU/GqCopGAvLLCrxGsPLsCu5GYPMOCxxHD/QxC0RHtes5CgtDY+xbCrpDFu1+CkFExO2fCr1Ed+7BCidFJe/iCn5F0+8MC9JFgfAuCyNGNfFHC39G5PFlC7NGlPKJC+RGQvOrCwpH8fPMCy9HmOvNCgBDRuz8CppD/OwNCydErO0qC5hEW+5LCwpFCe9tC3xFtu+ZC95FZPC9CzVGF/HiC3lGxfEEDK9Gd/ImDN1GJPNIDANH0/NpDChH",0]]],"r34":[[[-0.44,0.47,0.36,0.108,-1,0,"P/c3DLO3TvZmDKu3XPWUDKa3ZPTDDLi3d/PvDOu3hvIeDfa3l/FPDf+3pfB+Dfy3re+tDSO4vO7aDVW4yu0FDqi40+w7Dve43utpDn65afcRDW63d/ZADWe3hvVvDWO3jfSeDW23ofPIDZG3r/L3DZy3vvEnDqi3yvBbDre32e+JDt635O61Dgy48O3lDk64/OwUD7y4COxCDzi5k/frDTC3ofYaDiu3sPVJDii3uvR3Di23zPOoDla32/LQDmC35vEED2S39PA2D4e3BPBkD6G3EO+RD9S3Gu6+DxW4Ju3tD4K4MuwbEPK4vffGDvq2y/b0Dva22fUjD/W25/RSD/e29fOBDx23BfOwDyS3EPLgD0K3H/EOEGK3LvA9EIO3Oe9qEKe3R+6YEOC3UO3HEEm4YOz1ELe45vegD8y29fbPD8q2A/b9D8q2EfUsEMy2FvRbEPy2LvOKEAW3OvK4EB+3SPHnEEG3V/AVEWK3Zu9EEYS3ce5zEba3e+2hERS4iOzOEX+4",0],[-0.5,0.565,0.28,0.084,-1,1,"zevmD9BDiOwKEC9ERO0+EIpE/e1WEN9Eu+54EEpFd++cEKtFMvDAEAxG7vDjEG9Gq/EGEc5GYfIqET9HHvNREdBH3fN2EUpIoPSYEY9IrOufEJJDZuy2EPVDIe3aEGNE3e3/ENBEm+4gEUtFVu9FEatFEvBoERBGzfCMEXVGivGvEdlGQPLTEUVH/fL6EchHvfMfEkNIfvRCEpRIjuspEbZDSOxfES9EBO2DEYdEwO2nEdpEdO7KET9FNe/wEa5F8O8UEhVGrfA1EntGafFZEt9GIvJ+EkxH3vKiEsNHnPPHEjtIXfTrEpRIa+vmEc1DJ+wKEiZE4+wsEn9Eoe1SEtREWe51EjlFFO+ZEqBF0O+9EgdGi/DhEm9GR/EFE9dGAPIpE0BHvfJLE75HefNvEzRIPPSUE5RITOubErVDCOy/EvlDxOzjEj1EfO3rEqtEOO4eEytF9O5CE5JFr+9mE/lFbPCLE19GJ/GwE8BG3/HSEy1HnPL2E61HWfMfFB9IG/RIFINI",0]],[[-0.44,0.47,0.36,0.108,-1,0,"P/c3DLO3TvZmDKu3XPWUDKa3ZPTDDLi3d/PvDOu3hvIeDfa3l/FPDf+3pfB+Dfy3re+tDSO4vO7aDVW4yu0FDqi40+w7Dve43utpDn65afcRDW63d/ZADWe3hvVvDWO3jfSeDW23ofPIDZG3r/L3DZy3vvEnDqi3yvBbDre32e+JDt635O61Dgy48O3lDk64/OwUD7y4COxCDzi5k/frDTC3ofYaDiu3sPVJDii3uvR3Di23zPOoDla32/LQDmC35vEED2S39PA2D4e3BPBkD6G3EO+RD9S3Gu6+DxW4Ju3tD4K4MuwbEPK4vffGDvq2y/b0Dva22fUjD/W25/RSD/e29fOBDx23BfOwDyS3EPLgD0K3H/EOEGK3LvA9EIO3Oe9qEKe3R+6YEOC3UO3HEEm4YOz1ELe45vegD8y29fbPD8q2A/b9D8q2EfUsEMy2FvRbEPy2LvOKEAW3OvK4EB+3SPHnEEG3V/AVEWK3Zu9EEYS3ce5zEba3e+2hERS4iOzOEX+4",0],[-0.5,0.565,0.28,0.084,-1,1,"zevmD9BDiOwKEC9ERO0+EIpE/e1WEN9Eu+54EEpFd++cEKtFMvDAEAxG7vDjEG9Gq/EGEc5GYfIqET9HHvNREdBH3fN2EUpIoPSYEY9IrOufEJJDZuy2EPVDIe3aEGNE3e3/ENBEm+4gEUtFVu9FEatFEvBoERBGzfCMEXVGivGvEdlGQPLTEUVH/fL6EchHvfMfEkNIfvRCEpRIjuspEbZDSOxfES9EBO2DEYdEwO2nEdpEdO7KET9FNe/wEa5F8O8UEhVGrfA1EntGafFZEt9GIvJ+EkxH3vKiEsNHnPPHEjtIXfTrEpRIa+vmEc1DJ+wKEiZE4+wsEn9Eoe1SEtREWe51EjlFFO+ZEqBF0O+9EgdGi/DhEm9GR/EFE9dGAPIpE0BHvfJLE75HefNvEzRIPPSUE5RITOubErVDCOy/EvlDxOzjEj1EfO3rEqtEOO4eEytF9O5CE5JFr+9mE/lFbPCLE19GJ/GwE8BG3/HSEy1HnPL2E61HWfMfFB9IG/RIFINI",0]]],"p930":[[[0.15,0.405,0.3,0.09,1,0,"YgnUCsXClwjvCp7CzAcVC3fCAQcwC2DCNQZKC07CagVrCzzCngSGCzHC0wOgCyfCCAO7Cx7CPQLVCxfCcQHwCxLCpgALDA7C2v8nDAzCdQmdC3/Crwi4C23C5AfSC1zCGQftC0rCTQYHDDzCggUkDDHCtgQ+DCfC6wNZDB7CIANzDBbCVQKODBHCiQGoDAzCvgDEDArC8v/eDAjCjQlWDHTCxwhwDGbC/AeLDFbCMAelDEbCZQbBDDnCmgXbDC/CzgT2DCXCAwQQDR3CNwMrDRbCbAJFDRHCoQFgDQzC1gB7DQrCCwCVDQnCpQkNDXDC3wgoDWfCEwhCDVfCSAddDUjCfQZ3DTvCsQWSDTDC5gStDSbCGwTHDR7CTwPiDRfChAL8DRLCuQEXDg3C7gAxDgvCIwBNDgrCvAnEDW7C9wjfDWnCKwj5DVnCYAcUDkrClAYuDjzCyQVKDjPC/gRlDirCMwR/DiPCZwOaDhzCnAK0DhjC0QHWDhjCBgHwDhzCOgAgD07C",0],[-0.25,1.48,0.36,0.108,-1,1,"e/KBFssxb/OfFq0xY/S8FpAxV/XYFnIxS/bzFlUxP/cOFzgxM/goFxoxKPkmF/wwHPo0F94wEPtAF8EwBPxMF6Mw+fxXF4Yw7f1hF2kwYPK+Fu8wVPPcFtIwSPT5FrQwPfUVF5YwMfYwF3kwJfdKF1wwGfhkFz4wDvlaFyAwAvpnFwMw9vp0F+Uv6vuAF8gv3vyKF6ov0v2UF40vRvL4FhMwOvMWF/YvLvQzF9gvIvVPF7svFvZqF54vCveFF4Av/vegF2Mv8/iNF0Qv5/maFycv3PqmFwkv0PuxF+wuxPy8F84uuP3FF7EuK/IxFzcvH/NOFxovE/RsF/0uCPWIF98u/PWiF8Eu8Pa9F6Qu5PfYF4cu2fi9F2kuzfnKF0suwfrXFy4utfviFxAuqfzsF/Mtnf31F9UtEfJmF1suBfOEFz4u+fOhFyEu7fS+FwMu4fXZF+Yt1fb0F8ktyfcPGKstvvjtF40tsvn6F28tp/oFGFItm/sQGDQtj/waGBctg/0iGPks",1]],[[0.15,0.405,0.3,0.09,1,0,"YgnUCsXClwjvCp7CzAcVC3fCAQcwC2DCNQZKC07CagVrCzzCngSGCzHC0wOgCyfCCAO7Cx7CPQLVCxfCcQHwCxLCpgALDA7C2v8nDAzCdQmdC3/Crwi4C23C5AfSC1zCGQftC0rCTQYHDDzCggUkDDHCtgQ+DCfC6wNZDB7CIANzDBbCVQKODBHCiQGoDAzCvgDEDArC8v/eDAjCjQlWDHTCxwhwDGbC/AeLDFbCMAelDEbCZQbBDDnCmgXbDC/CzgT2DCXCAwQQDR3CNwMrDRbCbAJFDRHCoQFgDQzC1gB7DQrCCwCVDQnCpQkNDXDC3wgoDWfCEwhCDVfCSAddDUjCfQZ3DTvCsQWSDTDC5gStDSbCGwTHDR7CTwPiDRfChAL8DRLCuQEXDg3C7gAxDgvCIwBNDgrCvAnEDW7C9wjfDWnCKwj5DVnCYAcUDkrClAYuDjzCyQVKDjPC/gRlDirCMwR/DiPCZwOaDhzCnAK0DhjC0QHWDhjCBgHwDhzCOgAgD07C",0],[-0.25,1.48,0.36,0.108,-1,1,"e/KBFssxb/OfFq0xY/S8FpAxV/XYFnIxS/bzFlUxP/cOFzgxM/goFxoxKPkmF/wwHPo0F94wEPtAF8EwBPxMF6Mw+fxXF4Yw7f1hF2kwYPK+Fu8wVPPcFtIwSPT5FrQwPfUVF5YwMfYwF3kwJfdKF1wwGfhkFz4wDvlaFyAwAvpnFwMw9vp0F+Uv6vuAF8gv3vyKF6ov0v2UF40vRvL4FhMwOvMWF/YvLvQzF9gvIvVPF7svFvZqF54vCveFF4Av/vegF2Mv8/iNF0Qv5/maFycv3PqmFwkv0PuxF+wuxPy8F84uuP3FF7EuK/IxFzcvH/NOFxovE/RsF/0uCPWIF98u/PWiF8Eu8Pa9F6Qu5PfYF4cu2fi9F2kuzfnKF0suwfrXFy4utfviFxAuqfzsF/Mtnf31F9UtEfJmF1suBfOEFz4u+fOhFyEu7fS+FwMu4fXZF+Yt1fb0F8ktyfcPGKstvvjtF40tsvn6F28tp/oFGFItm/sQGDQtj/waGBctg/0iGPks",1]]]};
// The TBK nose has real open cooling ducts and too little solid bumper
// face for the larger club script. Fit the front lettering to the actual
// luggage lid instead, with no text hanging over the intake.
function mnBonnetScript156(parent,targets,d,side,tex){
 const T=THREE,ray=new T.Raycaster(),N=12,H=4,x=side*.25,z=1.48,w=.36,h=w*.30,a=.12,cs=Math.cos(a),sn=Math.sin(a),pos=[];
 const meshes=(Array.isArray(targets)?targets:[targets]).filter(o=>o?.isMesh&&o.geometry?.attributes.position);
 parent.updateWorldMatrix(true,true);const inv=parent.matrixWorld.clone().invert();
 for(const m of meshes)m.updateWorldMatrix(true,false);
 for(let j=0;j<=H;j++)for(let i=0;i<=N;i++){const u=(i/N-.5)*w,v=(j/H-.5)*h,px=x+u*cs-v*sn,pz=z-u*sn-v*cs;
  ray.set(new T.Vector3(px,2,pz),new T.Vector3(0,-1,0));
  const hit=ray.intersectObjects(meshes,false).find(q=>{const n=q.face.normal.clone().applyMatrix3(new T.Matrix3().getNormalMatrix(q.object.matrixWorld)).normalize();return Math.abs(n.y)>.35});
  if(!hit)return null;const n=hit.face.normal.clone().applyMatrix3(new T.Matrix3().getNormalMatrix(hit.object.matrixWorld)).normalize();if(n.y<0)n.negate();
  const p=hit.point.clone().addScaledVector(n,.003).applyMatrix4(inv);pos.push(p.x,p.y,p.z)
 }
 return mnFoilMesh154(parent,pos,d,{x,y:z,w,h,side,front:true,top:true},tex)
}
function mnSticker154(parent,targets,d,side,front=false,tex=null,preferred=null){
 const cached=MN_FOIL_GEOMETRY154[d.id]?.[parent.userData.mnCrewLod154]?.[front?1:0];
 if(cached){const raw=atob(cached[6]),p=new Int16Array(raw.length/2);for(let i=0;i<p.length;i++){p[i]=raw.charCodeAt(2*i)|(raw.charCodeAt(2*i+1)<<8)}return mnFoilMesh154(parent,Float32Array.from(p,x=>x/8192),d,{x:cached[0],y:cached[1],w:cached[2],h:cached[3],side:cached[4],front:!!cached[5],top:!!cached[7]},tex)}
 if(d.id==='p930'&&front&&parent.userData.mnCrewLod154!==undefined)return mnBonnetScript156(parent,targets.filter(m=>m.geometry?.attributes.aPart),d,side,tex);
 if(d.id==='p930'&&!front&&parent.userData.mnCrewLod154!==undefined){targets=targets.filter(m=>m.geometry?.attributes.aPart&&/rear bumper|valance|impact bumper/i.test(m.name));preferred={x:.15,y:.405,w:.30,h:.09};}

 const T=THREE,sign=front?1:-1,ang=d.id==='p930'?(front?.06:.13):.19,cs=Math.cos(ang),sn=Math.sin(ang),ray=new T.Raycaster(),N=12,H=4;
 targets=(Array.isArray(targets)?targets:[targets]).flatMap(o=>{const a=[];o?.traverse(m=>{if(d.id==='p930'&&front&&m!==o&&/TBK recessed|TBK radiator support|TBK cooling grille|TBK projector pocket|projector reflector|projector bezel/.test(m.name))return;if(m?.isMesh&&m.geometry?.attributes.position&&m.material?.opacity!==0&&!m.material?.transparent&&!m.userData.mnSticker154)a.push(m)});return a});
 if(!targets.length)return null;
 parent.updateWorldMatrix(true,true);
 // Index the actual projected triangles into 4cm cells once, avoiding
 // repeated full Three.js raycasts on the 100k-triangle mobile NPC meshes.
 const inv=parent.matrixWorld.clone().invert(),bins=new Map(),cell=.04,pts=[new T.Vector3(),new T.Vector3(),new T.Vector3()],uvN=new T.Vector3(),edgeA=new T.Vector3(),edgeB=new T.Vector3();
 for(const m of targets){m.updateWorldMatrix(true,false);const g=m.geometry,pp=g.attributes.position,ii=g.index,count=ii?ii.count:pp.count;
  for(let k=0;k+2<count;k+=3){for(let j=0;j<3;j++)pts[j].fromBufferAttribute(pp,ii?ii.getX(k+j):k+j).applyMatrix4(m.matrixWorld);
   const [a,b,c]=pts;
   if(Math.max(a.z*sign,b.z*sign,c.z*sign)<d.L*.32)continue;
   const loX=Math.min(a.x,b.x,c.x),hiX=Math.max(a.x,b.x,c.x),loY=Math.min(a.y,b.y,c.y),hiY=Math.max(a.y,b.y,c.y);
   if(hiX<-.8||loX>.8||hiY<.14||loY>.72||hiX-loX>1.5||hiY-loY>.6)continue;
   uvN.crossVectors(edgeA.subVectors(b,a),edgeB.subVectors(c,a)).normalize();if(Math.abs(uvN.z)<(d.id==='p930'?.27:.45))continue;if(uvN.z*sign<0)uvN.negate();
   const den=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);if(Math.abs(den)<1e-10)continue;
   const q=[a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z,1/den,uvN.x,uvN.y,uvN.z];
   for(let ix=Math.floor(loX/cell);ix<=Math.floor(hiX/cell);ix++)for(let iy=Math.floor(loY/cell);iy<=Math.floor(hiY/cell);iy++){const key=ix+':'+iy;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(q)}
  }
 }
 const sample=(x,y)=>{const bin=bins.get(Math.floor(x/cell)+':'+Math.floor(y/cell));if(!bin)return null;let best=null,zBest=-Infinity;
  for(const q of bin){const [ax,ay,az,bx,by,bz,cx,cy,cz,den,nx,ny,nz]=q,u=((by-cy)*(x-cx)+(cx-bx)*(y-cy))*den,v=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))*den,w=1-u-v;
   if(Math.min(u,v,w)<-.000001)continue;const z=u*az+v*bz+w*cz;if(z*sign>zBest&&z*sign>d.L*.32){zBest=z*sign;best={z,p:new T.Vector3(x+nx*.004,y+ny*.004,z+nz*.004).applyMatrix4(inv),n:Math.abs(nz)}}
  }return best};
 const x0=side*(d.id==='p930'?(front?.26:.27):.50),y0=d.id==='p930'?(front?.345:.375):(front?.425:.47);
 const options=preferred?[preferred]:[];
 if(d.id==='p930'&&front)for(const y of [.34,.35,.33,.32,.36,.44,.45,.43,.46,.39])for(const x of [.25,.19,.31,.14,.37,.45,.51])for(const w of [.36,.34,.32,.30,.28,.26,.24])options.push({x:side*x,y,w,h:w*(d.id==='p930'&&front?.23:.3)});
 for(const w of [.36,.34,.32,.30,.28,.26,.24,.22])for(const dx of [0,-.06,.06,-.12,.12,-.18,.18,-.24])for(const dy of [0,-.03,.03,-.065,.065,-.10,.10,-.14,.14]){
  if(Math.abs(x0+side*dx)>.68||Math.abs(x0+side*dx)<.12)continue;
  options.push({x:x0+dx*side,y:y0+dy,w,h:w*(d.id==='p930'&&front?.23:.3)})
 }
 const xy=(o,i,j)=>{const u=(i-.5)*o.w,v=(j-.5)*o.h;return [o.x+sign*(u*cs-v*sn),o.y+u*sn+v*cs]};
 let best=null,score=Infinity,tries=0;
 for(const o of options){if(tries++>1800)break;const all=[];let minN=1;
  for(let j=0;j<=2;j++)for(let i=0;i<=4;i++){const hit=sample(...xy(o,i/4,j/2));if(hit){all.push(hit);minN=Math.min(minN,hit.n)}}
  if(all.length!==15)continue;
  const z=all.map(h=>h.z),spread=Math.max(...z)-Math.min(...z);
  let jump=0;for(let i=0;i<15;i++){if(i%5<4)jump=Math.max(jump,Math.abs(z[i]-z[i+1]));if(i<10)jump=Math.max(jump,Math.abs(z[i]-z[i+5]))}
  if(spread>.16||jump>.085)continue;
  const depth=sign*z[7],rank=3*Math.abs(o.x-x0)+3*Math.abs(o.y-y0)+9*(.36-o.w)+(1-minN)*.5+spread+Math.max(0,d.L*.5-depth-.20)*2;
  if(rank>=score)continue;
  const grid=[];for(let j=0;j<=H;j++)for(let i=0;i<=N;i++){const hit=sample(...xy(o,i/N,j/H));if(hit)grid.push(hit)}
  if(grid.length!==(N+1)*(H+1))continue;
  let discontinuity=false;for(let j=0;j<=H;j++)for(let i=0;i<=N;i++){const k=j*(N+1)+i;if(i<N&&Math.abs(grid[k].z-grid[k+1].z) >.055)discontinuity=true;if(j<H&&Math.abs(grid[k].z-grid[k+N+1].z) >.065)discontinuity=true}
  if(discontinuity)continue;
  best={o,grid};score=rank;if(preferred&&tries===1)break;
  if(rank<.10)break
 }
 if(!best)return null;
 const pos=[];for(const q of best.grid)pos.push(q.p.x,q.p.y,q.p.z);
 return mnFoilMesh154(parent,pos,d,{...best.o,side,front},tex)
}
function mnFoilMesh154(parent,pos,d,mark,tex){
 const T=THREE,N=12,H=4,uv=[],idx=[];
 for(let j=0;j<=H;j++)for(let i=0;i<=N;i++)uv.push(i/N,j/H);
 for(let j=0;j<H;j++)for(let i=0;i<N;i++){const k=j*(N+1)+i;idx.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const material=new T.MeshStandardMaterial({map:tex||mnFoil154(d.id==='p930'),color:0xffffff,roughness:.38,metalness:.12,emissive:0xffffff,emissiveIntensity:.44,transparent:true,alphaTest:.1,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 material.emissiveMap=material.map;
 const m=new T.Mesh(g,material);m.name='Mid Night foil sticker 154';m.userData.mnSticker154=mark;m.renderOrder=4;parent.add(m);return m
}


// Standalone, read-only viewer for exactly the production Midnight LODs.
// No gameplay boot, source mesh generation, garage texture generation,
// tutorial, VK storage, post-processing, or loading other cars.
const $=id=>document.getElementById(id);
const mkCanvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// The game works in linear light (Three r147 does not auto-convert these hex colors).
const studioColor157=value=>new THREE.Color(value).convertSRGBToLinear();
const VK140={rawMax:24*1024*1024};let vkCodec140=null;
const glbAssets={};let porscheSource148=null;
const texturePromises155=new Map(),sourcePromises155=new Map();
function sourceMap155(id,index,normal=false){
 const key=id+':'+index+':'+normal;
 if(texturePromises155.has(key))return texturePromises155.get(key);
 const q=SPLIT155[id]?.images[index];
 if(!q)return Promise.reject(Error('Отсутствует исходная текстура '+key));
 const p=new Promise((resolve,reject)=>{
  const im=new Image();
  im.onload=()=>{
   const t=new THREE.Texture(im);t.encoding=normal?THREE.LinearEncoding:THREE.sRGBEncoding;t.flipY=false;
   t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.needsUpdate=true;resolve(t);
  };im.onerror=()=>reject(Error('Не удалось загрузить текстуру '+key));im.src=q.file;
 });
 texturePromises155.set(key,p);p.catch(()=>texturePromises155.delete(key));return p
}
// mnLoad153 calls this by the same name as the game. Here only the exact
// image bytes are fetched; no original GLB mesh is downloaded or parsed.
function glbLoadOne(id){
 if(sourcePromises155.has(id))return sourcePromises155.get(id);
 const p=(async()=>{
  if(id!=='p930'){glbAssets[id]={map:await sourceMap155(id,0)};return glbAssets[id]}
  const [rear,normal,mirror,front]=await Promise.all([sourceMap155(id,2),sourceMap155(id,4,true),sourceMap155(id,5),sourceMap155(id,0)]);
  porscheSource148=[{name:'rearLamp__6',material:{map:rear,normalMap:normal}},{name:'mirrorGlassR__8',material:{map:mirror}},{name:'frontCommon__1',material:{map:front}}];
  return porscheSource148
 })();
 sourcePromises155.set(id,p);p.catch(()=>sourcePromises155.delete(id));return p
}
// All NPC break93.z values are zero. The actual damage-only paths are
// inactive, so neutral 1x1 maps are sufficient and avoid 3 MB of downloads.
const neutral155=(rgb)=>{const t=new THREE.DataTexture(new Uint8Array([...rgb,255]),1,1);t.needsUpdate=true;return t};
const intactFracture155=neutral155([0,0,128]),intactFacet155=neutral155([128,128,0]);
function glassTexture93(){return intactFracture155}
function glassFacetTexture96(){return intactFacet155}
let dynEnvRT=null;

const MODEL155={p930:'Porsche 911 Turbo (930)',rx7:'Mazda RX-7 FD',supra:'Toyota Supra A80',r34:'Nissan Skyline GT-R R34'};
function chooseModel155(query){
 return Object.prototype.hasOwnProperty.call(MODEL155,query.get('model'))?query.get('model'):'p930'
}
async function bootMidnight155(){
 const query=new URLSearchParams(location.search),status=$('crewStatus155'),title=$('crewTitle155'),stage=$('stage155'),canvas=$('gl155'),
 buttons=[...document.querySelectorAll('[data-crew155]')],lodButton=$('crewLod155'),spinButton=$('crewSpin155'),wheelButton=$('crewWheel159');
 const back=new URL('./',location.href);back.searchParams.set('v','172');if(query.has('tutorial'))back.searchParams.set('tutorial',query.get('tutorial'));$('crewBack155').href=back.href;
 let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})}
 catch(e){stage.textContent='Для осмотра нужна поддержка WebGL. Открой ссылку в Safari или Chrome.';status.textContent='WebGL недоступен';return}
 renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
 const scene=new THREE.Scene();scene.background=studioColor157('#353943');
 const camera=new THREE.PerspectiveCamera(39,1,.04,60);
 const hemi=new THREE.HemisphereLight(studioColor157(0xdce9ff),studioColor157(0x6a6265),1.00);scene.add(hemi);
 const key=new THREE.DirectionalLight(studioColor157(0xfff3e7),1.60);key.position.set(4,7,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=key.shadow.camera.bottom=-4.5;key.shadow.camera.right=key.shadow.camera.top=4.5;key.shadow.camera.near=.1;key.shadow.camera.far=20;key.shadow.normalBias=.018;scene.add(key,key.target);
 const fill=new THREE.DirectionalLight(studioColor157(0xc0d9ff),.72);fill.position.set(-5,3,-4);scene.add(fill);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(50,50),new THREE.MeshStandardMaterial({color:studioColor157(0x555961),roughness:.94,metalness:0}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 // Compact static studio reflection, no garage environment or repeated
 // reflection render. Same PBR shaders and roughness/paint/optics as Wangan.
 const pmrem=new THREE.PMREMGenerator(renderer),envScene=new THREE.Scene();envScene.background=new THREE.Color(.045,.050,.064);
 const panel=(w,h,position,color)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(...color),side:THREE.DoubleSide}));m.position.set(...position);m.lookAt(0,.8,0);envScene.add(m)};
 // Subtle elongated softboxes instead of a giant near-white environment:
 // transparent glasses reflect a few natural highlights, not a solid white slab.
 panel(2.0,10,[-5,6,0],[1.55,1.62,1.76]);panel(1.7,9,[5,6,0],[1.48,1.53,1.64]);panel(5,1.5,[0,3,-7],[1.15,1.20,1.28]);panel(5,1.4,[0,4,7],[1.34,1.27,1.18]);
 // While the selected network fetch is ongoing, build the shared studio map.
 let yaw=.93,pitch=.23,dist=6.4,focusX=0,focusY=.7,focusZ=0,wheelFocus159=false,auto=false,far=query.get('lod')==='far',active=null,request=0,renderPending=false,last=0;
 let night171=query.get("night")==="1",brake171=false;
 const loaded=new Map(),inflight=new Map();
 const cameraUpdate=()=>{const cp=Math.cos(pitch);camera.position.set(focusX+Math.sin(yaw)*cp*dist,Math.max(.09,focusY+Math.sin(pitch)*dist),focusZ+Math.cos(yaw)*cp*dist);camera.lookAt(focusX,focusY,focusZ)};
 const render=now=>{renderPending=false;if(auto){yaw+=(Math.min(.05,(now-last)/1000)||0)*.35;schedule()}last=now;cameraUpdate();renderer.render(scene,camera)};
 const schedule=()=>{if(renderPending)return;renderPending=true;requestAnimationFrame(render)};
 const optics171=(draw=true)=>{if(active)mnSetOptics171(active.visual,night171?1:0,brake171?1:0,0);scene.background=studioColor157(night171?0x10131c:0x353943);hemi.intensity=night171?.38:1;key.intensity=night171?.48:1.6;fill.intensity=night171?.22:.72; $("crewNight171").setAttribute("aria-pressed",String(night171));$("crewBrake171").setAttribute("aria-pressed",String(brake171));if(draw)schedule()};
 const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=2*Math.atan(.3443*Math.max(1,1.30/camera.aspect))*180/Math.PI;camera.updateProjectionMatrix();schedule()};
 const stopSpin=()=>{auto=false;spinButton.setAttribute('aria-pressed','false')};
 const whole159=()=>{wheelFocus159=false;focusX=focusZ=0;wheelButton.setAttribute('aria-pressed','false')};
 const reset=(draw=true)=>{stopSpin();whole159();yaw=.93;pitch=.23;focusY=.70;dist=(active?CARS[active.id].L:4.4)*1.32;if(draw)schedule()};
 const focusWheel159=(draw=true)=>{if(!active)return;stopSpin();const w=active.visual.wheels.find(w=>w.front&&w.pivot.position.x>0)||active.visual.wheels[0];active.visual.root.updateMatrixWorld(true);const p=w.pivot.getWorldPosition(new THREE.Vector3()),side=Math.sign(p.x)||1;focusX=p.x+side*(w.mnRimWidth158||.24)*.46;focusY=p.y;focusZ=p.z;wheelFocus159=true;yaw=side*Math.PI/2-.16*side;pitch=.11;dist=clamp(w.R/(Math.tan(camera.fov*Math.PI/360)*Math.min(camera.aspect,1)*.66),.85,1.8);wheelButton.setAttribute('aria-pressed','true');if(draw)schedule()};
 const lod=(draw=true)=>{if(!active)return;const v=active.visual;v.mnFar153=far;for(const pair of Object.values(v.mnLOD153)){pair[0].visible=!far;pair[1].visible=far}lodButton.setAttribute('aria-pressed',String(far));lodButton.textContent=far?'Дальняя LOD':'Ближняя LOD';status.textContent=(far?v.mnStats153.far:v.mnStats153.near).toLocaleString('ru')+' треугольников · '+MN_WHEEL158[MN_CREW_WHEEL158[active.id]].name;renderer.shadowMap.needsUpdate=true;if(draw)schedule()};
 const environment=()=>{if(!dynEnvRT){dynEnvRT=pmrem.fromScene(envScene,.06,.1,30);scene.environment=dynEnvRT.texture}return dynEnvRT};
 const load=id=>{
  if(loaded.has(id))return Promise.resolve(loaded.get(id));
  if(inflight.has(id))return inflight.get(id);
  // Start exact texture requests and mesh payload in parallel, rather than
  // loading the full player GLB after downloading the NPC binary.
  glbLoadOne(id).catch(()=>{});
  const p=mnLoad153(MN146_PROFILES.find(x=>x.id===id)).then(v=>{v.root.visible=false;v.root.position.y=.12;scene.add(v.root);loaded.set(id,v);return v});
  environment();
  inflight.set(id,p);p.finally(()=>inflight.delete(id)).catch(()=>{});return p
 };
 async function select(id){
  const token=++request,keepWheel=wheelFocus159||(!active&&query.get('wheel')==='1');
  title.textContent=MODEL155[id];status.textContent='Загружаю только '+MODEL155[id]+'…';stage.hidden=false;stage.textContent='Загрузка модели…';
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.crew155===id));
  // Let the browser paint the selection and start download immediately.
  try{
   const v=await load(id);if(token!==request)return;
   if(active)active.visual.root.visible=false;active={id,visual:v};v.root.visible=true;optics171(false);
   reset(false);if(keepWheel)focusWheel159(false);lod(false);stage.textContent='Подготовка материалов…';
   await new Promise(resolve=>requestAnimationFrame(resolve));if(token!==request)return;
   cameraUpdate();renderer.render(scene,camera);stage.hidden=true;
  }catch(e){if(token!==request)return;console.error('Mid Night viewer',e);status.textContent='Ошибка загрузки. Нажми на автомобиль для повтора.';stage.textContent='Не удалось загрузить модель';stage.hidden=false;}
 }
 buttons.forEach(b=>b.onclick=()=>select(b.dataset.crew155));lodButton.onclick=()=>{far=!far;lod()};
 $('crewNight171').onclick=()=>{night171=!night171;optics171()};$('crewBrake171').onclick=()=>{brake171=!brake171;optics171()};$('crewFront155').onclick=()=>{reset(false);yaw=0;pitch=.12;schedule()};$('crewRear155').onclick=()=>{stopSpin();whole159();yaw=Math.PI-.30;pitch=.16;focusY=.64;dist=(active?CARS[active.id].L:4.4)*1.15;schedule()};
 // Real mounted front wheel: no alternate or decorative preview model.
 wheelButton.onclick=()=>{if(wheelFocus159)reset();else focusWheel159()};
 spinButton.onclick=()=>{if(wheelFocus159)reset(false);auto=!auto;spinButton.setAttribute('aria-pressed',String(auto));last=performance.now();schedule()};
 const gesture=gesture116({drag:(_m,dx,dy)=>{stopSpin();yaw-=dx*.008;if(wheelFocus159){const base=Math.sign(focusX)*Math.PI/2;yaw=clamp(yaw,base-.55,base+.55)}pitch=clamp(pitch+dy*.006,-.08,wheelFocus159?.58:1.30);schedule()},zoom:(_m,r)=>{if(Number.isFinite(r)&&r>0){dist=clamp(dist*r,wheelFocus159?.65:1.5,wheelFocus159?2.6:12);schedule()}},reset});
 const mode='garageOrbit';canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(gesture.begin(e.pointerId,e.clientX,e.clientY,e.timeStamp,mode)){e.preventDefault();try{canvas.setPointerCapture(e.pointerId)}catch{}}},{passive:false});
 canvas.addEventListener('pointermove',e=>{if(gesture.move(e.pointerId,e.clientX,e.clientY,mode))e.preventDefault()},{passive:false});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>gesture.end(e.pointerId,e.clientX,e.clientY,e.timeStamp,mode,type!=='pointerup'));
 canvas.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist*Math.exp(clamp(e.deltaY,-180,180)*.0017),wheelFocus159?.65:1.5,wheelFocus159?2.6:12);schedule()},{passive:false});
 addEventListener('resize',resize);addEventListener('blur',gesture.clear);document.addEventListener('visibilitychange',()=>{gesture.clear();if(document.hidden)stopSpin();else schedule()});
 resize();await select(chooseModel155(query))
}


bootMidnight155().catch(e=>{console.error(e);document.getElementById("stage155").textContent="Ошибка загрузки 3D-просмотра";});
})();
