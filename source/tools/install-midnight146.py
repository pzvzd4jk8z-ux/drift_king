"""Install module against the V145+ workspace without replacing other agents' changes.
Idempotent by module marker, robust exact-target patch."""
from pathlib import Path
p=Path('dist/index.html')
s=p.read_text()
if 'const MN146_PROFILES=' in s:
    print('Midnight module already installed')
    raise SystemExit
def patch(a,b):
    global s
    if s.count(a)!=1:
        raise RuntimeError(f'expected exactly one target, got {s.count(a)}: {a[:180]}')
    s=s.replace(a,b,1)
mod=Path('tools/midnight146-module.js').read_text()
patch('function buildWangan(T,grp){',mod+'\nfunction buildWangan(T,grp){\n  const midnightRoad146=mnPlan146(T);')
patch('if(!T.noroRoutes88){const q=T.query(x,z,hint,out);if(q.noro88){delete q.noro88;delete q.route88;delete q.rail88}return q}',
      'if(!T.noroRoutes88){const q=T.query(x,z,hint,out);if(q.noro88){delete q.noro88;delete q.route88;delete q.rail88}return T.midnight146?mnDriveQuery146(T,q,x,z):q}')
patch("  add(new THREE.Mesh(sweep(T,[[0,0,0,1],[0,0.5,0,1],[0.12,1.0,0,1],[0.5,1.0,0,1],[0.62,0.5,0,1],[0.62,0,0,1]],{colors:wcol}),mBar),1,1);",
      "  mnGate146(T,grp,[[0,0,0,1],[0,0.5,0,1],[0.12,1.0,0,1],[0.5,1.0,0,1],[0.62,0.5,0,1],[0.62,0,0,1]],{colors:wcol},mBar,true);")
patch("  add(new THREE.Mesh(sweep(T,[[0.05,1.1,0,1],[0.05,1.4,0,1],[0.22,1.4,0,1],[0.22,1.1,0,1]],{closed:true}),new THREE.MeshStandardMaterial({color:C('#aab3bd'),metalness:0.7,roughness:0.4,side:THREE.DoubleSide})),0,0);",
      "  mnGate146(T,grp,[[0.05,1.1,0,1],[0.05,1.4,0,1],[0.22,1.4,0,1],[0.22,1.1,0,1]],{closed:true},new THREE.MeshStandardMaterial({color:C('#aab3bd'),metalness:0.7,roughness:0.4,side:THREE.DoubleSide}),false);")
# reserve city/props/right noise screens in the detour
patch("  const p=distance(x,z,far+50);if(p.i<0||p.d>far||p.d<82)continue;",
      "  const p=distance(x,z,far+50);if(p.i<0||p.d>far||p.d<82||mnReserve146(T,x,z,58))continue;")
patch("   if(distance(bx,bz,100).d<39+Math.hypot(w,d)/2)continue;",
      "   if(distance(bx,bz,100).d<39+Math.hypot(w,d)/2||mnReserve146(T,bx,bz,Math.hypot(w,d)*.58+4))continue;")
patch("  box(i,11.06,5.25,.18,9.3,.18,'#8e949a');\n  box(i,9.86,9.8,2.52,.17,.22,'#697079');\n  box(i,8.52,9.76,1.14,.19,.52,'#fff2dc',0,true);",
      "  if(!T.midnight146?.site(i)){box(i,11.06,5.25,.18,9.3,.18,'#8e949a');box(i,9.86,9.8,2.52,.17,.22,'#697079');box(i,8.52,9.76,1.14,.19,.52,'#fff2dc',0,true)}")
patch("   box(i,s,.62,.074,.115,.25,s<0?'#ef9b35':'#c3d6d5',0,true)",
      "   if(s<0||!T.midnight146?.gate(i))box(i,s,.62,.074,.115,.25,s<0?'#ef9b35':'#c3d6d5',0,true)")
patch("  if(Math.floor(i/88)%3!==1&&T.Y[i]<2){",
      "  if(Math.floor(i/88)%3!==1&&T.Y[i]<2&&!T.midnight146?.site(i)){")
patch("for(let i=99;i<N-60;i+=190){if(tun(i)||tun(i+20)||tun(i-20))continue;",
      "for(let i=99;i<N-60;i+=190){if(tun(i)||tun(i+20)||tun(i-20)||midnightRoad146.site(i))continue;")
patch("for(let i=100;i<N;i+=160){if(tun(i)||el(i))continue;",
      "for(let i=100;i<N;i+=160){if(tun(i)||el(i)||midnightRoad146.site(i))continue;")
