# V153 — Porsche price, original optics, discreet bonnet locks, rebuilt Mid Night NPCs

Porsche price single source of truth ¥180,000; garage listing and button use the same value. Locked flag and existing ownership/cash/tuning are not rewritten. Test exact purchase and insufficient funds.

Real Yoshida 930 photo reference: [Dino Dalle Carbonare's 2015 dealer report](https://automayt.github.io/speedhunters-archive/2015/10/finding-the-mid-night-racing-930/) and [photo set, images 004/014/015/016/020](https://delessencedansmesveines.com/2021/04/930-turbo-yoshida-specials/). Clear fluted upper headlamps, red/amber rear lens pigments, smoky lower auxiliary covers, original lettering and atlas retained. Separate functioning-headlight uniform, existing stop lights and damage replay. Two 36mm discreet bonnet catches fit the actual source bonnet and follow it in collisions; lowered incorrectly protruding front upper strut caps and fuel filler seal. Native visual and real full optical shader compilation, physical damage and exact repair verified.

Mid Night's RX-7, Supra, R34, Porsche now use separately baked **real production buildCar/applyCustom** meshes with individualized styling, working lights, glass, wheel spin and original game material shader parameters. NPC-only reduction; unchanged eight player GLBs and Porsche source. Seam-aware quantization and shared near/far vertex buffers, gzip and compact attributes. Runtime loads separate LOD assets, preserving source and texture wrapper ownership. Near/far triangles:
- RX-7: source 231077; 44455 / 26511
- Supra: source 268676; 45265 / 27692
- R34: source 271103; 48800 / 30125
- Porsche: source 323818; 74503 / 39872

Four NPC files 4,084,179 bytes compressed; package 49.14 MB as tested. Original player geometry is not simplified. V152 follow timer, physical exits, minimap and interpolated motion unchanged. Tested all four actual NPC loader assets, required shader attributes and 28 full expanded fragment variants compiled against native GLES3, wheel groups, bounds, decals and full encounter, body impact/repair, V152 arch regression, Wangan scene builder and production manifest. Native preview approximate lighting only; iPhone WebGL/FPS not measured.
