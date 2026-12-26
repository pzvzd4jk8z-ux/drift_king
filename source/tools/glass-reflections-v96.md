# V96 — reflections split along the laminated fracture
The V95 windshield painted the two impact webs only after PBR lighting. The actual
normal and the clearcoat normal were still smooth. V96 uses the same impact UV,
rotation, reach and severity for both the original cracks and a new normal field.
The field is generated from connected complementary regions of the V95 red
channel (8129 regions, 8112 enclosed; no independent Voronoi cracks). Small
fragments tilt differently, outer open sectors taper, and the actual crack lips
get slight local roughness. The laminate remains in its frame. Two impact fields
compose at bounded slope. Both direct/environment specular and the procedural
garage strip use the perturbed normal before lighting; clearcoat follows too.
Stress whitening is deliberately weaker so it cannot hide the fragmented highlights.
One shared 1024² linear data map, 623 KiB on disk, about 5.3 MiB uncompressed
with mipmaps. Extra sampling only for damaged front glass. No geometry, render
resolution, side/rear shaders, damage thresholds, camera, or map changes.
Native A/B with actual GLB apertures plus the exact GLSL normal field and hook:
smooth reflected strip versus split reflections, with a second light direction.
No extra render pass. This is native GLES3 excerpt rendering with approximate
lights, not Safari/WebGL or an iPhone FPS measurement.

V96 checks: all eight real GLBs collision/state/repair/replay; 768 rail and 24 traffic contacts, 16 light rubs; all eight startup GLBs; four full patched Three r147 PBR fragment shaders compiled in GLES3 with cubeUV/clearcoat enabled. Four exact excerpt A/B views: 65,503–110,201 pixels changed by >8/255 on damaged fronts; clean/side/rear A/B identical.
