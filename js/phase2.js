/* =====================================================================
   PHASE 2 · polish layer (v18)
   1) 3D photo tilt + glare (mouse / finger-drag / Android gyroscope)
   2) scroll-reactive particles (depth parallax + wind) — feeds app.js
   Skipped for prefers-reduced-motion.
   ===================================================================== */
(function () {
  'use strict';
  var D = document, W = window;
  if (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* ---------- 2) scroll → particles ---------- */
  var visible = new Set();           // stages currently on screen (filled by the tilt code below)
  var lastY = W.pageYOffset, wind = 0, lastW = 1;
  W.P2_DY = 0; W.P2_WIND = 0;
  W.addEventListener('scroll', function () {
    var y = W.pageYOffset, d = y - lastY; lastY = y;
    if (D.getElementById('amb')) W.P2_DY += clamp(d, -90, 90);   // only when the particle canvas exists
    wind = clamp(wind + d * .02, -2.2, 2.2);
  }, { passive: true });
  (function decay() {
    wind *= .94; if (Math.abs(wind) < .005) wind = 0;
    W.P2_WIND = wind;
    if (wind !== lastW) {              // the clothesline photos swing with the same wind
      lastW = wind;
      visible.forEach(function (el) { el.style.setProperty('--wind', wind.toFixed(3)); });
    }
    requestAnimationFrame(decay);
  })();

  /* ---------- 1) tilt ---------- */
  var MAX_X = 7, MAX_Y = 10;           // degrees
  var stages = [].slice.call(D.querySelectorAll('.jstage'));
  if (!stages.length) return;
  var st = new Map();                  // stage -> {tx,ty,cx,cy,gx,gy,glare,down}
  var running = false;

  function state(el) {
    var s = st.get(el);
    if (!s) { s = { tx: 0, ty: 0, cx: 0, cy: 0, gx: 50, gy: 25, tg: 0, g: 0 }; st.set(el, s); }
    return s;
  }

  function aim(el, clientX, clientY) {
    var r = el.getBoundingClientRect(), s = state(el);
    var nx = clamp((clientX - r.left) / r.width * 2 - 1, -1, 1);
    var ny = clamp((clientY - r.top) / r.height * 2 - 1, -1, 1);
    s.ty = nx * MAX_Y; s.tx = -ny * MAX_X;
    s.gx = (nx * .5 + .5) * 100; s.gy = (ny * .5 + .5) * 100; s.tg = .85;
    kick();
  }
  function rest(el) { var s = state(el); s.tx = 0; s.ty = 0; s.tg = 0; kick(); }

  function kick() { if (!running) { running = true; requestAnimationFrame(loop); } }
  function loop() {
    var busy = false;
    visible.forEach(function (el) {
      var s = state(el);
      s.cx += (s.tx - s.cx) * .12; s.cy += (s.ty - s.cy) * .12; s.g += (s.tg - s.g) * .12;
      if (Math.abs(s.tx - s.cx) > .02 || Math.abs(s.ty - s.cy) > .02 || Math.abs(s.tg - s.g) > .01) busy = true;
      if (Math.abs(s.cx) > .03 || Math.abs(s.cy) > .03)
        el.style.setProperty('--tilt3d', 'perspective(900px) rotateX(' + s.cx.toFixed(2) + 'deg) rotateY(' + s.cy.toFixed(2) + 'deg)');
      else el.style.removeProperty('--tilt3d');          // at rest the photo is plain 2D = sharpest
      el.style.setProperty('--gx', s.gx.toFixed(1) + '%');
      el.style.setProperty('--gy', s.gy.toFixed(1) + '%');
      el.style.setProperty('--glare', s.g.toFixed(3));
    });
    if (busy) requestAnimationFrame(loop); else running = false;
  }

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); });
  }, { threshold: .3 });

  stages.forEach(function (el) {
    io.observe(el);
    el.style.touchAction = 'pan-y';    // vertical scroll still works with a finger
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' && e.buttons === 0) return;
      aim(el, e.clientX, e.clientY);
    });
    el.addEventListener('pointerdown', function (e) { aim(el, e.clientX, e.clientY); });
    ['pointerleave', 'pointerup', 'pointercancel'].forEach(function (n) {
      el.addEventListener(n, function () { rest(el); });
    });
  });

  /* Android / desktop-with-sensor gyroscope. iOS needs a permission prompt, so it is skipped on purpose. */
  var needsPerm = W.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function';
  if (W.DeviceOrientationEvent && !needsPerm && matchMedia('(pointer:coarse)').matches) {
    var base = null, last = 0;
    W.addEventListener('deviceorientation', function (e) {
      if (e.gamma == null || e.beta == null) return;
      var now = performance.now(); if (now - last < 32) return; last = now;
      if (!base) base = { b: e.beta, g: e.gamma };
      var ny = clamp((e.beta - base.b) / 25, -1, 1), nx = clamp((e.gamma - base.g) / 25, -1, 1);
      base.b += (e.beta - base.b) * .004; base.g += (e.gamma - base.g) * .004;   // slowly re-centre
      visible.forEach(function (el) {
        var s = state(el);
        s.ty = nx * MAX_Y * .8; s.tx = -ny * MAX_X * .8;
        s.gx = (nx * .5 + .5) * 100; s.gy = (ny * .5 + .5) * 100; s.tg = .6;
      });
      kick();
    }, { passive: true });
  }
})();
