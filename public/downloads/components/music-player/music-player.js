document.querySelectorAll('[data-animora-player]').forEach((el) => {
  const btn = el.querySelector('[data-player-btn]');
  const bar = el.querySelector('[data-player-bar]');
  let playing = false;
  btn.addEventListener('click', () => {
    playing = !playing;
    btn.textContent = playing ? 'Ⅱ' : '▶';
    bar.style.width = playing ? '72%' : '35%';
  });
});