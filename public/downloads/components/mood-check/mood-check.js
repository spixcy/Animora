document.querySelectorAll('[data-animora-radio]').forEach(function (group) {
  group.addEventListener('click', function (e) {
    var item = e.target.closest('[data-animora-item]');
    if (!item) return;
    group.querySelectorAll('[role="radio"]').forEach(function (r) { r.setAttribute('aria-checked', 'false'); });
    item.querySelector('[role="radio"]').setAttribute('aria-checked', 'true');
  });
});