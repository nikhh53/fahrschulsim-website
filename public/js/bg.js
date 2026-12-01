// Hintergrund: oben der Sonnenaufgang, beim Scrollen wird er weicher und blendet ins Spiegelbild über.
// Seiten mit viel Text (data-bg="calm") zeigen gleich das zweite Bild, leicht weich.
(function () {
  var root = document.documentElement;
  var calm = document.body.getAttribute('data-bg') === 'calm';
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var queued = false;
  var clamp = function (v) { return Math.min(1, Math.max(0, v)); };

  function update() {
    queued = false;
    var s, x;
    if (calm || still) {
      s = 0.55; x = calm ? 1 : 0;
    } else {
      var p = window.scrollY / Math.max(window.innerHeight, 1);
      s = clamp(p / 0.9);
      x = clamp((p - 0.2) / 0.7);
    }
    root.style.setProperty('--s', s.toFixed(3));
    root.style.setProperty('--x', x.toFixed(3));
  }
  function schedule() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
})();
