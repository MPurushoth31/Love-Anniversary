# V18 · Phase 1 (scroll + cinematic layer)

Content (text, photos, songs, videos) onnum mathala. Pudhusa add aana files: `css/phase1.css`, `js/phase1.js`.
`index.html` la 2 lines add, `sw.js` la cache version v30.

## Enna pudhusu
1. **Sticky chapters** – ovvoru year-um screen la pin aagum. Scroll panna 2nd photo pile mela "deal" aagum.
2. **Scroll word reveal** – story words, scroll panna panna oru oru word-ah light aagum.
3. **Heart timeline** (left edge) – scroll progress. 2 breakups la line gap-ah irukkum, head 💔 aagum; thirumba serum bodhu gold glow-oda join aagum.
4. **Act title cards** – Goodbye, Silence, Everything Changed, Sorry, Forever. Oru act-ku oru thadava mattum.
5. **Cinema letterbox** – breakup / silence / sorry acts la black bars slide-in, mathathula open.

## Tune panna
- Chapter scroll neelam: `css/phase1.css` la `--pin-extra:70svh` (kuraicha vegama pogum, kootna slow).
- Card text maatha / off panna: `js/phase1.js` mela `CARDS` (key delete = card off).
- Letterbox acts: `body[data-act="..."]{--lb:1}` lines (phase1.css keezha).
- Muzhusa Phase 1 remove: index.html la `phase1.css` + `phase1.js` lines delete.

## Safe fallback
- Reduced-motion on iruntha Phase 1 skip aagum (old design appears).
- Safari 16 / Chrome 90 kku keela (overflow:clip illa) old layout use aagum.

---

# V19 · Phase 2 (polish layer)

Pudhu files: `css/phase2.css`, `js/phase2.js`. `js/app.js` la 2 chinna edits (particles scroll-ku react aaga, "v18 phase2" nu comment irukku). `index.html` la Poppins font link remove.

## Enna pudhusu
1. **Photo tilt:** pinned photos mouse / finger-drag ku 3D tilt aagum + glare. Android phone la gyroscope-um work aagum. iPhone la permission prompt vendam nu skip pannirukken.
2. **Scroll-reactive particles:** per-act particles already irundhadhu (dust, rain, ash, hearts, petals, sparkles). Ippo scroll vega-ku depth-parallax + wind react aagum.
3. **Glass cards:** story box, "more moments" button, year chip la blur + gold sheen.
4. **Font cleanup:** Poppins remove (system UI font). Ippo 4 families: Playfair, Lora, Caveat, Great Vibes.
5. **Cheaper glows:** Dec 7 story box + "more moments" button la box-shadow animation → opacity pulse (weak phone la lag kuraiyum).

## Tune panna
- Tilt alavu: `js/phase2.js` mela `MAX_X`, `MAX_Y` (degrees).
- Wind strength: `js/phase2.js` la `d * .02`.
- Glass blur kuraikka / kootta: `css/phase2.css` la `blur(14px)`.
- Poppins thirumba vendum na: index.html font link la `&family=Poppins:wght@300;400;500;600` add, `--sans` line (phase2.css mela) delete.

---

# V20 · Phase 3 (soundscape + secrets + finale)

Pudhu files: `css/phase3.css`, `js/phase3.js`. `js/phase1.js` la `P1_reset` hook (Replay button ku).

## Enna pudhusu
1. **Soundscape:** vegama scroll pannaa music volume 40% varai kurayum, nilluna melum full aagum. (iPhone Safari la browser volume control-ah allow pannathu, so adhula work aagathu. Android/desktop la work aagum.)
2. **Easter eggs:**
   - Left timeline heart-ah 3 thadava tap → secret message.
   - Pinned photo-va 0.8s press & hold → "photo back" note (paper card).
   - "N days of us" tap → years · months · days.
