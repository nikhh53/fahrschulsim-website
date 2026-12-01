---
title: Überblick
section: Einstieg
description: Was der BFKVDM Simulator ist und wie die Dokumentation aufgebaut ist.
---

## Worum es geht

Der BFKVDM Simulator ist ein Fahrschulsimulator mit Headtracking. Eine Kamera erkennt, wohin der Fahrer schaut. Die App prüft Spiegelblick und Schulterblick und bewertet jede Fahrt.

> Diese Dokumentation ist ein Entwurf. Das Team trägt die Details ein, sobald sie feststehen. Alle Zahlenwerte sind Beispielwerte.

## Ablauf in vier Schritten

1. Die Kamera liefert ein Bild des Fahrers.
2. Aus dem Bild wird der Kopfwinkel berechnet.
3. Die Bewertung vergleicht den Kopfwinkel mit der Fahrsituation.
4. Nach der Fahrt zeigt die Auswertung, was gezählt hat und was fehlte.

## Aufbau dieser Dokumentation

| Bereich | Inhalt |
| --- | --- |
| Einstieg | Überblick und Systemarchitektur |
| Headtracking | Kamera, Kalibrierung und Kopfwinkel |
| Bewertung | Schulterblick-Regeln und Punktevergabe |
| Betrieb | Installation und Testfahrten |

## Mitschreiben

Jede Seite ist eine Markdown-Datei im Ordner `content/docs`. Änderungen laufen über einen Pull Request, so kann das ganze Team mitschreiben.
