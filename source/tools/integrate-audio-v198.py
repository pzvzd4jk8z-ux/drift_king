from pathlib import Path
p=Path('dist/index.html');s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b)
repl('<script src="engine197-rotor.js?v=197"></script>', '<script src="engine197-rotor.js?v=197"></script>\n<script src="audio198-bank.js?v=198"></script>\n<script src="audio198-stages.js?v=198"></script>\n<script src="audio198-runtime.js?v=198"></script>')
# Keep the offline exporter aware of every new external script.
assert s.count('engine197-rotor\\.js)')==2
s=s.replace('engine197-rotor\\.js)','engine197-rotor\\.js|audio198-(?:bank|stages|runtime)\\.js)')
# Events: parked collision records store the same type as visible model.
repl("physical(x,y,z,spot.sz,spot.sx,spot.ry,'car',ty.H*scale);","physical(x,y,z,spot.sz,spot.sx,spot.ry,'car',ty.H*scale).asset=ty.asset;")
repl("physical(cx,0,z,ty.L*scale,ty.W*scale,ry,'car',ty.H*scale);","physical(cx,0,z,ty.L*scale,ty.W*scale,ry,'car',ty.H*scale).asset=ty.asset;")
repl("audio.parkAlarm(o);","audio.parkAlarm(o);") # unchanged event qualification
# Actual glass fracture: don't play while loading persisted damage, once per physical fracture.
repl("h.panes[id]=Math.max(h.panes[id],q.load);","h.panes[id]=Math.max(h.panes[id],q.load);\n if(!c.replaying37&&state==='race'&&old<.12&&q.load>=.12&&typeof audio!=='undefined')audio.effect198?.('glass',.68,.22);")
# A scrape is driven by actual sustained contact, not every physics step.
repl("if(e.vts>3){\n      // Continuous rail", "if(e.vts>3){\n      if(e.kind70==='rail'||e.kind70==='object')audio.effect198?.('scrape',Math.min(.64,.15+e.vts*.025),.85);\n      // Continuous rail")
repl("audio.thud(maxImp/12);","audio.thud(maxImp/12,maxImp*3.6);")
repl("audio.thud(Math.min(2.2,imp/9));","audio.thud(Math.min(2.2,imp/9),imp*3.6);")
# Add the direct, recorded engine bus alongside the existing legacy mixer.
repl("this.npcCache186=new Map();this.lastPass186=-1;", "if(typeof DKAudio198!=='undefined')DKAudio198.attach(this);\n this.npcCache186=new Map();this.lastPass186=-1;")
repl("const prior=!!this.compare188,variant=prior?'188':this.compare190||this.compare189?'190':this.compare196?'191':'197',cacheKey=key+':'+variant;",
"""const prior=!!this.compare188,recorded=!!(this.live198&&typeof AUDIO_ENGINES198!=='undefined'&&AUDIO_ENGINES198[key]&&!this.compare188&&!this.compare189&&!this.compare190&&!this.compare196&&!this.legacy198);
 const variant=recorded?'198':prior?'188':this.compare190||this.compare189?'190':this.compare196?'191':'197',cacheKey=key+':'+variant;""")
repl("let buffers=this.cache.get(key),real=true;", """if(recorded){
  const pair=this.live198.bank(key),rpm=Math.max(700,this.lastRPM187||veh?.rpm||900);
  this.voice={key,variant,recorded198:true,real:true,motorLayers:[],layers:pair.map(({buffer,rpm:base,nominal})=>{
   const s=c.createBufferSource(),g=c.createGain();s.buffer=buffer;s.loop=true;s.playbackRate.value=rpm/base;g.gain.value=0;s.connect(g);g.connect(this.live198.input);s.start(t+.005);s.onended=()=>{s.disconnect();g.disconnect()};return{s,g,base,nominal}
  })};return
 }
 let buffers=this.cache.get(key),real=true;""")
