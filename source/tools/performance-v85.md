# Drift King V85 — latency and frame pacing

## Gameplay controls
Removed only the three visible SVG labels on brake, throttle and handbrake. Their coordinates, button sizes, keyboard/touch bindings and aria-labels remain unchanged. Actual production CSS and SVG tested in cyberpunk and standard theme with the cloud browser's static QA page.

## Optimizations
- Exact static AABB hierarchy accelerates the global closest-track-segment query, with original tie-breaking and unchanged hint path and parking-floor logic. Verified 37,650 identical full projections on Touge, D1 and Wangan including exact endpoints, near and far track, with/without hints. Segment checks 59,965,545 -> 966,591, local Node benchmark approximately 2.25 s -> 0.16 s. This is not a measured phone FPS gain.
- Packed static forest UVs and vertex colours in GPU-friendly normalized formats. Same 142 detailed trees, 204,475 individual blades and 13,900 additional slope plants. UV/colour allocation 20,778,220 -> 8,758,866 bytes (~58% less); full range fits under 2.0, precision error <= .004. Bark retains repeating float UV; tree motion, position geometry, textures, materials and resolution remain.
- Terrain and slope generation yields between paint frames; foliage GPU buffer uploads batch under the loading overlay at 12 meshes per 32x32 offscreen render. This target does not affect the gameplay framebuffer. Start does not build the race map while loading the garage anymore. Map selection remains UI-only. Returning to garage hides the existing track rather than rendering it while hidden.
- Full resolution unchanged, identical source/display dimensions bypass one unnecessary presentation pass. Mobile shadows paced at approximately 30 Hz (slower under sustained load), avoid stacking with reflection work. Reflection cube face capture split across frames everywhere, garage probe completes once per visit rather than continuously rendering the static garage. Previous complete reflection retained between captures.
- Main camera/physics/vehicle effects remain at same rate. Mobile minimap ~20 Hz and dial ~30 Hz, with immediate updates for parking floor and theme. Message timeout uses frame dt.
- No smoke render or uploads when there are no active particles. Skid geometry draws only written slots and uploads only the dirty span. Traffic light arrays submit actual live points; empty hidden instance batches skip draws and uploads, active damage fragments and riders upload populated slots only.
- Old environment panels release their materials and geometry on map change.

## Verified
- Native EGL six views checked after packed vegetation; geometry/colour appearance preserved.
- Full road, parking floor, traffic collision, rider, drift, retina, loading, all four actual map-build regressions, and performance tests passed. 1,304 road visibility positions; forest triangle count and draw batch count unchanged.
- 60s garage reflection simulation: 6 faces / 1 PMREM total, 1,800 shadow frames, one overlap. Slow 40Hz race simulation: 120 faces, 20 PMREM filters, 1,200 shadow frames, one overlap. Real phone WebGL/frame time remains unverified.
