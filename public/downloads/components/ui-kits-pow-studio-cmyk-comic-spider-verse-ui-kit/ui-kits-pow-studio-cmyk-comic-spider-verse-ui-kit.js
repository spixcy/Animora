(() => {
  /* ==========================================================================
     1. HIGH-DPI CANVAS SETUP & HEADER STATE
     ========================================================================== */
  const canvas = document.getElementById('vfx-canvas');
  const ctx = canvas.getContext('2d');
  const stage = document.getElementById('stage');

  let W = innerWidth, H = innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);
  let on2s = false;
  let sfxOn = true;
  let hype = 0;

  function resize() {
    W = innerWidth; H = innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * DPR;
    canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  /* ==========================================================================
     2. PROCEDURAL WEB AUDIO COMIC FOLEY ENGINE (ZERO EXTERNAL FILES)
     ========================================================================== */
  let actx = null;
  function ensureAudio() {
    if (!actx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) actx = new AC();
    }
    if (actx && actx.state === 'suspended') actx.resume();
  }

  function playThwack(heavy = true) {
    if (!sfxOn) return;
    ensureAudio(); if (!actx) return;
    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(heavy ? 185 : 270, t);
    osc.frequency.exponentialRampToValueAtTime(36, t + (heavy ? 0.22 : 0.11));
    g.gain.setValueAtTime(heavy ? 0.34 : 0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (heavy ? 0.24 : 0.12));
    osc.connect(g); g.connect(actx.destination);
    osc.start(t); osc.stop(t + 0.26);

    // Bandpass noise crunch
    const dur = heavy ? 0.14 : 0.06;
    const len = Math.floor(actx.sampleRate * dur);
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const src = actx.createBufferSource();
    src.buffer = buf;
    const flt = actx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = 1100;
    const ng = actx.createGain();
    ng.gain.value = heavy ? 0.24 : 0.13;
    src.connect(flt); flt.connect(ng); ng.connect(actx.destination);
    src.start(t);
  }

  function playZap() {
    if (!sfxOn) return;
    ensureAudio(); if (!actx) return;
    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const mod = actx.createOscillator();
    const modG = actx.createGain();
    const g = actx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1180, t);
    osc.frequency.exponentialRampToValueAtTime(160, t + 0.16);
    mod.frequency.value = 55;
    modG.gain.value = 180;
    mod.connect(modG); modG.connect(osc.frequency);
    g.gain.setValueAtTime(0.13, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
    osc.connect(g); g.connect(actx.destination);
    osc.start(t); mod.start(t);
    osc.stop(t + 0.18); mod.stop(t + 0.18);
  }

  function playBoing() {
    if (!sfxOn) return;
    ensureAudio(); if (!actx) return;
    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(620, t + 0.08);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.16);
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(g); g.connect(actx.destination);
    osc.start(t); osc.stop(t + 0.2);
  }

  function playClick(pitch = 920) {
    if (!sfxOn) return;
    ensureAudio(); if (!actx) return;
    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(pitch, t);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.45, t + 0.03);
    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
    osc.connect(g); g.connect(actx.destination);
    osc.start(t); osc.stop(t + 0.04);
  }

  function playFanfare() {
    if (!sfxOn) return;
    ensureAudio(); if (!actx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      const t = actx.currentTime + idx * 0.055;
      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(g); g.connect(actx.destination);
      osc.start(t); osc.stop(t + 0.36);
    });
  }

  /* ==========================================================================
     3. HEADER CONTROLS & HYPE METER
     ========================================================================== */
  const hypeBadge = document.getElementById('hype-badge');
  const hypeVal = document.getElementById('hype-val');

  function addHype(n = 1) {
    const prev = hype;
    hype += n;
    hypeVal.textContent = hype;
    hypeBadge.style.transform = 'skewX(-8deg) scale(1.18)';
    setTimeout(() => { hypeBadge.style.transform = 'skewX(-8deg) scale(1)'; }, 90);
    if (Math.floor(hype / 25) > Math.floor(prev / 25)) {
      cmykFlash(110);
      shake = 18;
      spawnStarburst(W / 2, H * 0.28, 220, '#ffe600', '#ff007f');
      spawnComicWord(W / 2, H * 0.28, 'EXCELSIOOOR!!', 46);
      spawnParticles(W / 2, H * 0.28, 42, 13);
      playFanfare();
    }
  }

  document.querySelectorAll('.pal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pal-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.body.dataset.palette = btn.dataset.pal;
      playClick(780);
      addHype(1);
    });
  });

  document.getElementById('on2s-btn').addEventListener('click', (e) => {
    on2s = !on2s;
    e.currentTarget.textContent = on2s ? 'ON 2s: 12FPS' : 'ON 2s: OFF';
    e.currentTarget.classList.toggle('active', on2s);
    e.currentTarget.setAttribute('aria-pressed', String(on2s));
    playClick(on2s ? 620 : 960);
  });

  document.getElementById('sfx-btn').addEventListener('click', (e) => {
    sfxOn = !sfxOn;
    e.currentTarget.textContent = sfxOn ? 'SFX: ON' : 'SFX: OFF';
    e.currentTarget.classList.toggle('active', sfxOn);
    e.currentTarget.setAttribute('aria-pressed', String(sfxOn));
  });

  /* ==========================================================================
     4. SPRING SOLVER & CMYK COMIC VFX ENGINE
     ========================================================================== */
  class Spring {
    constructor(val = 0, k = 380, d = 14) {
      this.x = val; this.t = val; this.v = 0; this.k = k; this.d = d;
    }
    step(dt) {
      this.v = (this.v + (this.t - this.x) * this.k * dt) * Math.exp(-this.d * dt);
      this.x += this.v * dt;
      return this.x;
    }
  }

  const bursts = [];
  const words = [];
  const particles = [];
  const bolts = [];
  let shake = 0;

  function cmykFlash(ms = 85) {
    stage.classList.add('cmyk-flash');
    setTimeout(() => stage.classList.remove('cmyk-flash'), ms);
  }

  function spawnStarburst(x, y, maxR = 120, fill = '#ffe600', accent = '#ff007f') {
    bursts.push({
      x, y, r: 16, maxR, fill, accent,
      spikes: 11 + Math.floor(Math.random() * 5),
      rot: Math.random() * 3.14,
      life: 1
    });
  }

  function spawnComicWord(x, y, text, size = 34) {
    words.push({
      x, y, text, size,
      vy: -2.4,
      rot: (Math.random() - 0.5) * 0.34,
      scale: 0.25,
      life: 1
    });
  }

  function spawnParticles(x, y, count = 18, speed = 9) {
    const cols = ['#00e5ff', '#ff007f', '#ffe600', '#111118', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random()) * speed;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 2.6,
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.3,
        size: 4 + Math.random() * 7,
        col: cols[Math.floor(Math.random() * cols.length)],
        shape: Math.random() > 0.45 ? 'dot' : 'tri',
        life: 1,
        decay: 0.018 + Math.random() * 0.016
      });
    }
  }

  function spawnLightning(x1, y1, x2, y2, col = '#00e5ff') {
    const pts = [{ x: x1, y: y1 }];
    const segs = 6;
    for (let i = 1; i < segs; i++) {
      const f = i / segs;
      pts.push({
        x: x1 + (x2 - x1) * f + (Math.random() - 0.5) * 28,
        y: y1 + (y2 - y1) * f + (Math.random() - 0.5) * 28
      });
    }
    pts.push({ x: x2, y: y2 });
    bolts.push({ pts, col, life: 1 });
  }

  /* ==========================================================================
     5. INTERACTIVE PANELS 01 — 08
     ========================================================================== */

  // PANEL 01 — ACTION BUTTONS & HOLD TO SUPERCHARGE
  const btnSmash = document.getElementById('btn-smash');
  const btnZap = document.getElementById('btn-zap');
  const btnDetonate = document.getElementById('btn-detonate');
  const btnCharge = document.getElementById('btn-charge');
  const chargeBar = document.getElementById('charge-bar');

  const sSmash = new Spring(1, 420, 13);
  const sZap = new Spring(1, 420, 13);
  const sDet = new Spring(1, 420, 13);
  const sChg = new Spring(1, 420, 13);

  btnSmash.addEventListener('click', () => {
    sSmash.v = -9;
    const r = btnSmash.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    spawnStarburst(cx, cy, 130, '#ffe600', '#ff007f');
    spawnComicWord(cx, cy - 26, 'POW!', 38);
    spawnParticles(cx, cy, 20, 10);
    shake = 10;
    playThwack(true);
    addHype(1);
  });

  btnZap.addEventListener('click', () => {
    sZap.v = 9;
    const r = btnZap.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    spawnLightning(cx - 80, cy - 50, cx + 80, cy + 40, '#00e5ff');
    spawnLightning(cx + 70, cy - 50, cx - 70, cy + 40, '#ffe600');
    spawnComicWord(cx, cy - 26, 'ZAP!', 36);
    spawnParticles(cx, cy, 14, 9);
    shake = 7;
    playZap();
    addHype(1);
  });

  btnDetonate.addEventListener('click', () => {
    sDet.v = -11;
    const r = btnDetonate.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    cmykFlash(90);
    spawnStarburst(cx, cy, 175, '#ff007f', '#ffe600');
    spawnComicWord(cx, cy - 30, 'BOOM!', 42);
    spawnParticles(cx, cy, 28, 12);
    shake = 15;
    playThwack(true);
    addHype(2);
  });

  let charging = false, chargeVal = 0;
  btnCharge.addEventListener('pointerdown', (e) => {
    charging = true;
    chargeVal = 0.08;
    sChg.t = 0.92;
    btnCharge.setPointerCapture(e.pointerId);
    playClick(520);
  });

  function releaseCharge() {
    if (!charging) return;
    charging = false;
    sChg.t = 1;
    sChg.v = 11;
    const r = btnCharge.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const full = chargeVal >= 0.72;
    if (full) {
      cmykFlash(120);
      shake = 22;
      spawnStarburst(cx, cy, 240, '#ffe600', '#ff007f');
      spawnStarburst(cx, cy, 150, '#00e5ff', '#111118');
      spawnComicWord(cx, cy - 34, 'KABOOM!!', 48);
      spawnParticles(cx, cy, 44, 15);
      playThwack(true);
      playFanfare();
      addHype(5);
    } else {
      spawnStarburst(cx, cy, 95, '#00e5ff', '#ffe600');
      spawnComicWord(cx, cy - 24, 'KRACK!', 30);
      spawnParticles(cx, cy, 14, 8);
      playThwack(false);
      addHype(1);
    }
    chargeVal = 0;
    chargeBar.style.transform = 'scaleX(0)';
  }
  btnCharge.addEventListener('pointerup', releaseCharge);
  btnCharge.addEventListener('pointercancel', releaseCharge);

  // PANEL 02 — COMIC FLIP SWITCHES
  const swSense = document.getElementById('sw-sense');
  const knobSense = document.getElementById('knob-sense');
  const kSenseX = new Spring(0, 480, 15);
  let senseOn = false;

  const swRift = document.getElementById('sw-rift');
  const knobRift = document.getElementById('knob-rift');
  const kRiftX = new Spring(0, 480, 15);
  let riftOn = false;

  function setupSwitch(el, knob, spring, wordOn, getState, setState) {
    const flip = () => {
      const next = !getState();
      setState(next);
      el.classList.toggle('on', next);
      el.setAttribute('aria-checked', String(next));
      knob.textContent = next ? 'ON' : 'OFF';
      spring.t = next ? 41 : 0;
      const r = el.getBoundingClientRect();
      const cx = next ? r.right : r.left, cy = r.top + r.height / 2;
      spawnLightning(r.left, cy, r.right, cy, next ? '#00e5ff' : '#ff007f');
      spawnComicWord(cx, cy - 26, next ? wordOn : 'CLICK!', 26);
      spawnParticles(cx, cy, 10, 6);
      next ? playZap() : playClick(640);
      addHype(1);
    };
    el.addEventListener('click', flip);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  }
  setupSwitch(swSense, knobSense, kSenseX, 'THWIP!', () => senseOn, (v) => { senseOn = v; });
  setupSwitch(swRift, knobRift, kRiftX, 'RIFT!!', () => riftOn, (v) => { riftOn = v; });

  // PANEL 03 — VELOCITY ACTION SLIDER
  const velTrack = document.getElementById('vel-track');
  const velFill = document.getElementById('vel-fill');
  const velThumb = document.getElementById('vel-thumb');
  const velBadge = document.getElementById('vel-badge');
  let vDrag = false, vLastX = 0, vWordCD = 0;

  function moveVel(clientX) {
    const r = velTrack.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const vel = clientX - vLastX;
    vLastX = clientX;
    velFill.style.width = (pct * 100) + '%';
    velThumb.style.left = (pct * 100) + '%';
    const lean = Math.max(-34, Math.min(34, vel * 1.6));
    velThumb.style.transform = `skewX(${(-lean).toFixed(1)}deg) rotate(${(lean * 0.8).toFixed(1)}deg)`;

    const speed = Math.abs(vel);
    velBadge.textContent = speed > 22 ? 'MACH 5!!' : speed > 13 ? 'WHOOSH!' : speed > 6 ? 'ZOOM!' : 'CRUISING';

    if (speed > 4) {
      const tx = r.left + pct * r.width, ty = r.top + r.height / 2;
      spawnParticles(tx, ty, 2, 5);
      if (speed > 18 && performance.now() > vWordCD) {
        spawnComicWord(tx, ty - 28, 'ZOOM!', 28);
        playBoing();
        addHype(1);
        vWordCD = performance.now() + 260;
      }
    }
  }
  velTrack.addEventListener('pointerdown', (e) => {
    vDrag = true; vLastX = e.clientX; velTrack.setPointerCapture(e.pointerId); moveVel(e.clientX);
  });
  velTrack.addEventListener('pointermove', (e) => { if (vDrag) moveVel(e.clientX); });
  const endVel = () => { vDrag = false; velThumb.style.transform = 'none'; velBadge.textContent = 'CRUISING'; };
  velTrack.addEventListener('pointerup', endVel);
  velTrack.addEventListener('pointercancel', endVel);

  // PANEL 04 — SPEECH BALLOON INPUT + HERO AVATAR
  const speechBalloon = document.getElementById('speech-balloon');
  const balloonInput = document.getElementById('balloon-input');
  const heroAvatar = document.getElementById('hero-avatar');
  const heroMouth = document.getElementById('hero-mouth');
  const bWobble = new Spring(0, 460, 14);

  balloonInput.addEventListener('input', () => {
    bWobble.v = (Math.random() > 0.5 ? 1 : -1) * 45;
    const len = balloonInput.value.length;
    heroAvatar.style.transform = 'scale(1.12) rotate(-5deg)';
    setTimeout(() => { heroAvatar.style.transform = 'scale(1)'; }, 90);
    heroMouth.setAttribute('d', len > 14 ? 'M23 48 Q32 40 41 48' : 'M25 46 Q32 52 39 46');
    const r = balloonInput.getBoundingClientRect();
    spawnParticles(Math.min(r.right - 10, r.left + 12 + len * 9), r.top + r.height / 2, 3, 4.5);
    playClick(1050 + Math.random() * 250);
  });

  function shoutBalloon() {
    const txt = (balloonInput.value || 'POW!!').trim().toUpperCase();
    const r = speechBalloon.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top;
    spawnStarburst(cx, cy - 10, 155, '#ffe600', '#00e5ff');
    spawnComicWord(cx, cy - 14, txt, 34);
    spawnParticles(cx, cy, 20, 10);
    shake = 10;
    playThwack(true);
    addHype(2);
  }
  document.getElementById('shout-btn').addEventListener('click', shoutBalloon);
  balloonInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') shoutBalloon(); });

  // PANEL 05 — HERO MISSION CHECKLIST & COMIC CODE RADIOS
  document.querySelectorAll('.mission-item').forEach((item) => {
    const toggle = () => {
      const on = item.classList.toggle('checked');
      item.setAttribute('aria-checked', String(on));
      item.querySelector('.mission-box').textContent = on ? '✔' : '';
      const r = item.getBoundingClientRect();
      spawnStarburst(r.left + 22, r.top + r.height / 2, 65, '#ff007f', '#ffe600');
      spawnComicWord(r.right - 20, r.top - 8, on ? 'SNIKT!' : 'UNDO!', 24);
      spawnParticles(r.left + r.width / 2, r.top + r.height / 2, 12, 7);
      playBoing();
      addHype(1);
    };
    item.addEventListener('click', toggle);
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  const ccaPills = [...document.querySelectorAll('.cca-pill')];
  ccaPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      ccaPills.forEach((p) => { p.classList.remove('active'); p.setAttribute('aria-checked', 'false'); });
      pill.classList.add('active');
      pill.setAttribute('aria-checked', 'true');
      playClick(860);
      addHype(1);
    });
  });

  // PANEL 06 — SLANTED COMIC GUTTER TABS WITH CMYK AFTERIMAGES
  const tabHL = document.getElementById('tab-hl');
  const tabGhostC = document.getElementById('tab-ghost-c');
  const tabGhostM = document.getElementById('tab-ghost-m');
  const gutterContent = document.getElementById('gutter-content');
  const gutterBtns = [...document.querySelectorAll('.gutter-btn')];
  const tabX = new Spring(0, 320, 12);
  const ghostCX = new Spring(0, 210, 11);
  const ghostMX = new Spring(0, 150, 10);

  const loreData = [
    '<strong>AMAZING PROTAGONIST:</strong> Powered by 12fps stepped springs, Ben-Day halftone agility, and unstoppable comic typography.',
    '<strong>WEB-SLINGER GADGETS:</strong> Equipped with CMYK chromatic blasters, spring-loaded switches, and zero-latency foley synths.',
    '<strong>SINISTER VILLAINS:</strong> Doctor Misalignment &amp; The Layout Shifter—defeated daily by crisp 4px ink borders.',
    '<strong>MULTIVERSE LORE:</strong> Earth-007 exists entirely inside a single standalone HTML file with zero external dependencies.'
  ];

  gutterBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      gutterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      tabX.t = idx * 100;
      ghostCX.t = idx * 100;
      ghostMX.t = idx * 100;
      gutterContent.innerHTML = loreData[idx];
      gutterContent.style.animation = 'none';
      void gutterContent.offsetWidth;
      gutterContent.style.animation = '';
      playBoing();
      addHype(1);
    });
  });

  // PANEL 07 — POP-ART NOTIFICATION TOASTS
  const toastDock = document.getElementById('toast-dock');
  const toastCfg = {
    breaking: { bg: '#ffe600', title: 'BREAKING NEWS!', body: 'Daily Bugle reports 100% crisp comic UI!' },
    issue: { bg: '#00e5ff', title: 'NEW ISSUE DROPPED!', body: 'Issue #07 Collector Variant is now live.' },
    villain: { bg: '#ff007f', title: 'VILLAIN ALERT!!', body: 'Multiverse portal detected in Sector 4!' }
  };

  document.querySelectorAll('[data-toast]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cfg = toastCfg[btn.dataset.toast];
      const el = document.createElement('div');
      el.className = 'comic-toast';
      el.style.background = cfg.bg;
      if (btn.dataset.toast === 'villain') el.style.color = '#ffffff';
      el.innerHTML = `<div class="toast-star">★</div><div><div class="toast-title">${cfg.title}</div><div class="toast-body">${cfg.body}</div></div>`;
      toastDock.appendChild(el);
      requestAnimationFrame(() => el.classList.add('show'));

      el.addEventListener('click', () => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        spawnStarburst(cx, cy, 100, '#ffe600', '#ff007f');
        spawnComicWord(cx, cy - 12, 'WHAM!', 32);
        spawnParticles(cx, cy, 20, 10);
        playThwack(false);
        el.remove();
        addHype(1);
      });
      setTimeout(() => { if (el.isConnected) el.remove(); }, 4200);
      playClick(760);
      addHype(1);
    });
  });

  // PANEL 08 — 3D VARIANT COVER CARD & SPREAD MODAL
  const variantCover = document.getElementById('variant-cover');
  const coverFoil = document.getElementById('cover-foil');
  const spreadBackdrop = document.getElementById('spread-backdrop');

  variantCover.addEventListener('pointermove', (e) => {
    const r = variantCover.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    variantCover.style.transform = `rotateX(${((0.5 - py) * 24).toFixed(1)}deg) rotateY(${((px - 0.5) * 28).toFixed(1)}deg)`;
    coverFoil.style.transform = `translate(${(px - 0.5) * 45}%, ${(py - 0.5) * 45}%) rotate(${px * 180}deg)`;
  });
  variantCover.addEventListener('pointerleave', () => {
    variantCover.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });

  function openSpread() {
    spreadBackdrop.classList.add('open');
    spawnStarburst(W / 2, H / 2, 180, '#00e5ff', '#ff007f');
    playFanfare();
    addHype(2);
  }
  function closeSpread() {
    spreadBackdrop.classList.remove('open');
    playClick(540);
  }
  variantCover.addEventListener('click', openSpread);
  document.getElementById('open-spread-btn').addEventListener('click', openSpread);
  document.getElementById('close-spread').addEventListener('click', closeSpread);
  spreadBackdrop.addEventListener('click', (e) => { if (e.target === spreadBackdrop) closeSpread(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && spreadBackdrop.classList.contains('open')) closeSpread(); });

  // BONUS: CLICK ANYWHERE ON EMPTY BACKGROUND FOR MINI CMYK STARBURST
  const miniWords = ['BAP!', 'POP!', 'ZING!'];
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.panel, .comic-header, .comic-toast, .spread-modal, button, input')) return;
    const w = miniWords[Math.floor(Math.random() * miniWords.length)];
    spawnStarburst(e.clientX, e.clientY, 85, '#ffe600', '#00e5ff');
    spawnComicWord(e.clientX, e.clientY - 14, w, 26);
    spawnParticles(e.clientX, e.clientY, 12, 7.5);
    playThwack(false);
    addHype(1);
  });

  /* ==========================================================================
     6. MAIN ANIMATION LOOP (WITH SPIDER-VERSE "ON 2s" 12FPS STEPPED MODE)
     ========================================================================== */
  let lt = performance.now();
  let canvasAccum = 0;

  function stepCanvasVFX(dt) {
    ctx.clearRect(0, 0, W, H);

    // 1. Jagged Comic Starbursts with Double-Ink Borders
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.life -= dt * 3.4;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      b.r += (b.maxR - b.r) * Math.min(1, dt * 13);
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.globalAlpha = Math.min(1, b.life * 1.4);

      const drawStar = (rad, fillCol, strokeW) => {
        ctx.beginPath();
        const pts = b.spikes * 2;
        for (let k = 0; k < pts; k++) {
          const a = (k / pts) * Math.PI * 2;
          const rr = k % 2 === 0 ? rad : rad * 0.48;
          if (k === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
          else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath();
        ctx.fillStyle = fillCol;
        ctx.fill();
        ctx.lineWidth = strokeW;
        ctx.strokeStyle = '#111118';
        ctx.stroke();
      };

      drawStar(b.r, b.accent, 4);
      drawStar(b.r * 0.74, b.fill, 3);
      ctx.restore();
    }

    // 2. Comic Lightning Zig-Zags
    for (let i = bolts.length - 1; i >= 0; i--) {
      const l = bolts[i];
      l.life -= dt * 5.2;
      if (l.life <= 0) { bolts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = l.life;
      ctx.lineJoin = 'miter';
      ctx.beginPath();
      l.pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.strokeStyle = '#111118';
      ctx.lineWidth = 8 * l.life;
      ctx.stroke();
      ctx.strokeStyle = l.col;
      ctx.lineWidth = 4 * l.life;
      ctx.stroke();
      ctx.restore();
    }

    // 3. Flying Ben-Day Halftone Dots & Paper Confetti Triangles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= p.decay * (dt * 60);
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.vx * (dt * 60);
      p.y += p.vy * (dt * 60);
      p.vy += 0.34 * (dt * 60);
      p.rot += p.vr * (dt * 60);
      const sz = p.size * Math.min(1, p.life * 1.4);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.col;
      ctx.strokeStyle = '#111118';
      ctx.lineWidth = 1.8;
      if (p.shape === 'dot') {
        ctx.beginPath();
        ctx.arc(0, 0, sz * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -sz);
        ctx.lineTo(sz * 0.9, sz * 0.8);
        ctx.lineTo(-sz * 0.9, sz * 0.6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Bold CMYK-Offset Comic Onomatopoeia Lettering
    for (let i = words.length - 1; i >= 0; i--) {
      const w = words[i];
      w.life -= dt * 1.35;
      if (w.life <= 0) { words.splice(i, 1); continue; }
      w.y += w.vy * (dt * 60);
      w.vy *= Math.pow(0.92, dt * 60);
      w.scale += (1.06 - w.scale) * Math.min(1, dt * 15);

      ctx.save();
      ctx.translate(w.x, w.y);
      ctx.rotate(w.rot);
      ctx.scale(w.scale, w.scale);
      ctx.globalAlpha = Math.min(1, w.life * 1.8);
      ctx.textAlign = 'center';
      ctx.font = `italic 900 ${w.size}px "Bangers", Impact, "Arial Black", sans-serif`;
      ctx.lineJoin = 'round';

      // CMYK Chromatic Offset Ghosts
      ctx.fillStyle = '#00e5ff';
      ctx.fillText(w.text, -3.5, 0);
      ctx.fillStyle = '#ff007f';
      ctx.fillText(w.text, 3.5, 2);

      // Thick Black Ink Outline + Yellow-to-Magenta Gradient Fill
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#111118';
      ctx.strokeText(w.text, 0, 0);
      const grad = ctx.createLinearGradient(0, -w.size * 0.8, 0, 8);
      grad.addColorStop(0, '#ffe600');
      grad.addColorStop(1, '#ff007f');
      ctx.fillStyle = grad;
      ctx.fillText(w.text, 0, 0);
      ctx.restore();
    }
  }

  function loop(now) {
    const dt = Math.min(0.033, (now - lt) / 1000);
    lt = now;

    // Hold-to-Supercharge logic
    if (charging) {
      chargeVal = Math.min(1, chargeVal + dt * 0.9);
      chargeBar.style.transform = `scaleX(${chargeVal.toFixed(3)})`;
      shake = Math.max(shake, chargeVal * 5);
      if (Math.random() < 0.35) {
        const r = btnCharge.getBoundingClientRect();
        spawnParticles(r.left + Math.random() * r.width, r.top + Math.random() * r.height, 1, 5);
      }
    }

    // Step UI Springs (Always instant 60fps for crisp tactile response)
    const ss = sSmash.step(dt);
    btnSmash.style.transform = `skewX(-8deg) scale(${ss.toFixed(3)}, ${(2 - ss).toFixed(3)})`;
    const sz = sZap.step(dt);
    btnZap.style.transform = `skewX(-8deg) scale(${sz.toFixed(3)}, ${(2 - sz).toFixed(3)})`;
    const sd = sDet.step(dt);
    btnDetonate.style.transform = `skewX(-8deg) scale(${sd.toFixed(3)}, ${(2 - sd).toFixed(3)})`;
    const sc = sChg.step(dt);
    btnCharge.style.transform = `skewX(-8deg) scale(${sc.toFixed(3)}, ${(2 - sc).toFixed(3)})`;

    const ks = kSenseX.step(dt);
    knobSense.style.transform = `translateX(${ks.toFixed(1)}px) scaleX(${(1 + Math.min(0.55, Math.abs(kSenseX.v) * 0.002)).toFixed(3)})`;
    const kr = kRiftX.step(dt);
    knobRift.style.transform = `translateX(${kr.toFixed(1)}px) scaleX(${(1 + Math.min(0.55, Math.abs(kRiftX.v) * 0.002)).toFixed(3)})`;

    speechBalloon.style.transform = `rotate(${(bWobble.step(dt) * 0.08).toFixed(2)}deg)`;

    tabHL.style.transform = `translateX(${tabX.step(dt).toFixed(2)}%)`;
    tabGhostC.style.transform = `translateX(${ghostCX.step(dt).toFixed(2)}%)`;
    tabGhostM.style.transform = `translateX(${ghostMX.step(dt).toFixed(2)}%)`;

    // Directional Screen Shake
    if (shake > 0.25) {
      stage.style.transform = `translate3d(${((Math.random() - 0.5) * shake * 2).toFixed(1)}px, ${((Math.random() - 0.5) * shake * 2).toFixed(1)}px, 0)`;
      shake *= Math.pow(0.001, dt);
    } else {
      stage.style.transform = '';
      shake = 0;
    }

    // Canvas VFX Update: Smooth 60fps OR Spider-Verse "ON 2s" (~12-13fps stepped)
    if (on2s) {
      canvasAccum += dt;
      if (canvasAccum >= 0.078) {
        stepCanvasVFX(canvasAccum);
        canvasAccum = 0;
      }
    } else {
      stepCanvasVFX(dt);
    }

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();