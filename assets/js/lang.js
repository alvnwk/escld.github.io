// Language preference (EN / FR).
// - A click on EN or FR in the language switch is remembered on this device.
// - With a remembered choice, pages open in that language.
// - Without one, visitors whose browser is set to French are sent from the
//   English page to its French version; a French page is never redirected.
// Search engines are not affected.
(() => {
  const KEY = 'escld-lang';
  const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';

  document.querySelectorAll('[data-lang-switch] a[hreflang]').forEach((link) => {
    link.addEventListener('click', () => {
      try { localStorage.setItem(KEY, link.getAttribute('hreflang')); } catch (e) {}
    });
  });

  let pref = null;
  try { pref = localStorage.getItem(KEY); } catch (e) {}
  if (!pref) {
    const browser = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    if (lang === 'en' && browser.startsWith('fr')) pref = 'fr';
  }
  if (pref && pref !== lang) {
    const alt = document.querySelector(`link[rel="alternate"][hreflang="${pref}"]`);
    if (alt) location.replace(new URL(alt.href).pathname + location.search + location.hash);
  }
})();
