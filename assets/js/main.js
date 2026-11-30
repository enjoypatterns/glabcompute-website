(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- sticky nav ---------- */
  var nav = $('nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-stuck', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- mobile menu ---------- */
  var toggle = $('navToggle');
  var menu = $('menu');
  if (toggle && menu) {
    var closeMenu = function () {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveal = function (root) {
    var items = (root || document).querySelectorAll('.reveal:not(.in)');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || reduceMotion) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        setTimeout(function () { el.classList.add('in'); }, Math.min(i, 4) * 70);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  };
  reveal();

  /* ---------- footer year ---------- */
  var year = $('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- showcase filter ---------- */
  var filters = $('filters');
  var grid = $('projectGrid');
  if (filters && grid) {
    var empty = $('emptyState');
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn) return;
      var want = btn.dataset.filter;

      Array.prototype.forEach.call(filters.querySelectorAll('.filter'), function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });

      var shown = 0;
      Array.prototype.forEach.call(grid.querySelectorAll('[data-kind]'), function (card) {
        var match = want === 'all' || card.dataset.kind === want;
        card.hidden = !match;
        if (match) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }
  /* ---------- cookie consent (Google Analytics loads only on Accept) ---------- */
  var banner = $('cookieBanner');
  if (banner) {
    var KEY = 'cookie-consent';
    var stored = null;
    try { stored = localStorage.getItem(KEY); } catch (e) {}

    var clearGaCookies = function () {
      document.cookie.split(';').forEach(function (c) {
        var name = c.split('=')[0].trim();
        if (name.indexOf('_ga') !== 0) return;
        var host = location.hostname;
        [host, '.' + host, '.' + host.replace(/^www\./, '')].forEach(function (d) {
          document.cookie = name + '=; Max-Age=0; path=/; domain=' + d;
        });
        document.cookie = name + '=; Max-Age=0; path=/';
      });
    };

    if (!stored) banner.hidden = false;
    if (stored === 'denied') clearGaCookies();

    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-consent]');
      if (!btn) return;
      var choice = btn.dataset.consent;
      try { localStorage.setItem(KEY, choice); } catch (err) {}
      banner.hidden = true;
      if (choice === 'granted') {
        if (window.loadAnalytics) window.loadAnalytics();
      } else {
        // Stop a running tag from rewriting its cookies, then remove them.
        if (window.GA_ID) window['ga-disable-' + window.GA_ID] = true;
        clearGaCookies();
        // Analytics may already be running from an earlier Accept: reload so it stops.
        if (window.gaLoaded) location.reload();
      }
    });

    var settings = $('cookieSettings');
    if (settings) settings.addEventListener('click', function () { banner.hidden = false; });
  }
})();
