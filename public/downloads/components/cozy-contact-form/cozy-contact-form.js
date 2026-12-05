document.querySelectorAll('[data-animora-form]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var ok = form.querySelector('[data-animora-ok]');
    ok.hidden = false;
    form.reset();
    // Demo only: nothing is sent anywhere. Add your own submit code here.
    setTimeout(function () { ok.hidden = true; }, 4000);
  });
});