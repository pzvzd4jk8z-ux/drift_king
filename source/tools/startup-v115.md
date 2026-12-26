# V115 — startup recovery

The full V114 car assembly and a clean browser DOM boot were reproduced with
real assets, but the cloud's WebGL context is unavailable, so the exact iOS
failure could not be reproduced. Startup no longer waits for all eight model
textures or unbounded synchronous damage replay: the selected true GLB is
loaded first and remaining models decode while the garage is idle. A selected
model download retries once; opening a race or a different car waits for that
actual model. Saved impact replay yields paint frames with progress, retains
the entire save, and still runs the original impact/pose/mechanical restoration
logic. A browser CPU-only diagnostic with real GLBs, a synthetic 100% damaged
S15 (12 saved hits) and the actual DOM/canvas reached the garage with its V114
cabin, 100% damage, and only the selected model decoded. Actual WebGL/Safari
was not verified. Early startup rejection/context loss now exposes a visible
error/retry instead of a permanent loader. No resolution downgrade or rollback.
