<?php
// Cached for one hour; falls back to the last good copy if GitHub fails.
function get_repos(): array {
  $cache = sys_get_temp_dir() . '/gmtayef_repos.json';
  $old = is_file($cache) ? (json_decode(file_get_contents($cache), true) ?: []) : [];
  if ($old && time() - filemtime($cache) < 3600) return $old;
  if (!function_exists('curl_init')) return $old;
  $ch = curl_init('https://api.github.com/users/gmtayef/repos?sort=updated&per_page=6');
  curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER=>true, CURLOPT_TIMEOUT=>5, CURLOPT_USERAGENT=>'tayef-portfolio']);
  $body = curl_exec($ch);
  $ok = curl_getinfo($ch, CURLINFO_HTTP_CODE) === 200;
  $data = $ok ? json_decode($body, true) : null;
  if (!$data) return $old;
  @file_put_contents($cache, $body);
  return $data;
}
