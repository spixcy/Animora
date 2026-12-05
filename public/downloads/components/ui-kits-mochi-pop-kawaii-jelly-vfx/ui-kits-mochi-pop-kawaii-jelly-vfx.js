(() => {
  /* ==========================================================================
     1. HIGH-DPI FULL-SCREEN CANVAS SETUP
     ========================================================================== */
  const canvas = document.getElementById('vfx-canvas');
  const ctx = canvas.getContext('2d');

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
     2. PROCEDURAL WEB AUDIO SYNTH (BUBBLY POPS & PENTATONIC XYLOPHONE)
     ========================================================================== */
  let actx = null;
  let sfxOn = true;
  const penta = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

  function ensureAudio() {
    if (!actx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) actx = new AudioCtx();
    }
    if (actx && actx.state === 'suspended') actx.resume();
  }

  function playPop(startF = 320, endF = 760, vol = 0.17) {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startF, t);
    osc.frequency.exponentialRampToValueAtTime(endF, t + 0.09);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc.connect(g);
    g.connect(actx.destination);
    osc.start(t);
    osc.stop(t + 0.13);
  }

  function playChime(freq, delay = 0) {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const t = actx.currentTime + delay;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
    osc.connect(g);
    g.connect(actx.destination);
    osc.start(t);
    osc.stop(t + 0.37);
  }

  document.getElementById('sfx-btn').addEventListener('click', (e) => {
    sfxOn = !sfxOn;
    e.currentTarget.textContent = sfxOn ? 'CHIMES: ON ♪' : 'CHIMES: OFF';
    e.currentTarget.classList.toggle('off', !sfxOn);
  });

  /* ==========================================================================
     3. CUSTOM DAMPED SPRING SOLVER & VFX POOLS
     ========================================================================== */
  class Spring {
    constructor(val = 0, k = 260, d = 10) {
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

  const palette = ['#ff6ea9', '#5ce1c6', '#ffe066', '#c8a2ff', '#ff9e7d', '#74c7ff'];
  const items = [];
  const halos = [];
  const popWords = [];
  const ribbons = [];

  let totalSparkles = 0;
  const countEl = document.getElementById('sparkle-count');
  const sparklePill = document.getElementById('sparkle-pill');

  function addCount(n) {
    totalSparkles += n;
    countEl.textContent = totalSparkles;
    sparklePill.style.transform = 'scale(1.12)';
    setTimeout(() => { sparklePill.style.transform = 'scale(1)'; }, 90);
  }

  function spawnCandy(x, y, count = 16, speed = 8, forceShape = null) {
    const shapes = ['heart', 'star4', 'circle', 'flower'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = (0.35 + Math.random()) * speed;
      items.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 3.2,
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.22,
        size: 7 + Math.random() * 10,
        col: palette[Math.floor(Math.random() * palette.length)],
        shape: forceShape || shapes[Math.floor(Math.random() * shapes.length)],
        life: 1,
        decay: 0.014 + Math.random() * 0.012
      });
    }
    addCount(count);
  }

  function spawnHalo(x, y, maxR = 110, rainbow = false) {
    halos.push({
      x,
      y,
      r: 10,
      maxR,
      life: 1,
      rainbow,
      col: palette[Math.floor(Math.random() * palette.length)]
    });
  }

  function spawnPopWord(x, y, text, col = '#ff6ea9') {
    popWords.push({
      x,
      y,
      vy: -2.4,
      text,
      col,
      life: 1,
      scale: 0.2,
      rot: (Math.random() - 0.5) * 0.25
    });
  }

  /* ==========================================================================
     4. ALL 6 INTERACTIVE KAWAII PLAYGROUNDS
     ========================================================================== */

  // 01. Squishy Mochi Button
  const mochiBtn = document.getElementById('mochi-btn');
  const mSX = new Spring(1, 320, 9);
  const mSY = new Spring(1, 320, 9);
  const cuteWords = ['POYO! ♪', 'KYUN! ♡', 'POP! ✨', 'MOCHI!', 'FUWA~'];

  mochiBtn.addEventListener('pointerdown', () => {
    mSX.t = 1.28;
    mSY.t = 0.72;
    playPop(260, 420, 0.14);
  });
  mochiBtn.addEventListener('pointerleave', () => {
    mSX.t = 1;
    mSY.t = 1;
  });
  mochiBtn.addEventListener('click', () => {
    mSX.t = 1;
    mSY.t = 1;
    mSX.v = -6.5;
    mSY.v = 8.5;
    const r = mochiBtn.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    spawnCandy(cx, cy, 24, 10);
    spawnHalo(cx, cy, 130, false);
    spawnPopWord(cx, cy - 28, cuteWords[Math.floor(Math.random() * cuteWords.length)], '#ff6ea9');
    playPop(420, 980, 0.18);
  });

  // 02. Bubblegum Taffy Toggle
  const taffy = document.getElementById('taffy-toggle');
  const taffyKnob = document.getElementById('taffy-knob');
  const tX = new Spring(0, 320, 11);
  let taffyOn = false;

  function toggleTaffy() {
    taffyOn = !taffyOn;
    taffy.classList.toggle('on', taffyOn);
    taffy.setAttribute('aria-checked', String(taffyOn));
    taffyKnob.textContent = taffyOn ? '🤩' : '😴';
    tX.t = taffyOn ? 56 : 0;

    const r = taffy.getBoundingClientRect();
    const cx = taffyOn ? r.right - 22 : r.left + 22;
    const cy = r.top + r.height / 2;
    spawnCandy(cx, cy, 16, 7);
    spawnHalo(cx, cy, 85, false);
    spawnPopWord(cx, cy - 26, taffyOn ? 'YAY!! ★' : 'ZZZ~', taffyOn ? '#5ce1c6' : '#c8a2ff');
    playPop(taffyOn ? 380 : 620, taffyOn ? 920 : 310, 0.16);
  }
  taffy.addEventListener('click', toggleTaffy);
  taffy.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTaffy();
    }
  });

  // 03. Magical Girl 5-Star Rating
  const starBtns = [...document.querySelectorAll('.star-btn')];
  starBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      starBtns.forEach((b, j) => {
        b.classList.toggle('lit', j <= idx);
        b.textContent = j <= idx ? '★' : '☆';
      });
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;

      if (idx === 4) {
        spawnCandy(cx, cy, 44, 13);
        spawnHalo(cx, cy, 220, true);
        spawnHalo(cx, cy, 135, true);
        spawnPopWord(cx, cy - 38, 'MAGICAL 5★!!', '#ff6ea9');
        [0, 1, 2, 3, 4, 5].forEach((n, k) => playChime(penta[n], k * 0.055));
      } else {
        spawnCandy(cx, cy, 10, 6);
        spawnHalo(cx, cy, 65, false);
        playChime(penta[idx], 0);
      }
    });
  });

  // 04. Living Mochi Mood Slider
  const moodTrack = document.getElementById('mood-track');
  const moodFill = document.getElementById('mood-fill');
  const moodFace = document.getElementById('mood-face');
  let mDrag = false;
  let lastMX = 0;

  function updateMood(clientX) {
    const r = moodTrack.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const vel = clientX - lastMX;
    lastMX = clientX;

    moodFill.style.width = pct * 100 + '%';
    moodFace.style.left = pct * 100 + '%';

    const stretch = 1 + Math.min(0.45, Math.abs(vel) * 0.025);
    const squash = 1 / Math.sqrt(stretch);
    const tilt = Math.max(-18, Math.min(18, vel * 0.7));
    moodFace.style.transform = `scale(${stretch.toFixed(2)}, ${squash.toFixed(2)}) rotate(${tilt.toFixed(1)}deg)`;
    moodFace.textContent = Math.abs(vel) > 10 ? '>w<' : (pct > 0.75 ? '✧ᴗ✧' : pct < 0.25 ? '・ᴥ・' : '•ᴗ•');

    const fx = r.left + pct * r.width;
    const fy = r.top + r.height / 2;
    ribbons.push({ x: fx, y: fy, life: 1, col: palette[Math.floor(pct * 5.99)] });
    if (Math.abs(vel) > 4) spawnCandy(fx, fy, 1, 4);
  }

  moodTrack.addEventListener('pointerdown', (e) => {
    mDrag = true;
    lastMX = e.clientX;
    moodTrack.setPointerCapture(e.pointerId);
    updateMood(e.clientX);
    playPop(440, 660, 0.13);
  });
  moodTrack.addEventListener('pointermove', (e) => {
    if (mDrag) updateMood(e.clientX);
  });
  const endMood = () => {
    if (!mDrag) return;
    mDrag = false;
    moodFace.style.transform = 'scale(1, 1) rotate(0deg)';
    moodFace.textContent = '•ᴗ•';
  };
  moodTrack.addEventListener('pointerup', endMood);
  moodTrack.addEventListener('pointercancel', endMood);

  // 05. Sticker Stamps (with per-card bouncy spring overshoot!)
  const stampCards = [...document.querySelectorAll('.stamp-card')];
  const stampSprings = stampCards.map(() => ({ sx: new Spring(1, 360, 10), sy: new Spring(1, 360, 10) }));

  stampCards.forEach((card, i) => {
    card.addEventListener('click', () => {
      const on = card.classList.toggle('stamped');
      const sp = stampSprings[i];
      sp.sx.v = on ? 6.5 : -4.5;
      sp.sy.v = on ? -7.5 : 5.5;

      const r = card.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      spawnCandy(cx, cy, on ? 16 : 6, 7, on ? 'flower' : null);
      if (on) spawnPopWord(cx, cy - 28, card.dataset.ico + ' STAMP!', '#ff9e7d');
      playPop(on ? 360 : 520, on ? 840 : 340, 0.15);
    });
  });

  // 06. Candy Pop Tabs
  const candyPill = document.getElementById('candy-pill');
  const cTabX = new Spring(0, 290, 11);
  document.querySelectorAll('.candy-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.i);
      cTabX.t = i * 100;
      const r = btn.getBoundingClientRect();
      spawnCandy(r.left + r.width / 2, r.top + r.height / 2, 12, 6, 'circle');
      playChime(penta[i + 1], 0);
    });
  });

  // Bonus: Click anywhere on open background for mini pastel bubble pop!
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, .taffy-toggle, .mood-track, .candy-tabs')) return;
    spawnCandy(e.clientX, e.clientY, 8, 5.5);
    spawnHalo(e.clientX, e.clientY, 55, false);
    playPop(520 + Math.random() * 180, 920 + Math.random() * 200, 0.09);
  });

  /* ==========================================================================
     5. CANVAS SHAPE HELPERS & 60FPS ANIMATION LOOP
     ========================================================================== */
  function drawHeart(s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.6, -s, 0, -s * 0.35);
    ctx.bezierCurveTo(s * 0.6, -s, s, -s * 0.4, 0, s * 0.35);
    ctx.closePath();
  }

  function drawStar4(s) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = i % 2 === 0 ? s : s * 0.36;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
  }

  function drawFlower(s) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.moveTo(0, 0);
      ctx.arc(Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55, s * 0.45, 0, Math.PI * 2);
    }
  }

  let lt = performance.now();

  function loop(now) {
    const dt = Math.min(0.033, (now - lt) / 1000);
    lt = now;

    // Step UI Springs
    mochiBtn.style.transform = `scale(${mSX.step(dt).toFixed(3)}, ${mSY.step(dt).toFixed(3)})`;

    const tx = tX.step(dt);
    const tStretch = 1 + Math.min(0.55, Math.abs(tX.v) * 0.0018);
    taffyKnob.style.transform = `translateX(${tx.toFixed(2)}px) scale(${tStretch.toFixed(3)}, ${(1 / Math.sqrt(tStretch)).toFixed(3)})`;

    const cxTab = cTabX.step(dt);
    const cStretch = 1 + Math.min(0.32, Math.abs(cTabX.v) * 0.0008);
    candyPill.style.transform = `translateX(${cxTab.toFixed(2)}%) scale(${cStretch.toFixed(3)}, ${(1 / cStretch).toFixed(3)})`;

    stampCards.forEach((card, i) => {
      const sp = stampSprings[i];
      const sx = sp.sx.step(dt);
      const sy = sp.sy.step(dt);
      const yOff = card.classList.contains('stamped') ? 3 : 0;
      card.style.transform = `translateY(${yOff}px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    });

    ctx.clearRect(0, 0, W, H);

    // 1. Pastel Rainbow Trail Ribbons
    for (let i = ribbons.length - 1; i >= 0; i--) {
      const rb = ribbons[i];
      rb.life -= dt * 2.6;
      if (rb.life <= 0) { ribbons.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = rb.life * 0.72;
      ctx.fillStyle = rb.col;
      ctx.beginPath();
      ctx.arc(rb.x, rb.y, 11 * rb.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Expanding Single & 6-Ring Magical Girl Rainbow Halos
    for (let i = halos.length - 1; i >= 0; i--) {
      const h = halos[i];
      h.life -= dt * 2.1;
      if (h.life <= 0) { halos.splice(i, 1); continue; }
      h.r += (h.maxR - h.r) * Math.min(1, dt * 9);
      ctx.save();
      ctx.globalAlpha = h.life;
      if (h.rainbow) {
        palette.forEach((col, k) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 4 * h.life;
          ctx.beginPath();
          ctx.arc(h.x, h.y, Math.max(2, h.r - k * 6), 0, Math.PI * 2);
          ctx.stroke();
        });
      } else {
        ctx.strokeStyle = h.col;
        ctx.lineWidth = 5 * h.life;
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Glossy Outlined Candy Shapes
    for (let i = items.length - 1; i >= 0; i--) {
      const p = items[i];
      p.life -= p.decay;
      if (p.life <= 0) { items.splice(i, 1); continue; }
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.vx *= 0.97;
      p.rot += p.vr;
      const sz = p.size * Math.min(1, p.life * 1.6);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.col;
      ctx.strokeStyle = '#3d2342';
      ctx.lineWidth = 2.2;

      if (p.shape === 'heart') {
        drawHeart(sz);
        ctx.fill();
        ctx.stroke();
      } else if (p.shape === 'star4') {
        drawStar4(sz);
        ctx.fill();
        ctx.stroke();
      } else if (p.shape === 'flower') {
        drawFlower(sz * 0.7);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, sz * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Bouncy Outlined Pop Callout Words
    for (let i = popWords.length - 1; i >= 0; i--) {
      const w = popWords[i];
      w.life -= dt * 1.4;
      if (w.life <= 0) { popWords.splice(i, 1); continue; }
      w.y += w.vy;
      w.vy *= 0.93;
      w.scale += (1.05 - w.scale) * dt * 12;

      ctx.save();
      ctx.translate(w.x, w.y);
      ctx.rotate(w.rot);
      ctx.scale(w.scale, w.scale);
      ctx.globalAlpha = Math.min(1, w.life * 1.8);
      ctx.font = '900 22px "Nunito", ui-rounded, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#3d2342';
      ctx.lineJoin = 'round';
      ctx.strokeText(w.text, 0, 0);
      ctx.fillStyle = w.col;
      ctx.fillText(w.text, 0, 0);
      ctx.restore();
    }

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();