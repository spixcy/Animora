const input = document.getElementById('froggyInput');
    const svg = document.querySelector('.froggy-svg');
    let state = 'sleeping', sleepTimer = null, wakeTimer = null, lastKey = 0;

    function setState(next) {
      if (state === next) return;
      state = next;
      svg.classList.remove('state-sleeping', 'state-waking', 'state-jumping');
      svg.classList.add('state-' + next);
    }

    input.addEventListener('input', () => {
      const hasText = input.value.trim().length > 0;
      clearTimeout(sleepTimer);
      if (!hasText) { clearTimeout(wakeTimer); setState('sleeping'); return; }

      const delta = performance.now() - lastKey;
      lastKey = performance.now();
      svg.style.setProperty('--hop-speed', delta < 120 ? '0.38s' : delta < 240 ? '0.48s' : '0.58s');

      if (state === 'sleeping') {
        setState('waking');
        wakeTimer = setTimeout(() => setState('jumping'), 280);
      }
      sleepTimer = setTimeout(() => { clearTimeout(wakeTimer); setState('sleeping'); }, 1800);
    });

    input.addEventListener('blur', () => {
      clearTimeout(sleepTimer);
      clearTimeout(wakeTimer);
      setState('sleeping');
    });