document.querySelectorAll('[data-animora-checkbox]').forEach(function (el) {
  el.addEventListener('click', function () {
    el.setAttribute('aria-checked', el.getAttribute('aria-checked') !== 'true');
  });
});