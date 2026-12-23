const $ = (s) => document.querySelectorAll(s);
const menu = document.getElementById('menu'), burger = document.getElementById('burger');
const setMenu = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = () => setMenu(false);

$('.tab').forEach((t) => t.onclick = () => {
  $('.tab').forEach((o) => { o.classList.toggle('primary', o === t); o.setAttribute('aria-pressed', o === t); });
  $('.flow').forEach((f, i) => f.hidden = i !== Number(t.dataset.i));
});

const copy = document.getElementById('copy');
if (copy) copy.onclick = () => navigator.clipboard.writeText(copy.dataset.email)
  .then(() => copy.textContent = 'Email copied', () => copy.textContent = copy.dataset.email);

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }));
  $('.reveal').forEach((el) => io.observe(el));
}

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Starfield with depth: stars drift towards the viewer and shift with the pointer.
const cv = document.getElementById('stars'), c = cv.getContext('2d');
const stars = Array.from({ length: 1500 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));
let w, h, mx = 0, my = 0, last = 0;
function draw(time) {
  const dt = Math.min(time - last, 50) || 0; last = time;
  c.clearRect(0, 0, w, h);
  for (const s of stars) {
    if (!still) s.z = (s.z - dt / 40000 + 1) % 1;
    const k = 1 / (s.z + .25), depth = 1 - s.z;
    c.globalAlpha = .15 + depth * .75; c.fillStyle = s.x > .6 ? '#00c3ff' : '#cfc4ff';
    c.fillRect(w / 2 + (s.x * w * .5 - mx * 40) * k, h / 2 + (s.y * h * .5 - my * 40) * k, depth * 2.2, depth * 2.2);
  }
  if (!still) requestAnimationFrame(draw);
}
const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; if (still) draw(0); };
addEventListener('resize', size); size();
if (!still) requestAnimationFrame(draw);
addEventListener('pointermove', (e) => { mx = e.clientX / w - .5; my = e.clientY / h - .5; });

// Hero labels orbit the portrait in real 3D, passing behind and in front of it.
const chips = [...$('.chip')], stage = document.querySelector('.tilt'), heights = [34, 72, 46, 84, 58, 92, 40];
function orbit(time) {
  const R = stage.clientWidth * .52;
  chips.forEach((el, i) => {
    const a = time / 3200 + i * 2 * Math.PI / chips.length;
    el.style.top = heights[i] + '%';
    el.style.transform = `translate3d(calc(-50% + ${Math.cos(a) * R}px), -50%, ${Math.sin(a) * R * .8}px)`;
  });
  if (!still) requestAnimationFrame(orbit);
}
orbit(0);

// Skill globe: drag to spin.
const globe = document.getElementById('globe');
const names = [...$('#skills li')].map((li) => li.textContent);
const tags = names.map((name, i) => {
  const el = globe.appendChild(document.createElement('span')); el.textContent = name;
  const y = 1 - (i + .5) * 2 / names.length, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  return { el, x: Math.cos(a) * r, y, z: Math.sin(a) * r };
});
let ry = 0, rx = -.25, vy = .004, drag = null, seen = false;
function place() {
  const R = Math.min(globe.clientWidth * .38, globe.clientHeight * .43);
  for (const t of tags) {
    const x = t.x * Math.cos(ry) + t.z * Math.sin(ry), z0 = t.z * Math.cos(ry) - t.x * Math.sin(ry);
    const y = t.y * Math.cos(rx) - z0 * Math.sin(rx), z = t.y * Math.sin(rx) + z0 * Math.cos(rx);
    t.el.style.transform = `translate(-50%,-50%) translate(${x * R}px,${y * R}px) scale(${.75 + (z + 1) * .2})`;
    t.el.style.opacity = .25 + (z + 1) * .375; t.el.style.zIndex = Math.round((z + 1) * 50);
  }
}
globe.onpointerdown = (e) => { drag = [e.clientX, e.clientY]; globe.setPointerCapture(e.pointerId); };
globe.onpointerup = globe.onpointercancel = () => drag = null;
globe.onpointermove = (e) => {
  if (!drag) return;
  vy = (e.clientX - drag[0]) * .006; ry += vy; rx -= (e.clientY - drag[1]) * .006; drag = [e.clientX, e.clientY]; place();
};
function spin() { if (seen && !drag) { ry += vy; vy += (.004 - vy) * .03; place(); } requestAnimationFrame(spin); }
new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(globe);
place(); if (!still) spin();

const bar = document.getElementById('progress');
addEventListener('scroll', () => bar.style.transform = `scaleX(${scrollY / (document.body.scrollHeight - innerHeight)})`, { passive: true });

// 3D tilt: the portrait follows the pointer anywhere in the hero; cards tilt under the mouse.
if (!still) {
  const hero = document.getElementById('about'), tilt = document.querySelector('.tilt');
  const pos = (e, el) => { const b = el.getBoundingClientRect(); return [(e.clientX - b.left) / b.width - .5, (e.clientY - b.top) / b.height - .5]; };
  hero.addEventListener('pointermove', (e) => { const [x, y] = pos(e, hero); tilt.style.setProperty('--ry', x * 28 + 'deg'); tilt.style.setProperty('--rx', y * -12 + 'deg'); });
  hero.addEventListener('pointerleave', () => { tilt.style.setProperty('--ry', '0deg'); tilt.style.setProperty('--rx', '0deg'); });
  $('.card:has(h3)').forEach((card) => {
    card.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const [x, y] = pos(e, card); card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${y * -7}deg)`; });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
}

// Static hosting: refresh the repository cards from GitHub in the visitor's browser.
fetch('https://api.github.com/users/gmtayef/repos?sort=updated&per_page=6')
  .then((r) => r.ok ? r.json() : Promise.reject())
  .then((repos) => {
    if (!repos.length) return;
    const add = (parent, tag, text, cls = '') => { const el = parent.appendChild(document.createElement(tag)); el.textContent = text; el.className = cls; return el; };
    const grid = document.querySelector('#repositories .grid'); grid.textContent = '';
    for (const r of repos) {
      const a = add(grid, 'a', '', 'card glass'); a.href = r.html_url; a.target = '_blank'; a.rel = 'noopener';
      add(a, 'h3', r.name); add(a, 'p', r.description || 'No description provided.', 'muted');
      add(a, 'small', `${r.language || 'Other'}   ★ ${r.stargazers_count}`);
    }
    document.querySelector('#repositories > p').textContent = 'Public repositories from GitHub.';
  })
  .catch(() => {});