3. **Finale (#finally):** words typewriter-ah type aagum → headlines → fireworks → "N days to our 5th anniversary" countdown (Dec 7 anniversary naal "Happy 5th anniversary" nu maarum) → "Replay our story" button.

## Tune panna
- Secret messages: `js/phase3.js` mela `EGGS` (heart messages, `back` la year-wise: `'2016': '...'`). Ippo irukkura lines placeholder, unga sonthama ezhudhunga.
- Duck alavu: `js/phase3.js` la `* .4` (kurachaa subtle, kootna adhigam).
- Typing vega: `wait = 12` (ms per character).
- Finale effects remove: `phase3.js` la "3) FINALE" section delete.

---

# V21 · Clothesline photos + blurred photo backdrop

`css/phase1.css`, `js/phase1.js`, `js/phase2.js` update aachu (stacked "deal-in" photo effect remove).

## Enna maariduchu
1. **Clothesline:** rendu polaroids oru string la clip-oda thongum, rendum eppavum full-ah theriyum. Idle-ah mella sway aagum, scroll vegatha ethavaru swing aagum (wind), tilt/glare-um work aagum. Mela vandhu drop aagum bodhu rendum onnaa settle aagum.
2. **Chapter length kuraiyudhu:** pin extra 70% → 38% screen (`--pin-extra`, phase1.css mela). Vegama pogum.
3. **Blurred photo backdrop:** active chapter-oda 1st photo blurred-ah background la glow aagum, chapter maarum bodhu crossfade. (`#friends` / `#love` section background-ah see-through aakki irukken, adhu dhaan reason.)

## Tune panna
- Backdrop strength: `.p4l.on{opacity:.9}` (kuraicha subtle) and `#p4bg:after` dark overlay (phase1.css).
- Backdrop dark alavu: `js/phase1.js` la `rgba(12,4,8,.45)`.
- Swing alavu: `.jp` la `* 1.8deg` (wind), `p1sway` keyframes la `1.1deg` (idle).
- Photos overlap kuraikka/kootta: `js/phase1.js` fitOne la `frac` (.46) and `xs` ([27,73]).

---

# V22 · Scrapbook photos + new 2018 call scene

1. **Clothesline remove.** Pudhu "scrapbook" layout: rendu polaroids big-ah, tape-oda, rendum full-ah theriyum. Landscape photos zig-zag (onnu mela-left, onnu keezha-right), portrait photos side-by-side (auto-pick, `fitOne` in phase1.js). Entry: rendum rendu pakkathula irundhu vegama vandhu "instant camera develop" (blur/sepia → sharp) aagum, apram mella float aagum. Blurred photo backdrop + tilt/glare/wind swing appadiye.
2. **2018 "Unknown" call scene** ippo Dec 7 "MiNi" call-oda same phone component (`.phone`, 5G status, dynamic island, pulse rings, Decline/Answer). Answer/Decline apram phone kulla chat reveal aagum. Pazhaya `.breakup-*` CSS (interactive-chapters.css) ippo use aagala, safe-ah delete pannalam.
   - Pudhu file: `css/phase4.css`, markup: `BREAKUP_2018` in `js/app.js`.

## Tune panna
- Photo size / overlap: `js/phase1.js` fitOne la `OV` (overlap), `sw * .6` (zig-zag width), `sw * .47` (side-by-side width).
- Phone size: `css/phase4.css` la `.bk-phone{width:min(80vw,17.2rem)}`.

---

# V23 · Full-width photos (no pinned empty space)

- Pin layout remove. Photos ippo natural scroll la, almost full-width (mobile: landscape 94vw, portrait 80vw, square 86vw). Desktop: rendu photos side-by-side, story keezha.
- Ovvoru photo thaniya viewport kulla varum bodhu side-irundhu vandhu "develop" aagum (blur/sepia → sharp), apram mella float. Scroll parallax + tilt + wind + tape appadiye.
- Photo size ovvoru photo-voda own shape-la irundhu calculate aagum (`sizePhotos` in js/phase1.js) so wide / tall / photo-strip ellam fit aagum. Tall photos max 76% screen height.
- Word reveal (story) scroll-ku ethavaru light aagum (unpinned).

## Tune panna
- Photo width: `js/phase1.js` `sizePhotos()` la `min(94vw,34rem)` etc.
- Overlap between photo 1 & 2: `css/phase1.css` la `.jp+.jp{margin-top:-1.1rem}`.

---

# V24 · Original photo quality

- Chapter photos-la irundha "aged" sepia + desaturate effect (2016 la 36% varai) remove. Ippo photo original colours, lightbox maadhiri.
- 3D tilt: touch/hover panra bodhu mattum on aagum; rest la photo plain 2D (sharpest). `will-change` remove.
- Pazhaya "aged" look thirumba vendum na `css/phase1.css` la `.jp.vis .jph img{filter:none}` line-ah `filter:sepia(var(--age,0)) saturate(calc(1 - var(--age,0)*.35))` nu maathunga.

---

# V25 · Lock screen (iPhone style)

Pudhu files: `css/phase5.css`, `js/phase5.js` (index.html la add aachu). Pazhaya `#pw / #open / tryOpen / ROAST` logic apdiye reuse aaguthu (hidden-ah irukku), so password check safe.

## Flow
1. **Lock screen:** live blurred photo backdrop (unga chapter photos 4, mella drift + crossfade), stars, floating hearts, shooting star. Periya clock + date, time-ku ethavaru greeting ("Good evening, Sandhiya 🌆"), "N days of us" chip, 3 notification cards onnu onnaa pop aagum. "Only for Sandhiya" handwriting-la write aagum.
2. **Fingerprint scan gag:** heart-fingerprint button-ah 1.4s press & hold → "Scanning love… ❤️" → "Heart detected 💗". Vegama vittaa "Konjam neram pidichuko 😘".
3. **Heart keypad:** 0-9 keypad, 6 heart dots fill aagum. Thappu → dots shake + roast message (pazhaya ROAST list), 3 thappu → "DD MM YY" hint, 5 thappu → mudhal number hint. Sari → heart open + light burst → pazhaya "Tap to begin" screen.
4. Desktop la keyboard digits + Backspace + Enter work aagum.

## Tune panna
- Notification messages: `js/phase5.js` mela `NOTES` (unga sonthama ezhudhunga, placeholders).
- Hold neram: `css/phase5.css` la `lkring 1.4s`.
- Photo backdrop remove: phase5.js la `photos()` function call delete (stars mattum irukkum). Data-saver on iruntha automatic-ah skip aagum.
- Wrong-attempt hints: `check()` la `wrong === 3` / `wrong >= 5`.

---

# V26 · Naalu pudhu sections

Pudhu files: `css/phase6.css`, `js/phase6.js`. Markup `js/app.js` la (FOGHEART, OPENWHEN, SEALED, CREDITS). Ellaa words-um `js/phase6.js` mela `CFG` la, ellam placeholders, unga sonthama maathunga.

| Section | Enga varum | Enna |
|---|---|---|
| Foggy glass `#fogglass` | 2026 chapters-ku apram, "Finally…" munnaadi | Mazhai window, fog. Finger-la wipe panna "MiNi ♥ Baavs" theriyum. 34% wipe aanaa fog clear + hearts. 9s apram "Clear it for me" button. |
| Open when… `#openwhen` | "10 Nandri" letters-ku apram | 4 envelopes → paper letter typewriter-la. 4-um padicha apram 5th gold letter. `until:'2026-12-07'` kuduthaa date lock. |
| Sealed gift `#sealed` | Ring (ACT SEVEN) apram | Countdown (days/hrs/min/sec). Dec 7 00:00 ku apram "tap pannu" → fireworks + message (+ optional photo/video). |
| Credits `#credits` | Kadaisi | Film credits roll (photo backdrop), end la "To be continued…" + Replay button. |

## Testing / tune
- Gift ippove paakka: URL kudaiya `?opennow` serunga (e.g. `.../index.html?opennow`).
- Gift date: `CFG.gift.date`. Photo/video: `CFG.gift.photo` / `CFG.gift.video`.
- Soft lock: date check browser la dhaan nadakkum, so page source paartha message therinjidum. Romba secret-ah irundhaa, anniversary anniku mattum file-la message add pannunga.
- Fog window glass-kulla touch scroll aagathu (wipe-ku), glass-ku veliya swipe panni scroll pannalam.

---

# V27 · Sealed gift: preview mode + checklist

## Gift epdi work aagudhu
- Date: `CFG.gift.date` (ippo `2026-12-07`). Sandhiya-oda phone/laptop local time 00:00 ku open aagum.
- Munnaadi: countdown (days/hrs/min/sec) + box tap panna shake + "Innum neram irukku da 😏".
- Date vandhaa (ippo page la irundhaalum, countdown 0 aagumbodhu): countdown maraiyum, box shake + hearts, "Ippo thirakkalaam! Tap pannu 🎁".
- Tap → lid thirandhu, fireworks, title + (photo/video) + message typewriter.

## Neenga test panna (Sandhiya-ku indha links anuppaadheenga)
| Link | Enna |
|---|---|
| `index.html` | Real mode. Ippo locked + countdown. |
| `index.html?preview` | Gift unlocked, open flow-ah test. "↺ Replay opening" button. |
| `index.html?giftin=20` | 20 second la open aagum. Countdown 0 aagura moment-ah rehearsal. |
| `index.html?giftdate=2026-12-02` | Vera date set panni countdown look paakka. |
Test links la neela "🧪 PREVIEW MODE" box theriyum; real link la theriyaadhu.

## Message-ah secret-ah vaikka (optional)
- Ippo message `js/phase6.js` la irukku, "view source" paartha therinjidum.
- Secret-ah vaikka: `CFG.gift.file = 'data/gift.json'` set pannunga. `data/gift.example.json` ah copy panni `data/gift.json` nu rename panni, Dec 7 anniku mattum upload pannunga. File illaadha varai inline message-ah fallback aagum.
- Photo/video: `photo` / `video` fields (gift.json la or CFG la). Video `.mp4` (H.264) use pannunga, iPhone-ku.

## Anuppa munnaadi checklist
1. `?preview` la open → message typo, photo/video load, fireworks, sound.
2. `?giftin=20` la live transition.
3. Normal link la banner illa, countdown correct.
4. Sandhiya-oda phone model la test (iPhone Safari-la video inline play).
5. Unga phone clock + timezone correct.

---

# V28 · Voice message fix + gift test tools

## Voice message (audio/ folder)
- Pazhaya code `fetch(HEAD)` vachu file-ah check pannichu. Adhu index.html-ah double-click panni (file://) open pannina fail aagum, apram `.mp3` mattum paarthadhu (iPhone Voice Memos = `.m4a`).
- Ippo: `<audio>` thaane file-ah try pannum. `voice-message.mp3 / .m4a / .aac / .wav / .ogg / .opus / .mp4 / .webm` ethu irundhaalum kandupidikkum. File://-la, localhost-la, hosted-la ellam work aagum.
- iPhone: browser volume-ah kuraikka vidaadhu, so voice play aagum bodhu paatu pause aagi, mudinjadhum thirumba play aagum.
- Progress bar-la tap panni seek pannalaam.
- Unga computer-la (file:// / localhost) open pannina, file kedaikkalana player kulla "Tried: …" nu detail kaattum. Real website la Sandhiya-ku "Your personal voice recording will be added here." nu mattum varum.
- Voice card `#endcard` kulla irukku, ring/maalai/thaali scenes mudinjapram dhaan theriyum.

## Gift test tools
1. Unga computer-la (file:// / localhost / 192.168.x.x) open pannaa gift section la neela test bar thaanaa varum: 🔓 Unlock now · ⏱ Opens in 15s · 📅 Real date · ↺ Replay.
2. Hosted site la: `?preview` link, illa "ONE LAST THING…" text-ah 5 thadava tap panni code (`CFG.gift.previewCode`, ippo `test2026`, MAATHUNGA) type pannunga.
3. Real link la (Sandhiya paakkum) test bar varaadhu.

---

# V29 · Voice message player (music-player style) + clean gift

## Voice message
- **Drag / seek:** timeline-ah finger-la drag pannalaam, edha idathula venumnaalum tap pannalaam. Mela `0:33 / 3:00` timing. ⟲10s / ⟳10s buttons-um irukku.
- **"First-la irundhu varudhu" bug:** Range support illaadha server-la (simple local server) audio seek aagaadhu, adhunaala 0:00 ku thirumba pogum. Ippo audio file-ah memory-la load panni play pannudhu, so ethu server-lum seek work aagum. (file:// la thaane seek work aagum.)
- **Vera audio kekkaadhu:** voice play aagumbodhu background music (ellaa songs) **pause** aagum (lower illa). Scroll panni scene maarinaalum, music button tap pannaalum music thirumba start aagaadhu. Voice pause / mudinjadhum music thaanaa continue aagum.
- Voice file: `audio/voice-message.mp3` (illa .m4a/.wav/…), file chinna-ah (2-5 MB) vaikkalaam, page load aana apram download aagum.

## Gift test bar
- Ippo default-ah yaarukkum theriyaadhu (computer-la / localhost-la kooda). Unga test-ku mattum: `?preview` link, illa "ONE LAST THING…" 5 thadava tap + code.
