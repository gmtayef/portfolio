<?php
require __DIR__.'/includes/config.php';
require __DIR__.'/includes/github.php';
function e($v): string { return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); }
$repos = get_repos();
$live = (bool)$repos;
if (!$live) foreach ($projects as $p) $repos[] = ['name'=>$p['title'],'description'=>$p['problem'],'language'=>$p['pills'][0],'html_url'=>$p['link']];
$nav = ['About','Skills','Projects','Architecture'];
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>G M Mota-Tahrin Tayef | Backend &amp; ML Engineer</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap">
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<canvas id="stars" aria-hidden="true"></canvas>
<div id="progress"></div>
<header>
  <a class="logo" href="#about"><b>GT</b> Tayef</a>
  <nav id="menu"><?php foreach ($nav as $n): ?><a href="#<?= strtolower($n) ?>"><?= $n ?></a><?php endforeach ?></nav>
  <div class="row">
    <a href="<?= GITHUB ?>" target="_blank" rel="noopener">GitHub</a>
    <a class="btn primary" href="#contact">Contact</a>
    <button id="burger" aria-label="Menu" aria-expanded="false">&#9776;</button>
  </div>
</header>
<main>
<section id="about" class="hero">
  <div>
    <p class="pill">Backend &amp; ML Engineer • Open to Opportunities</p>
    <h1 class="grad">Engineering scalable systems &amp; computer vision intelligence.</h1>
    <p>G M Mota-Tahrin Tayef, Backend &amp; Full-Stack Developer and Machine Learning &amp; Computer Vision Engineer in Dhaka, Bangladesh.</p>
    <p class="accent">Engineering scalable backend architectures, multi-model computer vision pipelines, and empirical ML benchmarks.</p>
    <p class="muted">Full-stack backends with Node.js, Express, MongoDB and Firebase. Empirical deep learning with PyTorch, YOLO, DINOv2/DINOv3 and U-Net.</p>
    <div class="row"><a class="btn primary" href="#projects">Explore Projects</a><a class="btn glass" href="<?= CV ?>" download>Download CV</a><a class="btn glass" href="<?= GITHUB ?>" target="_blank" rel="noopener">GitHub Profile</a></div>
    <div class="row socials"><?php foreach (SOCIALS as $label => $url): ?><a class="accent" href="<?= e($url) ?>" target="_blank" rel="noopener"><?= e($label) ?></a><?php endforeach ?></div>
  </div>
  <div class="stage" aria-label="3D portrait of Tayef"><div class="tilt">
    <div class="halo"></div><div class="floor"></div>
    <div class="ring3 r1"></div><div class="ring3 r2"></div>
    <img src="assets/tayef.webp" alt="G M Mota-Tahrin Tayef">
    <?php foreach (['Python','PyTorch','Node.js','React','MongoDB','C++','Linux'] as $i => $o): ?>
    <span class="chip c<?= $i ?>"><?= e($o) ?></span>
    <?php endforeach ?>
  </div></div>
</section>

<section id="skills">
  <h2 class="grad">Tech stack</h2>
  <div id="globe" aria-hidden="true"></div>
  <p class="center muted">Drag the globe to spin it.</p>
  <?php foreach ($skills as $group => $items): ?>
  <div class="center reveal"><h3 class="accent"><?= e($group) ?></h3>
    <ul class="chips"><?php foreach ($items as $s): ?><li class="glass" title="<?= e("$s, $group") ?>"><?= e($s) ?></li><?php endforeach ?></ul>
  </div>
  <?php endforeach ?>
</section>

<section id="projects">
  <h2 class="grad">Featured projects</h2>
  <div class="grid two">
  <?php foreach ($projects as $p): ?>
    <article class="card glass reveal<?= !empty($p['wide']) ? ' wide' : '' ?>">
      <?php if (!empty($p['badge'])): ?><small class="pill"><?= e($p['badge']) ?></small><?php endif ?>
      <h3><?= e($p['title']) ?></h3><p><?= e($p['problem']) ?></p>
      <?php foreach ($p['details'] ?? [] as $d): ?><p class="muted"><?= e($d) ?></p><?php endforeach ?>
      <ul class="chips left"><?php foreach ($p['pills'] as $x): ?><li class="pill"><?= e($x) ?></li><?php endforeach ?></ul>
      <a class="accent" href="<?= e($p['link']) ?>" target="_blank" rel="noopener"><?= $p['link'] === GITHUB ? 'View GitHub profile' : 'View repository' ?></a>
    </article>
  <?php endforeach ?>
  </div>
</section>

<section id="repositories">
  <h2 class="grad">GitHub repositories</h2>
  <p class="center muted"><?= $live ? 'Public repositories from GitHub.' : 'Live data is unavailable, so featured projects are shown.' ?></p>
  <div class="grid three">
  <?php foreach ($repos as $r): ?>
    <a class="card glass" href="<?= e($r['html_url']) ?>" target="_blank" rel="noopener">
      <h3><?= e($r['name']) ?></h3>
      <p class="muted"><?= e($r['description'] ?? 'No description provided.') ?></p>
      <small><?= e($r['language'] ?? 'Other') ?><?php if ($live): ?> &nbsp; &#9733; <?= (int)$r['stargazers_count'] ?><?php endif ?></small>
    </a>
  <?php endforeach ?>
  </div>
</section>

<section id="architecture">
  <h2 class="grad">Architecture</h2>
  <div class="card glass">
    <div class="row"><?php $i=0; foreach ($flows as $tab => $nodes): ?><button class="btn glass tab<?= $i ? '' : ' primary' ?>" data-i="<?= $i++ ?>" aria-pressed="<?= $i === 1 ? 'true' : 'false' ?>"><?= e($tab) ?></button><?php endforeach ?></div>
    <?php $i=0; foreach ($flows as $nodes): ?>
    <ol class="flow"<?= $i++ ? ' hidden' : '' ?>><?php foreach ($nodes as $n): ?><li><?= e($n) ?></li><?php endforeach ?></ol>
    <?php endforeach ?>
  </div>
</section>
</main>
<footer id="contact">
  <h2 class="grad">Contact</h2>
  <div class="row mid">
    <?php if (EMAIL !== ''): ?><a class="btn primary" href="mailto:<?= e(EMAIL) ?>">Email me</a><button class="btn glass" id="copy" data-email="<?= e(EMAIL) ?>">Copy email</button><?php endif ?>
    <a class="btn primary" href="<?= CV ?>" download>Download CV</a>
    <a class="btn glass" href="<?= GITHUB ?>" target="_blank" rel="noopener">github.com/gmtayef</a>
    <?php foreach (SOCIALS as $label => $url): ?><a class="btn glass" href="<?= e($url) ?>" target="_blank" rel="noopener"><?= e($label) ?></a><?php endforeach ?>
  </div>
  <p class="muted">© 2026 G M Mota-Tahrin Tayef</p>
</footer>
<script src="assets/app.js"></script>
<script src="assets/scene.js"></script>
</body>
</html>
