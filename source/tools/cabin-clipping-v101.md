# V101 — distorted body vs rigid cabin trim

Reproduced the exact blue Silvia S15 screenshot. The old
`buildGlbInterior` created an opaque unsegmented side box on each side
of the cabin, at fixed X = wIn. V99's deep body crush can move the exterior
door inward by up to 0.46 m; the rigid interior panel then sat outside
the damaged door, visually replacing its folds with a black rectangle.
This is geometry occlusion, not a damaged paint texture. V100's exposed
wheelhouse structures remain unchanged.

- Removed the two full-length opaque side boxes and their rigid stick-on
  armrests. Each model now has a sculpted, inset card aligned with its
  measured coach-line door boundary (two separate doors per side on
  Chaser; the S2000 retains its open cabin). Subtle moulded armrest and
  inset-pocket relief rather than a featureless dark plank.
- Index the prepared original GLB's exterior side triangles in Y/Z bins.
  Each subdivided trim vertex binds to an actual same-side skin triangle
  with barycentric coordinates, not to an arbitrary position in air.
  It retains its inboard offset and follows the exact outer-shell
  displacement in X/Y/Z after permanent damage (including rail rubbing).
- Divided floor edges and front/rear bulkheads follow the same skin
  correspondence with a stable centerline. The dark shelf is inset.
- Existing seats, dashboard, cage and instruments are retained. The cabin
  furniture that would otherwise emerge through a severely crushed side
  is locally squeezed against its actual matching outer-shell surface;
  subdivide the larger boxes so deformation is local. Unaffected parts,
  steering rig and central tunnel remain unchanged. No opacity hack,
  no removal of the cabin or cockpit, no per-render-frame deformation.
- Reset both the card and furniture geometry during repair; replay the
  same saved local impacts. No modifications to collision impulses, glass
  or wheelhouse geometry and no render resolution reduction.

Actual-GLB test `tests/cabin-clipping-v101.cjs` reproduces the rigid-wall
intersection and compares the same damaged original model with the old
fixed wall vs new trim. On S15, all 627 sample vertices of the impacted
door lay behind the old fixed wall; the new layered card has a minimum
0.144 m inboard gap to the same actual exterior anchor after 0.46 m
intrusion, with the opposite side unmoved. It also checks exact repair and
save replay. Native mesh preview approximates lighting and excludes
wheels; not a mobile Safari playtest.

Final validation across all eight real GLBs: every sampled door-card
vertex has a bound skin correspondence (627 per card, 4 cards on Chaser).
All tests passed three strong local side impacts, opposite-side preservation,
repair and exact recorded replay of cards and furniture. The S15 native
A/B reproduces the large black rectangle; final after-view shows the
folded blue body with neither the old rectangle nor the small dashboard/
seat rectangles from the first intermediate pass. Existing startup,
864 rail contacts, and 768 glass shocks plus 24 traffic contacts passed.
