# V99 — load-specific door skins and three-dimensional rear-quarter collapse

Built on V98 and its photo-backed damage material and original car-specific
GLBs. The measured door limits (`detailing`, also used for the rendered
coach seams) now define a separate deformable skin with pinned hinge/latch,
sill, and belt edges. JZX100 has two separate door spans per side. Inward
intrusion, diagonal folding, a raised opposing lip and vertical/longitudinal
shear are driven by actual normal force, impact height and direction. The
existing shared structural field still carries load into adjoining metal.

The rear quarters use each GLB's detected wheel centers and radii. Separate
left/right load weights account for flank impact or offset rear compression.
The wheel opening's curved flange compresses and rolls radially/tangentially
in the y-z plane, while the sheet moves inward in x and buckles at the
shoulder; a raised lip can curl outward. The height band keeps low rail
contact different from a high collision. The rear-end field remains distinct
from flank impacts. Existing wheel/kit/optical attachment geometry receives
the same spatial field.

Found an additional source of rigid-looking quarter panels: after the
stage-2 sheet extraction, later collisions had previously bent only the
hidden original vertices, while the extracted mesh merely rotated on its
hinge. Its visible geometry now receives further permanent shape changes
until detachment, independent of the hinge pose; deterministic save replay
and static garage pose preserved. No new geometry, pass, textures, or per-
frame mesh updates. Resolution untouched. Tests compare real prepared GLB
positions to the old field with new terms disabled, exercise real impact
handler and exact replay, plus native geometry visual checks. Native
previews approximate lighting; not a live Safari/iPhone test.
