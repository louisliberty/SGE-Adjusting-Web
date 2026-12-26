/* SGE Adjusting site script
   ------------------------------------------------------------------
   SETTINGS: fill these in before going live.
   - formEndpoint: where intake submissions are sent as JSON (POST).
     Works with Formspree, Basin, Make/Zapier webhooks, or a WordPress
     form plugin's REST endpoint. Leave empty to run in prototype mode.
   - bookingUrl: Sheri's online calendar (Calendly or similar). Strong-fit
     leads see a "Pick a time" button right after they submit.
   - minLossForPriority: the loss size (top of the chosen range) that counts
     as a strong fit. Adjust once Sheri confirms how many claims she can take.
*/
const SGE_CONFIG = {
  formEndpoint: '',
  bookingUrl: '',
  phone: '(818) 317-6610',
  serviceCounties: ['la', 'ventura'],
  minLossForPriority: 100000
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- Mobile menu ---------- */
(() => {
  const dr = $('#drawer'), bg = $('#burger'); if (!dr || !bg) return;
  const open = () => { dr.classList.add('on'); bg.setAttribute('aria-expanded', 'true'); $('#dx').focus(); };
  const close = back => { if (!dr.classList.contains('on')) return; dr.classList.remove('on'); bg.setAttribute('aria-expanded', 'false'); if (back) bg.focus(); };
  bg.addEventListener('click', open);
  $('#dx').addEventListener('click', () => close(true));
  dr.addEventListener('click', e => { if (e.target === dr) close(true); else if (e.target.closest('a')) close(false); });
  document.addEventListener('keydown', e => {
    if (!dr.classList.contains('on')) return;
    if (e.key === 'Escape') close(true);
    if (e.key === 'Tab') { // keep focus inside the open menu
      const f = $$('a,button', dr), a = document.activeElement;
      if (e.shiftKey && (a === f[0] || !dr.contains(a))) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (a === f[f.length - 1] || !dr.contains(a))) { e.preventDefault(); f[0].focus(); }
    }
  });
})();

/* ---------- "Claims we handle" menu: opens on hover, tap, click or keyboard ---------- */
(() => {
  const dd = $('#dd'); if (!dd) return;
  const btn = $('button', dd), top = $('a.top', dd);
  const set = on => { dd.classList.toggle('on', on); btn.setAttribute('aria-expanded', on); };
  let mouse = false;
  dd.addEventListener('pointerenter', e => { mouse = e.pointerType === 'mouse'; if (mouse) set(true); });
  dd.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { mouse = false; set(false); } });
  btn.addEventListener('click', e => set(mouse && e.detail ? true : !dd.classList.contains('on')));
  // Touch: first tap on the menu name opens the list, second tap goes to /claims/
  let touch = false;
  top.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; });
  top.addEventListener('click', e => { if (touch && !dd.classList.contains('on')) { e.preventDefault(); e.stopPropagation(); set(true); } touch = false; });
  dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget) && !mouse) set(false); });
  dd.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && dd.classList.contains('on')) { set(false); btn.focus(); } });
})();

/* ---------- Spectrum News video pop-up (homepage) ----------
   Vimeo loads only when someone presses play. Without JS the link opens Vimeo. */
(() => {
  const v = $('#vid'); if (!v || !v.showModal) return;
  const link = $('.js-vid.tv');
  const box = $('.vf', v);
  $$('.js-vid').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const f = document.createElement('iframe');
    f.title = 'Sheri Effres on Spectrum News';
    f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = box.dataset.src;
    box.replaceChildren(f);
    v.showModal();
  }));
  $('.vx', v).addEventListener('click', () => v.close());
  v.addEventListener('click', e => { if (e.target === v) v.close(); });
  v.addEventListener('close', () => { box.replaceChildren(); link.focus(); });
})();

/* ---------- Held-back depreciation calculator (house fire page) ----------
   Runs only in the visitor's browser. Nothing is stored or sent. */
(() => {
  const c = $('#calc'); if (!c) return;
  const ids = ['#c-rc', '#c-dep', '#c-ded'], inp = ids.map(i => $(i, c)), err = $('#c-err', c), res = $('#c-res', c);
  const num = v => { const t = v.replace(/[$,\s]/g, ''); return t === '' ? 0 : /^\d*\.?\d*$/.test(t) && t !== '.' ? Number(t) : NaN; };
  const usd = n => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });
  const calc = () => {
    const [rc, dep, ded] = inp.map(i => num(i.value));
    let msg = '';
    if ([rc, dep, ded].some(Number.isNaN)) msg = 'Please use numbers only, such as 12,000.';
    else if (dep > rc) msg = "Depreciation can't be more than the replacement cost. Check the two figures.";
    err.textContent = msg; res.classList.toggle('off', !!msg);
    const r = n => Math.round(n * 100) / 100;
    const total = msg ? 0 : r(Math.max(0, rc - ded)), first = msg ? 0 : r(Math.max(0, rc - dep - ded));
    $('#c-first', c).textContent = msg ? '–' : usd(first);
    $('#c-hold', c).textContent = msg ? '–' : usd(r(total - first));
    $('#c-tot', c).textContent = msg ? '–' : usd(total);
  };
  inp.forEach(i => {
    i.addEventListener('input', calc);
    i.addEventListener('focus', () => i.select());
    i.addEventListener('blur', () => { const n = num(i.value); if (i.value.trim() && !Number.isNaN(n)) i.value = n.toLocaleString('en-US', { maximumFractionDigits: 2 }); });
  });
  calc();
})();

