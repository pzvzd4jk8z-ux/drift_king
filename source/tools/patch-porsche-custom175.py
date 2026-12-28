from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
# Preserve exact game structure: apply narrow source edits in both editable standalone modules and current private game HTML.
def replace_once(s,old,new,what):
 if s.count(old)!=1:raise RuntimeError(f'{what}: {s.count(old)}')
 return s.replace(old,new,1)
def upgrade(s):
 old="const hole=new T.CircleGeometry(.051,32);hole.rotateY(Math.PI);hole.translate(.55,.235,-1.962);mesh(hole,black,bg,'930 exhaust interior');"
 return replace_once(s,old,"// V175: no decorative disk in the outlet.\n ", "black outlet disk")
def mechanical(s):
 # Replaces only the installed exhaust after V148 shell is fitted. The authentic 930 torsion-bar architecture remains.
 old="const cast=mat('cast aluminium'"
 idx=s.index(old,s.index('function porscheMechanical149('))
 s=s[:idx]+"""// V175 period-style motorsport hardware: forged arms, green dampers, gold zinc adjustable spring plates.
 const zPlate=mat('custom zinc adjustable spring plate','#a78b4b',.34,.82),anod=mat('custom dark blue anodised locknuts','#253b69',.31,.72),shock=mat('custom gas damper green','#326c4b',.37,.45),racing=mat('custom black chromoly fabricated arms','#242831',.36,.71),lock=mat('custom electroless nickel adjuster','#b5b4aa',.33,.79),mix=mat('custom bronze monoball bearing','#9b7c42',.42,.78);
 """+s[idx:]
 # Clip only the scan's low central false floor; preserve actual wheelhouse and structural edges.
 k=s.index('  const split=(poly,plane,keep)=>',s.index('function porscheMechanical149('))
 s=s[:k]+"  // V175: remove the opaque low central false chassis plate.\n  volumes.push([p=>p[0]+.605,p=>.605-p[0],p=>p[1]-.060,p=>.184-p[1],p=>p[2]+1.32,p=>1.70-p[2]]);\n"+s[k:]
 k=s.index("box(monocoque,'central shift / clutch tunnel'",s.index('function porscheMechanical149('))
 s=s[:k]+"const rearBulk175=plate(monocoque,'raised stamped rear transaxle closure',[[-.51,-.71],[.51,-.71],[.53,-1.25],[.38,-1.34],[-.38,-1.34],[-.53,-1.25]],.018,shell);rearBulk175.position.y=.415;\n "+s[k:]
 # The old outer pipe was a separate trim piece; actual new pipe belongs to the lower powertrain.
 idx=s.index("const V=(x,y,z)=>",s.index('function porscheMechanical149('))
 s=s[:idx]+"""for(const o of [...bg.children])if(o.name==='930 tailpipe'||o.name==='930 tailpipe wall'||o.name==='930 exhaust interior'){bg.remove(o);o.geometry?.dispose()}
 """+s[idx:]
 # Insert compact vertex-colored fabrication helper before exhaust section.
 idx=s.index("const powertrain=group(under,'lower flat-six, exhaust & KKK turbine');",s.index('function porscheMechanical149('))
 end=idx+len("const powertrain=group(under,'lower flat-six, exhaust & KKK turbine');")
 s=s[:end]+"""
 const fab=group(powertrain,'fabricated TIG stainless exhaust'),fabOut=[],fabIn=[],fabLip=[];
 const fabM=mat('TIG brushed stainless, heat tint','#dedfe0',.32,.82);fabM.vertexColors=true;const sootM=mat('deep oxidised internal exhaust tube','#464442',.68,.64);
 const cs=[C('#a0a9ad'),C('#b97831'),C('#71468a'),C('#3159a6'),C('#9f7d64')];
 const fabPipe=(name,pts,r,steps=16,N=12,welds=[.28,.65],open=false)=>{
  const path=new T.CatmullRomCurve3(pts.map(q=>V(...q))),frames=path.computeFrenetFrames(steps,false),P=[],Nrm=[],Col=[],I=[],IP=[],IN=[],LP=[],LI=[];
  for(let j=0;j<=steps;j++){const t=j/steps,p=path.getPointAt(t),n=frames.normals[j],b=frames.binormals[j];
   let near=1;for(const w of welds)near=Math.min(near,Math.abs(t-w));
   const base=near<.025?cs[4]:near<.065?cs[3]:near<.10?cs[2]:near<.14?cs[1]:cs[0],fac=Math.max(0,1-near/.18),col=cs[0].clone().lerp(base,fac);
   for(let i=0;i<N;i++){const a=i/N*2*pi,v=n.clone().multiplyScalar(Math.cos(a)).addScaledVector(b,Math.sin(a));const ridge=.0026*Math.exp(-Math.pow(near/.026,2))*(1+.33*Math.sin(a*12));P.push(...p.clone().addScaledVector(v,r+ridge).toArray());Nrm.push(...v.toArray());const c=col.clone();if(open&&t>.78)c.lerp(cs[2].clone().lerp(cs[3],Math.min(1,(t-.78)/.18)),.72*Math.sin(pi*Math.min(1,(t-.78)/.24))+.10);c.multiplyScalar(.94+.06*Math.sin(a*7+t*23));Col.push(c.r,c.g,c.b);if(open){IP.push(...p.clone().addScaledVector(v,r-.003).toArray());IN.push(...v.clone().negate().toArray())}}
  }
  for(let j=0;j<steps;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;I.push(a,b,b+N,a,b+N,a+N)}
  // Consistent outward normals from explicit radial vectors; triangle winding checked against normals.
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nrm,3));g.setAttribute('color',new T.Float32BufferAttribute(Col,3));g.setIndex(I);fabOut.push(g);
  if(open){const ib=[];for(let i=0;i<I.length;i+=3)ib.push(I[i],I[i+2],I[i+1]);const ig=new T.BufferGeometry();ig.setAttribute('position',new T.Float32BufferAttribute(IP,3));ig.setAttribute('normal',new T.Float32BufferAttribute(IN,3));ig.setIndex(ib);fabIn.push(ig);const j=steps*N;for(let i=0;i<N;i++){LP.push(...P.slice((j+i)*3,(j+i+1)*3),...IP.slice((j+i)*3,(j+i+1)*3));let a=i*2,b=((i+1)%N)*2;LI.push(a,b,b+1,a,b+1,a+1)}const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(LP,3));lg.setIndex(LI);lg.computeVertexNormals();fabLip.push(lg)}
 };
 const fabMerge=(arr,mat,tag)=>{if(!arr.length)return;const P=[],N=[],C0=[],I=[];let off=0;for(const q of arr){const p=q.attributes.position,n=q.attributes.normal,c=q.attributes.color;P.push(...p.array);N.push(...n.array);if(c)C0.push(...c.array);for(const j of q.index.array)I.push(off+j);off+=p.count;q.dispose()}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));if(C0.length)g.setAttribute('color',new T.Float32BufferAttribute(C0,3));g.setIndex(I);g.computeBoundingSphere();mesh(fab,tag,g,mat)};
 """+s[end:]
 # Replace individual original plain headers with coloured, welded segment geometry.
 s=replace_once(s,"pipe(powertrain,'individual stainless exhaust primary',[[s*.345,.237,z],[s*(.40+.017*k),.175,z-.02],[s*.398,.153,z-.08],[s*.235,.166,-1.83]],.024,heat,12,9);","fabPipe('individual welded primary',[[s*.345,.237,z],[s*(.40+.017*k),.175,z-.02],[s*.398,.153,z-.08],[s*.235,.166,-1.83]],.024,12,10,[.25,.67]);","primary")
 old="cyl(powertrain,'transverse rear muffler',[-.14,.233,-1.914],[.43,.233,-1.914],.071,dark,20);for(const x of [-.12,.40])cyl(powertrain,'muffler folded end flange',[x-.006,.233,-1.914],[x+.009,.233,-1.914],.075,steel,20);pipe(powertrain,'turbo outlet to transverse muffler',[[-.32,.29,-1.94],[-.24,.22,-1.97],[-.12,.233,-1.914]],.041,heat,12);pipe(powertrain,'muffler to genuine rear tailpipe',[[.37,.233,-1.914],[.47,.218,-1.876],[.55,.235,-1.82],[.55,.235,-1.914]],.046,steel,12);"
 new="""cyl(powertrain,'custom small transverse polished muffler',[-.13,.233,-1.914],[.31,.233,-1.914],.071,lock,20);
 for(const x of [-.115,.295]){ring(powertrain,'hand welded can end seam',x,.233,-1.914,.071,.003,heat,'x',22);cyl(powertrain,'V band can end flange',[x-.007,.233,-1.914],[x+.009,.233,-1.914],.075,zPlate,20)}
 fabPipe('turbo to custom compact silencer',[[-.315,.29,-1.94],[-.24,.22,-1.965],[-.12,.233,-1.914]],.041,14,14,[.27,.68]);
 // Single rear-facing, genuinely open flared stainless/titanium pipe. Curves forward before turning to its photographed outlet.
 fabPipe('open welded tail pipe',[[.31,.233,-1.914],[.40,.226,-1.80],[.50,.229,-1.72],[.55,.235,-1.765],[.55,.235,-1.895],[.55,.235,-2.015]],.056,26,24,[.19,.42,.64,.83,.94],true);
 fabMerge(fabOut,fabM,'custom TIG welded outer tubes');fabMerge(fabIn,sootM,'open inner exhaust walls');fabMerge(fabLip,lock,'rolled open exhaust lip');
 """
 s=replace_once(s,old,new,"muffler")
 # Tuned 930 suspension, preserve all original animated endpoints, names checked by tests.
 substitutions=[
 ("link('front pressed A-arm front leg',frontBush,lower,.039,dark,'cast',.68)","link('front pressed A-arm front leg / fabricated chromoly',frontBush,lower,.039,racing,'cast',.68)"),
 ("link('front pressed A-arm rear leg',rearBush,lower,.041,dark,'cast',.68)","link('front pressed A-arm rear leg / fabricated chromoly',rearBush,lower,.041,racing,'cast',.68)"),
 ("link('MacPherson strut lower cartridge',upr,top,.044,dark,'rod',1,0,.67)","link('MacPherson strut lower cartridge',upr,top,.044,shock,'rod',1,0,.67);link('custom strut anodised threaded collar',upr,top,.052,zPlate,'hex',1,.40,.48);link('custom damper lock collar',upr,top,.048,anod,'hex',1,.49,.54)"),
 ("link('front rack and pinion steering tie rod',rack,steer,.016,steel)","link('front rack and pinion steering tie rod',rack,steer,.016,lock);link('turbo tie-rod adjustment sleeve',rack,steer,.023,racing,'hex',1,.34,.68);link('tie rod gold locknut',rack,steer,.024,zPlate,'hex',1,.29,.34);link('tie rod titanium locknut',rack,steer,.024,anod,'hex',1,.68,.73)"),
 ("joint('front A-arm forward bushing',frontBush,.050,black)","joint('front A-arm forward bushing',frontBush,.050,mix)"),
 ("joint('front A-arm rear bushing',rearBush,.052,black)","joint('front A-arm rear bushing',rearBush,.052,mix)"),
 ("joint('rear inner trailing-arm bushing',inner,.049,black)","joint('rear inner trailing-arm bushing',inner,.049,mix)"),
 ("link('rear torsion spring plate',outer,H(-.098,-.035,.090),.040,steel,'plate',.64)","link('rear torsion spring plate',outer,H(-.098,-.035,.090),.042,zPlate,'plate',.64);link('separate height adjustable spring plate insert',outer,H(-.098,-.035,.090),.052,racing,'plate',.67,.43,.91);link('adjustable spring plate eccentric gold fastener',outer,H(-.098,-.035,.090),.045,lock,'hex',.88,.54,.60);link('adjustable spring plate lock screw',outer,H(-.098,-.035,.090),.043,anod,'hex',.88,.64,.69)"),
 ("link('rear separate hydraulic damper casing',lo,top,.037,dark,'rod',1,0,.57)","link('rear separate hydraulic damper casing',lo,top,.037,shock,'rod',1,0,.57);link('rear damper collar',lo,top,.045,zPlate,'hex',1,.35,.42);link('rear rebound adjustment lock',lo,top,.042,anod,'hex',1,.48,.54)"),
 ("link('rear anti-roll drop link',bar,H(-.157,-.102,.015),.013,steel)","link('rear anti-roll drop link',bar,H(-.157,-.102,.015),.013,lock);link('adjustable rose-joint drop link sleeve',bar,H(-.157,-.102,.015),.018,anod,'hex',1,.28,.71)"),
 ("else g=new T.CylinderGeometry(1,.82,1,b.kind==='cast'?8:10,1);","else if(b.kind==='hex')g=new T.CylinderGeometry(1,1,1,6,1);else g=new T.CylinderGeometry(1,.82,1,b.kind==='cast'?8:10,1);"),
 ("const keep=[frontOilCooler,turbo,fanCase,fan,intercooler].filter(x=>x!==o)","const keep=[frontOilCooler,turbo,fanCase,fan,intercooler,fab].filter(x=>x!==o)")
 ]
 for a,b in substitutions:s=replace_once(s,a,b,a[:70])
 return s
for file,fn in [('tools/porsche148-upgrade.js',upgrade),('tools/porsche149-mechanical.js',mechanical),('dist/index.html',lambda s:mechanical(upgrade(s)))]:
 p=root/file;p.write_text(fn(p.read_text()))
