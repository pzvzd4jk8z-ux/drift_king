// The hit log restores body deformation. Mechanical repairs can happen
// separately, so a compact mechanical state reconstructs exactly the damage
// that remains rather than re-breaking a newly repaired oil cooler on load.
function porscheMechanicalSnapshot149(c){
 const m=c.porscheMech149;if(!m)return null;
 return {hits:(m.impacts149||[]).map(r=>r.slice()),anchors:m.anchors.map(a=>a.delta.toArray()),engine:m.engineShift.toArray(),trans:m.transShift.toArray(),damage:m.damage||0}
}
function restorePorscheMechanicalSnapshot149(c,snap){
 const m=c.porscheMech149;if(!m||!snap)return;
 resetPorscheMechanical149(c);const T=THREE;
 for(const row of snap.hits||[]){if(!Array.isArray(row)||row.length!==7||!row.every(Number.isFinite))continue;damagePorscheMechanical149(c,new T.Vector3(row[0],row[1],row[2]),new T.Vector3(row[3],row[4],row[5]),row[6])}
 const vec=(a,v)=>{if(Array.isArray(a)&&a.length===3&&a.every(Number.isFinite))v.fromArray(a)};
 if(Array.isArray(snap.anchors))snap.anchors.forEach((v,i)=>{if(m.anchors[i])vec(v,m.anchors[i].delta)});vec(snap.engine,m.engineShift);vec(snap.trans,m.transShift);
 m.damage=Number.isFinite(snap.damage)?Math.max(0,snap.damage):m.damage;syncPorscheMechanical149(c,0,null,true)
}
function savePorscheMechanics149(c){if(c.replaying37||typeof save==='undefined')return;const log=save.damage37?.[c.def.id];if(log&&c.porscheMech149)log.mech149=porscheMechanicalSnapshot149(c)}
