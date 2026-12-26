# V97 — optical fracture edges + hood/windshield interaction

- Existing V96 facet normals and clearcoat remain unchanged. The V95 red
  fracture texture is also unchanged. Its existing narrow gray-white crack
  core now receives a bounded scattering term (0.34 max blend), independently
  of environmental highlights. No widened grid, extra texture or render pass.
  Rear and sides use the existing paths.
- The front bonnet uses the existing per-car measured profile on impact.
  A loose latch goes into the existing stage 2 animation; normal forward
  wind pressure drives a stronger opening, while reversing or garage mode
  does not add wind load. Beyond ~63 degrees the damaged hinges buckle
  the two lid skins and their attached reinforcing ribs, forming a real
  tapered 3–9 mm slit along the overloaded hinge-side row. Fold is applied
  only once. The initial local bend no longer uses sinusoidal waves.
- Beyond 90 degrees, a bounded sample of actual posed bonnet skin vertices
  is compared with the real individual windshield XZ aperture and fitted
  surface. Only overlap within 9.5 cm triggers a direct glass contact.
  The windshield cracks from the actual impact point (instead of projecting
  to the frame), with a restrained local deflection up to ~2.3 cm that
  fades to zero at seals and frame. The bonnet rebounds and stops at this
  contact rather than swinging through the glass. Laminated windshield
  remains retained. Glass normals beyond the affected vertices are preserved.
- At sustained forward ~80 km/h the damaged open bonnet accumulates wind
  load for roughly half a second, then the hinge tears once and the panel
  is launched into existing debris physics. Engine bay stays visible.
  At 47 km/h it remains attached, reverse travel cannot tear it away.
- Save damage event flags (fold, detach, exact contact position, stop angle)
  alongside existing collision log; replay without airborne debris,
  and repair restores body, hood and window. Existing collision thresholds,
  side/rear glass, tracks, controls and display resolution are retained.

Verification: eight actual GLB hood/collision test cases; V97 final
contact-angle stopping refined and tested on the final implementation.
Four actual GLB windshield shader fixtures with V96 optical normals and
rim enabled/disabled in dim and lit scenes. Full Three r147 physical
fragment compiled with envmap/clearcoat enabled in Mesa GLES3; screenshots
use approximate lighting. Eight isolated real hood grid views on Chaser/RX7.
Startup loading test; 768 actual rail impulses and 24 traffic collisions,
16 light scrapes ignored. No live Safari/iPhone FPS measurement.
