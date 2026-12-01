import { esc } from './markdown.mjs';

// Wird vom Build gesetzt: Hash der Dateien, damit Browser und Cloudflare nach einem Update nie altes CSS zeigen.
export const assets = { v: '' };
const a = (url) => (assets.v ? `${url}?v=${assets.v}` : url);

export const SITE = {
  name: 'Hexadrive',
  tagline: 'Fahrschulsimulator mit Headtracking',
  version: '0.1',
};

const NAV = [
  ['/', 'Start'],
  ['/app/', 'Die App'],
  ['/docs/', 'Dokumentation'],
  ['/team/', 'Team'],
];

export function page({ title, description, path, body, scripts = [], calm = true }) {
  const full = path === '/' ? SITE.name : `${title} · ${SITE.name}`;
  const nav = NAV.map(([href, label]) => {
    const on = href === '/' ? path === '/' : path.startsWith(href);
    return `<li><a href="${href}"${on ? ' aria-current="page"' : ''}>${label}</a></li>`;
  }).join('');
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<meta name="color-scheme" content="light">
<link rel="icon" type="image/png" href="${a('/img/favicon.png')}">
<link rel="preload" href="/fonts/PlusJakartaSans-400.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="/fonts/PlusJakartaSans-800.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="/img/bg-${calm ? 'sonne' : 'spiegel'}-lg.webp" as="image" media="(min-width:901px)">
<link rel="preload" href="/img/bg-${calm ? 'sonne' : 'spiegel'}-sm.webp" as="image" media="(max-width:900px)">
<link rel="stylesheet" href="${a('/css/site.css')}">
</head>
<body${calm ? ' data-bg="calm"' : ''}>
<div class="bg" aria-hidden="true"><div class="bg-img a"></div><div class="bg-img b"></div><div class="bg-wash"></div></div>
<header class="in nav${calm ? '' : ' big'}">
  <a class="logo" href="/" aria-label="${SITE.name}, Startseite"><img class="brand" src="${a('/img/hexadrive-logo.png')}" width="642" height="263" alt="${SITE.name}"></a>
  <nav aria-label="Hauptmenü"><ul>${nav}</ul></nav>
</header>
<main>
${body}
</main>
<footer class="in foot">
  <span>${SITE.name} · Schulprojekt Umschulung</span>
  <span>Version ${SITE.version} · Entwurf</span>
</footer>
<script src="${a('/js/bg.js')}" defer></script>
${scripts.map((s) => `<script src="${a(s)}" defer></script>`).join('\n')}
</body>
</html>
`;
}
