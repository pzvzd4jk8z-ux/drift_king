from pathlib import Path
root=Path(__file__).resolve().parents[1]
def once(s,a,b):
 n=s.count(a)
 if n!=1:raise RuntimeError(f'{n}: {a[:90]}')
 return s.replace(a,b,1)
def mech(s):
 # Rear cap lies between rotating tyre and original fabric / interior wheel-house skin.
 s=once(s,"const xRear=[.655,.638,.607,.534,.446,.432,.430,.435,.465,.538,.601,.633,.650];","const xRear=[.655,.638,.607,.534,.493,.493,.493,.493,.493,.538,.601,.633,.650];")
 s=once(s,"return(f?.312:.405)+.010*Math.cos(pi*(u-.5))*(1-v)+ridge+web*Math.sin(pi*v)","return(f?.312:.477)+.010*Math.cos(pi*(u-.5))*(1-v)+ridge+web*Math.sin(pi*v)")
 s=once(s,"whmat=mat('textured wheelhouse underseal','#666367',.91,.08)","whmat=mat('matte black molded wheelhouse protection','#292b2d',.94,.035)")
 # More closely fit the outer painted edge; leave existing physical steering relief intact.
 s=once(s,"blend(f?lipRFront:lipRRear,u)+.015,blend(f?lipXFront:lipXRear,u)-.004","blend(f?lipRFront:lipRRear,u)+(f?.017:.009),blend(f?lipXFront:lipXRear,u)-.004")
 # The previous false front luggage geometry intruded through the actual wheelhouses.
 s=once(s,"box(front,'front luggage tub floor',0,.318,1.48,.96,.058,.88,shell);","const tub176=plate(front,'front luggage tub floor, tapered around wheel openings',[[-.307,1.04],[.307,1.04],[.307,1.60],[.37,1.73],[.43,1.90],[-.43,1.90],[-.37,1.73],[-.307,1.60]],.055,shell);tub176.position.y=.289;")
 s=once(s,"[[-.43,1.76],[.41,1.76],[.48,1.57],[.40,1.14],[-.40,1.14],[-.48,1.57]]","[[-.38,1.76],[.38,1.76],[.291,1.59],[.287,1.14],[-.287,1.14],[-.291,1.59]]")
 s=once(s,"box(front,'fuel tank upper press seam',0,.49,1.46,.88,.018,.58,steel)","box(front,'fuel tank upper press seam',0,.49,1.46,.605,.018,.58,steel)")
 s=once(s,"[[-.51,-.71],[.51,-.71],[.53,-1.25],[.38,-1.34],[-.38,-1.34],[-.53,-1.25]]","[[-.46,-.71],[.46,-.71],[.463,-1.25],[.38,-1.34],[-.38,-1.34],[-.463,-1.25]]")
 return s
def cabin(s):
 # Move cabin-facing soft trims behind the actual metal wheelhouse, not into the wheel aperture.
 s=once(s,"box(1.13,.027,1.36,0,.291,-.05,carpet,staticG,'floor carpet')","grid(16,18,(u,v)=>{const z=-.73+1.36*v,h=.457+.108*Math.max(0,Math.min(1,(z+.63)/.16));return[(2*u-1)*h,.305,z]},carpet,staticG,'floor carpet fitted around wheelhouse')")
 s=once(s,"const x=(u-.5)*1.12,y=.316+v*.45,z=-.74-.21*Math.sin(v*pi*.5)+.12*Math.pow(Math.abs(x)/.56,2);return[x,y,z]","const y=.316+v*.45,h=.457+.103*Math.max(0,Math.min(1,(y-.66)/.105)),x=(2*u-1)*h,z=-.74-.21*Math.sin(v*pi*.5)+.12*Math.pow(Math.abs(x)/.56,2);return[x,y,z]")
 s=once(s,"x=sx*(.58-.18*Math.sin(v*pi*.83)*Math.sin(u*pi))","x=sx*(.456-.090*Math.sin(v*pi*.83)*Math.sin(u*pi))")
 return s
for path,fn in [('tools/porsche149-mechanical.js',mech),('tools/porsche149-cabin.js',cabin),('dist/index.html',lambda s:cabin(mech(s)))]:
 p=root/path;p.write_text(fn(p.read_text()))
