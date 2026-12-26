# V120: original side mirrors, optical surface only

The owner rejected the replacement mirror housings and requested the exact
original shapes. V120 restores all original GLB mirror triangles, positions,
painted housing and mount. No new visible mirror geometry is used. It retains
V119's unrelated cockpit improvements and V118's fixed camera.

For each of 16 mirrors the original prepared source mesh was projected from
behind, and the lens outline was individually traced just inside the original
painted silhouette. A small mask (96 x 64 for each side) stores the coverage and
measured surface depth, rejecting the opposite painted shell. A smooth optical
normal is fitted to the actual rear surface, changing the shading rather than
the vertex positions. The native body shader applies the clear reflective
surface only to those original pixels. Real scene reflections still use the
same modest, visibility-gated 176 x 106 target and camera budget. Sampling of
the active render target is disabled during each reflection pass, restoring
uniforms and render state afterwards.

Validation: real source meshes, original positions and index buffers matched
byte-for-byte against the pre-removal survey for all 8 models. Original
triangle counts S15 126546, A80 28648, FD 50125, AE86 42120, R34 42577,
180SX 36581, AP1 39473, JZX100 51230. The cockpit road view ray remains
clear. Render pass, camera gesture, startup ordering and saved damage replay
checks passed. The native full GLES fragment shader is compiled with the
Three.js chunks. The rear surface masks were visually compared to the
original mesh texture in all 16 rear projections. No live iPhone FPS claim.
