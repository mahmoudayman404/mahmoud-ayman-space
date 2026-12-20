/* =========================================================
   Mahmoud Ayman · Personal Space
   Theme, navigation, scroll reveals and interactive widgets
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme ---------- */
  var THEME_KEY = 'ma-theme';
  var metaTheme = document.getElementById('metaTheme');
  var toggle = document.getElementById('themeToggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#050a1a' : '#ffffff');
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      toggle.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) { saved = null; }
  var initial = saved || 'light';
  applyTheme(initial);

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  /* ---------- nav: scroll state + progress ---------- */
  var nav = document.getElementById('nav');
  var progress = document.getElementById('scrollProgress');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('is-scrolled', y > 8);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');

  function closeMenu() {
    if (!navLinks || !menuBtn) return;
    navLinks.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealTargets = document.querySelectorAll('.reveal, .skill, .gauge');
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealTargets.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- gauge count-up ---------- */
  var gauge = document.getElementById('overallGauge');
  if (gauge) {
    var num = gauge.querySelector('[data-count]');
    var counted = false;
    var runCount = function () {
      if (counted || !num) return;
      counted = true;
      var target = parseInt(num.getAttribute('data-count'), 10) || 0;
      if (reduceMotion) { num.textContent = target; return; }
      var start = performance.now();
      var step = function (now) {
        var p = Math.min((now - start) / 1400, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        num.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      var gObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { runCount(); gObs.disconnect(); }
        });
      }, { threshold: 0.4 });
      gObs.observe(gauge);
    } else {
      runCount();
    }
  }

  /* ---------- 24h donut ---------- */
  var donut = document.getElementById('donut');
  var legend = document.getElementById('legend');
  var donutValue = document.getElementById('donutValue');
  var donutUnit = document.getElementById('donutUnit');
  var donutLabel = document.getElementById('donutLabel');

  var SEGMENTS = {
    '1': { hours: '8', unit: 'hours', label: 'School' },
    '2': { hours: '8', unit: 'hours', label: 'Study & projects' },
    '3': { hours: '8', unit: 'hours', label: 'Sleep' }
  };

  function focusSegment(id) {
    if (!donut) return;
    var isActive = donut.querySelector('.seg.is-on[data-seg="' + id + '"]');
    var wasFocused = donut.classList.contains('is-focus');

    donut.querySelectorAll('.seg').forEach(function (s) {
      s.classList.toggle('is-on', s.getAttribute('data-seg') === id);
    });

    if (wasFocused && isActive) {
      donut.classList.remove('is-focus');
      if (donutValue) donutValue.textContent = '24';
      if (donutUnit) donutUnit.textContent = 'hours';
      if (donutLabel) donutLabel.textContent = 'per day';
      return;
    }

    donut.classList.add('is-focus');
    var data = SEGMENTS[id];
    if (data) {
      if (donutValue) donutValue.textContent = data.hours;
      if (donutUnit) donutUnit.textContent = data.unit;
      if (donutLabel) donutLabel.textContent = data.label + ' · 33.3%';
    }
  }

  if (donut) {
    donut.querySelectorAll('.seg').forEach(function (seg) {
      seg.addEventListener('click', function () { focusSegment(seg.getAttribute('data-seg')); });
      seg.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); focusSegment(seg.getAttribute('data-seg')); }
      });
      seg.setAttribute('tabindex', '0');
      seg.setAttribute('role', 'button');
    });
  }

  if (legend) {
    legend.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-seg');
        legend.querySelectorAll('button').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        if (donut && donut.classList.contains('is-focus')) {
          donut.classList.remove('is-focus');
          donut.querySelectorAll('.seg').forEach(function (s) { s.classList.remove('is-on'); });
          if (donutValue) donutValue.textContent = '24';
          if (donutUnit) donutUnit.textContent = 'hours';
          if (donutLabel) donutLabel.textContent = 'per day';
          return;
        }
        focusSegment(id);
      });
    });
  }

  /* ---------- projects expand ---------- */
  document.querySelectorAll('.proj-toggle').forEach(function (btn) {
    var card = btn.closest('.project');
    var body = card ? card.querySelector('.proj-body') : null;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (card) card.classList.toggle('is-open', !open);
      if (body) body.hidden = open;
    });
  });

  /* ---------- scrollspy ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var topLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var aboutLinks = Array.prototype.slice.call(document.querySelectorAll('.about-nav a'));

  function setActive(list, id) {
    list.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(topLinks, entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  var panels = Array.prototype.slice.call(document.querySelectorAll('.about-body .panel[id]'));
  if ('IntersectionObserver' in window && panels.length) {
    var spy2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(aboutLinks, entry.target.id);
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    panels.forEach(function (p) { spy2.observe(p); });
  }

  /* ---------- lightbox: certificates + demo video ---------- */
  var lb = document.getElementById('lightbox');
  var lbMedia = document.getElementById('lbMedia');
  var lbTitle = document.getElementById('lbTitle');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var lbCount = document.getElementById('lbCount');
  var lbList = [], lbIndex = 0;

  function paint() {
    var item = lbList[lbIndex];
    if (!item) return;
    lbMedia.innerHTML = '';
    var im = document.createElement('img');
    im.src = item.src; im.alt = item.title || 'Certificate'; im.draggable = false;
    lbMedia.appendChild(im);
    if (lbTitle) lbTitle.textContent = item.title || '';
    if (lbCount) lbCount.textContent = (lbIndex + 1) + ' / ' + lbList.length;
    var many = lbList.length > 1;
    if (lbPrev) lbPrev.hidden = !many;
    if (lbNext) lbNext.hidden = !many;
  }
  function step(n) {
    if (!lbList.length) return;
    lbIndex = (lbIndex + n + lbList.length) % lbList.length;
    paint();
  }

  function openLightbox(kind, src, title, list, index) {
    if (!lb || !lbMedia) return;
    if (kind === 'video') {
      lbList = []; lbIndex = 0;
      lbMedia.innerHTML = '';
      var v = document.createElement('video');
      v.src = src; v.controls = true; v.autoplay = true; v.playsInline = true;
      lbMedia.appendChild(v);
      if (lbTitle) lbTitle.textContent = title || '';
      if (lbCount) lbCount.textContent = '';
      if (lbPrev) lbPrev.hidden = true;
      if (lbNext) lbNext.hidden = true;
    } else {
      lbList = (list && list.length) ? list : [{ src: src, title: title }];
      lbIndex = index || 0;
      paint();
    }
    lb.hidden = false;
    document.body.classList.add('lb-open');
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    if (lbMedia) lbMedia.innerHTML = '';
    document.body.classList.remove('lb-open');
  }

  document.querySelectorAll('[data-full], [data-video]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (el.hasAttribute('data-video')) {
        openLightbox('video', el.getAttribute('data-video'), 'Turtle and microplastics detection, demo');
        return;
      }
      /* collect every certificate image in the same open folder panel (one entry per image) */
      var scope = el.closest('.folder-panel') || document;
      var nodes = Array.prototype.slice.call(scope.querySelectorAll('[data-full]'));
      var seen = {}, list = [], at = 0, mine = el.getAttribute('data-full');
      nodes.forEach(function (n) {
        var src = n.getAttribute('data-full');
        if (!src || seen[src]) return;
        seen[src] = 1;
        if (src === mine && n === el) at = list.length;
        list.push({ src: src, title: n.getAttribute('data-title') || '' });
      });
      openLightbox('image', mine, el.getAttribute('data-title'), list, at);
    });
  });

  if (lbPrev) lbPrev.addEventListener('click', function () { step(-1); });
  if (lbNext) lbNext.addEventListener('click', function () { step(1); });

  /* swipe / drag to change certificate */
  var lbSwipeX = null, lbSwipeY = null, lbDragged = false;
  if (lb) {
    lb.addEventListener('pointerdown', function (e) { lbSwipeX = e.clientX; lbSwipeY = e.clientY; lbDragged = false; });
    lb.addEventListener('pointerup', function (e) {
      if (lbSwipeX === null) return;
      var dx = e.clientX - lbSwipeX, dy = e.clientY - lbSwipeY;
      lbSwipeX = null; lbSwipeY = null;
      if (Math.abs(dx) > 12 || Math.abs(dy) > 12) lbDragged = true;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    });
    lb.addEventListener('pointercancel', function () { lbSwipeX = null; lbSwipeY = null; });
  }

  if (lb) {
    lb.addEventListener('click', function (e) {
      if (lbDragged) { lbDragged = false; return; }
      if (e.target === lb || e.target === lbClose) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  /* ---------- footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
