document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  const desktopHeader = window.matchMedia('(min-width: 761px)');
  let lastScrollY = 0;

  const resetHeader = () => {
    header.classList.remove('header-hidden');
    header.style.removeProperty('position');
    header.style.removeProperty('top');
    header.style.removeProperty('opacity');
    header.style.removeProperty('pointer-events');
  };

  if (header) {
    window.addEventListener('scroll', () => {
      if (!desktopHeader.matches) {
        resetHeader();
        lastScrollY = Math.max(window.scrollY, 0);
        return;
      }

      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        header.classList.add('header-hidden');
        header.style.setProperty('position', 'fixed', 'important');
        header.style.setProperty('top', `-${header.offsetHeight + 32}px`, 'important');
        header.style.setProperty('opacity', '0', 'important');
        header.style.setProperty('pointer-events', 'none', 'important');
      } else if (currentScrollY < lastScrollY) {
        resetHeader();
      }

      lastScrollY = Math.max(currentScrollY, 0);
    }, { passive: true });

    desktopHeader.addEventListener('change', (event) => {
      if (!event.matches) resetHeader();
      lastScrollY = Math.max(window.scrollY, 0);
    });
  }

  const navigationLabels = {
    'info-events.html': 'Updates',
    'fixtures-results.html': 'Fixtures',
    'club-history.html': 'History'
  };

  document.querySelectorAll('header nav a[href]').forEach((link) => {
    const page = link.getAttribute('href');
    if (navigationLabels[page]) {
      link.textContent = navigationLabels[page];
    }
  });

  if (document.querySelector('.member-cta')) return;

  const link = document.createElement('a');
  link.className = 'member-cta';
  link.href = 'club-memberships.html';
  link.textContent = 'Become a member';
  link.setAttribute('aria-label', 'Become a member of Northwood Crusaders');
  document.body.appendChild(link);
});
