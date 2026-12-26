# V84: Vegetation on the Touge slopes

- Retains V83's 142 detailed near-road trees and all other map builders.
- Seeds colonies by route sector, side, exposed slope gradient, height, moisture and lateral bank distance, up to 50 metres beyond the road. Plants avoid the road, tree trunks and previously populated roots.
- Mobile: 13,900 additional plants, 10,978 above the local road level, 11,921 on slopes steeper than 0.30; 5,400 of them low sasa/grass colonies. Mix of ferns, grass, broad leaves and low bushes. Root positions follow the exact terrain and shoulder height. Close broadleaf plants have individual folded surfaces.
- 34,604 additional static triangles, no new material, no extra draw batches, no new shadow pass, and the same packed GPU wind uniform. Fixed orientation for all plants. No change to screen resolution, camera, trees, roads or physics.
- Terrain greens varied using existing world-space noise, retaining the existing forest-floor texture and natural leaf litter.
- Real scene test: 32 route sectors; 48 unchanged ground batches. Across 1,304 directions/positions the maximum ground triangles visible by frustum were 84,548; mean 43,447. Tree frustum counts unchanged. Native EGL inspection six road/slope views; no errors. Actual iPhone frame rate is unverified.
