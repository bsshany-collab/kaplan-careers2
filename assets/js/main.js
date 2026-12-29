(function () {
  'use strict';
  var root = document.documentElement;
  var lang = root.lang;

  /* Application form link, taken from config.js */
  var url = String((window.APPLY_LINKS || {})[lang] || '').trim();
  if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url.replace(/^\/+/, '');
  var soon = document.getElementById('soon');

  document.querySelectorAll('[data-apply]').forEach(function (a) {
    if (url) {
      a.href = url;
    } else if (soon.showModal) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        soon.showModal();
      });
    }
  });
  soon.addEventListener('click', function (e) {
    if (e.target === soon) soon.close();
  });

  /* Lets the pages work when opened from a folder on the computer */
  if (location.protocol === 'file:') {
    document.querySelectorAll('.langs a').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('href') + 'index.html');
    });
  }

  if (!('IntersectionObserver' in window)) {
    root.classList.remove('js');
    return;
  }

  /* Mobile apply bar: shown only while no other apply button is on screen */
  var bar = document.getElementById('sticky-apply');
  var visible = new Set();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
    });
    bar.classList.toggle('on', visible.size === 0);
  });
  [document.getElementById('hero-apply'), document.getElementById('final'),
    document.querySelector('.site-footer')].forEach(function (el) { io.observe(el); });

  /* Scroll animations */
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('[data-animate]').forEach(function (el) { seen.observe(el); });
})();
