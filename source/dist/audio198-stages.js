/* Exhaust-system profiles applied to the approved, licensed V5 recordings.
   No oscillators, changed RPM, invented combustion or added road samples. */
(function(root){
'use strict';
const families={
 jz1:[178,370,1570,1.00],jz2:[183,380,1620,1.00],jz3:[168,345,1510,1.00],
 rb26:[185,410,1710,1.00],b13:[166,485,2200,.68],
 f20c:[172,440,1950,.76],flat930:[160,335,1510,.91],ls3:[142,275,1330,1.00],
 vq35:[174,390,1730,.90],a4ge16:[170,390,1550,.68],a4ge:[175,415,1700,.72]
};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function tone(key,stage,load,rpmRatio){
 const [bass,mid,air,edge]=families[key]||families.rb26;
 load=clamp(load,0,1);const top=clamp((rpmRatio-.58)/.42,0,1);
 // Stock muffler: broad attenuation of gas pulses and resonator, no hard
 // lowpass and no shift of harmonic frequencies. Lower pressure on load.
 if(stage===0)return {bass,mid,air,lo:-2.3-.45*load,body:-3.7,hi:-4.7-.8*load,
  gain:.71-.075*load,spool:.67,bov:.67,pop:.74,duck:.16};
 // Sport is the exact previously approved V5 path at every load.
 if(stage!==3)return {bass,mid,air,lo:0,body:0,hi:0,gain:1,spool:1,bov:1,pop:1,duck:.16};
 // Freer-flowing large-bore system: pressure and attack survive the
 // muffler, midrange rasp is broad rather than a second pitched voice.
 // Rotary and 4A intentionally get less extra treble to avoid a whistle.
 return {bass,mid,air,lo:1.75+1.35*load+top*.55,body:.9+1.15*load,
  hi:(.85+1.1*load)*edge,gain:1.035+.06*load,spool:1.23,bov:1.15,pop:1,duck:.08};
}
const api={tone,families};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DKStages=api;
})(typeof globalThis==='undefined'?this:globalThis);
