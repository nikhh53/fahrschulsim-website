import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderMarkdown, parseFrontmatter, slugify } from '../src/markdown.mjs';

test('HTML aus Texten wird escaped', () => {
  const { html } = renderMarkdown('Hallo <script>alert(1)</script> **fett**');
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('<strong>fett</strong>'));
});

test('gefährliche Links werden zu Text', () => {
  const { html } = renderMarkdown('[x](javascript:alert(1)) und [ok](https://example.org)');
  assert.ok(!html.includes('javascript:'));
  assert.ok(html.includes('href="https://example.org"'));
});

test('Überschriften bekommen IDs und landen im Inhaltsverzeichnis', () => {
  const { html, headings } = renderMarkdown('## Größe der Fenster\n\ntext');
  assert.deepEqual(headings, [{ level: 2, id: 'groesse-der-fenster', text: 'Größe der Fenster' }]);
  assert.ok(html.includes('id="groesse-der-fenster"'));
});

test('Tabellen, Listen, Code und Hinweise', () => {
  const { html } = renderMarkdown('| A | B |\n| --- | --- |\n| 1 | `x` |\n\n- eins\n- zwei\n\n```js\nif (a < b) {}\n```\n\n> Hinweis');
  assert.ok(html.includes('<th>A</th>'));
  assert.ok(html.includes('<td><code>x</code></td>'));
  assert.ok(html.includes('<ul><li>eins</li><li>zwei</li></ul>'));
  assert.ok(html.includes('if (a &lt; b) {}'));
  assert.ok(html.includes('<div class="callout">Hinweis</div>'));
});

test('Kopfzeilen werden gelesen', () => {
  const { meta, body } = parseFrontmatter('---\ntitle: Test\nsection: A\n---\ntext');
  assert.equal(meta.title, 'Test');
  assert.equal(body, 'text');
  assert.equal(slugify('Über Größe'), 'ueber-groesse');
});
