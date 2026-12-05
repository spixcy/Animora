document.querySelectorAll('[data-toast-demo]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const toast = btn.parentElement.querySelector('.animora-toast');
    toast.hidden = false;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => { toast.hidden = true; }, 2400);
  });
});