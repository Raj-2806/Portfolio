(() => {
const $ = (s, r = document) => r.querySelector(s), D = DATA;
const slug = s => s.toLowerCase();
/* ---------- render content ---------- */
const sec = (id, eyebrow, title, body, cls = '') =>
  `<section class="s" id="${id}"><div class="rv"><p class="eyebrow">${eyebrow}</p><h2 class="h2">${title}</h2>${body}</div></section>`;
const card = (inner, extra = '') => `<article class="card rv ${extra}">${inner}</article>`;
const tags = a => `<div class="tags">${a.map(t => `<span class="tag">${t}</span>`).join('')}</div>`;
$('#brand').textContent = D.name;
$('#links').innerHTML = D.nav.map(n => `<a href="#${slug(n)}">${n === 'Certifications' ? 'Certs' : n}</a>`).join('');
$('#roleBold').textContent = D.roleBold; $('#roleItalic').textContent = D.roleItalic;
$('#handle').textContent = D.handle;
$('#foot').textContent = `© ${new Date().getFullYear()} ${D.name}. Built with HTML, CSS & JavaScript.`;
const repo = p => p.repo || D.github;
$('#sections').innerHTML = [
  sec('about', '01 — About', 'About me', `<p class="lead">${D.about.text}</p><p class="lead" style="margin-top:18px;font-size:1rem;color:#8b9099">${D.about.goal}</p><div class="stats">${D.about.stats.map(s => `<div class="stat"><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join('')}</div>`),
  sec('skills', '02 — Skills', 'Skills & tech', `<div class="grid">${D.skills.map(s => card(`<h3>${s[0]}</h3><div class="bar"><i data-w="${s[2]}"></i></div>${tags(s[1])}`)).join('')}</div>`),
  sec('experience', '03 — Experience', 'Experience', `<div class="tl">${D.experience.map(e => card(`<p class="meta">${e.when}</p><h3>${e.role} · ${e.org}</h3><ul>${e.points.map(p => `<li>— ${p}</li>`).join('')}</ul>`)).join('')}</div>`),
  sec('projects', '04 — Projects', 'Selected work', `<div class="grid">${D.projects.map((p, i) => card(`<p class="meta">0${i + 1}</p><h3>${p.name}</h3><p>${p.desc}</p>${tags(p.tech)}<a class="link" href="${repo(p)}" target="_blank" rel="noopener">GitHub ↗</a>`)).join('')}</div>`),
  sec('achievements', '05 — Achievements', 'Achievements', `<div class="grid">${D.achievements.map(a => card(`<h3>${a.t}</h3><p>${a.d}</p>`)).join('')}</div>`),
  sec('certifications', '06 — Certifications', 'Certifications', `<div class="grid">${D.certifications.map(a => card(`<h3>${a.t}</h3><p>${a.d}</p>`)).join('')}</div>`),
  sec('education', '07 — Education', 'Education', `<div class="tl">${D.education.map(e => card(`<p class="meta">${e.w}</p><h3>${e.t}</h3><p>${e.d}</p>`)).join('')}</div>`),
  sec('contact', '08 — Contact', "Let's talk", `<div class="two"><div><a class="big" href="mailto:${D.email}">${D.email}</a><a class="big" href="${D.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="big" href="${D.github}" target="_blank" rel="noopener">GitHub ↗</a></div>
   <form id="form"><input name="name" placeholder="Your name" required><input name="email" type="email" placeholder="Your email" required><textarea name="message" placeholder="Message" required></textarea><button class="pill" type="submit">Send message</button><p id="fmsg" class="meta"></p></form></div>`)
].join('');

/* ---------- nav, reveal, bars, card glow ---------- */
const nav = $('#nav'), links = $('#links');
$('#burger').onclick = () => links.classList.toggle('open');
links.onclick = () => links.classList.remove('open');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 80), { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; e.target.classList.add('in');
  e.target.querySelectorAll('.bar i').forEach(b => b.style.width = b.dataset.w + '%'); io.unobserve(e.target);
}), { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting)
  links.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section').forEach(s => spy.observe(s));
document.addEventListener('pointermove', e => { const c = e.target.closest && e.target.closest('.card'); if (!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });
$('#form').onsubmit = async e => {
  e.preventDefault(); const f = new FormData(e.target), m = $('#fmsg');
  if (D.formEndpoint) { try { const r = await fetch(D.formEndpoint, { method: 'POST', body: f, headers: { Accept: 'application/json' } });
    m.textContent = r.ok ? 'Sent. Thank you!' : 'Could not send, please email me.'; if (r.ok) e.target.reset(); } catch { m.textContent = 'Network error.'; } return; }
  location.href = `mailto:${D.email}?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\n' + f.get('name') + ' (' + f.get('email') + ')')}`;
  m.textContent = 'Opening your mail app…';
};

/* ---------- hero: particles that assemble into a portrait ---------- */
const hero = $('#home'), cv = $('#dust'), ctx = cv.getContext('2d');
let W, H, P = [], mouse = { x: -999, y: -999 }, forming = false, dpr = 1;
const rnd = (a, b) => a + Math.random() * (b - a);
function silhouette(w, h) {  // fallback bust, used when no photo is provided
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const hg = g.createRadialGradient(w / 2, h * .3, 5, w / 2, h * .3, h * .22); hg.addColorStop(0, '#dfe6ff'); hg.addColorStop(1, '#6d7690');
  g.fillStyle = '#4a5063'; g.beginPath(); g.moveTo(w * .12, h); g.quadraticCurveTo(w * .14, h * .6, w * .38, h * .55); g.lineTo(w * .62, h * .55); g.quadraticCurveTo(w * .86, h * .6, w * .88, h); g.fill();
  g.fillStyle = '#c9d0e6'; g.beginPath(); g.moveTo(w * .4, h * .55); g.lineTo(w * .5, h * .78); g.lineTo(w * .6, h * .55); g.fill();
  g.fillStyle = '#8a93b0'; g.fillRect(w * .46, h * .46, w * .08, h * .1);
  g.fillStyle = hg; g.beginPath(); g.ellipse(w / 2, h * .3, w * .17, h * .21, 0, 0, 7); g.fill();
  g.fillStyle = '#2a2f3d'; g.beginPath(); g.ellipse(w / 2, h * .17, w * .18, h * .1, 0, Math.PI, 0); g.fill();
  return c;
}
let photo = null; const im = new Image(); im.onload = () => { photo = im; build(); }; im.src = D.photo;
function targets() {
  const ph = H * .8, src = photo || null, ar = src ? src.width / src.height : .8, pw = ph * ar;
  const c = document.createElement('canvas'); c.width = Math.round(pw); c.height = Math.round(ph); const g = c.getContext('2d');
  g.drawImage(src || silhouette(c.width, c.height), 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height).data, step = W < 700 ? 5 : 4, out = [];
  for (let y = 0; y < c.height; y += step) for (let x = 0; x < c.width; x += step) {
    const i = (y * c.width + x) * 4, l = (d[i] + d[i + 1] + d[i + 2]) / 3;
    if (l > 45 && d[i + 3] > 40) out.push([x + (W - pw) / 2 + rnd(-1, 1), y + H * .08 + rnd(-1, 1), l]);
  }
  return out;
}
function build() {
  dpr = Math.min(devicePixelRatio || 1, 2); W = hero.clientWidth; H = hero.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const t = targets(); P = t.map(([tx, ty, l]) => ({ x: rnd(0, W), y: rnd(0, H), vx: rnd(-.2, .2), vy: rnd(-.2, .2), tx, ty, l, s: rnd(1, 2.1), a: rnd(.3, 1) }));
}
addEventListener('resize', build);
hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
hero.addEventListener('pointerleave', () => mouse.x = -999);
(function loop() {
  ctx.clearRect(0, 0, W, H);
  for (const p of P) {
    if (forming) { p.vx += (p.tx - p.x) * .012; p.vy += (p.ty - p.y) * .012; p.vx *= .86; p.vy *= .86; }
    else { if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0; }
    const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
    if (d2 < 9000) { const f = (1 - d2 / 9000) * 3; p.vx += dx / (Math.sqrt(d2) + 1) * f; p.vy += dy / (Math.sqrt(d2) + 1) * f; }
    p.x += p.vx; p.y += p.vy;
    const b = forming ? .35 + p.l / 255 * .65 : p.a * .55;
    ctx.fillStyle = `rgba(${170 + p.l * .3 | 0},${185 + p.l * .25 | 0},255,${b * p.a})`; ctx.fillRect(p.x, p.y, p.s, p.s);
  }
  requestAnimationFrame(loop);
})();

/* ---------- intro: dot → name typed → scrambles into PORTFOLIO ---------- */
const title = $('#title'), hb = $('#heroBottom'), dot = document.createElement('div'); dot.className = 'dot'; hero.append(dot);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function intro() {
  build();
  const r = title.getBoundingClientRect(), h = hero.getBoundingClientRect();
  hb.style.setProperty('--dy', (h.height / 2 - (r.top - h.top + r.height / 2)) + 'px');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { title.textContent = D.titleWord; hb.style.setProperty('--dy', 0); finish(); return; }
  await sleep(1100);
  const first = D.name.split(' ')[0].toUpperCase(); dot.style.opacity = 0; title.textContent = '';
  for (const ch of first) { title.textContent += ch; await sleep(130); }
  await sleep(500);
  const to = D.titleWord, L = Math.max(first.length, to.length), glyphs = 'ABCDEFGHIJKLMNOPRSTUVWXYZ';
  for (let f = 0; f <= 16; f++) {
    let s = ''; for (let i = 0; i < to.length; i++) s += i < f * to.length / 16 ? to[i] : glyphs[Math.random() * glyphs.length | 0];
    title.textContent = s; await sleep(55);
  }
  title.textContent = to; await sleep(250); hb.style.setProperty('--dy', 0); await sleep(700); finish();
}
function finish() { hero.classList.add('done'); nav.classList.add('show'); setTimeout(() => forming = true, 300); }
document.fonts.ready.then(intro);
})();
