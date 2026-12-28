const BF70={
 flat930:[.74,.84,.68,2,.92,610,.30,.39],
 // Gameplay profiles: lift threshold, shift threshold, likelihood, burst size,
 // jet energy, timbre Hz, limiter interval, blue flame mix.
 a4ge16:[.88,.94,.18,1,.36,1150,.50,.29],a4ge:[.88,.94,.18,1,.38,1150,.50,.29],
 f20c:[.87,.94,.23,1,.44,1280,.43,.34],
 sr20:[.73,.83,.50,2,.72,870,.31,.43],
 b13:[.79,.86,.74,3,1.02,1480,.21,.76],
 jz1:[.71,.82,.59,2,.81,560,.33,.32],
 jz2:[.73,.82,.64,2,.91,480,.30,.34],
 rb26:[.76,.84,.60,2,.85,720,.28,.40],
 ls3:[.67,.82,.43,2,.90,310,.37,.22],
 jz3:[.71,.81,.72,3,1.02,490,.25,.36],
 vq35:[.77,.86,.54,2,.77,690,.32,.38]
};
function afterfireProfile70(id,t={}){
 const stock=ENG_OF[id]||'sr20',key=t.eng&&BF70[t.eng]?t.eng:stock,p=BF70[key]||BF70.sr20,exh=clamp(t.exh||0,0,3),ecu=clamp(t.ecu||0,0,3),turbo=clamp(t.turbo||0,0,3),fuel=clamp(t.fuel||0,0,3);
 const mod=exh*.12+ecu*.095+turbo*.050+fuel*.032,na=['a4ge16','a4ge','f20c'].includes(key);
 return {key,lift:Math.max(na?.66:.56,p[0]-(na?.05:.07)-mod*.16),shift:Math.max(.73,p[1]-mod*.12),prob:clamp(p[2]+(na?.07:.15)+mod*.75,0,.99),burst:Math.min(5,p[3]+(mod>.25?1:0)+(mod>.65?1:0)),energy:p[4]*(.68+exh*.18+ecu*.085+turbo*.07),tone:p[5]*(1-exh*.05),gap:Math.max(.16,p[6]-mod*.13),blue:p[7],mod,exh,signature:key+':'+exh+':'+ecu+':'+turbo+':'+fuel}
}
function afterfireState70(p){return {profile:p,heat:0,loaded:0,previous:0,rpm:0,armed:false,peakR:0,liftAge:0,cool:0,delay:0,queued:0,energy:0,reason:'',limiterAge:0}}
function afterfireStep70(b,s,dt,rng=Math.random){
 const p=b.profile,r=clamp(s.rpm/Math.max(1,s.redline),0,1.2),pedal=clamp(s.pedal,0,1);
 b.cool=Math.max(0,b.cool-dt);b.delay-=dt;
 const load=sstep(.42,.91,r)*sstep(.30,.87,pedal);
 b.heat=clamp(b.heat+(load*(1-b.heat)*2.1-(1-load)*b.heat*.60)*dt,0,1);
 b.loaded=pedal>.52?Math.min(2,b.loaded+dt):Math.max(0,b.loaded-dt*.42);
 let reason='',energy=0,prob=0;
 // Preserve the high-RPM load peak across a gradual pedal lift.
 if(pedal>.58){if(!b.armed)b.peakR=r;b.armed=true;b.liftAge=0;b.peakR=Math.max(b.peakR,r)}
 else if(b.armed){b.liftAge+=dt;if(b.liftAge>1.15){b.armed=false;b.peakR=r}}
 const prior=Math.max(r,b.rpm,b.peakR);
 const lifted=b.armed&&pedal<.24;if(lifted||s.rev){b.armed=false;b.peakR=r}

 if(!s.rev){
   if(lifted&&prior>=p.lift&&b.loaded>.08){
    reason='lift';energy=clamp((prior-p.lift)*2.35+.48,0,1);
    const na=['a4ge16','a4ge','f20c'].includes(p.key),veryHigh=prior>=.90,hot=b.heat>.12||b.loaded>.24;
    // At high load near redline a turbo/tuned exhaust should reliably
    // crackle when the throttle closes, even just after a limiter event.
    prob=veryHigh&&hot?(na&&p.exh===0&&p.mod<.24&&prior<.95?.65:1):clamp(p.prob*(.70+.30*b.heat)+(prior>=.84?.12:0),0,.99);
   }
   else if(s.shift&&prior>=p.shift&&pedal>.50&&b.loaded>.075){reason='shift';energy=.79;prob=p.prob*(p.key==='b13'?.82:1.04)}
   if(s.limiter&&pedal>.75&&r>.95){b.limiterAge+=dt;if(!reason&&b.limiterAge>=p.gap&&b.cool<=0){b.limiterAge=0;reason='limiter';energy=.60;prob=p.prob*(.49+p.mod*.44)}}else b.limiterAge=0;
 }
 b.previous=pedal;b.rpm=r;
 if(s.rev||pedal>.64&&b.reason==='lift'&&!reason){b.queued=0}
 if(reason&&(b.cool<=0||reason==='lift')&&rng()<prob){
   b.reason=reason;b.energy=p.energy*energy*(.78+.22*b.heat);b.queued=1;
   if(reason==='lift'&&p.burst>1&&rng()<Math.min(1,p.prob+b.heat*.15+(prior>.89?.18:0)))b.queued=Math.min(p.burst,2+Math.floor(rng()*(p.burst-1)));
   if(reason==='shift'&&p.burst>1&&p.mod>.35&&rng()<.35)b.queued=2;
   b.delay=reason==='lift'?Math.min(.115,Math.max(.018,b.cool*.44)):0;b.cool=p.gap;
 }
 if(b.queued>0&&b.delay<=0){
   const strength=b.energy*(.80+.35*rng()),isNA=p.key==='a4ge16'||p.key==='a4ge'||p.key==='f20c'||p.key==='ls3'&&p.exh===0;
   b.queued--;b.delay=.047+rng()*.15;b.energy*=.77;b.cool=Math.max(b.cool,b.delay+.09);
   const length=clamp(.035+strength*.48,.045,.66),dur=clamp(.033+strength*.066,.035,.115),visible=!isNA||p.exh>0||rng()<.22;
   return {engine:p.key,reason:b.reason,energy:strength,length:visible?length:0,dur,loud:clamp(.15+strength*.40,.12,.68),tone:p.tone*(.92+.19*rng()),blue:p.blue,seed:rng()}
 }
 return null
}
