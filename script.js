document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(theme) {
    if (theme === 'dark') {
      body.classList.add('dark-mode');
      toggle.textContent = '🌙';
      toggle.setAttribute('aria-label', 'Switch to light mode');
    } else {
      body.classList.remove('dark-mode');
      toggle.textContent = '☀️';
      toggle.setAttribute('aria-label', 'Switch to dark mode');
    }
  }

  const saved = localStorage.getItem('theme');
  const initial = saved || (prefersDark && prefersDark.matches ? 'dark' : 'light');
  applyTheme(initial);

  toggle.addEventListener('click', () => {
    const current = body.classList.contains('dark-mode') ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  // If user hasn't explicitly chosen, respond to system preference changes
  if (prefersDark && typeof prefersDark.addEventListener === 'function') {
    prefersDark.addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  } else if (prefersDark && typeof prefersDark.addListener === 'function') {
    prefersDark.addListener((e) => {
      if (!localStorage.getItem('theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }
});