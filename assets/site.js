(() => {
  const themeButton = document.querySelector('.theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeButton) {
    const applyTheme = (theme, persist = true) => {
      const isDark = theme === 'dark';
      document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
      themeButton.setAttribute('aria-pressed', String(isDark));
      themeButton.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
      themeButton.querySelector('.theme-icon').textContent = isDark ? '☀' : '☾';
      if (themeMeta) themeMeta.content = isDark ? '#111820' : '#F7F4EE';
      if (persist) {
        try { localStorage.setItem('kanav-theme', isDark ? 'dark' : 'light'); } catch {}
      }
    };

    applyTheme(document.documentElement.dataset.theme || 'light', false);
    themeButton.addEventListener('click', () => {
      applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  }

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();
