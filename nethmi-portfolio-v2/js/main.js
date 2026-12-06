(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const P = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  user: 'M20 21a8 8 0 0 0-16 0M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  award: 'M12 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15.5 13.5L17 22l-5-3-5 3 1.5-8.5',
  mail: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l9 6 9-6',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
  ext: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  dl: 'M12 3v12M7 10l5 5 5-5M4 20h16',
  copy: 'M9 9h11v11H9zM5 15V5a2 2 0 0 1 2-2h10',
  check: 'M5 12l5 5L20 7',
  x: 'M18 6L6 18M6 6l12 12',
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 16v-4M12 8h.01',
  edu: 'M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5',
  exp: 'M2 9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  pro: 'M12 2l3 7 7 .3-5.5 4.7 1.7 7-6.2-4-6.2 4 1.7-7L2 9.3 9 9z'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ---------- theme ---------- */
const root = document.documentElement, themeBtn = $('#themeBtn');
const paintTheme = () => {
  const dark = root.dataset.theme === 'dark';
  themeBtn.innerHTML = ic(dark ? 'sun' : 'moon');
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  $('meta[name=theme-color]').content = dark ? '#060A13' : '#F5F8FE';
};
themeBtn.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  paintTheme();
};
paintTheme();

/* ---------- nav ---------- */
const NAV = [['home', 'Home', 'home'], ['exp', 'Experience', 'exp'], ['skills', 'Skills', 'code'], ['projects', 'Projects', 'folder'], ['contact', 'Contact', 'mail']];
$('#topLinks').innerHTML = NAV.slice(0, 4).map(n => `<a href="#${n[0]}" data-s="${n[0]}">${n[1]}</a>`).join('');
$('#dock').innerHTML = NAV.map(n => `<a href="#${n[0]}" data-s="${n[0]}">${ic(n[2])}<span>${n[0] === 'exp' ? 'Exp' : n[1]}</span></a>`).join('');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('[data-s]').forEach(a => a.classList.toggle('on', a.dataset.s === e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
NAV.forEach(n => spy.observe($('#' + n[0])));

/* ---------- hero + about ---------- */
$('#cvBtn').innerHTML = ic('dl') + 'Download CV';
$('#cvBtn').href = CONFIG.cv;
$('#facts').innerHTML = FACTS.map(f => `<li>${esc(f)}</li>`).join('');
const rot = $('#rotator');
rot.textContent = ROLES[0];
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let i = 0;
  setInterval(() => {
    rot.style.opacity = 0;
    setTimeout(() => { rot.textContent = ROLES[i = (i + 1) % ROLES.length]; rot.style.opacity = 1; }, 350);
  }, 2800);
}
$('#yr').textContent = new Date().getFullYear();

/* ---------- pill tabs helper ---------- */
function pills(el, entries, onPick) {
  el.innerHTML = entries.map(([k, label], i) => `<button role="tab" data-k="${esc(k)}" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}">${esc(label)}</button>`).join('');
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', el).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    onPick(b.dataset.k);
  };
  onPick(entries[0][0]);
}

/* ---------- skills ---------- */
const skillIcon = ([name, src, inv]) => {
  const s = String(src);
  if (s.startsWith('g:')) return `<span class="gl">${esc(s.slice(2))}</span>`;
  const url = s.startsWith('u:') ? s.slice(2) : `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${s}/${s}-original.svg`;
  return `<img src="${url}" alt="" loading="lazy" class="${inv ? 'inv' : ''}">`;
};
$('#skillGrid').innerHTML = SKILLS.map(g => `
  <div class="card"><h3>${esc(g.name)}<small>${g.items.length}</small></h3>
  <ul class="sk">${g.items.map(it => `<li>${skillIcon(it)}<span>${esc(it[0])}</span></li>`).join('')}</ul></div>`).join('');

