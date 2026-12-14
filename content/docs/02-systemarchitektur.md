---
title: Systemarchitektur
section: Einstieg
description: Die Bausteine des Simulators und wie sie zusammenarbeiten.
---

## Bausteine

| Baustein | Aufgabe | Verantwortlich |
| --- | --- | --- |
| Simulation | Straße, Fahrzeug, Verkehr, Wetter und Tageszeit darstellen | offen |
| Fehlertraining | Übungssituationen bereitstellen und Fehler erkennen | offen |
| Tracking | Kamerabild lesen und Kopfwinkel berechnen | offen |
| Bewertung | Fahrverhalten und Blicke gegen die Situation prüfen | offen |
| Fahrschüler-Datenbank | Nummer, Name und Ergebnisse der Fahrten speichern | offen |
| Menü und Auswertung | Auswahl vor der Fahrt, Ergebnis danach | offen |

## Datenfluss

Die Simulation meldet laufend, was passiert: Geschwindigkeit, Abstand, Spurlage und die aktuelle Fahrsituation, zum Beispiel Spurwechsel oder Abbiegen. Das Tracking liefert mehrmals pro Sekunde den Kopfwinkel. Die Bewertung verbindet beides, erkennt Fehler und speichert sie unter der Nummer des Fahrschülers. Die Auswertung liest diese Daten wieder aus.

> Offen: Programmiersprache und Kamera-Bibliothek. Das Team trägt die Entscheidung hier ein.
