---
title: Kopfwinkel berechnen
section: Headtracking
description: Welche Winkel gemessen werden und wie sie geglättet werden.
---

## Winkel

Für den Schulterblick zählt vor allem die Drehung zur Seite, in der Fachsprache Gieren (englisch yaw). Null Grad heißt geradeaus, negative Werte bedeuten links, positive rechts.

| Winkel | Bewegung | Genutzt für |
| --- | --- | --- |
| yaw | Kopf nach links oder rechts drehen | Spiegel- und Schulterblick |
| pitch | Kopf nach oben oder unten neigen | Blick auf Armaturen |

## Glättung

Das Kamerabild schwankt leicht. Damit der Winkel nicht zittert, wird der Wert über wenige Bilder gemittelt.

```js
// Beispiel: einfacher gleitender Mittelwert
smoothed = smoothed + (measured - smoothed) * 0.2;
```

> Beispielwert: Faktor 0,2. Je kleiner, desto ruhiger, aber auch desto träger.
