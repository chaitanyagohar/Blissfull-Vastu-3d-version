# Media guide

The site uses local assets. Keep a record of the source, licence and any necessary consent before publication. Several image slots and the audio track have no documented licence in this repository.

| Asset | Placement |
|---|---|
| `public/media/courtyard.webp` | First panel, an illustrative courtyard generated with OpenAI ImageGen for this design |
| `public/media/study.webp` | Second panel and the Light chapter, a matching generated study with a brass armillary sphere |
| `interior` | Vastu service overview, detail and compact Vastu scene |
| `numbers` | Numerology service overview, service detail and compact numerology scene |
| `public/images/Anshikaa.jpeg` | Practitioner profile |
| `cta` | Closing booking invitation |
| `public/audio/ambient.mp3` | Optional sound, only requested after activation |
| `public/textures/planets` | Navagraha scene, credited to Solar System Scope in the footer |

To replace a slot, put an approved original named for the slot in `media-src/` (for example `interior.jpg`). Run `npm run media`, inspect the output and update alt text, focus, source and licence in [data/media.slots.json](data/media.slots.json). The portrait is configured separately in [data/media.ts](data/media.ts). Check desktop and mobile framing. The new courtyard and study are illustrative scenes, not photographs of client properties. Replace their WebP files directly if needed. The studio, jaali and dawn slots are reserved and unused by the page. Video processing requires FFmpeg on PATH or a local executable set via `FFMPEG_PATH`.
