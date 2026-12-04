/* =====================================================================
   PHASE 5 · LOCK SCREEN
   Builds an iPhone-style lock screen on top of the existing #lock element.
   The original password check (PASS, tryOpen, ROAST) is reused, nothing duplicated.
   ===================================================================== */
(function () {
  'use strict';
  var D = document, W = window;
  var lock = D.getElementById('lock');
  if (!lock) return;
  var reduce = W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lite = D.documentElement.classList.contains('lite');

  /* ---- EDIT HERE ---- */
  var NOTES = [
    { who: 'MiNi 💕', ic: '💌', msg: 'Nee eppo open pannuva nu wait panren 😘', t: 'now' },
    { who: 'MiNi 💕', ic: '🎁', msg: 'Unakkaga oru surprise irukku… ready-ah?', t: '2m ago' },
    { who: 'MiNi 💕', ic: '😏', msg: 'Password theriyum thaana? Namma first “I love you”…', t: '5m ago' }
  ];
  var SCAN_MS = 1400;            // how long she has to hold the heart (keep in sync with css lkring)

  function $(s, r) { return (r || D).querySelector(s); }
  function g(n) {
    try {
      if (n === 'PASS') return typeof PASS !== 'undefined' ? String(PASS) : '';
      if (n === 'ROAST') return typeof ROAST !== 'undefined' ? ROAST : [];
      if (n === 'DAYS') return typeof DAYS !== 'undefined' ? DAYS : null;
      if (n === 'NAMES') return typeof NAMES !== 'undefined' ? NAMES : null;
      if (n === 'tryOpen') return typeof tryOpen === 'function' ? tryOpen : null;
    } catch (e) {}
    return null;
  }

  var PW = g('PASS'), LEN = PW.length || 6;
  var title = ($('.script', lock) || {}).textContent || 'Only for Sandhiya';
  var question = ($('.hint', lock) || {}).textContent || '';
  var heartPath = ($('.heart svg', lock) || { innerHTML: '' }).innerHTML;
  var her = (g('NAMES') && g('NAMES').her) || 'Sandhiya';

  lock.classList.add('lk2');
  lock.dataset.step = 'scan';

  /* ---------- markup ---------- */
  var dotsHTML = ''; for (var i = 0; i < LEN; i++) dotsHTML += '<span>♡</span>';
  var keysHTML = '';
  '123456789'.split('').forEach(function (d) { keysHTML += '<button class="lk-key" type="button" data-k="' + d + '" aria-label="' + d + '">' + d + '</button>'; });
  keysHTML += '<button class="lk-key ghost" type="button" tabindex="-1" aria-hidden="true"></button>' +
    '<button class="lk-key" type="button" data-k="0" aria-label="0">0</button>' +
    '<button class="lk-key del" type="button" data-k="del" aria-label="Delete">⌫</button>';

  var root = D.createElement('div');
  root.innerHTML =
    '<div class="lk-bg"><canvas id="lk-sky"></canvas></div>' +
    '<div class="lk-ui">' +
      '<svg class="lk-lockic" viewBox="0 0 24 24" fill="none" stroke="#ffd9e0" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="rgba(255,217,224,.15)"/><path class="sh" d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' +
      '<div class="lk-name"></div>' +
      '<div class="lk-time"></div><div class="lk-date"></div>' +
      '<div class="lk-greet"></div><div class="lk-days" hidden></div>' +
      '<div class="lk-notes"></div>' +
      '<div class="lk-bottom">' +
        '<div class="lk-scanwrap" style="display:flex;flex-direction:column;align-items:center;gap:.7rem">' +
          '<button class="lk-scan" type="button" aria-label="Touch and hold to scan">' +
            '<svg viewBox="0 0 80 80" aria-hidden="true"><circle class="ring" cx="40" cy="40" r="37"/>' +
              '<path class="fp" d="M31 57c0-6 3-11 9-11s9 5 9 11"/><path class="fp" d="M24 57c0-11 7-19 16-19s16 8 16 19"/>' +
              '<path class="fp" d="M17 55c0-15 10-26 23-26s23 11 23 26"/><path class="fp" d="M40 57v7"/><path class="fp" d="M34 63c2 4 10 4 12 0"/>' +
              '<line class="beam" x1="20" x2="60" y1="44" y2="44"/></svg></button>' +
          '<div class="lk-cap">Touch &amp; hold to scan</div>' +
        '</div>' +
        '<div class="lk-pad"><div class="lk-q"></div><div class="lk-dots" aria-live="polite">' + dotsHTML + '</div><div class="lk-msg"></div>' +
          '<div class="lk-keys">' + keysHTML + '</div></div>' +
      '</div>' +
    '</div>' +
    '<div class="lk-burst"></div><div class="lk-big"><svg viewBox="0 0 24 24">' + heartPath + '</svg></div>';
  var firstOld = lock.firstChild;
  while (root.firstChild) lock.insertBefore(root.firstChild, firstOld);

  var ui = $('.lk-ui', lock), timeEl = $('.lk-time', lock), dateEl = $('.lk-date', lock);
  $('.lk-name', lock).textContent = title;
  $('.lk-q', lock).textContent = question;

  /* ---------- greeting, clock, days ---------- */
  function greet() {
    var h = new Date().getHours(), w;
    if (h < 5) w = 'Still awake, ' + her + '? 🌙';
    else if (h < 12) w = 'Good morning, ' + her + ' ☀️';
    else if (h < 17) w = 'Good afternoon, ' + her + ' 🌸';
    else if (h < 21) w = 'Good evening, ' + her + ' 🌆';
    else w = 'Good night, ' + her + ' 🌙';
    $('.lk-greet', lock).textContent = w;
  }
  function tick() {
    var d = new Date(), h = d.getHours() % 12 || 12, m = ('0' + d.getMinutes()).slice(-2);
    timeEl.innerHTML = h + ':' + m + '<small>' + (d.getHours() < 12 ? 'AM' : 'PM') + '</small>';
    try { dateEl.textContent = d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) {}
  }
  greet(); tick();
  var clockIv = setInterval(tick, 1000 * 20);
  var days = g('DAYS');
  if (typeof days === 'number') { var dEl = $('.lk-days', lock); dEl.hidden = false; dEl.innerHTML = '💞 <b>' + days.toLocaleString() + '</b> days of us'; }

  /* ---------- notifications ---------- */
  var notesEl = $('.lk-notes', lock);
  NOTES.forEach(function (n, i) {
    var el = D.createElement('div'); el.className = 'lk-note';
    el.innerHTML = '<span class="ic"></span><b></b><time></time><p></p>';
    $('.ic', el).textContent = n.ic; $('b', el).textContent = n.who; $('time', el).textContent = n.t; $('p', el).textContent = n.msg;
    notesEl.appendChild(el);
    setTimeout(function () { el.classList.add('on'); }, 1500 + i * 900);
  });

  /* ---------- live photo backdrop + stars ---------- */
  var bg = $('.lk-bg', lock);
  (function photos() {
    var conn = navigator.connection || {};
    if (conn.saveData) return;
    var seen = {}, srcs = [];
    D.querySelectorAll('#main .jy').forEach(function (jy) {
      var im = jy.querySelector('.jp img'), s = im && (im.getAttribute('src') || im.dataset.src);
      if (s && !seen[s]) { seen[s] = 1; srcs.push(s); }
    });
    if (!srcs.length) return;
    var pick = [], n = Math.min(4, srcs.length);
    for (var i = 0; i < n; i++) pick.push(srcs[Math.round(i * (srcs.length - 1) / Math.max(1, n - 1))]);
    pick.forEach(function (src, i) {
      var im = new Image();
      im.onload = function () {
        var c = D.createElement('canvas'), cw = 40, ch = 70; c.width = cw; c.height = ch; c.className = 'lk-ph';
        var x = c.getContext('2d'), s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight), dw = im.naturalWidth * s, dh = im.naturalHeight * s;
        x.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
        x.fillStyle = 'rgba(8,3,10,.32)'; x.fillRect(0, 0, cw, ch);
        c.style.animationDelay = (i * 7) + 's'; c.style.width = '124%'; c.style.height = '124%';
        bg.insertBefore(c, bg.firstChild);
      };
      im.src = src;
    });
  })();

  var sky = $('#lk-sky', lock), sctx = sky.getContext('2d'), stars = [], hearts = [], shoot = null, raf = 0, alive = true;
  function sizeSky() {
    var r = lock.getBoundingClientRect(); sky.width = Math.max(1, Math.round(r.width)); sky.height = Math.max(1, Math.round(r.height));
    var n = lite ? 40 : 90; stars = [];
    for (var i = 0; i < n; i++) stars.push({ x: Math.random() * sky.width, y: Math.random() * sky.height, r: Math.random() * 1.3 + .3, ph: Math.random() * 6.28, sp: Math.random() * 1.6 + .5 });
    hearts = []; for (var j = 0; j < (lite ? 4 : 8); j++) hearts.push({ x: Math.random() * sky.width, y: Math.random() * sky.height, s: Math.random() * 7 + 5, v: Math.random() * .25 + .12, ph: Math.random() * 6.28 });
  }
  function heart(c, x, y, s) {
    c.beginPath(); c.moveTo(x, y + s * .35);
    c.bezierCurveTo(x - s, y - s * .4, x - s * .5, y - s, x, y - s * .45);
    c.bezierCurveTo(x + s * .5, y - s, x + s, y - s * .4, x, y + s * .35); c.fill();
  }
  function drawSky(t) {
    sctx.clearRect(0, 0, sky.width, sky.height);
    sctx.fillStyle = '#fff';
    stars.forEach(function (s) { sctx.globalAlpha = .25 + .75 * (Math.sin(t / 1000 * s.sp + s.ph) + 1) / 2; sctx.fillRect(s.x, s.y, s.r, s.r); });
    sctx.fillStyle = '#ff6f8a';
    hearts.forEach(function (h) {
      if (!reduce) { h.y -= h.v; h.x += Math.sin(t / 1800 + h.ph) * .25; if (h.y < -20) { h.y = sky.height + 20; h.x = Math.random() * sky.width; } }
      sctx.globalAlpha = .22; heart(sctx, h.x, h.y, h.s);
    });
    if (!reduce) {
      if (!shoot && Math.random() < .004) shoot = { x: Math.random() * sky.width * .8, y: Math.random() * sky.height * .35, l: 0 };
      if (shoot) {
        shoot.l += 9; var a = Math.max(0, 1 - shoot.l / 150);
        sctx.globalAlpha = a; sctx.strokeStyle = '#fff'; sctx.lineWidth = 1.4; sctx.beginPath();
        sctx.moveTo(shoot.x + shoot.l, shoot.y + shoot.l * .5); sctx.lineTo(shoot.x + shoot.l - 38, shoot.y + shoot.l * .5 - 19); sctx.stroke();
        if (shoot.l > 150) shoot = null;
      }
    }
    sctx.globalAlpha = 1;
  }
  function loop(t) { if (!alive) return; drawSky(t); raf = requestAnimationFrame(loop); }
  sizeSky();
  if (reduce) drawSky(0); else raf = requestAnimationFrame(loop);
  W.addEventListener('resize', function () { if (alive) { sizeSky(); if (reduce) drawSky(0); } });

  /* ---------- step 1: fingerprint scan ---------- */
  var scan = $('.lk-scan', lock), cap = $('.lk-cap', lock), ring = $('.ring', lock), scanned = false, capT = 0;
  function say(t, ms) { cap.innerHTML = t; clearTimeout(capT); if (ms) capT = setTimeout(function () { if (!scanned) cap.innerHTML = 'Touch &amp; hold to scan'; }, ms); }
  function vib(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }
  function scanDone() {
    if (scanned) return; scanned = true;
    scan.classList.remove('run'); scan.classList.add('ok');
    say('Heart detected 💗'); vib([40, 40, 90]);
    setTimeout(function () { lock.dataset.step = 'pad'; }, 750);
  }
  function startScan(e) {
    if (scanned) return; if (e && e.preventDefault) e.preventDefault();
    scan.classList.add('run'); say('Scanning love… ❤️'); vib(20);
  }
  function stopScan() {
    if (scanned || !scan.classList.contains('run')) return;
    scan.classList.remove('run'); say('Konjam neram pidichuko 😘', 1800);
  }
  scan.addEventListener('pointerdown', startScan);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { scan.addEventListener(n, stopScan); });
  scan.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  ring.addEventListener('animationend', scanDone);
  scan.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); scanDone(); } });
  void SCAN_MS;

  /* ---------- step 2: heart keypad ---------- */
  var dots = [].slice.call(lock.querySelectorAll('.lk-dots span')), dotsEl = $('.lk-dots', lock), msg = $('.lk-msg', lock);
  var code = '', wrong = 0, busy = false;
  function paint() { dots.forEach(function (d, i) { var f = i < code.length; d.textContent = f ? '♥' : '♡'; d.classList.toggle('f', f); }); }
  function press(k) {
    if (busy || lock.dataset.step !== 'pad') return;
    if (k === 'del') { code = code.slice(0, -1); msg.textContent = ''; paint(); return; }
    if (code.length >= LEN) return;
    code += k; vib(8); paint();
    if (code.length === LEN) setTimeout(check, 220);
  }
  function check() {
    if (code === PW) return unlock();
    busy = true; wrong++; vib([60, 40, 60]);
    dotsEl.classList.remove('bad'); void dotsEl.offsetWidth; dotsEl.classList.add('bad');
    var roast = g('ROAST'), m = roast.length ? roast[Math.floor(Math.random() * roast.length)] : 'Thappu da! 💔';
    if (wrong === 3) m = 'Hint: ' + LEN + ' digits · DD MM YY 💭';
    if (wrong >= 5) m = 'Hint: mudhal number “' + PW.charAt(0) + '” 😏';
    msg.textContent = '💔 ' + m;
    setTimeout(function () { code = ''; paint(); dotsEl.classList.remove('bad'); busy = false; }, 750);
  }
  function unlock() {
    busy = true; vib([30, 30, 30, 30, 120]);
    dots.forEach(function (d) { d.textContent = '♥'; d.classList.add('f'); });
    msg.textContent = '';
    lock.classList.add('lk-open');
    setTimeout(function () {
      var pw = D.getElementById('pw'), open = g('tryOpen');
      if (pw) pw.value = PW;
      if (open) open(); else { lock.classList.add('hide'); }
      setTimeout(cleanup, 1500);
    }, 950);
  }
  lock.querySelector('.lk-keys').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.lk-key[data-k]'); if (b) press(b.dataset.k);
  });
  D.addEventListener('keydown', function (e) {
    if (!alive || lock.classList.contains('hide')) return;
    if (lock.dataset.step === 'pad') {
      if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del');
    } else if (e.key === 'Enter' && e.target === D.body) scanDone();
  });

  /* ---------- stop everything once the lock is gone ---------- */
  function cleanup() { alive = false; cancelAnimationFrame(raf); clearInterval(clockIv); }
  new MutationObserver(function () { if (lock.classList.contains('hide')) setTimeout(cleanup, 1400); }).observe(lock, { attributes: true, attributeFilter: ['class'] });
})();