patch("if(i-last<300||el(i)||tun(i)||tun(i-30)||tun(i+30)||Math.abs(T.K[i])>0.0015||T.Y[i]>0.5)continue;",
      "if(i-last<300||el(i)||tun(i)||tun(i-30)||tun(i+30)||Math.abs(T.K[i])>0.0015||T.Y[i]>0.5||midnightRoad146.site(i))continue;")
patch("  const bl=city43(T,grp,tun);", "  mnMakeRoad146(T,grp);const bl=city43(T,grp,tun);")
# Other traffic must take convoy members into account without adding those
# cars to ordinary NPC instance slots or respawn loops.
patch("for(const o of this.cars){if(o===c||!o.alive||o.onc!==c.onc)continue;\n      if(o.lane!==lane&&o.to!==lane)continue;const d=this.wrap(o.s-s);if(Math.abs(d)<margin+(o.L+c.L)/2)return false}",
      "for(const o of this.midnight146?.cars.length?this.cars.concat(this.midnight146.cars):this.cars){if(o===c||!o.alive||o.onc!==c.onc||o.branch||o.parked)continue;\n      if(o.lane!==lane&&o.to!==lane)continue;const d=this.wrap(o.s-s),extra=o.profile?Math.max(0,o.v-c.v)*1.6:0;if(Math.abs(d)<margin+(o.L+c.L)/2+extra)return false}")
patch("        if(pl&&Math.abs(pl.lat-c.lat)<2.4){const d=this.wrap(ps-c.s)-(4.5+c.L)/2;if(d>-0.5&&d<gap){gap=d;lv=Math.max(pl.vAlong66??pv,0)}}",
      "        for(const o of this.midnight146?.cars||[]){if(!o.alive||o.branch||o.parked||Math.abs(o.lat-c.lat)>(o.W+c.W)*.7&&o.to!==c.to)continue;const d=this.wrap(o.s-c.s)-(o.L+c.L)*.5;if(d>-.5&&d<gap){gap=d;lv=o.v}}\n        if(pl&&Math.abs(pl.lat-c.lat)<2.4){const d=this.wrap(ps-c.s)-(4.5+c.L)/2;if(d>-0.5&&d<gap){gap=d;lv=Math.max(pl.vAlong66??pv,0)}}")
# Sim update and lifecycle
patch("traffic.update(4*FIXED,cq.s,{lat:cq.lat,vAlong66:veh.vx*cq.tx+veh.vz*cq.tz},veh.speed);trafficFx()}",
      "traffic.update(4*FIXED,cq.s,{lat:cq.lat,vAlong66:veh.vx*cq.tx+veh.vz*cq.tz},veh.speed);mnTick146(track,veh,cq,4*FIXED);trafficFx()}")
patch("if(traffic&&traffic.near.length)for(let k=0;k<traffic.near.length;k++)veh.bump(traffic.near[k]);",
      "if(traffic&&traffic.near.length)for(let k=0;k<traffic.near.length;k++)veh.bump(traffic.near[k]);\n    if(traffic&&track.midnight146)mnAfter146(track,veh,FIXED);")
patch("  if(traffic){trafView.update((fleetTick68?fleetTick68-4:0)*FIXED+acc);wanEnvUpdate(dt)}",
      "  if(traffic){const offset=(fleetTick68?fleetTick68-4:0)*FIXED+acc;trafView.update(offset);mnRender146(track,dt,offset);wanEnvUpdate(dt)}")
patch("  if(traffic){fleetTick68=0;T.query(x,z,i,cq);",
      "  if(traffic){mnReset146(T,full);fleetTick68=0;T.query(x,z,i,cq);")
patch("  await assets76();\n  await stage76('Подготовка машины и трассы',55);",
      "  if(selTrack==='wangan'&&track.midnight146){await stage76('Загрузка автомобилей трафика',34);await mnPrepare146(track,trackGroup)}\n  await assets76();\n  await stage76('Подготовка машины и трассы',55);")
patch(" c.translate(veh.x,veh.z);c.rotate(-veh.h);c.scale(-1/sc,-1/sc);",
      " if(T.midnight146?.open&&T.midnight146.mapPath){c.strokeStyle='#bd97cc';c.lineWidth=(full30?5:12)/sc;c.stroke(T.midnight146.mapPath)}\n c.translate(veh.x,veh.z);c.rotate(-veh.h);c.scale(-1/sc,-1/sc);")
p.write_text(s)
print('Installed Mid Night on top of existing working source')
