# V155: faster Mid Night inspection

`midnight-view155.html?model=rx7` is a standalone studio using the exact
production `mnLoad153` loader, same near/far model payloads, aperture atlas
and foil decals. It loads a single selected model, with source image
requests initiated alongside the NPC payload. Selected cars remain cached
on the page. No gameplay, original GLB mesh parser, garage generation,
damage atlases, track, postprocess, profile or VK bridge is initialized.
Old non-VK `?midnight=preview` links redirect to the standalone viewer.

The seven source images are copied byte-for-byte from the four editable
GLBs. The release builder masks only those image ranges in the gzip-packed
GLB transport, then the ordinary player loader reconstructs the original
GLB exactly with parallel image fetches. Other player models remain on
the existing transport. This avoids shipping duplicate texture data.
The original editable GLBs and all four NPC binary model files are unchanged.

Run `python tools/prepare-midnight155-textures.py` and refresh the inline
SPLIT155 metadata if the original source GLBs change. Build-release
validates metadata and regenerates the standalone JS from the actual
shared model/material source automatically.

First uncached download (HTML, viewer JS, Three.js, selected NPC binary,
exact source image bytes): RX-7 2.28 MB, Supra 2.21 MB, Skyline 2.37 MB,
Porsche 5.59 MB. Browser caches these as usual. The packaged game is
49.24 MB. No phone network timing was measured.

Actual standalone loader and all four near/far models verified using
native Canvas and Three r147; all nine original GLB bytes reconstructed
and compared exactly in the production loader. Normal Midnight
progression and Porsche mechanics tests pass. Cloud browser WebGL
not available, visual and load-time verification on iPhone pending.
