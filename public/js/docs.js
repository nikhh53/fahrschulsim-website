// Suche in der Dokumentation: filtert search.json im Browser, nichts verlässt die Seite.
(function () {
  var box = document.getElementById('search');
  var q = document.getElementById('q');
  var list = document.getElementById('results');
  if (!box || !q || !list) return;
  var index = null;
  box.hidden = false;

  function load() {
    if (index) return Promise.resolve(index);
    return fetch('/docs/search.json').then(function (r) { return r.json(); }).then(function (d) { index = d; return d; });
  }

  function show(items, term) {
    list.textContent = '';
    items.slice(0, 6).forEach(function (d) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = d.url;
      var b = document.createElement('b');
      b.textContent = d.title;
      var s = document.createElement('small');
      var at = d.text.toLowerCase().indexOf(term);
      s.textContent = d.section + (at > -1 ? ' · …' + d.text.slice(Math.max(0, at - 20), at + 60) + '…' : '');
      a.appendChild(b); a.appendChild(s); li.appendChild(a); list.appendChild(li);
    });
    if (!items.length) {
      var none = document.createElement('li');
      none.className = 'none';
      none.textContent = 'Nichts gefunden';
      list.appendChild(none);
    }
    list.hidden = false;
  }

  q.addEventListener('input', function () {
    var term = q.value.trim().toLowerCase();
    if (term.length < 2) { list.hidden = true; return; }
    load().then(function (docs) {
      show(docs.filter(function (d) { return (d.title + ' ' + d.text).toLowerCase().indexOf(term) > -1; }), term);
    });
  });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) list.hidden = true; });
  q.addEventListener('keydown', function (e) { if (e.key === 'Escape') { list.hidden = true; q.blur(); } });
})();
