// Hintergrundbild: oben scharf, beim Scrollen weicher und heller, damit Texte lesbar bleiben.
(function () {
  var root = document.documentElement;
  var min = parseFloat(document.body.getAttribute('data-bg-min')) || 0;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var queued = false;

  function update() {
    queued = false;
    var range = Math.max(window.innerHeight * 0.8, 1);
    var s = Math.min(1, Math.max(min, window.scrollY / range));
    root.style.setProperty('--s', calm ? Math.max(min, 0.4) : s.toFixed(3));
  }
  function schedule() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
})();
