import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { findPlaceholders, excludedPaths } from './check-no-placeholder.mjs';

function site(files) {
  const d = mkdtempSync(join(tmpdir(), 'site-'));
  for (const [k, v] of Object.entries(files)) {
    mkdirSync(join(d, k, '..'), { recursive: true });
    writeFileSync(join(d, k), v);
  }
  return d;
}

test('a linked page with "Preview slot" fails', () => {
  const d = site({ 'index.html': '<a href="next/a.html">a</a>', 'next/a.html': '<div>Preview slot</div>' });
  assert.deepEqual(findPlaceholders(d).hits.map((h) => h.file), ['next/a.html']);
});

test('an unlinked draft page does not fail', () => {
  const d = site({ 'index.html': '<a href="next/a.html">a</a>', 'next/a.html': 'ok', 'next/draft.html': 'Preview slot' });
  assert.equal(findPlaceholders(d).hits.length, 0);
});

test('an excluded page is not checked', () => {
  const d = site({ '_config.yml': 'exclude:\n  - next/a.html\n', 'index.html': '<a href="next/a.html">a</a>', 'next/a.html': 'Preview slot' });
  assert.equal(findPlaceholders(d).hits.length, 0);
});

test('the .md twin of a linked page is checked', () => {
  const d = site({ 'index.html': '<a href="a.html">a</a>', 'a.html': 'ok', 'a.md': 'Preview slot' });
  assert.deepEqual(findPlaceholders(d).hits.map((h) => h.file), ['a.md']);
});

test('exclude list parsing stops at the next key', () => {
  assert.deepEqual(excludedPaths('exclude:\n  - a\n  # c\n  - b/*\nmarkdown_ext: x\n  - z'), ['a', 'b/*']);
});
