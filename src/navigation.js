(() => {
  const nav = document.querySelector('.site-nav');
  const items = nav.querySelector('.site-nav__items');
  const open = nav.querySelector('.site-nav__open');
  let previous = window.scrollY;
  let collapsedAt = previous;
  function setCollapsed(value) {
    nav.dataset.collapsed = String(value);
    items.toggleAttribute('inert', value);
    open.hidden = !value;
    open.setAttribute('aria-expanded', String(!value));
  }
  window.addEventListener('scroll', () => {
    const y = Math.max(0, window.scrollY);
    if (nav.dataset.collapsed === 'false' && y > previous && y > 150) {
      collapsedAt = y;
      setCollapsed(true);
    } else if (nav.dataset.collapsed === 'true' && y < previous && collapsedAt - y > 80) {
      setCollapsed(false);
    }
    previous = y;
  }, { passive: true });
  open.addEventListener('click', () => setCollapsed(false));
})();