/* ---------- projects + pop-up ---------- */
const shot = (kind, id, label, glyph) => `<div class="shot"${kind}><span>${glyph}</span><img src="assets/${id}.jpg" alt="${esc(label)}" loading="lazy" onerror="this.remove()"></div>`;
const links = p => (p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">${ic('ext')}${esc(p.liveLabel || 'Live demo')}</a>` : '') + (p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">${ic('code')}Source code</a>` : '');
$('#projectGrid').innerHTML = PROJECTS.map((p, i) => `
  <article class="pj card">
    ${shot(` data-open="${i}"`, 'projects/' + esc(p.id), 'Screenshot of ' + p.title, esc(p.title))}
    <div class="pj-body"><span class="kind">${esc(p.kind)}</span><h3 data-open="${i}">${esc(p.title)}</h3><p>${esc(p.text)}</p>
      <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="pj-links"><button class="more" data-open="${i}">${ic('info')}Details</button>${links(p)}</div>
    </div></article>`).join('');

const dlg = $('#pjModal');
$('#projectGrid').addEventListener('click', e => {
  const t = e.target.closest('[data-open]'); if (!t) return;
  const p = PROJECTS[+t.dataset.open];
  dlg.innerHTML = `<button class="x" data-close aria-label="Close">${ic('x')}</button>
    ${shot('', 'projects/' + esc(p.id), 'Screenshot of ' + p.title, esc(p.title))}
    <div class="m-body"><span class="kind">${esc(p.kind)}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>
      ${p.points ? `<ul class="pts">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <ul class="tags">${p.tags.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="pj-links">${links(p)}</div></div>`;
  dlg.showModal(); dlg.scrollTop = 0;
});
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });

/* ---------- experience: icon tabs ---------- */
const TYPE = { edu: 'Education', exp: 'Experience', pro: 'Professional' };
const EXP = [
  ['journey', 'Journey', 'exp', () => `<div class="tl">${JOURNEY.map(j => `
    <article class="tli card ${j.type}"><span class="dot">${ic(j.type)}</span>
      <span class="yr">${esc(j.year)}</span><span class="typ">${TYPE[j.type]}</span><h3>${esc(j.title)}</h3>
      <p class="org">${esc(j.org)}</p><p class="tx">${esc(j.text)}</p></article>`).join('')}</div>`],
  ['certs', 'Certificates', 'award', () => '<div class="tabs" id="certTabs" role="tablist"></div><div class="certs" id="certGrid"></div>'],
  ['societies', 'Memberships', 'users', () => `<div class="mems">${MEMBERSHIPS.map(m => `
    <article class="mem card"><span class="aw">${ic('users')}</span><span class="org">${esc(m.org)}</span><h3>${esc(m.role)}</h3><p>${esc(m.text)}</p></article>`).join('')}</div>`],
  ['blog', 'Blog', 'pen', () => `<article class="blog-card card"><span class="aw">${ic('pen')}</span><div><h3>${esc(BLOG.name)}</h3><p>${esc(BLOG.text)}</p></div>
    <a class="btn${BLOG.url ? '' : ' off'}" ${BLOG.url ? `href="${esc(BLOG.url)}" target="_blank" rel="noopener"` : 'aria-disabled="true"'}>Visit the blog${ic('ext')}</a></article>
    ${BLOG.posts && BLOG.posts.length ? `<div class="mems posts">${BLOG.posts.map(b => `<article class="mem card"><span class="aw">${ic('pen')}</span><h3>${esc(b.title)}</h3><a href="${esc(b.url)}" target="_blank" rel="noopener">Read post${ic('ext')}</a></article>`).join('')}</div>` : ''}`]
];
function certCards(cat) {
  $('#certGrid').innerHTML = CERTS.filter(c => cat === 'all' || c.cat === cat).map(c => `
    <article class="cc card"><div class="shot">${ic('award')}<img src="assets/certs/${esc(c.id)}.jpg" alt="${esc(c.title)} certificate" loading="lazy" onerror="this.remove()"></div>
    <div class="cc-body"><span class="issuer">${esc(c.issuer)}</span><h3>${esc(c.title)}</h3>
    <a class="view${c.url ? '' : ' off'}" ${c.url ? `href="${esc(c.url)}" target="_blank" rel="noopener"` : 'aria-disabled="true"'}>View certificate${ic('ext')}</a></div></article>`).join('');
}
function showExp(k) {
  const t = EXP.find(x => x[0] === k);
  const panel = $('#expPanel');
  panel.innerHTML = t[3]();
  panel.style.animation = 'none'; panel.offsetWidth; panel.style.animation = '';
  if (k === 'certs') pills($('#certTabs'), Object.entries(CERT_CATS), certCards);
}
$('#expTabs').innerHTML = EXP.map((t, i) => `<button role="tab" data-k="${t[0]}" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}">${ic(t[2])}${t[1]}</button>`).join('');
$('#expTabs').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('button', $('#expTabs')).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
  showExp(b.dataset.k);
};
showExp('journey');

