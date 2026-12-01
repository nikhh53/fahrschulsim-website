# Regeln für KI-Unterstützung bei Hexadrive (Website)

Schulprojekt von Niks Umschulungsklasse, nicht Teil von NQ Development. Die Seite läuft aber auf Niks NQ-Server, deshalb
gelten dieselben Arbeitsregeln wie in `NQDevelopment/nq_bot`:

- Entwicklung nur im Repository, Änderungen per Pull Request gegen `main`.
- Auf dem Server wird nichts direkt bearbeitet. Deployment macht Nik von Hand nach `docs/DEPLOY.md`, nie Claude.
- Nach Änderungen mindestens `npm run check` und `npm test` ausführen.
- Keine neuen Abhängigkeiten und keine laufenden Kosten ohne Absprache. Es gibt bewusst keine npm-Pakete: Build, Markdown und Server sind eigene kleine Skripte.

Eigene Regeln:

- Reine statische Seite: App-Vorschau und Technische Dokumentation, kein Login, keine Datenbank, keine Cookies, keine Tracker.
- Schriften und Bilder liegen im Repo (`public/`), nichts wird von fremden Servern geladen (Datenschutz). Strenge CSP in `nginx.conf`: kein Inline-Skript, kein Inline-Style.
- Doku sind Markdown-Dateien in `content/docs` (Kopf mit `title`, `section`, `description`, Reihenfolge nach Dateiname). Zahlenwerte, die noch nicht feststehen, stehen als „Beispielwerte“ da. Nichts erfinden, was das Team nicht entschieden hat.
- Team in `content/team.json`, Fotos als `public/img/team/<slug>.jpg` (oder png/webp), App-Bilder in `public/img/app/` und `content/app.json`.
- Design: dunkel mit den Logo-Farben Türkis und Koralle, Glasflächen über dem Fahrerbild (`public/css/site.css`). Das Logo (`public/img/hexadrive-logo.png`) hat weiße Schrift und braucht dunklen Grund. Texte auf Deutsch. Alles muss am Handy gut aussehen.
- Browser-Skripte nur `public/js/hero.js`, `public/js/docs.js` und `public/js/bg.js`; Texte aus Daten nie als HTML einfügen (`textContent`).
