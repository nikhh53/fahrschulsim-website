import { esc } from './markdown.mjs';

export const SITE = {
  name: 'BFKVDM Simulator',
  tagline: 'Fahrschulsimulator mit Headtracking',
  version: '0.1',
};

const NAV = [
  ['/', 'Start'],
  ['/app/', 'Die App'],
  ['/docs/', 'Dokumentation'],
  ['/team/', 'Team'],
];

export function page({ title, description, path, body, scripts = [] }) {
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
<link rel="icon" type="image/png" href="/img/favicon.png">
<link rel="stylesheet" href="/css/site.css">
</head>
<body>
<div class="fx" aria-hidden="true"><i></i><i></i><i></i></div>
<header class="in nav">
  <a class="logo" href="/"><img class="mark" src="/img/logo.png" width="36" height="36" alt="">${SITE.name}</a>
  <nav aria-label="Hauptmenü"><ul>${nav}</ul></nav>
</header>
<main>
${body}
</main>
<footer class="in foot">
  <span>${SITE.name} · Schulprojekt Umschulung</span>
  <span>Version ${SITE.version} · Entwurf</span>
</footer>
${scripts.map((s) => `<script src="${s}" defer></script>`).join('\n')}
</body>
</html>
`;
}
