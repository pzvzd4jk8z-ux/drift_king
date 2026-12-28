# V185 — Powertrain and crew calibration

All values in this file and in the garage are metric crank horsepower (PS), not wheel hp. 1 PS = 735.49875 W. Exact individual cars are distinguished from plausible, fictional crew configurations.

## Crew vehicles
| Build | In-game PS | Evidence/status |
|---|---:|---|
| Yoshida Special Porsche 930 | 610 | Reported period specification, 610 PS at 6200 rpm; Speedhunters reports approximately 620 hp at another rebuild. |
| Mid Night Mazda RX-7 FD | 500 | Game estimate; no identified chassis or dyno for our blue model. Comparable Pac Performance 13B conversion achieved 504 wheel hp; 500 crank PS is a plausible less extreme street/track tune. |
| Mid Night Toyota Supra A80 | 650 | Game estimate; silver model is inspired by crew, not a documented exact chassis. Garrett has documented 900+ hp 2JZ builds; 650 PS is a deliberately moderate high-output version. |
| Mid Night Nissan Skyline GT-R R34 | 650 | Game estimate; charcoal model is inspired by crew, not an identified exact chassis. HKS documents an 800 PS built 3.0L RB26 architecture. |
| Neo Project red BellusMare Z33 | 390 | Estimate from the exact red build's HKS GTS7040 listing; no published output located. HKS rates GTS7040 to about 400 PS. |
| Neo Project blue BellusMare Z33 | 400 | Neo Project exhibitor's published Auto Salon 2023 spec: VQ35DE, HKS GTS7040, 400 PS, 460 Nm. Used as representative same project configuration, not claiming the 2022 dyno was identical. |

Sources:
- https://ateliereaurouge.com/yoshida-specials-930-mid-night-club-members/
- https://automayt.github.io/speedhunters-archive/2015/10/finding-the-mid-night-racing-930/
- https://www.tokyoautosalon.jp/cars/detail/2798
- https://www.tokyoautosalon.jp/2022/cars/detail/99.html
- https://www.hks-power.co.jp/en/product/supercharger/gt2_universal/index.html
- https://www.hks-power.co.jp/en/product_db/supercharger/db/17636
- https://www.garrettmotion.com/news/newsroom/article/pac-performances-fd3s-mazda-rx7-single-garrett-turbo-kit-delivers-500-wheel-horsepower/
- https://www.garrettmotion.com/racing-and-performance/choosing-a-turbocharger/on-vehicle-performance-for-toyota-1jz-2jz-engine-platforms/
- https://www.hks-power.co.jp/thehks/en_skyline_gtr_bnr32.html

## Tuning
Engine-family-specific crank-PS potential for each compressor/turbo size and ECU, not a shared torque multiplier. The airflow gains of cams, intake and exhaust and RPM effects are applied to the engine curve. Fuel, heat exchanger, internals and ECU independently limit the compressor potential. E85 increases output only with corresponding calibration. The engine is not made more powerful simply by installing a radiator. Stage 3 denotes a complete upgraded engine, not a stock block. The ordinary cars' original stock definitions, save keys, part prices and parts inventory remain intact. NA stages stay NA; a turbo or compressor is an additional choice.

Reference envelopes, not asserted dyno measurements of the game builds:
- 1JZ Chaser: Garrett documents Adam LZ's 520 horsepower Chaser at Titan Motorsports; fully built big-turbo/E85 800–900+ PS is an aggressive game configuration, not guaranteed by any single part. https://www.garrettmotion.com/news/newsroom/article/adam-lz-jzx100-toyota-chaser-dyno-graph-1jz-engine-garrett-g25-660-turbo/ and https://www.cbsracingshop.com/en/2jz-swapped-drift-toyota-soarer (shop discusses forged 1JZ vs 2JZ for 800 hp target).
- 2JZ 3.4: HKS approximately 1000 PS. https://www.hks-power.co.jp/en/product/engine/capacity/2jzgte.html
- SR20DET: Garrett reports 485 wheel hp in a tuned S13. https://www.garrettmotion.com/fr/news/newsroom/article/adam-lz-480-horsepower-frappuccino-themed-s13-g25-550/
- 13B: Pac Performance 504 wheel hp; larger supported competition configurations are modeled separately.
- F20C: ScienceofSpeed supports S2000 fuel systems at 600 bhp, including higher supporting component tiers; modeled built turbo envelope, not an exact engine dyno score. https://www.scienceofspeed.com/scienceofspeed-gasoline-fuel-system-package-s2000-2000-05.html
- AE86: Toyota's real 4A-GE baseline and later 160 PS 20V architecture; NA tuning kept moderate; high-boost built race variant is an estimate. https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60003913/
- LS3: Chevrolet published 430 hp and cam-equipped LS variants in 480–525 hp range; built boosted tuning is an estimate. https://www.chevrolet.com/performance-parts/crate-engines/ls-lsx-engines/ls3-engine
- All values use power at crank: Garrett explains why wheels and crank differ. https://www.garrettmotion.com/knowledge-center-category/racing-and-performance/how-to-select-a-turbo-with-over-35-garrett-turbos-to-choose-from/

NPC acceleration limited by PS, mass, rolling and aero resistance, without overriding parking, passing and road-speed constraints. Neo Project retains 90 km/h ceiling and 60–70 km/h tight-corner pace. No assets, unlock flags, tuning ownership, or saving format changed.
