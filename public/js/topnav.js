/* Header links shared by the inner pages (about, drinks, events, shop).
   Shown on wider screens; on phones the logo takes you home. */
(function () {
  const inPages = location.pathname.includes('/pages/');
  const root = inPages ? '../' : '';
  const LINKS = [
    { href: root + 'index.html', key: 'home', match: /\/(index\.html)?$/ },
    { href: root + 'pages/about.html', key: 'about', match: /about/ },
    { href: root + 'pages/drinks.html', key: 'menu', match: /drinks/ },
    { href: root + 'pages/events.html', key: 'events', match: /events/ },
    { href: root + 'shop.html', key: 'shop', match: /shop/ },
    { href: root + 'index.html#contact', key: 'contact', match: /^$/ }
  ];
  const T = {
    en: { home: 'Home', about: 'About', menu: 'Menu', events: 'Events', shop: 'Shop', contact: 'Contact' },
    lt: { home: 'Pradžia', about: 'Apie mus', menu: 'Meniu', events: 'Renginiai', shop: 'Parduotuvė', contact: 'Kontaktai' }
  };
  const lang = () => { try { return localStorage.getItem('coco_lang') === 'lt' ? 'lt' : 'en'; } catch (e) { return 'en'; } };

  function render() {
    const nav = document.getElementById('topNav');
    if (!nav) return;
    const l = lang();
    const path = location.pathname;
    nav.innerHTML = LINKS.map(x =>
      `<a href="${x.href}"${x.match.test(path) ? ' class="is-current" aria-current="page"' : ''}>${T[l][x.key]}</a>`).join('');
  }

  render();
  // every page's language button saves the choice first; re-read it right after
  document.addEventListener('click', e => {
    if (e.target.closest('#menuLangToggle, #langToggle, #shopLangToggle, #aboutLangToggle')) setTimeout(render, 0);
  });
})();
