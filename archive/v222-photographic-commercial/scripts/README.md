# KAI commercial tools (V2.22, archived)

Local production of the 20-second commercial from the approved photographs only. Nothing here is part of
the site build. Renders go to the ignored `artifacts/` folder, never into `static/`.

Requirements already on the development laptop: Python 3.11 with `opencv-python`, `numpy` and `Pillow`,
plus the project's FFmpeg copy in `artifacts/phase2-tools/`. Run from the repository root with
`KAI_ROOT` set to it. The canonical masters are read from `KAI_MASTERS`, which defaults to the folder
recorded in ASSET_INVENTORY.md. Every source is opened read-only.

| Script                                  | Does                                                                                                                                                    |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `engine.py`                             | Camera (scale ≤ 1.06 over the cover fit, shift, roll; never samples outside the photograph), linear-light exposure ≤ 1, focus levels, transitions       |
| `film.py --concept A\|C\|F --out <dir>` | Renders the 600-frame, 30 fps film at 1920 × 1080 (`--size` to change) and an H.264 master; F is the selected candidate                                 |
| `parallax.py <dir>`                     | Concept B test (GrabCut layer over an inpainted plate); rejected, kept to reproduce the finding                                                         |
| `deliver.py <master> <dir>`             | Site copies under the site's names: 1248 × 704 and 936 × 528 H.264 with the site's settings at 30 fps, poster (frame 0), final still (0.1 s before end) |
| `identity.py <film> <out.json>`         | Fits a similarity transform from each shot back to its photograph (proves no warping)                                                                   |
| `motion.py <video>...`                  | Per-second change and optical-flow travel, cuts excluded                                                                                                |
| `sheet.py`, `pick.py`                   | Contact sheets from saved frames, or from exact frames read in order from a video                                                                       |

```powershell
$env:KAI_ROOT = (Get-Location).Path
python -I archive/v222-photographic-commercial/scripts/film.py --concept F --out artifacts/v222-film/F --workers 14
python -I archive/v222-photographic-commercial/scripts/deliver.py artifacts/v222-film/F/kai-commercial-v222-F-1920x1080.mp4 artifacts/v222-film/F/site
```

Replacing the site's film is a separate, owner-approved integration phase (new delivery files and hash
records in `src/lib/media/video-derivatives.json`).
