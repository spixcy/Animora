(() => {
  /* ==========================================================================
     1. GLOBAL HIGH-DPI 3D OVERLAY CANVAS & SPOTLIGHT TRACKING
     ========================================================================== */
  const vfx = document.getElementById('vfx-3d');
  const vctx = vfx.getContext('2d');
  const shardHud = document.getElementById('shard-hud');

  let W = innerWidth;
  let H = innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);
  let totalRefraction = 0;

  function resizeOverlay() {
    W = innerWidth;
    H = innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    vfx.width = W * DPR;
    vfx.height = H * DPR;
    vctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resizeOverlay();
  window.addEventListener('resize', resizeOverlay);

  // Mouse-tracking radial spotlight glow on every Liquid Glass card
  document.querySelectorAll('.glass-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  function bumpRefraction(n = 1) {
    totalRefraction += n;
    shardHud.textContent = totalRefraction;
  }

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

  function glassChime(freq = 880, spread = 3, vol = 0.085) {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const now = actx.currentTime;
    for (let i = 0; i < spread; i++) {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = i % 2 === 0 ? 'sine' : 'triangle';
      const delay = i * 0.024;
      o.frequency.setValueAtTime(freq * (1 + i * 0.25), now + delay);
      g.gain.setValueAtTime(vol / (i + 1), now + delay);
      g.gain.exponentialRampToValueAtTime(0.0004, now + 0.52 + i * 0.09);
      o.connect(g);
      g.connect(actx.destination);
      o.start(now + delay);
      o.stop(now + 0.65 + i * 0.09);
    }
  }

  function shatterArp() {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const notes = [587.33, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((f, idx) => {
      const now = actx.currentTime + idx * 0.026;
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.065, now);
      g.gain.exponentialRampToValueAtTime(0.0004, now + 0.48);
      o.connect(g);
      g.connect(actx.destination);
      o.start(now);
      o.stop(now + 0.52);
    });
  }

  function detentTick() {
    if (!sfxOn) return;
    ensureAudio();
    if (!actx) return;
    const now = actx.currentTime;
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(1650, now);
    o.frequency.exponentialRampToValueAtTime(420, now + 0.028);
    g.gain.setValueAtTime(0.055, now);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 0.032);
    o.connect(g);
    g.connect(actx.destination);
    o.start(now);
    o.stop(now + 0.035);
  }

  document.getElementById('sfx-chip').addEventListener('click', (e) => {
    sfxOn = !sfxOn;
    e.currentTarget.textContent = sfxOn ? 'CRYSTAL AUDIO: ON' : 'CRYSTAL AUDIO: OFF';
    e.currentTarget.classList.toggle('off', !sfxOn);
  });

  /* ==========================================================================
     3. SPRING SOLVER & GLOBAL 3D OVERLAY VFX POOLS
     ========================================================================== */
  class Spring {
    constructor(val = 0, k = 300, d = 14) {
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

  const shards3D = [];
  const orbitalRings = [];
  const glints = [];

  function spawnPrismBurst(x, y, count = 24, ringMaxR = 165) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 2.6 + Math.random() * 10.5;
      shards3D.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        rx: Math.random() * 6.28,
        ry: Math.random() * 6.28,
        vrx: (Math.random() - 0.5) * 0.26,
        vry: (Math.random() - 0.5) * 0.26,
        size: 5 + Math.random() * 10,
        hue: (i * 20 + Math.random() * 45) % 360,
        life: 1,
        decay: 0.013 + Math.random() * 0.012,
        shape: 'tri'
      });
    }
    orbitalRings.push({
      x, y,
      r: 14,
      maxR: ringMaxR,
      tilt: 0.34 + Math.random() * 0.45,
      rot: Math.random() * Math.PI,
      life: 1,
      hue: (185 + Math.random() * 150) % 360
    });
    for (let g = 0; g < 4; g++) {
      glints.push({
        x: x + (Math.random() - 0.5) * 70,
        y: y + (Math.random() - 0.5) * 70,
        size: 8 + Math.random() * 12,
        life: 1,
        hue: Math.random() * 360
      });
    }
    bumpRefraction(count);
  }

  function spawnDiamondRise(x, y, hue = 195, count = 10) {
    for (let i = 0; i < count; i++) {
      shards3D.push({
        x: x + (Math.random() - 0.5) * 34,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(2.4 + Math.random() * 4.5),
        rx: Math.random() * 6,
        ry: Math.random() * 6,
        vrx: (Math.random() - 0.5) * 0.22,
        vry: (Math.random() - 0.5) * 0.22,
        size: 5 + Math.random() * 7,
        hue: (hue + (Math.random() - 0.5) * 40 + 360) % 360,
        life: 1,
        decay: 0.016 + Math.random() * 0.012,
        shape: 'diamond'
      });
    }
    bumpRefraction(count);
  }

  // Click anywhere on empty obsidian background for graceful 3D orbital ring
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.glass-card, header, button')) return;
    spawnPrismBurst(e.clientX, e.clientY, 14, 130);
    glassChime(660 + Math.random() * 320, 2, 0.055);
  });

  /* ==========================================================================
     4. MODULE 01: REAL-TIME 3D SHATTER PRISM REACTOR (ICO / OCT / TORUS)
     ========================================================================== */
  const pCanvas = document.getElementById('prism-widget');
  const pCtx = pCanvas.getContext('2d');

  function buildIcosahedron() {
    const phi = (1 + Math.sqrt(5)) / 2;
    const verts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ].map((v) => {
      const l = Math.hypot(...v);
      return [v[0] / l, v[1] / l, v[2] / l];
    });
    const idxList = [
      [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
      [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
      [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
      [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]
    ];
    return makeMesh(verts, idxList, 1.0);
  }

  function buildOctahedron() {
    const verts = [
      [0, 1.08, 0], [0, -1.08, 0],
      [1.05, 0, 0], [-1.05, 0, 0],
      [0, 0, 1.05], [0, 0, -1.05]
    ];
    const idxList = [
      [0, 4, 2], [0, 2, 5], [0, 5, 3], [0, 3, 4],
      [1, 2, 4], [1, 5, 2], [1, 3, 5], [1, 4, 3]
    ];
    return makeMesh(verts, idxList, 1.0);
  }

  function buildTorus() {
    const R = 0.78, r = 0.30, segU = 12, segV = 6;
    const verts = [];
    for (let u = 0; u < segU; u++) {
      const theta = (u / segU) * Math.PI * 2;
      const ct = Math.cos(theta), st = Math.sin(theta);
      for (let v = 0; v < segV; v++) {
        const phi = (v / segV) * Math.PI * 2;
        const cp = Math.cos(phi), sp = Math.sin(phi);
        verts.push([(R + r * cp) * ct, (R + r * cp) * st, r * sp]);
      }
    }
    const idxList = [];
    for (let u = 0; u < segU; u++) {
      const un = (u + 1) % segU;
      for (let v = 0; v < segV; v++) {
        const vn = (v + 1) % segV;
        const a = u * segV + v;
        const b = un * segV + v;
        const c = un * segV + vn;
        const d = u * segV + vn;
        idxList.push([a, b, c], [a, c, d]);
      }
    }
    return makeMesh(verts, idxList, 1.0);
  }

  function makeMesh(verts, idxList, scale) {
    const faces = idxList.map((idx, i) => {
      const v0 = verts[idx[0]], v1 = verts[idx[1]], v2 = verts[idx[2]];
      const cx = (v0[0] + v1[0] + v2[0]) / 3;
      const cy = (v0[1] + v1[1] + v2[1]) / 3;
      const cz = (v0[2] + v1[2] + v2[2]) / 3;
      const len = Math.hypot(cx, cy, cz) || 1;
      return {
        idx,
        center: [cx, cy, cz],
        normal: [cx / len, cy / len, cz / len],
        explode: 0,
        vel: 0,
        spin: 0,
        spinVel: 0,
        hueShift: (i * 19) % 360
      };
    });
    return { verts, faces, scale };
  }

  const meshes = {
    ico: buildIcosahedron(),
    oct: buildOctahedron(),
    torus: buildTorus()
  };
  const innerCore = buildOctahedron();
  let currentMesh = meshes.ico;

  let rotX = 0.42, rotY = 0, targetRotX = 0.42, targetRotY = 0;

  pCanvas.addEventListener('pointermove', (e) => {
    const r = pCanvas.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    targetRotY = nx * 1.5;
    targetRotX = ny * 1.2;
  });

  function shatterCrystal(impulse = 6.8) {
    currentMesh.faces.forEach((f) => {
      f.vel = impulse + Math.random() * 5.2;
      f.spinVel = (Math.random() - 0.5) * 7.5;
    });
    const r = pCanvas.getBoundingClientRect();
    spawnPrismBurst(r.left + r.width / 2, r.top + r.height / 2, 34, 185);
    shatterArp();
  }

  pCanvas.addEventListener('click', () => shatterCrystal(6.8));

  document.querySelectorAll('.shape-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.shape-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      currentMesh = meshes[pill.dataset.shape];
      // Pop-in assemble burst when switching geometry
      currentMesh.faces.forEach((f) => { f.explode = 0.75; f.vel = 1.8; f.spin = 0.6; });
      const r = pCanvas.getBoundingClientRect();
      spawnPrismBurst(r.left + r.width / 2, r.top + r.height / 2, 18, 130);
      glassChime(784, 3, 0.08);
    });
  });

  function rot3D(v, ax, ay) {
    const [x, y, z] = v;
    const cy = Math.cos(ay), sy = Math.sin(ay);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const cx = Math.cos(ax), sx = Math.sin(ax);
    return [x1, y * cx - z1 * sx, y * sx + z1 * cx];
  }

  /* ==========================================================================
     5. MODULE 02: CSS 3D IRIDESCENT FOIL PASS
     ========================================================================== */
  const holoCard = document.getElementById('holo-card');
  const holoSheen = document.getElementById('holo-sheen');
  const flipSpring = new Spring(0, 140, 10);
  let cardRX = 0, cardRY = 0;

  holoCard.addEventListener('pointermove', (e) => {
    const r = holoCard.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    cardRY = (px - 0.5) * 32;
    cardRX = (0.5 - py) * 26;
    holoSheen.style.transform = `translate(${(px - 0.5) * 58}%, ${(py - 0.5) * 58}%) rotate(${px * 180}deg)`;
  });
  holoCard.addEventListener('pointerleave', () => { cardRX = 0; cardRY = 0; });

  function flipHolo() {
    flipSpring.t += 360;
    const r = holoCard.getBoundingClientRect();
    spawnPrismBurst(r.left + r.width / 2, r.top + r.height / 2, 22, 155);
    glassChime(988, 4, 0.08);
  }
  holoCard.addEventListener('click', flipHolo);
  holoCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipHolo(); }
  });

  /* ==========================================================================
     6. MODULE 03: CHROME MAGNETIC DIAL (INERTIA + 30° DETENTS)
     ========================================================================== */
  const dialOuter = document.getElementById('dial-outer');
  const dialInner = document.getElementById('dial-inner');
  const dialRead = document.getElementById('dial-read');
  const dialArc = document.getElementById('dial-arc');
  const ARC_LEN = 427.25;

  let dialAngle = 0, dialVel = 0, dialDrag = false, prevPtrAng = 0, lastDetent = 0;

  function getPtrAng(e) {
    const r = dialOuter.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  }

  dialOuter.addEventListener('pointerdown', (e) => {
    dialDrag = true;
    prevPtrAng = getPtrAng(e);
    dialOuter.setPointerCapture(e.pointerId);
    dialOuter.style.cursor = 'grabbing';
  });

  dialOuter.addEventListener('pointermove', (e) => {
    if (!dialDrag) return;
    const a = getPtrAng(e);
    let delta = a - prevPtrAng;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    prevPtrAng = a;
    const degDelta = delta * 57.2958;
    dialAngle += degDelta;
    dialVel = degDelta;

    if (Math.abs(dialVel) > 5.5) {
      const r = dialOuter.getBoundingClientRect();
      const rad = (dialAngle - 90) * Math.PI / 180;
      const sx = r.left + r.width / 2 + Math.cos(rad) * 56;
      const sy = r.top + r.height / 2 + Math.sin(rad) * 56;
      shards3D.push({
        x: sx, y: sy,
        vx: Math.cos(rad + 1.45) * Math.sign(dialVel) * (4 + Math.min(8, Math.abs(dialVel) * 0.3)),
        vy: Math.sin(rad + 1.45) * Math.sign(dialVel) * (4 + Math.min(8, Math.abs(dialVel) * 0.3)),
        rx: 0, ry: 0, vrx: 0.22, vry: 0.24,
        size: 5 + Math.random() * 4,
        hue: ((dialAngle % 360) + 360) % 360,
        life: 0.95, decay: 0.025, shape: 'tri'
      });
      bumpRefraction(1);
    }
  });

  const endDial = () => { dialDrag = false; dialOuter.style.cursor = 'grab'; };
  dialOuter.addEventListener('pointerup', endDial);
  dialOuter.addEventListener('pointercancel', endDial);

  /* ==========================================================================
     7. MODULE 04: LIQUID MERCURY TABS (GLOBAL AMBIENT THEME SHIFT)
     ========================================================================== */
  const mercPill = document.getElementById('merc-pill');
  const mercBtns = [...document.querySelectorAll('.merc-btn')];
  const mercSpring = new Spring(0, 320, 12);

  mercBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      mercBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mercSpring.t = i * 100;
      document.body.dataset.theme = btn.dataset.theme;

      const r = btn.getBoundingClientRect();
      spawnPrismBurst(r.left + r.width / 2, r.top + r.height / 2, 18, 125);
      glassChime(620 + i * 170, 3, 0.08);
    });
  });

  /* ==========================================================================
     8. MODULE 05: LIQUID LENS CHROMATIC REFRACTION SLIDER
     ========================================================================== */
  const lensTrack = document.getElementById('lens-track');
  const lensFill = document.getElementById('lens-fill');
  const lensWrap = document.getElementById('lens-thumb-wrap');
  const lensGhostC = document.getElementById('lens-ghost-c');
  const lensGhostM = document.getElementById('lens-ghost-m');
  const lensReadout = document.getElementById('lens-readout');

  let lensDrag = false, lensLastX = 0, lensToneCD = 0;

  function moveLens(clientX) {
    const r = lensTrack.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const vel = clientX - lensLastX;
    lensLastX = clientX;

    lensFill.style.width = (pct * 100) + '%';
    lensWrap.style.left = (pct * 100) + '%';
    lensReadout.textContent = (1.0 + pct * 1.42).toFixed(2) + ' IOR';

    const split = Math.min(14, Math.abs(vel) * 0.65);
    const skew = Math.max(-22, Math.min(22, -vel * 0.9));
    lensWrap.style.transform = `skewX(${skew.toFixed(1)}deg) scale(${(1 + split * 0.018).toFixed(2)})`;
    lensGhostC.style.opacity = Math.min(0.85, split * 0.08).toFixed(2);
    lensGhostM.style.opacity = Math.min(0.85, split * 0.08).toFixed(2);
    lensGhostC.style.transform = `translateX(${(-split).toFixed(1)}px)`;
    lensGhostM.style.transform = `translateX(${split.toFixed(1)}px)`;

    if (Math.abs(vel) > 3) {
      const tx = r.left + pct * r.width;
      const ty = r.top + r.height / 2;
      shards3D.push({
        x: tx, y: ty,
        vx: -vel * 0.14 + (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 3 - 0.6,
        rx: 0, ry: 0, vrx: 0.2, vry: 0.2,
        size: 4 + Math.random() * 4,
        hue: 185 + pct * 145,
        life: 0.9, decay: 0.032, shape: 'diamond'
      });
      bumpRefraction(1);
      if (performance.now() > lensToneCD) {
        glassChime(440 + pct * 660, 1, 0.04);
        lensToneCD = performance.now() + 90;
      }
    }
  }

  lensTrack.addEventListener('pointerdown', (e) => {
    lensDrag = true;
    lensLastX = e.clientX;
    lensTrack.setPointerCapture(e.pointerId);
    moveLens(e.clientX);
  });
  lensTrack.addEventListener('pointermove', (e) => { if (lensDrag) moveLens(e.clientX); });
  const endLens = () => {
    if (!lensDrag) return;
    lensDrag = false;
    lensWrap.style.transform = 'skewX(0deg) scale(1)';
    lensGhostC.style.opacity = '0';
    lensGhostM.style.opacity = '0';
  };
  lensTrack.addEventListener('pointerup', endLens);
  lensTrack.addEventListener('pointercancel', endLens);

  /* ==========================================================================
     9. MODULE 06: 3D GLASS KEYCAP MATRIX (CLICK + KEYS 1–4)
     ========================================================================== */
  const glassKeys = [...document.querySelectorAll('.glass-key')];
  const keySprings = glassKeys.map(() => new Spring(0, 420, 16));
  const keyHues = [190, 265, 325, 45];

  function pressGlassKey(idx) {
    const key = glassKeys[idx];
    if (!key) return;
    keySprings[idx].x = 7;
    keySprings[idx].v = 12;
    key.classList.add('lit');
    setTimeout(() => key.classList.remove('lit'), 220);

    // Ripple light across adjacent glass keys
    [idx - 1, idx + 1].forEach((adj) => {
      if (glassKeys[adj]) {
        glassKeys[adj].classList.add('ripple');
        setTimeout(() => glassKeys[adj].classList.remove('ripple'), 240);
      }
    });

    const r = key.getBoundingClientRect();
    spawnDiamondRise(r.left + r.width / 2, r.top + 8, keyHues[idx], 12);
    glassChime(Number(key.dataset.freq), 3, 0.09);
  }

  glassKeys.forEach((key, i) => {
    key.addEventListener('pointerdown', () => pressGlassKey(i));
  });

  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (e.key >= '1' && e.key <= '4') {
      pressGlassKey(Number(e.key) - 1);
    }
  });

  /* ==========================================================================
     10. UNIFIED 60FPS ANIMATION & 3D RENDER LOOP
     ========================================================================== */
  let lt = performance.now();

  function renderMeshToPrism(mesh, rx, ry, scale, alphaMul, now, dt, isCore = false) {
    const drawFaces = mesh.faces.map((f) => {
      if (!isCore) {
        f.vel = (f.vel - f.explode * 22 * dt) * Math.exp(-3.6 * dt);
        f.explode = Math.max(0, f.explode + f.vel * dt);
        f.spinVel *= Math.exp(-3.5 * dt);
        f.spin = (f.spin + f.spinVel * dt) * Math.exp(-3.2 * dt);
      }
      const off = isCore ? 0 : f.explode * 0.92;
      const pts = f.idx.map((vi) => {
        const v = mesh.verts[vi];
        let dx = v[0] - f.center[0];
        let dy = v[1] - f.center[1];
        let dz = v[2] - f.center[2];
        if (!isCore && Math.abs(f.spin) > 0.001) {
          const cs = Math.cos(f.spin), sn = Math.sin(f.spin);
          const nx = dx * cs - dy * sn;
          const ny = dx * sn + dy * cs;
          dx = nx; dy = ny;
        }
        const displaced = [
          f.center[0] + dx + f.normal[0] * off,
          f.center[1] + dy + f.normal[1] * off,
          f.center[2] + dz + f.normal[2] * off
        ];
        return rot3D(displaced, rx, ry);
      });
      const avgZ = (pts[0][2] + pts[1][2] + pts[2][2]) / 3;
      const rn = rot3D(f.normal, rx, ry);
      return { f, pts, avgZ, rn };
    }).sort((a, b) => a.avgZ - b.avgZ);

    const cx = pCanvas.width / 2;
    const cy = pCanvas.height / 2;

    drawFaces.forEach(({ f, pts, rn }) => {
      const proj = pts.map(([x, y, z]) => {
        const persp = 3.8 / (3.8 - z);
        return [cx + x * scale * persp, cy + y * scale * persp];
      });
      const light = Math.max(0.16, rn[0] * -0.38 + rn[1] * -0.58 + rn[2] * 0.78);
      const hue = (f.hueShift + now * 0.035 + rn[0] * 75 + 360) % 360;

      pCtx.beginPath();
      pCtx.moveTo(proj[0][0], proj[0][1]);
      pCtx.lineTo(proj[1][0], proj[1][1]);
      pCtx.lineTo(proj[2][0], proj[2][1]);
      pCtx.closePath();

      pCtx.fillStyle = isCore
        ? `hsla(${(hue + 140) % 360}, 95%, ${45 + light * 40}%, ${0.28 * alphaMul})`
        : `hsla(${hue}, 82%, ${24 + light * 48}%, ${(0.46 + light * 0.36) * alphaMul})`;
      pCtx.fill();

      pCtx.strokeStyle = isCore
        ? `hsla(${(hue + 140) % 360}, 100%, 88%, 0.55)`
        : `hsla(${hue}, 100%, 88%, 0.85)`;
      pCtx.lineWidth = isCore ? 1.1 : 1.7;
      pCtx.stroke();
    });
  }

  function loop(now) {
    const dt = Math.min(0.033, (now - lt) / 1000);
    lt = now;

    // 1. Render 3D Shatter Prism Reactor + Counter-Rotating Inner Core
    rotY += (targetRotY + now * 0.00055 - rotY) * dt * 4;
    rotX += (targetRotX + Math.sin(now * 0.00085) * 0.22 - rotX) * dt * 4;
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    renderMeshToPrism(innerCore, -rotX * 1.3, -rotY * 1.4, 56, 0.9, now, dt, true);
    renderMeshToPrism(currentMesh, rotX, rotY, 134, 1.0, now, dt, false);

    // 2. Update 3D Holo Card
    const curFlip = flipSpring.step(dt);
    holoCard.style.transform = `rotateX(${cardRX.toFixed(1)}deg) rotateY(${(cardRY + curFlip).toFixed(1)}deg)`;

    // 3. Update Chrome Magnetic Dial + 30° Detent Ticks
    if (!dialDrag) {
      dialAngle += dialVel;
      dialVel *= Math.pow(0.045, dt);
      if (Math.abs(dialVel) < 0.02) dialVel = 0;
    }
    const detentStep = Math.floor(dialAngle / 30);
    if (detentStep !== lastDetent) {
      lastDetent = detentStep;
      detentTick();
    }
    const normDeg = ((dialAngle % 360) + 360) % 360;
    dialInner.style.transform = `rotate(${dialAngle.toFixed(1)}deg)`;
    dialRead.style.transform = `rotate(${(-dialAngle).toFixed(1)}deg)`;
    dialRead.textContent = Math.round(normDeg) + '°';
    dialArc.style.strokeDashoffset = (ARC_LEN * (1 - normDeg / 360)).toFixed(2);

    // 4. Update Liquid Mercury Tabs
    const mx = mercSpring.step(dt);
    const mStretch = 1 + Math.min(0.42, Math.abs(mercSpring.v) * 0.0011);
    mercPill.style.transform = `translateX(${mx.toFixed(2)}%) scale(${mStretch.toFixed(3)}, ${(1 / Math.sqrt(mStretch)).toFixed(3)})`;

    // 5. Update 3D Glass Keycaps
    glassKeys.forEach((key, i) => {
      const y = keySprings[i].step(dt);
      key.style.transform = `translateY(${y.toFixed(2)}px)`;
    });

    // 6. Render Global Additive 3D Overlay Shards, Orbital Rings & Specular Glints
    vctx.clearRect(0, 0, W, H);
    vctx.globalCompositeOperation = 'lighter';

    for (let i = orbitalRings.length - 1; i >= 0; i--) {
      const rg = orbitalRings[i];
      rg.life -= dt * 1.85;
      if (rg.life <= 0) { orbitalRings.splice(i, 1); continue; }
      rg.r += (rg.maxR - rg.r) * Math.min(1, dt * 8);
      rg.rot += dt * 1.4;
      vctx.save();
      vctx.translate(rg.x, rg.y);
      vctx.rotate(rg.rot);
      vctx.scale(1, rg.tilt);
      vctx.globalAlpha = rg.life;
      vctx.strokeStyle = `hsl(${rg.hue}, 96%, 78%)`;
      vctx.lineWidth = 3 * rg.life;
      vctx.beginPath();
      vctx.arc(0, 0, rg.r, 0, Math.PI * 2);
      vctx.stroke();
      vctx.restore();
    }

    for (let i = shards3D.length - 1; i >= 0; i--) {
      const s = shards3D[i];
      s.life -= s.decay;
      if (s.life <= 0) { shards3D.splice(i, 1); continue; }
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.965;
      s.vy *= 0.965;
      s.rx += s.vrx;
      s.ry += s.vry;
      const sz = s.size * s.life;

      vctx.save();
      vctx.translate(s.x, s.y);
      vctx.scale(Math.cos(s.rx), Math.cos(s.ry));
      vctx.globalAlpha = s.life;
      vctx.fillStyle = `hsl(${s.hue}, 92%, 76%)`;
      vctx.beginPath();
      if (s.shape === 'diamond') {
        vctx.moveTo(0, -sz);
        vctx.lineTo(sz * 0.65, 0);
        vctx.lineTo(0, sz);
        vctx.lineTo(-sz * 0.65, 0);
      } else {
        vctx.moveTo(0, -sz);
        vctx.lineTo(sz * 0.85, sz * 0.7);
        vctx.lineTo(-sz * 0.85, sz * 0.4);
      }
      vctx.closePath();
      vctx.fill();
      vctx.strokeStyle = 'rgba(255,255,255,0.9)';
      vctx.lineWidth = 1;
      vctx.stroke();
      vctx.restore();
    }

    for (let i = glints.length - 1; i >= 0; i--) {
      const g = glints[i];
      g.life -= dt * 3.2;
      if (g.life <= 0) { glints.splice(i, 1); continue; }
      const s = g.size * g.life;
      vctx.save();
      vctx.translate(g.x, g.y);
      vctx.globalAlpha = g.life;
      vctx.fillStyle = '#ffffff';
      vctx.beginPath();
      vctx.moveTo(0, -s); vctx.lineTo(s * 0.2, -s * 0.2);
      vctx.lineTo(s, 0); vctx.lineTo(s * 0.2, s * 0.2);
      vctx.lineTo(0, s); vctx.lineTo(-s * 0.2, s * 0.2);
      vctx.lineTo(-s, 0); vctx.lineTo(-s * 0.2, -s * 0.2);
      vctx.closePath();
      vctx.fill();
      vctx.restore();
    }

    vctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();