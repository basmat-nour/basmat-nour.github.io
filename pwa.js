/* Basmat Nour - PWA glue: service worker + install prompt */
(function () {
  'use strict';

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
    });
  }

  var isEnglish = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var label = isEnglish ? 'Install app' : 'ثبّت التطبيق';
  var dismissed = false;
  try { dismissed = localStorage.getItem('bn-install-dismissed') === '1'; } catch (e) {}
  var deferred = null;

  function standalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function makeButton() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'bn-install';
    btn.textContent = label;
    btn.setAttribute('aria-label', label);
    btn.style.cssText = [
      'position:fixed', 'bottom:18px', 'inset-inline-start:18px', 'z-index:9999',
      'display:inline-flex', 'align-items:center', 'gap:8px',
      'padding:11px 18px', 'border:0', 'border-radius:999px',
      'background:#0a1f2b', 'color:#fff', 'font:600 15px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif',
      'box-shadow:0 8px 24px rgba(10,31,43,.28)', 'cursor:pointer', 'direction:' + (isEnglish ? 'ltr' : 'rtl')
    ].join(';');
    var close = document.createElement('span');
    close.textContent = '\u00d7';
    close.setAttribute('role', 'button');
    close.setAttribute('aria-label', isEnglish ? 'Dismiss' : 'إغلاق');
    close.style.cssText = 'font-size:18px;line-height:1;opacity:.7;padding:0 2px;margin-inline-start:4px';
    close.addEventListener('click', function (ev) {
      ev.stopPropagation();
      dismissed = true;
      try { localStorage.setItem('bn-install-dismissed', '1'); } catch (e) {}
      btn.remove();
    });
    btn.appendChild(close);
    btn.addEventListener('click', function () {
      if (!deferred) return;
      deferred.prompt();
      deferred.userChoice.then(function () {
        deferred = null;
        btn.remove();
      });
    });
    document.body.appendChild(btn);
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (!dismissed && !standalone() && !document.getElementById('bn-install')) makeButton();
  });

  window.addEventListener('appinstalled', function () {
    var btn = document.getElementById('bn-install');
    if (btn) btn.remove();
    deferred = null;
  });
})();

/* Cloudflare Web Analytics: privacy-first page views (no cookies, no personal data) */
(function () {
  if (window.__bnCfa) return;
  window.__bnCfa = 1;
  var s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token":"f2e29d8f99de473ea6e5c54b1c1641dc"}');
  (document.body || document.documentElement).appendChild(s);
})();
