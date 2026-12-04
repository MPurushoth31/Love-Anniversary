/* =====================================================================
   PHASE 1 · scrollytelling layer (v18)
   Runs AFTER app.js. It never changes your text, photos or songs; it only
   re-arranges the chapter DOM for a sticky layout and adds visual layers.
   Skipped completely for prefers-reduced-motion users.
   ===================================================================== */
(function () {
  'use strict';
  var D = document, W = window, B = D.body, H = D.documentElement;
  if (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ---- EDIT HERE: act title cards (delete a key to switch that card off) ---- */
  var CARDS = {
    breakup: { k: 'January 2018', t: 'The Goodbye', s: 'Oru call… oru meeting.' },
    silence: { k: '2021', t: 'The Silence', s: 'Pesama irundha naatkal…' },
    heart:   { k: 'December 7, 2021', t: 'Everything Changed', s: 'Namma kadhai, again.' },
    sorry:   { k: 'A small confession', t: 'One Honest Sorry', s: 'Manasula irundhadhu.' },
    fin:     { k: '2016 — 2026', t: '1 Forever', s: '10 years. 2 breakups. 1 us.' }
  };

  function $(s, r) { return (r || D).querySelector(s); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  /* ============ 1 + 2) BIG PHOTOS + SCROLL WORD REVEAL ============ */
  var chapters = [];
  var photoIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); photoIO.unobserve(e.target); } });
  }, { threshold: .18, rootMargin: '0px 0px -6% 0px' });

  function aspect(p) {
    var ph = $('.jph', p), v = ph && ph.style.aspectRatio;
    if (v) { var a = v.split('/'); var r = parseFloat(a[0]) / (parseFloat(a[1]) || 1); if (r > 0) return r; }
    return 1.33;
  }
  /* width of every polaroid from its own shape, so ANY photo (wide, tall, photo-strip) fills the screen well */
  function sizePhotos() {
    var big = W.innerWidth >= 900;
    chapters.forEach(function (it) {
      it.pics.forEach(function (p) {
        var ar = aspect(p), w;
        if (ar > 1.15) w = big ? 'min(44vw,30rem)' : 'min(92vw,34rem)';
        else if (ar < .9) w = big ? 'min(28vw,20rem)' : 'min(78vw,24rem,' + Math.round(ar * 76 * 10) / 10 + 'vh)';
        else w = big ? 'min(34vw,24rem)' : 'min(84vw,28rem)';
        p.style.setProperty('--w', w);
      });
    });
  }

  function build() {
    D.querySelectorAll('#main .jy').forEach(function (jy) {
      var jc = jy.querySelector(':scope > .jc'), jst = jy.querySelector(':scope > .jst');
      if (!jst) return;
      jst.style.setProperty('--n', jst.querySelectorAll('p span').length);
      jy.classList.add('p1');
      var pics = jc ? [].slice.call(jc.querySelectorAll('.jp')) : [];
      if (pics.length) {
        jc.classList.add('jstage');                 /* phase2 tilt + phase3 secrets hook onto this */
        pics.forEach(function (p, i) {
          p.style.setProperty('--wk', i % 2 ? -.8 : 1);
          p.style.setProperty('--pk', i % 2 ? -8 : 10);
          p.style.setProperty('--pkx', i % 2 ? -14 : 14);
          p.style.setProperty('--fx', (i % 2 ? 70 : -70) + 'px');
          photoIO.observe(p);
        });
      }
      chapters.push({ jy: jy, jst: jst, jc: jc, pics: pics, p: -1, rp: -1 });
    });
  }

  function stepChapters(vh) {
    var jobs = [], i, it, r;
    for (i = 0; i < chapters.length; i++) {
      it = chapters[i];
      r = it.jy.getBoundingClientRect();
      if (r.bottom < -vh * .3 || r.top > vh * 1.3) continue;
      jobs.push([it, r, it.jst.getBoundingClientRect()]);
    }
    jobs.forEach(function (j) {
      var it = j[0], r = j[1], sr = j[2];
      var p = clamp((vh - r.top) / (vh + r.height), 0, 1);              /* chapter progress, for photo parallax */
      var rp = clamp((vh * .82 - sr.top) / (sr.height + vh * .22), 0, 1);   /* reading progress of the story */
      if (Math.abs(p - it.p) > .002) { it.p = p; it.jy.style.setProperty('--p', p.toFixed(3)); }
      if (Math.abs(rp - it.rp) > .002) { it.rp = rp; it.jst.style.setProperty('--rp', rp.toFixed(3)); }
    });
  }

  /* ============ 3) HEART TIMELINE ============ */
  var wrap = D.createElement('div'); wrap.id = 'hlw';
  var cv = D.createElement('canvas'); cv.id = 'hl';
  var head = D.createElement('div'); head.id = 'hlh';
  var hi = D.createElement('i'); hi.textContent = '♥'; head.appendChild(hi);
  wrap.appendChild(cv); wrap.appendChild(head); B.appendChild(wrap);
  var ctx = cv.getContext('2d'), dpr = 1, cw = 18, chh = 0;
  var healed = [false, false], healT = [0, 0], headBroken = false;

  function sizeHL() {
    dpr = Math.min(2, W.devicePixelRatio || 1);
    var r = cv.getBoundingClientRect(); cw = r.width; chh = r.height;
    cv.width = Math.round(cw * dpr); cv.height = Math.round(chh * dpr);
  }

  function drawHL(now) {
    var f = $('#friends'), l = $('#love');
    if (!f || !l || !chh) return false;
    var vh = H.clientHeight || W.innerHeight, sy = W.pageYOffset || H.scrollTop;
    var fr = f.getBoundingClientRect(), lr = l.getBoundingClientRect();
    var A = fr.top + sy, tot = lr.bottom + sy - A;
    if (tot <= 0) return false;
    var cur = sy + vh * .5, t = clamp((cur - A) / tot, 0, 1);
    wrap.classList.toggle('on', cur > A - vh * .25 && cur < A + tot + vh * .1 && !B.classList.contains('locked'));

    /* the two breakups = gaps in the line */
    var cuts = [], els = [$('#breakup-2018'), $('.jy[data-scene="2021-long-gap"]')];
    els.forEach(function (el, i) {
      if (!el) return;
      var r = el.getBoundingClientRect();
      cuts.push({ a: clamp((r.top + sy - A) / tot, 0, 1), b: clamp((r.bottom + sy - A) / tot, 0, 1), i: i });
    });
    cuts.sort(function (x, y) { return x.a - y.a; });

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cw, chh);
    var x = cw / 2, y0 = 6, L = chh - 12;
    function Y(v) { return y0 + v * L; }
    function seg(a, b, style, w, dash) {
      if (b - a < .0004) return;
      ctx.setLineDash(dash || []); ctx.strokeStyle = style; ctx.lineWidth = w; ctx.lineCap = dash ? 'butt' : 'round';
      ctx.beginPath(); ctx.moveTo(x, Y(a)); ctx.lineTo(x, Y(b)); ctx.stroke();
    }
    var g = ctx.createLinearGradient(0, y0, 0, y0 + L);
    g.addColorStop(0, '#f5c542'); g.addColorStop(.55, '#ff6b81'); g.addColorStop(1, '#E63950');

    /* solid ranges = everything outside the gaps */
    var ranges = [], cursor = 0;
    cuts.forEach(function (c) { ranges.push([cursor, c.a]); cursor = c.b; });
    ranges.push([cursor, 1]);
    ranges.forEach(function (r) { seg(r[0], r[1], 'rgba(245,197,66,.16)', 1.5); });
    cuts.forEach(function (c) { seg(c.a, c.b, 'rgba(170,165,190,.22)', 1.3, [2, 6]); });
    ctx.shadowColor = 'rgba(230,57,80,.7)'; ctx.shadowBlur = 6;
    ranges.forEach(function (r) { seg(r[0], Math.min(r[1], t), g, 2); });
    ctx.shadowBlur = 0;

    var inCut = false, animating = false;
    cuts.forEach(function (c, k) {
      if (t >= c.b) {
        if (!healed[k]) { healed[k] = true; healT[k] = now; head.classList.remove('pop'); void head.offsetWidth; head.classList.add('pop'); }
        var e = (now - healT[k]) / 900;
        ctx.shadowColor = 'rgba(255,217,120,.9)'; ctx.shadowBlur = e < 1 ? 10 : 6;
        seg(c.a, c.b, e < 1 ? '#ffe9b8' : g, e < 1 ? 3 : 2);
        ctx.shadowBlur = 0;
        if (e < 1) animating = true;
      } else {
        healed[k] = false;
        if (t > c.a) { inCut = true; seg(c.a, t, 'rgba(185,180,205,.85)', 1.6, [3, 6]); }
      }
      /* tiny crack mark at the start of each gap */
      ctx.strokeStyle = t > c.a ? 'rgba(230,57,80,.9)' : 'rgba(230,57,80,.35)'; ctx.lineWidth = 1.2; ctx.setLineDash([]);
      var cy = Y(c.a);
      ctx.beginPath(); ctx.moveTo(x - 4, cy - 2); ctx.lineTo(x - 1, cy + 1); ctx.lineTo(x + 1, cy - 1); ctx.lineTo(x + 4, cy + 2); ctx.stroke();
    });

    /* a dot for every year chapter */
    chapters.forEach(function (it) {
      var r = it.jy.getBoundingClientRect(), v = clamp((r.top + r.height * .35 + sy - A) / tot, 0, 1);
      ctx.fillStyle = v <= t ? '#ffd978' : 'rgba(245,197,66,.3)';
      ctx.beginPath(); ctx.arc(x, Y(v), 2.2, 0, 6.2832); ctx.fill();
    });

    /* heart on the head of the line */
    head.style.transform = 'translate(-50%,' + (Y(t) - 8) + 'px)';
    if (inCut !== headBroken) { headBroken = inCut; head.classList.toggle('brk', inCut); hi.textContent = inCut ? '💔' : '♥'; }
    return animating;
  }

  /* ============ 4) ACT TITLE CARDS ============ */
  var card = D.createElement('div'); card.id = 'actcard'; card.setAttribute('aria-hidden', 'true');
  card.innerHTML = '<div class="ac-k"></div><div class="ac-t"></div><div class="ac-line"></div><div class="ac-s"></div>';
  B.appendChild(card);
  var shown = {}, cardTimer = 0;
  W.P1_reset = function () { shown = {}; };   // used by the finale 'Replay' button
  function hideCard() { card.classList.remove('on'); }
  function showCard(a) {
    var c = CARDS[a]; if (!c) return;
    card.dataset.k = a;
    $('.ac-k', card).textContent = c.k; $('.ac-t', card).textContent = c.t; $('.ac-s', card).textContent = c.s;
    card.classList.remove('on'); void card.offsetWidth; card.classList.add('on');
  }
  new MutationObserver(function () {
    var a = B.dataset.act;
    clearTimeout(cardTimer); hideCard();
    if (!CARDS[a] || shown[a]) return;
    /* only when she has really settled in the act, not while scrolling past */
    cardTimer = setTimeout(function () {
      if (B.dataset.act !== a || B.classList.contains('locked')) return;
      shown[a] = 1; showCard(a);
    }, 900);
  }).observe(B, { attributes: true, attributeFilter: ['data-act'] });

  /* ============ 5) LETTERBOX BARS ============ */
  var lt = D.createElement('div'); lt.className = 'lbx lbx-top';
  var lb = D.createElement('div'); lb.className = 'lbx lbx-bot';
  B.appendChild(lt); B.appendChild(lb);

  /* ============ 6) BLURRED PHOTO BACKDROP ============
     Each chapter's first photo is squashed into a tiny canvas (the up-scaling IS the blur,
     so it costs almost nothing) and cross-faded behind the page while that chapter is on screen. */
  var bgWrap = D.createElement('div'); bgWrap.id = 'p4bg'; bgWrap.setAttribute('aria-hidden', 'true');
  var actsEl = D.getElementById('acts');
  if (actsEl && actsEl.parentNode) actsEl.parentNode.insertBefore(bgWrap, actsEl.nextSibling); else B.insertBefore(bgWrap, B.firstChild);
  var bgDims = [40, 72];
  function sizeBg() {
    var a = clamp((W.innerHeight / Math.max(1, W.innerWidth)), .5, 2.2);
    bgDims = [40, Math.round(40 * a)];
  }
  function drawBg(it) {
    var img = it.bgImg, c = it.bg;
    if (!img || !c || !img.naturalWidth) return;
    c.width = bgDims[0]; c.height = bgDims[1];
    try {
      var x = c.getContext('2d'), s = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight);
      var dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      x.drawImage(img, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
      x.fillStyle = 'rgba(12,4,8,.45)'; x.fillRect(0, 0, c.width, c.height);   // darken so text stays readable
      c.dataset.ok = 1;
      if (it === bgActive) { c.classList.add('on'); bgWrap.classList.add('on'); }   // image arrived after we picked this chapter
    } catch (e) {}
  }
  function makeBg() {
    sizeBg();
    chapters.forEach(function (it) {
      var img = it.pics.length ? $('img', it.pics[0]) : null;
      if (!img) return;
      var c = D.createElement('canvas'); c.className = 'p4l'; bgWrap.appendChild(c);
      it.bg = c; it.bgImg = img;
      if (img.complete && img.naturalWidth) drawBg(it); else img.addEventListener('load', function () { drawBg(it); }, { once: true });
    });
  }
  var bgActive = null;
  function pickBg(vh) {
    var hit = null;
    for (var i = 0; i < chapters.length; i++) {
      var it = chapters[i]; if (!it.bg) continue;
      var r = it.jy.getBoundingClientRect();
      if (r.top < vh * .5 && r.bottom > vh * .5) { hit = it; break; }
    }
    if (hit === bgActive) return;
    if (bgActive && bgActive.bg) bgActive.bg.classList.remove('on');
    bgActive = hit;
    if (hit && hit.bg.dataset.ok) hit.bg.classList.add('on');
    bgWrap.classList.toggle('on', !!(hit && hit.bg.dataset.ok));
  }

  /* ============ one shared scroll loop ============ */
  var raf = 0;
  function schedule() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    var vh = W.innerHeight;
    pickBg(vh);
    stepChapters(vh);
    if (drawHL(now || performance.now())) schedule();
  }

  build();
  makeBg();
  sizeHL(); sizePhotos();
  W.addEventListener('scroll', schedule, { passive: true });
  W.addEventListener('resize', function () { sizeHL(); sizePhotos(); sizeBg(); chapters.forEach(drawBg); schedule(); }, { passive: true });
  W.addEventListener('orientationchange', function () { setTimeout(function () { sizeHL(); sizePhotos(); schedule(); }, 300); });
  W.addEventListener('load', function () { sizeHL(); schedule(); });
  schedule();
})();
