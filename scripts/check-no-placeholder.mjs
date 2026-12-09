// Fails when a page that is live (linked from the home page) contains placeholder text such as "Preview slot".
// Why: draft pages carry "Preview slot" boxes for Rosie's picks (mangrove-site#49, F2). They must never go live.
// Scope: starts at index.html and next/index.html, follows local links to .html pages, skips files that _config.yml excludes (they
// are not published), and reads each page's .md twin too. A draft page nobody links to (for example PR #48's
// next/offers-and-services*.html) is not checked until a link to it is added, which is when it is published in
// practice. Usage: node scripts/check-no-placeholder.mjs [rootDir]
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PLACEHOLDERS = ['Preview slot'];

export function excludedPaths(config) {
  const out = [];
  let inList = false;
  for (const line of config.split(/\r?\n/)) {
    if (/^exclude:/.test(line)) { inList = true; continue; }
    if (inList) {
      const m = line.match(/^\s+-\s+(\S+)/);
      if (m) out.push(m[1]);
      else if (/^\S/.test(line)) inList = false;
    }
  }
  return out;
}

function isExcluded(rel, excludes) {
  return excludes.some((e) => {
    if (e.includes('*')) {
      const bs = String.fromCharCode(92);
      const re = new RegExp('^' + e.split('*').map((x) => x.replace(/[^A-Za-z0-9_-]/g, (c) => bs + c)).join('.*') + '$');
      return re.test(rel);
    }
    return rel === e || rel.startsWith(e + '/');
  });
}

export function findPlaceholders(root) {
  const excludes = existsSync(join(root, '_config.yml')) ? excludedPaths(readFileSync(join(root, '_config.yml'), 'utf8')) : [];
  const seen = new Set();
  const queue = ['index.html', 'next/index.html'];
  const hits = [];
  while (queue.length) {
    const rel = queue.shift();
    if (seen.has(rel)) continue;
    seen.add(rel);
    if (isExcluded(rel, excludes)) continue;
    const file = join(root, rel);
    if (!existsSync(file)) continue;
    const text = readFileSync(file, 'utf8');
    for (const p of PLACEHOLDERS) if (text.includes(p)) hits.push({ file: rel, text: p });
    const twin = rel.replace(/\.html$/, '.md');
    if (twin !== rel && existsSync(join(root, twin)) && !isExcluded(twin, excludes)) {
      const t = readFileSync(join(root, twin), 'utf8');
      for (const p of PLACEHOLDERS) if (t.includes(p)) hits.push({ file: twin, text: p });
    }
    for (const m of text.matchAll(/href="([^"#?]+\.html)(?:[#?][^"]*)?"/g)) {
      if (/^[a-z]+:|^\/\//.test(m[1])) continue;
      const target = m[1].startsWith('/') ? m[1].slice(1) : posix.normalize(posix.join(posix.dirname(rel), m[1]));
      queue.push(target);
    }
  }
  return { hits, checked: [...seen] };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = process.argv[2] || '.';
  const { hits, checked } = findPlaceholders(root);
  console.log(`Checked ${checked.length} linked pages.`);
  for (const h of hits) console.error(`FAIL: "${h.text}" in ${h.file}`);
  process.exit(hits.length ? 1 : 0);
}
