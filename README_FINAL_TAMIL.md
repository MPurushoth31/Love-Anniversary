# Sandhiya site · FINAL

## 1. Upload panna munnaadi (neenga seiyyanum)
1. **Photos / songs / videos** folders-la unga real files irukkanum (ippo zip-la photos illa-na adhai add pannunga).
2. **Voice message:** `audio/voice-message.mp3` (illa `.m4a` / `.wav` …). Details: `audio/README.txt`.
3. **`index.html` la `YOUR-USERNAME` / `YOUR-REPO` (3 idam)** maathunga. Illana WhatsApp link preview (photo + title) varaadhu.
4. **Unga words (placeholders) maathunga:** `js/phase6.js` mela `CFG` (Open-when letters, Dec 7 gift message, credits), `js/phase5.js` mela `NOTES` (lock screen notifications), `js/phase3.js` mela `EGGS` (secret messages), `js/phase1.js` mela `CARDS` (act title cards).
5. **`CFG.gift.previewCode` ("test2026")** maathunga.

## 2. Test panna (Sandhiya-ku indha links anuppaadheenga)
- Unga computer-la `index.html` double-click: gift section la neela test bar (🔓 Unlock · ⏱ 15s · 📅 Real date · ↺ Replay).
- Hosted site la: `…/index.html?preview`, illa gift-oda "ONE LAST THING…" text-ah 5 thadava tap + code.
- Voice message: ring → maalai → thaali mudinja apram varum end card la.
- Lock password: `PASS` in `js/app.js` mela (ippo 071221). Keypad la DDMMYY.

## 3. Upload
GitHub Pages: ellaa files-um repo root la upload. Update pannaa `sw.js` la `const V='v48'` number-ah ethavadhu maathunga (cache refresh).
Sandhiya-ku link: `https://USERNAME.github.io/REPO/` (`?preview` illama).

## 4. Dec 7 anniku
- Gift 00:00 (avanga phone clock) ku open aagum. Message secret-ah vaikkanum na `data/gift.example.json` rename `gift.json` + `CFG.gift.file='data/gift.json'`, Dec 7 anniku upload.

## 5. Features
Lock screen (photo backdrop, scan, keypad) · cinematic acts + letterbox · full-width scrapbook photos · blurred photo backdrop · heart timeline · word-by-word story · 2018 call + Dec 7 call · fog glass "MiNi ♥ Baavs" · open-when letters · finale typewriter + fireworks + countdown · sealed Dec 7 gift · ring/wedding · voice message · movie credits · secrets (heart ×3, press & hold photo, tap days counter).
Detailed notes: `PHASE1_NOTES_TAMIL.md`.


---

## 6. App maathiri host panradhu (GitHub Pages) · step by step
1. github.com → **New repository** (peyar: ethavadhu, e.g. `our-story-7d3k`, **Public**, README add panna vendaam) → Create.
2. Indha folder-la **ellaa files-um (hidden `.github`, `.nojekyll` kooda)** upload pannunga. Photos niraya irundhaa **GitHub Desktop** (File → Add local repository → Commit → Publish/Push) use pannunga. Web upload-la oru thadava 100 files-ku mela aagaadhu, oru file 25 MB-ku mela aagaadhu.
3. Repo → **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
4. 1–2 nimisham apram link ready: `https://USERNAME.github.io/REPO/`
5. `index.html` la `YOUR-USERNAME` → unga username, `YOUR-REPO` → repo peyar (3 idam). Save → push. (Adhukku apram WhatsApp la link anuppina photo + title preview varum.)
6. Phone-la link-ah thirandhu oru thadava check: lock screen → scan → keypad → ... → end.

## 7. Sandhiya-ku "one click app"
- Link anuppunga (WhatsApp / Instagram / SMS). Tap pannaa browser la thirakkum.
- **Android (Chrome):** lock screen la "📲 Install as app" tap → "Install" → home screen la icon. Adhukapram icon tap pannaa full-screen app.
- **iPhone (Safari):** Apple direct install prompt thara maatan. "📲 Install as app" tap panna steps kaattum: **Share ⬆️ → Add to Home Screen → Add**.
- **WhatsApp tip (mukkiyam):** iPhone-la WhatsApp link in-app browser-la thirakkum, adhula "Add to Home Screen" illa. Mela "…"/Share → **Open in Safari**. Android-la "Open in Chrome" vandha adhai use pannunga. Neenga link-oda sethu "Safari / Chrome-la open pannunga" nu oru line anuppunga.
- Install pannina apram app thirakkumbodhu install button varaadhu. Photos oru thadava load aanapram offline-la kooda paakkalaam (songs/videos internet venum).

## 8. Update panna
Files maathi push panna: `sw.js` la `const V='v50'` number-ah maathunga. Apram avanga app-ah close panni thirumba open pannunga (illa 2 thadava open).

## 9. Privacy
Public repo-na link therinjavanga photos-ah paakkalaam. Repo peyar guess panna mudiyaadha maadhiri vaiyunga, link-ah avanga kitta mattum anuppunga. (`noindex` set irukku, Google-la varaadhu.)