repl("this.lastRate=p.rate;this.lastRPM187=Math.max(600,rpm);","""this.lastRate=p.rate;this.lastRPM187=Math.max(600,rpm);
 if(this.live198){
  const co=typeof car!=='undefined'?car?.hit36?.cooling105:null,leak=!!(co?.holes?.length&&co.cool106&&!co.cool106.seized&&((co.cool106.main||0)+(co.cool106.reserve||0)+(co.cool106.film||0)>.001));
  DKAudio198.frame(this,key,this.lastRPM187,seized?0:thr*(veh.shiftT>0?.19:veh.limiter?.72:1),this.solo190?0:slip,veh.d.redline||7000,+build.exh||0,audioMode190,p.forced&&!p.supercharger,this.boost186,seized,veh.speed,leak);
 }
 if(this.voice.recorded198){
  for(const g of [this.g,this.sg,this.whGain,this.mech.g,this.air.g,this.echo,this.depth188,this.width188,this.bayGain189,this.pressureGain190])set(g.gain,0,.035);
  set(this.listenerGain190.gain,1,.05);set(this.listenerLP190.frequency,Math.min(20000,c.sampleRate*.45),.06);
  set(this.comp188.threshold,-5,.08);set(this.comp188.ratio,1.8,.08);
  set(this.wind.g.gain,this.solo190?0:p.wind*.60,.10);
  this.lastBoost=p.forced?this.boost186:0;this.lastPedal=thr;this.tickAlarm186();return
 }""")
repl("set(this.sg.gain,this.solo190?0:Math.min(1,slip)*.16);","set(this.sg.gain,this.live198||this.solo190?0:Math.min(1,slip)*.16);")
repl("this.lastBoost=0;this.boost186=0;this.lastPedal=0;this.alarm186=null},","""this.lastBoost=0;this.boost186=0;this.lastPedal=0;this.alarm186=null;
 if(this.live198){const r=this.live198;for(const g of [r.gain,r.turbo.g,r.tire.g,r.hiss.g])g.gain.setTargetAtTime(0,t,.045);r.stopOne();r.duck.gain.cancelScheduledValues(t);r.duck.gain.setTargetAtTime(1,t,.03);r.boost=0;r.lastPedal=0}
 },""")
# Collision gain and varied real pressure/metal/transients based on impact speed.
repl("thud(k){if(!this.ctx||this.ctx.currentTime-(this.lastThud187??-1)<.075)return;this.lastThud187=this.ctx.currentTime;this.noiseBurst", """effect198(id,vol=.7,cool=.35){if(!this.ctx||!this.live198||this.muted)return false;const r=this.live198,t=this.ctx.currentTime;if(t-(r.lastFx.get(id)??-10)<cool)return false;r.lastFx.set(id,t);return r.play(id,vol,0,0,camMode===2?1700:11000)},
 thud(k,dv=k*43.2){if(!this.ctx||this.muted||this.ctx.currentTime-(this.lastThud187??-1)<(this.live198?.24:.075))return;this.lastThud187=this.ctx.currentTime;
 if(this.live198){const tier=DKAudio198.tier(dv),v=(this.lastImpact198??-1)+1;this.lastImpact198=v%3;this.live198.play('impact-'+tier+'-'+(v%3),tier==='light'?.38+.20*Math.min(1,dv/15):tier==='medium'?.72:.90,0,0,camMode===2?2200:11000);return}
 this.noiseBurst""")
# Exact afterfire assets already approved; raise transient and duck engine separately.
repl("g.gain.value=Math.min(1.05,.31+(e.loud||.25)*1.38)*(mode===2?.55:mode===1?.24:1);",
"""g.gain.value=Math.min(1.05,.31+(e.loud||.25)*1.38)*(mode===2?.55:mode===1?.24:1);
    if(this.live198&&!this.compare191&&!this.legacy198){
     const stage=DKAudio198.stage(+cust?.tune?.exh||0),st=DKStages.tone(key,stage,0,(veh?.rpm||900)/(veh?.d?.redline||7000));
     g.gain.value=(.93+.07*Math.min(1,e.energy||.3))*st.pop*(mode===2?.56:mode===1?.28:1);
     if(this.voice?.recorded198){const duck=this.live198.duck.gain;duck.cancelScheduledValues(t);duck.setTargetAtTime(st.duck/.62,t,.004);duck.setTargetAtTime(1,t+b.duration/q.rate+.024,.06)}
    }""")
