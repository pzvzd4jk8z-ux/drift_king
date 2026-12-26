# V72: body-linked attachments, smoke spread, optional cyberpunk UI

- Smoke expansion and lateral spread use a 1.25 multiplier. Rear-wheel origin, particle budget, lifetime and forward advection remain unchanged.
- Body shader aperture masks use immutable rest-space coordinates. Lamp assemblies, sockets, wiring anchors and trim follow cumulative body-space deformation. Hinged pieces retain local joint motion; repair restores the original geometry and hierarchy. Bounding blocks limit deformation work to nearby geometry; normals are flushed once per frame.
- The optional cyberpunk theme references the original GitHub index.html (c20d7c5e34ef05c2d680c4d47cda2e06e52bb005): neon pink/cyan, dark violet, Orbitron. Standard remains default; theme persisted in options. Control hitboxes, cameras, render scale, and track geometry are unchanged.

Validation: real prepared GLB rear-impact/attachment/repair checks for all eight cars; Chaser front-impact/socket checks; native geometry preview of Chaser before/after; deterministic smoke comparison against V71; browser HUD theme/layout mock using production markup and styles. No real iPhone FPS or live Safari WebGL playtest performed.
