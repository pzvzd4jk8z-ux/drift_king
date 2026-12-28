# Drift scoring and lap rewards (V195)

- Currency: 0.65 yen per point (previously 0.50). Normal earnings, checkpoints,
  clip zones and near misses share one award path; no save-key migration.
- A controlled moving slide (over ~32 km/h, angle 12–83 degrees, on the route with
  longitudinal movement) accrues 100 × speed/60 km/h × time multiplier × angle
  multiplier × existing wall multiplier per second. Speed contribution capped
  at 150 km/h. Time ramps from 1 to 3 over 20 active seconds. Angle ramps from
  1 at 12 degrees to 2 at 50–65 degrees, falls near a spin. Grace across a
  transition is 1 second. A hard impact reduces the unbanked chain to 40% and
  resets the duration; continuous contacts never repeatedly apply this penalty
  inside the same 0.65s window. Bank on lap crossing and retain the duration
  if drifting, bank once on normal finish of chain or returning to garage.
- Lap style: distance coverage (40), angle quality (30), longest linked drift
  (20), stability and transitions (10). Coverage normalized to route length
  and location (19–34%). Insufficient actual drifting limits all style criteria.
  D/C/B/A/S at 0/35/55/70/85, awards 0/300/750/1400/2300 points.
- Existing finish +1000 and checkpoints +400 remain. No actual rail/object/car
  contacts +850; no new damage +550, independent of initial damage. Recovery or
  teleport invalidates clean bonuses; repair does not erase damage history.
  Lap result includes all earned points since the previous finish, and cash.
- No payout for tutorial; its scoring and requirements are unchanged. No
  handling, model, tuning, crew or audio edits. Production byte/AST tests
  preserve all geometry, textures, and recorded V192 audio. Mobile WebGL
  performance and player driving feel require phone testing.
