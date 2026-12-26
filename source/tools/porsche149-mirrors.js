// Actual authored 930 side-lens shape, not a second oval pasted over the
// housing. Three optical surfaces reuse one existing rear-camera capture.
function porscheMirrorMaterial149(old){
 const T=THREE,m=new T.MeshPhysicalMaterial({color:C('#b9c3c6'),metalness:.93,roughness:.065,clearcoat:.65,envMap:dynEnvRT.texture,envMapIntensity:.65,side:T.DoubleSide});
 const u=rearUniform123(new T.Texture());m.onBeforeCompile=sh=>{
  sh.uniforms.p149Picture=u.picture;sh.uniforms.p149Depth=u.depth;sh.uniforms.p149Ready=u.ready;sh.uniforms.p149Projection=u.projection;sh.uniforms.p149Origin=u.origin;sh.uniforms.p149Tan=u.tanHalf;sh.uniforms.p149NearFar=u.nearFar;sh.uniforms.p149HasDepth=u.hasDepth;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 p149UV;').replace('#include <begin_vertex>','#include <begin_vertex>\np149UV=uv;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
 varying vec2 p149UV;uniform sampler2D p149Picture,p149Depth;uniform float p149Ready,p149HasDepth;uniform mat3 p149Projection;uniform vec3 p149Origin;uniform vec2 p149Tan,p149NearFar;
 ${REAR_VIEW_GLSL123}`).replace('#include <tonemapping_fragment>',`if(p149Ready>.5){vec3 im=rearLookup123(p149Picture,p149Depth,p149UV,p149Projection,p149Origin,p149Tan,p149NearFar,p149HasDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,im*vec3(.94,.97,1.)*.90+vec3(.004,.006,.008),.98);}\n#include <tonemapping_fragment>`)
 };m.customProgramCacheKey=()=> '930-live-mirror-149';return {mat:m,u}
}
function porscheMirrors149(car){
 const T=THREE,found=[];car.bodyG.traverse(o=>{if(o.isMesh&&/^mirrorGlass[LR]__8$/.test(o.name))found.push(o)});car.mirrors118=[];car.porscheMirrorGlass149={};
 for(const o of found){const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,center=new T.Box3().setFromBufferAttribute(p).getCenter(new T.Vector3()),normal=new T.Vector3();
  // Mean outward surface normal; trim node only contains actual lens faces.
  for(let i=0;i<n.count;i++)normal.add(new T.Vector3(n.getX(i),n.getY(i),n.getZ(i)));normal.normalize();if(normal.z>0)normal.negate();if(Math.abs(normal.z)<.55)normal.set(Math.sign(center.x)*.18,0,-1).normalize();
  const right=normal.clone().cross(new T.Vector3(0,1,0)).normalize(),up=right.clone().cross(normal).normalize();let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;const q=new T.Vector3(),uv=new Float32Array(p.count*2);
  for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i).sub(center);const x=q.dot(right),y=q.dot(up);uv[i*2]=x;uv[i*2+1]=y;xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y)}
  const w=Math.max(.001,xmax-xmin),h=Math.max(.001,ymax-ymin);for(let i=0;i<p.count;i++){uv[i*2]=1-(uv[i*2]-xmin)/w;uv[i*2+1]=(uv[i*2+1]-ymin)/h}g.setAttribute('uv',new T.BufferAttribute(uv,2));
  const {mat,u}=porscheMirrorMaterial149(o.material);o.material=mat;const marker=new T.Group();marker.position.copy(center);marker.quaternion.setFromUnitVectors(new T.Vector3(0,0,-1),normal);marker.name='930 optical station '+(center.x<0?'L':'R');o.parent.add(marker);
  const slot=center.x<0?0:1,record={grp:marker,lens:marker,surface149:o,base:center.clone(),slot,fallback:mat,center123:u,fov:51,aspect:w/h};car.mirrors118.push(record);car.porscheMirrorGlass149[center.x<0?-1:1]={surface:o,marker,record};
 }
 const inner=car.porscheCenterMirror149;if(inner?.isMesh){const {mat,u}=porscheMirrorMaterial149(inner.material);inner.material=mat;car.centralMirror123={grp:inner,lens:inner,surface149:inner,slot:2,fallback:mat,center123:u,fov:47,aspect:4.34};car.mirrors118.push(car.centralMirror123)}
 return car.mirrors118
}
