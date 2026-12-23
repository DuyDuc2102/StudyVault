(function () {
  try {
    var stored = localStorage.getItem('sv.theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = stored === 'dark' || stored === 'light' ? stored : prefersDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.style.colorScheme = resolved;
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
  try {
    var lang = localStorage.getItem('sv.lang');
    if (lang === 'en' || lang === 'vi') {
      document.documentElement.setAttribute('lang', lang);
    }
  } catch (e) {
    // ignore
  }
})();
