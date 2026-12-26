# Drift King V121

V120 original scanned mirror geometry is unchanged. The individually traced
lens atlas gets a constrained one-texel edge extension and enclosed-pinhole
repair, using the existing measured depth to prevent spilling onto the
painted mount. At a scanned triangle/depth seam, adjacent atlas samples are
checked before excluding the surface. The original rubber rim remains.

Centre consoles are now continuous moulded surfaces with per-car width,
height, shape, colour and driver-oriented sweep. The real centre stack
joins the transmission tunnel and floor, with recessed shift-boot opening
and S15 cupholders; actual shift and hydraulic handbrake positions are
derived from the console itself. Separate control layouts, climate knobs,
cassettes, stereos, vents, ashtray covers, padded armrests and period-correct
switches replace the old stacked rectangular blocks. The A80/FD have
driver-oriented facias, AE86 has narrow period controls and ribbed boot,
R34 and S15 have separate silver trim, AP1 has the low radio shutter and
hazard/socket, and Chaser has amber display/vertical stereo. S2000 is still
open-roof. Upholstered door waist trim, floor carpets and continuous curved
sport buckets with real shoulder-belt slots and tensioned straps complete
the cabin. Static trim and shell geometry is batched, with native image
resolution unchanged.

Reference photos reviewed for console layout:
- S15: https://garage-defend.com/cars/inventory/nissan/666-nissan-silvia-s15-spec-r-for-sale-3674
- A80: https://toprankglobal.jp/stockdetail/55956/1994%20Toyota%20SUPRA
- FD: https://toprankglobal.jp/stockdetail/115605/1999%20Mazda%20RX-7
- AE86: https://collectingcars.com/for-sale/1985-toyota-ae86-trueno
- R34: https://toprankglobal.jp/stockdetail/97493/2000%20Nissan%20SKYLINE%20GT-R
- 180SX: https://toprankglobal.jp/stockdetail/105032/1993%20Nissan%20180SX
- AP1: https://mpartsworldwide.com/products/99-04-honda-s2000-ap1-oem-center-console-shifter-surround-arm-rest
- JZX100: https://gt-garage.221616.com/stock/51281536-2000-chaser-tourer-v-jzx100-dgreen/

Third-person camera resets on the rising accelerator control, using
shortest-angle smoothing. Pinch distance and pitch return to the native
chase position over roughly a second. Manual gestures while the accelerator
is held still work; fixed driver-eye and garage modes are unchanged.

Validation: real prepared GLBs for all 8 models; original body triangle
counts unchanged, clear road view, seat and center console geometry and
gear/handbrake mounts checked. Actual pedal event tested, 360-frame cockpit
stationkeeping, loading/replay and Norosan camera checks passed.
All eight body and glazing fragment shaders compiled in GLES3.
Native geometry previews are approximate; actual phone FPS/WebGL appearance
has not been verified.
