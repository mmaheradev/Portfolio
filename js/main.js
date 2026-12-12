(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement, rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches && !rm;
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3200) };

  // Theme
  $('#theme').onclick = () => {
    const n = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = n;
    $('meta[name=theme-color]').content = n === 'dark' ? '#080808' : '#f6f6f8'; try { localStorage.setItem('theme', n) } catch (e) { }
  };

  // Smooth scroll
  let lenis;
  if (!rm && window.Lenis) { lenis = new Lenis({ lerp: .1 }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf) }; requestAnimationFrame(raf) }
  const closeMenu = () => { document.body.classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false') };
  $('#burger').onclick = () => { const o = document.body.classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o) };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return; e.preventDefault(); closeMenu();
    lenis ? lenis.scrollTo(t, { offset: t.id === 'home' ? 0 : -60 }) : t.scrollIntoView({ behavior: rm ? 'auto' : 'smooth' })
  }));
  addEventListener('keydown', e => e.key === 'Escape' && closeMenu());

  // Scroll state: progress bar, navbar glass, back-to-top, parallax
  const bar = $('#progress'), hd = $('#hd'), top = $('#top');
  const onScroll = () => {
    const y = scrollY, h = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    hd.classList.toggle('sc', y > 30); top.classList.toggle('show', y > 600);
    if (!rm) root.style.setProperty('--py', y * .18 + 'px')
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Reveal + counters
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add('in');
    $$('[data-count]', e.target).forEach(c => { const n = +c.dataset.count; if (rm) { c.textContent = n; return } let t0; const f = t => { t0 ??= t; const p = Math.min((t - t0) / 1200, 1); c.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); p < 1 && requestAnimationFrame(f) }; requestAnimationFrame(f) });
    io.unobserve(e.target)
  }), { threshold: .15 });
  $$('.rv').forEach(el => io.observe(el));

  // Active nav link
  const links = $$('#nav a'), so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)) }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => so.observe(s));

  // Typing
  const el = $('#typed'), words = ['Full Stack Developer.', 'Web Developer.','UI/UX Designer.', 'Creative Programmer.'];
  let w = 0, c = 0, del = false;
  const tick = () => {
    const s = words[w]; el.textContent = s.slice(0, c);
    if (!del && c === s.length) { del = true; return setTimeout(tick, 1500) }
    if (del && c === 0) { del = false; w = (w + 1) % words.length }
    c += del ? -1 : 1; setTimeout(tick, del ? 35 : 75)
  };
  if (!rm) { c = 0; tick() }

  // Cursor glow + ring, magnetic buttons
  if (fine) {
    root.classList.add('fx'); const g = $('#glow'), r = $('#cur'); let x = innerWidth / 2, y = innerHeight / 2, gx = x, gy = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; r.style.transform = `translate(${x}px,${y}px)` });
    const loop = () => { gx += (x - gx) * .12; gy += (y - gy) * .12; g.style.transform = `translate(${gx}px,${gy}px)`; requestAnimationFrame(loop) }; loop();
    document.addEventListener('pointerover', e => r.classList.toggle('big', !!e.target.closest('a,button,.card')));
    $$('[data-mag]').forEach(b => { b.addEventListener('pointermove', e => { const k = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - k.left - k.width / 2) * .25}px,${(e.clientY - k.top - k.height / 2) * .35}px)` }); b.addEventListener('pointerleave', () => b.style.transform = '') })
  }
  $$('.card').forEach(c => c.addEventListener('pointermove', e => { const k = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - k.left + 'px'); c.style.setProperty('--my', e.clientY - k.top + 'px') }));

  // Page entrance (loader, then hero reveal)
  let started = false;
  const start = () => {
    if (started) return; started = true; window.__appStarted = true; root.classList.add('ready');
    if (window.gsap && !rm) {
      gsap.from('.name span', { yPercent: 110, duration: 1.1, stagger: .07, ease: 'power4.out', delay: .5 });
      gsap.from('.hero [data-h]', { y: 36, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .7 })
    }
  };
  addEventListener('load', () => setTimeout(start, rm ? 0 : 1000)); setTimeout(start, 3000);

  // Resume: only download if the file exists
  $('#resume').addEventListener('click', async e => {
    if (location.protocol === 'file:') return; // let the native download work
    e.preventDefault(); const h = e.currentTarget.getAttribute('href');
    try { const r = await fetch(h, { method: 'HEAD' }); if (!r.ok) throw 0; const a = document.createElement('a'); a.href = h; a.download = ''; a.click() }
    catch { toast('Resume is not available yet.') }
  });

  // Contact form: real validation + real Formspree submission

  // Contact form: Google Sheets integration
  const f = $('#form');
  const st = $('#status');
  const btn = $('button', f);

  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwmqlEA4y7cBhqIoj6UeBGaQF_Lj5syhZg5MIdvv0ROHzON_zAmPmthEdGtm8fnjjci/exec";

  const msg = (t, k) => {
    st.textContent = t;
    st.className = k;
  };

  f.addEventListener('submit', async e => {
    e.preventDefault();

    let ok = true;

    $$('.fld', f).forEach(x => {
      const i = $('input,textarea', x);
      const v = i.value.trim();
      let m = '';

      if (!v) {
        m = 'This field is required.';
      } else if (
        i.type === 'email' &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      ) {
        m = 'Enter a valid email address.';
      } else if (
        i.name === 'message' &&
        v.length < 10
      ) {
        m = 'Please write at least 10 characters.';
      }

      $('.err', x).textContent = m;
      i.setAttribute('aria-invalid', !!m);

      if (m) ok = false;
    });

    if (!ok) {
      msg('Please fix the highlighted fields.', 'bad');
      return;
    }

    btn.disabled = true;
    msg('Sending...', '');

    try {
      const formData = new URLSearchParams(
        new FormData(f)
      );

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
      });

      msg(
        'Submission request sent. Please check your Google Sheet.',
        'ok'
      );

      f.reset();

    } catch (error) {
      console.error(error);

      msg(
        'Unable to send your message. Please try again.',
        'bad'
      );

    } finally {
      btn.disabled = false;
    }
  });
})();




