// Hintergrund: oben das Spiegelbild, beim Scrollen wird es weicher und blendet in den Sonnenaufgang über.
// Die Werte laufen mit Verzögerung hinterher und folgen einer S-Kurve, so wirkt die Überblendung weich.
// Seiten mit viel Text (data-bg="calm") zeigen gleich das zweite Bild, leicht weich.
(function () {
  var root = document.documentElement;
  // Ruhige Seiten stehen schon im CSS (body[data-bg=calm]); ein Skript würde sie erst nach dem ersten Bild ändern.
  if (document.body.getAttribute('data-bg') === 'calm') return;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FOLLOW = 0.07;
  var cur = { s: 0, x: 0 };
  var running = false;
  var clamp = function (v) { return Math.min(1, Math.max(0, v)); };
  var smooth = function (v) { v = clamp(v); return v * v * v * (v * (v * 6 - 15) + 10); };

  function target() {
    if (still) return { s: 0.55, x: 0 };
    var p = window.scrollY / Math.max(window.innerHeight, 1);
    return { s: smooth(p / 1.1), x: smooth((p - 0.1) / 1.1) };
  }
  function apply() {
    root.style.setProperty('--s', cur.s.toFixed(3));
    root.style.setProperty('--x', cur.x.toFixed(3));
  }
  function step() {
    var t = target();
    var k = still ? 1 : FOLLOW;
    cur.s += (t.s - cur.s) * k;
    cur.x += (t.x - cur.x) * k;
    apply();
    if (Math.abs(t.s - cur.s) > 0.002 || Math.abs(t.x - cur.x) > 0.002) {
      requestAnimationFrame(step);
    } else {
      cur = t;
      apply();
      running = false;
    }
  }
  function schedule() {
    if (!running) { running = true; requestAnimationFrame(step); }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  cur = target();
  apply();
})();
