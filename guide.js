/* Chariff Brand Guidelines · guide.js
   Patterns after the Jemm guide: toast copy feedback, reveal on
   scroll, hash aware navigation. Adapted to a single scrolling
   document with a scrollspy table of contents. */
(function () {
  'use strict';

  /* ---------- copy to clipboard with toast ---------- */
  var toast = document.getElementById('copyToast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 1800);
  }
  function copyText(text) {
    function done() { showToast('Copied ' + text); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { showToast(text); }
      document.body.removeChild(ta);
    }
  }
  document.querySelectorAll('[data-copy]').forEach(function (el) {
    el.addEventListener('click', function () { copyText(el.getAttribute('data-copy')); });
  });

  /* ---------- scrollspy: sections and subsections ---------- */
  var spyLinks = {};
  document.querySelectorAll('[data-spy-link]').forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    (spyLinks[id] = spyLinks[id] || []).push(a);
  });
  var current = null;
  function setActive(id) {
    if (id === current) return;
    current = id;
    document.querySelectorAll('.is-active[data-spy-link]').forEach(function (a) {
      a.classList.remove('is-active');
    });
    (spyLinks[id] || []).forEach(function (a) { a.classList.add('is-active'); });
    /* bottom nav mirrors the parent section */
    var parent = document.getElementById(id);
    var sectionId = parent ? (parent.closest('.section') ? parent.closest('.section').id : id) : id;
    document.querySelectorAll('.bottom-nav__btn').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-spy-link') === '#' + sectionId);
    });
  }
  var spyTargets = document.querySelectorAll('.section[id], .subsection[id]');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-18% 0px -70% 0px', threshold: 0 });
    spyTargets.forEach(function (t) { spy.observe(t); });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); ro.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- mobile menu ---------- */
  var menu = document.getElementById('siteMenu');
  var trigger = document.getElementById('bottomMenuTrigger');
  function openMenu() {
    if (!menu) return;
    menu.hidden = false;
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    if (!menu) return;
    menu.hidden = true;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (trigger) trigger.addEventListener('click', openMenu);
  if (menu) {
    menu.querySelectorAll('[data-close-menu]').forEach(function (el) {
      el.addEventListener('click', closeMenu);
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
})();
