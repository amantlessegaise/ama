/* ============================================================
   THOMPSON ARTS — script.js v3
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ── Active nav link ── */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* ── Navbar scroll (home page transparent → solid) ── */
  const nav = document.querySelector('.navbar');
  if (nav && !nav.classList.contains('solid')) {
    const onScroll = () => nav.classList.toggle('solid', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile menu ── */
  const ham = document.querySelector('.ham');
  const mob = document.querySelector('.mob-menu');
  const mobClose = document.querySelector('.mob-close');
  const closeMenu = () => {
    ham && ham.classList.remove('open');
    mob && mob.classList.remove('open');
    document.body.style.overflow = '';
  };
  if (ham && mob) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      mob.classList.toggle('open');
      document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
    });
    mobClose && mobClose.addEventListener('click', closeMenu);
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* ── Back to top ── */
  const btt = document.querySelector('.btt');
  if (btt) {
    window.addEventListener('scroll', () => btt.classList.toggle('show', window.scrollY > 400), { passive: true });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ============================================================
     HERO SLIDER
     ============================================================ */
  const slides   = document.querySelectorAll('.slide');
  const dots     = document.querySelectorAll('.s-dot');
  const prevBtn  = document.querySelector('.s-arrow.prev');
  const nextBtn  = document.querySelector('.s-arrow.next');
  const progBar  = document.querySelector('.s-progress');
  const INTERVAL = 5500;

  if (slides.length) {
    let cur = 0, timer = null;

    const goTo = idx => {
      slides[cur].classList.remove('active');
      dots[cur] && dots[cur].classList.remove('active');
      cur = (idx + slides.length) % slides.length;
      slides[cur].classList.add('active');
      dots[cur] && dots[cur].classList.add('active');
      runProgress();
    };

    const runProgress = () => {
      if (!progBar) return;
      progBar.style.transition = 'none';
      progBar.style.width = '0%';
      progBar.getBoundingClientRect(); // force reflow
      progBar.style.transition = `width ${INTERVAL}ms linear`;
      progBar.style.width = '100%';
    };

    const start = () => { clearInterval(timer); timer = setInterval(() => goTo(cur + 1), INTERVAL); runProgress(); };
    const stop  = () => {
      clearInterval(timer);
      if (progBar) { progBar.style.transition = 'none'; }
    };

    // Boot
    slides[0].classList.add('active');
    dots[0] && dots[0].classList.add('active');
    start();

    nextBtn && nextBtn.addEventListener('click', () => { stop(); goTo(cur + 1); start(); });
    prevBtn && prevBtn.addEventListener('click', () => { stop(); goTo(cur - 1); start(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { stop(); goTo(i); start(); }));

    // Pause on hover
    const heroEl = document.querySelector('.hero');
    heroEl && heroEl.addEventListener('mouseenter', stop);
    heroEl && heroEl.addEventListener('mouseleave', start);

    // Touch swipe
    let tx = 0;
    heroEl && heroEl.addEventListener('touchstart', e => { tx = e.changedTouches[0].clientX; }, { passive: true });
    heroEl && heroEl.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 50) { stop(); dx < 0 ? goTo(cur + 1) : goTo(cur - 1); start(); }
    }, { passive: true });
  }

  /* ── Gallery filter ── */
  document.querySelectorAll('.f-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      document.querySelectorAll('.gal-item').forEach(item => {
        const show = cat === 'all' || item.dataset.cat === cat;
        item.style.display = show ? '' : 'none';
        if (show) item.style.animation = 'fadeUp .45s ease both';
      });
    });
  });

  /* ── Lightbox ── */
  const lb   = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const lbClose = document.getElementById('lb-close');
  if (lb) {
    document.querySelectorAll('.gal-item').forEach(item => {
      item.addEventListener('click', () => {
        lbImg.src = item.querySelector('img').src;
        lbImg.alt = item.querySelector('img').alt;
        lbCap.textContent = item.dataset.title || '';
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    lbClose && lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  }

  /* ── Star rating ── */
  const stars = document.querySelectorAll('.star');
  let rated = 0;
  stars.forEach((s, i) => {
    s.addEventListener('click', () => { rated = i + 1; stars.forEach((st, j) => st.classList.toggle('on', j < rated)); });
    s.addEventListener('mouseenter', () => stars.forEach((st, j) => st.classList.toggle('on', j <= i)));
    s.addEventListener('mouseleave', () => stars.forEach((st, j) => st.classList.toggle('on', j < rated)));
  });

  /* ── Form helpers ── */
  const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const showErr = (el, msg) => {
    el.classList.add('err');
    const e = el.parentElement.querySelector('.ferr');
    if (e) { e.textContent = msg; e.classList.add('show'); }
  };
  const clrErr = el => {
    el.classList.remove('err');
    const e = el.parentElement.querySelector('.ferr');
    if (e) e.classList.remove('show');
  };
  const liveVal = form => form.querySelectorAll('.finp').forEach(i => i.addEventListener('input', () => clrErr(i)));

  /* ── Contact form ── */
  const cf = document.getElementById('contact-form');
  if (cf) {
    liveVal(cf);
    cf.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      const n = cf.querySelector('#cn'), em = cf.querySelector('#ce'), su = cf.querySelector('#cs'), mg = cf.querySelector('#cm');
      if (!n.value.trim())           { showErr(n,  'Please enter your name.');             ok = false; }
      if (!okEmail(em.value))         { showErr(em, 'Please enter a valid email.');          ok = false; }
      if (su && !su.value.trim())    { showErr(su, 'Please enter a subject.');              ok = false; }
      if (!mg.value.trim() || mg.value.trim().length < 10) { showErr(mg, 'Message must be at least 10 characters.'); ok = false; }
      if (ok) {
        const b = cf.querySelector('button[type="submit"]');
        b.textContent = 'Message Sent!'; b.disabled = true;
        b.style.cssText = 'background:#22c55e;color:#fff;';
        cf.reset();
        setTimeout(() => { b.textContent = 'Send Message'; b.disabled = false; b.style.cssText = ''; }, 4000);
      }
    });
  }

  /* ── Feedback form ── */
  const ff = document.getElementById('fb-form');
  if (ff) {
    liveVal(ff);
    ff.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      const n = ff.querySelector('#fn'), em = ff.querySelector('#fe'), mg = ff.querySelector('#fm');
      if (!n.value.trim())  { showErr(n,  'Please enter your name.'); ok = false; }
      if (!okEmail(em.value)) { showErr(em, 'Please enter a valid email.'); ok = false; }
      if (!mg.value.trim() || mg.value.trim().length < 10) { showErr(mg, 'Please write at least 10 characters.'); ok = false; }
      if (ok) {
        ff.style.display = 'none';
        document.getElementById('fb-succ').classList.add('show');
      }
    });
  }

  /* ── Scroll reveal ── */
  const revEls = document.querySelectorAll('.art-card,.pr-card,.t-card,.st-card,.gal-item,.p-card');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.style.opacity = '1';
          en.target.style.transform = 'translateY(0)';
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -30px 0px' });
    revEls.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity .5s ease ${i * 0.04}s, transform .5s ease ${i * 0.04}s, box-shadow .35s ease, border-color .35s ease`;
      obs.observe(el);
    });
  }

});
