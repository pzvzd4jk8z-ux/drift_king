# V64 — forest slopes, sparse boulders, iPhone performance

All continuous natural cliff meshes, cliff fields/scans, masonry walls, seam and crest construction, and cliff loading are removed from the runtime. The original triangulated terrain, guardrails, existing tree locations/colliders, road physics, camera, fixed tree geometry, colors and wind remain. Existing undergrowth budget is redistributed into former cliff clearings without adding plants. Twelve isolated real CC0 scan boulders in the mobile lap (1,032 source-derived triangles, one static mesh, 2.745m closest road clearance); no rock wall or cliff projection. Desktop cap 21.

Mobile Touge profiling targets actual costly render work, not only scene triangle counts:
- Previously six cubemap views and one PMREM filter every six frames, even when parked. Now capture one face on separate frames and filter only a complete cube, at least 1s and ~24m between captures (slower under load). At 90km/h for 60s in scheduler simulation, 300 cube faces and 50 PMREMs instead of 3600 and 600. Stopped vehicles stop refreshing. Renderer state, visibility, XR, target, tone mapping and texture mip generation restored.
- Disable expensive repeated alpha-tested forest leaf shadows on mobile, retain near wood/car/rail shadows; keep visible 3D leaves and wind exactly. Desktop retains prior shadows.
- Bypass expensive day-map bloom pass only on mobile Touge. Tone grading, main anti-alias and Retina presentation preserved.
- Default auto mode maintains its original starting render resolution, separate adaptive budget for Touge; only sustained severe slowdown can lower internal 3D scale below prior 1.55 floor to 1.10. Full display canvas resolution is unchanged; explicit high/native modes unaltered. Other maps retain their own prior behavior.
- Release track-owned extra material maps and instancing buffers on map changes.

Tests: actual route builder all four maps, 1,304 forest camera checks (unchanged fixed tree meshes), mobile boulder budget and position clearance, real r147 paint reflection scheduler state mock and adaptive policy, 30 native GLES forest views with actual wind vertex shader. These are geometric, scheduler and native preview checks; actual iPhone frame rate is not measured. Previous cliff assets and reconstruction scripts are retained in the V63 history; only small boulder color texture is fetched by V64.
