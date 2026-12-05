(() => {
  /* ==========================================================================
     1. HIGH-DPI CANVAS & POLARITY HELPERS
     ========================================================================== */
  const canvas = document.getElementById('vfx-canvas');
  const ctx = canvas.getContext('2d');
  const stage = document.getElementById('stage');

  let W = innerWidth;
  let H = innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);
  let impactFramesEnabled = true;

  function resize() {
    W = innerWidth;
    H = innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * DPR;
    canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function inkCol() {
    return document.body.dataset.polarity === 'void' ? '#f6f5f0' : '#070709';
  }
  function paperCol() {
    return document.body.dataset.polarity === 'void' ? '#070709' : '#f6f5f0';
  }

  /* ==========================================================================
     2. PROCEDURAL WEB AUDIO FOLEY SYNTH (ZERO EXTERNAL ASSETS)
     ========================================================================== */
  let actx = null;
  let sfxOn = true;

  function ensureAudio() {
    if (!actx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) actx = new AC();
    }
    if (actx && actx.state === 'suspended') actx.resume();
  }

  function taikoImpact(heavy = true) {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(heavy ? 135 : 190, t);
    osc.frequency.exponentialRampToValueAtTime(26, t + (heavy ? 0.28 : 0.14));
    g.gain.setValueAtTime(heavy ? 0.34 : 0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (heavy ? 0.3 : 0.15));
    osc.connect(g); g.connect(actx.destination);
    osc.start(t); osc.stop(t + 0.32);
  }

  function brushSwish(dur = 0.12, vol = 0.14) {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const t = actx.currentTime;
    const len = Math.floor(actx.sampleRate * dur);
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
    }
    const src = actx.createBufferSource();
    src.buffer = buf;
    const flt = actx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(2200, t);
    flt.frequency.exponentialRampToValueAtTime(520, t + dur);
    const g = actx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(actx.destination);
    src.start(t);
  }

  function woodClack(pitch = 680) {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(pitch, t);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, t + 0.035);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    osc.connect(g); g.connect(actx.destination);
    osc.start(t); osc.stop(t + 0.045);
  }

  function nibTick() {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1900 + Math.random() * 400, t);
    g.gain.setValueAtTime(0.045, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.02);
    osc.connect(g); g.connect(actx.destination);
    osc.start(t); osc.stop(t + 0.025);
  }

  /* ==========================================================================
     3. HEADER CONTROLS & SPRING PHYSICS
     ========================================================================== */
  let combo = 0;
  let comboTimer = null;
  const comboHud = document.getElementById('combo-hud');
  const comboVal = document.getElementById('combo-val');

  function addPressure(n = 1) {
    combo += n;
    comboVal.textContent = combo;
    comboHud.style.transform = 'skewX(-8deg) scale(1.14)';
    setTimeout(() => { comboHud.style.transform = 'skewX(-8deg) scale(1)'; }, 85);
    clearTimeout(comboTimer);
    comboTimer = setTimeout(() => { combo = 0; comboVal.textContent = '0'; }, 3500);
  }

  document.getElementById('polarity-btn').addEventListener('click', (e) => {
    const isVoid = document.body.dataset.polarity === 'void';
    document.body.dataset.polarity = isVoid ? 'paper' : 'void';
    e.currentTarget.textContent = isVoid ? 'MODE: PAPER' : 'MODE: VOID';
    woodClack(isVoid ? 740 : 520);
    addPressure(1);
  });

  document.getElementById('sfx-btn').addEventListener('click', (e) => {
    sfxOn = !sfxOn;
    e.currentTarget.textContent = sfxOn ? 'SFX: ON' : 'SFX: OFF';
  });

  class Spring {
    constructor(val = 0, k = 380, d = 16) {
      this.x = val; this.t = val; this.v = 0; this.k = k; this.d = d;
    }
    step(dt) {
      this.v = (this.v + (this.t - this.x) * this.k * dt) * Math.exp(-this.d * dt);
      this.x += this.v * dt;
      return this.x;
    }
  }

  /* ==========================================================================
     4. SUMI-E & MANGA CANVAS VFX ENGINE
     ========================================================================== */
  const droplets = [];
  const blots = [];
  const slashes = [];
  const speedlines = [];
  const callouts = [];
  const trails = [];
  let shake = 0;

  function triggerImpactFlash(ms = 65) {
    if (!impactFramesEnabled) return;
    stage.classList.add('impact-flash');
    setTimeout(() => stage.classList.remove('impact-flash'), ms);
  }

  function spawnSplatter(x, y, count = 18, power = 10, makeBlot = true) {
    if (makeBlot) {
      const pts = [];
      const lobes = 9 + Math.floor(Math.random() * 5);
      for (let i = 0; i < lobes; i++) {
        pts.push(0.55 + Math.random() * 0.75);
      }
      blots.push({ x, y, r: 10 + power * 1.4, pts, life: 1, decay: 0.018 });
    }
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random()) * power;
      droplets.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 2.2,
        r: 2 + Math.random() * 5.2,
        life: 1,
        decay: 0.018 + Math.random() * 0.02
      });
    }
  }

  function spawnBrushSlash(x1, y1, x2, y2, width = 10) {
    slashes.push({ x1, y1, x2, y2, width, life: 1 });
  }

  function spawnSpeedlines(cx, cy, count = 38) {
    for (let i = 0; i < count; i++) {
      speedlines.push({
        cx, cy,
        angle: (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.08,
        w: 2 + Math.random() * 5,
        life: 1
      });
    }
  }

  function spawnCallout(x, y, text, vertical = false) {
    callouts.push({
      x, y, text, vertical,
      vy: -2.2,
      rot: vertical ? 0 : (Math.random() - 0.5) * 0.28,
      scale: 2.1,
      life: 1
    });
  }

  /* ==========================================================================
     5. INTERACTIVE UI KIT COMPONENTS (CH.01 — CH.08)
     ========================================================================== */

  // CH.01 — HOLD TO UNLEASH + SCREENTONE + GHOST SLASH
  const unleashBtn = document.getElementById('unleash-btn');
  const unleashFill = document.getElementById('unleash-fill');
  const uSX = new Spring(1, 420, 14), uSY = new Spring(1, 420, 14);
  let charging = false, chargeAmt = 0;

  unleashBtn.addEventListener('pointerdown', (e) => {
    charging = true;
    chargeAmt = 0.08;
    uSX.t = 1.12; uSY.t = 0.84;
    unleashBtn.setPointerCapture(e.pointerId);
    woodClack(420);
  });

  function releaseUnleash() {
    if (!charging) return;
    charging = false;
    uSX.t = 1; uSY.t = 1;
    uSX.v = -9; uSY.v = 11;
    const r = unleashBtn.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const heavy = chargeAmt > 0.45;

    if (heavy) triggerImpactFlash(75);
    shake = heavy ? 18 : 8;
    spawnSplatter(cx, cy, heavy ? 36 : 16, heavy ? 14 : 8, true);
    spawnSpeedlines(cx, cy, heavy ? 46 : 18);
    spawnCallout(cx, cy - 34, heavy ? 'ドォン!!' : 'バチッ!!', false);
    taikoImpact(heavy);
    addPressure(heavy ? 5 : 2);
    chargeAmt = 0;
    unleashFill.style.transform = 'scaleX(0)';
  }
  unleashBtn.addEventListener('pointerup', releaseUnleash);
  unleashBtn.addEventListener('pointercancel', releaseUnleash);

  const toneBtn = document.getElementById('tone-btn');
  const tSX = new Spring(1, 400, 15);
  toneBtn.addEventListener('click', () => {
    tSX.v = -6;
    const r = toneBtn.getBoundingClientRect();
    spawnSplatter(r.left + r.width / 2, r.top + r.height / 2, 12, 7, false);
    woodClack(740);
    addPressure(1);
  });

  const ghostBtn = document.getElementById('ghost-btn');
  const gSX = new Spring(1, 400, 15);
  ghostBtn.addEventListener('click', () => {
    gSX.v = 7;
    const r = ghostBtn.getBoundingClientRect();
    spawnBrushSlash(r.left - 24, r.bottom + 10, r.right + 24, r.top - 10, 9);
    brushSwish(0.11, 0.14);
    addPressure(1);
  });

  // CH.02 — BLADE-CUT TOGGLE SWITCHES
  const swTone = document.getElementById('sw-tone');
  const knobTone = document.getElementById('knob-tone');
  const kToneX = new Spring(0, 500, 17);
  let toneOn = false;

  const swImpact = document.getElementById('sw-impact');
  const knobImpact = document.getElementById('knob-impact');
  const kImpactX = new Spring(40, 500, 17);

  function bindSwitch(el, knob, spring, getVal, setVal) {
    const toggle = () => {
      const next = !getVal();
      setVal(next);
      el.classList.toggle('on', next);
      el.setAttribute('aria-checked', String(next));
      knob.textContent = next ? '開' : '閉';
      spring.t = next ? 40 : 0;
      const r = el.getBoundingClientRect();
      spawnSplatter(next ? r.right : r.left, r.top + r.height / 2, 10, 6, false);
      woodClack(next ? 820 : 540);
      shake = 5;
      addPressure(1);
    };
    el.addEventListener('click', toggle);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  }

  bindSwitch(swTone, knobTone, kToneX, () => toneOn, (v) => {
    toneOn = v;
    document.body.classList.toggle('screentone-active', v);
  });
  bindSwitch(swImpact, knobImpact, kImpactX, () => impactFramesEnabled, (v) => {
    impactFramesEnabled = v;
  });

  // CH.03 — CALLIGRAPHY BRUSH SLIDER
  const brushTrack = document.getElementById('brush-track');
  const brushFill = document.getElementById('brush-fill');
  const brushThumb = document.getElementById('brush-thumb');
  const brushPct = document.getElementById('brush-pct');
  const densityBar = document.getElementById('density-bar');
  let bDrag = false, bLastX = 0, bSwishCD = 0;

  function moveBrush(clientX) {
    const r = brushTrack.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const vel = clientX - bLastX;
    bLastX = clientX;
    brushFill.style.width = (pct * 100) + '%';
    brushThumb.style.left = (pct * 100) + '%';
    brushThumb.style.transform = `skewX(${Math.max(-32, Math.min(32, -vel * 1.4))}deg)`;
    brushPct.textContent = Math.round(pct * 100) + '%';
    const dotSize = Math.max(3, 12 - pct * 8.5);
    densityBar.style.backgroundSize = `${dotSize.toFixed(1)}px ${dotSize.toFixed(1)}px`;

    if (Math.abs(vel) > 3.5) {
      const tx = r.left + pct * r.width;
      const ty = r.top + r.height / 2;
      droplets.push({
        x: tx, y: ty,
        vx: -vel * 0.22 + (Math.random() - 0.5) * 3,
        vy: (Math.random() - 0.5) * 4 - 1.5,
        r: 2 + Math.random() * 3.5,
        life: 0.9, decay: 0.03
      });
      if (Math.abs(vel) > 14 && performance.now() > bSwishCD) {
        brushSwish(0.08, 0.09);
        bSwishCD = performance.now() + 180;
        addPressure(1);
      }
    }
  }
  brushTrack.addEventListener('pointerdown', (e) => {
    bDrag = true; bLastX = e.clientX; brushTrack.setPointerCapture(e.pointerId); moveBrush(e.clientX);
  });
  brushTrack.addEventListener('pointermove', (e) => { if (bDrag) moveBrush(e.clientX); });
  const endBrush = () => { bDrag = false; brushThumb.style.transform = 'skewX(0deg)'; };
  brushTrack.addEventListener('pointerup', endBrush);
  brushTrack.addEventListener('pointercancel', endBrush);

  // CH.04 — MANGA SPEECH-BUBBLE INPUT
  const speechBubble = document.getElementById('speech-bubble');
  const bubbleInput = document.getElementById('bubble-input');
  const bWobble = new Spring(0, 480, 15);

  bubbleInput.addEventListener('input', () => {
    bWobble.v = (Math.random() > 0.5 ? 1 : -1) * 55;
    const r = bubbleInput.getBoundingClientRect();
    const approxX = Math.min(r.right - 10, r.left + 14 + bubbleInput.value.length * 8.5);
    spawnSplatter(approxX, r.top + r.height / 2, 4, 4, false);
    nibTick();
  });

  function shoutDialogue() {
    const txt = (bubbleInput.value || 'ゴゴゴ...').trim().toUpperCase();
    const r = speechBubble.getBoundingClientRect();
    spawnCallout(r.left + r.width / 2, r.top - 18, txt, false);
    spawnSpeedlines(r.left + r.width / 2, r.top + r.height / 2, 22);
    spawnSplatter(r.left + r.width / 2, r.top, 16, 9, false);
    taikoImpact(false);
    shake = 9;
    addPressure(2);
  }
  document.getElementById('shout-btn').addEventListener('click', shoutDialogue);
  bubbleInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') shoutDialogue(); });

  // CH.05 — KATANA-SLICE CHECKBOXES & RADIO PILLS
  document.querySelectorAll('.slice-task').forEach((task) => {
    const toggleTask = () => {
      const checked = task.classList.toggle('checked');
      task.setAttribute('aria-checked', String(checked));
      task.querySelector('.slice-box').textContent = checked ? '斬' : '';
      const r = task.getBoundingClientRect();
      spawnBrushSlash(r.left - 28, r.bottom + 10, r.right + 28, r.top - 10, 10);
      spawnSplatter(r.left + r.width / 2, r.top + r.height / 2, 10, 6.5, false);
      brushSwish(0.11, 0.13);
      shake = 5;
      addPressure(1);
    };
    task.addEventListener('click', toggleTask);
    task.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTask(); } });
  });

  const radioPills = [...document.querySelectorAll('.radio-pill')];
  radioPills.forEach((p) => {
    p.addEventListener('click', () => {
      radioPills.forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      woodClack(700);
      addPressure(1);
    });
  });

  // CH.06 — INK-BLOT SEGMENTED TABS
  const segPill = document.getElementById('seg-pill');
  const segPreview = document.getElementById('seg-preview');
  const segBtns = [...document.querySelectorAll('.seg-btn')];
  const segX = new Spring(0, 340, 13);
  const segData = [
    { cls: 'mode-ink', txt: 'SOLID SUMI-E INK // HIGH CONTRAST', code: '#070709' },
    { cls: 'mode-halftone', txt: 'BEN-DAY HALFTONE // 60 LPI DOT', code: 'DOT 1.5PX' },
    { cls: 'mode-void', txt: 'OBSIDIAN VOID // INVERTED SPREAD', code: 'INVERT' }
  ];

  segBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      segBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      segX.t = i * 100;
      const d = segData[i];
      segPreview.className = 'seg-preview ' + d.cls;
      segPreview.innerHTML = `<span>${d.txt}</span><strong>${d.code}</strong>`;
      const r = btn.getBoundingClientRect();
      spawnSplatter(r.left + r.width / 2, r.top + r.height / 2, 8, 5, false);
      woodClack(620 + i * 90);
      addPressure(1);
    });
  });

  // CH.07 — MANGA PANEL TOAST SYSTEM
  const toastContainer = document.getElementById('toast-container');
  const toastMap = {
    note: { tag: 'SYSTEM // NOTE', msg: 'Ink pressure calibrated to archival spec.', inv: false },
    warn: { tag: '警告 // WARNING', msg: 'Screentone moire threshold exceeded!', inv: true },
    clear: { tag: '完了 // MISSION CLEAR', msg: 'Chapter spread inked and approved.', inv: false }
  };

  document.querySelectorAll('.toast-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cfg = toastMap[btn.dataset.t];
      const el = document.createElement('div');
      el.className = 'manga-toast' + (cfg.inv ? ' inverted' : '');
      el.innerHTML = `<div class="toast-top"><span>${cfg.tag}</span><span>[SLASH]</span></div><div class="toast-msg">${cfg.msg}</div><div class="toast-bar"></div>`;
      toastContainer.appendChild(el);
      requestAnimationFrame(() => el.classList.add('show'));

      const dismiss = () => {
        if (!el.isConnected) return;
        const r = el.getBoundingClientRect();
        spawnBrushSlash(r.left - 16, r.bottom + 8, r.right + 16, r.top - 8, 8);
        brushSwish(0.09, 0.1);
        el.remove();
      };
      el.addEventListener('click', dismiss);
      setTimeout(() => { if (el.isConnected) el.remove(); }, 3450);

      woodClack(cfg.inv ? 460 : 760);
      addPressure(1);
    });
  });

  // CH.08 — HALFTONE FOCUS CARD & MODAL
  const focusCard = document.getElementById('focus-card');
  const focusLens = document.getElementById('focus-lens');
  const modalBackdrop = document.getElementById('modal-backdrop');

  focusCard.addEventListener('pointermove', (e) => {
    const r = focusCard.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rx = ((0.5 - y / r.height) * 14).toFixed(1);
    const ry = ((x / r.width - 0.5) * 16).toFixed(1);
    focusCard.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    focusLens.style.left = x + 'px';
    focusLens.style.top = y + 'px';
  });
  focusCard.addEventListener('pointerleave', () => {
    focusCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });

  function openModal() {
    modalBackdrop.classList.add('open');
    spawnBrushSlash(W * 0.2, H * 0.75, W * 0.8, H * 0.25, 14);
    brushSwish(0.14, 0.15);
    addPressure(2);
  }
  function closeModal() {
    modalBackdrop.classList.remove('open');
    woodClack(540);
  }
  document.getElementById('inspect-btn').addEventListener('click', openModal);
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-confirm').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) closeModal(); });

  // BONUS: SWIPE / DRAG ON OPEN PAPER FOR LIVE SUMI-E CALLIGRAPHY SLASH
  let bgDrawing = false, lastBgX = 0, lastBgY = 0;
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, input, .blade-switch, .brush-track, .slice-task, .focus-card, .manga-toast, .manga-modal')) return;
    bgDrawing = true;
    lastBgX = e.clientX;
    lastBgY = e.clientY;
  });
  document.addEventListener('pointermove', (e) => {
    if (!bgDrawing) return;
    const dist = Math.hypot(e.clientX - lastBgX, e.clientY - lastBgY);
    if (dist > 4) {
      trails.push({
        x1: lastBgX, y1: lastBgY, x2: e.clientX, y2: e.clientY,
        w: Math.max(2, Math.min(14, 15 - dist * 0.25)),
        life: 1
      });
      if (dist > 18) {
        droplets.push({
          x: e.clientX, y: e.clientY,
          vx: (e.clientX - lastBgX) * 0.15 + (Math.random() - 0.5) * 2,
          vy: (e.clientY - lastBgY) * 0.15 + (Math.random() - 0.5) * 2,
          r: 1.8 + Math.random() * 2.5,
          life: 0.85, decay: 0.03
        });
      }
      lastBgX = e.clientX;
      lastBgY = e.clientY;
    }
  });
  window.addEventListener('pointerup', () => { bgDrawing = false; });

  /* ==========================================================================
     6. 60FPS ANIMATION & SAKUGA RENDER LOOP
     ========================================================================== */
  let lt = performance.now();

  function loop(now) {
    const dt = Math.min(0.033, (now - lt) / 1000);
    lt = now;

    // Hold-to-Unleash Charge Logic
    if (charging) {
      chargeAmt = Math.min(1, chargeAmt + dt * 0.85);
      unleashFill.style.transform = `scaleX(${chargeAmt.toFixed(3)})`;
      shake = Math.max(shake, chargeAmt * 5.5);
      if (Math.random() < 0.35) {
        const r = unleashBtn.getBoundingClientRect();
        spawnSpeedlines(r.left + r.width / 2, r.top + r.height / 2, 2);
      }
    }

    // Step UI Springs
    unleashBtn.style.transform = `skewX(-8deg) scale(${uSX.step(dt).toFixed(3)}, ${uSY.step(dt).toFixed(3)})`;
    const ts = tSX.step(dt);
    toneBtn.style.transform = `skewX(-8deg) scale(${ts.toFixed(3)}, ${(2 - ts).toFixed(3)})`;
    const gs = gSX.step(dt);
    ghostBtn.style.transform = `skewX(-8deg) scale(${gs.toFixed(3)}, ${(2 - gs).toFixed(3)})`;

    const kt = kToneX.step(dt);
    knobTone.style.transform = `translateX(${kt.toFixed(2)}px) scaleX(${(1 + Math.min(0.65, Math.abs(kToneX.v) * 0.002)).toFixed(3)})`;
    const ki = kImpactX.step(dt);
    knobImpact.style.transform = `translateX(${ki.toFixed(2)}px) scaleX(${(1 + Math.min(0.65, Math.abs(kImpactX.v) * 0.002)).toFixed(3)})`;

    speechBubble.style.transform = `rotate(${(bWobble.step(dt) * 0.08).toFixed(2)}deg)`;

    const sx = segX.step(dt);
    const sStretch = 1 + Math.min(0.35, Math.abs(segX.v) * 0.0009);
    segPill.style.transform = `translateX(${sx.toFixed(2)}%) scaleX(${sStretch.toFixed(3)})`;

    // Micro Camera Shake
    if (shake > 0.25) {
      stage.style.transform = `translate3d(${((Math.random() - 0.5) * shake * 2).toFixed(1)}px, ${((Math.random() - 0.5) * shake * 2).toFixed(1)}px, 0)`;
      shake *= Math.pow(0.001, dt);
    } else {
      stage.style.transform = '';
      shake = 0;
    }

    const INK = inkCol();
    const PAPER = paperCol();
    ctx.clearRect(0, 0, W, H);

    // 1. Radial Speedlines
    for (let i = speedlines.length - 1; i >= 0; i--) {
      const s = speedlines[i];
      s.life -= dt * 4.4;
      if (s.life <= 0) { speedlines.splice(i, 1); continue; }
      const r1 = 100 + (1 - s.life) * 85;
      const r2 = Math.max(W, H) * 1.25;
      ctx.save();
      ctx.globalAlpha = s.life * 0.85;
      ctx.fillStyle = INK;
      ctx.beginPath();
      const a1 = s.angle - 0.007 * s.w * s.life;
      const a2 = s.angle + 0.007 * s.w * s.life;
      ctx.moveTo(s.cx + Math.cos(s.angle) * r1, s.cy + Math.sin(s.angle) * r1);
      ctx.lineTo(s.cx + Math.cos(a1) * r2, s.cy + Math.sin(a1) * r2);
      ctx.lineTo(s.cx + Math.cos(a2) * r2, s.cy + Math.sin(a2) * r2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 2. Organic Sumi-e Ink Blots
    for (let i = blots.length - 1; i >= 0; i--) {
      const b = blots[i];
      b.life -= b.decay;
      if (b.life <= 0) { blots.splice(i, 1); continue; }
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.globalAlpha = Math.min(0.92, b.life * 1.4);
      ctx.fillStyle = INK;
      ctx.beginPath();
      const n = b.pts.length;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        const rad = b.r * b.pts[k] * (0.7 + (1 - b.life) * 0.5);
        if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 3. Tapered Dry-Brush Slashes
    for (let i = slashes.length - 1; i >= 0; i--) {
      const s = slashes[i];
      s.life -= dt * 4.8;
      if (s.life <= 0) { slashes.splice(i, 1); continue; }
      const mx = (s.x1 + s.x2) / 2, my = (s.y1 + s.y2) / 2;
      ctx.save();
      ctx.globalAlpha = s.life;
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.moveTo(s.x1, s.y1);
      ctx.quadraticCurveTo(mx - s.width * s.life, my - s.width * 1.8 * s.life, s.x2, s.y2);
      ctx.quadraticCurveTo(mx + s.width * 0.4 * s.life, my + s.width * 0.6 * s.life, s.x1, s.y1);
      ctx.fill();
      // Dry-brush bristle streak
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(s.x1 + 4, s.y1 + 4);
      ctx.lineTo(s.x2 + 4, s.y2 + 4);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Live Background Calligraphy Trails
    for (let i = trails.length - 1; i >= 0; i--) {
      const t = trails[i];
      t.life -= dt * 1.8;
      if (t.life <= 0) { trails.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = t.life * 0.9;
      ctx.strokeStyle = INK;
      ctx.lineCap = 'round';
      ctx.lineWidth = t.w * t.life;
      ctx.beginPath();
      ctx.moveTo(t.x1, t.y1);
      ctx.lineTo(t.x2, t.y2);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Velocity-Elongated Ink Droplets
    for (let i = droplets.length - 1; i >= 0; i--) {
      const d = droplets[i];
      d.life -= d.decay;
      if (d.life <= 0) { droplets.splice(i, 1); continue; }
      d.x += d.vx; d.y += d.vy; d.vy += 0.36; d.vx *= 0.96;
      const ang = Math.atan2(d.vy, d.vx);
      const stretch = 1 + Math.min(2.2, Math.hypot(d.vx, d.vy) * 0.14);
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(ang);
      ctx.scale(stretch, 1 / Math.sqrt(stretch));
      ctx.globalAlpha = Math.min(1, d.life * 1.5);
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(0, 0, d.r * d.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. Inverted-Outline Manga Callouts
    for (let i = callouts.length - 1; i >= 0; i--) {
      const c = callouts[i];
      c.life -= dt * 1.3;
      if (c.life <= 0) { callouts.splice(i, 1); continue; }
      c.y += c.vy; c.vy *= 0.93;
      c.scale += (1 - c.scale) * dt * 13;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.scale(c.scale, c.scale);
      ctx.globalAlpha = Math.min(1, c.life * 1.8);
      ctx.textAlign = 'center';
      ctx.font = 'italic 900 30px Impact, "Arial Black", sans-serif';
      ctx.lineWidth = 7;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = PAPER;
      ctx.strokeText(c.text, 0, 0);
      ctx.fillStyle = INK;
      ctx.fillText(c.text, 0, 0);
      ctx.restore();
    }

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();