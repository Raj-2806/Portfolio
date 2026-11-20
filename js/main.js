
(() => {
'use strict';

// Always start the portfolio from the top on refresh
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.addEventListener('pageshow', () => {
  window.scrollTo(0, 0);
});

const $ = (s, r = document) => r.querySelector(s);
const D = DATA;
const slug = s => s.toLowerCase();

/* ---------- render content ---------- */

const sec = (id, eyebrow, title, body) =>
  `<section class="s" id="${id}"><div class="rv"><p class="eyebrow">${eyebrow}</p><h2 class="h2">${title}</h2>${body}</div></section>`;

const card = (inner, extra = '') =>
  `<article class="card rv ${extra}">${inner}</article>`;

const tags = a =>
  `<div class="tags">${a.map(t => `<span class="tag">${t}</span>`).join('')}</div>`;

$('#brand').textContent = D.name;

$('#links').innerHTML = D.nav.map(n =>
  `<a href="#${slug(n)}">${n === 'Certifications' ? 'Certs' : n}</a>`
).join('');

$('#roleBold').textContent = D.roleBold;
$('#roleItalic').textContent = D.roleItalic;
$('#handle').textContent = D.handle;
$('#title').textContent = D.titleWord;

$('#foot').textContent =
  `© ${new Date().getFullYear()} ${D.name}. Built with HTML, CSS & JavaScript.`;

/* ---------- footer thank-you message ---------- */

const thanks = document.createElement('div');
thanks.className = 'footer-thanks';

thanks.innerHTML = `
  THANK YOU FOR VISITING MY PORTFOLIO
  <div class="footer-line"></div>
`;

document.body.appendChild(thanks);

const repo = p => p.repo || D.github;

$('#sections').innerHTML = [

  sec('about', '', 'About me',
    `<p class="lead">${D.about.text}</p>
    <p class="lead" style="margin-top:18px;font-size:1rem;color:#8b9099">${D.about.goal}</p>
    <div class="stats">${D.about.stats.map(s =>
      `<div class="stat"><strong>${s[0]}</strong><span>${s[1]}</span></div>`
    ).join('')}</div>`),

  sec('skills', '', 'Skills & tech',
    `<div class="grid">${D.skills.map(s =>
      card(`<h3>${s[0]}</h3>
      <div class="bar"><i data-w="${s[2]}"></i></div>
      ${tags(s[1])}`)
    ).join('')}</div>`),

  sec('experience', '', 'Experience',
    `<div class="tl">${D.experience.map(e =>
      card(`
        <button class="exp-toggle" type="button" aria-expanded="false">
          <p class="meta">${e.when}</p>
          <h3>${e.role} · ${e.org} <span class="exp-icon">+</span></h3>
          <p class="exp-hint">Click to view internship details</p>
        </button>

        <div class="exp-details" hidden>
          <h4>Responsibilities</h4>
          <ul>${e.responsibilities.map(p => `<li>— ${p}</li>`).join('')}</ul>

          <h4>Technologies</h4>
          ${tags(e.technologies)}

          <h4>Achievements & Outcomes</h4>
          <ul>${e.achievements.map(p => `<li>— ${p}</li>`).join('')}</ul>
        </div>
      `, 'exp-card')
    ).join('')}</div>`),

  sec('projects', '', 'Selected work',
    `<div class="grid">${D.projects.map((p, i) =>
      card(`
        <button class="project-toggle" type="button" aria-expanded="false">
          <p class="meta">0${i + 1}</p>
          <h3>${p.name} <span class="exp-icon">+</span></h3>
          <p class="exp-hint">Click to view project overview</p>
        </button>

        <div class="project-details" hidden>
          <h4>Project Overview</h4>
          <p>${p.desc}</p>

          <h4>Technologies</h4>
          ${tags(p.tech)}

          <a class="link" href="${repo(p)}" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      `, 'project-card')
    ).join('')}</div>`),

  sec('achievements', '', 'Achievements',
    `<div class="grid">${D.achievements.map(a =>
      card(`<h3>${a.t}</h3><p>${a.d}</p>`)
    ).join('')}</div>`),

  sec('certifications', '', 'Certifications',
    `<div class="grid">${D.certifications.map(a =>
      card(`<h3>${a.t}</h3><p>${a.d}</p>`)
    ).join('')}</div>`),

  sec('education', '', 'Education',
    `<div class="tl">${D.education.map(e =>
      card(`<p class="meta">${e.w}</p><h3>${e.t}</h3><p>${e.d}</p>`)
    ).join('')}</div>`),

  sec('contact', '', "Let's talk",
    `<div>
      <a class="big" href="${D.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="big" href="${D.github}" target="_blank" rel="noopener">GitHub ↗</a>
    </div>

    <form id="form">
      <input name="name" placeholder="Your name" required>
      <input name="email" type="email" placeholder="Your email ID" required>
      <input name="phone" type="tel" placeholder="Your phone number" required>
      <textarea name="purpose" placeholder="Purpose of connecting" required></textarea>
      <button class="pill" type="submit">Send message</button>
      <p id="fmsg" class="meta"></p>
    </form>`)
].join('');

/* ---------- expandable cards ---------- */

$('#sections').addEventListener('click', e => {
  const button = e.target.closest('.exp-toggle, .project-toggle');
  if (!button) return;

  const item = button.closest('.exp-card, .project-card');
  const details = item.querySelector('.exp-details, .project-details');
  const isOpen = button.getAttribute('aria-expanded') === 'true';

  button.setAttribute('aria-expanded', String(!isOpen));
  details.hidden = isOpen;
  item.classList.toggle('active', !isOpen);
});

/* ---------- navigation ---------- */

const nav = $('#nav');
const links = $('#links');

$('#burger').onclick = () => links.classList.toggle('open');
links.onclick = () => links.classList.remove('open');

addEventListener('scroll', () => {
  nav.classList.toggle('solid', scrollY > 80);
}, { passive: true });

/* ---------- reveal animations and skill bars ---------- */

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;

  e.target.classList.add('in');

  e.target.querySelectorAll('.bar i').forEach(b => {
    b.style.width = b.dataset.w + '%';
  });

  io.unobserve(e.target);
}), { threshold: .12 });

