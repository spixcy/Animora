document.querySelectorAll('[data-animora-garden]').forEach((box) => {
  const inputs = [...box.querySelectorAll('input[type="checkbox"]')];
  const fill = box.querySelector('[data-garden-fill]');
  const msg = box.querySelector('[data-garden-msg]');
  const sync = () => {
    const done = inputs.filter((i) => i.checked).length;
    fill.style.width = (done / inputs.length) * 100 + '%';
    msg.textContent = done === inputs.length ? '🌼 Garden blooming!' : done ? '🌿 ' + done + ' of ' + inputs.length + ' grown' : '🌱 Ready to grow';
  };
  inputs.forEach((i) => i.addEventListener('change', sync));
});