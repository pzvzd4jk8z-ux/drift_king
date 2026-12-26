# V113 — tire-damage events in the fictional fire animation

Each of the four existing animated tire zones can reach a one-shot damage
stage. The event is a brief pop, a bounded local smoke puff and a collapsed,
uneven rubber mesh around the original unchanged metal rim. The per-wheel bit
mask is persisted inside the existing fire snapshot, survives garage/reload,
and is restored by mechanical repair together with other fire damage. No old
pop is emitted when a saved mesh is reconstructed. The wheel's game traction
and rolling resistance change independently; normal intact-car controls and
render resolution are unchanged. Timings and curve parameters are artistic game
states only, not a physical tire-pressure or combustion model.