document.querySelectorAll('.rv').forEach(el => io.observe(el));

/* ---------- navigation scroll spy ---------- */

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    links.querySelectorAll('a').forEach(a => {
      a.classList.toggle(
        'on',
        a.getAttribute('href') === '#' + e.target.id
      );
    });
  }
}), { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('section').forEach(s => spy.observe(s));

/* ---------- card glow ---------- */

document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.card');
  if (!c) return;

  const r = c.getBoundingClientRect();

  c.style.setProperty('--mx', e.clientX - r.left + 'px');
  c.style.setProperty('--my', e.clientY - r.top + 'px');
});

/* ---------- prevent contact form from triggering intro ---------- */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form');

  if (!form) return;

  form.querySelectorAll('input, textarea, select').forEach(field => {
    ['keydown', 'keypress', 'keyup', 'input'].forEach(eventName => {
      field.addEventListener(eventName, event => {
        event.stopPropagation();
      });
    });
  });
});

/* ---------- contact form with EmailJS ---------- */

$('#form').onsubmit = async e => {
  e.preventDefault();

  const form = e.target;
  const m = $('#fmsg');

  m.textContent = 'Sending message...';

  try {
    await emailjs.sendForm(
      'service_0utcmbd',
      'bp53oxk',
      form
    );

    m.textContent = 'Sent successfully. Thank you!';
    form.reset();

  } catch (error) {
    console.error('EmailJS error:', error);
    m.textContent = 'Could not send. Please try again.';
  }
};

/* =========================================
   HERO PARTICLE PORTRAIT
========================================= */

const hero = $('#home');
const cv = $('#heroDust');
const ctx = cv.getContext('2d');

cv.style.opacity = '0';

let W = 0;
let H = 0;
let P = [];

let mouse = { x: -999, y: -999 };
let forming = false;
let formationProgress = 0;
let introFinished = false;
let photo = null;
let dpr = 1;

const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- fallback silhouette ---------- */

function silhouette(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;

  const g = c.getContext('2d');

  const hg = g.createRadialGradient(
    w / 2, h * .3, 5,
    w / 2, h * .3, h * .22
  );

  hg.addColorStop(0, '#dfe6ff');
  hg.addColorStop(1, '#6d7690');

  g.fillStyle = '#4a5063';
  g.beginPath();
  g.moveTo(w * .12, h);
  g.quadraticCurveTo(w * .14, h * .6, w * .38, h * .55);
  g.lineTo(w * .62, h * .55);
  g.quadraticCurveTo(w * .86, h * .6, w * .88, h);
  g.fill();

  g.fillStyle = '#c9d0e6';
  g.beginPath();
  g.moveTo(w * .4, h * .55);
  g.lineTo(w * .5, h * .78);
  g.lineTo(w * .6, h * .55);
  g.fill();

  g.fillStyle = '#8a93b0';
  g.fillRect(w * .46, h * .46, w * .08, h * .1);

  g.fillStyle = hg;
  g.beginPath();
  g.ellipse(w / 2, h * .3, w * .17, h * .21, 0, 0, 7);
  g.fill();

  g.fillStyle = '#2a2f3d';
  g.beginPath();
  g.ellipse(w / 2, h * .17, w * .18, h * .1, 0, Math.PI, 0);
  g.fill();

  return c;
}

