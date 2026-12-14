---
title: Blickkontrolle
section: Bewertung
description: Wann ein Schulterblick zählt, als Teil der Blickkontrolle.
---

## Regel

Die Blickkontrolle ist eine der Bewertungen im Simulator. Hier ist beschrieben, wann ein Schulterblick zählt.

Ein Schulterblick zählt, wenn der Kopf die Mittelachse deutlich verlässt und die Blickrichtung kurz gehalten wird, bevor das Auto die Spur wechselt oder abbiegt.

## Schwellenwerte

| Wert | Beispiel | Bedeutung |
| --- | --- | --- |
| yawMin | 45° | Mindestdrehung zur Seite |
| holdMs | 400 ms | Mindestdauer des Blicks |
| window | 3 s | Zeitfenster vor dem Abbiegen |

## Beispielcode

```js
if (Math.abs(yaw) >= YAW_MIN && holdMs >= HOLD_MS) {
  markShoulderCheck(side);
}
```

> Beispielwerte. Die Schwellen legt das Team nach den Testfahrten fest.
