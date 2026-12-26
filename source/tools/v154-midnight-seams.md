# V154 — Mid Night NPC mesh seams and showroom

The V153 spatial voxel clustering independently changed vertices on opposite
sides of UV/material boundaries and did not retain the original draw order.
V154 regenerates all four NPC cars from the actual intact prepared player
models. A quantisation-equivalent weld precedes constrained manifold
edge-collapse QEM. Source boundaries and authored shade/mask transitions
remain locked; the link, normal, and UV tests prevent new holes and inversions.
Mirrored transforms maintain proper triangle winding. Per-mesh render order
is retained, and the player models remain unchanged.

Build sequence for NPC assets:
```sh
NODE_PATH=<native canvas dependency path> node tools/bake-midnight153.cjs rx7 supra r34 p930
python tools/pack-midnight153.py
python tools/pack-midnight154-codec.py
```
The second packing stage chooses exact delta/zigzag varints or reversible
byte-plane shuffles per stream. The original quantised attribute bytes and
index arrays are unchanged after decode. The ordinary GLB release files
are losslessly gzipped for transport and decoded to the original bytes
before Three.js parses them, preserving source and visual fidelity.

The owner-only showroom uses the same production `mnLoad153` entry point:
`?midnight=preview&model=rx7` (rx7, supra, r34, p930) optionally
`&lod=far`. It does not read or write player saves, invoke VK storage,
start the tutorial, or unlock the hidden vehicle. Normal highway
event and save logic are independent.
