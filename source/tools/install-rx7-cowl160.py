"""Install only the FD cowl repair into an arbitrary current index source."""
from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
p=Path(sys.argv[1]) if len(sys.argv)>1 else root/'dist/index.html'
s=p.read_text()
if 'function rx7Cowl160(' not in s:
    anchor='function levelS15(p){'
    assert anchor in s, 'Missing native-scan geometry anchor'
    s=s.replace(anchor,(root/'tools/rx7-cowl160.js').read_text()+'\n'+anchor,1)
if 'g.userData.rx7Cowl160=rx7Cowl160(' not in s:
    anchor="const m=new THREE.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;m.userData.kind='glb';"
    assert anchor in s, 'Missing final body finishing anchor'
    s=s.replace(anchor,"if(v6&&d.id==='rx7'){g.userData.rx7Cowl160=rx7Cowl160(g.attributes.position.array,g.attributes.normal.array,g.index.array);g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere()}\n  "+anchor,1)
if 'rx7Wipers160(group);' not in s:
    anchor="group.add(frozenMesh(lip,new THREE.MeshStandardMaterial({color:C('#181a21'),roughness:.88,side:THREE.DoubleSide}),0,'FD · inner seal'));"
    assert anchor in s, 'Missing FD glazing return'
    s=s.replace(anchor,anchor+'\n rx7Wipers160(group);',1)
if "fdSail160=d.id==='rx7'" not in s:
    a="const rise=conv?.036:d.id==='s15'?.088:.064,frontZ=Math.min(F+.012,first.z+.035);"
    b="const Y=inWindow?Math.min(yy,edge-.005):yy,sk=sample(s,Math.min(first.y,Y)-.012,zz)||nearFallback122(ta);\n     const sx=Math.max(x0of(i),Math.min(first.x,sk?.x??first.x)-.026)-.004*Math.sin(v*Math.PI);"
    assert a in s and b in s, 'Missing interior mirror sail geometry'
    s=s.replace(a,"const fdSail160=d.id==='rx7',rise=fdSail160?.016:conv?.036:d.id==='s15'?.088:.064,frontZ=fdSail160?Math.max(prev.z+.018,Math.min(first.z-.044,.515)):Math.min(F+.012,first.z+.035);",1)
    s=s.replace(b,"let Y=inWindow?Math.min(yy,edge-.005):yy;const sk=sample(s,Math.min(first.y,Y)-.012,zz)||nearFallback122(ta);\n     const sx=Math.max(x0of(i),Math.min(first.x,sk?.x??first.x)-.026)-.004*Math.sin(v*Math.PI);\n     if(fdSail160)Y=Math.min(Y,first.y+.009,surface('rx7',0,0,s*sx*100,zz*100).y-.018);",1)
if "fdWaist160=d.id==='rx7'" not in s:
    a="const z=conv?clamp(pZ+lerp(-.012,.011,sstep(0,1,u)),B+.024,.212):pZ+lerp(-.025,.025,sstep(.0,1,u)),glassY=windowBottom122(s,z)"
    b="const fdWaist160=d.id==='rx7',z=conv?clamp(pZ+lerp(-.012,.011,sstep(0,1,u)),B+.024,.212):pZ+lerp(-.025,.025,sstep(.0,1,u))-(fdWaist160?.062*sstep(.76,1,u):0),glassY=windowBottom122(s,z)"
    assert a in s, 'Missing inner door waist seal anchor'
    s=s.replace(a,b,1)
p.write_text(s)
