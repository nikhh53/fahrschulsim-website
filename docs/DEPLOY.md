# Deployment

Das macht Nik von Hand auf dem Server, nie eine KI. Die Seite ist statisch: ein nginx-Container, keine Datenbank, keine Secrets, kein Backup nötig.

## Erstes Mal

1. DNS: Eintrag für die gewünschte Subdomain (z. B. `fahrschulsim.nq-development.de`) anlegen, über Cloudflare wie die anderen Dienste.
2. Auf dem Server das Repository klonen:

```
git clone https://github.com/nikhh53/fahrschulsim-website.git ~/fahrschulsim-website
```

3. Starten:

```
cd ~/fahrschulsim-website
docker compose up -d --build
```

Die Seite läuft dann auf `127.0.0.1:4100`. Port 4100 ist auf dem Server noch frei (belegt sind 3200, 3300, 3700, 3800, 3900, 4000).

4. Apache: neuer VirtualHost für die Subdomain, der an `http://127.0.0.1:4100/` weiterreicht (wie bei Renotec oder dem Kanban), danach Apache neu laden.

## Update

```
cd ~/fahrschulsim-website
git pull
docker compose up -d --build
```

## Prüfen

```
curl -I http://127.0.0.1:4100/
```

Erwartet: `200 OK` und ein `Content-Security-Policy`-Header.
