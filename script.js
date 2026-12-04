// Preloader
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('preloader').classList.add('hide'), 600);
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Custom Cursor (precision style) ----------
const cursor = document.getElementById('cursor');
let mx = -100, my = -100, cx = -100, cy = -100;
let cursorFrame = null;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (cursorFrame === null) cursorFrame = requestAnimationFrame(animateCursor);
});

function animateCursor() {
  cx += (mx - cx) * 0.28;
  cy += (my - cy) * 0.28;
  const transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
  cursor.style.transform = transform;

  if (Math.abs(mx - cx) > 0.1 || Math.abs(my - cy) > 0.1) {
    cursorFrame = requestAnimationFrame(animateCursor);
  } else {
    cx = mx; cy = my;
    const finalTransform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    cursor.style.transform = finalTransform;
    cursorFrame = null;
  }
}

document.querySelectorAll('a, button, .project-card, .chip, .skill-card, .cert-card, .timeline-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
});

document.addEventListener('mousedown', () => cursor.classList.add('down'));
document.addEventListener('mouseup', () => cursor.classList.remove('down'));

document.addEventListener('click', e => {
  const r = document.createElement('span');
  r.className = 'ripple';
  r.style.left = e.clientX + 'px';
  r.style.top = e.clientY + 'px';
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 600);
});

// ---------- Navbar ----------
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const navToggle = document.getElementById('navToggle');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  spyActive();
});

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  })
);

// Scroll spy
const sections = [...document.querySelectorAll('section')];
function spyActive() {
  const y = window.scrollY + 140;
  let current = sections[0]?.id;
  sections.forEach(s => { if (y >= s.offsetTop) current = s.id; });
  navLinks.querySelectorAll('a').forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + current)
  );
}

// ---------- Typing Effect ----------
const phrases = ['reliable web experiences.', 'clean Java applications.', 'responsive user interfaces.', 'things that solve problems.'];
const typedEl = document.getElementById('typed');
let pIndex = 0, cIndex = 0, deleting = false;

function type() {
  const phrase = phrases[pIndex];
  typedEl.textContent = phrase.substring(0, cIndex);

  if (!deleting) {
    cIndex++;
    if (cIndex > phrase.length) { deleting = true; return setTimeout(type, 1800); }
  } else {
    cIndex--;
    if (cIndex === 0) { deleting = false; pIndex = (pIndex + 1) % phrases.length; }
  }
  setTimeout(type, deleting ? 45 : 95);
}
type();

// ---------- Reveal on Scroll ----------
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---------- Skill Bars ----------
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.fill').forEach(f => {
        f.style.width = f.dataset.width + '%';
      });
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.skill-card').forEach(el => barObserver.observe(el));

// ---------- Animated Space Background ----------
const spaceCanvas = document.getElementById('space');
const sctx = spaceCanvas.getContext('2d');
const DPR = Math.min(window.devicePixelRatio, 1.5);
let W = 0, H = 0;
function hexToRgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
}

function sizeSpace() {
  W = innerWidth; H = innerHeight;
  spaceCanvas.width = W * DPR; spaceCanvas.height = H * DPR;
  spaceCanvas.style.width = W + 'px'; spaceCanvas.style.height = H + 'px';
  sctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
sizeSpace();

// --- Parallax star layers ---
let farStars = [], nearStars = [];
function buildStars() {
  farStars = []; nearStars = [];
  for (let i = 0; i < 260; i++) {
    farStars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.1 + 0.3, ph: Math.random() * 6.28, sp: Math.random() * 1.4 + 0.6 });
  }
  for (let i = 0; i < 110; i++) {
    nearStars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + 0.8, ph: Math.random() * 6.28, sp: Math.random() * 1.2 + 0.8 });
  }
}
buildStars();

