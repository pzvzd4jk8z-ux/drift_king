# V61 — natural woody anatomy
References inspected:
- [Nikko Botanical Garden, Japanese beech (Fagus crenata)](https://nikko-bg.jp/nikko-old/5_jokyo/species/Fagus_crenata.html): slender trunks, irregular ascending forks and delicate branched crown.
- [Nikko's official Suginamiki Park page](https://www.nikko-kankou.org/spot/38/): mostly upright cedar trunks, asymmetric branching.
- [Nikko's historic cedar avenue](https://en.japantravel.com/tochigi/suginami-cedar-avenue-in-nikko/32436): tapered trunks, basal flare and uneven bark.
These serve as visual reference only; the fictional course is not an exact scan.

Shape pass: each stem has a seeded asymmetric bend with stronger lower sweep for many maple/beech specimens, restrained sweep for cedar/cypress. Existing root position and collision radius preserved; non-cylindrical basal flare and tapered variable section rings. Woody fork height, branch curvature and secondary attachment angles vary; selected thick main limbs use an extra elbow. Cedar lower limbs droop slightly, upper twigs remain relatively upright. UV seam position and normalized normals match at closure. Bark shade varies subtly around the circumference and at mossy root bases. Branch tips and the canopy remain connected; V60 slow bend and leaf flutter continue to share the same world-fixed geometry. Camera, gauge, assets and physics remain unchanged.

Performance regression from actual production builder: 207,690 total tree triangles vs 203,140 V60 (+4,550, ~2.24% of tree geometry); 104 max tree draw calls unchanged, 163,828 max visible tree triangles over the 1304 camera samples, under existing 165,000 estimate cap. No extra render pass. This is a geometry estimate, not device FPS.

Verification: six isolated woody skeleton views (beech, maple, cedar from two sides), four matching road perspectives, twenty native-rendered camera path samples through a bend and open shoulder with identical phase and camera position in V60/V61, and full-lap immutable mesh tests. Native GLES rendering uses actual mesh/texture/wind but approximate lighting; it is not the actual WebGL game, a live phone drive, or a full shadow render. Phone FPS unmeasured.

Reproducible offline visual inspection (requires Node, Python/Pillow/NumPy, Mesa EGL/GLES):
1. `OUT=/tmp/forest-new node tests/forest-native-preview.cjs` (optional INDEX environment variable points at a prior index.html, whose assets must still be in dist).
2. `WIND_SHADER_OUT=/tmp/forest-wind-shader.json node tests/forest-wind-v60.cjs`
3. `python tools/forest-native-preview.py /tmp/forest-new`
These scripts export only to the chosen temporary directory and render native GLES contact-sheet frames. They do not modify the game.
