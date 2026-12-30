// Mesure d'audience sans cookie, la même que sur les autres sites du groupe : aucune adresse IP, aucun identifiant.
// La clé est publique : elle permet d'écrire dans cette table, jamais de la lire.
(function () {
var K = 'sb_publishable_4zCbtqInjsoQwMMl7KD-Ew_CbyvSYq6', EP = 'https://ibwtnvvudnmkiwtavwpe.supabase.co/rest/v1/evenements_sites', S = 'ovro';
(function () {
  var ua = navigator.userAgent || '';
  if (navigator.webdriver || /bot|crawl|spider|slurp|preview|lighthouse|headless/i.test(ua)) return;
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) return;
  var app = /Mobi|Android|iPhone|iPad/i.test(ua) ? 'mobile' : 'ordinateur';
  var org = null;
  try { if (document.referrer) { var h = new URL(document.referrer).hostname; if (h && h !== location.hostname) org = h.slice(0, 120); } } catch (e) {}
  function send(type, cible) {
    try {
      fetch(EP, { method: 'POST', keepalive: true,
        headers: { 'Content-Type': 'application/json', apikey: K, Authorization: 'Bearer ' + K, Prefer: 'return=minimal' },
        body: JSON.stringify({ site: S, type: type, page: location.pathname.slice(0, 300), cible: cible ? String(cible).slice(0, 300) : null, origine: org, appareil: app })
      }).catch(function () {});
    } catch (e) {}
  }
  window.mesure = send;
  send('vue');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-mesure],a[href]');
    if (!a) return;
    var m = a.getAttribute('data-mesure'); if (m) return send('clic', m);
    var href = a.getAttribute('href') || '';
    if (/^mailto:/i.test(href)) return send('clic', 'email');
    if (/^tel:/i.test(href)) return send('clic', 'telephone');
    if (/^https?:/i.test(href) && a.hostname !== location.hostname) return send('clic', 'sortie:' + a.hostname);
    if (href && !/^#/.test(href)) { try { var u = new URL(href, location.href); if (u.hostname === location.hostname && u.pathname !== location.pathname) return send('clic', 'lien:' + u.pathname); } catch (e) {} }
  }, true);
  // Profondeur de lecture : un événement par palier atteint (25, 50, 75, 100 %), une seule fois par page vue.
  var paliers = [25, 50, 75, 100], vus = {};
  function lecture() {
    var d = document.documentElement, h = d.scrollHeight - window.innerHeight;
    var pc = h <= 0 ? 100 : Math.round((window.scrollY / h) * 100);
    paliers.forEach(function (p) { if (pc >= p && !vus[p]) { vus[p] = 1; send('clic', 'lecture:' + p); } });
  }
  window.addEventListener('scroll', function () { clearTimeout(lecture.t); lecture.t = setTimeout(lecture, 250); }, { passive: true });
  // Sections atteintes : la section (id) passe vraiment à l'écran.
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { send('clic', 'section:' + en.target.id); io.unobserve(en.target); } });
    }, { threshold: 0.4 });
    document.querySelectorAll('main section[id], body > section[id], section[id]').forEach(function (s) { if (s.id) io.observe(s); });
  }
})();
})();
