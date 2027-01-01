
function rearGlazing221(d,cfg){
if(!cfg?.back||!cfg.r)return '';
const z0=Math.min(...cfg.back.map(q=>q[1]))*.01,z1=Math.max(...cfg.back.map(q=>q[1]))*.01;
const q=x=>x.toFixed(5),start=z0+(z1-z0)*.72;
return `
  if(vOP.z<${q(start)}&&vOP.z>${q(z0-.006)}){
   float rearDepth221=.01*sectionY(faceR,curveFR.zw,-cm.z,cm.x)-vOP.y;
   if(rearDepth221>.014&&rearDepth221<.166){
    float rearSpan221=texture2D(openingMap,clamp(fUV/1024.,0.,1.)).g*step(fUV.x,490.);
    if(rearSpan221>.96)discard;
   }
  }
 `;
}
