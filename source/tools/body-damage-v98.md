# V98 — zone-specific sheet-metal deformation and stable hanging fenders

## Real vehicle reference review
Viewed 60 returned image thumbnails in five groups. Excluded duplicates,
repair/filler-stage pictures and views of the same damage where appropriate;
more than 40 useful distinct damage photographs remained. These are references
only; no external photo pixels are redistributed into the game.
Examples:
- [Dennisport Collision](https://www.dennisportcollision.com/projects.html):
  long, uneven door depression, sharp fold at overlapping door seam.
- [Bar Harbor Auto Body](https://www.barharborautobody.com/scott-1):
  bent low sill, broad deformation, paint transfer on narrow scrape.
- [Japanese Ogawara repair shop](https://www.ogawaharabankin.co.jp/line/):
  creased lower rocker metal with a long thin exposed edge.
- [Subaru door/step repair](https://www.carcon.co.jp/shop-report/shop-00401001/detail/70159/):
  long horizontal gouges and shallow surrounding bowl.
- [Mitsubishi structural side repair](https://www.do-blog.jp/ralph/article/4612/):
  local folded threshold and pillar while upper neighboring panel remains smooth.
- [Original Silvia S15 collision repair](https://blog.livedoor.jp/autolifehano/archives/2125746.html):
  off-center rear hit, compressed quarter, folded lamp pocket and bumper.
- [RX-7 FD3S collision repair](https://i-feelin.hatenablog.com/entry/2025/03/30/094653):
  inward rear quarter indentation with compressed sharp shoulder and intact paint.
- [Japanese drift event 180SX damage](https://www.hai-sya.com/column/gakudri-2019.html):
  corner scrape, narrow dark transfer streaks and torn panel edge.
- [Rear-end repair photos](https://mbp-japan.com/gifu/furuta/column/2101086/):
  trunk buckles upward in a broad uneven ridge next to crushed quarter.
- [Toyota rear quarter metal fold](https://www.do-blog.jp/paintman/article/1568/):
  large smooth reflecting surfaces separated by narrow sharp ridges.
- [Rear-quarter dent](https://www.fawknerbodyrepairs.com/prestige-smash-repairs.php):
  triangular folded arc over wheel, deep crease, surrounding glossy paint.

These show that a dent is not a uniformly dark soft round crater: large
off-center facets and slopes catch light even where enamel is intact; narrow
creases and scraped zones alone show primer/steel or surface transfer.

## Implementation
- Preserve V95 contact-height and direction logic / collision impulses.
  Added asymmetric compressed pocket, paired irregular folds, raised flanges
  and sill deformation on the impact-facing sheet only; rear impact compresses
  lamp/trunk area forward and buckles a local deck ridge with alternating lip
  and trough. Strong high impacts deform nearby posts more than lower sills.
  Opposite side remains unaffected. Existing displacement caps retained.
- Isolated body field shared by impact and loaded rail rub. Rub uses actual
  overlap and inward normal velocity at the rail; accumulates loaded travel,
  once at each of two thresholds per side zone. Zero-pressure brush only
  scuffs; these events never trigger glass break/detach. Store tagged events
  in existing hit log for deterministic replay, no extra per-frame mesh update.
- Deformation drives actual mesh normal orientation, transporting original
  authored normals through the change of averaged face orientation instead
  of replacing them wholesale by triangulation normals. A separate 2-float
  severity/abrasion attribute drives local primer, metallic chips and scuff
  streaks. Keep paint color and clearcoat on most folded surfaces; no added
  texture, persistent draw pass, or render-resolution change.
- Garage state skips wing spring and sinusoidal translation entirely, fixes
  hinge pose at the deterministic resting position even with stale racing
  speed. Race panels still sway with speed; the welded rear quarter can tear
  off only under a higher accumulated load than a bolted front fender.
- V97 hood/windshield interaction and all other glass appearance retained.

Verification: actual GLB collision/height tests, rail rubbing, real glass and
traffic impulse tests, body and trim shaders expanded/compiled in GLES3 with
color, map, envmap and clearcoat; native mesh renders use approximate lights,
not live iPhone Safari or measured FPS.

Final validation: 8 real GLBs with pressure samples from Vehicle.collide, exact scrape replay, stage-2 front/rear hinge pose unchanged for 240 garage frames despite stale 29 m/s speed, racing motion, stage 3 and repair. Eight full expanded PBR shader fragments compiled; 10 final RX7/Chaser geometry views and 8 hanging wing views. Measured 10.4 m/s side collision peak lower panel ~0.341/0.355 m versus V95 ~0.153/0.155 m; truck higher band leaves lower body nearly unchanged; rear deck peaks ~0.372/0.358 m. 864 rail cases, 768 glass shocks, 24 actual NPC collisions, 90-second fleet, 8 startup models, V97 hood tests RX7/Chaser.
