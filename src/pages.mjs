import { esc } from './markdown.mjs';
import { SITE } from './layout.mjs';

const initials = (name) => name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

export function avatar(member, photo) {
  return photo
    ? `<img class="av" src="${photo}" alt="${esc(member.name)}" width="64" height="64" loading="lazy">`
    : `<div class="av" aria-hidden="true">${initials(member.name)}</div>`;
}

function personCard(member, photo) {
  return `<li class="person">${avatar(member, photo)}<div><em>${esc(member.role)}</em><b>${esc(member.name)}</b><small>${esc(member.text)}</small></div></li>`;
}

export function teamSection(team, photos, heading = 'Das Team', sub = 'Sechs Personen, ein Simulator.', h = 'h2') {
  return `<section class="sec in" id="team"><${h}${h === 'h1' ? ' class="page-h"' : ''}>${heading}</${h}><p class="sub">${sub}</p><ul class="team">${team
    .map((m) => personCard(m, photos[m.slug]))
    .join('')}</ul></section>`;
}

function storySection(story) {
  const steps = story
    .map((st) => {
      const [first, second] = st.srcs;
      const pic = (src, cls = '') => `<img${cls} src="${src}" alt="${esc(st.title)}" loading="lazy">`;
      let media = `<div class="ph" role="img" aria-label="Foto folgt">Foto folgt</div>`;
      if (second) media = `<div class="pair">${pic(first, ' class="l"')}${pic(second, ' class="r"')}</div>`;
      else if (first) media = pic(first);
      return `<li class="step"><div class="step-t"><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></div>${media}</li>`;
    })
    .join('');
  return `<section class="sec in story"><h2>Von der Idee zur App</h2><p class="sub">So ist Hexadrive entstanden.</p><ol class="steps">${steps}</ol></section>`;
}

export function homePage(story) {
  return `<section class="in hero">
  <div class="intro">
    <h1>Übe die Fehler. <span class="g">Fahr sicher.</span></h1>
    <p class="lead">Hexadrive ist ein Fahrschulsimulator mit Lenkrad und Pedalen. Du übst gezielt die Situationen, in denen viele Fahrschüler Fehler machen, und siehst nach jeder Fahrt, woran du arbeiten solltest.</p>
    <div class="btns"><a class="btn" href="/app/">App ansehen</a><a class="btn s" href="/docs/">Technische Dokumentation</a></div>
  </div>
</section>
<section class="sec in feats"><h2>Was die App kann</h2><p class="sub">Fahren üben, Fehler erkennen, gezielt besser werden.</p>
  <div class="feat-grid">
    <article class="feat big"><svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="14" width="38" height="25" rx="5"/><circle cx="24" cy="26.5" r="7.5"/><path d="M17 14l3-5h8l3 5"/></svg><h3>Fahrsimulation</h3><p>Du fährst aus der Fahrersicht, mit Lenkrad, Pedalen, Verkehr und wechselndem Wetter und Tageszeit.</p></article>
    <article class="feat"><svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40h32M8 40L38 14"/><path d="M18 40a10 10 0 0 0-3.3-7.4"/></svg><h3>Gezieltes Fehlertraining</h3><p>Du wählst eine Situation, in der oft Fehler passieren, und übst sie so lange, bis sie sitzt.</p></article>
    <article class="feat"><svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><path d="M17 42L21 6M31 42L27 6"/><path d="M24 10v6M24 22v6M24 34v6"/></svg><h3>Blickkontrolle per Kamera</h3><p>Eine Kamera erkennt die Kopfdrehung. So zählen auch Spiegelblick und Schulterblick, ohne dass ein Fahrlehrer danebensitzt.</p></article>
    <article class="feat big"><svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><path d="M7 41V7M7 41h35"/><path d="M13 32l9-9 6 6 12-14"/></svg><h3>Auswertung und Fortschritt</h3><p>Jeder Fahrschüler hat eine Nummer. Nach jeder Fahrt siehst du deine Fehler und über mehrere Fahrten, ob du besser wirst.</p></article>
  </div>
</section>
${storySection(story)}`;
}

export function appPage(shots) {
  const cards = shots
    .map((s) => {
      const media = s.src
        ? `<img src="${s.src}" alt="${esc(s.title)}" loading="lazy">`
        : `<div class="ph" role="img" aria-label="Bild folgt">Bild folgt</div>`;
      return `<figure class="shot">${media}<figcaption><b>${esc(s.title)}</b>${esc(s.text)}</figcaption></figure>`;
    })
    .join('');
  return `<section class="in sec"><div class="tag"><b></b>Vorschau</div><h1 class="page-h">Die App</h1><p class="sub">So sieht der Simulator aus. Die Bilder kommen aus der laufenden App.</p><div class="shots">${cards}</div></section>`;
}

export function teamPage(team, photos) {
  return teamSection(team, photos, 'Das Team', 'Wer an Hexadrive arbeitet.', 'h1');
}

export function docsPage({ doc, groups, toc, prev, next }) {
  const side = groups
    .map(
      (g) =>
        `<b>${esc(g.section)}</b>` +
        g.items.map((d) => `<a href="${d.url}"${d.slug === doc.slug ? ' aria-current="page"' : ''}>${esc(d.title)}</a>`).join('')
    )
    .join('');
  const tocHtml = toc.length
    ? `<aside class="toc"><b>Auf dieser Seite</b>${toc.map((h) => `<a href="#${h.id}" class="l${h.level}">${esc(h.text)}</a>`).join('')}</aside>`
    : '<aside class="toc"></aside>';
  const pager =
    `<div class="pager">${prev ? `<a href="${prev.url}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="${next.url}">${esc(next.title)} →</a>` : '<span></span>'}</div>`;
  return `<section class="in sec"><div class="docs">
  <div class="dtop"><div class="search" id="search" hidden><input id="q" type="search" placeholder="Suchen in der Dokumentation …" aria-label="Dokumentation durchsuchen" autocomplete="off"><ul id="results" class="results" hidden></ul></div><span>Version ${SITE.version}</span></div>
  <nav class="side" aria-label="Dokumentation">${side}</nav>
  <article class="art-doc"><div class="crumb">${esc(doc.section)}</div><h1>${esc(doc.title)}</h1>${doc.html}${pager}</article>
  ${tocHtml}
</div></section>`;
}
