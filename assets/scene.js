// Background 3D scene on a 2D canvas: wave terrain, wireframe solids and a neural network.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.body.insertBefore(document.createElement('canvas'), document.getElementById('stars').nextSibling);
  cv.id = 'scene'; cv.setAttribute('aria-hidden', 'true');
  const g = cv.getContext('2d');
  let w, h, mx = 0, my = 0;

  // Icosahedron and torus as points plus edges.
  const P = (1 + Math.sqrt(5)) / 2;
  const ico = [];
  for (const a of [-1, 1]) for (const b of [-P, P]) ico.push([0, a, b], [a, b, 0], [b, 0, a]);
  const icoE = [];
  ico.forEach((p, i) => ico.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 2.1) icoE.push([i, j]); }));
  const tor = [], torE = [], N = 20, M = 8;
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const u = i / N * 6.283, v = j / M * 6.283, r = 1.3 + .5 * Math.cos(v);
    tor.push([r * Math.cos(u), r * Math.sin(u), .5 * Math.sin(v)]);
    torE.push([i * M + j, ((i + 1) % N) * M + j], [i * M + j, i * M + (j + 1) % M]);
  }
  // x, y as screen fractions; size; how fast it moves with scroll
  const solids = [[.08, .22, 46, .15, ico, icoE, '#00c3ff'], [.9, .3, 44, .28, tor, torE, '#b49bff'], [.82, .76, 34, .4, ico, icoE, '#ff5fd2'], [.035, .93, 30, .22, tor, torE, '#00c3ff']];
  const net = Array.from({ length: innerWidth < 700 ? 22 : 65 }, () => ({ x: Math.random(), y: Math.random(), z: .4 + Math.random() * .6, vx: Math.random() - .5, vy: Math.random() - .5 }));
  const line = (a, b) => { g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); };

  function terrain(t) {
    const cols = 26, rows = 14, pts = [];
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) {
      const z = r - (t / 900) % 1, k = 5 / (z + 2), x = c - cols / 2;
      const lift = Math.sin(c * .55 + (r + Math.floor(t / 900)) * .7) * Math.min(Math.abs(x) / 5, 1.6);
      pts.push([w / 2 + (x * w / 22 - mx * 60) * k * .8, h * .62 + (h * .17 - lift * 22) * k]);
    }
    for (let r = 0; r <= rows; r++) {
      g.beginPath(); g.strokeStyle = '#7042f8'; g.globalAlpha = .5 * (1 - r / (rows + 1));
      for (let c = 0; c <= cols; c++) {
        const i = r * (cols + 1) + c;
        if (c < cols) line(pts[i], pts[i + 1]);
        if (r < rows) line(pts[i], pts[i + cols + 1]);
      }
      g.stroke();
    }
  }

  function draw(t) {
    g.clearRect(0, 0, w, h);
    g.lineWidth = 1;
    terrain(still ? 0 : t);
    const link = Math.min(w, 900) * .16;
    for (const n of net) {
      if (!still) { n.x = (n.x + n.vx * .0004 + 1) % 1; n.y = (n.y + n.vy * .0004 + 1) % 1; }
      n.sx = n.x * w - mx * 50 * n.z; n.sy = n.y * h - my * 50 * n.z;
    }
    net.forEach((a, i) => {
      for (const b of net.slice(i + 1)) {
        const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d < link) { g.globalAlpha = (1 - d / link) * .35; g.strokeStyle = '#00c3ff'; g.beginPath(); line([a.sx, a.sy], [b.sx, b.sy]); g.stroke(); }
      }
      g.globalAlpha = .7; g.fillStyle = '#b49bff'; g.beginPath(); g.arc(a.sx, a.sy, a.z * 2.2, 0, 6.283); g.fill();
    });
    solids.slice(0, w < 700 ? 2 : 4).forEach(([fx, fy, size, speed, pts, edges, color], k) => {
      const a = t / 2600 + k, b = t / 3700 + k * 2;
      const y = (((fy * h - scrollY * speed) % (h + 200)) + h + 200) % (h + 200) - 100;
      const s = size * (w < 700 ? .6 : 1);
      const q = pts.map(([x, py, z]) => {
        const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = z * Math.cos(a) - x * Math.sin(a);
        const y1 = py * Math.cos(b) - z1 * Math.sin(b), z2 = py * Math.sin(b) + z1 * Math.cos(b);
        const p = 5 / (5 - z2);
        return [fx * w + x1 * s * p - mx * 30, y + y1 * s * p - my * 30];
      });
      g.globalAlpha = .6; g.strokeStyle = color; g.shadowColor = color; g.shadowBlur = 8;
      g.beginPath(); for (const [i, j] of edges) line(q[i], q[j]); g.stroke();
      g.shadowBlur = 0;
    });
    if (!still) requestAnimationFrame(draw);
  }

  const size = () => {
    const d = Math.min(devicePixelRatio, 1.5);
    w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    if (still) draw(0);
  };
  addEventListener('resize', size); size();
  addEventListener('pointermove', (e) => { mx = e.clientX / w - .5; my = e.clientY / h - .5; });
  if (!still) requestAnimationFrame(draw);
})();
