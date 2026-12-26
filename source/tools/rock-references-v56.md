# V56 rock surfaces

- **Mossy Rock**, Rob Tuytel / Poly Haven, CC0: https://polyhaven.com/a/mossy_rock . Original 1K color, OpenGL normal and displacement maps. Gray rocky material with actual lichen and moss; 512px color and GL normal. Original displacement reduced to 64x64 and baked into compact face geometry at build time. Rock063 ambientCG was evaluated as an alternate and rejected because its warm yellow-brown tone did not match the Japanese reference.
- **Mossy Stone Wall**, Amal Kumar / Poly Haven, CC0: https://polyhaven.com/a/mossy_stone_wall . Original 1K color and OpenGL normal, resized to 512px for mobile.

Only two shared diffuse/normal pairs replace the older procedurally generated rock/masonry diffuse/bump maps. The rock mesh retains existing wall edges and rail/collision geometry; the mild photo-derived relief is baked, not GPU-tessellated. No extra render pass.
