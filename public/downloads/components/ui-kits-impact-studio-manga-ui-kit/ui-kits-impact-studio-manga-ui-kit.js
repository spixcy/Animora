(() => {
  /* ==========================================================================
     1. HIGH-DPI FULL-SCREEN CANVAS SETUP
     ========================================================================== */
  const canvas = document.getElementById('vfx-canvas');
  const ctx = canvas.getContext('2d');
  const stage = document.getElementById('stage');

  let W = innerWidth;
  let H = innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);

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

  /* ==========================================================================
     2. PROCEDURAL WEB AUDIO SYNTHESIZER (ZERO EXTERNAL ASSETS)
     ========================================================================== */
  let actx = null;
  let sfxOn = true;

  function ensureAudio() {
    if (!actx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) actx = new AudioCtx();
    }
    if (actx && actx.state === 'suspended') actx.resume();
  }

  function punchSound(heavy = true) {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const t = actx.currentTime;

    // Pitched triangle sub-drop
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(heavy ? 165 : 260, t);
    osc.frequency.exponentialRampToValueAtTime(28, t + (heavy ? 0.25 : 0.12));
    g.gain.setValueAtTime(heavy ? 0.34 : 0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (heavy ? 0.27 : 0.13));
    osc.connect(g);
    g.connect(actx.destination);
    osc.start(t);
    osc.stop(t + 0.3);

    // Decaying white-noise impact crack
    const dur = heavy ? 0.16 : 0.07;
    const len = Math.floor(actx.sampleRate * dur);
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    }
    const src = actx.createBufferSource();
    src.buffer = buf;
    const ng = actx.createGain();
    ng.gain.value = heavy ? 0.22 : 0.12;
    src.connect(ng);
    ng.connect(actx.destination);
    src.start(t);
  }

  function slashSound() {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1450, t);
    osc.frequency.exponentialRampToValueAtTime(175, t + 0.13);
    g.gain.setValueAtTime(0.11, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    osc.connect(g);
    g.connect(actx.destination);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  document.getElementById('sfx-btn').addEventListener('click', (e) => {
    sfxOn = !sfxOn;
    e.currentTarget.textContent = sfxOn ? 'SFX: ON' : 'SFX: OFF';
  });

  /* ==========================================================================
     3. COMBO HUD & SPRING PHYSICS ENGINE
     ========================================================================== */
  let combo = 0;
  let comboTimer = null;
  const comboBadge = document.getElementById('combo-badge');

  function hitCombo(n = 1) {
    combo += n;
    comboBadge.textContent = combo + ' HITS!!';
    comboBadge.style.transform = 'skewX(-10deg) scale(1.26)';
    setTimeout(() => {
      comboBadge.style.transform = 'skewX(-10deg) scale(1)';
    }, 90);
    clearTimeout(comboTimer);
    comboTimer = setTimeout(() => {
      combo = 0;
      comboBadge.textContent = '0 HITS';
    }, 3200);
  }

  class Spring {
    constructor(val = 0, k = 380, d = 16) {
      this.x = val;
      this.t = val;
      this.v = 0;
      this.k = k;
      this.d = d;
    }
    step(dt) {
      this.v = (this.v + (this.t - this.x) * this.k * dt) * Math.exp(-this.d * dt);
      this.x += this.v * dt;
      return this.x;
    }
  }

  /* ==========================================================================
     4. SAKUGA VFX POOLS & SPAWNERS
     ========================================================================== */
  const puffs = [];
  const debris = [];
  const bursts = [];
  const slashes = [];
  const sfxWords = [];
  const speedLines = [];
  let shake = 0;

  function impactFlash(ms = 70) {
    stage.classList.add('impact-invert');
    setTimeout(() => stage.classList.remove('impact-invert'), ms);
  }

  function addSpeedLines(cx, cy, count = 42) {
    for (let i = 0; i < count; i++) {
      speedLines.push({
        cx,
        cy,
        angle: (i / count) * Math.PI * 2 + Math.random() * 0.1,
        life: 1,
        w: 2 + Math.random() * 6
      });
    }
  }

  function addPuffs(x, y, count = 8, spread = 5, col = '#ffffff') {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = (0.4 + Math.random()) * spread;
      puffs.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 1.2,
        r: 10 + Math.random() * 16,
        life: 1,
        decay: 0.022 + Math.random() * 0.018,
        col
      });
    }
  }

  function addDebris(x, y, count = 14, col = '#111116') {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 5 + Math.random() * 13;
      debris.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 4,
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.4,
        size: 5 + Math.random() * 9,
        life: 1,
        col
      });
    }
  }

  function addBurst(x, y, maxR = 130, col = '#e61938') {
    bursts.push({
      x,
      y,
      r: 16,
      maxR,
      life: 1,
      spikes: 12 + Math.floor(Math.random() * 6),
      rot: Math.random() * 3,
      col
    });
  }

  function addSlash(x1, y1, x2, y2, col = '#e61938') {
    slashes.push({ x1, y1, x2, y2, life: 1, col });
  }

  function addWord(x, y, text, sub = '', col = '#e61938') {
    sfxWords.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 2.5,
      vy: -3.2,
      text,
      sub,
      col,
      rot: (Math.random() - 0.5) * 0.35,
      life: 1,
      scale: 2.15
    });
  }

  /* ==========================================================================
     5. INTERACTIVE SHONEN PANELS
     ========================================================================== */

  // CH. 01: SMASH CONFIRM
  const smashBtn = document.getElementById('smash-btn');
  const bSX = new Spring(1, 420, 14);
  const bSY = new Spring(1, 420, 14);
  const smashWords = [
    ['DON!!', 'ドン!!'],
    ['BAM!!', 'バァン!!'],
    ['DOGOON!!', 'ドゴォン!!'],
    ['SMASH!!', 'ゴッ!!']
  ];

  smashBtn.addEventListener('pointerdown', () => {
    bSX.t = 1.22;
    bSY.t = 0.72;
  });
  smashBtn.addEventListener('pointerleave', () => {
    bSX.t = 1;
    bSY.t = 1;
  });
  smashBtn.addEventListener('click', () => {
    bSX.t = 1;
    bSY.t = 1;
    bSX.v = -9;
    bSY.v = 11;
    const r = smashBtn.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const w = smashWords[Math.floor(Math.random() * smashWords.length)];

    impactFlash(70);
    shake = 18;
    addSpeedLines(cx, cy, 42);
    addBurst(cx, cy, 175, '#e61938');
    addBurst(cx, cy, 115, '#ffbe0b');
    addPuffs(cx, cy, 14, 7);
    addDebris(cx, cy, 22, '#111116');
    addDebris(cx, cy, 10, '#e61938');
    addWord(cx, cy - 36, w[0], w[1], '#e61938');
    punchSound(true);
    hitCombo(1);
  });

  // CH. 02: KATANA CHECKLIST
  document.querySelectorAll('.slash-item').forEach((item) => {
    const toggleItem = () => {
      const checked = item.classList.toggle('checked');
      item.setAttribute('aria-checked', String(checked));
      item.querySelector('.slash-box').textContent = checked ? '斬' : '';
      const r = item.getBoundingClientRect();
      addSlash(r.left - 36, r.bottom + 14, r.right + 36, r.top - 14, checked ? '#e61938' : '#111116');
      addDebris(r.left + r.width / 2, r.top + r.height / 2, 12, checked ? '#e61938' : '#111116');
      addPuffs(r.right, r.top + r.height / 2, 5, 4);
      addWord(r.right - 20, r.top - 10, checked ? 'SHING!!' : 'UNDO', checked ? 'ズバッ!' : '', '#111116');
      shake = 7;
      slashSound();
      hitCombo(1);
    };
    item.addEventListener('click', toggleItem);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleItem();
      }
    });
  });

  // CH. 03: LIMIT-BREAK METER
  const powerBar = document.getElementById('power-bar');
  const powerFill = document.getElementById('power-fill');
  const powerLabel = document.getElementById('power-label');
  let power = 20;

  function chargePower() {
    if (power >= 100) return;
    power = Math.min(100, power + 16);
    powerFill.style.width = power + '%';
    const r = powerBar.getBoundingClientRect();
    const tipX = r.left + (power / 100) * r.width;
    const cy = r.top + r.height / 2;

    addPuffs(tipX, cy, 6, 4.5, '#ffffff');
    addDebris(tipX, cy, 6, '#ffbe0b');
    shake = 6;
    punchSound(false);
    hitCombo(1);

    if (power >= 100) {
      impactFlash(90);
      shake = 22;
      addSpeedLines(r.left + r.width / 2, cy, 56);
      addBurst(r.left + r.width / 2, cy, 240, '#ffbe0b');
      addBurst(r.left + r.width / 2, cy, 155, '#e61938');
      addPuffs(r.left + r.width / 2, cy, 20, 9);
      addWord(r.left + r.width / 2, cy - 36, 'LIMIT BREAK!!', '限界突破!!', '#ffbe0b');
      punchSound(true);
      powerLabel.textContent = 'MAXIMUM OVERDRIVE!!';
      setTimeout(() => {
        power = 20;
        powerFill.style.width = '20%';
        powerLabel.textContent = 'CLICK RAPIDLY TO CHARGE (20%)';
      }, 550);
    } else {
      powerLabel.textContent = `CLICK RAPIDLY TO CHARGE (${Math.round(power)}%)`;
    }
  }

  powerBar.addEventListener('click', chargePower);
  powerBar.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      chargePower();
    }
  });

  setInterval(() => {
    if (power > 20 && power < 100) {
      power = Math.max(20, power - 2.2);
      powerFill.style.width = power + '%';
      powerLabel.textContent = `CLICK RAPIDLY TO CHARGE (${Math.round(power)}%)`;
    }
  }, 120);

  // CH. 04: WALL-SLAM TOGGLE
  const slamToggle = document.getElementById('slam-toggle');
  const slamKnob = document.getElementById('slam-knob');
  const sKnobX = new Spring(0, 520, 18);
  let slamOn = false;

  function flipSlam() {
    slamOn = !slamOn;
    slamToggle.classList.toggle('on', slamOn);
    slamToggle.setAttribute('aria-checked', String(slamOn));
    sKnobX.t = slamOn ? 60 : 0;

    const r = slamToggle.getBoundingClientRect();
    const wallX = slamOn ? r.right : r.left;
    const cy = r.top + r.height / 2;

    addPuffs(wallX, cy, 9, 5);
    addDebris(wallX, cy, 9, '#111116');
    addWord(wallX, cy - 28, slamOn ? 'BAM!!' : 'CLACK!', slamOn ? 'バンッ!' : 'カチッ', '#111116');
    shake = 8;
    punchSound(false);
    hitCombo(1);
  }

  slamToggle.addEventListener('click', flipSlam);
  slamToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flipSlam();
    }
  });

  // CH. 05: SKID-SMOKE SLIDER
  const dTrack = document.getElementById('drift-track');
  const dFill = document.getElementById('drift-fill');
  const dKnob = document.getElementById('drift-knob');
  let dDrag = false;
  let lastDX = 0;
  let skidCooldown = 0;

  function moveDrift(clientX) {
    const r = dTrack.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const vel = clientX - lastDX;
    lastDX = clientX;

    dFill.style.width = pct * 100 + '%';
    dKnob.style.left = pct * 100 + '%';
    dKnob.style.transform = `skewX(${Math.max(-35, Math.min(35, -10 - vel * 1.6))}deg)`;

    const kx = r.left + pct * r.width;
    const ky = r.top + r.height / 2;
    if (Math.abs(vel) > 4) {
      addPuffs(kx, ky + 6, 2, 3.2, '#ffffff');
      if (Math.abs(vel) > 14 && performance.now() > skidCooldown) {
        addWord(kx, ky - 26, 'ZUZAA!!', 'ズザァッ!', '#111116');
        skidCooldown = performance.now() + 260;
        slashSound();
        hitCombo(1);
      }
    }
  }

  dTrack.addEventListener('pointerdown', (e) => {
    dDrag = true;
    lastDX = e.clientX;
    dTrack.setPointerCapture(e.pointerId);
    moveDrift(e.clientX);
  });
  dTrack.addEventListener('pointermove', (e) => {
    if (dDrag) moveDrift(e.clientX);
  });
  const endDrift = () => {
    if (!dDrag) return;
    dDrag = false;
    dKnob.style.transform = 'skewX(-10deg)';
  };
  dTrack.addEventListener('pointerup', endDrift);
  dTrack.addEventListener('pointercancel', endDrift);

  // CH. 06: BATTLE GRADE
  const rankBtns = [...document.querySelectorAll('.rank-btn')];
  rankBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      rankBtns.forEach((b, j) => {
        b.classList.toggle('lit', j <= idx && idx < 4);
        b.classList.toggle('sss', j <= idx && idx === 4);
      });
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;

      if (idx === 4) {
        impactFlash(75);
        shake = 16;
        addSpeedLines(cx, cy, 40);
        addBurst(cx, cy, 190, '#ffbe0b');
        addDebris(cx, cy, 24, '#e61938');
        addWord(cx, cy - 32, 'S-RANK!!', '神級!!', '#e61938');
        punchSound(true);
      } else {
        addBurst(cx, cy, 65, '#111116');
        addPuffs(cx, cy, 6, 4);
        addWord(cx, cy - 24, btn.textContent + '!', '', '#111116');
        punchSound(false);
      }
      hitCombo(1);
    });
  });

  // BONUS: Click anywhere on open manga paper for instant ink slash
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, .slash-item, .power-bar, .slam-toggle, .drift-track')) return;
    const ang = (Math.random() - 0.5) * 1.6 - 0.5;
    const len = 75 + Math.random() * 50;
    const dx = Math.cos(ang) * len;
    const dy = Math.sin(ang) * len;
    addSlash(e.clientX - dx, e.clientY - dy, e.clientX + dx, e.clientY + dy, Math.random() > 0.35 ? '#111116' : '#e61938');
    addDebris(e.clientX, e.clientY, 8, '#111116');
    addPuffs(e.clientX, e.clientY, 3, 3.5);
    shake = Math.max(shake, 4);
    slashSound();
    hitCombo(1);
  });

  /* ==========================================================================
     6. 60FPS ANIMATION & SAKUGA RENDER LOOP
     ========================================================================== */
  let lt = performance.now();

  function loop(now) {
    const dt = Math.min(0.033, (now - lt) / 1000);
    lt = now;

    // Step UI Springs
    const sx = bSX.step(dt);
    const sy = bSY.step(dt);
    smashBtn.style.transform = `skewX(-8deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;

    const kx = sKnobX.step(dt);
    const smear = 1 + Math.min(0.95, Math.abs(sKnobX.v) * 0.0022);
    slamKnob.style.transform = `translateX(${kx.toFixed(2)}px) scaleX(${smear.toFixed(3)})`;

    // Directional Stage Shake
    if (shake > 0.25) {
      const ox = ((Math.random() - 0.5) * shake * 2).toFixed(1);
      const oy = ((Math.random() - 0.5) * shake * 2).toFixed(1);
      stage.style.transform = `translate3d(${ox}px, ${oy}px, 0)`;
      shake *= Math.pow(0.0008, dt);
    } else {
      stage.style.transform = '';
      shake = 0;
    }

    ctx.clearRect(0, 0, W, H);

    // 1. Full-screen Radial Speedlines
    for (let i = speedLines.length - 1; i >= 0; i--) {
      const s = speedLines[i];
      s.life -= dt * 4.5;
      if (s.life <= 0) { speedLines.splice(i, 1); continue; }
      const r1 = 120 + (1 - s.life) * 80;
      const r2 = Math.max(W, H) * 1.25;
      ctx.save();
      ctx.globalAlpha = s.life * 0.85;
      ctx.fillStyle = '#111116';
      ctx.beginPath();
      const a1 = s.angle - 0.008 * s.w * s.life;
      const a2 = s.angle + 0.008 * s.w * s.life;
      ctx.moveTo(s.cx + Math.cos(s.angle) * r1, s.cy + Math.sin(s.angle) * r1);
      ctx.lineTo(s.cx + Math.cos(a1) * r2, s.cy + Math.sin(a1) * r2);
      ctx.lineTo(s.cx + Math.cos(a2) * r2, s.cy + Math.sin(a2) * r2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 2. Spiky Manga Burst Polygons
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.life -= dt * 3.8;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      b.r += (b.maxR - b.r) * Math.min(1, dt * 14);
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.globalAlpha = b.life;
      ctx.beginPath();
      const pts = b.spikes * 2;
      for (let k = 0; k < pts; k++) {
        const a = (k / pts) * Math.PI * 2;
        const rad = k % 2 === 0 ? b.r : b.r * 0.42;
        if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fillStyle = b.col;
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#111116';
      ctx.stroke();
      ctx.restore();
    }

    // 3. Two-Tone Ink-Outlined Anime Smoke Puffs with Violet Inner Shadow
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.life -= p.decay;
      if (p.life <= 0) { puffs.splice(i, 1); continue; }
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.92;
      p.vy *= 0.92;
      const rad = Math.max(1, p.r * (0.5 + (1 - p.life) * 0.9) * Math.min(1, p.life * 2));
      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
      ctx.fillStyle = p.col;
      ctx.fill();
      // Violet crescent shadow inside puff
      ctx.fillStyle = 'rgba(123, 44, 191, 0.24)';
      ctx.beginPath();
      ctx.arc(p.x + rad * 0.18, p.y + rad * 0.18, Math.max(1, rad * 0.72), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = '#111116';
      ctx.beginPath();
      ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Razor Crescent Slashes
    for (let i = slashes.length - 1; i >= 0; i--) {
      const s = slashes[i];
      s.life -= dt * 5.2;
      if (s.life <= 0) { slashes.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = s.life;
      const mx = (s.x1 + s.x2) / 2;
      const my = (s.y1 + s.y2) / 2;
      ctx.fillStyle = s.col;
      ctx.strokeStyle = '#111116';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(s.x1, s.y1);
      ctx.quadraticCurveTo(mx - 12 * s.life, my - 26 * s.life, s.x2, s.y2);
      ctx.quadraticCurveTo(mx + 6 * s.life, my + 8 * s.life, s.x1, s.y1);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 5. Flying Angular Ink Debris Shards
    for (let i = debris.length - 1; i >= 0; i--) {
      const d = debris[i];
      d.life -= dt * 1.9;
      if (d.life <= 0) { debris.splice(i, 1); continue; }
      d.x += d.vx;
      d.y += d.vy;
      d.vy += 0.45;
      d.rot += d.vr;
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.rot);
      ctx.fillStyle = d.col;
      const sz = d.size * d.life;
      ctx.beginPath();
      ctx.moveTo(-sz, -sz * 0.4);
      ctx.lineTo(sz, -sz * 0.8);
      ctx.lineTo(sz * 0.6, sz);
      ctx.lineTo(-sz * 0.8, sz * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 6. Stroked Shonen Manga Lettering
    for (let i = sfxWords.length - 1; i >= 0; i--) {
      const w = sfxWords[i];
      w.life -= dt * 1.45;
      if (w.life <= 0) { sfxWords.splice(i, 1); continue; }
      w.x += w.vx;
      w.y += w.vy;
      w.vy *= 0.91;
      w.scale += (1 - w.scale) * dt * 14;
      ctx.save();
      ctx.translate(w.x, w.y);
      ctx.rotate(w.rot);
      ctx.scale(w.scale, w.scale);
      ctx.globalAlpha = Math.min(1, w.life * 1.8);
      ctx.textAlign = 'center';
      ctx.font = 'italic 900 32px Impact, "Arial Black", sans-serif';
      ctx.lineWidth = 7;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#111116';
      ctx.strokeText(w.text, 0, 0);
      ctx.fillStyle = w.col;
      ctx.fillText(w.text, 0, 0);
      if (w.sub) {
        ctx.font = '900 18px sans-serif';
        ctx.lineWidth = 5;
        ctx.strokeText(w.sub, 14, 22);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(w.sub, 14, 22);
      }
      ctx.restore();
    }

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();