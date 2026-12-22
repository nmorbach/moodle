/* Lectura AJ Vierci: aparición suave, barra de lectura y contador del autoevaluador. */
(function () {
  function run() {
    var rs = document.querySelectorAll('.ajv-r');
    if (!rs.length) return;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
      rs.forEach(function (r) {
        r.classList.add('is-anim');
        Array.prototype.forEach.call(r.children, function (c, i) {
          c.style.transitionDelay = Math.min(i, 4) * 40 + 'ms';
          io.observe(c);
        });
      });
    }
    document.querySelectorAll('.ajv-r-check').forEach(function (box) {
      var ds = box.querySelectorAll('details');
      var out = document.createElement('p');
      out.className = 'ajv-r-score';
      box.insertAdjacentElement('afterend', out);
      var seen = new Set();
      function upd() {
        out.innerHTML = seen.size === ds.length
          ? '<b>¡Listo!</b> Revisaste las ' + ds.length + ' situaciones.'
          : 'Revisaste <b>' + seen.size + '</b> de ' + ds.length;
      }
      ds.forEach(function (d, i) { d.addEventListener('toggle', function () { if (d.open) { seen.add(i); upd(); } }); });
      upd();
    });
    if (document.body.classList.contains('path-mod-book')) {
      var bar = document.createElement('div');
      bar.id = 'ajv-readbar';
      document.body.appendChild(bar);
      var tick = false;
      function prog() {
        var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
        var drawer = document.querySelector('#page.drawers');
        var y = window.scrollY, m = max;
        if (drawer && drawer.scrollHeight > drawer.clientHeight + 4) { y = drawer.scrollTop; m = drawer.scrollHeight - drawer.clientHeight; }
        bar.style.width = (m > 0 ? Math.min(100, y / m * 100) : 0) + '%';
        tick = false;
      }
      var onS = function () { if (!tick) { tick = true; requestAnimationFrame(prog); } };
      window.addEventListener('scroll', onS, { passive: true });
      var pg = document.querySelector('#page.drawers');
      if (pg) pg.addEventListener('scroll', onS, { passive: true });
      prog();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
