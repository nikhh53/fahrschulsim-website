import { readdir, readFile, writeFile, mkdir, cp, rm, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter, renderMarkdown, slugify } from '../src/markdown.mjs';
import { createHash } from 'node:crypto';
import { page, assets } from '../src/layout.mjs';
import { homePage, appPage, teamPage, docsPage } from '../src/pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const exists = (p) => access(p).then(() => true, () => false);

async function write(urlPath, html) {
  const file = join(dist, urlPath, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

async function loadDocs() {
  const dir = join(root, 'content/docs');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.md')).sort();
  const docs = [];
  for (const f of files) {
    const { meta, body } = parseFrontmatter(await readFile(join(dir, f), 'utf8'));
    if (!meta.title || !meta.section) throw new Error(`${f}: title und section im Kopf fehlen`);
    const slug = slugify(f.replace(/^\d+-/, '').replace(/\.md$/, ''));
    const { html, headings } = renderMarkdown(body);
    docs.push({ slug, url: `/docs/${slug}/`, title: meta.title, section: meta.section, description: meta.description ?? '', html, headings, text: body });
  }
  return docs;
}

async function teamPhotos(team) {
  const photos = {};
  for (const m of team) {
    for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
      if (await exists(join(root, 'public/img/team', `${m.slug}.${ext}`))) {
        photos[m.slug] = `/img/team/${m.slug}.${ext}`;
        break;
      }
    }
  }
  return photos;
}

async function appShots() {
  const shots = JSON.parse(await readFile(join(root, 'content/app.json'), 'utf8'));
  for (const s of shots) {
    if (!s.file) { s.src = ''; continue; }
    if (!(await exists(join(root, 'public/img/app', s.file)))) throw new Error(`Bild fehlt: public/img/app/${s.file}`);
    s.src = `/img/app/${s.file}`;
  }
  return shots;
}

async function storySteps() {
  const steps = JSON.parse(await readFile(join(root, 'content/story.json'), 'utf8'));
  for (const st of steps) {
    st.srcs = [];
    for (const f of st.files) {
      if (!(await exists(join(root, 'public/img/story', f)))) throw new Error(`Bild fehlt: public/img/story/${f}`);
      st.srcs.push(`/img/story/${f}`);
    }
  }
  return steps;
}

await rm(dist, { recursive: true, force: true });
await cp(join(root, 'public'), dist, { recursive: true });

async function assetVersion() {
  const hash = createHash('sha1');
  for (const f of ['css/site.css', 'js/docs.js', 'js/bg.js', 'img/hexadrive-logo.png', 'img/favicon.png']) hash.update(await readFile(join(root, 'public', f)));
  return hash.digest('hex').slice(0, 8);
}
assets.v = await assetVersion();

const team = JSON.parse(await readFile(join(root, 'content/team.json'), 'utf8'));
const photos = await teamPhotos(team);
const docs = await loadDocs();
const shots = await appShots();
const story = await storySteps();

await write('/', page({ title: 'Start', description: 'Fahrschulsimulator mit Headtracking und Bewertung: von der Idee zur App.', path: '/', body: homePage(story), calm: false }));
await write('/app/', page({ title: 'Die App', description: 'Vorschau auf Hexadrive.', path: '/app/', body: appPage(shots) }));
await write('/team/', page({ title: 'Team', description: 'Das Team hinter Hexadrive.', path: '/team/', body: teamPage(team, photos) }));

const groups = [];
for (const d of docs) {
  let g = groups.find((x) => x.section === d.section);
  if (!g) groups.push((g = { section: d.section, items: [] }));
  g.items.push(d);
}
for (const [i, doc] of docs.entries()) {
  const toc = doc.headings.filter((h) => h.level === 2 || h.level === 3);
  await write(`/docs/${doc.slug}`, page({ title: doc.title, description: doc.description, path: doc.url, body: docsPage({ doc, groups, toc, prev: docs[i - 1], next: docs[i + 1] }), scripts: ['/js/docs.js'] }));
}
await write('/docs/', page({ title: 'Dokumentation', description: 'Technische Dokumentation von Hexadrive.', path: '/docs/', body: docsPage({ doc: docs[0], groups, toc: docs[0].headings, prev: null, next: docs[1] }), scripts: ['/js/docs.js'] }));

await writeFile(join(dist, 'docs/search.json'), JSON.stringify(docs.map((d) => ({ title: d.title, section: d.section, url: d.url, text: d.text.replace(/[#>*`|]/g, ' ').replace(/\s+/g, ' ').trim() }))));
console.log(`Gebaut: ${docs.length} Doku-Seiten, ${team.length} Personen, ${shots.length} App-Bilder`);
