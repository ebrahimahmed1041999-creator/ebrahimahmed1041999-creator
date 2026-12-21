/* Portfolio behaviour: language switch, WhatsApp links, count-up numbers,
   reveal on scroll, reel view badges and the image lightbox. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  var WA = 'https://wa.me/201060913838';
  var WA_TEXT = {
    en: 'Hello Ebrahim, I saw your portfolio and I would like to talk.',
    ar: 'مرحبًا إبراهيم، شاهدت أعمالك وأود التحدث معك.'
  };
  var TITLE = {
    en: 'Ebrahim Ahmed | Digital Marketing Manager',
    ar: 'إبراهيم أحمد | مدير تسويق رقمي'
  };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Language ---------- */
  var langBtn = document.getElementById('lang');

  function applyLang(lang, persist) {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = TITLE[lang];
    if (langBtn) {
      langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }
    var links = document.querySelectorAll('a.wa');
    for (var i = 0; i < links.length; i++) {
      links[i].href = WA + '?text=' + encodeURIComponent(WA_TEXT[lang]);
    }
    if (persist) {
      try { localStorage.setItem('lang', lang); } catch (e) { /* storage blocked */ }
    }
  }

  applyLang(root.lang === 'ar' ? 'ar' : 'en', false);

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var next = root.lang === 'ar' ? 'en' : 'ar';
      applyLang(next, true);
      try { history.replaceState(null, '', '?lang=' + next + location.hash); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- Track WhatsApp clicks (needs analytics.js configured) ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.wa');
    if (a && typeof window.gtag === 'function') {
      window.gtag('event', 'whatsapp_click', { link_location: a.getAttribute('data-loc') || 'page', language: root.lang });
    }
  });

  /* ---------- Reel view badges (only shown when a number is provided) ---------- */
  var reels = document.querySelectorAll('.reel[data-views]');
  for (var r = 0; r < reels.length; r++) {
    var views = reels[r].getAttribute('data-views');
    if (views && views.trim()) {
      var badge = document.createElement('span');
      badge.className = 'views';
      badge.textContent = views.trim() + ' views';
      reels[r].querySelector('.thumb').appendChild(badge);
    }
  }

  /* ---------- Count-up numbers ---------- */
  function format(el, value) {
    var d = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var text = value.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    return (el.getAttribute('data-prefix') || '') + text + (el.getAttribute('data-suffix') || '');
  }

  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target) || reduceMotion) { return; }
    var start = null, duration = 1100;
    function frame(ts) {
      if (start === null) { start = ts; }
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = format(el, target * eased);
      if (p < 1) { requestAnimationFrame(frame); } else { el.textContent = format(el, target); }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  var countEls = document.querySelectorAll('[data-count]');

  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    for (var i = 0; i < revealEls.length; i++) { io.observe(revealEls[i]); }

    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        countUp(entry.target);
        co.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    for (var j = 0; j < countEls.length; j++) { co.observe(countEls[j]); }
  } else {
    for (var k = 0; k < revealEls.length; k++) { revealEls[k].classList.add('in'); }
  }

  /* ---------- Lightbox ---------- */
  var box = document.getElementById('lightbox');
  if (box && typeof box.showModal === 'function') {
    var boxImg = box.querySelector('img');
    var boxCap = box.querySelector('p');
    var openers = document.querySelectorAll('[data-zoom]');
    for (var n = 0; n < openers.length; n++) {
      openers[n].addEventListener('click', function () {
        var src = this.getAttribute('data-zoom');
        var alt = this.getAttribute('data-alt') || '';
        boxImg.src = src;
        boxImg.alt = alt;
        boxCap.textContent = alt;
        box.showModal();
      });
    }
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('close')) { box.close(); }
    });
    box.addEventListener('close', function () { boxImg.removeAttribute('src'); });
  }
})();
