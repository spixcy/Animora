document.querySelectorAll('[data-heart-pop]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const active = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', String(!active));
    btn.classList.remove('is-popping');
    void btn.offsetWidth;
    btn.classList.add('is-popping');
  });
});