/* ---------- portrait targets ---------- */

function targets() {
  const ph = H * .8;
  const src = photo || silhouette(100, 125);
  const ar = src.width / src.height;
  const pw = ph * ar;

  const c = document.createElement('canvas');
  c.width = Math.round(pw);
  c.height = Math.round(ph);

  const g = c.getContext('2d');
  g.drawImage(src, 0, 0, c.width, c.height);

  const d = g.getImageData(0, 0, c.width, c.height).data;
  const out = [];
  const step = 3;

  for (let y = 0; y < c.height; y += step) {
    for (let x = 0; x < c.width; x += step) {
      const i = (y * c.width + x) * 4;
      const l = (d[i] + d[i + 1] + d[i + 2]) / 3;

      if (l > 45 && d[i + 3] > 40) {
        out.push([
          x + (W - pw) / 2 + rnd(-1, 1),
          y + H * .08 + rnd(-1, 1),
          l
        ]);
      }
    }
  }

  return out;
}

/* ---------- build particles outside screen ---------- */

function build() {
  dpr = Math.min(devicePixelRatio || 1, 2);

  W = hero.clientWidth;
  H = hero.clientHeight;

  if (!W || !H) return;

  cv.width = W * dpr;
  cv.height = H * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const t = targets();

  P = t.map(([tx, ty, l]) => {
    const side = Math.floor(Math.random() * 4);

    let x, y;

    if (side === 0) {
      // Top
      x = rnd(0, W);
      y = -rnd(100, H);
    } else if (side === 1) {
      // Right
      x = W + rnd(100, W);
      y = rnd(0, H);
    } else if (side === 2) {
      // Bottom
      x = rnd(0, W);
      y = H + rnd(100, H);
    } else {
      // Left
      x = -rnd(100, W);
      y = rnd(0, H);
    }

    return {
      x,
      y,
      vx: 0,
      vy: 0,
      tx,
      ty,
      l,
      s: rnd(1, 2.1),
      a: rnd(.3, 1)
    };
  });

  formationProgress = 0;
  forming = introFinished;
}

/* ---------- load actual portrait ---------- */

const im = new Image();

im.onload = () => {
  photo = im;
  build();
};

im.onerror = () => {
  photo = null;
  build();
};

im.src = D.photo;

/* ---------- resize ---------- */

addEventListener('resize', build);

/* ---------- mouse interaction ---------- */

hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect();

  mouse.x = e.clientX - r.left;
  mouse.y = e.clientY - r.top;
});

hero.addEventListener('pointerleave', () => {
  mouse.x = -999;
  mouse.y = -999;
});

/* ---------- particle animation ---------- */

(function loop() {
  if (W && H && introFinished) {
    ctx.clearRect(0, 0, W, H);

    if (forming && formationProgress < 1) {
      formationProgress = Math.min(
        1,
        formationProgress + .006
      );
    }

    for (const p of P) {
      if (forming) {
        const speed = 0.012 + formationProgress * 0.025;

        p.x += (p.tx - p.x) * speed;
        p.y += (p.ty - p.y) * speed;

        p.vx *= .72;
        p.vy *= .72;
      }

      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const d2 = dx * dx + dy * dy;

      if (d2 < 9000) {
        const f = (1 - d2 / 9000) * 3;

        p.vx += dx / (Math.sqrt(d2) + 1) * f;
        p.vy += dy / (Math.sqrt(d2) + 1) * f;
      }

      p.x += p.vx;
      p.y += p.vy;

      const b = .35 + p.l / 255 * .65;

      ctx.fillStyle =
        `rgba(245,245,255,${Math.min(1, b * p.a * 1.8)})`;

      ctx.fillRect(p.x, p.y, p.s, p.s);
    }
  }

  requestAnimationFrame(loop);
})();

/* =========================================
   CONNECT THE ORIGINAL INTRO
========================================= */

window.addEventListener('portfolio:intro-complete', () => {
  if (introFinished) return;

  introFinished = true;

  if (!P.length) {
    build();
  }

  formationProgress = 0;
  forming = true;

  cv.style.opacity = '1';

  hero.classList.add('done');
  nav.classList.add('show');

  document.body.classList.remove('intro-active');
});

})();
