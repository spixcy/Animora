const input = document.getElementById('catInput');
    const svg = document.querySelector('.cat-svg');
    let state = 'sleeping', sleepTimer = null, wakeTimer = null, lastKey = 0;

    function setState(next) {
      if (state === next) return;
      state = next;
      svg.classList.remove('state-sleeping', 'state-waking', 'state-typing');
      svg.classList.add('state-' + next);
    }

    input.addEventListener('input', () => {
      clearTimeout(sleepTimer);
      if (!input.value.trim()) { clearTimeout(wakeTimer); setState('sleeping'); return; }

      const delta = performance.now() - lastKey;
      lastKey = performance.now();
      svg.style.setProperty('--type-speed', delta < 130 ? '0.15s' : '0.24s');

      if (state === 'sleeping') {
        setState('waking');
        wakeTimer = setTimeout(() => setState('typing'), 280);
      }
      sleepTimer = setTimeout(() => { clearTimeout(wakeTimer); setState('sleeping'); }, 1800);
    });

    input.addEventListener('blur', () => {
      clearTimeout(sleepTimer);
      clearTimeout(wakeTimer);
      setState('sleeping');
    });