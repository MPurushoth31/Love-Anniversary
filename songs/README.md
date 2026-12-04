# Sandhiya 10 Years – Song Folder Guide (V17)

**Rule: one section = one canonical folder. Do not create both year and descriptive-name folders for the same chapter.**

Put your own MP3/M4A/AAC/OGG/WAV/OPUS files directly into the matching folder. Use `01_`, `02_`, `03_` prefixes to control order. Multiple tracks in one folder play in that order. An empty scene folder falls back to `songs/default/`.

## 21 requested sections – one folder each

| # | Section | Use this one folder |
|---:|---|---|
| 1 | Intro typing scene | `songs/intro-typing/` |
| 2 | 10 YEARS · 2 BREAKUPS · 1 FOREVER — Sandhiya & Purushoth | `songs/intro-title/` |
| 3 | 2016 — Namba Vitu Kitta | `songs/2016/` |
| 4 | 2017 — 12th Exam Leave | `songs/2017/` |
| 5 | January 2018 — The Goodbye / Unknown Caller | `songs/2018-breakup/` |
| 6 | 2018 — 8 Months Silence | `songs/2018/` |
| 7 | 2019 — Friend for You, Wife for Me | `songs/2019/` |
| 8 | 2020 — Same Dress | `songs/2020/` |
| 9 | 2021 — The Long Gap | `songs/2021-long-gap/` |
| 10 | December 7, 2021 — Mobile Incoming Call | `songs/2021-incoming-call/` |
| 11 | Everything Changed — December 7, 2021 | `songs/2021-everything-changed/` |
| 12 | 2021 — December 7th chapter | `songs/2021-december-7th/` |
| 13 | 2022 — First Time Couple | `songs/2022/` |
| 14 | 2023 — Cafe Season | `songs/2023/` |
| 15 | 2024 — Same Love, Same Energy | `songs/2024/` |
| 16 | 2025 — Growing Up | `songs/2025/` |
| 17 | 2026 — Right Now | `songs/2026/` |
| 18 | OUR STORY ♾️ 2016–2026 | `songs/our-story/` |
| 19 | Finally… ❤️ | `songs/finally/` |
| 20 | Sorry, baby | `songs/sorry/` |
| 21 | 10 Varusham, 10 Nandri | `songs/10-nandri/` |

2018 is intentionally two separate folders: `2018-breakup` for the January goodbye and `2018` for the later 8 Months Silence chapter. 2021 is intentionally four separate music moments: Long Gap, Incoming Call, Everything Changed and December 7th.

## Additional existing sections

| Section | Folder |
|---|---|
| Then & Now | `songs/then-now/` |
| OUR MEMORY ARCHIVE | `songs/memory-archive/` |
| Surprise Me | `songs/surprise-me/` |
| Tiny Gifts | `songs/tiny-gifts/` |
| Chat – 1096 days | `songs/chat-1096-days/` |
| Our Numbers | `songs/our-numbers/` |
| Anniversary Reply / Say it: I love you | `songs/anniversary-reply/` |
| Proposal Ring | `songs/proposal-ring/` |
| Wedding – Mandapam, Maalai, Thaali | `songs/wedding/` |
| Happy 5th Love Anniversary / Season 2 | `songs/love-anniversary/` |

` songs/default/ ` is the fallback background playlist. Intro typing switches to Intro Title after the text finishes. Crossfades respond to both downward and upward scrolling. Press **Tap to Begin** once to allow browser audio playback.

## One-time cleanup for old duplicate folders

Run `CONSOLIDATE_SONG_FOLDERS.cmd` from the project root. It backs up old alias folders to your Windows TEMP directory, merges their audio into the canonical folders, removes the obsolete duplicate directories, and rebuilds `data/songs.js`. If the same filename has different audio content, both are kept with a safe renamed filename. Exact byte-identical duplicate tracks are merged once.

Old folder → canonical folder examples:

- `2016-namba-vitu-kitta` → `2016`
- `2017-12th-exam-leave` → `2017`
- `2018-january-goodbye` → `2018-breakup`
- `2018-8-months-silence` → `2018`
- `2019-friend-for-you-wife-for-me` → `2019`
- `2020-same-dress` → `2020`
- `2021` → `2021-long-gap`
- `2022-first-time-couple` → `2022`
- `2023-cafe-season` → `2023`
- `2024-same-love-same-energy` → `2024`
- `2025-growing-up` → `2025`
- `2026-right-now` → `2026`
- `dec7` → `2021-december-7th`
- `everything-changed` → `2021-everything-changed`
- `finale` → `anniversary-reply`
- `sorry-baby` → `sorry`
- `ten-varusham-nandri` → `10-nandri`

Audio files placed loose directly under `songs/` are not indexed. Move them into the section folder you intend; if unsure, keep them in a safe place until you choose the right scene.

## Rebuild / test

```bat
py toolsuild_manifest.py
py -m http.server 8000
```

Open `http://localhost:8000`, unlock once, then test the sections top-to-bottom and bottom-to-top. GitHub Actions regenerates the manifests after song/photo uploads.