/* ---------- socials + email ---------- */
const BRANDS = { whatsapp: 'WhatsApp', linkedin: 'LinkedIn', instagram: 'Instagram', facebook: 'Facebook', github: 'GitHub', gmail: 'Gmail' };
$('#socials').innerHTML = Object.entries(BRANDS).filter(([k]) => LINKS[k]).map(([k, n]) =>
  `<a href="${esc(LINKS[k])}" target="_blank" rel="noopener" aria-label="${n}" title="${n}"><i style="--m:url(https://cdn.jsdelivr.net/npm/simple-icons@11/icons/${k}.svg)"></i></a>`).join('');
const mailBtn = $('#copyMail');
mailBtn.innerHTML = ic('copy') + `<span>${esc(CONFIG.email)}</span>`;
mailBtn.onclick = async () => {
  try { await navigator.clipboard.writeText(CONFIG.email); } catch (e) { location.href = 'mailto:' + CONFIG.email; return; }
  mailBtn.innerHTML = ic('check') + '<span>Email copied</span>';
  setTimeout(() => { mailBtn.innerHTML = ic('copy') + `<span>${esc(CONFIG.email)}</span>`; }, 1800);
};

/* ---------- contact form ---------- */
const form = $('#form'), status = $('#status'), sendBtn = $('#send');
const say = (msg, cls = '') => { status.className = 'status ' + cls; status.innerHTML = msg; };

async function deliver(d) {
  const jobs = [];
  if (CONFIG.web3formsKey && !CONFIG.web3formsKey.startsWith('PASTE')) {
    jobs.push(fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: CONFIG.web3formsKey, from_name: 'Portfolio contact form', subject: 'Portfolio: ' + d.subject, name: d.name, email: d.email, message: d.message, botcheck: '' })
    }).then(r => r.json()).then(j => { if (!j.success) throw new Error(j.message || 'Rejected'); }));
  }
  if (CONFIG.sheetUrl) {
    jobs.push(fetch(CONFIG.sheetUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) }));
  }
  if (!jobs.length) throw new Error('not-configured');
  const res = await Promise.allSettled(jobs);
  if (res.every(r => r.status === 'rejected')) throw res[0].reason;
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(form);
  if (f.get('botcheck')) return;
  const d = { name: f.get('name').trim(), email: f.get('email').trim(), subject: f.get('subject').trim(), message: f.get('message').trim(), timestamp: new Date().toISOString() };
  let ok = true;
  $$('input,textarea', form).forEach(el => {
    const bad = el.required && (!el.value.trim() || (el.type === 'email' && !el.checkValidity()));
    el.classList.toggle('bad', bad); if (bad) ok = false;
  });
  if (!ok) return say('Please fill in every field with a valid email address.', 'err');
  sendBtn.disabled = true; sendBtn.textContent = 'Sending...'; say('');
  try {
    await deliver(d);
    form.reset(); say('Message sent. Thank you, I will reply by email soon.', 'ok');
  } catch (err) {
    const mail = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message)}`;
    say(`Your message could not be sent. <a href="${mail}">Email me directly</a> instead.`, 'err');
  }
  sendBtn.disabled = false; sendBtn.textContent = 'Send message';
});
/* ---------- pixel cursor trail ---------- */
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let last = 0, n = 0;
  addEventListener('pointermove', e => {
    const t = performance.now(); if (t - last < 45) return; last = t;
    const s = document.createElement('i');
    s.className = 'px';
    s.style.cssText = `left:${e.clientX - 4}px;top:${e.clientY - 4}px;background:${n++ % 2 ? '#4F8CFF' : '#22D3EE'};--dx:${Math.round(Math.random() * 20 - 10)}px;--dy:${Math.round(Math.random() * 20 + 4)}px`;
    document.body.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  }, { passive: true });
}
})();