/* ---------- Links that open the form with a loss type already picked ---------- */
$$('a[href="#consult"][data-loss]').forEach(a => a.addEventListener('click', () => preselectLoss(a.dataset.loss)));

/* ---------- Smooth scrolling for in-page links only ----------
   (Kept out of CSS so the browser doesn't animate scroll restoration on reload.) */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href').slice(1); if (!id) return;
  const t = document.getElementById(id); if (!t) return;
  e.preventDefault();
  t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  if (id === 'consult') { // show where the form is, since it may already be on screen
    const box = t.querySelector('.intake');
    if (box) { box.classList.remove('ping'); void box.offsetWidth; box.classList.add('ping'); }
  }
  history.pushState(null, '', '#' + id);
});

/* ---------- Client letter filter (client letters page) ---------- */
(() => {
  const tf = $('#tf'); if (!tf) return;
  $$('button', tf).forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.t;
    $$('button', tf).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('#tg .tc').forEach(c => { c.hidden = !(t === 'all' || c.dataset.t.split(' ').includes(t)); });
    $$('.tmore').forEach(m => { m.hidden = m.dataset.for !== t; });
  }));
})();

/* ---------- Qualifying intake form ---------- */
function preselectLoss(id) {
  const map = { fire: 'wildfire', smoke: 'fire-smoke', water: 'water', theft: 'theft' };
  const el = document.querySelector(`#intake input[name="loss_type"][value="${map[id] || id}"]`);
  if (el) el.checked = true;
}

