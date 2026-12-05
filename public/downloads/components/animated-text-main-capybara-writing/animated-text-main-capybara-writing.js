const input = document.getElementById('capyInput');
    const svg = document.querySelector('.capy-svg');
    const inkLines = document.querySelectorAll('.capy-ink');
    let state = 'sleeping', sleepTimer = null, wakeTimer = null, lastKey = 0;

    function setState(next) {
      if (state === next) return;
      state = next;
      svg.classList.remove('state-sleeping', 'state-waking', 'state-writing');
      svg.classList.add('state-' + next);
    }

    input.addEventListener('input', () => {
      const len = input.value.trim().length;
      inkLines.forEach((line, i) => {
        const p = Math.max(0, Math.min(1, (len - i * 20) / 20));
        line.style.strokeDashoffset = (44 * (1 - p)).toFixed(1);
      });
      clearTimeout(sleepTimer);
      if (!len) { clearTimeout(wakeTimer); setState('sleeping'); return; }

      const delta = performance.now() - lastKey;
      lastKey = performance.now();
      svg.style.setProperty('--scribble-speed', delta < 130 ? '0.16s' : '0.26s');

      if (state === 'sleeping') {
        setState('waking');
        wakeTimer = setTimeout(() => setState('writing'), 280);
      }
      sleepTimer = setTimeout(() => { clearTimeout(wakeTimer); setState('sleeping'); }, 1800);
    });

    input.addEventListener('blur', () => {
      clearTimeout(sleepTimer);
      clearTimeout(wakeTimer);
      setState('sleeping');
    });