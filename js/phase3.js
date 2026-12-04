/* =====================================================================
   PHASE 3 · soundscape + secrets + finale
   1) music "breathes" with scroll speed (ducks while scrolling fast)
   2) easter eggs (timeline heart ×3, long-press a photo, tap the days counter)
   3) finale: typewriter → fireworks → countdown → replay
   Reads app.js globals (A, fadeTimer, VOL, muted, fire, chime, burst, shower, cnt, DAYS).
   ===================================================================== */
(function () {
  'use strict';
  var D = document, W = window, B = D.body;
  var reduce = W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, r) { return (r || D).querySelector(s); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  /* app.js top-level let/const are visible to later classic scripts by plain name */
  function g(name) {
    try {
      switch (name) {
        case 'A': return typeof A !== 'undefined' ? A : undefined;
        case 'VOL': return typeof VOL !== 'undefined' ? VOL : undefined;
        case 'fadeTimer': return typeof fadeTimer !== 'undefined' ? fadeTimer : null;
        case 'muted': return typeof muted !== 'undefined' ? muted : false;
        case 'fire': return typeof fire === 'function' ? fire : undefined;
        case 'chime': return typeof chime === 'function' ? chime : undefined;
        case 'burst': return typeof burst === 'function' ? burst : undefined;
        case 'cnt': return typeof cnt === 'function' ? cnt : undefined;
        case 'DAYS': return typeof DAYS !== 'undefined' ? DAYS : undefined;
      }
    } catch (e) {}
    return undefined;
  }

  /* ---- EDIT HERE: your own secret messages ---- */
  var EGGS = {
    heart: [
      'Oru secret: nee scroll pannum bodhu ellam, naan unna ninachitte irundhen 💗',
      'Kandupidichita? Nee romba smart 😘',
      'Ivlo neram intha heart-ah tap pannina… nee en heart-ah thaan tap pannita 🥹'
    ],
    back: {
      /* '2016': 'Indha photo pinnaadi oru kadhai…', */
    },
    backDefault: 'Indha photo-ku pinnaadi oru kadhai irukku… ❤️ Ask me about it 😉'
  };

  /* ============ 1) SOUNDSCAPE: music ducks while she scrolls fast ============ */
  (function () {
    var lastY = W.pageYOffset, lastT = performance.now(), speed = 0, duck = 1, ours = -1;
    W.addEventListener('scroll', function () {
      var y = W.pageYOffset, t = performance.now(), dt = Math.max(8, t - lastT);
      var s = Math.abs(y - lastY) / dt * 1000;           // px per second
      speed = speed * .6 + s * .4; lastY = y; lastT = t;
    }, { passive: true });
    setInterval(function () {
      speed *= .85;                                        // decays when she stops
      var tracks = g('A'), vol = g('VOL');
      if (!tracks || typeof vol !== 'number') return;
      var target = 1 - clamp(speed / 2600, 0, 1) * .4;     // never quieter than 60 %
      duck += (target - duck) * (target < duck ? .35 : .08);
      if (g('fadeTimer') != null || g('muted')) { ours = -1; return; }
      for (var i = 0; i < tracks.length; i++) {
        var a = tracks[i];
        if (a.paused) continue;
        var cur = a.volume;
        /* only touch the volume when it is "normal"; leave voice-note / slideshow ducking alone */
        if (Math.abs(cur - vol) < .015 || (ours >= 0 && Math.abs(cur - ours) < .015)) {
          var want = vol * duck;
          if (Math.abs(want - cur) > .006) { try { a.volume = want; ours = want; } catch (e) {} }
        }
      }
    }, 80);
  })();

  /* ============ 2) EASTER EGGS ============ */
  var egg = D.createElement('div'); egg.id = 'p3egg'; egg.setAttribute('aria-hidden', 'true');
  egg.innerHTML = '<div class="p3-card"><span class="p3-k"></span><p class="p3-t"></p><span class="p3-x">tap to close</span></div>';
  B.appendChild(egg);
  var eggTimer = 0;
  function showEgg(kind, kicker, text) {
    egg.dataset.kind = kind;
    $('.p3-k', egg).textContent = kicker; $('.p3-t', egg).textContent = text;
    egg.classList.add('on');
    clearTimeout(eggTimer); eggTimer = setTimeout(hideEgg, 7000);
    var bu = g('burst');
    if (bu && !reduce) for (var i = 0; i < 4; i++) (function (k) {
      setTimeout(function () { bu(W.innerWidth * (.2 + Math.random() * .6), W.innerHeight * (.35 + Math.random() * .3), ['💖', '✨', '💗', '🌸'][k]); }, k * 160);
    })(i);
    if (navigator.vibrate) navigator.vibrate(60);
  }
  function hideEgg() { egg.classList.remove('on'); clearTimeout(eggTimer); }
  egg.addEventListener('click', hideEgg);

  /* egg A: tap the heart on the timeline 3 times */
  var taps = 0, tapT = 0, heartIdx = 0;
  D.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('#hlh')) return;
    var now = Date.now(); taps = (now - tapT < 1400) ? taps + 1 : 1; tapT = now;
    if (taps >= 3) {
      taps = 0;
      showEgg('heart', 'Secret #1', EGGS.heart[heartIdx++ % EGGS.heart.length]);
    }
  });

  /* egg B: press-and-hold a photo → note on the back of the polaroid */
  var pressT = 0, px = 0, py = 0, swallow = false;
  D.addEventListener('pointerdown', function (e) {
    var p = e.target.closest && e.target.closest('.jstage .jp');
    if (!p) return;
    px = e.clientX; py = e.clientY; clearTimeout(pressT);
    pressT = setTimeout(function () {
      swallow = true;
      var y = (p.closest('.jy') || {}).dataset ? p.closest('.jy').dataset.y : '';
      showEgg('back', 'Back of the photo ✍️' + (y ? ' · ' + y : ''), EGGS.back[y] || EGGS.backDefault);
    }, 800);
  });
  D.addEventListener('pointermove', function (e) {
    if (pressT && (Math.abs(e.clientX - px) > 12 || Math.abs(e.clientY - py) > 12)) { clearTimeout(pressT); pressT = 0; }
  });
  ['pointerup', 'pointercancel'].forEach(function (n) {
    D.addEventListener(n, function () {
      clearTimeout(pressT); pressT = 0;
      if (swallow) setTimeout(function () { swallow = false; }, 400);   // never let the flag linger and eat a real tap
    });
  });
  D.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest('.jstage .jp')) e.preventDefault(); });
  /* the long-press must not also open the lightbox */
  W.addEventListener('click', function (e) {
    if (swallow) { swallow = false; e.stopPropagation(); e.preventDefault(); }
  }, true);

  /* egg C: tap "N days of us" → years · months · days */
  var daysAlt = false;
  D.addEventListener('click', function (e) {
    var d = e.target.closest && e.target.closest('.jy .days');
    if (!d || typeof g('DAYS') !== 'number') return;
    var start = new Date(2021, 11, 7), now = new Date();
    var y = now.getFullYear() - 2021, m = now.getMonth() - 11, dd = now.getDate() - 7;
    if (dd < 0) { m--; dd += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    daysAlt = !daysAlt;
    d.innerHTML = daysAlt
      ? '💞 <b>' + y + '</b> years <b>' + m + '</b> months <b>' + dd + '</b> days of us'
      : '💞 <b>' + g('DAYS').toLocaleString() + '</b> days of us';
  });

  /* ============ 3) FINALE ============ */
  var fin = $('#finally');
  if (!fin || reduce) return;
  var paras = [].slice.call(fin.querySelectorAll('p.fin'));
  var bigs = [].slice.call(fin.querySelectorAll('.finbig'));
  var origHTML = paras.map(function (p) { return p.innerHTML; });

  /* wrap every visible character in a span (keeps <b> etc.) so typing never reflows the page */
  function wrapChars(node, out) {
    [].slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var f = D.createDocumentFragment();
        Array.from(n.nodeValue).forEach(function (ch) {
          var s = D.createElement('span'); s.className = 'p3-c'; s.textContent = ch; f.appendChild(s); out.push(s);
        });
        n.parentNode.replaceChild(f, n);
      } else if (n.nodeType === 1) wrapChars(n, out);
    });
  }
  var chars = [];
  function prepare() {
    chars = [];
    paras.forEach(function (p, i) {
      p.innerHTML = origHTML[i]; p.style.transitionDelay = '0s';
      var c = []; wrapChars(p, c); chars.push(c);
    });
    bigs.forEach(function (b) { b.style.transitionDelay = '0s'; b.classList.add('p3-hold'); });
    fin.classList.remove('p3-done');
    var cnt = $('.p3-count', fin); if (cnt) cnt.remove();
    var rp = $('.p3-replay', fin); if (rp) rp.remove();
  }

  function ordinal(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function addCountdown() {
    var now = new Date(), y = now.getFullYear();
    var today = new Date(y, 11, 7), next = today;
    var dayMs = 864e5, startToday = new Date(y, now.getMonth(), now.getDate());
    var isToday = startToday.getTime() === today.getTime();
    if (!isToday && startToday > today) next = new Date(y + 1, 11, 7);
    var days = Math.round((next - startToday) / dayMs), yrs = next.getFullYear() - 2021;
    var el = D.createElement('div'); el.className = 'p3-count';
    el.innerHTML = isToday
      ? '<small>Today</small>Happy ' + ordinal(yrs) + ' anniversary, my love 💞'
      : '<small>Next 7th December</small><b>0</b> days to our ' + ordinal(yrs) + ' anniversary 💞';
    var after = bigs[bigs.length - 1];
    after.parentNode.insertBefore(el, after.nextSibling);
    var rp = D.createElement('button'); rp.className = 'p3-replay'; rp.textContent = '↺ Replay our story';
    el.parentNode.insertBefore(rp, el.nextSibling);
    rp.addEventListener('click', function () {
      if (typeof W.P1_reset === 'function') W.P1_reset();
      W.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(function () { prepare(); arm(); }, 1500);
    });
    var b = $('b', el), c = g('cnt');
    if (b && c && !isToday) c(b, 0, days, 1800);
  }

  var running = false;
  function play() {
    if (running) return; running = true;
    var flat = [];
    chars.forEach(function (c, i) { c.forEach(function (s) { flat.push([s, i]); }); });
    var k = 0, prev = null, last = 0;
    (function tick(t) {
      if (k >= flat.length) {
        if (prev) prev.classList.remove('cur');
        return endSequence();
      }
      var item = flat[k], ch = item[0].textContent, wait = 12;
      if (/[.,!?…]/.test(ch)) wait = 120;
      if (k && flat[k - 1][1] !== item[1]) wait = 450;      // pause between paragraphs
      if (t - last >= wait) {
        if (prev) prev.classList.remove('cur');
        item[0].classList.add('on', 'cur'); prev = item[0]; k++; last = t;
      }
      requestAnimationFrame(tick);
    })(performance.now());
  }
  function endSequence() {
    bigs.forEach(function (b, i) { setTimeout(function () { b.classList.remove('p3-hold'); }, 400 + i * 1100); });
    setTimeout(function () {
      var f = g('fire'), ch = g('chime');
      if (f) f(); if (ch) ch();
      fin.classList.add('p3-done');
      addCountdown();
      running = false;
    }, 400 + bigs.length * 1100 + 500);
  }

  var io;
  function arm() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { io.disconnect(); setTimeout(play, 500); }
    }, { threshold: .45 });
    io.observe(fin);
  }
  prepare(); arm();
  W.P3_reset = function () { prepare(); arm(); };   // used by the credits 'Replay' button
})();