(() => {
  const form = $('#intake'); if (!form) return;
  const steps = $$('.step', form);
  const bar = $('.bar i', form.parentElement), count = $('.count', form.parentElement);
  const back = $('#ib'), next = $('#in'), err = $('#ierr');
  let cur = 0;

  const preset = form.dataset.preset; // e.g. "wildfire" on the wildfire page
  if (preset) { const el = form.querySelector(`input[name="loss_type"][value="${preset}"]`); if (el) el.checked = true; }

  function show(n) {
    steps.forEach((s, i) => s.classList.toggle('on', i === n));
    cur = n;
    back.hidden = n === 0;
    next.textContent = n === steps.length - 1 ? 'Send to Sheri' : 'Continue';
    bar.style.width = `${((n + 1) / steps.length) * 100}%`;
    count.textContent = `Step ${n + 1} of ${steps.length}`;
    err.textContent = '';
  }
  function valid(n) {
    const s = steps[n];
    for (const name of new Set($$('input[type=radio][required]', s).map(i => i.name))) {
      if (!s.querySelector(`input[name="${name}"]:checked`)) { err.textContent = 'Please choose one option to continue.'; return false; }
    }
    for (const el of $$('input[required]:not([type=radio]), select[required]', s)) {
      const v = el.type === 'checkbox' ? el.checked : el.value.trim();
      const ok = el.type === 'tel' ? el.value.replace(/\D/g, '').length >= 10
        : el.type === 'email' ? ((!el.required && !el.value.trim()) || /^\S+@\S+\.\S+$/.test(el.value.trim()))
        : !!v;
      if (!ok) { err.textContent = el.dataset.err || 'Please fill in the highlighted field.'; el.focus(); return false; }
    }
    return true;
  }
  back.addEventListener('click', () => show(Math.max(0, cur - 1)));
  next.addEventListener('click', () => {
    if (!valid(cur)) return;
    if (cur < steps.length - 1) { show(cur + 1); steps[cur].querySelector('input')?.focus({ preventScroll: true }); }
    else submit();
  });
  form.addEventListener('submit', e => { e.preventDefault(); next.click(); });

  /* Lead scoring: decides what the visitor sees next and how the lead is tagged. */
  function score(d) {
    const fireLoss = ['wildfire', 'fire-smoke'].includes(d.loss_type);
    const inArea = SGE_CONFIG.serviceCounties.includes(d.county);
    const bigLoss = ['total', 'unlivable'].includes(d.damage) || Number(d.loss_size) >= SGE_CONFIG.minLossForPriority;
    if (!inArea) return 'refer';
    if (d.claim_status === 'settled') return 'review';
    if (fireLoss && bigLoss) return 'fit';
    if (d.damage === 'minor' && Number(d.loss_size) > 0 && Number(d.loss_size) < 25000) return 'small';
    return 'review';
  }
  const GATHER = {
    'wildfire': ['Your policy declarations page (and any second policy, like a DIC policy with the FAIR Plan)', 'Your claim number(s) and the adjuster\'s contact details', 'Any letters or payments from your insurer so far', 'Photos or videos of your home before the fire, if you have them', 'Receipts for hotels, rentals and other added living costs since the fire'],
    'fire-smoke': ['Your policy declarations page', 'Your claim number and the adjuster\'s contact details', 'Photos of the smoke, soot and fire damage, room by room', 'Any cleaning or repair estimates you have received', 'Receipts for added living costs if you\'ve had to move out'],
    'water': ['Your policy declarations page', 'Your claim number, if you have filed', 'Photos of the damage and the source (pipe, appliance, roof)', 'Any invoices from emergency water mitigation companies'],
    'theft': ['Your policy declarations page', 'The police report number', 'A list of what was taken, with receipts or photos where you have them'],
    'other': ['Your policy declarations page', 'Your claim number, if you have filed', 'Photos of the damage']
  };
  async function submit() {
    const fd = new FormData(form);
    const d = Object.fromEntries(fd.entries());
    const tier = score(d);
    const first = (d.name || '').trim().split(/\s+/)[0] || 'there';
    const payload = { ...d, lead_tier: tier, submitted_at: new Date().toISOString(), page: location.pathname };
    next.disabled = true; next.textContent = 'Sending…';
    let sent = false;
    if (SGE_CONFIG.formEndpoint) {
      try {
        const r = await fetch(SGE_CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) });
        sent = r.ok;
      } catch (e) { sent = false; }
      if (!sent) { next.disabled = false; next.textContent = 'Send to Sheri'; err.textContent = `Something went wrong sending your request. Please call ${SGE_CONFIG.phone}.`; return; }
    }
    const res = $('#iresult');
    const copy = {
      fit: { b: 'Strong fit', c: 'fit', h: `Thank you, ${first}. Sheri will call you personally.`, p: `From what you've shared, this is the kind of claim Sheri focuses on. She'll call you at ${d.phone} within [one business day] to talk it through.` },
      review: { b: 'Under review', c: 'review', h: `Thank you, ${first}. Sheri will review your claim.`, p: `Sheri reviews every request herself. She'll get back to you at ${d.phone} within [two business days] about whether she can help.` },
      small: { b: 'Thanks for reaching out', c: 'review', h: `Thank you, ${first}.`, p: 'For smaller claims, many homeowners can work directly with their insurer. Sheri will still look at what you sent and let you know if she can add value. The checklist below will help either way.' },
      refer: { b: 'Outside our area', c: 'refer', h: `Thank you, ${first}.`, p: 'SGE Adjusting works with homeowners in Los Angeles and Ventura counties. For a property elsewhere, look for a licensed public adjuster near you and verify their license with your state\'s Department of Insurance.' }
    }[tier];
    $('.badge', res).className = `badge ${copy.c}`; $('.badge', res).textContent = copy.b;
    $('h3', res).textContent = copy.h; $('.msg', res).textContent = copy.p;
    const g = $('.gather ul', res); g.innerHTML = '';
    (GATHER[d.loss_type] || GATHER.other).forEach(t => { const li = document.createElement('li'); li.textContent = t; g.appendChild(li); });
    $('.gather', res).hidden = tier === 'refer';
    const book = $('#ibook');
    book.hidden = !(tier === 'fit');
    book.href = SGE_CONFIG.bookingUrl || '#';
    if (!SGE_CONFIG.bookingUrl) book.textContent = 'Pick a time for your free call [booking link to add]';
    $('.proto2', res).hidden = !!SGE_CONFIG.formEndpoint;
    form.hidden = true; $('.top', form.parentElement).hidden = true; $('.bar', form.parentElement).hidden = true;
    res.classList.add('on'); res.focus();
  }
  // First question: a tap or click on an answer moves straight on (arrow keys only select)
  $$('input', steps[0]).forEach(r => r.addEventListener('click', e => { if (e.detail) setTimeout(() => { if (cur === 0) next.click(); }, 220); }));
  show(0);
})();

/* ---------- FAQ: one answer open at a time (fallback for browsers without <details name>) ---------- */
$$('.fq details').forEach(d => d.addEventListener('toggle', () => {
  if (d.open) $$('.fq details').forEach(o => { if (o !== d) o.open = false; });
}));