# NPC pass-by uses real source for named crew where available; no new model claim for regular traffic.
repl("if(!entry){entry=decodeBank187(base,c,1)?.[0];","if(!entry&&this.live198&&AUDIO_ENGINES198[base]){const rows=AUDIO_ENGINES198[base],q=rows[Math.floor(rows.length/2)];entry={buffer:this.live198.get(q[2]),rpm:q[1]}}\n  if(!entry){entry=decodeBank187(base,c,1)?.[0];")
repl("if(dist<34)this.horn(f,heavy?.52:.32,.22/(1+dist*.055),pan);",
"""if(dist<34){const key=typeof traffic!=='undefined'?traffic?.types?.[c.type]?.asset:null;
  if(this.live198&&DKAudio198.asset(key)){const r=this.live198,cut=camMode===2?1700:Math.max(4200,16000-250*dist),vol=.82/(1+dist*.075);r.play('horn-'+key+(heavy?'-long':'-short'),vol,pan,0,cut);return}
  this.horn(f,heavy?.52:.32,.22/(1+dist*.055),pan)}
 """)
repl("this.alarm186={x:o.x,z:o.z,y:o.y,left:8,next:t};","this.alarm186={x:o.x,z:o.z,y:o.y,asset:o.asset||null,left:this.live198&&DKAudio198.asset(o.asset)?Math.floor(6.5/(AUDIO_PROFILES198[o.asset][6]||.9)):8,next:t};")
repl("if(dist<45&&Math.abs(level-a.y)<5&&!this.muted)this.horn(a.left%2?480:437,.30,.15/(1+dist*.08),(dx*Math.cos(veh.h)-dz*Math.sin(veh.h))/12);\n a.next=this.ctx.currentTime+.76;",
"""const profile=this.live198&&DKAudio198.asset(a.asset)?AUDIO_PROFILES198[a.asset]:null;
 if(dist<45&&Math.abs(level-a.y)<5&&!this.muted){const pan=(dx*Math.cos(veh.h)-dz*Math.sin(veh.h))/12;
  if(profile)this.live198.play('horn-'+a.asset+'-short',.76/(1+dist*.08),pan,0,camMode===2?1700:Math.max(4200,16000-250*dist));
  else this.horn(a.left%2?480:437,.30,.15/(1+dist*.08),pan);
 }
 a.next=this.ctx.currentTime+(profile?.[6]||.76);""")
# credit link on legacy credit page; separate test remains intact.
p.write_text(s)
q=Path('dist/engine187-credits.html');z=q.read_text();q.write_text(z+'\n<p><a href="audio198-credits.html">V198 — лицензированные записи моторов и игровых эффектов</a></p>\n')
# Keep actual game sound lab runtime synchronized, with new scripts loaded.
q=Path('dist/engine187-audition.js');q.write_text(s[s.index('// ---------- звук · combustion pulse synthesis V186'):s.index('// ---------- HUD ----------')])
q=Path('dist/engine187-audio.html');z=q.read_text();import re
z=re.sub(r'(<script src="engine197-rotor.js[^"]*"></script>)',r'\1<script src="audio198-bank.js?v=198"></script><script src="audio198-stages.js?v=198"></script><script src="audio198-runtime.js?v=198"></script>',z);q.write_text(z)
q=Path('tools/build-release-v142.py');z=q.read_text().replace("'engine197-rotor.js']:add(f)","'engine197-rotor.js','audio198-bank.js','audio198-runtime.js','audio198-stages.js','audio198-credits.html']:add(f)");q.write_text(z)
