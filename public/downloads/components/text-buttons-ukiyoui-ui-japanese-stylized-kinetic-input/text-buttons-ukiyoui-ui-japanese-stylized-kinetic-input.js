(() => {
      /* ---------------------------------------------------------------------
         1. CONFIG, PALETTES & SHARED STATE
      --------------------------------------------------------------------- */
      const PALETTES = {
        kyoto: ['#E63946', '#FFB7C5', '#F5C26B', '#FFF5E4'],
        kintsugi: ['#F4C44E', '#E09F3E', '#E63946', '#C9C5BA'],
        indigo: ['#3A6EA5', '#4CC9F0', '#CAF0F8', '#FF595E'],
        matsuri: ['#FF2A85', '#00F5D4', '#FFB703', '#9B5DE5']
      };

      const MODE_LABELS = {
        hanabi: '花火 Hanabi',
        sakura: '桜 Sakura',
        sumi: '墨 Sumi',
        origami: '鶴 Origami',
        matsuri: '祭 Matsuri',
        ukiyo: '波 Ukiyo'
      };

      const state = {
        mode: 'hanabi',
        palette: 'kyoto',
        burstCount: 6,
        kazeDrift: 1.0,
        particleScale: 1.0,
        enablePopRings: true,
        enableSeigaiha: true,
        enableSound: true,
        theme: 'dark',
        activeTab: 'preview'
      };

      /* ---------------------------------------------------------------------
         2. TOAST & CLIPBOARD FALLBACK HELPER
      --------------------------------------------------------------------- */
      const toastEl = document.getElementById('toast-box');
      let toastTimer = null;
      function showToast(msg = 'Copied! 済') {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
      }

      function copyText(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);
        showToast('Copied! 済');
      }

      /* ---------------------------------------------------------------------
         3. PROCEDURAL WEB AUDIO JAPANESE SOUNDSCAPE
            - Hirajoshi Pentatonic Koto pluck (D4, Eb4, G4, A4, Bb4, D5, Eb5, G5)
            - Taiko bamboo knock (Space)
            - Sparkling Pop chime (Burst / Click)
            - Bronze Temple Bell Rin (Enter)
      --------------------------------------------------------------------- */
      const HIRAJOSHI = [293.66, 311.13, 392.00, 440.00, 466.16, 587.33, 622.25, 783.99];
      let kotoIndex = 0;
      let audioCtx = null;

      function getAudioCtx() {
        if (!state.enableSound) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
        return audioCtx;
      }

      function playKoto() {
        const ctx = getAudioCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const freq = HIRAJOSHI[kotoIndex % HIRAJOSHI.length];
          kotoIndex++;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.996, now + 0.24);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.055, now + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.3);
        } catch (_) {}
      }

      function playTaiko() {
        const ctx = getAudioCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(145, now);
          osc.frequency.exponentialRampToValueAtTime(58, now + 0.22);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.27);
        } catch (_) {}
      }

      function playPop() {
        const ctx = getAudioCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880 + Math.random() * 420, now);
          osc.frequency.exponentialRampToValueAtTime(1600, now + 0.07);
          gain.gain.setValueAtTime(0.032, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.09);
        } catch (_) {}
      }

      function playTempleBell() {
        const ctx = getAudioCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          [528, 1056, 1584].forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now);
            gain.gain.setValueAtTime(0.045 / (idx + 1), now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35 - idx * 0.25);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 1.4);
          });
        } catch (_) {}
      }

      /* ---------------------------------------------------------------------
         4. EXACT CARET COORDINATE MEASUREMENT (SINGLE & MULTI-LINE)
      --------------------------------------------------------------------- */
      const mirrorEl = document.getElementById('caret-mirror');

      function getCaretCoords(inputEl, stageEl) {
        const stageRect = stageEl.getBoundingClientRect();
        const inputRect = inputEl.getBoundingClientRect();
        const cs = getComputedStyle(inputEl);
        const pos = inputEl.selectionStart || 0;

        if (inputEl.tagName === 'TEXTAREA') {
          mirrorEl.style.whiteSpace = 'pre-wrap';
          mirrorEl.style.wordWrap = 'break-word';
          mirrorEl.style.width = inputRect.width + 'px';
          mirrorEl.style.padding = cs.padding;
          mirrorEl.style.font = cs.font;
          mirrorEl.style.lineHeight = cs.lineHeight;
          const before = inputEl.value.slice(0, pos);
          mirrorEl.textContent = before;
          const marker = document.createElement('span');
          marker.textContent = '|';
          mirrorEl.appendChild(marker);
          const mRect = marker.getBoundingClientRect();
          const mirrorRect = mirrorEl.getBoundingClientRect();
          const relX = mRect.left - mirrorRect.left;
          const relY = mRect.top - mirrorRect.top - inputEl.scrollTop;
          return {
            x: Math.max(20, Math.min(stageRect.width - 20, inputRect.left - stageRect.left + relX)),
            y: Math.max(20, Math.min(stageRect.height - 20, inputRect.top - stageRect.top + relY + 12))
          };
        } else {
          mirrorEl.style.whiteSpace = 'pre';
          mirrorEl.style.width = 'auto';
          mirrorEl.style.padding = '0';
          mirrorEl.style.font = cs.font;
          mirrorEl.textContent = inputEl.value.slice(0, pos);
          const textW = mirrorEl.getBoundingClientRect().width;
          const padLeft = parseFloat(cs.paddingLeft) || 0;
          const rawX = inputRect.left - stageRect.left + padLeft + textW - inputEl.scrollLeft;
          const clampedX = Math.max(inputRect.left - stageRect.left + 12, Math.min(inputRect.right - stageRect.left - 12, rawX));
          const y = inputRect.top - stageRect.top + inputRect.height * 0.5;
          return { x: clampedX, y };
        }
      }

      /* ---------------------------------------------------------------------
         5. REUSABLE 60FPS JAPANESE PARTICLE ENGINE CLASS
      --------------------------------------------------------------------- */
      const HANKO_CHARS = ['印', '花', '風', '月'];
      const UKIYO_KANJI = ['風', '光', '夢', '音', '星', '桜', '波', '墨'];

      class UkiyoParticleEngine {
        constructor(canvas, stage, getConfig) {
          this.canvas = canvas;
          this.stage = stage;
          this.ctx = canvas.getContext('2d');
          this.getConfig = getConfig;
          this.particles = [];
          this.rings = [];
          this.windX = 0;
          this.w = 300;
          this.h = 300;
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
          const cfg = this.getConfig();
          const list = PALETTES[cfg.palette] || PALETTES.kyoto;
          return list[Math.floor(Math.random() * list.length)];
        }

        addRing(x, y, maxR, color) {
          const cfg = this.getConfig();
          if (!cfg.enablePopRings) return;
          this.rings.push({ x, y, r: 4, maxR, color, life: 0, maxLife: 24 });
        }

        spawnBurst(x, y, isHero = false, overrideMode = null) {
          const cfg = this.getConfig();
          const mode = overrideMode || cfg.mode;
          const count = isHero ? Math.max(3, Math.round(cfg.burstCount * 0.7)) : cfg.burstCount;
          const drift = cfg.kazeDrift;
          const scale = cfg.particleScale * (isHero ? 1.55 : 1);

          if (isHero) this.addRing(x, y, 68 * cfg.particleScale, this.pickColor());
          else this.addRing(x, y, 26 * cfg.particleScale, this.pickColor());

          for (let i = 0; i < count; i++) {
            const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
            const spd = (1.6 + Math.random() * 2.8) * drift;
            const color = this.pickColor();

            if (mode === 'hanabi') {
              // Mini firework shell that shoots briefly then pops into radial chrysanthemum sparks
              this.particles.push({
                kind: 'hanabi-shell',
                x, y,
                vx: Math.cos(ang) * spd * 1.15,
                vy: Math.sin(ang) * spd * 1.35 - 1.2,
                color,
                size: (3.2 + Math.random() * 2.2) * scale,
                life: 0,
                maxLife: 16 + Math.floor(Math.random() * 14),
                trail: []
              });
            } else if (mode === 'sakura') {
              this.particles.push({
                kind: 'sakura',
                x, y,
                vx: Math.cos(ang) * spd * 0.8 + 0.5 * drift,
                vy: Math.sin(ang) * spd * 0.65 - 0.8,
                color: i % 3 === 0 ? '#FFB7C5' : color,
                size: (7 + Math.random() * 5) * scale,
                rot: Math.random() * Math.PI * 2,
                vrot: (Math.random() - 0.5) * 0.14,
                flip: Math.random() * Math.PI,
                life: 0,
                maxLife: 75 + Math.random() * 45
              });
            } else if (mode === 'sumi') {
              const isHanko = isHero || (i === 0 && Math.random() < 0.55);
              this.particles.push({
                kind: isHanko ? 'hanko' : 'ink',
                x, y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 0.6,
                color: isHanko ? '#E63946' : (Math.random() < 0.25 ? '#F5C26B' : color),
                char: HANKO_CHARS[Math.floor(Math.random() * HANKO_CHARS.length)],
                size: (isHanko ? 16 : 4 + Math.random() * 5) * scale,
                rot: (Math.random() - 0.5) * 0.4,
                life: 0,
                maxLife: isHanko ? 54 : 48 + Math.random() * 26
              });
            } else if (mode === 'origami') {
              this.particles.push({
                kind: 'crane',
                x, y,
                vx: Math.cos(ang) * spd * 0.85,
                vy: -Math.abs(Math.sin(ang) * spd) - 1.1,
                color,
                size: (11 + Math.random() * 5) * scale,
                flap: Math.random() * Math.PI * 2,
                rot: (Math.random() - 0.5) * 0.35,
                life: 0,
                maxLife: 70 + Math.random() * 40
              });
            } else if (mode === 'matsuri') {
              const isKoi = i % 2 === 0;
              this.particles.push({
                kind: isKoi ? 'koi' : 'lantern',
                x, y,
                vx: Math.cos(ang) * spd * 0.8,
                vy: isKoi ? Math.sin(ang) * spd * 0.7 - 0.5 : -1.0 - Math.random() * 1.2 * drift,
                color: isKoi ? '#E63946' : color,
                size: (10 + Math.random() * 5) * scale,
                phase: Math.random() * Math.PI * 2,
                life: 0,
                maxLife: 78 + Math.random() * 35
              });
            } else {
              // ukiyo: Kanji + Great-Wave droplets
              const isKanji = i % 2 === 0;
              this.particles.push({
                kind: isKanji ? 'kanji' : 'wave',
                x, y,
                vx: Math.cos(ang) * spd * 0.85,
                vy: Math.sin(ang) * spd * 0.8 - 0.9,
                color,
                char: UKIYO_KANJI[Math.floor(Math.random() * UKIYO_KANJI.length)],
                size: (isKanji ? 15 : 7 + Math.random() * 4) * scale,
                rot: (Math.random() - 0.5) * 0.5,
                life: 0,
                maxLife: 62 + Math.random() * 30
              });
            }
          }
        }

        explodeHanabi(p) {
          const cfg = this.getConfig();
          this.addRing(p.x, p.y, 34 * cfg.particleScale, p.color);
          playPop();
          const sparks = 10;
          for (let i = 0; i < sparks; i++) {
            const a = (Math.PI * 2 * i) / sparks + Math.random() * 0.25;
            const s = (1.5 + Math.random() * 2.2) * cfg.kazeDrift;
            this.particles.push({
              kind: 'spark',
              x: p.x, y: p.y,
              vx: Math.cos(a) * s,
              vy: Math.sin(a) * s,
              color: i % 2 === 0 ? p.color : '#F5C26B',
              size: 2.4 * cfg.particleScale,
              life: 0,
              maxLife: 24 + Math.random() * 12
            });
          }
        }

        implodeToward(x, y) {
          for (const p of this.particles) {
            const dx = x - p.x;
            const dy = y - p.y;
            const d = Math.hypot(dx, dy);
            if (d < 180 && d > 4) {
              p.vx += (dx / d) * 1.4;
              p.vy += (dy / d) * 1.4;
            }
          }
          this.addRing(x, y, 22, '#E63946');
        }

        popAt(x, y) {
          let popped = 0;
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            if (Math.hypot(p.x - x, p.y - y) < 42) {
              this.explodeHanabi(p);
              this.particles.splice(i, 1);
              popped++;
            }
          }
          if (popped === 0) {
            this.spawnBurst(x, y, false);
            playPop();
          }
        }

        loop() {
          const ctx = this.ctx;
          const cfg = this.getConfig();
          ctx.clearRect(0, 0, this.w, this.h);

          // Update & Draw Pop Rings
          for (let i = this.rings.length - 1; i >= 0; i--) {
            const r = this.rings[i];
            r.life++;
            if (r.life >= r.maxLife) { this.rings.splice(i, 1); continue; }
            const t = r.life / r.maxLife;
            const rad = r.r + (r.maxR - r.r) * (1 - Math.pow(1 - t, 3));
            ctx.save();
            ctx.globalAlpha = (1 - t) * 0.78;
            ctx.strokeStyle = r.color;
            ctx.lineWidth = 2 * (1 - t) + 0.5;
            ctx.beginPath();
            ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Update & Draw Particles
          const isLight = document.documentElement.getAttribute('data-theme') === 'light';
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life++;
            if (p.life >= p.maxLife) {
              if (p.kind === 'hanabi-shell') this.explodeHanabi(p);
              this.particles.splice(i, 1);
              continue;
            }

            const t = p.life / p.maxLife;
            const alpha = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;

            // Physics
            p.vx += this.windX * 0.04;
            if (p.kind === 'sakura') {
              p.vy += 0.025 * cfg.kazeDrift;
              p.vx += Math.sin(p.life * 0.12) * 0.06;
              p.rot += p.vrot;
              p.flip += 0.12;
            } else if (p.kind === 'spark' || p.kind === 'ink' || p.kind === 'wave') {
              p.vy += 0.06 * cfg.kazeDrift;
              p.vx *= 0.97;
            } else if (p.kind === 'crane') {
              p.flap += 0.25;
              p.vx *= 0.985;
            } else if (p.kind === 'koi') {
              p.phase += 0.18;
              p.vx += Math.cos(p.phase) * 0.05;
            } else if (p.kind === 'hanabi-shell') {
              p.trail.push({ x: p.x, y: p.y });
              if (p.trail.length > 6) p.trail.shift();
              p.vy += 0.04;
            }

            p.x += p.vx;
            p.y += p.vy;

            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
            if (isLight && p.color === '#FFF5E4') ctx.fillStyle = '#1A1715';
            else ctx.fillStyle = p.color;
            ctx.strokeStyle = ctx.fillStyle;

            if (p.kind === 'hanabi-shell') {
              ctx.beginPath();
              p.trail.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
              ctx.strokeStyle = '#F5C26B';
              ctx.lineWidth = 2;
              ctx.stroke();
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.fill();
            } else if (p.kind === 'spark' || p.kind === 'ink') {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * (1 - t * 0.4), 0, Math.PI * 2);
              ctx.fill();
            } else if (p.kind === 'sakura') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              ctx.scale(1, Math.cos(p.flip) * 0.65 + 0.35);
              ctx.beginPath();
              ctx.moveTo(0, -p.size * 0.6);
              ctx.bezierCurveTo(p.size * 0.7, -p.size, p.size, 0, 0, p.size * 0.8);
              ctx.bezierCurveTo(-p.size, 0, -p.size * 0.7, -p.size, 0, -p.size * 0.6);
              ctx.fill();
            } else if (p.kind === 'hanko') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              const s = p.size;
              ctx.lineWidth = 1.6;
              ctx.strokeRect(-s / 2, -s / 2, s, s);
              ctx.font = `700 ${Math.round(s * 0.72)}px "Shippori Mincho", serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(p.char, 0, 1);
            } else if (p.kind === 'crane') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              const w = p.size;
              const wingY = Math.sin(p.flap) * (w * 0.45);
              ctx.beginPath();
              ctx.moveTo(0, -w * 0.4);
              ctx.lineTo(w, wingY);
              ctx.lineTo(0, w * 0.2);
              ctx.lineTo(-w, wingY);
              ctx.closePath();
              ctx.fill();
              ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.35)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(0, -w * 0.4);
              ctx.lineTo(0, w * 0.2);
              ctx.stroke();
            } else if (p.kind === 'lantern') {
              ctx.translate(p.x, p.y);
              const r = p.size * 0.55;
              ctx.beginPath();
              ctx.ellipse(0, 0, r * 0.85, r, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#1A1715';
              ctx.fillRect(-r * 0.4, -r - 2, r * 0.8, 2.5);
              ctx.fillRect(-r * 0.4, r - 0.5, r * 0.8, 2.5);
            } else if (p.kind === 'koi') {
              ctx.translate(p.x, p.y);
              ctx.rotate(Math.atan2(p.vy, p.vx));
              const s = p.size;
              ctx.beginPath();
              ctx.ellipse(0, 0, s * 0.7, s * 0.3, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.beginPath();
              ctx.moveTo(-s * 0.65, 0);
              ctx.lineTo(-s * 1.15, -s * 0.35);
              ctx.lineTo(-s * 1.15, s * 0.35);
              ctx.closePath();
              ctx.fill();
            } else if (p.kind === 'kanji') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              ctx.font = `700 ${Math.round(p.size)}px "Shippori Mincho", serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(p.char, 0, 0);
            } else if (p.kind === 'wave') {
              ctx.translate(p.x, p.y);
              ctx.beginPath();
              ctx.arc(0, 0, p.size * 0.5, Math.PI * 0.15, Math.PI * 1.55);
              ctx.lineWidth = 2.2;
              ctx.stroke();
            }

            ctx.restore();
          }

          this.windX *= 0.92;
          requestAnimationFrame(() => this.loop());
        }
      }

      /* ---------------------------------------------------------------------
         6. MAIN PLAYGROUND ENGINE & INTERACTIONS
      --------------------------------------------------------------------- */
      const mainStage = document.getElementById('main-stage');
      const mainCanvas = document.getElementById('main-canvas');
      const mainInput = document.getElementById('main-input');
      const mainHanko = document.getElementById('main-hanko');
      const hudParticles = document.getElementById('hud-particles');
      const hudWpm = document.getElementById('hud-wpm');
      const hudMode = document.getElementById('hud-mode');

      const mainEngine = new UkiyoParticleEngine(mainCanvas, mainStage, () => state);

      // WPM & Particle Telemetry Loop
      let keyTimestamps = [];
      setInterval(() => {
        const now = Date.now();
        keyTimestamps = keyTimestamps.filter(t => now - t < 6000);
        hudWpm.textContent = Math.round((keyTimestamps.length / 5) * 10);
        hudParticles.textContent = mainEngine.particles.length;
      }, 220);

      function triggerHankoStamp(el) {
        el.classList.remove('stamp');
        void el.offsetWidth;
        el.classList.add('stamp');
      }

      mainInput.addEventListener('keydown', (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const pos = getCaretCoords(mainInput, mainStage);

        if (e.key === ' ') {
          mainEngine.spawnBurst(pos.x, pos.y, true);
          playTaiko();
          keyTimestamps.push(Date.now());
        } else if (e.key === 'Backspace') {
          mainEngine.implodeToward(pos.x, pos.y);
          playPop();
        } else if (e.key === 'Enter') {
          mainEngine.spawnBurst(pos.x, pos.y, true);
          triggerHankoStamp(mainHanko);
          playTempleBell();
        } else if (e.key.length === 1) {
          mainEngine.spawnBurst(pos.x, pos.y, false);
          playKoto();
          keyTimestamps.push(Date.now());
        }
      });

      // Mouse Breeze & Click-to-Pop
      let lastMouseX = null;
      mainStage.addEventListener('mousemove', (e) => {
        if (lastMouseX !== null) {
          mainEngine.windX = Math.max(-2.5, Math.min(2.5, (e.clientX - lastMouseX) * 0.15));
        }
        lastMouseX = e.clientX;
      });
      mainCanvas.addEventListener('click', (e) => {
        const rect = mainCanvas.getBoundingClientRect();
        mainEngine.popAt(e.clientX - rect.left, e.clientY - rect.top);
      });

      // Auto-Type Demo & Clear
      let autoTypeTimer = null;
      const DEMO_PHRASE = 'Kyoto night blossoms drift — 花火 & 桜';
      document.getElementById('auto-type-btn').addEventListener('click', () => {
        clearInterval(autoTypeTimer);
        mainInput.value = '';
        mainInput.focus();
        let i = 0;
        autoTypeTimer = setInterval(() => {
          if (i >= DEMO_PHRASE.length) {
            clearInterval(autoTypeTimer);
            const pos = getCaretCoords(mainInput, mainStage);
            mainEngine.spawnBurst(pos.x, pos.y, true);
            triggerHankoStamp(mainHanko);
            playTempleBell();
            return;
          }
          const ch = DEMO_PHRASE[i++];
          mainInput.value += ch;
          const pos = getCaretCoords(mainInput, mainStage);
          mainEngine.spawnBurst(pos.x, pos.y, ch === ' ');
          if (ch === ' ') playTaiko(); else playKoto();
          keyTimestamps.push(Date.now());
        }, 85);
      });

      document.getElementById('clear-input-btn').addEventListener('click', () => {
        clearInterval(autoTypeTimer);
        mainInput.value = '';
        mainInput.focus();
      });

      /* ---------------------------------------------------------------------
         7. PLAYGROUND CONTROLS & DYNAMIC CODE GENERATOR
      --------------------------------------------------------------------- */
      const reactPre = document.getElementById('dynamic-react-code');
      const vanillaPre = document.getElementById('dynamic-vanilla-code');

      function updateDynamicCode() {
        reactPre.textContent = `import { UkiyoInput } from '@ukiyo-ui/kinetic-input';

export function KyotoInputDemo() {
  return (
    <UkiyoInput
      mode="${state.mode}"
      palette="${state.palette}"
      burstCount={${state.burstCount}}
      kazeDrift={${state.kazeDrift.toFixed(1)}}
      particleScale={${state.particleScale.toFixed(1)}}
      enablePopRings={${state.enablePopRings}}
      enableSound={${state.enableSound}}
      theme="${state.theme}"
      placeholder="Type here..."
      onSealSubmit={(val) => console.log('Stamped:', val)}
    />
  );
}`;

        vanillaPre.textContent = `<input id="ukiyo-field" placeholder="Type here..." />
<script type="module">
  import { attachUkiyoInput } from 'https://unpkg.com/@ukiyo-ui/kinetic-input';

  attachUkiyoInput('#ukiyo-field', {
    mode: '${state.mode}',
    palette: '${state.palette}',
    burstCount: ${state.burstCount},
    kazeDrift: ${state.kazeDrift.toFixed(1)},
    particleScale: ${state.particleScale.toFixed(1)},
    enablePopRings: ${state.enablePopRings},
    enableSound: ${state.enableSound},
    theme: '${state.theme}'
  });
<\/script>`;
      }
      updateDynamicCode();

      // Stage Tabs
      document.querySelectorAll('[data-stage-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeTab = btn.dataset.stageTab;
          document.querySelectorAll('[data-stage-tab]').forEach(b => b.classList.toggle('active', b === btn));
          document.querySelectorAll('.stage-panel').forEach(p => p.classList.remove('active'));
          document.getElementById('panel-' + state.activeTab).classList.add('active');
        });
      });

      document.getElementById('copy-dynamic-code').addEventListener('click', () => {
        copyText(state.activeTab === 'vanilla' ? vanillaPre.textContent : reactPre.textContent);
      });

      // Mode Pills
      function setMode(mode) {
        state.mode = mode;
        hudMode.textContent = MODE_LABELS[mode];
        document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
        updateDynamicCode();
        const r = mainStage.getBoundingClientRect();
        mainEngine.spawnBurst(r.width * 0.5, r.height * 0.45, true);
        playKoto();
      }
      document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

      // Palette Pills
      document.querySelectorAll('[data-palette]').forEach(b => {
        b.addEventListener('click', () => {
          state.palette = b.dataset.palette;
          document.querySelectorAll('[data-palette]').forEach(x => x.classList.toggle('active', x === b));
          updateDynamicCode();
          playPop();
        });
      });

      // Sliders
      document.getElementById('sl-burst').addEventListener('input', (e) => {
        state.burstCount = Number(e.target.value);
        document.getElementById('val-burst').textContent = state.burstCount;
        updateDynamicCode();
      });
      document.getElementById('sl-drift').addEventListener('input', (e) => {
        state.kazeDrift = Number(e.target.value);
        document.getElementById('val-drift').textContent = state.kazeDrift.toFixed(1) + 'x';
        updateDynamicCode();
      });
      document.getElementById('sl-scale').addEventListener('input', (e) => {
        state.particleScale = Number(e.target.value);
        document.getElementById('val-scale').textContent = state.particleScale.toFixed(1) + 'x';
        updateDynamicCode();
      });

      // Toggles
      document.getElementById('toggle-rings').addEventListener('click', function () {
        state.enablePopRings = !state.enablePopRings;
        this.classList.toggle('active', state.enablePopRings);
        updateDynamicCode();
      });
      document.getElementById('toggle-pattern').addEventListener('click', function () {
        state.enableSeigaiha = !state.enableSeigaiha;
        this.classList.toggle('active', state.enableSeigaiha);
        document.getElementById('stage-pattern').classList.toggle('off', !state.enableSeigaiha);
      });

      // Navbar SFX & Theme Toggles
      document.getElementById('sfx-toggle').addEventListener('click', function () {
        state.enableSound = !state.enableSound;
        this.classList.toggle('active', state.enableSound);
        updateDynamicCode();
        if (state.enableSound) playKoto();
      });

      const themeBtn = document.getElementById('theme-toggle');
      themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', state.theme);
        themeBtn.textContent = state.theme === 'dark' ? '☀ Washi' : '☾ Kyoto';
        updateDynamicCode();
      });

      /* ---------------------------------------------------------------------
         8. INSTALLATION & USAGE DOC TABS
      --------------------------------------------------------------------- */
      const INSTALL_CMDS = {
        npm: 'npm install @ukiyo-ui/kinetic-input',
        pnpm: 'pnpm add @ukiyo-ui/kinetic-input',
        yarn: 'yarn add @ukiyo-ui/kinetic-input',
        bun: 'bun add @ukiyo-ui/kinetic-input',
        cdn: '<script type="module" src="https://unpkg.com/@ukiyo-ui/kinetic-input@2.1.0/dist/ukiyo.min.js"><\/script>'
      };
      const installPre = document.getElementById('install-pre');
      document.querySelectorAll('[data-install]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-install]').forEach(b => b.classList.toggle('active', b === btn));
          installPre.textContent = INSTALL_CMDS[btn.dataset.install];
        });
      });
      document.getElementById('copy-install-btn').addEventListener('click', () => copyText(installPre.textContent));

      const USAGE_SNIPPETS = {
        react: `import { UkiyoInput } from '@ukiyo-ui/kinetic-input';

export default function App() {
  return (
    <UkiyoInput
      mode="hanabi"
      palette="kyoto"
      enableSound
      placeholder="Compose your message..."
      onSealSubmit={(value) => console.log('Sealed:', value)}
    />
  );
}`,
        tailwind: `<div className="max-w-lg mx-auto p-6 rounded-2xl bg-[#14131B] border border-[#282536]">
  <UkiyoInput
    mode="sakura"
    palette="kintsugi"
    burstCount={8}
    kazeDrift={1.2}
    className="w-full rounded-xl bg-[#0C0B10] px-4 py-3 text-[#F5F0E6]"
  />
</div>`,
        vanilla: `<div class="ukiyo-stage" style="position:relative; height:240px;">
  <canvas id="ukiyo-canvas"></canvas>
  <input id="ukiyo-input" placeholder="Type in Japanese craft..." />
</div>
<script type="module">
  import { attachUkiyoInput } from 'https://unpkg.com/@ukiyo-ui/kinetic-input';
  attachUkiyoInput('#ukiyo-input', { mode: 'sumi', palette: 'kyoto' });
<\/script>`
      };
      const usagePre = document.getElementById('usage-pre');
      usagePre.textContent = USAGE_SNIPPETS.react;
      document.querySelectorAll('[data-usage]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-usage]').forEach(b => b.classList.toggle('active', b === btn));
          usagePre.textContent = USAGE_SNIPPETS[btn.dataset.usage];
        });
      });
      document.getElementById('copy-usage-btn').addEventListener('click', () => copyText(usagePre.textContent));

      /* ---------------------------------------------------------------------
         9. TWO INDEPENDENT LIVE MINI VARIANT BOXES
      --------------------------------------------------------------------- */
      // Variant A: Haiku & Ink Journal
      const haikuStage = document.getElementById('haiku-stage');
      const haikuCanvas = document.getElementById('haiku-canvas');
      const haikuInput = document.getElementById('haiku-input');
      const haikuHanko = document.getElementById('haiku-hanko');
      const haikuCount = document.getElementById('haiku-count');

      const haikuEngine = new UkiyoParticleEngine(haikuCanvas, haikuStage, () => ({
        mode: 'sumi',
        palette: 'kyoto',
        burstCount: 4,
        kazeDrift: 0.9,
        particleScale: 0.95,
        enablePopRings: true
      }));

      haikuInput.addEventListener('input', () => {
        haikuCount.textContent = `${haikuInput.value.length} chars • Sumi & Sakura`;
        const pos = getCaretCoords(haikuInput, haikuStage);
        haikuEngine.spawnBurst(pos.x, pos.y, false, Math.random() < 0.45 ? 'sakura' : 'sumi');
        playKoto();
      });

      document.getElementById('haiku-stamp-btn').addEventListener('click', () => {
        const r = haikuStage.getBoundingClientRect();
        haikuEngine.spawnBurst(r.width * 0.5, r.height * 0.45, true, 'sumi');
        triggerHankoStamp(haikuHanko);
        playTempleBell();
        showToast('Haiku Stamped 印');
      });

      // Variant B: Matsuri Command Search
      const searchStage = document.getElementById('search-stage');
      const searchCanvas = document.getElementById('search-canvas');
      const searchInput = document.getElementById('search-input');

      const searchEngine = new UkiyoParticleEngine(searchCanvas, searchStage, () => ({
        mode: 'hanabi',
        palette: 'matsuri',
        burstCount: 5,
        kazeDrift: 1.1,
        particleScale: 0.9,
        enablePopRings: true
      }));

      searchInput.addEventListener('input', () => {
        const pos = getCaretCoords(searchInput, searchStage);
        searchEngine.spawnBurst(pos.x, pos.y, false, 'hanabi');
        playKoto();
      });

      let chipTimer = null;
      document.querySelectorAll('[data-chip]').forEach(chip => {
        chip.addEventListener('click', () => {
          clearInterval(chipTimer);
          const phrase = chip.dataset.chip;
          searchInput.value = '';
          searchInput.focus();
          let idx = 0;
          chipTimer = setInterval(() => {
            if (idx >= phrase.length) { clearInterval(chipTimer); return; }
            searchInput.value += phrase[idx++];
            const pos = getCaretCoords(searchInput, searchStage);
            searchEngine.spawnBurst(pos.x, pos.y, false, 'hanabi');
            playKoto();
          }, 75);
        });
      });

      // Variant Code Modal
      const VARIANT_CODE = {
        haiku: `<UkiyoTextarea
  mode="sumi"
  secondaryMode="sakura"
  palette="kyoto"
  showHankoStamp
  placeholder="Write a Haiku..."
  onStampSubmit={(text) => saveHaiku(text)}
/>`,
        matsuri: `<UkiyoSearch
  mode="hanabi"
  palette="matsuri"
  quickChips={['桜 Sakura', '花火 Hanabi', '折り紙 Origami', '浮世絵 Ukiyo-e']}
  placeholder="Search Kyoto archives..."
/>`
      };
      const varModal = document.getElementById('variant-modal');
      const varPre = document.getElementById('variant-modal-pre');
      const varTitle = document.getElementById('variant-modal-title');

      document.querySelectorAll('[data-variant-code]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.variantCode;
          varTitle.textContent = key === 'haiku' ? 'Haiku & Ink Journal — Code' : 'Matsuri Command Search — Code';
          varPre.textContent = VARIANT_CODE[key];
          varModal.classList.add('open');
        });
      });
      document.getElementById('close-variant-modal').addEventListener('click', () => varModal.classList.remove('open'));
      document.getElementById('copy-variant-modal-btn').addEventListener('click', () => copyText(varPre.textContent));
      varModal.addEventListener('click', (e) => { if (e.target === varModal) varModal.classList.remove('open'); });

      /* ---------------------------------------------------------------------
         10. ⌘K COMMAND PALETTE MODAL
      --------------------------------------------------------------------- */
      const cmdModal = document.getElementById('cmd-modal');
      const cmdSearch = document.getElementById('cmd-search');
      const cmdList = document.getElementById('cmd-list');

      const CMD_ITEMS = [
        { label: 'Jump to Playground', tag: 'Section', run: () => location.hash = '#playground' },
        { label: 'Jump to Installation', tag: 'Section', run: () => location.hash = '#installation' },
        { label: 'Jump to Usage & Snippets', tag: 'Section', run: () => location.hash = '#usage' },
        { label: 'Jump to Props API', tag: 'Section', run: () => location.hash = '#props-api' },
        { label: 'Jump to Live Variants', tag: 'Section', run: () => location.hash = '#variants' },
        { label: 'Mode: 花火 Hanabi Pops', tag: 'Mode', run: () => setMode('hanabi') },
        { label: 'Mode: 桜 Sakura & Kaze', tag: 'Mode', run: () => setMode('sakura') },
        { label: 'Mode: 墨 Sumi Ink & Hanko', tag: 'Mode', run: () => setMode('sumi') },
        { label: 'Mode: 鶴 Origami Cranes', tag: 'Mode', run: () => setMode('origami') },
        { label: 'Mode: 祭 Matsuri & Koi', tag: 'Mode', run: () => setMode('matsuri') },
        { label: 'Mode: 波 Ukiyo Kanji & Waves', tag: 'Mode', run: () => setMode('ukiyo') },
        { label: 'Copy Current React / TSX Code', tag: 'Copy', run: () => copyText(reactPre.textContent) },
        { label: 'Copy npm Install Command', tag: 'Copy', run: () => copyText(INSTALL_CMDS.npm) }
      ];

      function renderCmd(filter = '') {
        const q = filter.toLowerCase();
        cmdList.innerHTML = '';
        CMD_ITEMS.filter(it => it.label.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q)).forEach(it => {
          const btn = document.createElement('button');
          btn.className = 'cmd-item';
          btn.innerHTML = `<span>${it.label}</span><span class="cmd-tag">${it.tag}</span>`;
          btn.addEventListener('click', () => {
            it.run();
            cmdModal.classList.remove('open');
          });
          cmdList.appendChild(btn);
        });
      }

      function openCmd() {
        cmdModal.classList.add('open');
        cmdSearch.value = '';
        renderCmd('');
        setTimeout(() => cmdSearch.focus(), 20);
      }
      document.getElementById('open-cmd').addEventListener('click', openCmd);
      cmdSearch.addEventListener('input', () => renderCmd(cmdSearch.value));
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