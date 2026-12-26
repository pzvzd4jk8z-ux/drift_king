// V150: fitted 930 glazing only, preserving the original damage pipeline.
function porscheGlass146(c){
 c.porschePanes146=[];
 c.bodyG.traverse(m=>{
  if(!m.isMesh||!/^930 (curved front windshield|sloped rear window|main side glass|rear quarter pane)$/.test(m.name))return;
  const front=m.name.includes('windshield'),rear=m.name.includes('rear window'),p=m.geometry.attributes.position.array;
  const zone=front?0:rear?1:p[0]>0?2:3;
  const mat=m.material.clone(),hit=new THREE.Vector4(),second=new THREE.Vector4();
  // Clear, lightly cool-tinted automotive glass. The old pale diffuse
  // material reflected two bright coats and washed the interior white.
  // Keep the original one-layer fitted mesh and its individual crack data.
  mat.color.setRGB(.007,.019,.027);mat.roughness=.095;mat.metalness=0;
  mat.clearcoat=.18;mat.clearcoatRoughness=.095;mat.ior=1.52;
  mat.reflectivity=.51;mat.envMapIntensity=.92;mat.transparent=true;
  mat.opacity=.18;mat.depthWrite=false;mat.premultipliedAlpha=false;
  mat.side=THREE.DoubleSide;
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
    .replace('#include <output_fragment>',`
     // Retain the physically reflected real scene but compress HDR specular
     // energy separately from tint/transmission. This avoids opaque-looking
     // white sky/garage panels, while grazing reflections remain readable.
     float angle150=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
     float graze150=pow(1.-angle150,3.2);
     float inside150=gl_FrontFacing?0.:1.;
     // r147 renders transparent DoubleSide in separate BackSide/FrontSide
     // passes; BackSide changes GL winding and defines FLIP_SIDED.
     #ifdef FLIP_SIDED
     inside150=1.;
     #endif
     float alpha150=mix(1.-pow(.833333,1.+.52*graze150)+.018*graze150,
                        .075+.115*graze150,inside150);
     vec3 reflect150=max(totalSpecular,vec3(0.));
     #ifdef USE_CLEARCOAT
     reflect150+=clearcoatSpecular*material.clearcoat*.52;
     #endif
     float cap150=mix(.086,.205,graze150)*mix(1.,.53,inside150);
     float peak150=max(reflect150.r,max(reflect150.g,reflect150.b));
     reflect150*=cap150/(cap150+peak150);
     vec3 tint150=vec3(.007,.019,.027);
     outgoingLight=tint150+reflect150/max(alpha150,.001);
     diffuseColor.a=alpha150;
     // Original fracture and facet logic below sees the optical base layer.
     `+(zone<2?'if(hit146.z>.001){endGlass95('+zone+'.0,'+coord+',hit146,0.,graze146,outgoingLight,diffuseColor.a);}\n#include <output_fragment>':
     'if(hit146.z>1.30)discard;else if(hit146.z>.001){vec3 cracks146=fracture93('+coord+',hit146,0.);float ink146=clamp(cracks146.x*hit146.z*.72+cracks146.y*.25,0.,.85);outgoingLight=mix(outgoingLight,vec3(.62,.67,.68),ink146);diffuseColor.a=max(diffuseColor.a,ink146);} \n#include <output_fragment>'));
  };
  mat.customProgramCacheKey=()=> '930glass150-'+zone;m.material=mat;
  c.porschePanes146.push({m,zone,hit,second,rest});
 });
}
