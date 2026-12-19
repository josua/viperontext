(() => {
  'use strict';
  const root = document.documentElement;
  const select = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const preferencesKey = 'viperontext-videoprojector-study';
  let preferences = {};
  try { preferences = JSON.parse(localStorage.getItem(preferencesKey) || '{}') || {}; } catch { /* Optional local preferences. */ }
  const savePreferences = () => {
    try { localStorage.setItem(preferencesKey, JSON.stringify(preferences)); } catch { /* Browsing works without storage. */ }
  };
  const themeToggle = select('#theme-toggle');
  const applyTheme = theme => {
    root.dataset.theme = theme;
    themeToggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    select('meta[name="theme-color"]').content = theme === 'dark' ? '#171b20' : '#f3f2ed';
  };
  applyTheme(preferences.theme === 'dark' ? 'dark' : 'light');
  themeToggle.addEventListener('click', () => {
    preferences.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(preferences.theme);
    savePreferences();
  });
  const surfaces = all('button[data-surface]');
  const applySurface = value => {
    root.dataset.surface = value;
    surfaces.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.surface === value)));
  };
  applySurface(['paper', 'graphite', 'grid'].includes(preferences.surface) ? preferences.surface : 'paper');
  surfaces.forEach(button => button.addEventListener('click', () => {
    preferences.surface = button.dataset.surface;
    applySurface(preferences.surface);
    savePreferences();
  }));

  const views = all('[data-view]');
  const referenceImage = select('#reference-image');
  const referenceInspect = select('#reference-inspect');
  let currentView = views.findIndex(button => button.getAttribute('aria-pressed') === 'true');
  const setView = (index, focus = false) => {
    currentView = (index + views.length) % views.length;
    const active = views[currentView];
    const number = String(currentView + 1).padStart(2, '0');
    const caption = `Reference ${number} / ${active.dataset.label} — supplied projector view`;
    views.forEach(button => {
      const selected = button === active;
      button.setAttribute('aria-pressed', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    referenceImage.src = active.dataset.source;
    referenceImage.alt = `Supplied projector reference / ${active.dataset.label}`;
    referenceInspect.dataset.src = active.dataset.source;
    referenceInspect.dataset.caption = caption;
    select('#reference-label').textContent = active.dataset.label;
    select('#orientation-label').textContent = active.dataset.label;
    select('#view-counter').textContent = `${number} of 08`;
    select('#reference-download').href = active.dataset.source;
    root.style.setProperty('--view-angle', `${active.dataset.position}deg`);
    if (focus) active.focus();
  };
  views.forEach((button, index) => button.addEventListener('click', () => setView(index)));
  select('#previous-view').addEventListener('click', () => setView(currentView - 1));
  select('#next-view').addEventListener('click', () => setView(currentView + 1));
  select('.view-selector').addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? views.length - 1 : currentView + (event.key === 'ArrowRight' ? 1 : -1);
    setView(index, true);
  });
  setView(currentView);

  const dialog = select('#image-dialog');
  const image = select('#dialog-image');
  const zoom = select('#capture-zoom');
  const frame = select('#inspector-frame');
  let previousFocus = null;
  all('[data-inspect]').forEach(button => button.addEventListener('click', () => {
    previousFocus = button;
    dialog.classList.remove('is-native');
    zoom.setAttribute('aria-pressed', 'false');
    zoom.textContent = 'Read at 100%';
    image.width = Number(button.dataset.width);
    image.height = Number(button.dataset.height);
    image.src = button.dataset.src;
    image.alt = button.dataset.caption;
    select('#dialog-caption').textContent = button.dataset.caption;
    select('#dialog-download').href = button.dataset.src;
    select('#dialog-download').download = button.dataset.src.split('/').pop();
    frame.scrollTo(0, 0);
    dialog.showModal();
  }));
  zoom.addEventListener('click', () => {
    const nativeSize = dialog.classList.toggle('is-native');
    zoom.setAttribute('aria-pressed', String(nativeSize));
    zoom.textContent = nativeSize ? 'Fit image' : 'Read at 100%';
    frame.scrollTo(0, 0);
  });
  select('#close-image').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => previousFocus?.focus({ preventScroll: true }));
  select('#print-study').addEventListener('click', () => window.print());
})();
