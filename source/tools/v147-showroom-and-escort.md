# V147 — escort and Porsche inspection

## Mid Night
- Actual source and module remain identical. Crew order is determined by the actual overtake, not model index; visual identity is mapped by permanent NPC ID so changing formation never swaps cars.
- Cumulative accompaniment counts when any crew member is within 70m, player is moving and on the highway. Brief gaps pause the timer. Normal 132 seconds, QA 12 seconds. Minor civilian contact no longer invalidates the run; severe traffic impacts still can. Collision impulse threshold also replaces sticky impact44 flags on the crew.
- Compact traffic-aware line, earlier right-lane approach and waiting for gaps, no elapsed exit timeout while player is still accompanying. Real slip road and unlock unchanged.
- Actual adapter regression puts 36 same-direction plus 16 oncoming vehicles on the road, varies desired distance around 60m, generates a small collision using Vehicle.bump, and requires all four cars to park and the player to stop in the real PA. Stable identity across formation changes is checked separately.

## Read-only Porsche showroom
`?porsche=preview` only outside VK. Uses the identical live procedural `p930`, garage renderer and camera input. Automatically selects pristine default kit, hides buying/racing/tuning and the car list, keeps cabin/engine/rotation/zoom controls. No game storage reads/writes, onboarding, or profile migration from this mode; normal secret ownership and unlock conditions stay unchanged. `В игру` removes the preview parameter. Background GLB preload disabled for the showroom. Browser layout checked at 844×390, 568×320, 375×812 and 320×640; WebGL on a physical iPhone remains to be verified.

## Handling
- Fix constant steering angle offset at highway speed that requested excessive lateral acceleration. Speed/tyre-adjusted road rack, progressive, front-biased grip envelope and traction/yaw damping small-angle only. Full handbrake and deliberate low-speed power-over blend back to drift rack; no changes to base car geometry or existing settings.
- Actual 240Hz Vehicle tests on all 9 vehicles: sustained max binary steering at 100–200 km/h, stock and tuned variants, 120, 150 and 180 km/h real Wangan arc, and existing handbrake/tutorial sequence. Extreme speed beyond available grip and intentional slides remain possible. Device smoothness/feel not claimed until played on phone.
