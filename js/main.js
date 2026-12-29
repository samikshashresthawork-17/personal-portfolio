// Samiksha Shrestha — Portfolio interactions
// No libraries needed. Loaded with `defer`, so the DOM is ready here.

(function () {
  'use strict';

  const CONTACT_EMAIL = 'samikshashresthawork@gmail.com';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Sticky header: shadow once scrolled ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Hamburger menu (tablets + phones) ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('main-nav');
  if (toggle && menu) {
    const setOpen = (open) => {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => {
      const open = !menu.classList.contains('is-open');
      setOpen(open);
      if (open) menu.querySelector('a').focus();
    });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', (e) => {
      if (menu.classList.contains('is-open') && !menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* ---------- Highlight the nav link for the section in view ---------- */
  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  // Always clears every link first, so exactly one (or none) is ever marked active.
  const setActiveLink = (id) => {
    navLinks.forEach((a) => {
      const on = !!id && a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };

  // While a nav link is clicked and the page is smooth-scrolling to it, ignore the
  // scroll spy entirely — otherwise sections passed on the way (e.g. clicking the
  // last link from the first) would flash active one after another.
  let suppressSpy = false;
  let suppressTimer = null;
  const resumeSpy = () => { suppressSpy = false; };
  navLinks.forEach((a) => {
    a.addEventListener('click', () => {
      setActiveLink(a.getAttribute('href').slice(1));
      suppressSpy = true;
      clearTimeout(suppressTimer);
      window.removeEventListener('scrollend', resumeSpy);
      if ('onscrollend' in window) window.addEventListener('scrollend', resumeSpy, { once: true });
      suppressTimer = setTimeout(resumeSpy, 1200); // fallback if scrollend never fires
    });
  });

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      if (suppressSpy) return;
      const visible = entries.filter((e) => e.isIntersecting);
      if (!visible.length) return;
      // If more than one section is in the trigger band at once, keep only the
      // one whose center sits closest to it — never let two links light up together.
      const bandY = window.innerHeight * 0.475;
      let picked = visible[0];
      let bestDist = Infinity;
      visible.forEach((e) => {
        const mid = e.boundingClientRect.top + e.boundingClientRect.height / 2;
        const dist = Math.abs(mid - bandY);
        if (dist < bestDist) { bestDist = dist; picked = e; }
      });
      setActiveLink(picked.target.id === 'home' ? null : picked.target.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    const home = document.getElementById('home');
    if (home) spy.observe(home);
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Hero: typewriter ---------- */
  const typed = document.getElementById('typed');
  if (typed && !reduceMotion) {
    const words = ['playful games.', 'calm mobile apps.', 'clear user flows.', 'smart AI workflows.'];
    let w = 0, len = 0, erasing = false, wait = 0;
    typed.textContent = '';
    setInterval(() => {
      if (wait > 0) { wait--; return; }
      const word = words[w];
      if (!erasing) {
        if (len < word.length) len++; else { erasing = true; wait = 22; }
      } else if (len > 0) {
        len--;
      } else {
        erasing = false; w = (w + 1) % words.length; wait = 4;
      }
      typed.textContent = words[w].slice(0, len);
    }, 75);
  } else if (typed && reduceMotion) {
    // Reduced-motion visitors skip the per-letter typing, but still get all four
    // phrases — a plain swap every few seconds, no caret, no continuous motion.
    const words = ['playful games.', 'calm mobile apps.', 'clear user flows.', 'smart AI workflows.'];
    let w = 0;
    typed.textContent = words[0];
    setInterval(() => { w = (w + 1) % words.length; typed.textContent = words[w]; }, 3200);
  }

  /* ---------- Hero: colour-reveal photo ---------- */
  const lens = document.getElementById('lens');
  if (lens) {
    const label = lens.querySelector('.lens-label');
    const touch = window.matchMedia('(hover: none)').matches;
    const idleText = touch ? 'Tap to reveal colour' : 'Hover to reveal colour';
    label.textContent = idleText;
    lens.addEventListener('mousemove', (e) => {
      const r = lens.getBoundingClientRect();
      lens.style.setProperty('--x', (e.clientX - r.left) + 'px');
      lens.style.setProperty('--y', (e.clientY - r.top) + 'px');
      if (!lens.classList.contains('is-full')) lens.style.setProperty('--r', '110px');
      lens.classList.add('is-on');
    });
    lens.addEventListener('mouseleave', () => {
      lens.classList.remove('is-on');
      if (!lens.classList.contains('is-full')) lens.style.setProperty('--r', '0px');
    });
    lens.addEventListener('click', () => {
      const full = lens.classList.toggle('is-full');
      lens.setAttribute('aria-pressed', String(full));
      lens.style.setProperty('--r', full ? '1200px' : (lens.classList.contains('is-on') ? '110px' : '0px'));
      label.textContent = full ? (touch ? 'Tap again to reset' : 'Full colour · click to reset') : idleText;
    });
  }

  /* ---------- Experience: chat ---------- */
  const log = document.getElementById('chat-log');
  const asks = document.querySelectorAll('.ask[data-a]');
  let typing = false;
  const addMsg = (text, mine) => {
    const m = document.createElement('div');
    m.className = 'msg ' + (mine ? 'msg-me' : 'msg-her');
    m.textContent = text;
    log.appendChild(m);
    while (log.children.length > 6) log.removeChild(log.firstElementChild);
  };
  asks.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typing || btn.disabled) return;
      typing = true;
      btn.disabled = true;
      addMsg(btn.textContent, true);
      const dots = document.createElement('div');
      dots.className = 'msg msg-her typing';
      dots.setAttribute('aria-label', 'Samiksha is typing');
      dots.innerHTML = '<span></span><span></span><span></span>';
      log.appendChild(dots);
      setTimeout(() => { dots.remove(); addMsg(btn.dataset.a, false); typing = false; }, 900);
    });
  });

  /* ---------- Projects: filter + view more ---------- */
  const chips = document.querySelectorAll('.chip[data-filter]');
  const cards = [...document.querySelectorAll('.project-card[data-category]')];
  const moreBtn = document.getElementById('view-more');
  let filter = 'all', expanded = false;
  const grid = document.getElementById('project-grid');
  // Show one full row-set: 3 cards on 1 or 3 columns, 4 on 2 columns (no orphan card on tablets)
  const firstCount = () => (grid && getComputedStyle(grid).gridTemplateColumns.split(' ').length === 2 ? 4 : 3);
  const renderProjects = () => {
    const limit = firstCount();
    const list = cards.filter((c) => filter === 'all' || c.dataset.category === filter);
    cards.forEach((c) => c.classList.add('is-hidden'));
    list.forEach((c, i) => c.classList.toggle('is-hidden', !expanded && i >= limit));
    if (moreBtn) {
      moreBtn.parentElement.hidden = list.length <= limit;
      moreBtn.textContent = expanded ? 'Show less ↑' : 'View more projects ↓';
      moreBtn.setAttribute('aria-expanded', String(expanded));
    }
  };
  chips.forEach((chip) => chip.addEventListener('click', () => {
    filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    renderProjects();
  }));
  if (moreBtn) moreBtn.addEventListener('click', () => { expanded = !expanded; renderProjects(); });
  renderProjects();
  let rz;
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(renderProjects, 150); });

  /* ---------- Skills: catch the falling skills ---------- */
  const stage = document.getElementById('game-stage');
  if (stage) {
    const SKILLS = ['UI/UX Design', 'Figma', 'Prototyping', 'Wireframing', 'Visual Design', 'Icon Design', 'Product Design', 'Product Management', 'Game Development', 'Software Development', 'Prompt Engineering', 'AI Workflow Automation', 'Market Research', 'Adobe Illustrator', 'Adobe Photoshop', 'Communication', 'Teamwork', 'Problem Solving', 'Time Management', 'Attention to Detail'];
    const ROUND = 20000, TICK = 40;
    const $ = (id) => document.getElementById(id);
    const overlay = $('game-overlay'), startBtn = $('game-start');
    let items = [], queue = [], caught = [], score = 0, best = 0, t = ROUND, spawn = 0, timer = null;

    const hud = () => {
      $('g-score').textContent = score;
      $('g-best').textContent = best;
      $('g-secs').textContent = Math.ceil(t / 1000) + 's';
      $('g-bar').style.width = (t / ROUND * 100) + '%';
    };
    const pop = (x, y, text, color) => {
      const p = document.createElement('span');
      p.className = 'plus'; p.textContent = text; p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.color = color;
      stage.appendChild(p);
      setTimeout(() => p.remove(), 650);
    };
    const spawnItem = () => {
      const bug = !queue.length || Math.random() < 0.2;
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'drop' + (bug ? ' is-bug' : '');
      el.textContent = bug ? 'Bug ✕' : queue.shift();
      el.setAttribute('aria-label', bug ? 'Bug, avoid it' : 'Catch ' + el.textContent);
      stage.appendChild(el);
      const maxX = Math.max(10, stage.clientWidth - el.offsetWidth - 10);
      const it = { el, bug, x: 10 + Math.random() * (maxX - 10), y: -44, v: 2.8 + Math.random() * 2.6 + (ROUND - t) / 10000 };
      el.style.left = it.x + 'px';
      el.style.transform = 'translateY(' + it.y + 'px)';
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (it.bug) { score = Math.max(0, score - 2); pop(it.x, it.y, '−2', '#FFB4A0'); }
        else { score += 1; caught.push(el.textContent); pop(it.x, it.y, '+1', '#E0B35A'); }
        el.remove(); items = items.filter((x) => x !== it); hud();
      });
      items.push(it);
    };
    const end = () => {
      clearInterval(timer); timer = null;
      items.forEach((it) => it.el.remove()); items = [];
      best = Math.max(best, score); t = 0; hud();
      $('game-title').textContent = 'You found ' + caught.length + ' of Samiksha’s skills!';
      $('game-sub').textContent = caught.length ? 'Out of 20 — here’s what you caught:' : 'Out of 20 — have another go?';
      const list = $('caught-list'); list.innerHTML = '';
      caught.forEach((c) => { const s = document.createElement('span'); s.textContent = c; list.appendChild(s); });
      startBtn.textContent = 'Play again';
      overlay.hidden = false;
      startBtn.focus();
    };
    const tick = () => {
      items.forEach((it) => { it.y += it.v; it.el.style.transform = 'translateY(' + it.y + 'px)'; });
      items = items.filter((it) => { if (it.y > stage.clientHeight) { it.el.remove(); return false; } return true; });
      spawn += TICK;
      if (spawn > 700) { spawn = 0; spawnItem(); }
      t -= TICK; hud();
      if (t <= 0) end();
    };
    startBtn.addEventListener('click', () => {
      queue = SKILLS.slice();
      for (let k = queue.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [queue[k], queue[j]] = [queue[j], queue[k]]; }
      caught = []; score = 0; t = ROUND; spawn = 700; items = [];
      overlay.hidden = true; hud();
      timer = setInterval(tick, TICK);
    });
    hud();
  }

  /* ---------- Contact form → emails submissions straight to Samiksha via FormSubmit ---------- */
  const form = document.getElementById('contact-form');
  if (form) {
    const status = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const fields = [...form.querySelectorAll('input, textarea')];
      let valid = true;
      fields.forEach((f) => {
        const ok = f.checkValidity() && f.value.trim() !== '';
        f.classList.toggle('is-invalid', !ok);
        if (!ok) valid = false;
      });
      if (!valid) { status.textContent = 'Please fill in your name, a valid email and a few project details.'; return; }

      const { name, email, message } = Object.fromEntries(new FormData(form));
      const payload = {
        name, email, message,
        _subject: `Portfolio enquiry from ${name}`,
        _template: 'table',
        _captcha: 'false',
      };

      submitBtn.disabled = true;
      status.textContent = 'Sending…';

      fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
        .then((res) => { if (!res.ok) throw new Error('bad status'); return res.json(); })
        .then(() => {
          status.textContent = 'Thanks! Your message is on its way — I’ll reply soon.';
          form.reset();
        })
        .catch(() => {
          const subject = `Portfolio enquiry from ${name}`;
          const body = `${message}\n\n— ${name} (${email})`;
          status.innerHTML = `Hmm, that didn't go through. Please email me directly at <a href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">${CONTACT_EMAIL}</a>.`;
        })
        .finally(() => { submitBtn.disabled = false; });
    });
  }

  /* ---------- Gentle reveal on scroll ---------- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.section-title, .about-statement, .about-body, .chat-box, .project-card, .edu-list li, .cert-card, .game-layout, .contact-info, .contact-form');
    targets.forEach((el) => el.classList.add('reveal'));
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); revealer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    targets.forEach((el) => revealer.observe(el));
  }
})();
