
(function(){
'use strict';

/* ===== intro settings ===== */
const NAME = 'RAJGANESH’S';
const TARGET = 'PORTFOLIO';
const PIVOT = 4;
const SCALE = 16/32;
/* ========================= */

document.body.classList.add('intro-active');

const $ = id => document.getElementById(id);
const stage = $('stage');
const wordEl = $('word');
const glow = $('glow');
const dot = $('dot');
const stem = $('stem');
const sub = $('sub');
const nav = $('nav');
const dust = $('dust');

const reduce = /[?&]still\b/.test(location.search);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const run = (el, kf, o) =>
  el.animate(kf, Object.assign({fill:'forwards'}, o)).finished;

const POOL = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
let g = {}, letters = [];
let introCompleted = false;

/* ---- layout ---- */
function layout(){
  const vw = innerWidth;
  const vh = innerHeight;
  const c = document.createElement('canvas').getContext('2d');
  const fam = getComputedStyle(document.body).fontFamily;

  c.font = `900 100px ${fam}`;

  const measure = text =>
    c.measureText(text).width - 0.045 * 100 * text.length;

  const widest = Math.max(measure(NAME), measure(TARGET));

  const fs = Math.max(
    2.6 * 16,
    Math.min(13.5 * vw / 100, 12.5 * 16)
  );

  wordEl.style.fontSize = fs + 'px';

  c.font = `900 ${fs}px ${fam}`;

  const H = c.measureText('H');
  const capH = H.actualBoundingBoxAscent;
  const asc = H.fontBoundingBoxAscent;
  const desc = H.fontBoundingBoxDescent;
  const half = (fs - (asc + desc)) / 2;

  g = {fs, capH, asc, half, vw, vh};
}

function build(text){
  wordEl.innerHTML = '';

  letters = [...text].map(ch => {
    const s = document.createElement('span');
    s.textContent = ch;
    wordEl.appendChild(s);
    return s;
  });
}

function slots(){
  const wr = wordEl.getBoundingClientRect();
  const baseY = wr.top + g.half + g.asc;
  const cy = baseY - g.capH / 2;

  return {
    cy,
    baseY,
    list: letters.map(s => {
      const r = s.getBoundingClientRect();
      return r.left + r.width / 2;
    })
  };
}

function setLetter(i, ch){
  const n = document.createElement('span');
  n.textContent = ch;
  n.style.opacity = 1;

  wordEl.replaceChild(n, letters[i]);
  letters[i] = n;

  return n;
}

const T = (x, y, r = 0, sx = 1, sy = sx) =>
  `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${sy})`;

function pulse(x, y, peak = .9, ms = 520){
  glow.style.left = x + 'px';
  glow.style.top = y + 'px';

  return run(glow, [
    {opacity:.12},
    {opacity:peak, offset:.28},
    {opacity:.22}
  ], {duration:ms, easing:'ease-out'});
}

/* ---- intro completion ---- */
function finishIntro(){
  if (introCompleted) return;

  introCompleted = true;

  document.body.classList.remove('intro-active');
  stage.classList.add('intro-finished');

  // Wait until the intro has completely faded away.
  // Only then start the portrait particle animation.
  setTimeout(() => {
    window.dispatchEvent(
      new Event('portfolio:intro-complete')
    );
  }, 850);
}

/* ---- animation sequence ---- */
async function play(){
  stage.style.visibility = 'hidden';

  layout();
  build(NAME);

  await sleep(30);
  stage.style.visibility = '';

  const {capH, vh} = g;
  const S = slots();
  const cx = S.list[PIVOT];
  const cy = S.cy;

  const dD = capH * .34;
  const sW = capH * .28;
  const sH = capH * 1.05;
  const gap = capH * .3;
  const stack = sH + gap + dD;

  const dotY = cy + stack / 2 - dD / 2;
  const stemY = cy - stack / 2 + sH / 2;

  Object.assign(dot.style, {
    width:dD + 'px',
    height:dD + 'px',
    left:cx + 'px',
    top:dotY + 'px',
    transformOrigin:'50% 100%'
  });

  Object.assign(stem.style, {
    width:sW + 'px',
    height:sH + 'px',
    left:cx + 'px',
    top:stemY + 'px'
  });

  glow.style.left = cx + 'px';
  glow.style.top = dotY + 'px';

  // 1. Dot drops and bounces.
  const drop = -(dotY - vh * .07);

  const B = (y, sx, sy, o, e) => ({
    transform:T(0,y,0,sx,sy),
    opacity:1,
    offset:o,
    easing:e
  });

  await sleep(250);

  glow.animate([{opacity:0},{opacity:.22}], {
    duration:600,
    fill:'forwards'
  });

  run(dot, [
    B(drop,1,1,0,'cubic-bezier(.5,0,.9,.6)'),
    B(0,.9,1.2,.5,'linear'),
    B(vh*.004,1.8,.5,.54,'cubic-bezier(.1,.6,.3,1)'),
    B(-vh*.14,.95,1.08,.7,'cubic-bezier(.6,0,.9,.5)'),
    B(0,1,1.1,.84,'linear'),
    B(0,1.5,.62,.88,'ease-out'),
    B(-vh*.03,1,1,.94,'ease-in'),
    B(0,1,1,1,'linear')
  ], {duration:1600});

  sleep(800).then(() => pulse(cx,dotY,.95,420));
  sleep(1400).then(() => pulse(cx,dotY,.7,380));

  await sleep(1700);

  // 2. Bar slides in above the dot.
  pulse(cx,stemY,1,700);

  await run(stem, [
    {transform:T(0,-capH*.9,0,1,.3),opacity:0},
    {transform:T(0,0,0,1,1),opacity:1}
  ], {
    duration:340,
    easing:'cubic-bezier(.2,.8,.3,1)'
  });

  await sleep(620);

  // 3. Bar tips over.
  await run(stem, [
    {transform:T(0,0,0)},
    {transform:T(-capH*.34,capH*.28,-66)}
  ], {
    duration:420,
    easing:'cubic-bezier(.5,0,.8,.5)'
  });

  // 4. Letters tumble out of the dot.
  const fly = async i => {
    const dx = S.list[i] - cx;
    const dy = S.cy - dotY;
    const sign = Math.random() < .7 ? -1 : 1;
    const rot = sign * (55 + Math.random() * 60);
    const el = letters[i];

    el.style.opacity = 0;
    pulse(S.list[i],S.cy,.85,520);

    return run(el, [
      {
        transform:`translate(${-dx}px,${-dy}px) rotate(${rot}deg) scale(.25)`,
        opacity:0,
        offset:0
      },
      {opacity:1,offset:.18},
      {
        transform:`translate(${-dx*.06}px,${-dy*.06-capH*.12}px) rotate(${-rot*.08}deg) scale(1.06)`,
        offset:.72
      },
      {transform:'none',opacity:1,offset:1}
    ], {
      duration:480,
      easing:'cubic-bezier(.25,.75,.25,1)'
    });
  };

  const left = [...Array(PIVOT).keys()].reverse();
  const right = [...Array(letters.length-PIVOT-1).keys()]
    .map(k => k + PIVOT + 1);

  const stag = 130;
  const pending = [];

  for(const i of left){
    pending.push(fly(i));
    await sleep(stag);
  }

  await Promise.all(pending);

  // Bar becomes the pivot letter.
  pulse(cx,cy,1,600);
  setLetter(PIVOT,'I').style.opacity = 0;

  const nowS = slots();
  const px = nowS.list[PIVOT];

  run(dot, [
    {transform:T(0,0,0,1,1),opacity:1},
    {transform:T(px-cx,capH*.1,0,.2,.2),opacity:0}
  ], {
    duration:420,
    easing:'ease-in'
  });

  await run(stem, [
    {transform:T(-capH*.34,capH*.28,-66)},
    {transform:T(px-cx,cy-stemY,0)}
  ], {
    duration:420,
    easing:'cubic-bezier(.25,.8,.3,1)'
  });

  letters[PIVOT].style.opacity = 1;
  stem.getAnimations().forEach(a => a.cancel());
  stem.style.opacity = 0;

  const p2 = [];

  for(const i of right){
    p2.push(fly(i));
    await sleep(stag);
  }

  await Promise.all(p2);

  // Pivot resolves into its original letter.
  await sleep(120);

  for(const ch of ['K',NAME[PIVOT]]){
    setLetter(PIVOT,ch);
    await sleep(80);
  }

  await sleep(1000);

  // Remove the final two characters: ’S.
  for(let i = letters.length - 1; i >= TARGET.length; i--){
    const el = letters[i];

    await run(el, [
      {opacity:1,transform:'translateY(0) scale(1)'},
      {opacity:0,transform:'translateY(-18px) scale(.2)'}
    ], {
      duration:220,
      easing:'ease-in'
    });

    el.remove();
    letters.splice(i,1);
  }

  // 5. Glitch-morph into PORTFOLIO.
  await morph();
  await sleep(260);

  // 6. PORTFOLIO slides down; subtitle, nav and dust arrive.
  const y = g.vh * .265;

  run(wordEl, [
    {transform:'translate(-50%,-50%)'},
    {transform:`translate(-50%,calc(-50% + ${y}px))`}
  ], {
    duration:950,
    easing:'cubic-bezier(.65,0,.2,1)'
  });

  const wr = wordEl.getBoundingClientRect();

  await sleep(500);

  placeSub(wr,y);

  await run(sub, [
    {opacity:0,transform:'translateX(-50%) translateY(12px)'},
    {opacity:1,transform:'translateX(-50%)'}
  ], {
    duration:700,
    easing:'ease-out'
  });

  startDust();

  nav.classList.add('show');

  run(nav, [{opacity:0},{opacity:1}], {duration:900});
  run(dust, [{opacity:0},{opacity:1}], {duration:1800});

  dot.getAnimations().forEach(a => a.cancel());
  dot.style.opacity = 0;

  glow.getAnimations().forEach(a => a.cancel());
  glow.style.opacity = 0;

  // Let the intro finish before starting the portrait.
  await sleep(800);
  finishIntro();
}

async function morph(){
  for(let i = 0; i < letters.length; i++){
    if(NAME[i] === TARGET[i]) continue;

    setLetter(i,POOL[Math.random()*POOL.length|0]);
    await sleep(60);

    setLetter(i,TARGET[i]);
    await sleep(105);
  }
}

function placeSub(wr,shift){
  const gapPx = g.fs * .16;

  sub.style.width = wr.width + 'px';
  sub.style.top =
    (wr.top + shift + g.half + g.asc + g.fs*.2 + gapPx*.2) + 'px';
}

/* ---- ambient star dust ---- */
let dustOn = false;

function startDust(){
  if(dustOn) return;
  dustOn = true;

  const c = dust.getContext('2d');
  let W,H,pts = [];

  const size = () => {
    const d = Math.min(2,devicePixelRatio || 1);

    W = dust.width = innerWidth * d;
    H = dust.height = innerHeight * d;

    c.setTransform(d,0,0,d,0,0);

    W = innerWidth;
    H = innerHeight;
  };

  size();
  addEventListener('resize',size);

  for(let i = 0; i < Math.min(520,W*H/2600); i++){
    pts.push({
      x:Math.random()*W,
      y:Math.random()*H,
      r:Math.random()*1.1+.3,
      a:Math.random()*.6+.1,
      s:Math.random()*.0015+.0004,
      p:Math.random()*6.28,
      vy:-(Math.random()*.06+.01)
    });
  }

  (function f(t){
    c.clearRect(0,0,W,H);

    for(const p of pts){
      p.y += p.vy;
      if(p.y < -2) p.y = H + 2;

      const a = p.a * (.55 + .45 * Math.sin(t*p.s*6+p.p));

      c.fillStyle = `rgba(210,220,255,${a})`;
      c.fillRect(p.x,p.y,p.r,p.r);
    }

    requestAnimationFrame(f);
  })(0);
}

/* ---- boot ---- */
function showFinal(){
  layout();
  build(TARGET);

  letters.forEach(l => l.style.opacity = 1);

  const y = g.vh * .265;

  wordEl.style.transform =
    `translate(-50%,calc(-50% + ${y}px))`;

  const wr = wordEl.getBoundingClientRect();

  placeSub(wr,0);

  sub.style.opacity = 1;
  nav.style.opacity = 1;
  nav.classList.add('show');
  dust.style.opacity = 1;

  startDust();

  // Finish the intro first. The portrait starts afterward.
  setTimeout(finishIntro,1200);
}

function start(){
  if(reduce){
    showFinal();
  }else{
    play();
  }
}

(document.fonts && document.fonts.ready
  ? document.fonts.ready
  : Promise.resolve()
).then(start);


addEventListener('keydown', e => {
  const active = e.target;

  // Do not restart the portfolio while typing in form fields.
  if (
    active.isContentEditable ||
    active.matches('input, textarea, select')
  ) {
    return;
  }

  if (e.key === 'r' || e.key === 'R') {
    location.reload();
  }
});


})();