// --- Nebula cloud sprites (pre-rendered soft blobs) ---
function makeNebula(r, color, alpha) {
  const off = document.createElement('canvas');
  off.width = off.height = r * 2;
  const c = off.getContext('2d');
  const g = c.createRadialGradient(r, r, 0, r, r, r);
  g.addColorStop(0, hexToRgba(color, alpha));
  g.addColorStop(0.55, hexToRgba(color, alpha * 0.4));
  g.addColorStop(1, hexToRgba(color, 0));
  c.fillStyle = g; c.fillRect(0, 0, r * 2, r * 2);
  return { img: off, r };
}
const nebulaDefs = [
  { x: 0.16, y: 0.2, r: 300, c: '#6d5df6', a: 0.16 },
  { x: 0.85, y: 0.12, r: 260, c: '#38bdf8', a: 0.14 },
  { x: 0.75, y: 0.85, r: 320, c: '#ec4899', a: 0.13 },
  { x: 0.3, y: 0.9, r: 280, c: '#22d3ee', a: 0.11 },
  { x: 0.5, y: 0.45, r: 240, c: '#8b5cf6', a: 0.1 }
];
const nebulae = nebulaDefs.map(d => ({
  ...makeNebula(d.r, d.c, d.a),
  x: d.x * W, y: d.y * H,
  vx: (Math.random() - 0.5) * 0.02, vy: (Math.random() - 0.5) * 0.015,
  ph: Math.random() * 6.28
}));

// --- Drifting star particles (like the footage) ---
let dust = [];
const DUST_COLORS = ['#ffffff', '#e7ecff', '#ffd7ec', '#c9b6ff', '#a8ffe9'];
function buildDust() {
  dust = [];
  for (let i = 0; i < 750; i++) {
    dust.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.26,
      vy: -(Math.random() * 0.38 + 0.08),
      r: Math.random() * 1.9 + 0.4,
      hue: DUST_COLORS[(Math.random() * DUST_COLORS.length) | 0],
      tw: Math.random() * 6.28, tsp: Math.random() * 1.2 + 0.4
    });
  }
}
buildDust();

// --- Milky way spiral galaxy (tilted rotating disc with arms) ---
let galSprite = null;
const GAL_TILT = 0.32;
let bulgeGlow = makeNebula(300, '#ffd9ae', 0.3);
let bulgeCore = makeNebula(90, '#fff7e8', 0.55);

