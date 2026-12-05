(() => {
      /* ---------------------------------------------------------------------
         1. PALETTES, LABELS & STATE
      --------------------------------------------------------------------- */
      const PALETTES = {
        forbidden: ['#ef4444', '#f59e0b', '#fbbf24', '#10b981'],
        qinghua: ['#1d4ed8', '#3b82f6', '#e2e8f0', '#6366f1'],
        jade: ['#059669', '#34d399', '#fde68a', '#334155'],
        shanghai: ['#ff2a5f', '#00f0ff', '#ffd000', '#c026d3']
      };

      const MODE_LABELS = {
        lanterns: '天灯 Sky Lanterns',
        firecrackers: '爆竹 Firecracker Pops',
        dragon: '墨龙 Jade & Ink Dragon',
        clouds: '祥云 Auspicious Clouds',
        qinghua: '青花 Qinghua Porcelain',
        hanzi: '印章 Hanzi & Seals'
      };

      const HANZI_POOL = ['龙', '福', '云', '玉', '春', '风', '光', '梦', '华', '韵'];
      const SEAL_POOL = ['印', '吉', '祥'];

      const state = {
        mode: 'lanterns',
        palette: 'forbidden',
        burstCount: 6,
        driftSpeed: 1.0,
        scale: 1.0,
        showCloudGrid: true,
        inkGlow: true,
        enableAudio: true,
        theme: 'dark',
        stageTab: 'preview'
      };

      /* ---------------------------------------------------------------------
         2. TOAST & CLIPBOARD HELPER (ZERO ALERT())
      --------------------------------------------------------------------- */
      const toastEl = document.getElementById('toast-box');
      let toastTimer = null;
      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
      }

      function copyToClipboard(text, msg = 'Copied to clipboard!') {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);
        showToast(msg);
      }

      /* ---------------------------------------------------------------------
         3. PROCEDURAL WEB AUDIO: GUZHENG, TANGGU DRUM, BIANZHONG CHIME
            D Pentatonic: D4, E4, F#4, A4, B4, D5, E5, F#5, A5
      --------------------------------------------------------------------- */
      const GUZHENG_SCALE = [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25, 739.99, 880.00];
      let noteIdx = 0;
      let audioCtx = null;

      function getCtx() {
        if (!state.enableAudio) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
        return audioCtx;
      }

      function playGuzheng() {
        const ctx = getCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const freq = GUZHENG_SCALE[noteIdx % GUZHENG_SCALE.length];
          noteIdx++;
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();
          osc1.type = 'triangle';
          osc2.type = 'sine';
          osc1.frequency.setValueAtTime(freq, now);
          osc2.frequency.setValueAtTime(freq * 2, now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.055, now + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);
          osc1.start(now);
          osc2.start(now);
          osc1.stop(now + 0.36);
          osc2.stop(now + 0.36);
        } catch (_) {}
      }

      function playTanggu() {
        const ctx = getCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(132, now);
          osc.frequency.exponentialRampToValueAtTime(52, now + 0.28);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.32);
        } catch (_) {}
      }

      function playBianzhong() {
        const ctx = getCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          [440, 880, 1318.5].forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now);
            gain.gain.setValueAtTime(0.05 / (idx + 1), now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45 - idx * 0.25);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 1.5);
          });
        } catch (_) {}
      }

      function playPopCrack() {
        const ctx = getCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(760 + Math.random() * 480, now);
          osc.frequency.exponentialRampToValueAtTime(1500, now + 0.06);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.08);
        } catch (_) {}
      }

      /* ---------------------------------------------------------------------
         4. EXACT CARET COORDINATE TRACKING (INPUT & TEXTAREA)
      --------------------------------------------------------------------- */
      const mirror = document.getElementById('caret-mirror');

      function getCaretPosition(el, stageEl) {
        const sRect = stageEl.getBoundingClientRect();
        const iRect = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const pos = el.selectionStart || 0;

        if (el.tagName === 'TEXTAREA') {
          mirror.style.whiteSpace = 'pre-wrap';
          mirror.style.wordWrap = 'break-word';
          mirror.style.width = iRect.width + 'px';
          mirror.style.padding = cs.padding;
          mirror.style.font = cs.font;
          mirror.style.lineHeight = cs.lineHeight;
          mirror.textContent = el.value.slice(0, pos);
          const span = document.createElement('span');
          span.textContent = '|';
          mirror.appendChild(span);
          const mRect = mirror.getBoundingClientRect();
          const spRect = span.getBoundingClientRect();
          const rx = spRect.left - mRect.left;
          const ry = spRect.top - mRect.top - el.scrollTop;
          return {
            x: Math.max(18, Math.min(sRect.width - 18, iRect.left - sRect.left + rx)),
            y: Math.max(18, Math.min(sRect.height - 18, iRect.top - sRect.top + ry + 12))
          };
        } else {
          mirror.style.whiteSpace = 'pre';
          mirror.style.width = 'auto';
          mirror.style.padding = '0';
          mirror.style.font = cs.font;
          mirror.textContent = el.value.slice(0, pos);
          const textW = mirror.getBoundingClientRect().width;
          const padL = parseFloat(cs.paddingLeft) || 0;
          const rawX = iRect.left - sRect.left + padL + textW - el.scrollLeft;
          return {
            x: Math.max(iRect.left - sRect.left + 12, Math.min(iRect.right - sRect.left - 12, rawX)),
            y: iRect.top - sRect.top + iRect.height * 0.5
          };
        }
      }

      /* ---------------------------------------------------------------------
         5. 60FPS LOONG PARTICLE ENGINE (CAPPED AT 280 PARTICLES PER CANVAS)
      --------------------------------------------------------------------- */
      const MAX_PARTICLES = 280;

      class LoongParticleEngine {
        constructor(canvas, stage, getCfg) {
          this.canvas = canvas;
          this.stage = stage;
          this.ctx = canvas.getContext('2d');
          this.getCfg = getCfg;
          this.particles = [];
          this.rings = [];
          this.breezeX = 0;
          this.w = 320;
          this.h = 320;
          this.resize();

          if (window.ResizeObserver) {
            new ResizeObserver(() => this.resize()).observe(stage);
          } else {
            window.addEventListener('resize', () => this.resize());
          }
          requestAnimationFrame(() => this.loop());
        }

        resize() {
          const rect = this.stage.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          this.w = Math.max(100, rect.width);
          this.h = Math.max(100, rect.height);
          this.canvas.width = this.w * dpr;
          this.canvas.height = this.h * dpr;
          this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        pickColor() {
          const list = PALETTES[this.getCfg().palette] || PALETTES.forbidden;
          return list[Math.floor(Math.random() * list.length)];
        }

        pushParticle(p) {
          if (this.particles.length >= MAX_PARTICLES) this.particles.shift();
          this.particles.push(p);
        }

        addRing(x, y, maxR, color) {
          this.rings.push({ x, y, r: 4, maxR, color, life: 0, maxLife: 24 });
        }

        spawnBurst(x, y, isHero = false, overrideMode = null) {
          const cfg = this.getCfg();
          const mode = overrideMode || cfg.mode;
          const count = isHero ? Math.max(3, Math.round(cfg.burstCount * 0.75)) : cfg.burstCount;
          const drift = cfg.driftSpeed;
          const scale = cfg.scale * (isHero ? 1.55 : 1);

          this.addRing(x, y, (isHero ? 64 : 26) * cfg.scale, this.pickColor());

          for (let i = 0; i < count; i++) {
            const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
            const spd = (1.5 + Math.random() * 2.4) * drift;
            const color = this.pickColor();

            if (mode === 'lanterns') {
              this.pushParticle({
                kind: 'lantern',
                x, y,
                vx: (Math.random() - 0.5) * 1.4 * drift,
                vy: -(1.0 + Math.random() * 1.4) * drift,
                color,
                size: (11 + Math.random() * 5) * scale,
                sway: Math.random() * Math.PI * 2,
                life: 0,
                maxLife: 88 + Math.random() * 44
              });
            } else if (mode === 'firecrackers') {
              this.pushParticle({
                kind: 'rocket',
                x, y,
                vx: Math.cos(ang) * spd * 1.25,
                vy: Math.sin(ang) * spd * 1.35 - 1.1,
                color: i % 2 === 0 ? '#ef4444' : color,
                size: (3.2 + Math.random() * 2) * scale,
                life: 0,
                maxLife: 15 + Math.floor(Math.random() * 14),
                trail: []
              });
            } else if (mode === 'dragon') {
              const sub = i % 3 === 0 ? 'pearl' : (i % 3 === 1 ? 'scale' : 'ink-wisp');
              this.pushParticle({
                kind: sub,
                x, y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 0.6,
                color: sub === 'pearl' ? '#f59e0b' : (sub === 'scale' ? '#10b981' : color),
                size: (sub === 'pearl' ? 7 : 8 + Math.random() * 5) * scale,
                rot: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.14,
                life: 0,
                maxLife: 66 + Math.random() * 34
              });
            } else if (mode === 'clouds') {
              const isCloud = i % 2 === 0;
              this.pushParticle({
                kind: isCloud ? 'cloud' : 'ribbon',
                x, y,
                vx: (0.7 + Math.random() * 1.4) * drift * (Math.random() < 0.5 ? 1 : -1),
                vy: -(0.5 + Math.random() * 1.1) * drift,
                color,
                size: (12 + Math.random() * 6) * scale,
                phase: Math.random() * Math.PI * 2,
                life: 0,
                maxLife: 80 + Math.random() * 36
              });
            } else if (mode === 'qinghua') {
              const isLotus = i % 2 === 0;
              this.pushParticle({
                kind: isLotus ? 'lotus' : 'shard',
                x, y,
                vx: Math.cos(ang) * spd * 0.9,
                vy: Math.sin(ang) * spd * 0.85 - 0.7,
                color: i % 3 === 0 ? '#1d4ed8' : color,
                size: (9 + Math.random() * 5) * scale,
                rot: Math.random() * Math.PI * 2,
                vrot: (Math.random() - 0.5) * 0.14,
                life: 0,
                maxLife: 68 + Math.random() * 32
              });
            } else {
              // hanzi & seals
              const isSeal = isHero || (i === 0 && Math.random() < 0.55);
              this.pushParticle({
                kind: isSeal ? 'seal' : 'hanzi',
                x, y,
                vx: Math.cos(ang) * spd * 0.85,
                vy: Math.sin(ang) * spd * 0.85 - 0.8,
                color: isSeal ? '#e11d48' : color,
                char: isSeal ? SEAL_POOL[Math.floor(Math.random() * SEAL_POOL.length)] : HANZI_POOL[Math.floor(Math.random() * HANZI_POOL.length)],
                size: (isSeal ? 17 : 16 + Math.random() * 5) * scale,
                rot: (Math.random() - 0.5) * 0.4,
                life: 0,
                maxLife: 66 + Math.random() * 30
              });
            }
          }
        }

        popParticle(p) {
          const cfg = this.getCfg();
          this.addRing(p.x, p.y, 34 * cfg.scale, p.color);
          playPopCrack();
          const n = p.kind === 'rocket' ? 11 : 7;
          for (let i = 0; i < n; i++) {
            const a = (Math.PI * 2 * i) / n + Math.random() * 0.25;
            const s = (1.5 + Math.random() * 2.4) * cfg.driftSpeed;
            this.pushParticle({
              kind: i % 3 === 0 && p.kind === 'rocket' ? 'confetti' : 'spark',
              x: p.x, y: p.y,
              vx: Math.cos(a) * s,
              vy: Math.sin(a) * s,
              color: i % 2 === 0 ? p.color : '#fbbf24',
              size: (2.4 + Math.random() * 2) * cfg.scale,
              rot: Math.random() * Math.PI,
              life: 0,
              maxLife: 24 + Math.random() * 14
            });
          }
        }

        taijiVortex(x, y) {
          for (const p of this.particles) {
            const dx = x - p.x;
            const dy = y - p.y;
            const d = Math.hypot(dx, dy);
            if (d < 200 && d > 4) {
              // Pull inward with slight tangential swirl
              p.vx += (dx / d) * 1.4 - (dy / d) * 0.65;
              p.vy += (dy / d) * 1.4 + (dx / d) * 0.65;
            }
          }
          this.addRing(x, y, 28, '#e11d48');
        }

        clickAt(x, y) {
          let hit = 0;
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            if (Math.hypot(p.x - x, p.y - y) < 42) {
              this.popParticle(p);
              this.particles.splice(i, 1);
              hit++;
            }
          }
          if (hit === 0) {
            this.spawnBurst(x, y, false);
            playPopCrack();
          }
        }

        loop() {
          const ctx = this.ctx;
          const cfg = this.getCfg();
          const isLight = document.documentElement.getAttribute('data-theme') === 'light';
          ctx.clearRect(0, 0, this.w, this.h);

          // Rings
          for (let i = this.rings.length - 1; i >= 0; i--) {
            const r = this.rings[i];
            r.life++;
            if (r.life >= r.maxLife) { this.rings.splice(i, 1); continue; }
            const t = r.life / r.maxLife;
            const rad = r.r + (r.maxR - r.r) * (1 - Math.pow(1 - t, 3));
            ctx.save();
            ctx.globalAlpha = (1 - t) * 0.78;
            ctx.strokeStyle = isLight && r.color === '#e2e8f0' ? '#1d4ed8' : r.color;
            ctx.lineWidth = 2 * (1 - t) + 0.6;
            ctx.beginPath();
            ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Particles
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life++;
            if (p.life >= p.maxLife) {
              if (p.kind === 'rocket' || p.kind === 'lantern') this.popParticle(p);
              this.particles.splice(i, 1);
              continue;
            }
            const t = p.life / p.maxLife;
            const alpha = t < 0.14 ? t / 0.14 : 1 - (t - 0.14) / 0.86;

            // Physics update
            p.vx += this.breezeX * 0.045;
            if (p.kind === 'lantern') {
              p.sway += 0.08;
              p.vx += Math.sin(p.sway) * 0.03;
            } else if (p.kind === 'rocket') {
              p.trail.push({ x: p.x, y: p.y });
              if (p.trail.length > 6) p.trail.shift();
              p.vy += 0.045;
            } else if (p.kind === 'spark' || p.kind === 'confetti') {
              p.vy += 0.065 * cfg.driftSpeed;
              p.vx *= 0.97;
            } else if (p.kind === 'lotus' || p.kind === 'shard') {
              p.vy += 0.025 * cfg.driftSpeed;
              p.rot += p.vrot;
            } else if (p.kind === 'scale' || p.kind === 'ink-wisp') {
              p.rot += p.spin;
              p.vx *= 0.985;
            }

            p.x += p.vx;
            p.y += p.vy;

            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
            const drawColor = (isLight && (p.color === '#e2e8f0' || p.color === '#fde68a')) ? '#1d4ed8' : p.color;
            ctx.fillStyle = drawColor;
            ctx.strokeStyle = isLight ? 'rgba(28,25,23,0.45)' : 'rgba(255,255,255,0.28)';

            if (p.kind === 'lantern') {
              ctx.translate(p.x, p.y);
              ctx.rotate(Math.sin(p.sway) * 0.12);
              const s = p.size;
              // Tapered Kongming paper lantern
              ctx.beginPath();
              ctx.moveTo(-s * 0.45, -s * 0.65);
              ctx.quadraticCurveTo(0, -s * 0.95, s * 0.45, -s * 0.65);
              ctx.lineTo(s * 0.3, s * 0.55);
              ctx.lineTo(-s * 0.3, s * 0.55);
              ctx.closePath();
              ctx.fill();
              if (isLight) { ctx.lineWidth = 1; ctx.stroke(); }
              // Inner flickering flame core
              ctx.fillStyle = '#fef08a';
              ctx.beginPath();
              ctx.arc(0, s * 0.25, s * 0.18, 0, Math.PI * 2);
              ctx.fill();
            } else if (p.kind === 'rocket') {
              ctx.beginPath();
              p.trail.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 2;
              ctx.stroke();
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.fill();
            } else if (p.kind === 'spark') {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * (1 - t * 0.35), 0, Math.PI * 2);
              ctx.fill();
            } else if (p.kind === 'confetti') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot + p.life * 0.18);
              ctx.fillRect(-p.size, -p.size * 0.5, p.size * 2, p.size);
            } else if (p.kind === 'pearl') {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#ffffff';
              ctx.beginPath();
              ctx.arc(p.x - p.size * 0.3, p.y - p.size * 0.3, p.size * 0.28, 0, Math.PI * 2);
              ctx.fill();
            } else if (p.kind === 'scale') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              const s = p.size;
              ctx.beginPath();
              ctx.moveTo(0, -s);
              ctx.lineTo(s * 0.72, 0);
              ctx.lineTo(0, s * 0.85);
              ctx.lineTo(-s * 0.72, 0);
              ctx.closePath();
              ctx.fill();
              ctx.lineWidth = 1;
              ctx.stroke();
            } else if (p.kind === 'ink-wisp') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              ctx.strokeStyle = drawColor;
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 1.35);
              ctx.stroke();
            } else if (p.kind === 'cloud') {
              ctx.translate(p.x, p.y);
              const s = p.size * 0.45;
              ctx.strokeStyle = drawColor;
              ctx.lineWidth = 2;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.arc(-s * 0.6, 0, s * 0.55, Math.PI * 0.5, Math.PI * 1.9);
              ctx.arc(s * 0.25, -s * 0.2, s * 0.65, Math.PI, Math.PI * 2.15);
              ctx.lineTo(s * 1.4, s * 0.45);
              ctx.stroke();
            } else if (p.kind === 'ribbon') {
              ctx.translate(p.x, p.y);
              ctx.strokeStyle = drawColor;
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.moveTo(-p.size, 0);
              ctx.quadraticCurveTo(0, Math.sin(p.phase + p.life * 0.15) * p.size * 0.7, p.size, 0);
              ctx.stroke();
            } else if (p.kind === 'lotus') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              const s = p.size;
              ctx.beginPath();
              ctx.moveTo(0, -s * 0.8);
              ctx.quadraticCurveTo(s * 0.75, 0, 0, s * 0.8);
              ctx.quadraticCurveTo(-s * 0.75, 0, 0, -s * 0.8);
              ctx.fill();
              ctx.lineWidth = 1;
              ctx.stroke();
            } else if (p.kind === 'shard') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              const s = p.size * 0.6;
              ctx.beginPath();
              ctx.moveTo(0, -s);
              ctx.lineTo(s, s * 0.5);
              ctx.lineTo(-s * 0.8, s * 0.8);
              ctx.closePath();
              ctx.fill();
            } else if (p.kind === 'seal') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              const s = p.size;
              ctx.strokeStyle = '#e11d48';
              ctx.fillStyle = '#e11d48';
              ctx.lineWidth = 1.7;
              ctx.strokeRect(-s / 2, -s / 2, s, s);
              ctx.font = `400 ${Math.round(s * 0.78)}px "Ma Shan Zheng", serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(p.char, 0, 1);
            } else if (p.kind === 'hanzi') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              ctx.font = `400 ${Math.round(p.size)}px "Ma Shan Zheng", serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(p.char, 0, 0);
            }

            ctx.restore();
          }

          this.breezeX *= 0.92;
          requestAnimationFrame(() => this.loop());
        }
      }

      /* ---------------------------------------------------------------------
         6. MAIN STAGE ENGINE & INTERACTION
      --------------------------------------------------------------------- */
      const mainStage = document.getElementById('main-stage');
      const mainCanvas = document.getElementById('main-canvas');
      const mainInput = document.getElementById('main-input');
      const mainChop = document.getElementById('main-chop');
      const hudMode = document.getElementById('hud-mode');
      const hudCount = document.getElementById('hud-count');

      const mainEngine = new LoongParticleEngine(mainCanvas, mainStage, () => state);
      setInterval(() => { hudCount.textContent = mainEngine.particles.length; }, 220);

      function stampImperialSeal() {
        const rect = mainStage.getBoundingClientRect();
        mainEngine.spawnBurst(rect.width * 0.5, rect.height * 0.45, true);
        mainChop.classList.remove('stamped');
        void mainChop.offsetWidth;
        mainChop.classList.add('stamped');
        playBianzhong();
        showToast('Message Sealed · 印鉴已成');
      }

      mainInput.addEventListener('keydown', (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const pos = getCaretPosition(mainInput, mainStage);
        if (e.key === ' ') {
          mainEngine.spawnBurst(pos.x, pos.y, true);
          playTanggu();
        } else if (e.key === 'Backspace') {
          mainEngine.taijiVortex(pos.x, pos.y);
          playPopCrack();
        } else if (e.key === 'Enter') {
          stampImperialSeal();
        } else if (e.key.length === 1) {
          mainEngine.spawnBurst(pos.x, pos.y, false);
          playGuzheng();
        }
      });

      document.getElementById('main-stamp-btn').addEventListener('click', stampImperialSeal);

      let lastMX = null;
      mainStage.addEventListener('mousemove', (e) => {
        if (lastMX !== null) mainEngine.breezeX = Math.max(-2.5, Math.min(2.5, (e.clientX - lastMX) * 0.14));
        lastMX = e.clientX;
      });
      mainCanvas.addEventListener('click', (e) => {
        const r = mainCanvas.getBoundingClientRect();
        mainEngine.clickAt(e.clientX - r.left, e.clientY - r.top);
      });

      // Auto-Type Demo
      let demoTimer = null;
      const DEMO_TEXT = 'Lanterns rise above the Forbidden City — 龙韵华章';
      document.getElementById('auto-demo-btn').addEventListener('click', () => {
        clearInterval(demoTimer);
        mainInput.value = '';
        mainInput.focus();
        let i = 0;
        demoTimer = setInterval(() => {
          if (i >= DEMO_TEXT.length) {
            clearInterval(demoTimer);
            stampImperialSeal();
            return;
          }
          const ch = DEMO_TEXT[i++];
          mainInput.value += ch;
          const pos = getCaretPosition(mainInput, mainStage);
          mainEngine.spawnBurst(pos.x, pos.y, ch === ' ');
          if (ch === ' ') playTanggu(); else playGuzheng();
        }, 80);
      });
      document.getElementById('clear-main-btn').addEventListener('click', () => {
        clearInterval(demoTimer);
        mainInput.value = '';
        mainInput.focus();
      });

      /* ---------------------------------------------------------------------
         7. PLAYGROUND CONTROLS & DYNAMIC CODE SYNC
      --------------------------------------------------------------------- */
      const dynVanillaPre = document.getElementById('dynamic-vanilla-pre');
      const dynReactPre = document.getElementById('dynamic-react-pre');

      function updateDynamicSnippets() {
        dynVanillaPre.textContent = `<!-- Zero-dependency LoongUI Drop-In -->
<div id="loong-stage" style="position:relative; height:320px;">
  <canvas id="loong-canvas" style="position:absolute; inset:0; width:100%; height:100%;"></canvas>
  <input id="loong-input" placeholder="Type here..." />
</div>
<script>
  const engine = new LoongParticleEngine(
    document.getElementById('loong-canvas'),
    document.getElementById('loong-stage'),
    () => ({
      mode: '${state.mode}',
      palette: '${state.palette}',
      burstCount: ${state.burstCount},
      driftSpeed: ${state.driftSpeed.toFixed(1)},
      scale: ${state.scale.toFixed(1)},
      enableAudio: ${state.enableAudio}
    })
  );
<\/script>`;

        dynReactPre.textContent = `import { LoongInput } from './components/LoongInput';

export function ImperialDemo() {
  return (
    <LoongInput
      mode="${state.mode}"
      palette="${state.palette}"
      burstCount={${state.burstCount}}
      driftSpeed={${state.driftSpeed.toFixed(1)}}
      scale={${state.scale.toFixed(1)}}
      enableAudio={${state.enableAudio}}
      showCloudGrid={${state.showCloudGrid}}
      sealOnEnter
      onSeal={(text) => console.log('Sealed:', text)}
    />
  );
}`;
      }
      updateDynamicSnippets();

      // Stage Tabs
      document.querySelectorAll('[data-stage-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.stageTab = btn.dataset.stageTab;
          document.querySelectorAll('[data-stage-tab]').forEach(b => b.classList.toggle('active', b === btn));
          document.querySelectorAll('.stage-panel').forEach(p => p.classList.remove('active'));
          document.getElementById('panel-' + state.stageTab).classList.add('active');
        });
      });

      document.getElementById('copy-stage-code').addEventListener('click', () => {
        copyToClipboard(state.stageTab === 'react' ? dynReactPre.textContent : dynVanillaPre.textContent);
      });

      function setMode(mode) {
        state.mode = mode;
        hudMode.textContent = MODE_LABELS[mode];
        document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
        updateDynamicSnippets();
        const r = mainStage.getBoundingClientRect();
        mainEngine.spawnBurst(r.width * 0.5, r.height * 0.48, true);
        playGuzheng();
      }
      document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

      document.querySelectorAll('[data-palette]').forEach(b => {
        b.addEventListener('click', () => {
          state.palette = b.dataset.palette;
          document.querySelectorAll('[data-palette]').forEach(x => x.classList.toggle('active', x === b));
          updateDynamicSnippets();
          playPopCrack();
        });
      });

      document.getElementById('sl-burst').addEventListener('input', (e) => {
        state.burstCount = Number(e.target.value);
        document.getElementById('val-burst').textContent = state.burstCount;
        updateDynamicSnippets();
      });
      document.getElementById('sl-drift').addEventListener('input', (e) => {
        state.driftSpeed = Number(e.target.value);
        document.getElementById('val-drift').textContent = state.driftSpeed.toFixed(1) + 'x';
        updateDynamicSnippets();
      });
      document.getElementById('sl-scale').addEventListener('input', (e) => {
        state.scale = Number(e.target.value);
        document.getElementById('val-scale').textContent = state.scale.toFixed(1) + 'x';
        updateDynamicSnippets();
      });

      document.getElementById('tog-cloud').addEventListener('click', function () {
        state.showCloudGrid = !state.showCloudGrid;
        this.classList.toggle('active', state.showCloudGrid);
        document.getElementById('stage-cloud-pattern').classList.toggle('off', !state.showCloudGrid);
        updateDynamicSnippets();
      });
      document.getElementById('tog-glow').addEventListener('click', function () {
        state.inkGlow = !state.inkGlow;
        this.classList.toggle('active', state.inkGlow);
        document.getElementById('stage-glow').classList.toggle('off', !state.inkGlow);
      });

      const sfxNavBtn = document.getElementById('sfx-nav-btn');
      const togSfxBtn = document.getElementById('tog-sfx');
      function toggleAudio() {
        state.enableAudio = !state.enableAudio;
        sfxNavBtn.classList.toggle('active', state.enableAudio);
        sfxNavBtn.textContent = state.enableAudio ? 'Guzheng SFX: ON' : 'Guzheng SFX: OFF';
        togSfxBtn.classList.toggle('active', state.enableAudio);
        updateDynamicSnippets();
        if (state.enableAudio) playGuzheng();
      }
      sfxNavBtn.addEventListener('click', toggleAudio);
      togSfxBtn.addEventListener('click', toggleAudio);

      const themeBtn = document.getElementById('theme-toggle');
      function toggleTheme() {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', state.theme);
        themeBtn.textContent = state.theme === 'dark' ? 'Imperial Night' : 'Porcelain Xuan';
      }
      themeBtn.addEventListener('click', toggleTheme);

      /* ---------------------------------------------------------------------
         8. QUICK INTEGRATION TABS
      --------------------------------------------------------------------- */
      const INTEG_SNIPPETS = {
        html: `<!-- Drop directly into any HTML file (zero external packages) -->
<div class="loong-box" style="position:relative; height:320px;">
  <canvas id="my-loong-canvas" style="position:absolute; inset:0; width:100%; height:100%;"></canvas>
  <input id="my-loong-input" type="text" placeholder="Type to launch lanterns..." />
</div>`,
        vanilla: `// Attach LoongParticleEngine to any input + canvas pair
const engine = new LoongParticleEngine(canvasEl, containerEl, () => ({
  mode: 'lanterns',
  palette: 'forbidden',
  burstCount: 6,
  driftSpeed: 1.0,
  scale: 1.0
}));

inputEl.addEventListener('keydown', (e) => {
  if (e.key.length === 1) {
    const pos = getCaretPosition(inputEl, containerEl);
    engine.spawnBurst(pos.x, pos.y, e.key === ' ');
  }
});`,
        react: `import { useEffect, useRef } from 'react';

export function LoongInput({ mode = 'lanterns', palette = 'forbidden' }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const engine = new LoongParticleEngine(canvasRef.current, stageRef.current, () => ({
      mode, palette, burstCount: 6, driftSpeed: 1.0, scale: 1.0
    }));
    // Bind keydown to engine.spawnBurst(x, y)
  }, [mode, palette]);

  return (
    <div ref={stageRef} className="relative h-80 rounded-2xl overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <input className="relative z-10 px-4 py-3 rounded-xl" placeholder="Type here..." />
    </div>
  );
}`
      };
      const integPre = document.getElementById('integ-pre');
      integPre.textContent = INTEG_SNIPPETS.html;
      document.querySelectorAll('[data-integ]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-integ]').forEach(b => b.classList.toggle('active', b === btn));
          integPre.textContent = INTEG_SNIPPETS[btn.dataset.integ];
        });
      });
      document.getElementById('copy-integ-btn').addEventListener('click', () => copyToClipboard(integPre.textContent));

      /* ---------------------------------------------------------------------
         9. TWO INDEPENDENT LIVE MINI VARIANTS
      --------------------------------------------------------------------- */
      // Variant A: Tea House Search Bar
      const teaStage = document.getElementById('tea-stage');
      const teaCanvas = document.getElementById('tea-canvas');
      const teaInput = document.getElementById('tea-input');
      const teaEngine = new LoongParticleEngine(teaCanvas, teaStage, () => ({
        mode: 'qinghua',
        palette: 'qinghua',
        burstCount: 4,
        driftSpeed: 0.95,
        scale: 0.9
      }));

      teaInput.addEventListener('input', () => {
        const pos = getCaretPosition(teaInput, teaStage);
        teaEngine.spawnBurst(pos.x, pos.y, false, Math.random() < 0.5 ? 'qinghua' : 'clouds');
        playGuzheng();
      });

      let teaChipTimer = null;
      document.querySelectorAll('[data-tea-chip]').forEach(chip => {
        chip.addEventListener('click', () => {
          clearInterval(teaChipTimer);
          const phrase = chip.dataset.teaChip;
          teaInput.value = '';
          teaInput.focus();
          let i = 0;
          teaChipTimer = setInterval(() => {
            if (i >= phrase.length) { clearInterval(teaChipTimer); return; }
            teaInput.value += phrase[i++];
            const pos = getCaretPosition(teaInput, teaStage);
            teaEngine.spawnBurst(pos.x, pos.y, false, i % 2 === 0 ? 'qinghua' : 'clouds');
            playGuzheng();
          }, 70);
        });
      });

      // Variant B: Imperial Scroll Composer
      const scrollStage = document.getElementById('scroll-stage');
      const scrollCanvas = document.getElementById('scroll-canvas');
      const scrollInput = document.getElementById('scroll-input');
      const scrollCount = document.getElementById('scroll-char-count');
      const scrollEngine = new LoongParticleEngine(scrollCanvas, scrollStage, () => ({
        mode: 'lanterns',
        palette: 'forbidden',
        burstCount: 4,
        driftSpeed: 1.0,
        scale: 0.9
      }));

      scrollInput.addEventListener('input', () => {
        scrollCount.textContent = `${scrollInput.value.length} chars · Sky Lanterns`;
        const pos = getCaretPosition(scrollInput, scrollStage);
        scrollEngine.spawnBurst(pos.x, pos.y, false, 'lanterns');
        playGuzheng();
      });

      document.getElementById('release-lanterns-btn').addEventListener('click', () => {
        const r = scrollStage.getBoundingClientRect();
        for (let i = 0; i < 4; i++) {
          scrollEngine.spawnBurst(r.width * (0.2 + i * 0.2), r.height * 0.72, true, i % 2 === 0 ? 'lanterns' : 'firecrackers');
        }
        playBianzhong();
        showToast('Lanterns Released · 锦书已传');
      });

      // Variant Code Modal
      const VAR_CODE = {
        teahouse: `<LoongSearchBar
  mode="qinghua"
  secondaryMode="clouds"
  palette="qinghua"
  chips={['Dragon Well', 'Forbidden City', 'Porcelain', 'Silk Road']}
  placeholder="Search imperial archives..."
/>`,
        scroll: `<LoongScrollComposer
  mode="lanterns"
  palette="forbidden"
  celebrationMode="firecrackers"
  submitLabel="Release Lanterns (传书)"
  onRelease={(text) => sendImperialScroll(text)}
/>`
      };
      const varModal = document.getElementById('var-modal');
      const varPre = document.getElementById('var-modal-pre');
      const varTitle = document.getElementById('var-modal-title');

      document.querySelectorAll('[data-var-code]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.varCode;
          varTitle.textContent = k === 'teahouse' ? 'Tea House Search Bar — Code' : 'Imperial Scroll Composer — Code';
          varPre.textContent = VAR_CODE[k];
          varModal.classList.add('open');
        });
      });
      document.getElementById('close-var-modal').addEventListener('click', () => varModal.classList.remove('open'));
      document.getElementById('copy-var-modal').addEventListener('click', () => copyToClipboard(varPre.textContent));
      varModal.addEventListener('click', (e) => { if (e.target === varModal) varModal.classList.remove('open'); });

      /* ---------------------------------------------------------------------
         10. SIDEBAR MOBILE TOGGLE, SCROLL-SPY & ⌘K MODAL
      --------------------------------------------------------------------- */
      const sidebar = document.getElementById('sidebar');
      document.getElementById('menu-toggle').addEventListener('click', () => sidebar.classList.toggle('open'));
      document.querySelectorAll('.side-link').forEach(link => {
        link.addEventListener('click', () => sidebar.classList.remove('open'));
      });

      const sections = ['overview', 'stage', 'integration', 'variants', 'props-api'].map(id => document.getElementById(id));
      window.addEventListener('scroll', () => {
        const y = window.scrollY + 130;
        let current = 'overview';
        for (const sec of sections) {
          if (sec && sec.offsetTop <= y) current = sec.id;
        }
        document.querySelectorAll('.side-link').forEach(a => a.classList.toggle('active', a.dataset.spy === current));
      }, { passive: true });

      const cmdModal = document.getElementById('cmd-modal');
      const cmdInput = document.getElementById('cmd-input');
      const cmdList = document.getElementById('cmd-list');

      const CMD_ITEMS = [
        { label: 'Jump to Overview', tag: 'Section', run: () => location.hash = '#overview' },
        { label: 'Jump to Interactive Stage', tag: 'Section', run: () => location.hash = '#stage' },
        { label: 'Jump to Standalone Code', tag: 'Section', run: () => location.hash = '#integration' },
        { label: 'Jump to Live Variants', tag: 'Section', run: () => location.hash = '#variants' },
        { label: 'Jump to Props API', tag: 'Section', run: () => location.hash = '#props-api' },
        { label: 'Mode: 天灯 Sky Lanterns', tag: 'Mode', run: () => setMode('lanterns') },
        { label: 'Mode: 爆竹 Firecracker Pops', tag: 'Mode', run: () => setMode('firecrackers') },
        { label: 'Mode: 墨龙 Jade & Ink Dragon', tag: 'Mode', run: () => setMode('dragon') },
        { label: 'Mode: 祥云 Auspicious Clouds', tag: 'Mode', run: () => setMode('clouds') },
        { label: 'Mode: 青花 Qinghua Porcelain', tag: 'Mode', run: () => setMode('qinghua') },
        { label: 'Mode: 印章 Hanzi & Seals', tag: 'Mode', run: () => setMode('hanzi') },
        { label: 'Toggle Theme (Imperial Night / Porcelain Xuan)', tag: 'Theme', run: toggleTheme }
      ];

      function renderCmd(q = '') {
        const low = q.toLowerCase();
        cmdList.innerHTML = '';
        CMD_ITEMS.filter(it => it.label.toLowerCase().includes(low) || it.tag.toLowerCase().includes(low)).forEach(it => {
          const b = document.createElement('button');
          b.className = 'cmd-item';
          b.innerHTML = `<span>${it.label}</span><span class="cmd-tag">${it.tag}</span>`;
          b.addEventListener('click', () => { it.run(); cmdModal.classList.remove('open'); });
          cmdList.appendChild(b);
        });
      }

      function openCmd() {
        cmdModal.classList.add('open');
        cmdInput.value = '';
        renderCmd('');
        setTimeout(() => cmdInput.focus(), 20);
      }
      document.getElementById('open-cmd').addEventListener('click', openCmd);
      cmdInput.addEventListener('input', () => renderCmd(cmdInput.value));
      cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) cmdModal.classList.remove('open'); });

      window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          openCmd();
        } else if (e.key === 'Escape') {
          cmdModal.classList.remove('open');
          varModal.classList.remove('open');
        }
      });
    })();