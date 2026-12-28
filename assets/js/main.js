(() => {
  const FR = document.documentElement.lang === 'fr';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? (FR ? 'Fermer le menu' : 'Close menu') : (FR ? 'Ouvrir le menu' : 'Open menu'));
  });
  const year = document.querySelectorAll('[data-year]');
  year.forEach(el => el.textContent = new Date().getFullYear());
  const search = document.querySelector('[data-publication-search]');
  const filter = document.querySelector('[data-publication-filter]');
  const cards = [...document.querySelectorAll('[data-publication]')];
  const empty = document.querySelector('[data-empty-state]');
  function filterPublications() {
    if (!cards.length) return;
    const term = (search?.value || '').trim().toLocaleLowerCase(FR ? 'fr' : 'en');
    const category = filter?.value || 'all';
    let shown = 0;
    cards.forEach(card => {
      const text = card.textContent.toLocaleLowerCase(FR ? 'fr' : 'en');
      const matches = text.includes(term) && (category === 'all' || card.dataset.category === category);
      card.hidden = !matches;
      if (matches) shown++;
    });
    if (empty) empty.style.display = shown ? 'none' : 'block';
  }
  search?.addEventListener('input', filterPublications);
  filter?.addEventListener('change', filterPublications);
  document.querySelectorAll('[data-mailto-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || (FR ? 'Prise de contact – ESCLD' : 'Enquiry – ESCLD')).trim();
    const message = String(data.get('message') || '').trim();
    const body = FR ? `Nom : ${name}\nE-mail : ${email}\n\n${message}` : `Name: ${name}\nE-mail: ${email}\n\n${message}`;
    const link = `mailto:contact@escld.eu?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = link;
    const status = form.querySelector('[data-form-status]');
    if (status) status.textContent = FR ? 'Votre messagerie devrait s’ouvrir avec un message prérempli. Vérifiez-le, puis envoyez-le.' : 'Your e-mail application should open with a pre-filled message. Check it, then send it.';
  }));

  // Submenu of the councils (header)
  document.querySelectorAll('.submenu-toggle').forEach(button => {
    const menu = document.getElementById(button.getAttribute('aria-controls'));
    if (!menu) return;
    const set = open => { menu.hidden = !open; button.setAttribute('aria-expanded', String(open)); };
    button.addEventListener('click', () => set(menu.hidden));
    document.addEventListener('click', event => { if (!button.parentElement.contains(event.target)) set(false); });
    button.parentElement.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) { set(false); button.focus(); }
    });
    button.parentElement.addEventListener('focusout', event => {
      if (innerWidth > 1080 && event.relatedTarget && !button.parentElement.contains(event.relatedTarget)) set(false);
    });
  });
})();
