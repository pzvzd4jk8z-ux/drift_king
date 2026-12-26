# V116 — gesture camera controls

One shared canvas-only pointer controller serves the existing garage orbit,
the true RHD cockpit in the garage and on the track, the third-person chase
camera, and the hood view. The camera accepts a single-finger drag, a two-finger
pinch, mouse drag/wheel, and double tap to restore the default view. Interior
zoom changes optical field of view, not driver-eye position; chase zoom changes
actual orbital distance. Head yaw and chase azimuth can turn 360 degrees, with
bounded elevation. The neutral chase placement/aim and historical Norosan
height safeguards remain identical. Manual orbit blends to a car-centered aim.

Each camera pointer must originate on the game canvas; the existing accelerator,
brake, steering and handbrake have separate pointer captures. Moving a held
pedal finger does not turn the camera, and a non-primary camera touch works while
the accelerator is held. Pinch does not trigger a reset. Garage cabin swipes
never exit the cabin; view changes clear the target angle. The double-tap reset
returns the current view only. No changes to steering physics or resolution.

Verified using the real camera and actual event-binding functions: single swipe,
second/non-primary pointer, pinch, cancellation, pedal independence, fixed
interior eye, double tap, and default Norosan chase through 7,732 samples. The
actual iPhone touch/graphics session was not available for verification.
