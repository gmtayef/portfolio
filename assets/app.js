const D = window.PORTFOLIO, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const map = (a, f) => a.map(f).join('');
const pills = (a) => `<ul class="pills">${map(a, (x) => `<li>${x}</li>`)}</ul>`;
const ext = (url, label, cls = '') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
const section = (id, kicker, title, body) => `<section id="${id}" class="reveal"><p class="kicker">${kicker}</p><h2>${title}</h2>${body}</section>`;
const diagram = (nodes) => `<div class="diagram" role="img" aria-label="Flow: ${nodes.join(', ')}">${map(nodes, (n) => `<span>${n}</span>`)}</div>`;

$('#main').innerHTML = `
<section id="top" class="hero">
  <div>
    <p class="kicker"><b class="dot"></b>${D.status}</p>
    <h1>${map(D.roles, (r) => `<span>${r}</span>`)}</h1>
    <p class="lead">${D.value}</p>
    <div class="row"><a class="btn" href="#work">Explore my work</a><a class="btn ghost" href="${D.cv}" target="_blank">View resume</a></div>
  </div>
  <div class="panel system">
    <p class="kicker">system.pipeline · select a node</p>
    <ol id="nodes">${map(D.pipeline, ([n], i) => `<li><button data-i="${i}"><small>0${i + 1}</small>${n}</button></li>`)}</ol>
    <p id="detail" aria-live="polite"></p>
  </div>
</section>
<div class="stats reveal">${map(D.stats, ([n, l]) => `<div class="panel"><strong>${n}</strong><span>${l}</span></div>`)}</div>
<div class="strip" aria-label="Tech stack">${[...new Set(D.capabilities.flatMap((c) => c[1]))].join('<i>/</i>')}</div>
${section('work', '01 / Selected work', 'Flagship projects', map(D.flagship, (p) => `
  <article class="panel case">
    <div>
      <p class="kicker">${p.tag} · ${p.role}</p><h3>${p.title}</h3>
      <h4>Problem</h4><p>${p.problem}</p><h4>Approach</h4><p>${p.approach}</p>
      ${p.outcomes.length ? `<dl>${map(p.outcomes, ([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`)}</dl>` : ''}
      ${pills(p.stack)}
      <div class="row">${map(Object.entries(p.links), ([l, u]) => ext(u, l, 'btn ghost small'))}</div>
    </div>
    <div class="preview">${diagram(p.flow)}</div>
  </article>`) + `<h3 class="sub">Other projects</h3><div class="grid">${map(D.other, ([t, d, s, u]) => `<article class="panel"><h3>${t}</h3><p>${d}</p>${pills(s)}${ext(u, 'View')}</article>`)}</div>`)}
${section('capabilities', '02 / Capabilities', 'What I work with', `<div class="grid">${map(D.capabilities, ([t, s, proof]) => `<article class="panel"><h3>${t}</h3>${pills(s)}<p class="proof">Used in → <a href="#work">${proof}</a></p></article>`)}</div>`)}
${section('about', '03 / About', 'How I work', `<div class="about">
  <img src="${D.photo}" alt="${D.name}" loading="lazy" width="720" height="1335">
  <div>${map(D.about, (t) => `<p class="lead">${t}</p>`)}<ol class="timeline">${map(D.timeline, ([y, t]) => `<li><time>${y}</time><span>${t}</span></li>`)}</ol></div></div>`)}
${section('contact', '04 / Contact', 'Let’s build something that works.', `<div class="grid three">${map(D.contact, ([t, d, s]) => `<a class="panel" href="mailto:${D.email}?subject=${encodeURIComponent(s)}"><h3>${t}</h3><p>${d}</p><span class="go">Email me →</span></a>`)}</div>
  <div class="row links"><button class="btn" id="copy">Copy email</button>${ext(D.github, 'GitHub')}${D.linkedin ? ext(D.linkedin, 'LinkedIn') : ''}${map(Object.entries(D.socials), ([l, u]) => ext(u, l))}</div>`)}
<footer>© ${new Date().getFullYear()} ${D.name}</footer>`;

$('#cv').href = D.cv;
const show = (i) => { $('#detail').textContent = D.pipeline[i][1]; $$('#nodes button').forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
$$('#nodes button').forEach((b) => b.onclick = b.onmouseenter = b.onfocus = () => show(+b.dataset.i));
show(0);

const menu = (open) => { $('#menu').classList.toggle('open', open); $('#burger').setAttribute('aria-expanded', open); };
$('#burger').onclick = () => menu(!$('#menu').classList.contains('open'));
$('#menu').onclick = () => menu(false);

const setTheme = (t) => { document.documentElement.dataset.theme = t; try { localStorage.setItem('theme', t); } catch {} };
try { setTheme(localStorage.getItem('theme') || 'dark'); } catch {}
$('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

const copyEmail = () => navigator.clipboard.writeText(D.email).then(() => $('#copy').textContent = 'Email copied ✓', () => $('#copy').textContent = D.email);
$('#copy').onclick = copyEmail;

// Cmd/Ctrl + K search
const items = [
  ...['work', 'capabilities', 'about', 'contact'].map((id) => [`Go to ${id}`, '', () => location.hash = id]),
  ...[...D.flagship.map((p) => [p.title, p.stack.join(' ')]), ...D.other.map((o) => [o[0], o[2].join(' ')])].map(([t, k]) => [t, k, () => location.hash = 'work']),
  ...D.capabilities.map(([t, s]) => [t, s.join(' '), () => location.hash = 'capabilities']),
  ['Download resume', 'cv pdf', () => $('#cv').click()], ['Copy email', 'contact mail', copyEmail], ['Open GitHub', 'code', () => window.open(D.github, '_blank', 'noopener')]
];
let found = [];
const search = () => {
  const q = $('#q').value.toLowerCase();
  found = items.filter(([t, k]) => `${t} ${k}`.toLowerCase().includes(q));
  $('#results').innerHTML = found.length ? map(found, ([t], i) => `<li><button data-i="${i}">${t}</button></li>`) : '<li class="none">No matches</li>';
};
const run = (i) => { if (!found[i]) return; $('#palette').close(); found[i][2](); };
const openPalette = () => { if ($('#palette').open) return; $('#q').value = ''; search(); $('#palette').showModal(); };
$('#cmd').onclick = openPalette;
$('#q').oninput = search;
$('#q').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); run(0); } };
$('#results').onclick = (e) => { const b = e.target.closest('button'); if (b) run(+b.dataset.i); };
$('#palette').onclick = (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); };
addEventListener('keydown', (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); } });

// Card hover light and scroll reveal
$$('.panel').forEach((el) => el.onpointermove = (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--x', `${e.clientX - r.left}px`); el.style.setProperty('--y', `${e.clientY - r.top}px`); });
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }));
  $$('.reveal').forEach((el) => io.observe(el));
}
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
