/* Folders: certificates, projects, and the project dialog. */
(function () {
  'use strict';

  /* ---------- certificate folders ---------- */
  var folders = Array.prototype.slice.call(document.querySelectorAll('.folder[data-folder]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.folder-panel'));

  function closePanels(keep) {
    panels.forEach(function (p) {
      if (p !== keep) p.hidden = true;
    });
    folders.forEach(function (f) {
      if (!keep || f.getAttribute('aria-controls') !== keep.id) f.setAttribute('aria-expanded', 'false');
    });
  }

  folders.forEach(function (folder) {
    folder.addEventListener('click', function () {
      var panel = document.getElementById(folder.getAttribute('aria-controls'));
      if (!panel) return;
      if (!panel.hidden) {
        panel.hidden = true;
        folder.setAttribute('aria-expanded', 'false');
        return;
      }
      closePanels(panel);
      panel.hidden = false;
      folder.setAttribute('aria-expanded', 'true');
      panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-close-folder]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.closest('.folder-panel');
      if (panel) panel.hidden = true;
      var owner = folders.filter(function (f) { return panel && f.getAttribute('aria-controls') === panel.id; })[0];
      if (owner) { owner.setAttribute('aria-expanded', 'false'); owner.focus(); }
    });
  });

  /* ---------- projects as folders ---------- */
  var PROJECTS = [
    {
      id: 'paris',
      title: 'PARIS Gaming & Cafe',
      tag: 'Web',
      kind: 'site',
      href: 'https://mahmoudayman404.github.io/paris-gaming-cafe/',
      cover: 'assets/img/projects/paris.jpg',
      teaser: 'A live Arabic website for a gaming cafe.',
      lead: 'Arabic website for a gaming cafe: PlayStation, billiard and ping-pong rooms on a live timer, orders during the session, invoices and an admin dashboard.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'RTL Arabic']
    },
    {
      id: 'platform',
      title: 'Mahmoud Ayman AI',
      tag: 'EdTech',
      kind: 'site',
      href: 'https://mahmoud-ayman-ai.pages.dev/',
      cover: 'assets/img/projects/platform.jpg',
      teaser: 'A learning platform for my school curriculum.',
      lead: 'Learning platform for my school\u2019s second-year AI in Data Engineering course: learning paths, question bank, quizzes and unit exams, a curriculum-locked assistant, and an admin area for uploading questions.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Cloudflare Pages']
    },
    {
      id: 'microplastic',
      title: 'Microplastic Detection Device',
      tag: 'Computer Vision',
      kind: 'video',
      teaser: 'A turtle-shaped device that finds microplastics with YOLOv11.',
      lead: 'Hardware prototype with an onboard camera feeding a YOLOv11 model that detects microplastics in water. The device switches on UV treatment based on the plastic-to-water ratio it measures.',
      story: [
        ['Problem', 'Microplastic pollution in water is hard to spot and harder to measure without a lab.'],
        ['Approach', 'A turtle-shaped unit carries a camera, runs a YOLOv11 model on what it sees, and reports the plastic-to-water ratio it measures.'],
        ['Result', 'A working prototype: the model detects the plastic, the device reacts by switching on UV treatment, and the demo below shows it running.']
      ],
      cover: 'assets/video/turtle-poster.jpg',
      video: 'assets/video/turtle-demo.mp4',
      poster: 'assets/video/turtle-poster.jpg',
      tech: ['Python', 'YOLOv11', 'OpenCV', 'Computer Vision', 'Hardware']
    },
    {
      id: 'bot',
      title: 'Game Store Support Bot',
      tag: 'AI Automation',
      kind: 'story',
      teaser: 'A Telegram support chatbot built as an n8n workflow.',
      lead: 'Telegram customer-service chatbot for a game store, built as an n8n automation workflow with the Groq API answering customer questions.',
      story: [
        ['Problem', 'The store answered the same questions by hand every day: prices, availability, bookings and cancellations.'],
        ['Approach', 'An n8n workflow listens to the Telegram bot, passes the message to an AI agent on Groq with the store knowledge in context, then routes the answer back to the customer.'],
        ['Result', 'A working workflow that answers customers on its own and hands the booking and cancellation cases to the right path.']
      ],
      cover: 'assets/img/projects/bot.jpg',
      image: 'assets/img/certs/workflow.jpg',
      imageAlt: 'n8n workflow for the Game Over support bot',
      tech: ['n8n', 'Groq API', 'Telegram Bot API', 'AI Automation']
    },
    {
      id: 'atm',
      label: 'ATM',
      title: 'ATM System',
      tag: 'Python',
      kind: 'story',
      teaser: 'A desktop banking simulation in Python.',
      lead: 'Python ATM system with sign-up and login, deposits, withdrawals and currency conversion, storing account data in JSON files.',
      story: [
        ['Problem', 'Practising the logic behind a cash machine: accounts, balances and every transaction that changes them.'],
        ['Approach', 'Built the flow in Python with a login step, deposit and withdraw operations, currency conversion, and JSON files keeping the accounts between runs.'],
        ['Result', 'A desktop program that runs the full flow end to end and keeps balances correct after every operation.']
      ],
      tech: ['Python', 'JSON', 'OOP']
    },
    {
      id: 'task',
      label: 'TASKS',
      title: 'Task Manager',
      tag: 'Python',
      kind: 'story',
      teaser: 'A small desktop task app built with KivyMD.',
      lead: 'Desktop task manager built with Python and KivyMD: add and delete tasks, and review the completed ones in a separate view.',
      story: [
        ['Problem', 'Keeping track of what is done and what is next, without opening a browser.'],
        ['Approach', 'Built a KivyMD interface with an input for new tasks, a list with delete, and a separate completed view.'],
        ['Result', 'A desktop app that stores the list and keeps the done and pending tasks apart.']
      ],
      tech: ['Python', 'KivyMD', 'Desktop UI']
    }
  ];

  var host = document.getElementById('project-folders');
  var modal = document.getElementById('proj-modal');
  var body = document.getElementById('proj-modal-body');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var KIND_LABEL = { site: 'Site', video: 'Video', story: 'Story' };

  function tile(p) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'folder reveal';
    b.setAttribute('data-kind', p.kind);
    b.setAttribute('data-project', p.id);
    var cover = p.cover
      ? '<span class="folder-cover"><img src="' + esc(p.cover) + '" alt="" loading="lazy" decoding="async"></span>'
      : '<span class="folder-cover folder-cover--plain" aria-hidden="true"><span>' + esc(p.label || p.tag) + '</span></span>';
    b.innerHTML = cover +
      '<span class="folder-body"><b>' + esc(p.title) + '</b><small>' + esc(p.teaser) + '</small></span>' +
      '<span class="folder-kind">' + KIND_LABEL[p.kind] + '</span>';
    return b;
  }

  function openStory(p) {
    var html = '<p class="pm-tag">' + esc(p.tag) + '</p><h3 id="proj-modal-title">' + esc(p.title) + '</h3>' +
      '<p class="pm-lead">' + esc(p.lead) + '</p>';

    if (p.kind === 'video' && p.video) {
      html += '<div class="pm-media"><video controls autoplay muted playsinline preload="metadata" width="376" height="224" poster="' + esc(p.poster || '') + '" src="' + esc(p.video) + '"></video></div>';
    }
    if (p.image) {
      html += '<div class="pm-media"><img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || p.title) + '" loading="lazy"></div>';
    }
    if (p.story) {
      html += p.story.map(function (row) {
        return '<div class="pm-block"><h4>' + esc(row[0]) + '</h4><p>' + esc(row[1]) + '</p></div>';
      }).join('');
    }
    if (p.tech) {
      html += '<ul class="tag-row">' + p.tech.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    }
    if (p.href) {
      html += '<div class="pm-actions"><a class="btn btn-solid btn-lg" href="' + esc(p.href) + '" target="_blank" rel="noopener">' +
        '<span class="icon icon-external" aria-hidden="true"></span>Open live site</a></div>';
    }
    body.innerHTML = html;
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
  }

  function closeModal() {
    if (modal.open) modal.close();
    body.innerHTML = '';
  }

  if (host) {
    PROJECTS.forEach(function (p) {
      var t = tile(p);
      t.addEventListener('click', function () {
        if (p.kind === 'site' && p.href) {
          window.open(p.href, '_blank', 'noopener');
          return;
        }
        openStory(p);
      });
      host.appendChild(t);
    });
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    var closeBtn = modal.querySelector('[data-proj-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.open) closeModal();
    });
  }
  /* ---------- event photo gallery ---------- */
  (function () {
    var PHOTOS = [
      { src: 'assets/img/events/cairo-ict-01.jpg', cap: 'Mahmoud Ayman at Cairo ICT in front of the intel and Microsoft wall' },
      { src: 'assets/img/events/cairo-ict-02.jpg', cap: 'With an exhibitor at the Beijing E-Town booth at Cairo ICT' },
      { src: 'assets/img/events/cairo-ict-03.jpg', cap: 'With an exhibitor at the Cogent Technologies booth at Cairo ICT' },
      { src: 'assets/img/events/cairo-ict-04.jpg', cap: 'In front of the cloud and energy display at Cairo ICT' }
    ];
    var lb = document.getElementById('event-lightbox');
    var img = document.getElementById('event-lightbox-img');
    var cap = document.getElementById('event-lightbox-cap');
    var cnt = document.getElementById('event-lightbox-count');
    var closeBtn = document.getElementById('event-lightbox-close');
    var prev = document.getElementById('event-prev');
    var next = document.getElementById('event-next');
    if (!lb || !img) return;
    var i = 0;

    function show(n) {
      i = (n + PHOTOS.length) % PHOTOS.length;
      img.src = PHOTOS[i].src;
      img.alt = PHOTOS[i].cap;
      if (cap) cap.textContent = PHOTOS[i].cap;
      if (cnt) cnt.textContent = (i + 1) + ' / ' + PHOTOS.length;
    }
    function open(n) {
      show(n || 0);
      if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-gallery-open]'), function (t) {
      t.addEventListener('click', function () { open(0); });
    });
    if (prev) prev.addEventListener('click', function () { show(i - 1); });
    /* swipe / drag to change photo */
    var sx = null, sy = null;
    lb.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    lb.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null; sy = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(i + (dx < 0 ? 1 : -1));
    });
    lb.addEventListener('pointercancel', function () { sx = null; sy = null; });
    if (next) next.addEventListener('click', function () { show(i + 1); });
    if (closeBtn) closeBtn.addEventListener('click', function () { if (lb.open) lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.open) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
    });
  })();
})();
