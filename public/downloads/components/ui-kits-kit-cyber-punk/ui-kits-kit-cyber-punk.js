(() => {
  /* ==========================================================================
     CORE ENGINE: CANVAS, WORLD SWITCHER, SPRING PHYSICS & WEB AUDIO
     ========================================================================== */
  const canvas = document.getElementById('vfx-canvas');
  const ctx = canvas.getContext('2d');
  const stage = document.getElementById('stage');
  const globalComboEl = document.getElementById('global-combo');
  const globalSfxBtn = document.getElementById('global-sfx');

  let activeWorld = 'cyber';
  let W = innerWidth, H = innerHeight, DPR = Math.min(devicePixelRatio || 1, 2);
  const PX_SCALE = 4;
  let PW = 1, PH = 1;
  let shake = 0;
  let globalCombo = 0;

  function bumpCombo(n = 1) {
    globalCombo += n;
    globalComboEl.textContent = globalCombo;
  }

  function resizeCanvas() {
    W = innerWidth; H = innerHeight;
    if (activeWorld === 'retro') {
      canvas.classList.add('pixel-mode');
      PW = Math.ceil(W / PX_SCALE);
      PH = Math.ceil(H / PX_SCALE);
      canvas.width = PW;
      canvas.height = PH;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
    } else {
      canvas.classList.remove('pixel-mode');
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.imageSmoothingEnabled = true;
    }
  }
  resizeCanvas();
  addEventListener('resize', resizeCanvas);

  // Spring Helper
  class Spring {
    constructor(val = 0, k = 300, d = 15) {
      this.x = val; this.t = val; this.v = 0; this.k = k; this.d = d;
    }
    step(dt) {
      this.v = (this.v + (this.t - this.x) * this.k * dt) * Math.exp(-this.d * dt);
      this.x += this.v * dt;
      return this.x;
    }
  }

  // Procedural Web Audio Engine
  let actx = null, sfxOn = true;
  function ensureAudio() {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
  }
  globalSfxBtn.addEventListener('click', () => {
    sfxOn = !sfxOn;
    globalSfxBtn.textContent = sfxOn ? 'SFX: ON' : 'SFX: OFF';
    globalSfxBtn.classList.toggle('off', !sfxOn);
  });

  function playTone(freq, endFreq, dur, type = 'sawtooth', vol = 0.12) {
    if (!sfxOn) return;
    ensureAudio();
    const now = actx.currentTime;
    const osc = actx.createOscillator(), g = actx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + dur);
    osc.connect(g); g.connect(actx.destination);
    osc.start(now); osc.stop(now + dur + 0.01);
  }
  function playNoise(dur = 0.12, vol = 0.14, bandpass = true) {
    if (!sfxOn) return;
    ensureAudio();
    const len = Math.floor(actx.sampleRate * dur);
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
    const src = actx.createBufferSource(); src.buffer = buf;
    const g = actx.createGain(); g.gain.value = vol;
    if (bandpass) {
      const f = actx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800;
      src.connect(f); f.connect(g);
    } else {
      src.connect(g);
    }
    g.connect(actx.destination); src.start();
  }

  /* ==========================================================================
     WORLD 1: CYBER OVERDRIVE LOGIC & POOLS
     ========================================================================== */
  const cParticles = [], cRings = [], cBolts = [], cTexts = [], cSlashes = [];
  let cSurge = 0, cCharging = false, cChargeAmt = 0;
  const cSurgeEl = document.getElementById('c-surge');
  const cPartsEl = document.getElementById('c-parts');
  const cBreachBtn = document.getElementById('c-breach-btn');
  const cChargeFill = document.getElementById('c-charge-fill');
  const cBtnSX = new Spring(1, 360, 14), cBtnSY = new Spring(1, 360, 14);

  function addCSurge(n) { cSurge = Math.min(999, cSurge + n); cSurgeEl.textContent = Math.round(cSurge); bumpCombo(1); }
  function cyberImpact(ms = 60) { stage.classList.add('glitch-invert'); setTimeout(() => stage.classList.remove('glitch-invert'), ms); }
  function cSpawnSparks(x, y, count, color = '#00f5ff', speed = 9) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, v = (0.3 + Math.random()) * speed;
      cParticles.push({ x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v, life: 1, decay: 0.02 + Math.random()*0.03, size: 2 + Math.random()*3.5, color, type: 'spark' });
    }
  }
  function cSpawnHex(x, y, count, color = '#b8ff00') {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 9;
      cParticles.push({ x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v - 2, rot: Math.random()*6.28, vrot: (Math.random()-0.5)*0.35, life: 1, decay: 0.018 + Math.random()*0.02, size: 6 + Math.random()*8, color, type: 'hex' });
    }
  }
  function cSpawnRing(x, y, maxR, color = '#00f5ff', sides = 6) { cRings.push({ x, y, r: 8, maxR, life: 1, color, sides, rot: Math.random()*Math.PI }); }
  function cSpawnBolt(x1, y1, x2, y2, color = '#00f5ff', jitter = 20) {
    const pts = [{ x: x1, y: y1 }];
    for (let i = 1; i < 7; i++) {
      const t = i / 7;
      pts.push({ x: x1 + (x2 - x1)*t + (Math.random()-0.5)*jitter, y: y1 + (y2 - y1)*t + (Math.random()-0.5)*jitter });
    }
    pts.push({ x: x2, y: y2 });
    cBolts.push({ pts, life: 1, color });
  }
  function cSpawnText(x, y, txt, color = '#00f5ff') { cTexts.push({ x, y, vy: -2.4, txt, color, life: 1, scale: 1.7 }); }
  function cSpawnSlash(x, y, angle, len, color = '#ff006e') { cSlashes.push({ x, y, angle, len, life: 1, color }); }

  cBreachBtn.addEventListener('pointerdown', () => {
    cCharging = true; cChargeAmt = 0; cBreachBtn.classList.add('charging');
    cBtnSX.t = 1.14; cBtnSY.t = 0.84;
    playTone(140, 520, 0.28, 'sawtooth', 0.08);
  });
  addEventListener('pointerup', () => {
    if (!cCharging) return;
    cCharging = false; cBreachBtn.classList.remove('charging');
    const r = cBreachBtn.getBoundingClientRect();
    const cx = r.left + r.width/2, cy = r.top + r.height/2;
    const superHit = cChargeAmt > 0.45;
    cBtnSX.v = superHit ? -8 : -4; cBtnSY.v = superHit ? 9 : 5; cBtnSX.t = 1; cBtnSY.t = 1;
    cSpawnRing(cx, cy, superHit ? 220 : 120, superHit ? '#ff006e' : '#00f5ff', 6);
    cSpawnRing(cx, cy, superHit ? 150 : 75, '#b8ff00', 3);
    cSpawnSparks(cx, cy, superHit ? 46 : 22, superHit ? '#ff006e' : '#00f5ff', superHit ? 15 : 9);
    cSpawnHex(cx, cy, superHit ? 18 : 7, superHit ? '#00f5ff' : '#b8ff00');
    cSpawnSlash(cx, cy, -0.35, superHit ? 280 : 140, superHit ? '#b8ff00' : '#00f5ff');
    if (superHit) {
      cSpawnSlash(cx, cy, 0.65, 240, '#ff006e');
      cyberImpact(65); shake = Math.max(shake, 16);
      cSpawnText(cx, cy - 30, 'OVERBREACH // 突破!!', '#b8ff00');
      playTone(90, 28, 0.35, 'sawtooth', 0.2); playNoise(0.2, 0.18); addCSurge(35);
    } else {
      shake = Math.max(shake, 6);
      cSpawnText(cx, cy - 24, 'EXEC // 0xFF', '#00f5ff');
      playTone(420, 90, 0.14, 'square', 0.1); addCSurge(12);
    }
    cChargeAmt = 0; cChargeFill.style.transform = 'scaleX(0)';
  });

  // Cyber Relay Toggle
  const cRelay = document.getElementById('c-relay'), cRelayKnob = document.getElementById('c-relay-knob'), cRelayStatus = document.getElementById('c-relay-status');
  const cKnobX = new Spring(0, 420, 16), cKnobS = new Spring(1, 320, 14);
  let cArmed = false;
  cRelay.addEventListener('click', () => {
    cArmed = !cArmed;
    cRelay.classList.toggle('active', cArmed);
    cRelay.setAttribute('aria-checked', cArmed);
    cRelayStatus.textContent = cArmed ? 'ARMED // LIVE' : 'STANDBY';
    cRelayStatus.classList.toggle('armed', cArmed);
    cKnobX.t = cArmed ? 56 : 0; cKnobS.v = 9;
    const r = cRelay.getBoundingClientRect();
    const cx = cArmed ? r.right - 22 : r.left + 22, cy = r.top + r.height/2;
    cSpawnSlash(r.left + r.width/2, cy, 0, 220, cArmed ? '#b8ff00' : '#00f5ff');
    cSpawnHex(cx, cy, 12, cArmed ? '#b8ff00' : '#00f5ff');
    cSpawnSparks(cx, cy, 24, cArmed ? '#b8ff00' : '#ff006e', 10);
    cSpawnText(cx, cy - 26, cArmed ? 'LOCK ENGAGED' : 'DISENGAGED', cArmed ? '#b8ff00' : '#00f5ff');
    shake = Math.max(shake, cArmed ? 8 : 4);
    playTone(cArmed ? 220 : 540, cArmed ? 880 : 180, 0.14, 'triangle', 0.14); playNoise(0.06, 0.08);
    addCSurge(15);
  });

  // Cyber Overclock Slider
  const cTrack = document.getElementById('c-slider-track'), cFill = document.getElementById('c-slider-fill'), cThumb = document.getElementById('c-slider-thumb'), cValEl = document.getElementById('c-slider-val');
  let cDrag = false, cPct = 0.35, cLastX = 0;
  function updateCSlider(cx) {
    const r = cTrack.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (cx - r.left) / r.width));
    const vel = cx - cLastX; cLastX = cx; cPct = pct;
    cFill.style.width = (pct * 100) + '%'; cThumb.style.left = (pct * 100) + '%';
    cThumb.style.transform = `skewX(${Math.max(-28, Math.min(28, -vel * 1.4))}deg) scale(${1 + Math.min(0.4, Math.abs(vel) * 0.02)})`;
    const num = Math.round(pct * 100);
    cValEl.textContent = num + '%'; cValEl.style.color = num >= 85 ? '#ff006e' : '#00f5ff';
    const tx = r.left + pct * r.width, ty = r.top + r.height/2;
    if (Math.abs(vel) > 2) {
      cSpawnSparks(tx, ty, 3, num >= 85 ? '#ff006e' : '#00f5ff', 6);
      if (num >= 85 && Math.random() < 0.45) {
        cSpawnBolt(tx, ty, tx + (Math.random()-0.5)*90, ty + (Math.random()-0.5)*70, '#ffbe0b', 18);
        shake = Math.max(shake, 4);
        playTone(620 + Math.random()*400, 120, 0.05, 'sawtooth', 0.05);
      }
      addCSurge(1);
    }
  }
  cTrack.addEventListener('pointerdown', (e) => { cDrag = true; cLastX = e.clientX; updateCSlider(e.clientX); playTone(300, 480, 0.06, 'sine', 0.08); });
  addEventListener('pointermove', (e) => { if (cDrag) updateCSlider(e.clientX); });
  addEventListener('pointerup', () => {
    if (cDrag) {
      cDrag = false; cThumb.style.transform = 'skewX(0deg) scale(1)';
      if (cPct >= 0.85) {
        const r = cThumb.getBoundingClientRect();
        cSpawnText(r.left + 10, r.top - 16, 'REDLINE!!', '#ff006e');
        cSpawnRing(r.left + 10, r.top + 16, 80, '#ff006e', 6);
      }
    }
  });

  // Cyber Neural Input
  const cInput = document.getElementById('c-input');
  cInput.addEventListener('input', () => {
    const r = cInput.getBoundingClientRect();
    const x = r.left + Math.min(r.width - 18, 16 + cInput.value.length * 9.5), y = r.top + r.height/2;
    cSpawnSparks(x, y, 6, '#b8ff00', 5);
    const hex = '0x' + Math.floor(Math.random()*255).toString(16).toUpperCase().padStart(2, '0');
    cTexts.push({ x, y: y - 10, vy: -1.8, txt: hex, color: '#00f5ff', life: 0.85, scale: 0.72 });
    playTone(680 + (cInput.value.length % 8) * 75, 420, 0.04, 'square', 0.045);
    addCSurge(2);
  });

  // Cyber Hyper-Warp Tabs
  const cTabBtns = [...document.querySelectorAll('.c-tab-btn')];
  const cTabInd = document.getElementById('c-tab-ind');
  const cTabX = new Spring(0, 340, 18);
  let cActiveTab = 0;
  cTabBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      if (i === cActiveTab) return;
      const pr = cTabBtns[cActiveTab].getBoundingClientRect(), nr = btn.getBoundingClientRect();
      cTabBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active');
      cActiveTab = i; cTabX.t = i * 100;
      cSpawnBolt(pr.left + pr.width/2, pr.top + pr.height/2, nr.left + nr.width/2, nr.top + nr.height/2, '#00f5ff', 14);
      cSpawnSparks(nr.left + nr.width/2, nr.top + nr.height/2, 16, '#ff006e', 7);
      playTone(320 + i*160, 740 + i*120, 0.09, 'triangle', 0.1); addCSurge(8);
    });
  });

  // Cyber Hex Node Locks
  const cNodes = [...document.querySelectorAll('.hex-node')];
  const cLocked = [false, false, false];
  cNodes.forEach((node, idx) => {
    node.addEventListener('click', () => {
      cLocked[idx] = !cLocked[idx]; node.classList.toggle('locked', cLocked[idx]);
      const r = node.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
      cSpawnRing(cx, cy, 55, cLocked[idx] ? '#ff006e' : '#00f5ff', 6);
      cSpawnSparks(cx, cy, 14, cLocked[idx] ? '#ff006e' : '#00f5ff', 7);
      playTone(cLocked[idx] ? 520 + idx*140 : 280, cLocked[idx] ? 880 : 140, 0.1, 'sine', 0.12);
      if (cLocked.every(Boolean)) {
        const rects = cNodes.map(n => n.getBoundingClientRect());
        for (let k = 0; k < 2; k++) cSpawnBolt(rects[k].left + 29, rects[k].top + 29, rects[k+1].left + 29, rects[k+1].top + 29, '#b8ff00', 18);
        cSpawnText(rects[1].left + 29, rects[1].top - 22, 'VAULT UNLOCKED!!', '#b8ff00');
        cyberImpact(55); shake = Math.max(shake, 12);
        playTone(220, 1100, 0.26, 'sawtooth', 0.15); addCSurge(40);
      }
    });
  });

  // Bonus Cyber Background Slash
  addEventListener('pointerdown', (e) => {
    if (activeWorld !== 'cyber') return;
    if (e.target.closest('button, input, nav, .relay-toggle, .c-slider-track')) return;
    cSpawnSlash(e.clientX, e.clientY, (Math.random()-0.5)*2.4, 150, Math.random() > 0.5 ? '#00f5ff' : '#ff006e');
    cSpawnSparks(e.clientX, e.clientY, 14, '#00f5ff', 8);
    playTone(900, 180, 0.08, 'sawtooth', 0.06);
  });

  /* ==========================================================================
     WORLD 2: TUFF SHONEN MANGA LOGIC & POOLS
     ========================================================================== */
  const mPuffs = [], mDebris = [], mBursts = [], mSlashes = [], mWords = [], mSpeedLines = [];
  let mCombo = 0, mComboTimer = null;
  const mComboBadge = document.getElementById('m-combo-badge');

  function mangaHit(n = 1) {
    mCombo += n; bumpCombo(n);
    mComboBadge.textContent = mCombo + ' HITS!!';
    mComboBadge.style.transform = 'skewX(-10deg) scale(1.25)';
    setTimeout(() => mComboBadge.style.transform = 'skewX(-10deg) scale(1)', 90);
    clearTimeout(mComboTimer);
    mComboTimer = setTimeout(() => { mCombo = 0; mComboBadge.textContent = '0 HITS'; }, 3200);
  }
  function mangaImpact(ms = 65) { stage.classList.add('impact-invert'); setTimeout(() => stage.classList.remove('impact-invert'), ms); }
  function punchSound(heavy = true) {
    playTone(heavy ? 160 : 260, 30, heavy ? 0.25 : 0.12, 'triangle', heavy ? 0.3 : 0.16);
    playNoise(heavy ? 0.16 : 0.07, heavy ? 0.2 : 0.11, false);
  }
  function mAddSpeed(cx, cy, count = 36) { for (let i = 0; i < count; i++) mSpeedLines.push({ cx, cy, angle: (i/count)*Math.PI*2 + Math.random()*0.1, life: 1, w: 2 + Math.random()*6 }); }
  function mAddPuffs(x, y, count = 8, spread = 5, col = '#fff') {
    for (let i = 0; i < count; i++) {
      const a = Math.random()*Math.PI*2, v = (0.4 + Math.random())*spread;
      mPuffs.push({ x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v - 1.2, r: 10 + Math.random()*16, life: 1, decay: 0.022 + Math.random()*0.018, col });
    }
  }
  function mAddDebris(x, y, count = 14, col = '#111116') {
    for (let i = 0; i < count; i++) {
      const a = Math.random()*Math.PI*2, v = 5 + Math.random()*13;
      mDebris.push({ x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v - 4, rot: Math.random()*6.28, vr: (Math.random()-0.5)*0.4, size: 5 + Math.random()*9, life: 1, col });
    }
  }
  function mAddBurst(x, y, maxR = 130, col = '#e61938') { mBursts.push({ x, y, r: 16, maxR, life: 1, spikes: 12 + Math.floor(Math.random()*6), rot: Math.random()*3, col }); }
  function mAddWord(x, y, text, sub = '', col = '#e61938') { mWords.push({ x, y, vx: (Math.random()-0.5)*2.5, vy: -3.2, text, sub, col, rot: (Math.random()-0.5)*0.35, life: 1, scale: 2.1 }); }

  // Manga Smash Button
  const mSmashBtn = document.getElementById('m-smash-btn');
  const mBSX = new Spring(1, 420, 14), mBSY = new Spring(1, 420, 14);
  const mWordList = [['DON!!', 'ドン!!'], ['BAM!!', 'バァン!!'], ['DOGOON!!', 'ドゴォン!!'], ['SMASH!!', 'ゴッ!!']];
  mSmashBtn.addEventListener('pointerdown', () => { mBSX.t = 1.22; mBSY.t = 0.72; });
  mSmashBtn.addEventListener('click', () => {
    mBSX.t = 1; mBSY.t = 1; mBSX.v = -9; mBSY.v = 11;
    const r = mSmashBtn.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
    const w = mWordList[Math.floor(Math.random()*mWordList.length)];
    mangaImpact(70); shake = 18;
    mAddSpeed(cx, cy, 42); mAddBurst(cx, cy, 170, '#e61938'); mAddBurst(cx, cy, 110, '#ffbe0b');
    mAddPuffs(cx, cy, 14, 7); mAddDebris(cx, cy, 22, '#111116'); mAddDebris(cx, cy, 10, '#e61938');
    mAddWord(cx, cy - 35, w[0], w[1], '#e61938');
    punchSound(true); mangaHit(1);
  });

  // Manga Katana Checklist
  document.querySelectorAll('.slash-item').forEach(item => {
    item.addEventListener('click', () => {
      const checked = item.classList.toggle('checked');
      item.querySelector('.slash-box').textContent = checked ? '斬' : '';
      const r = item.getBoundingClientRect();
      mSlashes.push({ x1: r.left - 35, y1: r.bottom + 14, x2: r.right + 35, y2: r.top - 14, life: 1, col: checked ? '#e61938' : '#111116' });
      mAddDebris(r.left + r.width/2, r.top + r.height/2, 12, checked ? '#e61938' : '#111116');
      mAddPuffs(r.right, r.top + r.height/2, 5, 4);
      mAddWord(r.right - 20, r.top - 10, checked ? 'SHING!!' : 'UNDO', checked ? 'ズバッ!' : '', '#111116');
      shake = 7; playTone(1400, 180, 0.13, 'sawtooth', 0.1); mangaHit(1);
    });
  });

  // Manga Limit-Break Mash Bar
  const mPowerBar = document.getElementById('m-power-bar'), mPowerFill = document.getElementById('m-power-fill'), mPowerLabel = document.getElementById('m-power-label');
  let mPower = 20;
  mPowerBar.addEventListener('click', () => {
    mPower = Math.min(100, mPower + 16);
    const r = mPowerBar.getBoundingClientRect(), tipX = r.left + (mPower/100)*r.width, cy = r.top + r.height/2;
    mAddPuffs(tipX, cy, 6, 4.5); mAddDebris(tipX, cy, 6, '#ffbe0b');
    shake = 6; punchSound(false); mangaHit(1);
    if (mPower >= 100) {
      mangaImpact(90); shake = 22;
      mAddSpeed(r.left + r.width/2, cy, 56);
      mAddBurst(r.left + r.width/2, cy, 240, '#ffbe0b'); mAddBurst(r.left + r.width/2, cy, 150, '#e61938');
      mAddPuffs(r.left + r.width/2, cy, 20, 9);
      mAddWord(r.left + r.width/2, cy - 35, 'LIMIT BREAK!!', '限界突破!!', '#ffbe0b');
      punchSound(true); mPowerLabel.textContent = 'MAXIMUM OVERDRIVE!!';
      setTimeout(() => { mPower = 20; }, 550);
    }
  });
  setInterval(() => {
    if (mPower > 20 && mPower < 100) mPower = Math.max(20, mPower - 2.2);
    mPowerFill.style.width = mPower + '%';
    if (mPower < 100) mPowerLabel.textContent = `CLICK RAPIDLY TO CHARGE (${Math.round(mPower)}%)`;
  }, 120);

  // Manga Wall-Slam Toggle
  const mSlam = document.getElementById('m-slam-toggle'), mSlamKnob = document.getElementById('m-slam-knob');
  const mKnobX = new Spring(0, 520, 18);
  let mSlamOn = false;
  mSlam.addEventListener('click', () => {
    mSlamOn = !mSlamOn; mSlam.classList.toggle('on', mSlamOn); mKnobX.t = mSlamOn ? 60 : 0;
    const r = mSlam.getBoundingClientRect(), wallX = mSlamOn ? r.right : r.left, cy = r.top + r.height/2;
    mAddPuffs(wallX, cy, 9, 5); mAddDebris(wallX, cy, 9, '#111116');
    mAddWord(wallX, cy - 28, mSlamOn ? 'BAM!!' : 'CLACK!', mSlamOn ? 'バンッ!' : 'カチッ', '#111116');
    shake = 8; punchSound(false); mangaHit(1);
  });

  // Manga Drift Slider
  const mDTrack = document.getElementById('m-drift-track'), mDFill = document.getElementById('m-drift-fill'), mDKnob = document.getElementById('m-drift-knob');
  let mDDrag = false, mLastDX = 0, mSkidCD = 0;
  function moveMDrift(cx) {
    const r = mDTrack.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (cx - r.left) / r.width));
    const vel = cx - mLastDX; mLastDX = cx;
    mDFill.style.width = (pct * 100) + '%'; mDKnob.style.left = (pct * 100) + '%';
    mDKnob.style.transform = `skewX(${Math.max(-35, Math.min(35, -10 - vel*1.6))}deg)`;
    const kx = r.left + pct * r.width, ky = r.top + r.height/2;
    if (Math.abs(vel) > 4) {
      mAddPuffs(kx, ky + 6, 2, 3.2);
      if (Math.abs(vel) > 14 && performance.now() > mSkidCD) {
        mAddWord(kx, ky - 26, 'ZUZAA!!', 'ズザァッ!', '#111116');
        mSkidCD = performance.now() + 260; playTone(1200, 180, 0.1, 'sawtooth', 0.08);
      }
    }
  }
  mDTrack.addEventListener('pointerdown', (e) => { mDDrag = true; mLastDX = e.clientX; moveMDrift(e.clientX); });
  addEventListener('pointermove', (e) => { if (mDDrag) moveMDrift(e.clientX); });
  addEventListener('pointerup', () => { mDDrag = false; mDKnob.style.transform = 'skewX(-10deg)'; });

  // Manga Battle Grade
  const mRankBtns = [...document.querySelectorAll('.rank-btn')];
  mRankBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      mRankBtns.forEach((b, j) => { b.classList.toggle('lit', j <= idx && idx < 4); b.classList.toggle('sss', j <= idx && idx === 4); });
      const r = btn.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
      if (idx === 4) {
        mangaImpact(75); shake = 16; mAddSpeed(cx, cy, 40); mAddBurst(cx, cy, 190, '#ffbe0b');
        mAddDebris(cx, cy, 24, '#e61938'); mAddWord(cx, cy - 32, 'S-RANK!!', '神級!!', '#e61938'); punchSound(true);
      } else {
        mAddBurst(cx, cy, 65, '#111116'); mAddPuffs(cx, cy, 6, 4); mAddWord(cx, cy - 24, btn.textContent + '!', '', '#111116'); punchSound(false);
      }
      mangaHit(1);
    });
  });

  /* ==========================================================================
     WORLD 3: CUTE KAWAII JELLY LOGIC & POOLS
     ========================================================================== */
  const kPalette = ['#ff6ea9', '#5ce1c6', '#ffe066', '#c8a2ff', '#ff9e7d', '#74c7ff'];
  const kPenta = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  const kItems = [], kHalos = [], kWords = [], kRibbons = [];
  let kSparkles = 0;
  const kCountEl = document.getElementById('k-sparkle-count');

  function playChime(freq, delay = 0) {
    if (!sfxOn) return;
    ensureAudio();
    const t = actx.currentTime + delay;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.36);
  }
  function kSpawnCandy(x, y, count = 16, speed = 8) {
    const shapes = ['heart', 'star4', 'circle', 'flower'];
    for (let i = 0; i < count; i++) {
      const a = Math.random()*Math.PI*2, v = (0.35 + Math.random())*speed;
      kItems.push({
        x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v - 3.2, rot: Math.random()*6.28, vr: (Math.random()-0.5)*0.22,
        size: 7 + Math.random()*10, col: kPalette[Math.floor(Math.random()*kPalette.length)],
        shape: shapes[Math.floor(Math.random()*shapes.length)], life: 1, decay: 0.014 + Math.random()*0.012
      });
    }
    kSparkles += count; kCountEl.textContent = kSparkles; bumpCombo(1);
  }
  function kSpawnHalo(x, y, maxR = 110, rainbow = false) { kHalos.push({ x, y, r: 10, maxR, life: 1, rainbow, col: kPalette[Math.floor(Math.random()*kPalette.length)] }); }
  function kSpawnWord(x, y, text, col = '#ff6ea9') { kWords.push({ x, y, vy: -2.4, text, col, life: 1, scale: 0.2, rot: (Math.random()-0.5)*0.25 }); }

  // Mochi Button
  const kMochiBtn = document.getElementById('k-mochi-btn');
  const kMSX = new Spring(1, 320, 9), kMSY = new Spring(1, 320, 9);
  const kCuteWords = ['POYO! ♪', 'KYUN! ♡', 'POP! ✨', 'MOCHI!', 'FUWA~'];
  kMochiBtn.addEventListener('pointerdown', () => { kMSX.t = 1.28; kMSY.t = 0.72; playTone(260, 420, 0.09, 'sine', 0.16); });
  kMochiBtn.addEventListener('click', () => {
    kMSX.t = 1; kMSY.t = 1; kMSX.v = -6.5; kMSY.v = 8.5;
    const r = kMochiBtn.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
    kSpawnCandy(cx, cy, 24, 10); kSpawnHalo(cx, cy, 130, false);
    kSpawnWord(cx, cy - 28, kCuteWords[Math.floor(Math.random()*kCuteWords.length)], '#ff6ea9');
    playTone(420, 980, 0.1, 'sine', 0.16);
  });

  // Bubblegum Toggle
  const kTaffy = document.getElementById('k-taffy-toggle'), kTaffyKnob = document.getElementById('k-taffy-knob');
  const kTX = new Spring(0, 320, 11); let kTaffyOn = false;
  kTaffy.addEventListener('click', () => {
    kTaffyOn = !kTaffyOn; kTaffy.classList.toggle('on', kTaffyOn);
    kTaffyKnob.textContent = kTaffyOn ? '🤩' : '😴'; kTX.t = kTaffyOn ? 55 : 0;
    const r = kTaffy.getBoundingClientRect(), cx = kTaffyOn ? r.right - 22 : r.left + 22, cy = r.top + r.height/2;
    kSpawnCandy(cx, cy, 16, 7); kSpawnHalo(cx, cy, 85, false);
    kSpawnWord(cx, cy - 26, kTaffyOn ? 'YAY!! ★' : 'ZZZ~', kTaffyOn ? '#5ce1c6' : '#c8a2ff');
    playTone(kTaffyOn ? 380 : 620, kTaffyOn ? 920 : 310, 0.1, 'sine', 0.15);
  });

  // 5-Star Rating
  const kStars = [...document.querySelectorAll('.star-btn')];
  kStars.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      kStars.forEach((b, j) => { b.classList.toggle('lit', j <= idx); b.textContent = j <= idx ? '★' : '☆'; });
      const r = btn.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
      if (idx === 4) {
        kSpawnCandy(cx, cy, 42, 13); kSpawnHalo(cx, cy, 210, true); kSpawnHalo(cx, cy, 130, true);
        kSpawnWord(cx, cy - 36, 'MAGICAL 5★!!', '#ff6ea9');
        [0,1,2,3,4,5].forEach((n, k) => playChime(kPenta[n], k*0.055));
      } else {
        kSpawnCandy(cx, cy, 10, 6); kSpawnHalo(cx, cy, 65, false); playChime(kPenta[idx], 0);
      }
    });
  });

  // Mood Slider
  const kMoodTrack = document.getElementById('k-mood-track'), kMoodFill = document.getElementById('k-mood-fill'), kMoodFace = document.getElementById('k-mood-face');
  let kMDrag = false, kLastMX = 0;
  function updateKMood(cx) {
    const r = kMoodTrack.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (cx - r.left) / r.width));
    const vel = cx - kLastMX; kLastMX = cx;
    kMoodFill.style.width = (pct * 100) + '%'; kMoodFace.style.left = (pct * 100) + '%';
    const stretch = 1 + Math.min(0.45, Math.abs(vel) * 0.025);
    kMoodFace.style.transform = `scale(${stretch.toFixed(2)}, ${(1/Math.sqrt(stretch)).toFixed(2)}) rotate(${Math.max(-18, Math.min(18, vel*0.7))}deg)`;
    kMoodFace.textContent = Math.abs(vel) > 10 ? '>w<' : (pct > 0.75 ? '✧ᴗ✧' : pct < 0.25 ? '・ᴥ・' : '•ᴗ•');
    const fx = r.left + pct * r.width, fy = r.top + r.height/2;
    kRibbons.push({ x: fx, y: fy, life: 1, col: kPalette[Math.floor(pct * 5.99)] });
    if (Math.abs(vel) > 4) kSpawnCandy(fx, fy, 1, 4);
  }
  kMoodTrack.addEventListener('pointerdown', (e) => { kMDrag = true; kLastMX = e.clientX; updateKMood(e.clientX); playTone(440, 660, 0.08, 'sine', 0.12); });
  addEventListener('pointermove', (e) => { if (kMDrag) updateKMood(e.clientX); });
  addEventListener('pointerup', () => { if (kMDrag) { kMDrag = false; kMoodFace.style.transform = 'scale(1,1)'; kMoodFace.textContent = '•ᴗ•'; } });

  // Stamp Checkboxes
  document.querySelectorAll('.stamp-card').forEach(card => {
    card.addEventListener('click', () => {
      const on = card.classList.toggle('stamped');
      const r = card.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
      kSpawnCandy(cx, cy, on ? 16 : 6, 7);
      if (on) kSpawnWord(cx, cy - 26, card.dataset.ico + ' STAMP!', '#ff9e7d');
      playTone(on ? 360 : 520, on ? 840 : 340, 0.09, 'sine', 0.14);
    });
  });

  // Candy Tabs
  const kCandyPill = document.getElementById('k-candy-pill');
  const kTabX = new Spring(0, 290, 11);
  document.querySelectorAll('.candy-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.i); kTabX.t = i * 100;
      const r = btn.getBoundingClientRect();
      kSpawnCandy(r.left + r.width/2, r.top + r.height/2, 12, 6); playChime(kPenta[i + 1], 0);
    });
  });

  /* ==========================================================================
     WORLD 4: STYLISH 3D CHROME LOGIC & POOLS
     ========================================================================== */
  const pShards = [], pRings = [];
  function glassChime(freq = 880, spread = 3) {
    if (!sfxOn) return;
    ensureAudio();
    const now = actx.currentTime;
    for (let i = 0; i < spread; i++) {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(freq * (1 + i * 0.25), now + i * 0.025);
      g.gain.setValueAtTime(0.08 / (i + 1), now + i * 0.025);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.45 + i * 0.08);
      o.connect(g); g.connect(actx.destination); o.start(now + i * 0.025); o.stop(now + 0.55 + i * 0.08);
    }
  }
  function pSpawnBurst(x, y, count = 26) {
    for (let i = 0; i < count; i++) {
      const a = Math.random()*Math.PI*2, spd = 3 + Math.random()*11;
      pShards.push({
        x, y, vx: Math.cos(a)*spd, vy: Math.sin(a)*spd,
        rx: Math.random()*6, ry: Math.random()*6, vrx: (Math.random()-0.5)*0.25, vry: (Math.random()-0.5)*0.25,
        size: 6 + Math.random()*11, hue: (i*22 + Math.random()*40) % 360, life: 1, decay: 0.014 + Math.random()*0.012
      });
    }
    pRings.push({ x, y, r: 16, maxR: 165, tilt: 0.35 + Math.random()*0.5, rot: Math.random()*3, life: 1, hue: Math.random()*360 });
    bumpCombo(1);
  }

  // Real-Time 3D Icosahedron Geometry
  const pCanvas = document.getElementById('prism-widget'), pCtx = pCanvas.getContext('2d');
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],[0,-1,phi],[0,1,phi],
    [0,-1,-phi],[0,1,-phi],[phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]
  ].map(v => { const l = Math.hypot(...v); return [v[0]/l, v[1]/l, v[2]/l]; });
  const pFaces = [
    [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
    [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]
  ].map((idx, i) => {
    const v0 = rawVerts[idx[0]], v1 = rawVerts[idx[1]], v2 = rawVerts[idx[2]];
    const cx = (v0[0]+v1[0]+v2[0])/3, cy = (v0[1]+v1[1]+v2[1])/3, cz = (v0[2]+v1[2]+v2[2])/3;
    const len = Math.hypot(cx, cy, cz);
    return { idx, normal: [cx/len, cy/len, cz/len], explode: 0, vel: 0, hueShift: i * 18 };
  });
  let pRotX = 0.4, pRotY = 0, pTRotX = 0.4, pTRotY = 0;
  pCanvas.addEventListener('pointermove', (e) => {
    const r = pCanvas.getBoundingClientRect();
    pTRotY = ((e.clientX - r.left)/r.width - 0.5) * 2.8;
    pTRotX = ((e.clientY - r.top)/r.height - 0.5) * 2.2;
  });
  pCanvas.addEventListener('click', () => {
    pFaces.forEach(f => { f.vel = 6.5 + Math.random()*5; });
    const r = pCanvas.getBoundingClientRect();
    pSpawnBurst(r.left + r.width/2, r.top + r.height/2, 34); glassChime(740, 5);
  });
  function rot3D(v, ax, ay) {
    const [x, y, z] = v;
    const cy = Math.cos(ay), sy = Math.sin(ay), x1 = x*cy - z*sy, z1 = x*sy + z*cy;
    const cx = Math.cos(ax), sx = Math.sin(ax);
    return [x1, y*cx - z1*sx, y*sx + z1*cx];
  }

  // 3D Holo Card
  const pHoloCard = document.getElementById('p-holo-card'), pHoloSheen = document.getElementById('p-holo-sheen');
  let pFlip = 0, pCurFlip = 0, pCardRX = 0, pCardRY = 0;
  pHoloCard.addEventListener('pointermove', (e) => {
    const r = pHoloCard.getBoundingClientRect(), px = (e.clientX - r.left)/r.width, py = (e.clientY - r.top)/r.height;
    pCardRY = (px - 0.5)*32; pCardRX = (0.5 - py)*28;
    pHoloSheen.style.transform = `translate(${(px-0.5)*60}%, ${(py-0.5)*60}%) rotate(${px*180}deg)`;
  });
  pHoloCard.addEventListener('pointerleave', () => { pCardRX = 0; pCardRY = 0; });
  pHoloCard.addEventListener('click', () => {
    pFlip += 360; const r = pHoloCard.getBoundingClientRect();
    pSpawnBurst(r.left + r.width/2, r.top + r.height/2, 22); glassChime(988, 4);
  });

  // Chrome Rotary Dial
  const pDialOut = document.getElementById('p-dial-outer'), pDialIn = document.getElementById('p-dial-inner'), pDialRead = document.getElementById('p-dial-read');
  let pDialAng = 0, pDialVel = 0, pDialDrag = false, pPrevAng = 0;
  function getDialAng(e) { const r = pDialOut.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height/2), e.clientX - (r.left + r.width/2)); }
  pDialOut.addEventListener('pointerdown', (e) => { pDialDrag = true; pPrevAng = getDialAng(e); pDialOut.style.cursor = 'grabbing'; });
  addEventListener('pointermove', (e) => {
    if (!pDialDrag) return;
    const a = getDialAng(e); let delta = a - pPrevAng;
    if (delta > Math.PI) delta -= Math.PI*2; if (delta < -Math.PI) delta += Math.PI*2;
    pPrevAng = a; pDialAng += delta * 57.2958; pDialVel = delta * 57.2958;
    if (Math.abs(pDialVel) > 6) {
      const r = pDialOut.getBoundingClientRect(), rad = (pDialAng - 90)*Math.PI/180;
      pShards.push({
        x: r.left + r.width/2 + Math.cos(rad)*52, y: r.top + r.height/2 + Math.sin(rad)*52,
        vx: Math.cos(rad + 1.4)*Math.sign(pDialVel)*5, vy: Math.sin(rad + 1.4)*Math.sign(pDialVel)*5,
        rx: 0, ry: 0, vrx: 0.2, vry: 0.2, size: 5, hue: ((pDialAng % 360) + 360) % 360, life: 0.9, decay: 0.03
      });
    }
  });
  addEventListener('pointerup', () => { pDialDrag = false; pDialOut.style.cursor = 'grab'; });

  // Liquid Mercury Tabs
  const pMercPill = document.getElementById('p-merc-pill'), pMercBtns = [...document.querySelectorAll('.merc-btn')];
  const pMercX = new Spring(0, 320, 13);
  pMercBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      pMercBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active'); pMercX.t = i * 100;
      const r = btn.getBoundingClientRect(); pSpawnBurst(r.left + r.width/2, r.top + r.height/2, 14); glassChime(660 + i*180, 3);
    });
  });

  /* ==========================================================================
     WORLD 5: RETRO 16-BIT ARCADE LOGIC & POOLS
     ========================================================================== */
  const rParts = [], rExplosions = [], rNums = [], rBeams = [], rBolts = [];
  let rScore = 0, rHP = 100;
  const rScoreEl = document.getElementById('r-score');
  const toP = (v) => Math.floor(v / PX_SCALE);

  function addRScore(n) { rScore += n; rScoreEl.textContent = String(rScore).padStart(6, '0'); bumpCombo(1); }
  function chipTone(freq, endF, dur = 0.12, type = 'square', vol = 0.1) {
    if (!sfxOn) return;
    ensureAudio();
    const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    o.frequency.setValueAtTime((freq + endF)/2, t + dur*0.45);
    o.frequency.setValueAtTime(endF, t + dur*0.8);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + dur + 0.01);
  }
  function chipBoom() {
    if (!sfxOn) return;
    ensureAudio();
    const dur = 0.22, buf = actx.createBuffer(1, actx.sampleRate * dur, actx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const v = i % 6 === 0 ? (Math.random()*2 - 1) : (d[i-1] || 0);
      d[i] = v * (1 - i / d.length);
    }
    const s = actx.createBufferSource(); s.buffer = buf;
    const g = actx.createGain(); g.gain.value = 0.16;
    s.connect(g); g.connect(actx.destination); s.start();
  }
  function rSpawnBurst(sx, sy, count = 18, cols = ['#ffd93d', '#ff2e63', '#fff']) {
    const x = toP(sx), y = toP(sy);
    for (let i = 0; i < count; i++) {
      const a = Math.random()*Math.PI*2, spd = 0.8 + Math.random()*3.2;
      rParts.push({ x, y, vx: Math.cos(a)*spd, vy: Math.sin(a)*spd - 1.1, size: Math.random() > 0.5 ? 2 : 3, col: cols[Math.floor(Math.random()*cols.length)], life: 1, decay: 0.03 + Math.random()*0.03, grav: 0.12 });
    }
  }
  function rSpawnExp(sx, sy, maxR = 14) { rExplosions.push({ x: toP(sx), y: toP(sy), r: 3, maxR, life: 1 }); }
  function rSpawnDmg(sx, sy, txt, col = '#ffd93d') { rNums.push({ x: toP(sx), y: toP(sy), vy: -1.8, txt, col, life: 1 }); }
  function rSpawnBolt(x1, y1, x2, y2, col = '#ffd93d') {
    const pts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      pts.push([toP(x1 + (x2-x1)*t) + (i>0 && i<6 ? (Math.random()-0.5)*14 : 0), toP(y1 + (y2-y1)*t) + (i>0 && i<6 ? (Math.random()-0.5)*12 : 0)]);
    }
    rBolts.push({ pts, col, life: 1 });
  }

  // Retro Super Button
  const rSuperBtn = document.getElementById('r-super-btn');
  rSuperBtn.addEventListener('click', () => {
    const r = rSuperBtn.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
    const crit = Math.random() > 0.6, dmg = crit ? 9999 : Math.floor(420 + Math.random()*550);
    rSpawnExp(cx + (Math.random()-0.5)*40, cy + (Math.random()-0.5)*18, crit ? 18 : 11);
    rSpawnBurst(cx, cy, crit ? 32 : 16, crit ? ['#ffd93d','#ff2e63','#fff','#08d9d6'] : ['#ff2e63','#ffd93d','#fff']);
    rSpawnDmg(cx, cy - 26, crit ? 'CRIT ' + dmg + '!' : String(dmg), crit ? '#ffd93d' : '#fff');
    shake = crit ? 12 : 6; addRScore(dmg);
    crit ? chipBoom() : chipTone(520, 140, 0.11, 'square', 0.11);
  });

  // Retro Boss HP Bar
  const rHpReal = document.getElementById('r-hp-real'), rHpDelay = document.getElementById('r-hp-delay');
  function renderRHP() {
    rHpReal.style.width = rHP + '%';
    rHpReal.style.background = rHP <= 25 ? '#ff2e63' : rHP <= 55 ? '#ffd93d' : '#42e695';
    setTimeout(() => { rHpDelay.style.width = rHP + '%'; }, 160);
  }
  document.getElementById('r-hit-btn').addEventListener('click', () => {
    const r = rHpReal.parentElement.getBoundingClientRect(), tipX = r.left + (rHP/100)*r.width, cy = r.top + r.height/2;
    rHP = Math.max(0, rHP - 25); renderRHP();
    rSpawnBurst(tipX, cy, 20, ['#ff2e63','#ffd93d','#fff']); rSpawnExp(tipX, cy, 10);
    rSpawnDmg(tipX, cy - 22, '-2500', '#ff2e63'); shake = 9; addRScore(2500);
    if (rHP === 0) {
      rSpawnExp(r.left + r.width/2, cy, 26); rSpawnBurst(r.left + r.width/2, cy, 45, ['#ffd93d','#ff2e63','#08d9d6','#fff']);
      rSpawnDmg(r.left + r.width/2, cy - 34, 'K.O.!!', '#ffd93d'); chipBoom();
      setTimeout(() => { rHP = 100; renderRHP(); }, 1100);
    } else { chipTone(280, 75, 0.14, 'sawtooth', 0.12); }
  });
  document.getElementById('r-heal-btn').addEventListener('click', () => {
    rHP = Math.min(100, rHP + 35); renderRHP();
    const r = rHpReal.parentElement.getBoundingClientRect();
    rSpawnBurst(r.left + r.width/2, r.top + 12, 18, ['#42e695','#08d9d6','#fff']);
    rSpawnDmg(r.left + r.width/2, r.top - 16, '+3500 HP', '#42e695'); chipTone(440, 880, 0.16, 'triangle', 0.12);
  });

  // Retro Thruster Slider
  const rTrack = document.getElementById('r-px-track'), rFill = document.getElementById('r-px-fill'), rThumb = document.getElementById('r-px-thumb');
  let rDrag = false, rLastX = 0;
  function moveRSlider(cx) {
    const r = rTrack.getBoundingClientRect(), pct = Math.max(0, Math.min(1, (cx - r.left)/r.width));
    const vel = cx - rLastX; rLastX = cx;
    rFill.style.width = (pct*100) + '%'; rThumb.style.left = (pct*100) + '%';
    if (Math.abs(vel) > 2) {
      const tx = r.left + pct*r.width, ty = r.top + r.height/2;
      for (let i = 0; i < 3; i++) {
        rParts.push({ x: toP(tx), y: toP(ty) + (Math.random()-0.5)*4, vx: -Math.sign(vel)*(1.2 + Math.random()*2.5), vy: (Math.random()-0.5)*1.4, size: 2, col: Math.random() > 0.4 ? '#ffd93d' : '#ff2e63', life: 0.9, decay: 0.06, grav: -0.02 });
      }
      addRScore(15);
    }
  }
  rTrack.addEventListener('pointerdown', (e) => { rDrag = true; rLastX = e.clientX; moveRSlider(e.clientX); chipTone(320, 620, 0.06); });
  addEventListener('pointermove', (e) => { if (rDrag) moveRSlider(e.clientX); });
  addEventListener('pointerup', () => { rDrag = false; });

  // Retro Mecha Switch
  const rMecha = document.getElementById('r-mecha-toggle');
  rMecha.addEventListener('click', () => {
    const on = rMecha.classList.toggle('on'), r = rMecha.getBoundingClientRect();
    rSpawnBolt(r.left, r.top + r.height/2, r.right, r.top + r.height/2, on ? '#42e695' : '#ffd93d');
    rSpawnBolt(r.left, r.top + r.height/2, r.right, r.top + r.height/2, '#fff');
    rSpawnBurst(on ? r.right - 16 : r.left + 16, r.top + r.height/2, 16, [on ? '#42e695' : '#ff2e63', '#ffd93d', '#fff']);
    shake = 5; chipTone(on ? 300 : 600, on ? 900 : 200, 0.1, 'square', 0.1); addRScore(500);
  });

  // Retro Fighter Select Tabs
  const rFighters = [...document.querySelectorAll('.fighter-tab')];
  rFighters.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      rFighters.forEach(b => b.classList.remove('active')); btn.classList.add('active');
      const r = btn.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
      rBeams.push({ x: toP(cx), y: toP(cy), w: 10, col: btn.dataset.c, life: 1 });
      rSpawnBurst(cx, cy, 18, [btn.dataset.c, '#fff', '#ffd93d']);
      rSpawnDmg(cx, r.top - 12, 'READY!', btn.dataset.c);
      chipTone(440 + i*110, 880 + i*110, 0.14, 'square', 0.09); addRScore(250);
    });
  });

  /* ==========================================================================
     WORLD SWITCHING LOGIC (CLEAN POOL RESET + CANVAS MODE SWITCH)
     ========================================================================== */
  function clearAllVFX() {
    [cParticles, cRings, cBolts, cTexts, cSlashes,
     mPuffs, mDebris, mBursts, mSlashes, mWords, mSpeedLines,
     kItems, kHalos, kWords, kRibbons,
     pShards, pRings,
     rParts, rExplosions, rNums, rBeams, rBolts].forEach(arr => arr.length = 0);
    shake = 0; stage.style.transform = '';
    stage.classList.remove('glitch-invert', 'impact-invert');
  }

  const dockBtns = [...document.querySelectorAll('.dock-btn')];
  const worldViews = [...document.querySelectorAll('.world-view')];

  dockBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.w;
      if (target === activeWorld) return;
      activeWorld = target;
      document.body.dataset.world = target;
      dockBtns.forEach(b => b.classList.toggle('active', b === btn));
      worldViews.forEach(v => v.classList.toggle('active', v.id === 'world-' + target));
      clearAllVFX();
      resizeCanvas();
      playTone(420, 740, 0.08, 'triangle', 0.08);
    });
  });

  /* ==========================================================================
     DRAWING HELPERS & UNIFIED 60FPS ANIMATION LOOP
     ========================================================================== */
  function drawPoly(x, y, r, sides, rot) {
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const a = rot + (i/sides)*Math.PI*2;
      i === 0 ? ctx.moveTo(x + Math.cos(a)*r, y + Math.sin(a)*r) : ctx.lineTo(x + Math.cos(a)*r, y + Math.sin(a)*r);
    }
    ctx.closePath();
  }
  function drawHeart(s) {
    ctx.beginPath(); ctx.moveTo(0, s*0.35);
    ctx.bezierCurveTo(-s, -s*0.4, -s*0.6, -s, 0, -s*0.35);
    ctx.bezierCurveTo(s*0.6, -s, s, -s*0.4, 0, s*0.35); ctx.closePath();
  }
  function drawStar4(s) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i/8)*Math.PI*2, r = i % 2 === 0 ? s : s*0.36;
      i === 0 ? ctx.moveTo(Math.cos(a)*r, Math.sin(a)*r) : ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r);
    }
    ctx.closePath();
  }
  function drawFlower(s) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i/5)*Math.PI*2; ctx.moveTo(0, 0);
      ctx.arc(Math.cos(a)*s*0.55, Math.sin(a)*s*0.55, s*0.45, 0, Math.PI*2);
    }
  }
  function drawPxLine(x0, y0, x1, y1, col) {
    ctx.fillStyle = col;
    const dist = Math.hypot(x1 - x0, y1 - y0);
    for (let i = 0; i <= dist; i++) {
      const t = dist === 0 ? 0 : i / dist;
      ctx.fillRect(Math.round(x0 + (x1-x0)*t), Math.round(y0 + (y1-y0)*t), 2, 2);
    }
  }

  let lt = performance.now();
  function loop(now) {
    const dt = Math.min(0.033, (now - lt) / 1000);
    lt = now;

    // Global Screen Shake
    if (shake > 0.25) {
      if (activeWorld === 'retro') {
        stage.style.transform = `translate(${Math.round((Math.random()-0.5)*shake)*2}px, ${Math.round((Math.random()-0.5)*shake)*2}px)`;
      } else {
        stage.style.transform = `translate3d(${((Math.random()-0.5)*shake*2).toFixed(1)}px, ${((Math.random()-0.5)*shake*2).toFixed(1)}px, 0)`;
      }
      shake *= Math.pow(0.001, dt);
    } else { stage.style.transform = ''; shake = 0; }

    /* ----- RENDER ACTIVE WORLD ----- */
    if (activeWorld === 'cyber') {
      if (cCharging) {
        cChargeAmt = Math.min(1, cChargeAmt + dt * 1.15);
        cChargeFill.style.transform = `scaleX(${cChargeAmt})`;
        const r = cBreachBtn.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
        if (Math.random() < 0.65) {
          const ang = Math.random()*Math.PI*2, dist = 55 + Math.random()*55;
          cSpawnBolt(cx + Math.cos(ang)*dist, cy + Math.sin(ang)*dist, cx, cy, cChargeAmt > 0.5 ? '#ff006e' : '#00f5ff', 14);
        }
        shake = Math.max(shake, cChargeAmt * 5);
      }
      cBreachBtn.style.transform = `scale(${cBtnSX.step(dt).toFixed(3)}, ${cBtnSY.step(dt).toFixed(3)})`;
      cRelayKnob.style.transform = `translateX(${cKnobX.step(dt).toFixed(2)}px) scaleX(${(1 + Math.abs(cKnobS.step(dt) - 1)*0.4).toFixed(3)})`;
      const tx = cTabX.step(dt);
      cTabInd.style.transform = `translateX(${tx.toFixed(2)}%) scaleX(${(1 + Math.min(0.45, Math.abs(cTabX.v)*0.0012)).toFixed(3)})`;

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = cSlashes.length - 1; i >= 0; i--) {
        const s = cSlashes[i]; s.life -= dt * 5.2;
        if (s.life <= 0) { cSlashes.splice(i, 1); continue; }
        ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.angle); ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color; ctx.shadowBlur = 18; ctx.shadowColor = s.color;
        const half = s.len*(1.2 - s.life*0.3)*0.5, w = 10*s.life;
        ctx.beginPath(); ctx.moveTo(-half, 0); ctx.lineTo(0, -w); ctx.lineTo(half, 0); ctx.lineTo(0, w); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-half*0.7, 0); ctx.lineTo(0, -w*0.35); ctx.lineTo(half*0.7, 0); ctx.lineTo(0, w*0.35); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      for (let i = cRings.length - 1; i >= 0; i--) {
        const rg = cRings[i]; rg.life -= dt * 2.6;
        if (rg.life <= 0) { cRings.splice(i, 1); continue; }
        rg.r += (rg.maxR - rg.r)*Math.min(1, dt*11); rg.rot += dt*1.6;
        ctx.save(); ctx.globalAlpha = rg.life; ctx.strokeStyle = rg.color; ctx.lineWidth = 4*rg.life;
        ctx.shadowBlur = 16; ctx.shadowColor = rg.color; drawPoly(rg.x, rg.y, rg.r, rg.sides, rg.rot); ctx.stroke(); ctx.restore();
      }
      for (let i = cBolts.length - 1; i >= 0; i--) {
        const b = cBolts[i]; b.life -= dt * 6.5;
        if (b.life <= 0) { cBolts.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = b.life; ctx.strokeStyle = b.color; ctx.lineWidth = 3*b.life;
        ctx.shadowBlur = 14; ctx.shadowColor = b.color; ctx.beginPath();
        b.pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
        ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.1; ctx.stroke(); ctx.restore();
      }
      for (let i = cParticles.length - 1; i >= 0; i--) {
        const p = cParticles[i]; p.life -= p.decay;
        if (p.life <= 0) { cParticles.splice(i, 1); continue; }
        p.x += p.vx; p.y += p.vy;
        if (p.type === 'hex') {
          p.vy += 0.25; p.rot += p.vrot;
          ctx.save(); ctx.globalAlpha = p.life; ctx.strokeStyle = p.color; ctx.fillStyle = p.color; ctx.lineWidth = 1.6;
          drawPoly(p.x, p.y, p.size*p.life, 6, p.rot); ctx.stroke(); ctx.globalAlpha = p.life*0.25; ctx.fill(); ctx.restore();
        } else {
          p.vx *= 0.94; p.vy *= 0.94;
          ctx.save(); ctx.globalAlpha = p.life; ctx.strokeStyle = p.color; ctx.lineWidth = p.size*p.life; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx*2.4, p.y - p.vy*2.4); ctx.stroke(); ctx.restore();
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      for (let i = cTexts.length - 1; i >= 0; i--) {
        const t = cTexts[i]; t.life -= dt * 1.7;
        if (t.life <= 0) { cTexts.splice(i, 1); continue; }
        t.y += t.vy; t.vy *= 0.94; t.scale += (1 - t.scale)*dt*12;
        ctx.save(); ctx.translate(t.x, t.y); ctx.scale(t.scale, t.scale); ctx.globalAlpha = Math.min(1, t.life*1.4);
        ctx.font = '900 16px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillStyle = '#ff006e'; ctx.fillText(t.txt, 2, 1); ctx.fillStyle = t.color; ctx.fillText(t.txt, 0, 0); ctx.restore();
      }
      cPartsEl.textContent = cParticles.length + cRings.length + cBolts.length + cSlashes.length;
    }

    else if (activeWorld === 'manga') {
      mSmashBtn.style.transform = `skewX(-8deg) scale(${mBSX.step(dt).toFixed(3)}, ${mBSY.step(dt).toFixed(3)})`;
      const kx = mKnobX.step(dt);
      mSlamKnob.style.transform = `translateX(${kx.toFixed(2)}px) scaleX(${(1 + Math.min(0.95, Math.abs(mKnobX.v)*0.0022)).toFixed(3)})`;

      ctx.clearRect(0, 0, W, H);
      for (let i = mSpeedLines.length - 1; i >= 0; i--) {
        const s = mSpeedLines[i]; s.life -= dt * 4.5;
        if (s.life <= 0) { mSpeedLines.splice(i, 1); continue; }
        const r1 = 120 + (1 - s.life)*80, r2 = Math.max(W, H)*1.2;
        ctx.save(); ctx.globalAlpha = s.life*0.85; ctx.fillStyle = '#111116'; ctx.beginPath();
        const a1 = s.angle - 0.008*s.w*s.life, a2 = s.angle + 0.008*s.w*s.life;
        ctx.moveTo(s.cx + Math.cos(s.angle)*r1, s.cy + Math.sin(s.angle)*r1);
        ctx.lineTo(s.cx + Math.cos(a1)*r2, s.cy + Math.sin(a1)*r2);
        ctx.lineTo(s.cx + Math.cos(a2)*r2, s.cy + Math.sin(a2)*r2); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      for (let i = mBursts.length - 1; i >= 0; i--) {
        const b = mBursts[i]; b.life -= dt * 3.8;
        if (b.life <= 0) { mBursts.splice(i, 1); continue; }
        b.r += (b.maxR - b.r)*Math.min(1, dt*14);
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot); ctx.globalAlpha = b.life; ctx.beginPath();
        const pts = b.spikes * 2;
        for (let k = 0; k < pts; k++) {
          const a = (k/pts)*Math.PI*2, rad = k % 2 === 0 ? b.r : b.r*0.42;
          k === 0 ? ctx.moveTo(Math.cos(a)*rad, Math.sin(a)*rad) : ctx.lineTo(Math.cos(a)*rad, Math.sin(a)*rad);
        }
        ctx.closePath(); ctx.fillStyle = b.col; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = '#111116'; ctx.stroke(); ctx.restore();
      }
      for (let i = mPuffs.length - 1; i >= 0; i--) {
        const p = mPuffs[i]; p.life -= p.decay;
        if (p.life <= 0) { mPuffs.splice(i, 1); continue; }
        p.x += p.vx; p.y += p.vy; p.vx *= 0.92; p.vy *= 0.92;
        const rad = Math.max(1, p.r*(0.5 + (1 - p.life)*0.9)*Math.min(1, p.life*2));
        ctx.save(); ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI*2); ctx.fillStyle = p.col; ctx.fill();
        ctx.fillStyle = 'rgba(123,44,191,0.22)'; ctx.beginPath(); ctx.arc(p.x + rad*0.18, p.y + rad*0.18, Math.max(1, rad*0.72), 0, Math.PI*2); ctx.fill();
        ctx.lineWidth = 2.6; ctx.strokeStyle = '#111116'; ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI*2); ctx.stroke(); ctx.restore();
      }
      for (let i = mSlashes.length - 1; i >= 0; i--) {
        const s = mSlashes[i]; s.life -= dt * 5.2;
        if (s.life <= 0) { mSlashes.splice(i, 1); continue; }
        const mx = (s.x1 + s.x2)/2, my = (s.y1 + s.y2)/2;
        ctx.save(); ctx.globalAlpha = s.life; ctx.fillStyle = s.col; ctx.strokeStyle = '#111116'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(s.x1, s.y1);
        ctx.quadraticCurveTo(mx - 12*s.life, my - 26*s.life, s.x2, s.y2);
        ctx.quadraticCurveTo(mx + 6*s.life, my + 8*s.life, s.x1, s.y1); ctx.fill(); ctx.stroke(); ctx.restore();
      }
      for (let i = mDebris.length - 1; i >= 0; i--) {
        const d = mDebris[i]; d.life -= dt * 1.9;
        if (d.life <= 0) { mDebris.splice(i, 1); continue; }
        d.x += d.vx; d.y += d.vy; d.vy += 0.45; d.rot += d.vr;
        const sz = d.size * d.life;
        ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.rot); ctx.fillStyle = d.col;
        ctx.beginPath(); ctx.moveTo(-sz, -sz*0.4); ctx.lineTo(sz, -sz*0.8); ctx.lineTo(sz*0.6, sz); ctx.lineTo(-sz*0.8, sz*0.5); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      for (let i = mWords.length - 1; i >= 0; i--) {
        const w = mWords[i]; w.life -= dt * 1.45;
        if (w.life <= 0) { mWords.splice(i, 1); continue; }
        w.x += w.vx; w.y += w.vy; w.vy *= 0.91; w.scale += (1 - w.scale)*dt*14;
        ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(w.rot); ctx.scale(w.scale, w.scale);
        ctx.globalAlpha = Math.min(1, w.life*1.8); ctx.textAlign = 'center';
        ctx.font = 'italic 900 32px Impact, "Arial Black", sans-serif';
        ctx.lineWidth = 7; ctx.strokeStyle = '#111116'; ctx.strokeText(w.text, 0, 0); ctx.fillStyle = w.col; ctx.fillText(w.text, 0, 0);
        if (w.sub) { ctx.font = '900 18px sans-serif'; ctx.lineWidth = 5; ctx.strokeText(w.sub, 14, 22); ctx.fillStyle = '#fff'; ctx.fillText(w.sub, 14, 22); }
        ctx.restore();
      }
    }

    else if (activeWorld === 'mochi') {
      kMochiBtn.style.transform = `scale(${kMSX.step(dt).toFixed(3)}, ${kMSY.step(dt).toFixed(3)})`;
      const tx = kTX.step(dt), tS = 1 + Math.min(0.55, Math.abs(kTX.v)*0.0018);
      kTaffyKnob.style.transform = `translateX(${tx.toFixed(2)}px) scale(${tS.toFixed(3)}, ${(1/Math.sqrt(tS)).toFixed(3)})`;
      const cxTab = kTabX.step(dt), cS = 1 + Math.min(0.32, Math.abs(kTabX.v)*0.0008);
      kCandyPill.style.transform = `translateX(${cxTab.toFixed(2)}%) scale(${cS.toFixed(3)}, ${(1/cS).toFixed(3)})`;

      ctx.clearRect(0, 0, W, H);
      for (let i = kRibbons.length - 1; i >= 0; i--) {
        const rb = kRibbons[i]; rb.life -= dt * 2.6;
        if (rb.life <= 0) { kRibbons.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = rb.life*0.7; ctx.fillStyle = rb.col; ctx.beginPath(); ctx.arc(rb.x, rb.y, 11*rb.life, 0, Math.PI*2); ctx.fill(); ctx.restore();
      }
      for (let i = kHalos.length - 1; i >= 0; i--) {
        const h = kHalos[i]; h.life -= dt * 2.1;
        if (h.life <= 0) { kHalos.splice(i, 1); continue; }
        h.r += (h.maxR - h.r)*Math.min(1, dt*9);
        ctx.save(); ctx.globalAlpha = h.life;
        if (h.rainbow) {
          kPalette.forEach((col, k) => { ctx.strokeStyle = col; ctx.lineWidth = 4*h.life; ctx.beginPath(); ctx.arc(h.x, h.y, Math.max(2, h.r - k*6), 0, Math.PI*2); ctx.stroke(); });
        } else {
          ctx.strokeStyle = h.col; ctx.lineWidth = 5*h.life; ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, Math.PI*2); ctx.stroke();
        }
        ctx.restore();
      }
      for (let i = kItems.length - 1; i >= 0; i--) {
        const p = kItems[i]; p.life -= p.decay;
        if (p.life <= 0) { kItems.splice(i, 1); continue; }
        p.x += p.vx; p.y += p.vy; p.vy += 0.24; p.vx *= 0.97; p.rot += p.vr;
        const sz = p.size * Math.min(1, p.life*1.6);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.col; ctx.strokeStyle = '#3d2342'; ctx.lineWidth = 2.2;
        if (p.shape === 'heart') { drawHeart(sz); ctx.fill(); ctx.stroke(); }
        else if (p.shape === 'star4') { drawStar4(sz); ctx.fill(); ctx.stroke(); }
        else if (p.shape === 'flower') { drawFlower(sz*0.7); ctx.fill(); }
        else { ctx.beginPath(); ctx.arc(0, 0, sz*0.55, 0, Math.PI*2); ctx.fill(); ctx.stroke(); }
        ctx.restore();
      }
      for (let i = kWords.length - 1; i >= 0; i--) {
        const w = kWords[i]; w.life -= dt * 1.4;
        if (w.life <= 0) { kWords.splice(i, 1); continue; }
        w.y += w.vy; w.vy *= 0.93; w.scale += (1.05 - w.scale)*dt*12;
        ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(w.rot); ctx.scale(w.scale, w.scale);
        ctx.globalAlpha = Math.min(1, w.life*1.8); ctx.font = '900 22px "Nunito", ui-rounded, system-ui, sans-serif';
        ctx.textAlign = 'center'; ctx.lineWidth = 6; ctx.strokeStyle = '#3d2342'; ctx.lineJoin = 'round';
        ctx.strokeText(w.text, 0, 0); ctx.fillStyle = w.col; ctx.fillText(w.text, 0, 0); ctx.restore();
      }
    }

    else if (activeWorld === 'prism') {
      // 3D Icosahedron Reactor
      pRotY += (pTRotY + now*0.0006 - pRotY)*dt*4;
      pRotX += (pTRotX + Math.sin(now*0.0009)*0.2 - pRotX)*dt*4;
      pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
      const drawFaces = pFaces.map(f => {
        f.vel = (f.vel - f.explode*22*dt)*Math.exp(-3.8*dt);
        f.explode = Math.max(0, f.explode + f.vel*dt);
        const off = f.explode * 0.95;
        const pts = f.idx.map(vi => {
          const v = rawVerts[vi];
          return rot3D([v[0] + f.normal[0]*off, v[1] + f.normal[1]*off, v[2] + f.normal[2]*off], pRotX, pRotY);
        });
        return { f, pts, avgZ: (pts[0][2] + pts[1][2] + pts[2][2])/3, rn: rot3D(f.normal, pRotX, pRotY) };
      }).sort((a, b) => a.avgZ - b.avgZ);

      const cx = pCanvas.width/2, cy = pCanvas.height/2, sc = 112;
      drawFaces.forEach(({ f, pts, rn }) => {
        const proj = pts.map(([x, y, z]) => { const p = 3.6 / (3.6 - z); return [cx + x*sc*p, cy + y*sc*p]; });
        const light = Math.max(0.15, rn[0]*-0.4 + rn[1]*-0.6 + rn[2]*0.75);
        const hue = (f.hueShift + now*0.04 + rn[0]*80 + 360) % 360;
        pCtx.beginPath(); pCtx.moveTo(proj[0][0], proj[0][1]); pCtx.lineTo(proj[1][0], proj[1][1]); pCtx.lineTo(proj[2][0], proj[2][1]); pCtx.closePath();
        pCtx.fillStyle = `hsla(${hue}, 82%, ${26 + light*48}%, ${0.55 + light*0.35})`; pCtx.fill();
        pCtx.strokeStyle = `hsla(${hue}, 100%, 88%, 0.85)`; pCtx.lineWidth = 1.6; pCtx.stroke();
      });

      pCurFlip += (pFlip - pCurFlip)*Math.min(1, dt*8);
      pHoloCard.style.transform = `rotateX(${pCardRX.toFixed(1)}deg) rotateY(${(pCardRY + pCurFlip).toFixed(1)}deg)`;
      if (!pDialDrag) { pDialAng += pDialVel; pDialVel *= Math.pow(0.05, dt); }
      pDialIn.style.transform = `rotate(${pDialAng.toFixed(1)}deg)`;
      pDialRead.style.transform = `rotate(${(-pDialAng).toFixed(1)}deg)`;
      pDialRead.textContent = Math.round(((pDialAng % 360) + 360) % 360) + '°';

      const mx = pMercX.step(dt), ms = 1 + Math.min(0.42, Math.abs(pMercX.v)*0.0011);
      pMercPill.style.transform = `translateX(${mx.toFixed(2)}%) scale(${ms.toFixed(3)}, ${(1/Math.sqrt(ms)).toFixed(3)})`;

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = pRings.length - 1; i >= 0; i--) {
        const rg = pRings[i]; rg.life -= dt * 1.9;
        if (rg.life <= 0) { pRings.splice(i, 1); continue; }
        rg.r += (rg.maxR - rg.r)*Math.min(1, dt*8); rg.rot += dt*1.4;
        ctx.save(); ctx.translate(rg.x, rg.y); ctx.rotate(rg.rot); ctx.scale(1, rg.tilt);
        ctx.globalAlpha = rg.life; ctx.strokeStyle = `hsl(${rg.hue}, 95%, 78%)`; ctx.lineWidth = 3*rg.life;
        ctx.beginPath(); ctx.arc(0, 0, rg.r, 0, Math.PI*2); ctx.stroke(); ctx.restore();
      }
      for (let i = pShards.length - 1; i >= 0; i--) {
        const s = pShards[i]; s.life -= s.decay;
        if (s.life <= 0) { pShards.splice(i, 1); continue; }
        s.x += s.vx; s.y += s.vy; s.vx *= 0.96; s.vy *= 0.96; s.rx += s.vrx; s.ry += s.vry;
        const sz = s.size * s.life;
        ctx.save(); ctx.translate(s.x, s.y); ctx.scale(Math.cos(s.rx), Math.cos(s.ry)); ctx.globalAlpha = s.life;
        ctx.fillStyle = `hsl(${s.hue}, 92%, 76%)`;
        ctx.beginPath(); ctx.moveTo(0, -sz); ctx.lineTo(sz*0.85, sz*0.7); ctx.lineTo(-sz*0.85, sz*0.4); ctx.closePath();
        ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    else if (activeWorld === 'retro') {
      ctx.clearRect(0, 0, PW, PH);
      for (let i = rBeams.length - 1; i >= 0; i--) {
        const b = rBeams[i]; b.life -= dt * 4.2;
        if (b.life <= 0) { rBeams.splice(i, 1); continue; }
        const w = Math.max(1, Math.round(b.w * b.life));
        ctx.fillStyle = b.col; ctx.fillRect(Math.round(b.x - w/2), 0, w, PH);
        ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(b.x - Math.max(1, w/4)), 0, Math.max(1, Math.round(w/2)), PH);
      }
      for (let i = rExplosions.length - 1; i >= 0; i--) {
        const e = rExplosions[i]; e.life -= dt * 3.8;
        if (e.life <= 0) { rExplosions.splice(i, 1); continue; }
        e.r += (e.maxR - e.r)*dt*14;
        const rad = Math.round(e.r);
        ctx.fillStyle = e.life > 0.72 ? '#fff' : e.life > 0.45 ? '#ffd93d' : '#ff2e63';
        for (let dy = -rad; dy <= rad; dy += 2) {
          const dx = Math.floor(Math.sqrt(Math.max(0, rad*rad - dy*dy)));
          ctx.fillRect(e.x - dx, e.y + dy, dx*2, 2);
        }
        if (e.life < 0.65) {
          ctx.fillStyle = '#120d24';
          const inner = Math.round(rad*(0.75 - e.life));
          for (let dy = -inner; dy <= inner; dy += 2) {
            const dx = Math.floor(Math.sqrt(Math.max(0, inner*inner - dy*dy)));
            ctx.fillRect(e.x - dx, e.y + dy, dx*2, 2);
          }
        }
      }
      for (let i = rBolts.length - 1; i >= 0; i--) {
        const b = rBolts[i]; b.life -= dt * 7;
        if (b.life <= 0) { rBolts.splice(i, 1); continue; }
        for (let k = 0; k < b.pts.length - 1; k++) drawPxLine(b.pts[k][0], b.pts[k][1], b.pts[k+1][0], b.pts[k+1][1], b.col);
      }
      for (let i = rParts.length - 1; i >= 0; i--) {
        const p = rParts[i]; p.life -= p.decay;
        if (p.life <= 0) { rParts.splice(i, 1); continue; }
        p.x += p.vx; p.y += p.vy; p.vy += p.grav;
        ctx.fillStyle = p.col;
        const s = p.life > 0.35 ? p.size : 1;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), s, s);
      }
      for (let i = rNums.length - 1; i >= 0; i--) {
        const n = rNums[i]; n.life -= dt * 1.4;
        if (n.life <= 0) { rNums.splice(i, 1); continue; }
        n.y += n.vy; n.vy += 0.08;
        ctx.font = 'bold 9px monospace'; ctx.textAlign = 'center';
        ctx.fillStyle = '#000'; ctx.fillText(n.txt, Math.round(n.x) + 1, Math.round(n.y) + 1);
        ctx.fillStyle = n.col; ctx.fillText(n.txt, Math.round(n.x), Math.round(n.y));
      }
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();