document.querySelectorAll('[data-animora-pomo]').forEach((root) => {
  let seconds = 25 * 60;
  let timer = null;
  const disp = root.querySelector('[data-pomo-display]');
  const toggle = root.querySelector('[data-pomo-toggle]');
  const reset = root.querySelector('[data-pomo-reset]');
  const render = () => {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    disp.textContent = m + ':' + s;
  };
  toggle.addEventListener('click', () => {
    if (timer) {
      clearInterval(timer); timer = null; toggle.textContent = 'Resume';
    } else {
      toggle.textContent = 'Pause';
      timer = setInterval(() => {
        seconds = Math.max(0, seconds - 1);
        render();
        if (seconds === 0) { clearInterval(timer); timer = null; toggle.textContent = 'Start focus'; }
      }, 1000);
    }
  });
  reset.addEventListener('click', () => {
    clearInterval(timer); timer = null; seconds = 25 * 60; toggle.textContent = 'Start focus'; render();
  });
});