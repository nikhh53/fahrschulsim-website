---
title: Systemarchitektur
section: Einstieg
description: Die Bausteine des Simulators und wie sie zusammenarbeiten.
---

## Bausteine

| Baustein | Aufgabe | Verantwortlich |
| --- | --- | --- |
| Tracking | Kamerabild lesen und Kopfwinkel berechnen | offen |
| Simulation | Straße, Fahrzeug und Verkehr darstellen | offen |
| Bewertung | Blicke gegen Fahrsituationen prüfen | offen |
| Auswertung | Ergebnis nach der Fahrt anzeigen | offen |

## Datenfluss

Das Tracking liefert mehrmals pro Sekunde den aktuellen Kopfwinkel. Die Simulation meldet, in welcher Fahrsituation sich das Fahrzeug befindet, zum Beispiel Spurwechsel oder Abbiegen. Die Bewertung verbindet beides und speichert das Ergebnis für die Auswertung.

> Offen: Programmiersprache, Spiel-Engine und Kamera-Bibliothek. Das Team trägt die Entscheidung hier ein.
