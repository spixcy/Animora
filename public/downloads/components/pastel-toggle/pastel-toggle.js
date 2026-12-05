document.querySelectorAll('[data-animora-toggle]').forEach(function (el) {
  el.addEventListener('click', function () {
    var on = el.getAttribute('aria-checked') !== 'true';
    el.setAttribute('aria-checked', on);
    var label = el.parentNode.querySelector('[data-animora-label]');
    if (label) label.textContent = on ? label.dataset.on : label.dataset.off;
  });
});