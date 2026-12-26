// Existing laminated-crack atlas and facet normals, applied to the original
// 930 fitted glazing in rest coordinates rather than reusing another car.
function porscheGlass146(c){
 c.porschePanes146=[];
 c.bodyG.traverse(m=>{
  if(!m.isMesh||!/^930 (curved front windshield|sloped rear window|main side glass|rear quarter pane)$/.test(m.name))return;
  const front=m.name.includes('windshield'),rear=m.name.includes('rear window'),p=m.geometry.attributes.position.array;
  const zone=front?0:rear?1:p[0]>0?2:3;
  const mat=m.material.clone(),hit=new THREE.Vector4(),second=new THREE.Vector4();
  const panes=Array.from({length:6},()=>new THREE.Vector4());panes[zone]=hit;
  const rest=m.geometry.attributes.position.clone();m.geometry.setAttribute('aGlassRest146',rest);
  mat.onBeforeCompile=sh=>{
   sh.uniforms.fractureMap93={value:glassTexture93()};sh.uniforms.facetMap96={value:glassFacetTexture96()};sh.uniforms.break93={value:panes};sh.uniforms.second95={value:second};sh.uniforms.rearBounds95={value:c.porsche148?new THREE.Vector4(0,-.943,.486,.333):new THREE.Vector4(0,-1.19,.60,.34)};
   const varying='varying vec3 rest146;';
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+varying+'attribute vec3 aGlassRest146;').replace('#include <begin_vertex>','#include <begin_vertex>\nrest146=aGlassRest146;');
   const setup='vec4 hit146=break93['+zone+']; float graze146=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));';
   const coord=zone<2?'rest146.xz':'rest146.zy';
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+varying+fractureGLSL93)
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+setup+(front?'\nif(hit146.z>.001){vec3 facet146=facetField96(rest146.xz,hit146);normal=facetNormal96(normal,rest146.xz,-vViewPosition,facet146.xy);roughnessFactor=clamp(roughnessFactor+facet146.z*.38,0.,1.);}':''))
    .replace('#include <clearcoat_normal_fragment_maps>','#include <clearcoat_normal_fragment_maps>\n'+(front?'#ifdef USE_CLEARCOAT\nif(hit146.z>.001)clearcoatNormal=normal;\n#endif\n':''))
    .replace('#include <output_fragment>',zone<2?'if(hit146.z>.001){endGlass95('+zone+'.0,'+coord+',hit146,0.,graze146,outgoingLight,diffuseColor.a);}\n#include <output_fragment>':
     'if(hit146.z>1.30)discard;else if(hit146.z>.001){vec3 cracks146=fracture93('+coord+',hit146,0.);float ink146=clamp(cracks146.x*hit146.z*.72+cracks146.y*.25,0.,.85);outgoingLight=mix(outgoingLight,vec3(.62,.67,.68),ink146);diffuseColor.a=max(diffuseColor.a,ink146);} \n#include <output_fragment>');
  };
  mat.customProgramCacheKey=()=> '930glass146-'+zone;mat.side=THREE.DoubleSide;mat.opacity=.20;m.material=mat;
  c.porschePanes146.push({m,zone,hit,second,rest});
 });
}
function porscheCrack146(c,point,dir,energy){
 for(const [zone,dose] of glassLoads94(c.def,point,dir,energy)){
  for(const a of c.porschePanes146||[]){if(a.zone!==zone)continue;const h=a.hit,s=a.second,old=h.z;
   const box=a.m.geometry.boundingBox||(a.m.geometry.computeBoundingBox(),a.m.geometry.boundingBox);
   const p=zone<2?new THREE.Vector2(clamp(point.x,box.min.x+.03,box.max.x-.03),zone===0?box.max.z-.035:box.min.z+.035):new THREE.Vector2(clamp(point.z,box.min.z+.03,box.max.z-.03),clamp(point.y,box.min.y+.025,box.max.y-.025));
   let severity=clamp(old+dose*.48,0,2.4);
   if(old===0)h.set(p.x,p.y,severity,Math.atan2(point.x,point.z)*.96);
   else{h.z=severity;if(zone===0&&Math.hypot(p.x-h.x,p.y-h.y)>.19){if(s.z<=.001)s.set(p.x,p.y,Math.min(1.7,dose*.55),-h.w+.74);else s.z=Math.min(2,s.z+dose*.24)}}
   const damage=c.hit36?.panes;if(damage)damage[zone]=Math.max(damage[zone],severity);
  }
 }
}
function porscheRepairGlass146(c){
 for(const a of c.porschePanes146||[]){a.hit.set(0,0,0,0);a.second.set(0,0,0,0);a.m.visible=true}
}
