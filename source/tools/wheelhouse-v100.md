# V100 — visible structures behind torn front and rear wings

The blue S15 garage screenshot showed featureless charcoal patches where
the outer skin had come away. The previous inner wheelhouse had a dark
planar extruded face and multiplied all outgoing light by 0.255. The
underlying structures therefore looked like opaque black stickers.
The new assembly deliberately retains small dark recesses/underseal where
they belong but does not apply the global darkening multiplier.

## Reference inspection (images used for observation only)
- [S15 disassembled front wheelhouse and loom](https://minkara.carview.co.jp/userid/2972505/car/2582502/5687695/note.aspx):
  factory pressed steel, tilted strut, circular seam around the arch, wiring.
- [S15 front frame repair](https://minkara.carview.co.jp/userid/2080204/car/1582410/4776716/note.aspx):
  primer/painted frame, beam mounting tabs and lamp pockets.
- [S15 front strut tower and factory stampings](https://sa-autocreate.jp/archives/51506998.html):
  rounded pressed ribs and flanges with spot welds.
- [Stripped S15 shell](https://buypartsfromjapan.com/products/nissan-silvia-s15-shell-non-rolling-chassis):
  curved wheel tub and dark underseal on bare shell.
- [BRZ rear quarter replacement](https://www.urasoejs.co.jp/blog/2024/02/88701/):
  inner quarter exposed, real structural perforations and domed tub.
- [Honda coupe inner rear quarter](https://honda-tech.com/forums/paint-body-84/93-prelude-rear-quarter-panel-replacement-many-pics-2206477/):
  pressed triangular strengthening folds, small openings and weld line.
- [Rear quarter replacement](https://www.goo-net.com/pit/shop/0174972/blog/1004388):
  distinct stamped steel, small access holes, inboard cavity rather than a black slab.

## Changes
- Fit both ends and upper line to the removed original GLB triangles; use
  detected wheel center/radius, and the original per-car side envelope.
  The apron recedes where the nose/tail narrows, with different front and rear
  outlines. No replacement exterior skin and no hard-coded S15 shape on
  other cars.
- Swept crowned wheel tub, rolled flange and spot welds, separate curved
  pressed apron with recesses, reinforcement beads, small actual service
  openings, perforated jamb and end mounting brackets.
- Actual spring/strut behind wheel, upper attachment rail and cable/clips.
  Muted painted/e-coat steel, localized road dirt and dark underseal;
  normal physically lit Standard materials with rough metal and low
  envmap intensity, not a black override or a stretched photo.
- A thin strip based on actual shared removed/remaining cut boundary gives
  exposed metal thickness along the torn edge. Exclude flattened door
  returns and limit the search to the extraction region. Retains the V99
  crush field, stages and hanging geometry.
- Inner structural parts receive 42% of outer-skin plastic deformation
  through the same contact field and saved hit history; torn outer edge
  receives full load. Only generated after damage; approximately 6k triangles
  and seven batches per wheelhouse plus one thin edge mesh. No change to
  rendering resolution or intact cars; reduced tube tessellation only for
  newly exposed parts.

Validation: real prepared GLB extraction, mesh and material checks and
native A/B geometry review. Native lighting approximates the game; live
Safari frame rate is not verified.
