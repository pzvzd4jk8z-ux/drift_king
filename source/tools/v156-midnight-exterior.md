# V156: exact exterior source, no foil rectangle

The root cause of the visibly broken wheel edges was not solely QEM. The
V153/V154 baker skipped any Mesh whose material was an array. This removed
the actual two-material `Fitted smooth stock arch cover` meshes on each
of RX-7, Supra and R34 (12 covers in total). The original player models
never had that omission.

V156 preserves original exterior indexed Float32 corner attributes,
local transforms, normals, original group ranges, per-group materials,
glass/optical surfaces, trim, fitted arch covers and source suspension
instances. No collapses or quantisation on the exterior. Only named
interior trim/control/hidden detail geometry uses constrained optimization;
far LOD omits tiny internal details. The racing loader can instance
repeated plain opaque parts using identical source geometry/material.
Custom shaders, material arrays and transparent passes remain separate.

The decal is larger metallic script strokes only (silver on RX-7,
Supra and R34; gold on Porsche). Transparent background, no border,
rectangle, subtitle or backing. Exact per-vehicle/LOD mounting cached
so no runtime sticker projection. Player Porsche marks follow their
actual damage members.

All 4 actual decoded exterior source corner streams were compared
against source hashes; 12 original grouped arch covers verified.
All original near/far exterior shader attributes, matrices, draw
groups and material assignments match. 28 captured PBR fragments
compiled in native GLES. The phone's WebGL rendering/FPS remain
unverified; native approximated material rendering is not a phone test.

Source NPC codecs are lossless. The production binary format moves
base64 stream contents into deduplicated binary extents and shares
identical geometry; original civilian/parking meshes also use reversible
byte-plane/XOR transport where smaller. Exact source data is reconstructed
before parsing. Versioned NPC fetch URLs avoid stale previous model caches.

Private V156 test package: 52.81 MB. This is intentionally above the
previous 50 MB VK budget because all exterior details are restored.
`PRIVATE_PREVIEW156=1 node tests/production-release-v142.cjs` validates
the private package; default still enforces the 50 MB target for VK.
The normal game save and player model file contents remain intact.
