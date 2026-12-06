(function () {
  var LANGS = ['kk', 'ru', 'en'];
  var PLACEHOLDER = '\u27E6';
  var nodes = document.querySelectorAll('[data-i18n]');
  var en = { title: document.title };
  var descEl = document.querySelector('meta[name="description"]');
  en.desc = descEl.getAttribute('content');
  nodes.forEach(function (n) { en[n.getAttribute('data-i18n')] = n.textContent; });
  I18N.en = en;

  function initial() {
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem('lang'); if (LANGS.indexOf(s) > -1) return s; } catch (e) {}
    var n = (navigator.language || 'en').slice(0, 2);
    return LANGS.indexOf(n) > -1 ? n : 'en';
  }

  function apply(lang) {
    var d = I18N[lang];
    document.documentElement.lang = lang;
    document.title = d.title;
    descEl.setAttribute('content', d.desc);
    nodes.forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      n.textContent = d[k] !== undefined ? d[k] : en[k];
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    document.querySelector('.langs').setAttribute('aria-label', { kk: 'Тіл', ru: 'Язык', en: 'Language' }[lang]);
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  function setupLinks() {
    document.querySelectorAll('[data-config]').forEach(function (a) {
      var kind = a.getAttribute('data-config');
      var v = CONFIG[kind];
      if (!v || v.indexOf(PLACEHOLDER) > -1) {
        if (kind === 'repo') a.hidden = true;
        return;
      }
      var isMail = kind === 'email';
      a.setAttribute('href', isMail ? 'mailto:' + v : v);
      if (isMail) a.textContent = v; else a.setAttribute('rel', 'noopener');
    });
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
  });
  setupLinks();
  apply(initial());
})();
