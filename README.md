# BFKVDM Simulator: Website

Vorschau der App und Technische Dokumentation des BFKVDM Simulators, eines Fahrschulsimulators mit Headtracking und Bewertung.

```
npm run build   # baut die Seite nach dist/
npm start       # baut nichts, dient dist/ auf http://127.0.0.1:4100
npm run check   # Syntaxprüfung und Build
npm test        # Tests
```

Node 22 reicht, es gibt keine Abhängigkeiten.

## Mitschreiben

- **Doku:** Markdown-Datei in `content/docs` anlegen oder ändern. Kopf der Datei: `title`, `section`, `description`. Die Reihenfolge ergibt sich aus dem Dateinamen (`05-…md`).
- **Team:** `content/team.json` bearbeiten, Foto als `public/img/team/<slug>.jpg` ablegen.
- **App-Bilder:** Bild nach `public/img/app/` legen und in `content/app.json` unter `file` eintragen.
- Änderungen immer als Pull Request gegen `main`.

Deployment: siehe `docs/DEPLOY.md`.

Schriften: Plus Jakarta Sans und JetBrains Mono (SIL Open Font License), lokal eingebunden.
