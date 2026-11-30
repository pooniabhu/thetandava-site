(function () {
  var d = document, c = window.TANDAVA_CONFIG || {};
  d.documentElement.classList.add('js');

  var t = d.querySelector('.nav-toggle'), n = d.getElementById('site-nav');
  if (t && n) {
    t.addEventListener('click', function () {
      var open = n.classList.toggle('open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      t.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Wire optional contact details from assets/config.js. Anything left blank is hidden.
  d.querySelectorAll('[data-cfg]').forEach(function (el) {
    var k = el.getAttribute('data-cfg'), v = String(c[k] || '').trim();
    if (!v) { el.hidden = true; return; }
    el.hidden = false;
    if (k === 'email') {
      var s = el.getAttribute('data-subject');
      el.href = 'mailto:' + v + (s ? '?subject=' + encodeURIComponent(s) : '');
      var f = el.querySelector('[data-fill]'); if (f) f.textContent = v;
    } else if (k === 'whatsapp') {
      el.href = 'https://wa.me/' + v.replace(/\D/g, '');
    } else {
      el.href = v;
    }
  });

  // Practical details: shown only when filled in assets config.
  d.querySelectorAll('[data-show-if]').forEach(function (el) {
    var v = String(c[el.getAttribute('data-show-if')] || '').trim();
    if (!v) return;
    el.hidden = false;
    var t = el.querySelector('[data-text]'); if (t) t.textContent = v;
  });

  // Fallback notes: shown only when none of the listed keys are configured.
  d.querySelectorAll('[data-fallback]').forEach(function (el) {
    var keys = el.getAttribute('data-fallback').split(' '), any = keys.some(function (k) { return String(c[k] || '').trim(); });
    el.hidden = any;
  });
})();
