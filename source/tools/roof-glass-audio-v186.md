# Private V186 — glazing, roof material identity and vehicle sounds

## Body / glass
Measured side aperture projection of the prepared game shell (not the raw GLB).
The old scan pane missed small patches in S15 (up to 21 mm into the aperture),
AE86 (53 mm) and RX-7 (69 mm), as well as smaller areas in Chaser.
Native front and rear glazing remains on original scan geometry; the FD
windshield gets two measured tiny seam infills. Native side panes are now
continuous fitted surfaces with measured, individual left/right depths.
Every side opening retains its own drawn contour; 6.5 mm overlap is seated
under the flange and small inward-only adjustments follow actual scan depth
near the rim. Existing pre-fitted Supra, Skyline and 180SX openings use the
same edge seating without replacing their shapes. S2000 is still an open
roadster. Damage, side-specific fracture states and repair remain.

The old liner was double-sided and not registered with body damage, so a
crumpled roof could expose its gray fabric. Headliner faces the cabin and
roof fittings follow the body deformation field. Material-classification
normals stay at the original painted geometry while actual dynamic normals
still light crumpled metal. Roof paint wear from remote structural flex is
limited; local scuffs and deformation remain.

## Audio
12 player engine families and separate traffic classes; synthesized original
combustion pressure pulses, bank spacing, exhaust resonance, mechanical
texture, phase-aligned idle/load loops and continuous RPM. No recorded or
copyrighted music, no third-party sound assets. Sound is a procedural
approximation, not a verified recording. Exhaust, intake, cam and induction
parts, engine swap, throttle, actual/stock boost, shift, rev limiter, engine
seizure, cabin and tunnel all affect the mix. Blow-off, engine-specific
afterfire, tyre noise, impacts; VQ35 added to missing afterfire table.
Civilian passing vehicles and crew have class/engine-specific doppler
pass-by; highway horns only when stopped player obstructs a driver who has
no safe adjacent lane. Parked-car collision alarms emit local, finite
chirps; no alarm for columns or rails. Audio is bounded to a few continuous
layers and transient voices, not a new physics loop.

## Verification
Tests/audio-v186.cjs verifies each combustion/load waveform, sound parameters,
stock/tuned boost, swaps, limiter/engine stop, blocked horn gating, parked
alarm and pass-by. Tests/roof-glass-v186.cjs builds the actual eight game GLBs,
binds headlining to collision damage, checks stable paint attributes,
individual closed apertures, body shader and repair. Side projection checks
100% coverage in the intended contours away from subpixel edge rounding;
original body and glass shaders compiled with Mesa GLES. Porsche/Neo tests
verify their distinct implementations. Actual mobile audio quality and FPS
require listening and driving on the target device.
