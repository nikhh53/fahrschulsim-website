// Fahransicht von oben: Kopf dreht zu Maus oder Finger, das Blickfeld folgt, ab 45° zählt ein Schulterblick.
(function () {
  var cv = document.getElementById('hero');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var yawEl = document.getElementById('yaw');
  var badge = document.getElementById('badge');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, yaw = 0, target = 0, last = -1e9, dash = 0;

  function size() {
    var r = cv.getBoundingClientRect();
    W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr;
  }
  size();
  if (window.ResizeObserver) new ResizeObserver(size).observe(cv); else window.addEventListener('resize', size);

  function move(e) {
    var r = cv.getBoundingClientRect();
    target = Math.max(-100, Math.min(100, ((e.clientX - r.left) / r.width - 0.5) * 200));
    last = performance.now();
  }
  cv.addEventListener('pointermove', move);
  cv.addEventListener('pointerdown', move);
  cv.addEventListener('pointerleave', function () { last = -1e9; });

  var css = getComputedStyle(cv);
  function col(name) { return css.getPropertyValue(name).trim(); }

  function frame(t) {
    if (performance.now() - last > 2500) target = calm ? 30 : Math.sin(t / 1700) * 72;
    yaw += (target - yaw) * 0.09;
    dash = (dash + 1.4) % 40;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var u = Math.min(W, H) / 260, mx = W / 2, my = H * 0.62;
    var car = col('--c-car'), cone = col('--c-cone'), acc = col('--c-acc'), grid = col('--c-grid'), road = col('--c-road');

    ctx.fillStyle = road;
    ctx.fillRect(mx - 62 * u, 0, 124 * u, H);
    ctx.strokeStyle = grid; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(mx - 62 * u, 0); ctx.lineTo(mx - 62 * u, H); ctx.moveTo(mx + 62 * u, 0); ctx.lineTo(mx + 62 * u, H); ctx.stroke();
    ctx.setLineDash([16 * u, 24 * u]); ctx.lineDashOffset = -dash * u;
    ctx.beginPath(); ctx.moveTo(mx, 0); ctx.lineTo(mx, H); ctx.stroke(); ctx.setLineDash([]);

    var hx = mx - 13 * u, hy = my - 14 * u, ang = ((-90 + yaw) * Math.PI) / 180, half = (32 * Math.PI) / 180, R = Math.max(W, H) * 0.9;
    var hit = Math.abs(yaw) >= 45;
    var g = ctx.createRadialGradient(hx, hy, 0, hx, hy, R * 0.55);
    g.addColorStop(0, cone); g.addColorStop(1, 'transparent');
    ctx.globalAlpha = hit ? 0.5 : 0.34; ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.arc(hx, hy, R, ang - half, ang + half); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = acc; ctx.globalAlpha = 0.55; ctx.setLineDash([5, 7]); ctx.lineWidth = 1.5;
    [-45, 45].forEach(function (d) {
      var a = ((-90 + d) * Math.PI) / 180;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(a) * R * 0.5, hy + Math.sin(a) * R * 0.5); ctx.stroke();
    });
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    ctx.fillStyle = car; ctx.globalAlpha = 0.92;
    ctx.beginPath(); ctx.roundRect(mx - 30 * u, my - 62 * u, 60 * u, 128 * u, 16 * u); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = acc; ctx.fillRect(mx - 38 * u, my - 30 * u, 7 * u, 12 * u); ctx.fillRect(mx + 31 * u, my - 30 * u, 7 * u, 12 * u);

    ctx.save(); ctx.translate(hx, hy); ctx.rotate((yaw * Math.PI) / 180);
    ctx.fillStyle = hit ? acc : cone; ctx.beginPath(); ctx.arc(0, 0, 9 * u, 0, 7); ctx.fill();
    ctx.fillStyle = car; ctx.beginPath(); ctx.moveTo(0, -13 * u); ctx.lineTo(-4 * u, -8 * u); ctx.lineTo(4 * u, -8 * u); ctx.closePath(); ctx.fill();
    ctx.restore();

    yawEl.textContent = (yaw < -1 ? '← ' : yaw > 1 ? '→ ' : '') + Math.round(Math.abs(yaw)) + '°';
    badge.textContent = hit ? 'Schulterblick erkannt' : 'Kein Schulterblick';
    badge.className = 'badge' + (hit ? ' on' : '');
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
