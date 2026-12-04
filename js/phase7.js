/* =====================================================================
   PHASE 7 · install as app (Android / iPhone / desktop)
   - Android + desktop Chrome: real one-tap install prompt
   - iPhone: Apple gives no prompt, so a friendly "Share → Add to Home Screen" sheet
   - hidden automatically once the site runs as an installed app
   ===================================================================== */
(function () {
  'use strict';
  var D = document, W = window, ua = navigator.userAgent || '';
  var standalone = (W.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  function $(s, r) { return (r || D).querySelector(s); }
  if (standalone) { var old = D.getElementById('inst'); if (old) old.hidden = true; return; }

  var isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /android/i.test(ua);
  var isIPhone = /iphone|ipod/i.test(ua);
  var deferred = null, installed = false;

  /* ---------- the sheet ---------- */
  var sheet = D.createElement('div'); sheet.id = 'p7inst'; sheet.setAttribute('aria-hidden', 'true');
  sheet.innerHTML = '<div class="p7-card" role="dialog" aria-modal="true"><h3>📲 App-ah install pannunga</h3><p class="p7-sub"></p>' +
    '<ol class="p7-steps"></ol><p class="p7-tip"></p><div class="p7-btns"><button class="p7-close" type="button">Later</button><button class="p7-go" type="button">Install</button></div><span class="p7-arrow">⬇</span></div>';
  D.body.appendChild(sheet);
  var sub = $('.p7-sub', sheet), steps = $('.p7-steps', sheet), tip = $('.p7-tip', sheet), go = $('.p7-go', sheet);
  var toast = D.createElement('div'); toast.className = 'p7-toast'; D.body.appendChild(toast);
  function say(t) { toast.textContent = t; toast.classList.add('on'); setTimeout(function () { toast.classList.remove('on'); }, 3200); }
  function close() { sheet.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true'); }
  function list(items) { steps.innerHTML = ''; items.forEach(function (h) { var li = D.createElement('li'); li.innerHTML = '<span>' + h + '</span>'; steps.appendChild(li); }); }

  function open() {
    if (installed) return;
    if (deferred) {                                   /* Android / desktop Chrome: real prompt */
      var p = deferred; deferred = null;
      try { p.prompt(); if (p.userChoice) p.userChoice.then(function (c) { if (c && c.outcome === 'accepted') say('Installing… home screen la paarunga 💞'); }); } catch (e) {}
      return;
    }
    sheet.classList.toggle('ios-bottom', isIPhone);
    if (isIOS) {
      sub.textContent = 'Home screen la oru app maathiri irukkum. Full screen, address bar illama.';
      list(isIPhone
        ? ['Safari-la keezha <b>Share ⬆️</b> button-ah tap pannunga', 'Scroll panni <b>Add to Home Screen</b> tap pannunga', 'Mela <b>Add</b> tap pannunga 💞']
        : ['Mela (illa keezha) <b>Share ⬆️</b> button-ah tap pannunga', '<b>Add to Home Screen</b> tap pannunga', '<b>Add</b> tap pannunga 💞']);
      tip.textContent = 'Share button theriyalena: WhatsApp / Instagram-la irundhu thirandhirundha, mela “…” / Share → “Open in Safari” kudutthu, appuram idhe steps.';
      go.style.display = 'none';
    } else if (isAndroid) {
      sub.textContent = 'Home screen la oru app maathiri irukkum. Full screen, address bar illama.';
      list(['Chrome-la mela <b>⋮</b> menu tap pannunga', '<b>Install app</b> (illa <b>Add to Home screen</b>) tap pannunga', '<b>Install</b> tap pannunga 💞']);
      tip.textContent = 'Menu-la option theriyalena: WhatsApp-la irundhu thirandhirundha “Open in Chrome” kudutthu thirumba try pannunga.';
      go.style.display = 'none';
    } else {
      sub.textContent = 'Computer la: address bar-la kadaisila irukkura install icon (⊕) click pannunga, illa browser menu → “Install…”.';
      list(['Chrome / Edge address bar la <b>Install</b> icon', 'Click → <b>Install</b>']);
      tip.textContent = 'Phone-la dhaan app maathiri best-ah irukkum.';
      go.style.display = 'none';
    }
    sheet.classList.add('on'); sheet.setAttribute('aria-hidden', 'false');
  }
  $('.p7-close', sheet).addEventListener('click', close);
  sheet.addEventListener('click', function (e) { if (e.target === sheet) close(); });
  go.addEventListener('click', open);

  /* ---------- buttons: lock screen pill + the existing button on the "begin" screen ---------- */
  var pills = [];
  function mkPill() {
    var host = $('.lk-scanwrap'); if (!host || $('.lk-inst', host)) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'lk-inst'; b.textContent = '📲 Install as app';
    b.addEventListener('click', open); host.appendChild(b); pills.push(b);
  }
  mkPill();
  var begin = D.getElementById('inst');
  if (begin) { begin.hidden = false; begin.onclick = open; pills.push(begin); }

  W.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  W.addEventListener('appinstalled', function () {
    installed = true; deferred = null; close(); pills.forEach(function (b) { b.hidden = true; });
    say('Installed 🎉 Home screen la irukku');
  });
})();
