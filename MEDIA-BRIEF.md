# Media guide

The site uses local assets. Keep a record of the source, licence and any necessary consent before publication. Several image slots and the audio track have no documented licence in this repository.

| Asset | Placement |
|---|---|
| `interior` | Opening compass, Vastu card, service detail and compact Vastu scene |
| `numbers` | Second compass slide, numerology card, service detail and compact numerology scene |
| `public/images/Anshikaa.jpeg` | Third compass slide and profile |
| `jaali` | Light chapter |
| `cta` | Closing booking invitation |
| `public/audio/ambient.mp3` | Optional sound, only requested after activation |
| `public/textures/planets` | Navagraha scene, credited to Solar System Scope in the footer |

To replace a slot, put an approved original named for the slot in `media-src/` (for example `interior.jpg`). Run `npm run media`, inspect the output and update alt text, focus, source and licence in [data/media.slots.json](data/media.slots.json). The portrait is configured separately in [data/media.ts](data/media.ts). Check circular crops and mobile framing. The studio and dawn slots are reserved and unused by the page. Video processing requires FFmpeg on PATH or a local executable set via `FFMPEG_PATH`.
