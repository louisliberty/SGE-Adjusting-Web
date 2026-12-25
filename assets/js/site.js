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
  phone: '818-317-6610',
  serviceCounties: ['la', 'ventura'],
  minLossForPriority: 100000
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- Mobile menu ---------- */
(() => {
  const dr = $('#drawer'); if (!dr) return;
  $('#burger').addEventListener('click', () => { dr.classList.add('on'); $('#dx').focus(); });
  $('#dx').addEventListener('click', () => dr.classList.remove('on'));
  dr.addEventListener('click', e => { if (e.target === dr || e.target.tagName === 'A') dr.classList.remove('on'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') dr.classList.remove('on'); });
})();

/* ---------- Loss-type picker (homepage) ---------- */
(() => {
  const lt = $('#lt'), lp = $('#lpane'); if (!lt) return;
  const L = [
    { id: 'fire', t: 'Wildfire total loss', s: 'Home destroyed or uninhabitable', h: "When you've lost everything",
      i: 'A total loss means a rebuild, a full contents inventory and months of living expenses, often with more than one insurer. Sheri handles all of it.',
      li: ['Rebuild estimate for the dwelling', 'Room-by-room contents list, priced item by item', "Additional living expenses (ALE) while you're displaced", 'Mortgage company disbursements', 'Claims split between the FAIR Plan and another carrier', 'Pushing back when initial payments fall short'],
      q: 'I ended up getting paid my limits under all categories since Sheri knew exactly what I was entitled to!', w: 'Joseph Ressa', p: 'Altadena · Eaton Fire',
      link: 'wildfire-total-loss-claims/', cta: 'How Sheri handles total-loss claims' },
    { id: 'smoke', t: 'Fire & smoke damage', s: 'Home standing, but not livable', h: "When the house survived, but your life didn't pause",
      i: 'Smoke and partial fire damage are easy to undervalue. Sheri makes sure cleaning, repairs and your time away from home are properly covered.',
      li: ['Smoke, soot and landscape damage', 'Cleaning and restoration vendors coordinated for you', 'Temporary housing while repairs happen', 'Repair scope and contractor estimates', 'Negotiating every line with your insurer'],
      q: 'Sheri and her team took care of everything, from finding us temporary housing, working with contractors who cleaned and repaired our home, to negotiating with the insurance company',
      w: 'Ray and Cheryl Mastrovito', p: 'Camarillo · Mountain Fire', link: '#consult', cta: 'Talk to Sheri about your claim' },
    { id: 'water', t: 'Water damage', s: 'Burst pipe, leak or overflow', h: 'When a pipe bursts at 7 AM',
      i: 'Water claims move fast and touch everything: floors, cabinets, walls, contents. Sheri gets emergency services in, documents the damage and gets repairs paid for.',
      li: ['Emergency water mitigation coordinated', 'Floors, cabinets, walls and contents documented', 'Repair estimate submitted to your insurer', 'Temporary housing and added costs, like meals out', 'Payments to contractors tracked and on time'],
      q: 'we received the money just one month later to rebuild and repair our damaged home!', w: 'Jeff & Jamie Swaner', p: 'Chatsworth · Toilet overflow', link: '#consult', cta: 'Talk to Sheri about your claim' },
    { id: 'theft', t: 'Theft & other losses', s: 'Any insured property claim', h: 'Theft and other covered losses',
      i: "Any first-party property claim on your homeowners policy. If you're not sure whether it's covered, that's what the free consultation is for.",
      li: ['Stolen or damaged property documented and valued', 'Policy coverage explained in plain English', 'Claim prepared and presented for you', 'Settlement negotiated on your behalf'],
      q: 'She patiently explained my policy and fought persistently to ensure I received everything I was rightfully owed.', w: 'Ian Richer', p: 'Altadena', link: '#consult', cta: 'Talk to Sheri about your claim' }
  ];
  const icon = {
    fire: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>',
    smoke: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 15c2-2 4 2 6 0s4 2 6 0 3 1 4 0M4 10c2-2 4 2 6 0s4 2 6 0 3 1 4 0"/></svg>',
    water: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/></svg>',
    theft: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'
  };
  L.forEach((x, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<i>${icon[x.id]}</i><span><b></b><small></small></span>`;
    b.querySelector('b').textContent = x.t; b.querySelector('small').textContent = x.s;
    b.addEventListener('click', () => pick(n));
    lt.appendChild(b);
  });
  function pick(n) {
    const x = L[n];
    $$('button', lt).forEach((b, j) => b.setAttribute('aria-pressed', j === n));
    lp.innerHTML = `<div><h3></h3><p class="intro"></p><ul>${x.li.map(() => '<li></li>').join('')}</ul><a class="btn gr"></a></div>
      <div class="quote"><span class="pin"></span><q></q><span class="who"><b></b>Client letter</span></div>`;
    $('h3', lp).textContent = x.h; $('.intro', lp).textContent = x.i;
    $$('li', lp).forEach((li, j) => li.textContent = x.li[j]);
    $('.pin', lp).textContent = x.p; $('q', lp).textContent = x.q; $('.who b', lp).textContent = x.w;
    const a = $('.btn', lp); a.href = x.link; a.textContent = x.cta;
    if (x.link === '#consult') a.addEventListener('click', () => preselectLoss(x.id));
  }
  pick(0);
})();

/* ---------- Client letter filter (homepage) ---------- */
(() => {
  const tf = $('#tf'); if (!tf) return;
  $$('button', tf).forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.t;
    $$('button', tf).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('#tg .tc').forEach(c => { c.hidden = !(t === 'all' || c.dataset.t === t); });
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
        : el.type === 'email' ? (!el.value || /^\S+@\S+\.\S+$/.test(el.value.trim()))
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
  show(0);
})();

/* ---------- FAQ: one answer open at a time (fallback for browsers without <details name>) ---------- */
$$('.fq details').forEach(d => d.addEventListener('toggle', () => {
  if (d.open) $$('.fq details').forEach(o => { if (o !== d) o.open = false; });
}));
