# V114 — OEM interiors and first-person camera

The GLB player cars now use the same fitted/deformable cabin, body, bonnet and
window mesh for the garage and the first-person driving view. The camera eye
is measured from each car's actual front aperture and stays in its body space.
The camera no longer independently transforms a fake cockpit. Windshield
transmission and reflection have a separate interior setting; the laminated
fracture and facet shading are preserved. In the actual cabin, keep the body
metal, pillars and bonnet; hide only central baked scan furniture that could
intersect the separately modeled interior. The old fallback cockpit is only
built if the GLB is unavailable.

Reference images consulted (original representative Japanese/RHD versions):
- [S15 Spec-R, Motor Magazine](https://web.motormagazine.co.jp/_ct/17268214/album/16783162/image/16821199): white three-dial cluster and circular vents, metallic center surround.
- [A80 dashboard](https://www.eldesmarque.com/coches-y-motos/20260508/toyota-supra-a80-deportivos-clasicos_18_019092739.html): swept driver-oriented console and circular vents.
- [FD Mazda RX-7, CompleteCar](https://www.completecar.ie/car-reviews/article/Mazda/RX-7/RX-7_%281994_-_FD%29/1742/10488/2020-Mazda-RX-7-%281994---FD%29-review.html): central tachometer, round satellite gauges, curved fascia.
- [AE86 GT Apex, webCG](https://www.webcg.net/articles/-/49179): boxier 1980s panel, simple rectangular vents and horizontal controls.
- [R34, Autocar](https://www.autocar.co.uk/car-news/used-cars-used-car-buying-guides/used-car-buying-guide-nissan-skyline-gt-r-r34): distinctive MFD, analog cluster, silver fascia.
- [180SX Type X period image](https://favcars.com/wallpapers-nissan-180sx-type-x-rps13-1994-96-58577.htm): horizontal rectangular vents, analog instruments.
- [S2000 AP1 Honda original cockpit, Supercar Nostalgia](https://supercarnostalgia.com/blog/honda-s2000): arcing digital RPM scale, amber digital speed, wheel-side controls and open roof.
- [JZX100 Chaser Tourer V, Toprank](https://toprankglobal.jp/stockdetail/30699/1998%20Toyota%20CHASER): warm amber analog cluster, classic climate/radio stack, rectangular vents.

These are custom game meshes inspired by photographed interiors, not OEM CAD
or photographs stretched onto a generic dashboard. The sport bucket seats,
rear and side cage bracing (rear hoop only for the open AP1), and animated
hydraulic handbrake are the deliberately modified parts. Actual drive speed,
RPM and R34 telemetry drive the clusters. Static dash trim is batched by finish;
no extra render resolution reduction or change to chase-camera angle.
