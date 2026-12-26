/* tracking.js — أحداث GA4 لموقع جمعية بصمة نور
   يتطلب وجود gtag في <head> (نفس معرّف GA4).
   بيغطي: فتح استمارة (تبرع / جسور / خدمات) · ضغط رقم تليفون · ضغط إيميل · واتساب · تحويل صفحة الشكر. */
(function () {
  'use strict';

  function send(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params || {});
    } else if (window.dataLayer) {
      window.dataLayer.push(Object.assign({ event: name }, params || {}));
    }
  }

  function pageKey() {
    var p = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (p.indexOf('donation') === 0) return 'donation';
    if (p.indexOf('jusoor') === 0) return 'jusoor';
    if (p.indexOf('services') === 0) return 'services';
    if (p.indexOf('poland') === 0) return 'poland';
    if (p.indexOf('thanks') === 0) return 'thanks';
    return 'other';
  }

  function isFormLink(href) {
    return /forms\.gle\//.test(href) || /docs\.google\.com\/forms\//.test(href);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var key = pageKey();
    var label = (a.textContent || '').trim().slice(0, 60);

    /* 1) فتح استمارة */
    if (isFormLink(href)) {
      var evt = 'form_open_' + (key === 'jusoor' || key === 'services' || key === 'donation' ? key : 'other');
      send(evt, { link_url: href, link_text: label, page: key });
      return;
    }

    /* 2) مكالمة تليفون */
    if (href.indexOf('tel:') === 0) {
      send('call_click', { phone: href.replace('tel:', ''), page: key });
      return;
    }

    /* 3) إيميل */
    if (href.indexOf('mailto:') === 0) {
      send('mail_click', { email: href.replace('mailto:', '').split('?')[0], page: key });
      return;
    }

    /* 4) واتساب */
    if (href.indexOf('https://wa.me/') === 0 || href.indexOf('https://api.whatsapp.com/') === 0) {
      send('whatsapp_click', { page: key });
    }
  }, true);

  /* تحويل احتياطي: لو صفحة الشكر اتفتحت من غير السكربت المضمّن */
  if (pageKey() === 'thanks' && !window.__leadSent) {
    window.__leadSent = true;
    send('generate_lead', { event_category: 'form_submit', event_label: 'general', form_type: 'general' });
  }
})();
