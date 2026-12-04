/* =====================================================================
   PHASE 6 · four new sections (markup is in app.js, look is css/phase6.css)
   A) fog glass   B) open-when letters   C) sealed anniversary gift   D) credits
   ===================================================================== */
(function () {
  'use strict';
  var D = document, W = window;
  var reduce = W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =================================================================
     EDIT HERE · all the words of the four sections
     (everything below is a PLACEHOLDER in your style: replace with your own words)
     ================================================================= */
  var CFG = {
    fog: {
      kicker: 'A small secret on the window',
      hint: 'Wipe the glass with your finger 🤍',
      caption: 'Mazhai-la ezhudhina maadhiri… namma peyar 💞'
    },
    letters: {
      title: 'Open when…',
      sub: 'Oru letter. Oru mood. Tap panni thira 💌',
      from: '— Baavs 💌',
      items: [
        { e: '🥺', t: 'Open when you miss me', until: '',
          body: 'MiNi…\n\nNaan ippo konjam dhooram-ah irukkalaam. Aana en manasu un kooda dhaan irukku.\nIndha letter padikkum bodhu, naan unna ghat-nu hug panren nu nenachuko 🤗\n\nPhone eduthu call pannu. Naan ready.' },
        { e: '😤', t: 'Open when you\'re angry', until: '',
          body: 'MiNi…\n\nKovam vandha, oru 10 second breathe pannu.\nNaan thappu panni irundha, sorry. Naan correct-ah irundha kooda, un kooda sandai podradhu enakku pidikkaadhu.\n\nVaa, pesalam. Hug mudhal, argument apram 😌' },
        { e: '🌙', t: 'Open when you can\'t sleep', until: '',
          body: 'MiNi…\n\nIdhu night, ellam amaidhiya irukku.\nUn thookam-ku naan onnum pannala, aana indha letter-ah mudikkumbodhu un kannu thaana moodum 😴\n\nSweet dreams, en uyire 🤍' },
        { e: '😊', t: 'Open when you want to smile', until: '',
          body: 'MiNi…\n\nSmile pannu, ippove! 😁\nUn smile-ku dhaan naan ivlo varusham wait pannen.\n\nEnna ninaichu sirichaa, adhu dhaan naan win panna dhinam.' }
      ],
      bonus: { e: '💛', t: 'Open when you\'ve read them all',
        body: 'MiNi…\n\nEllaa letters-um padichuta! 🥹\nIppo oru secret: indha letters-ah naan ezhudhumbodhu, ovvoru vaarthaiyum unna ninaichu dhaan ezhudhinen.\n\nI love you. Innum romba varusham, ippadiye 💞' }
    },
    gift: {
      date: '2026-12-07',                                  // opens at 00:00 on this day (her local time)
      kicker: 'One last thing…',
      lockedNote: 'Idhu December 7 anniku dhaan thirakkum 🤍',
      readyNote: 'Ippo thirakkalaam! Tap pannu 🎁',
      shake: ['Innum neram irukku da 😏', 'Peekaboo illa… wait pannu 🤭', 'Anniversary naal dhaan 💝'],
      title: 'Happy Anniversary, MiNi 💞',
      message: 'MiNi…\n\nIndha naal-ku naan romba wait pannen.\nUnakkaga oru chinna surprise vachirukken. Adhu enna nu naan ippo solla maaten 😉\n\nEnnaikum nee en kooda irukkanum. Ennaikum.\n\n— Baavs ❤️',
      previewCode: 'test2026',                            // type this after 5 taps on "ONE LAST THING…" on the real website (CHANGE IT)
      file: '',                                           // OPTIONAL: 'data/gift.json' = secret message file you upload only on the day (see notes)
      photo: '',                                          // e.g. 'photos/gift.jpg'  (optional)
      video: ''                                           // e.g. 'photos/gift.mp4' (optional)
    },
    credits: {
      title: 'MiNi & Baavs',
      tag: 'A true love story',
      blocks: [
        { r: 'Starring', l: ['Sandhiya (MiNi)', 'Purushoth (Baavs)'] },
        { r: 'Directed by', l: ['Destiny'] },
        { r: 'Written by', l: ['10 years of calls, goodbyes & comebacks'] },
        { r: 'Locations', l: ['Tower Park', 'Anna Nagar', 'Nungambakkam', 'Everywhere we ever stood together'] },
        { r: 'Filmed on', l: ['A phone. Mostly selfies 📱'] },
        { r: 'Stunt doubles', l: ['None. We did all our own fights 😅'] },
        { r: 'Special thanks', l: ['Every unknown call', 'Every “sorry”', 'Every “come back”'] },
        { r: 'Runtime', l: ['10 years and counting'] },
        { r: 'Disclaimer', l: ['2 breakups were harmed in the making of this film.', 'Forever was not.'] }
      ],
      end: 'To be continued…',
      endSub: 'Innum romba pages irukku 💞'
    }
  };

  function $(s, r) { return (r || D).querySelector(s); }
  function g(n) {
    try {
      if (n === 'burst') return typeof burst === 'function' ? burst : null;
      if (n === 'fire') return typeof fire === 'function' ? fire : null;
      if (n === 'chime') return typeof chime === 'function' ? chime : null;
    } catch (e) {}
    return null;
  }
  function vib(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }
  function once(el, cb, th) {
    if (!el) return;
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); cb(); } }, { threshold: th || .3 });
    io.observe(el);
  }
  /* type text into an element, one character at a time. returns { skip } */
  function typeInto(el, text, msPerChar, done) {
    el.textContent = '';
    var chars = Array.from(text), spans = chars.map(function (c) {
      var s = D.createElement('span'); s.className = 'p6c'; s.textContent = c; el.appendChild(s); return s;
    });
    if (reduce) { spans.forEach(function (s) { s.classList.add('on'); }); done && done(); return { skip: function () {} }; }
    var i = 0, last = 0, dead = false;
    function step(t) {
      if (dead) return;
      var wait = /[.,!?…\n]/.test(chars[i] || '') ? msPerChar * 7 : msPerChar;
      if (t - last >= wait) { spans[i].classList.add('on'); i++; last = t; }
      if (i >= spans.length) { done && done(); return; }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    return { skip: function () { dead = true; spans.forEach(function (s) { s.classList.add('on'); }); done && done(); } };
  }
  /* tiny blurred-photo canvases from the chapter photos (same trick as the lock screen) */
  function photoLayers(box, cls, max) {
    var conn = navigator.connection || {};
    if (!box || conn.saveData) return;
    var seen = {}, srcs = [];
    D.querySelectorAll('#main .jy').forEach(function (jy) {
      var im = jy.querySelector('.jp img'), s = im && (im.getAttribute('src') || im.dataset.src);
      if (s && !seen[s]) { seen[s] = 1; srcs.push(s); }
    });
    var n = Math.min(max, srcs.length);
    for (var i = 0; i < n; i++) (function (src, k) {
      var im = new Image();
      im.onload = function () {
        var c = D.createElement('canvas'), cw = 40, ch = 70; c.width = cw; c.height = ch; c.className = cls;
        var x = c.getContext('2d'), s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight), dw = im.naturalWidth * s, dh = im.naturalHeight * s;
        x.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
        c.style.animationDelay = (k * 7) + 's'; box.appendChild(c);
      };
      im.src = src;
    })(srcs[Math.round(i * (srcs.length - 1) / Math.max(1, n - 1))], i);
  }

  /* =================================================================
     A) FOGGY GLASS
     ================================================================= */
  (function fogGlass() {
    var sec = $('#fogglass'), win = $('#fgwin'), cv = $('#fgfog'); if (!sec || !win || !cv) return;
    $('#fgkick').textContent = CFG.fog.kicker; $('#fghint').textContent = CFG.fog.hint; $('#fgcap').textContent = CFG.fog.caption;
    var ctx = cv.getContext('2d', { willReadFrequently: true }), w = 0, h = 0, R = 26, done = false, drawing = false, lx = 0, ly = 0, lastCheck = 0;
    var hint = $('#fghint'), auto = $('#fgauto');

    function paintFog() {
      ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
      var gr = ctx.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(226,233,246,.94)'); gr.addColorStop(1, 'rgba(198,209,230,.97)');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < 520; i++) {                       // condensation speckle
        ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * .28) + ')'; ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2.2 + .4, 0, 6.2832); ctx.fill();
      }
    }
    function size() {
      var r = win.getBoundingClientRect(); if (!r.width) return;
      w = cv.width = Math.round(r.width); h = cv.height = Math.round(r.height);
      R = Math.max(20, Math.round(w * .075));
      if (!done) paintFog();
      /* rain drops on the glass */
      var dr = $('#fgdrops'); dr.innerHTML = '';
      if (!reduce) for (var i = 0; i < 15; i++) {
        var d = D.createElement('i'); d.className = 'fg-drop';
        d.style.cssText = 'left:' + (Math.random() * 96) + '%;--s:' + (6 + Math.random() * 7).toFixed(1) + 'px;--d:' + (8 + Math.random() * 9).toFixed(1) + 's;--dl:-' + (Math.random() * 14).toFixed(1) + 's;--h:' + h;
        dr.appendChild(d);
      }
    }
    function stroke(x0, y0, x1, y1) {
      ctx.globalCompositeOperation = 'destination-out'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.lineWidth = R * 2; ctx.shadowColor = '#000'; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.shadowBlur = 0;
    }
    function coverage() {
      var n = 0, t = 0;
      for (var gx = 0; gx < 22; gx++) for (var gy = 0; gy < 18; gy++) {
        t++; if (ctx.getImageData(Math.floor((gx + .5) / 22 * w), Math.floor((gy + .5) / 18 * h), 1, 1).data[3] < 70) n++;
      }
      return n / t;
    }
    function reveal() {
      if (done) return; done = true;
      cv.classList.add('gone'); win.classList.add('done'); hint.classList.add('off'); auto.hidden = true;
      sec.classList.add('revealed'); vib([30, 40, 30, 40, 120]);
      var bu = g('burst');
      if (bu && !reduce) for (var i = 0; i < 6; i++) (function (k) {
        setTimeout(function () { var r = win.getBoundingClientRect(); bu(r.left + r.width * (.2 + Math.random() * .6), r.top + r.height * (.3 + Math.random() * .4), ['💖', '✨', '💗', '🌸', '💞'][k % 5]); }, 200 + k * 170);
      })(i);
    }
    function pos(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    cv.addEventListener('pointerdown', function (e) {
      if (done) return; drawing = true; var p = pos(e); lx = p[0]; ly = p[1]; stroke(lx, ly, lx + .1, ly + .1);
      hint.classList.add('off'); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
    });
    cv.addEventListener('pointermove', function (e) {
      if (!drawing || done) return; var p = pos(e); stroke(lx, ly, p[0], p[1]); lx = p[0]; ly = p[1];
      var now = performance.now(); if (now - lastCheck > 250) { lastCheck = now; if (coverage() > .34) reveal(); }
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { drawing = false; if (!done && coverage() > .34) reveal(); }); });

    function autoWipe() {
      if (done) return; auto.hidden = true; hint.classList.add('off');
      var y = R, dir = 1, x = R, raf;
      (function go() {
        var nx = x + dir * 26; stroke(x, y, nx, y); x = nx;
        if (x > w - R || x < R) { dir *= -1; var ny = y + R * 1.5; stroke(x, y, x, ny); y = ny; }
        if (y > h - R * .5) return reveal();
        raf = requestAnimationFrame(go);
      })();
    }
    auto.addEventListener('click', autoWipe);

    size(); W.addEventListener('resize', function () { if (!done) size(); });
    once(sec, function () { size(); setTimeout(function () { if (!done) auto.hidden = false; }, 9000); }, .35);
  })();

  /* =================================================================
     B) OPEN WHEN
     ================================================================= */
  (function openWhen() {
    var sec = $('#openwhen'), grid = $('#owgrid'); if (!sec || !grid) return;
    var L = CFG.letters; $('#owtitle').textContent = L.title; $('#owsub').textContent = L.sub;
    var opened = {}, nOpened = 0, total = L.items.length, typer = null;

    var ov = D.createElement('div'); ov.id = 'p6letter'; ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML = '<div class="ow-paper" role="dialog" aria-modal="true"><button class="ow-x" type="button" aria-label="Close">✕</button><h4></h4><p class="ow-body"></p><div class="ow-sig"></div></div>';
    D.body.appendChild(ov);
    var paper = $('.ow-paper', ov), h4 = $('h4', ov), body = $('.ow-body', ov), sig = $('.ow-sig', ov);

    function close() { ov.classList.remove('on'); ov.setAttribute('aria-hidden', 'true'); if (typer) { typer.skip(); typer = null; } }
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('.ow-x')) close(); });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('on')) close(); });
    body.addEventListener('click', function () { if (typer) typer.skip(); });

    function openLetter(item, env) {
      h4.textContent = item.t; sig.textContent = L.from; sig.classList.remove('on');
      ov.classList.add('on'); ov.setAttribute('aria-hidden', 'false'); paper.scrollTop = 0;
      typer = typeInto(body, item.body, 22, function () { sig.classList.add('on'); typer = null; });
      vib(25);
      if (env && !env.classList.contains('opened')) {
        env.classList.add('opened');
        if (!item.bonus) { nOpened++; count(); }
      }
    }
    function count() {
      var c = $('#owcount');
      c.textContent = nOpened >= total ? 'Ellaa letters-um padichuta 💛' : nOpened + ' / ' + total + ' opened';
      if (nOpened >= total && bonusEnv.hidden) {
        bonusEnv.hidden = false; vib([20, 30, 20]);
        var bu = g('burst'); if (bu && !reduce) { var r = bonusEnv.getBoundingClientRect(); bu(r.left + r.width / 2, r.top + r.height / 2, '💛'); }
      }
    }
    function mk(item, i, bonus) {
      var b = D.createElement('button'); b.type = 'button'; b.className = 'ow-env' + (bonus ? ' bonus' : ''); b.dataset.e = item.e;
      var until = item.until ? new Date(item.until + 'T00:00:00') : null, locked = until && until > new Date();
      var s = D.createElement('span'); s.textContent = item.t; b.appendChild(s);
      if (locked) { b.classList.add('locked'); s.textContent = item.t + ' · 🔒 ' + item.until; }
      b.addEventListener('click', function () {
        if (locked) { b.animate && b.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 300 }); vib(40); return; }
        openLetter(bonus ? { t: item.t, body: item.body, bonus: true } : item, b);
      });
      return b;
    }
    L.items.forEach(function (it, i) { grid.appendChild(mk(it, i, false)); });
    var bonusEnv = mk(L.bonus, 99, true); bonusEnv.hidden = true; grid.appendChild(bonusEnv);
    count();
  })();

  /* =================================================================
     C) SEALED GIFT
     ================================================================= */
  (function sealedGift() {
    var sec = $('#sealed'), box = $('#sgbox'); if (!sec || !box) return;
    var G = CFG.gift, qs = location.search;
    /* ---- TEST TOOLS (for you, not for her) ----
       The test bar is HIDDEN by default (nobody sees it). It only appears when you:
       1) open a link with  ?preview   (or  ?giftdate=2026-12-02  /  ?giftin=15)
       2) or tap the small "ONE LAST THING…" text 5 times and type CFG.gift.previewCode */
    var force = /[?&](opennow|preview)\b/.test(qs), inSec = 0, ovDate = '';
    var mDate = qs.match(/[?&]giftdate=(\d{4}-\d{2}-\d{2})/), mIn = qs.match(/[?&]giftin=(\d{1,4})\b/);
    if (mDate) ovDate = mDate[1]; if (mIn) inSec = parseInt(mIn[1], 10);
    var state = 'locked', iv = 0, shakeN = 0, typer = null, bar = null, barLabel = null;
    var target = makeTarget();
    function makeTarget() { return inSec ? new Date(Date.now() + inSec * 1000) : new Date((ovDate || G.date) + 'T00:00:00'); }

    $('#sgkick').textContent = G.kicker; $('#sgtitle').textContent = G.title;
    var note = $('#sgnote'), count = $('#sgcount'), lockEl = $('.sg-lock', box), rv = $('#sgreveal'), media = $('#sgmedia');

    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    function tick() {
      var ms = target - new Date();
      if (force || ms <= 0) return ready(state === 'locked' && !force && sec._seen);
      var s = Math.floor(ms / 1000);
      $('#sgd').textContent = Math.floor(s / 86400); $('#sgh').textContent = pad(Math.floor(s % 86400 / 3600));
      $('#sgm').textContent = pad(Math.floor(s % 3600 / 60)); $('#sgs').textContent = pad(s % 60);
    }
    function ready(live) {
      if (state !== 'locked') return; state = 'ready'; clearInterval(iv);
      count.hidden = true; note.textContent = G.readyNote; lockEl.textContent = '🎁';
      box.setAttribute('aria-label', 'Open your anniversary gift');
      if (live) {                                   /* the countdown hit zero while she is looking at it */
        box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); vib([60, 50, 60, 50, 140]);
        var bu = g('burst'); if (bu && !reduce) { var r = box.getBoundingClientRect(); for (var i = 0; i < 5; i++) (function (k) { setTimeout(function () { bu(r.left + r.width * (.15 + Math.random() * .7), r.top + r.height * (.1 + Math.random() * .6), ['💖', '✨', '🎁', '💞', '🌸'][k]); }, k * 140); })(i); }
      }
    }
    function loadGift(cb) {                          /* secret message file (optional) falls back to the words in CFG */
      if (!G.file) return cb(G);
      fetch(G.file, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { cb(j ? Object.assign({}, G, j) : G); }).catch(function () { cb(G); });
    }
    function open() {
      state = 'open'; box.classList.add('open'); note.textContent = ''; vib([40, 40, 120]);
      var f = g('fire'), c = g('chime'); if (f && !reduce) f(); if (c) c();
      loadGift(function (X) {
        $('#sgtitle').textContent = X.title;
        rv.hidden = false; media.innerHTML = '';
        if (X.video) { var v = D.createElement('video'); v.src = X.video; v.controls = true; v.playsInline = true; v.preload = 'metadata'; media.appendChild(v); }
        else if (X.photo) { var im = D.createElement('img'); im.src = X.photo; im.alt = ''; media.appendChild(im); }
        setTimeout(function () {
          typer = typeInto($('#sgmsg'), X.message, 26);
          rv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 900);
      });
    }
    function reset() {                               /* put the gift back to its starting state (test tools) */
      if (typer) { typer.skip(); typer = null; }
      var vid = $('video', media); if (vid) vid.pause();
      box.classList.remove('open', 'shake'); rv.hidden = true; media.innerHTML = ''; $('#sgmsg').textContent = '';
      clearInterval(iv); state = 'locked'; shakeN = 0; target = makeTarget();
      count.hidden = false; lockEl.textContent = '🔒'; note.textContent = G.lockedNote;
      box.setAttribute('aria-label', 'Sealed anniversary gift');
      tick(); if (state === 'locked') iv = setInterval(tick, 1000);
      if (barLabel) barLabel.textContent = force ? 'gift UNLOCKED' : inSec ? 'opens in ' + inSec + 's' : 'real date: ' + (ovDate || G.date);
    }
    function mode(m) {
      force = (m === 'unlock'); inSec = (m === 'in15') ? 15 : 0; ovDate = '';
      reset();
      if (m === 'unlock') sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    function showBar() {
      if (bar) return;
      bar = D.createElement('div'); bar.className = 'sg-preview';
      bar.innerHTML = '<span>🧪 TEST MODE · <b></b> · intha link / mode Sandhiya-ku venaam</span>' +
        '<div><button type="button" data-m="unlock">🔓 Unlock now</button><button type="button" data-m="in15">⏱ Opens in 15s</button><button type="button" data-m="real">📅 Real date</button><button type="button" data-m="replay">↺ Replay</button></div>';
      barLabel = $('b', bar); sec.insertBefore(bar, sec.firstChild);
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-m]'); if (!b) return;
        if (b.dataset.m === 'replay') reset(); else mode(b.dataset.m);
      });
      barLabel.textContent = force ? 'gift UNLOCKED' : inSec ? 'opens in ' + inSec + 's' : 'real date: ' + (ovDate || G.date);
    }
    box.addEventListener('click', function () {
      if (state === 'ready') return open();
      if (state !== 'locked') return;
      box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); vib(60);
      note.textContent = G.shake[shakeN++ % G.shake.length];
    });
    once(sec, function () { sec._seen = true; }, .3);

    /* secret way in on the real website: 5 quick taps on the kicker + code */
    var kick = $('#sgkick'), kt = 0, ktime = 0;
    kick.addEventListener('click', function () {
      var now = Date.now(); kt = (now - ktime < 1800) ? kt + 1 : 1; ktime = now;
      if (kt >= 5) {
        kt = 0; var code = W.prompt('Test code?');
        if (code && code === G.previewCode) { showBar(); mode('unlock'); }
      }
    });

    if (force || mDate || mIn) showBar();
    note.textContent = G.lockedNote;
    tick(); if (state === 'locked') iv = setInterval(tick, 1000);
  })();


  /* =================================================================
     D) END CREDITS
     ================================================================= */
  (function credits() {
    var sec = $('#credits'), roll = $('#crroll'); if (!sec || !roll) return;
    var C = CFG.credits, html = '<h2 class="cr-title"></h2><div class="cr-tag"></div>';
    C.blocks.forEach(function () { html += '<div class="cr-block"><div class="cr-role"></div></div>'; });
    roll.innerHTML = html;
    $('.cr-title', roll).textContent = C.title; $('.cr-tag', roll).textContent = C.tag;
    [].slice.call(roll.querySelectorAll('.cr-block')).forEach(function (blk, i) {
      $('.cr-role', blk).textContent = C.blocks[i].r;
      C.blocks[i].l.forEach(function (t) { var p = D.createElement('p'); p.className = 'cr-name'; p.textContent = t; blk.appendChild(p); });
    });
    $('#crtheend').textContent = C.end; $('#crsub').textContent = C.endSub;
    photoLayers($('#crbg'), 'cr-ph', 5);

    var io = new IntersectionObserver(function (es) { sec.classList.toggle('go', es[0].isIntersecting); }, { threshold: .4 });
    io.observe(sec);
    roll.addEventListener('animationend', function () { sec.classList.add('finished'); });
    $('#crreplay').addEventListener('click', function () {
      sec.classList.remove('finished', 'go'); roll.style.animation = 'none'; void roll.offsetWidth; roll.style.animation = '';
      if (typeof W.P1_reset === 'function') W.P1_reset();
      if (typeof W.P3_reset === 'function') W.P3_reset();
      W.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();
})();
