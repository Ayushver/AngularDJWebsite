(() => {
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      drawer.classList.toggle('is-open', open);
    });
    drawer.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      drawer.classList.remove('is-open');
    }));
  }
  document.querySelectorAll('[data-set-palette]').forEach(button => button.addEventListener('click', () => {
    const palette = button.getAttribute('data-set-palette');
    if (palette) document.documentElement.setAttribute('data-palette', palette);
    document.querySelectorAll('[data-set-palette]').forEach(item => {
      const selected = item === button;
      item.setAttribute('aria-checked', String(selected));
      item.setAttribute('aria-pressed', String(selected));
    });
  }));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
  }
})();