function buildGalaxy() {
  const S = 1152, R = S * 0.47, mid = S / 2;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const x = c.getContext('2d');

  // faint warm disc haze
  const disc = x.createRadialGradient(mid, mid, 0, mid, mid, R);
  disc.addColorStop(0, 'rgba(255,242,224,0.16)');
  disc.addColorStop(0.4, 'rgba(242,224,255,0.10)');
  disc.addColorStop(1, 'rgba(242,224,255,0)');
  x.fillStyle = disc; x.fillRect(0, 0, S, S);

  // central bulge
  const bg = x.createRadialGradient(mid, mid, 0, mid, mid, R * 0.30);
  bg.addColorStop(0, 'rgba(255,250,240,0.55)');
  bg.addColorStop(0.3, 'rgba(255,232,200,0.30)');
  bg.addColorStop(0.7, 'rgba(222,192,255,0.12)');
  bg.addColorStop(1, 'rgba(222,192,255,0)');
  x.fillStyle = bg; x.fillRect(0, 0, S, S);

  // spiral arms — 4 logarithmic-ish arms
  const arms = 4, armSweep = 1.05, armBase = [];
  for (let a = 0; a < arms; a++) armBase.push(a * (Math.PI * 2 / arms) + Math.random() * 0.6);
  for (let i = 0; i < 2600; i++) {
    const arm = (Math.random() * arms) | 0;
    const t = Math.pow(Math.random(), 0.55);
    const r = R * t;
    const th = armBase[arm] + t * armSweep
      + (Math.random() - 0.5) * (0.35 + 1.15 * t);
    const spread = R * 0.03 * (0.55 + 1.5 * t);
    const px = mid + Math.cos(th) * r + (Math.random() - 0.5) * spread;
    const py = mid + Math.sin(th) * r + (Math.random() - 0.5) * spread;
    const s = (0.3 + Math.random() * 1.5) * (1 - 0.45 * t);
    const a = (0.25 + Math.random() * 0.6) * (1 - 0.35 * t);
    const cRoll = Math.random();
    const col = cRoll < 0.55 ? 'rgba(255,253,244,'
      : cRoll < 0.78 ? 'rgba(231,236,255,'
      : cRoll < 0.88 ? 'rgba(255,228,201,' : 'rgba(255,210,232,';
    x.fillStyle = col + (a * 0.9) + ')';
    x.beginPath(); x.arc(px, py, s, 0, 6.28); x.fill();
  }

  // diffuse field stars between the arms
  for (let i = 0; i < 650; i++) {
    const r = R * (0.15 + Math.random() * 0.85);
    const th = Math.random() * 6.28;
    const a = 0.08 + Math.random() * 0.2;
    x.fillStyle = 'rgba(240,240,255,' + a + ')';
    x.beginPath();
    x.arc(mid + Math.cos(th) * r, mid + Math.sin(th) * r, Math.random() * 0.9 + 0.25, 0, 6.28);
    x.fill();
  }

  // bright warm core stars
  for (let i = 0; i < 380; i++) {
    const r = R * Math.pow(Math.random(), 2.2) * 0.16;
    const th = Math.random() * 6.28;
    const s = Math.random() * 1.8 + 0.6;
    x.fillStyle = 'rgba(255,238,214,' + (0.4 + Math.random() * 0.55) + ')';
    x.beginPath();
    x.arc(mid + Math.cos(th) * r, mid + Math.sin(th) * r, s, 0, 6.28);
    x.fill();
  }

  // dark dust lanes (thin filaments along the arms)
  x.strokeStyle = 'rgba(16,9,26,0.30)';
  for (let k = 0; k < 5; k++) {
    const arm = k % arms;
    const t0 = 0.25 + Math.random() * 0.4;
    x.lineWidth = S * (0.010 + Math.random() * 0.012);
    x.lineCap = 'round';
    x.beginPath();
    const off = 0.5 + Math.random() * 0.4;
    for (let tt = t0; tt < 0.85; tt += 0.03) {
      const r = R * tt;
      const th = armBase[arm] + tt * armSweep + off;
      const px = mid + Math.cos(th) * r;
      const py = mid + Math.sin(th) * r;
      if (tt === t0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
  }
  return c;
}

function buildGalaxySprite() {
  galSprite = buildGalaxy();
}
buildGalaxySprite();

// --- Shooting stars / meteors (5-8 continuously) ---
let meteors = [];
function spawnMeteor() {
  const big = Math.random() < 0.22;
  meteors.push({
    x: Math.random() * W * 0.85,
    y: Math.random() * H * 0.6,
    vx: Math.random() * 8 + 4,
    vy: Math.random() * 4 + 2.6,
    life: 1,
    big
  });
}
for (let i = 0; i < 5; i++) spawnMeteor();
setInterval(() => { if (meteors.length < 8) spawnMeteor(); }, 320);

// --- Mouse parallax ---
let mX = 0, mY = 0, tX = 0, tY = 0;
document.addEventListener('mousemove', e => {
  tX = (e.clientX / innerWidth - 0.5) * 2;
  tY = (e.clientY / innerHeight - 0.5) * 2;
});

window.addEventListener('resize', () => {
  sizeSpace(); buildStars(); buildDust(); buildGalaxySprite();
  nebulae.forEach((n, i) => { n.x = nebulaDefs[i].x * W; n.y = nebulaDefs[i].y * H; });
});

// --- Animation loop ---
(function drawSpace() {
  requestAnimationFrame(drawSpace);
  const t = performance.now() / 1000;
  mX += (tX - mX) * 0.04;
  mY += (tY - mY) * 0.04;

  sctx.clearRect(0, 0, W, H);

  // Milky way spiral galaxy — realistic tilted rotating disc
  const rx = W * 0.52, ry = H * 0.4;
  const rot = t * 0.06;
  const pulse = 0.9 + Math.sin(t * 0.8) * 0.08;
  const GR = Math.min(W, H) * 0.68 * (0.98 + Math.sin(t * 0.6) * 0.02);

  sctx.save();
  sctx.globalCompositeOperation = 'lighter';
  sctx.translate(rx + mX * 16, ry + mY * 10);
  sctx.rotate(rot);
  sctx.scale(1, GAL_TILT);
  sctx.globalAlpha = pulse;
  sctx.drawImage(galSprite, -GR, -GR, GR * 2, GR * 2);
  sctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  // outer halo glow + bright core glint
  sctx.globalAlpha = pulse * 0.5;
  sctx.drawImage(bulgeGlow.img, rx - 380, ry - 380, 760, 760);
  sctx.globalAlpha = pulse;
  sctx.drawImage(bulgeCore.img, rx - 110, ry - 110, 220, 220);

  sctx.globalAlpha = 1;
  sctx.restore();

  // Drifting star particles — gentle upward motion, twinkling
  sctx.save();
  sctx.globalCompositeOperation = 'lighter';
  dust.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
    if (p.x < -4) p.x = W + 4;
    if (p.x > W + 4) p.x = -4;
    const tw = 0.5 + 0.5 * Math.sin(t * p.tsp + p.tw);
    sctx.globalAlpha = (0.22 + 0.78 * tw) * 0.85;
    sctx.fillStyle = p.hue;
    sctx.beginPath(); sctx.arc(p.x, p.y, p.r, 0, 6.28); sctx.fill();
  });
  sctx.globalAlpha = 1;
  sctx.restore();

  // Nebulas (soft drifting clouds)
  sctx.globalCompositeOperation = 'lighter';
  nebulae.forEach((n) => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < -n.r) n.x = W + n.r; if (n.x > W + n.r) n.x = -n.r;
    if (n.y < -n.r) n.y = H + n.r; if (n.y > H + n.r) n.y = -n.r;
    const pulse = 0.8 + Math.sin(t * 0.4 + n.ph) * 0.2;
    sctx.globalAlpha = pulse;
    sctx.drawImage(n.img, n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
  });
  sctx.globalAlpha = 1;

  // Shooting stars — bright head + fading meteor trail
  meteors.forEach(me => {
    me.x += me.vx; me.y += me.vy; me.life -= 0.011;
    const tl = me.big ? 46 : 26;
    const g = sctx.createLinearGradient(me.x, me.y, me.x - me.vx / me.vx * tl, me.y - me.vy / me.vy * tl);
    g.addColorStop(0, me.big ? 'rgba(255,236,200,' + me.life + ')' : 'rgba(255,255,255,' + me.life + ')');
    g.addColorStop(1, 'rgba(205,214,255,0)');
    sctx.strokeStyle = g;
    sctx.lineWidth = me.big ? 3 : 1.6;
    sctx.lineCap = 'round';
    sctx.beginPath();
    sctx.moveTo(me.x, me.y);
    sctx.lineTo(me.x - tl * (me.vx / 9), me.y - tl * (me.vy / 5));
    sctx.stroke();
    sctx.globalAlpha = me.life;
    sctx.fillStyle = me.big ? '#fff3d6' : '#ffffff';
    sctx.beginPath(); sctx.arc(me.x, me.y, me.big ? 2.6 : 1.6, 0, 6.28); sctx.fill();
    sctx.globalAlpha = 1;
  });
  meteors = meteors.filter(m => m.life > 0);
  sctx.globalCompositeOperation = 'source-over';

  // Stars (twinkle + parallax + slow drift)
  function drawStars(arr, depth) {
    arr.forEach(s => {
      const drift = t * (depth > 10 ? 8 : 3.5);
      const px = ((s.x - mX * depth - drift) % W + W) % W;
      const py = ((s.y - mY * depth) % H + H) % H;
      const tw = (Math.sin(t * s.sp + s.ph) * 0.5 + 0.5) * 0.7 + 0.3;
      sctx.globalAlpha = tw;
      sctx.fillStyle = '#ffffff';
      sctx.beginPath();
      sctx.arc(px, py, s.r, 0, 6.28);
      sctx.fill();
    });
    sctx.globalAlpha = 1;
  }
  drawStars(farStars, 8);
  drawStars(nearStars, 18);

  // Vignette + subtle dust depth
  const vg = sctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, Math.max(W, H) * 0.72);
  vg.addColorStop(0, 'rgba(2,0,10,0)');
  vg.addColorStop(1, 'rgba(2,0,10,0.55)');
  sctx.fillStyle = vg;
  sctx.fillRect(0, 0, W, H);
})();
// ---------- Project Card Tilt ----------
document.querySelectorAll('[data-tilt]').forEach(card => {
  const tiltStrength = card.classList.contains('cert-card')
    || card.classList.contains('skill-card')
    || card.classList.contains('code-window')
    || card.classList.contains('timeline-card') ? 20 : 10;
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * tiltStrength}deg) rotateX(${-y * tiltStrength}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ---------- Contact Form ----------
// Sends directly to logeshwarant46@gmail.com via FormSubmit.co (no account needed).
document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    status.style.color = '#ff7aa2';
    status.textContent = 'Please fill in all fields.';
    return;
  }
  status.style.color = '#ffd166';
  status.textContent = 'Sending...';

  try {
    const res = await fetch('https://formsubmit.co/ajax/logeshwarant46@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: 'New Portfolio Message from ' + name,
        _template: 'table',
        _captcha: 'false'
      })
    });
    const data = await res.json();

    if (data.success) {
      status.style.color = 'var(--primary)';
      status.textContent = "Message sent! I'll get back to you soon.";
      e.target.reset();
    } else {
      throw new Error(data.message || 'send failed');
    }
  } catch (err) {
    status.style.color = '#ff7aa2';
    status.textContent = 'Failed to send. Please email me directly: logeshwarant46@gmail.com';
  }
});
