// Read-only Porsche showroom inspection stand. No save/track/physics effect.
let porscheLift149=false,porscheStand149=null;
function makePorscheStand149(){
 const g=new THREE.Group(),paint=new THREE.MeshStandardMaterial({color:C('#863d3d'),roughness:.64,metalness:.40}),steel=new THREE.MeshStandardMaterial({color:C('#7d8587'),roughness:.54,metalness:.64}),black=new THREE.MeshStandardMaterial({color:C('#181a1b'),roughness:.83});g.name='930 workshop support stands';
 const box=(x,y,z,w,h,l,m)=>{const a=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;g.add(a);return a};
 const beam=(a,b,w,m)=>{const aa=new THREE.Vector3(...a),bb=new THREE.Vector3(...b),v=bb.clone().sub(aa),o=new THREE.Mesh(new THREE.BoxGeometry(w,v.length(),w),m);o.position.copy(aa.add(bb).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());o.castShadow=o.receiveShadow=true;g.add(o)};
 // Supporting heads land against the actual metal sill, separate from the
 // suspension and tyres. The person can orbit underneath without clutter.
 for(const x of [-.61,.61])for(const z of [-.46,.86]){const bot=.155,top=.805;box(x,bot,z,.23,.035,.23,black);for(const dx of [-.083,.083])for(const dz of [-.083,.083])beam([x+dx,bot+.025,z+dz],[x,top-.10,z],.027,paint);box(x,top-.15,z,.068,.25,.068,steel);box(x,top-.008,z,.12,.028,.078,black);box(x+.035,top-.16,z,.090,.016,.018,steel)}
 g.visible=false;garage.add(g);return g
}
function setPorscheLift149(on){
 if(!porschePreview147||!car||car.def.id!=='p930')return;
 porscheLift149=!!on;if(on&&!porscheStand149)porscheStand149=makePorscheStand149();if(porscheStand149)porscheStand149.visible=!!on;
 const b=$('liftPreview149');b.textContent=on?'Опустить':'Подвеска';b.setAttribute('aria-pressed',String(!!on));b.classList.toggle('on',!!on);
 if(on){garageExterior();garageSpin(false);Object.assign(gcam,{yaw:1.55,pitch:-.105,dist:5.1,fx:0,fy:.92,fz:0})}
 else {garageExterior();Object.assign(gcam,{yaw:.93,pitch:.205,dist:car.def.L*1.46,fx:0,fy:.75,fz:0})}
}
