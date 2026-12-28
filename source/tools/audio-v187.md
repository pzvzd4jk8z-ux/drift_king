# V187 sound rebuild

V186's single 2400-RPM synthetic pulse train was reported to sound thin.
V187 uses a 48-loop, four-RPM-anchor (1000/2500/4500/6500), 16 kHz
mu-law bank with phase-aligned crossfades. The browser only decodes the chosen
motor, not all twelve at once. Engine RPM, throttle, gear shifts, limiter,
engine swap, exhaust, intake, turbo, cabin and tunnel all drive the same
engine voice. The bank includes new original sound waves shaped by averaged
harmonic-energy measurements of real recordings; for the self-published
F20C, 4A-GE and CC0 Supra dyno recording selected phase-locked grains
contribute to the wave. Commercial product previews and unreviewed CC
source files are used for reference spectra only, not copied into the game.
No soundtrack or recorded music is used. See engine187-credits.html.

The stronger low-mid response is both in the rendered bank and in a new
290 Hz low shelf (stock approximately 4.8–7.7 dB, larger exhaust adds more).
Overly loud pure turbo tone is reduced; exhaust pulses and gas turbulence
remain audible. Low-regime pitch is not a single 2400 RPM loop played at
1/3 speed. The bank retains each engine's exact firing order and all layers
run without per-frame allocation of new audio nodes. Impact sound is
rate-limited to avoid excessive simultaneous transients.

Sound Lab: engine187-audio.html. The JS is extracted from the exact game
audio object; no WebGL required. The user can hear each engine, compare
Stage 0 / Sport / Stage 3, switch exterior/interior and run an RPM sweep.

Rebuild (reference clips are not in the repo):
  OPENBLAS_NUM_THREADS=1 python tools/audio-v187-analyze.py /path/to/refs
  OPENBLAS_NUM_THREADS=1 python tools/audio-v187-render.py /path/to/refs dist
Then regenerate the Sound Lab runtime from the game audio section, run
node tests/audio-v187.cjs and the production release build.
The source measurement JSON retains only averaged numeric data and timestamps.
Tested numeric waveforms, individual RPM and phase/crossfade rates, engine stop,
tuning changes, factory boost, traffic horns, collision alarms, preview code
parity and runtime package build. Actual listening on the phone is required
to judge subjective quality and mobile speaker response.
