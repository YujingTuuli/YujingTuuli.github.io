// Language toggle. The initial language is set by an inline script in <head>
// (?lang=zh|en → saved choice → browser language), so there is no flash.
(function () {
  var root = document.documentElement;
  function setLang(l) {
    root.setAttribute('data-lang', l);
    root.lang = l === 'zh' ? 'zh-CN' : 'en';
    var t = root.getAttribute('data-title-' + l);
    if (t) document.title = t;
    try { localStorage.setItem('lang', l); } catch (e) {}
    if (location.search.indexOf('lang=') !== -1 && window.history && history.replaceState) {
      var u = new URL(location.href);
      u.searchParams.set('lang', l);
      history.replaceState(null, '', u);
    }
  }
  var btn = document.querySelector('.lang-toggle');
  if (btn) btn.addEventListener('click', function () {
    setLang(root.getAttribute('data-lang') === 'zh' ? 'en' : 'zh');
  });
})();
