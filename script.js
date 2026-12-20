document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#year').textContent = new Date().getFullYear();

  // Header, mobile menu, back-to-top
  const header = $('.site-header'), btn = $('.menu-btn'), nav = $('#nav'), top = $('#to-top');
  const setMenu = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('scroll', () => { header.classList.toggle('stuck', scrollY > 10); top.hidden = scrollY < 600; }, { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  // Active nav state
  const links = $$('.nav a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  // Scroll reveal + counters (counters animate only elements with data-count, added once figures are verified)
  const count = el => {
    const end = +el.dataset.count, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(end * p).toLocaleString('en-IN') + (el.dataset.suffix || ''); if (p < 1) requestAnimationFrame(step); };
    reduce ? (el.textContent = end.toLocaleString('en-IN') + (el.dataset.suffix || '')) : requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); $$('[data-count]', e.target).forEach(count); io.unobserve(e.target);
  }), { threshold: .15 });
  $$('.rise, #impact').forEach(el => io.observe(el));

  // FAQ accordion
  $$('.qa button').forEach(b => b.addEventListener('click', () => {
    const qa = b.closest('.qa'), open = !qa.classList.contains('open');
    qa.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  }));

  // Pre-select enquiry type from CTA buttons
  $$('[data-enquiry]').forEach(a => a.addEventListener('click', () => { $('#subject').value = a.dataset.enquiry; }));

  // Contact form via Web3Forms. Set the access key in config.js.
  const form = $('#contact-form'), status = $('.status', form);
  const rules = {
    name: v => v.trim().length >= 2 || 'Enter your full name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address, like name@example.com.',
    phone: v => (/^[+()\-\s\d]{7,18}$/.test(v) && v.replace(/\D/g, '').length >= 7) || 'Enter a valid phone number with at least 7 digits.',
    subject: v => v.trim().length >= 3 || 'Enter a subject.',
    message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
  };
  const check = f => {
    const r = rules[f.name]; if (!r) return true;
    const res = r(f.value), wrap = f.closest('.field');
    wrap.classList.toggle('bad', res !== true); $('.err', wrap).textContent = res === true ? '' : res; f.setAttribute('aria-invalid', res !== true);
    return res === true;
  };
  const fields = $$('input:not([type=checkbox]),textarea', form);
  fields.forEach(f => f.addEventListener('blur', () => check(f)));
  const say = (cls, msg) => { status.className = 'status ' + cls; status.textContent = msg; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = fields.filter(f => !check(f));
    if (bad.length) { say('fail', 'Fix the highlighted fields and try again.'); bad[0].focus(); return; }
    const key = (window.BRIGHTXR_CONFIG || {}).WEB3FORMS_ACCESS_KEY;
    if (!key) { say('fail', 'This form is not available yet. Please email info@brightxr.in instead.'); return; }
    const btn = $('button[type=submit]', form); btn.disabled = true; say('', 'Sending...');
    try {
      const data = Object.fromEntries(new FormData(form)); data.access_key = key; data.from_name = 'BrightXR website';
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      const out = await res.json();
      if (!res.ok || !out.success) throw new Error(out.message || 'Request failed');
      say('ok', 'Thank you. Your message has been sent and our team will reply by email.'); form.reset();
    } catch (err) { say('fail', 'We could not send your message. Please try again or email info@brightxr.in.'); }
    finally { btn.disabled = false; }
  });
});
