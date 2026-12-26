# V71 visibility correction
User reported V70 contact sparks too small and nearly invisible in the driving view. Keep the V70 single actual support point, directional fan, pool and emission frequency, but increase contact streak length multiplier from .26–.55 to .62–1.05, physical cap .32m to .64m, width multiplier .56–.91 to .91–1.39, hot tail luminance and contact lifetime .095–.21s to .15–.30s (occasional .39s). Explicit localized flag uses a third component of existing style attribute, not another draw call. Preserve camera depth and near-plane guards, with increased bounded view-space limit. General jumping spark and exhaust effect remain unchanged.
Native GLES, same 55 identical-position particles and random seed, compared V70 and V71 at 5m and 9m:
5m lit pixels 914 -> 3103, measured RGB signal energy 257132 -> 933495.
9m lit pixels 283 -> 969, measured signal energy 80831 -> 292297.
Visual inspection: longer warm individual streaks with visible heads; no screen-long lines. Previous exact 142 km/h collision test passed, real rail origin within 0.06m of one selected support. Actual iPhone play/FPS untested.
