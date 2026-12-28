// Day / night mode.
// Loaded in the <head> without "defer", so the page never flashes in the wrong colours.
// Day is the default; the visitor's choice is remembered on this device.
(() => {
  const KEY = 'escld-theme';
  const root = document.documentElement;
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };

  const apply = (theme) => {
    root.dataset.theme = theme === 'night' ? 'night' : 'day';
    document.querySelectorAll('.theme-toggle').forEach((button) => {
      button.setAttribute('aria-checked', String(root.dataset.theme === 'night'));
    });
  };

  apply(read());
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    document.querySelectorAll('.theme-toggle').forEach((button) => button.addEventListener('click', () => {
      const next = root.dataset.theme === 'night' ? 'day' : 'night';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    }));
  });
  // Keep other open tabs, and pages restored with the Back button, in step.
  window.addEventListener('storage', (event) => { if (event.key === KEY) apply(event.newValue); });
  window.addEventListener('pageshow', (event) => { if (event.persisted) apply(read()); });
})();
