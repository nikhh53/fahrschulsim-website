import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile, access } from 'node:fs/promises';
import { readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const read = (p) => readFile(join(dist, p), 'utf8');

before(() => {
  const r = spawnSync(process.execPath, ['scripts/build.mjs'], { cwd: root, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});

async function htmlFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (e.name === 'index.html') out.push(p);
  }
  return out;
}

test('alle Seiten sind da', async () => {
  for (const p of ['index.html', 'app/index.html', 'team/index.html', 'docs/index.html', 'docs/search.json']) {
    await access(join(dist, p));
  }
});

test('alle internen Links und Dateien führen irgendwohin', async () => {
  for (const file of await htmlFiles(dist)) {
    const html = await readFile(file, 'utf8');
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
      const target = url.endsWith('/') ? join(dist, url, 'index.html') : join(dist, url);
      await access(target).catch(() => assert.fail(`${file}: ${url} fehlt`));
    }
  }
});

test('Seiten haben kein Inline-Skript und keinen Inline-Style (CSP)', async () => {
  for (const file of await htmlFiles(dist)) {
    const html = await readFile(file, 'utf8');
    assert.ok(!/<script(?![^>]*\bsrc=)/.test(html), `${file}: Inline-Skript`);
    assert.ok(!/<style|\sstyle=/.test(html), `${file}: Inline-Style`);
  }
});

test('Team zeigt alle sechs Personen', async () => {
  const html = await read('team/index.html');
  for (const n of ['Niklas Bakowsky', 'Theis Dageförde', 'Stephan Kerbusk', 'Christian Fischer', 'Fabian Meyn', 'Etienne Volz']) {
    assert.ok(html.includes(n), n);
  }
});

test('Suchindex enthält jede Doku-Seite', async () => {
  const index = JSON.parse(await read('docs/search.json'));
  assert.ok(index.length >= 8);
  for (const d of index) await access(join(dist, d.url, 'index.html'));
});

test('CSS und Skripte tragen eine Versionsnummer gegen Cache', async () => {
  const html = await read('index.html');
  assert.match(html, /\/css\/site\.css\?v=[0-9a-f]{8}"/);
  assert.match(html, /\/js\/hero\.js\?v=[0-9a-f]{8}"/);
});
