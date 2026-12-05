(() => {
      // -------------------------------------------------------------------
      // 1. PALETTES, GLYPHS & CONSTANTS
      // -------------------------------------------------------------------
      const PALETTES = {
        nightcity: { c1: '#fcee0a', c2: '#00f0ff', c3: '#ff003c', light1: '#d97706', light2: '#007c99', light3: '#e1003c' },
        netrunner: { c1: '#39ff14', c2: '#00ff9f', c3: '#b4ffdb', light1: '#15803d', light2: '#047857', light3: '#0f766e' },
        arasaka:   { c1: '#ff003c', c2: '#ff5500', c3: '#e2e8f0', light1: '#e1003c', light2: '#ea580c', light3: '#1e293b' },
        synthwave: { c1: '#ff2a85', c2: '#00f5d4', c3: '#9d4edd', light1: '#db2777', light2: '#0d9488', light3: '#7e22ce' }
      };

      const MODE_NAMES = {
        glitch:  'RGB Glitch',
        matrix:  'Netrunner Matrix',
        circuit: 'Neon Circuit',
        holo:    'Holo Wireframe',
        emp:     'EMP Surge',
        breach:  'Full Breach'
      };

      const MATRIX_CHARS = ['ｱ','ｶ','ｻ','ﾀ','ﾅ','ﾊ','ﾏ','ﾔ','ﾗ','ﾜ','0','1','X','#','$','%','0xFF','A7','E4','9C'];

      function isLight() {
        return document.documentElement.getAttribute('data-theme') === 'light';
      }

      function getPalColors(palKey) {
        const p = PALETTES[palKey] || PALETTES.nightcity;
        return isLight() ? [p.light1, p.light2, p.light3] : [p.c1, p.c2, p.c3];
      }

      // -------------------------------------------------------------------
      // 2. PROCEDURAL WEB AUDIO CYBERPUNK SYNTHESIZER
      // -------------------------------------------------------------------
      let audioEnabled = true;
      let audioCtx = null;

      function getAudio() {
        if (!audioEnabled) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function sfxKeystroke(corruption = 0) {
        const ctx = getAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'square';
          const baseF = 620 + Math.random() * 260 + corruption * 520;
          osc.frequency.setValueAtTime(baseF, now);
          osc.frequency.exponentialRampToValueAtTime(baseF * 1.35, now + 0.028);
          g.gain.setValueAtTime(0.018, now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.04);
        } catch (_) {}
      }

      function sfxSpace() {
        const ctx = getAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(240, now);
          osc.frequency.exponentialRampToValueAtTime(980, now + 0.09);
          g.gain.setValueAtTime(0.022, now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.12);
        } catch (_) {}
      }

      function sfxBackspace() {
        const ctx = getAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(480, now);
          osc.frequency.exponentialRampToValueAtTime(95, now + 0.075);
          g.gain.setValueAtTime(0.022, now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.09);
        } catch (_) {}
      }

      function sfxBreach() {
        const ctx = getAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          // Sub-bass drop
          const sub = ctx.createOscillator();
          const sg = ctx.createGain();
          sub.type = 'sawtooth';
          sub.frequency.setValueAtTime(140, now);
          sub.frequency.exponentialRampToValueAtTime(38, now + 0.26);
          sg.gain.setValueAtTime(0.045, now);
          sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
          sub.connect(sg);
          sg.connect(ctx.destination);
          sub.start(now);
          sub.stop(now + 0.3);

          // High digital chime
          const hi = ctx.createOscillator();
          const hg = ctx.createGain();
          hi.type = 'triangle';
          hi.frequency.setValueAtTime(1174.66, now + 0.04);
          hi.frequency.setValueAtTime(1567.98, now + 0.11);
          hg.gain.setValueAtTime(0.025, now + 0.04);
          hg.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
          hi.connect(hg);
          hg.connect(ctx.destination);
          hi.start(now + 0.04);
          hi.stop(now + 0.28);
        } catch (_) {}
      }

      function sfxClick() {
        const ctx = getAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(920, now);
          osc.frequency.exponentialRampToValueAtTime(340, now + 0.06);
          g.gain.setValueAtTime(0.025, now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.075);
        } catch (_) {}
      }

      // -------------------------------------------------------------------
      // 3. EXACT CARET (X, Y) MIRROR TRACKER
      // -------------------------------------------------------------------
      function getCaretPosition(inputEl, stageEl) {
        const stageRect = stageEl.getBoundingClientRect();
        const inputRect = inputEl.getBoundingClientRect();

        const mirror = document.createElement('div');
        const cs = window.getComputedStyle(inputEl);
        const props = [
          'boxSizing', 'width', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
          'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
          'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'lineHeight',
          'textTransform', 'wordSpacing'
        ];
        mirror.style.position = 'fixed';
        mirror.style.visibility = 'hidden';
        mirror.style.pointerEvents = 'none';
        mirror.style.top = inputRect.top + 'px';
        mirror.style.left = inputRect.left + 'px';
        mirror.style.whiteSpace = 'pre';
        mirror.style.overflow = 'hidden';
        props.forEach(p => { mirror.style[p] = cs[p]; });

        const pos = inputEl.selectionStart ?? inputEl.value.length;
        mirror.textContent = inputEl.value.substring(0, pos);
        const marker = document.createElement('span');
        marker.textContent = '\u200b';
        mirror.appendChild(marker);

        document.body.appendChild(mirror);
        const mRect = marker.getBoundingClientRect();
        document.body.removeChild(mirror);

        const rawX = mRect.left - inputEl.scrollLeft;
        const clampedX = Math.max(inputRect.left + 8, Math.min(inputRect.right - 8, rawX));
        const clampedY = inputRect.top + inputRect.height * 0.5;

        return {
          x: clampedX - stageRect.left,
          y: clampedY - stageRect.top
        };
      }

      // -------------------------------------------------------------------
      // 4. 60FPS CYBERPUNK PARTICLE ENGINE (6 MODES)
      // -------------------------------------------------------------------
      class CyberEngine {
        constructor(stageEl, canvasEl, opts = {}) {
          this.stage = stageEl;
          this.canvas = canvasEl;
          this.ctx = canvasEl.getContext('2d');

          this.mode = opts.mode || 'glitch';
          this.palette = opts.palette || 'nightcity';
          this.density = opts.density ?? 12;
          this.split = opts.split ?? 70; // 0..100
          this.scale = opts.scale ?? 1.0;
          this.maxParticles = opts.maxParticles ?? 220;
          this.onPointer = opts.onPointer || null;

          this.particles = [];
          this.traces = [];
          this.bolts = [];
          this.waves = [];
          this.width = 0;
          this.height = 0;
          this.down = false;

          this.resize();
          this.ro = new ResizeObserver(() => this.resize());
          this.ro.observe(this.stage);

          // Stage pointer interaction
          this.stage.addEventListener('pointerdown', (e) => {
            if (e.target.closest('input, button')) return;
            this.down = true;
            const r = this.stage.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;
            this.emit(x, y, this.density);
            sfxClick();
          });
          this.stage.addEventListener('pointermove', (e) => {
            const r = this.stage.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;
            if (this.onPointer) this.onPointer(Math.round(x), Math.round(y));
            if (this.down && !e.target.closest('input, button')) {
              this.emit(x, y, Math.max(3, Math.floor(this.density * 0.35)));
            }
          });
          window.addEventListener('pointerup', () => { this.down = false; });

          this.loop = this.loop.bind(this);
          requestAnimationFrame(this.loop);
        }

        resize() {
          const r = this.stage.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          this.width = r.width;
          this.height = r.height;
          this.canvas.width = Math.floor(this.width * dpr);
          this.canvas.height = Math.floor(this.height * dpr);
          this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        buildBolt(x1, y1, x2, y2, disp = 24, depth = 4) {
          let pts = [{ x: x1, y: y1 }, { x: x2, y: y2 }];
          let d = disp;
          for (let step = 0; step < depth; step++) {
            const next = [pts[0]];
            for (let i = 0; i < pts.length - 1; i++) {
              const a = pts[i], b = pts[i + 1];
              next.push({
                x: (a.x + b.x) * 0.5 + (Math.random() - 0.5) * d,
                y: (a.y + b.y) * 0.5 + (Math.random() - 0.5) * d
              }, b);
            }
            pts = next;
            d *= 0.55;
          }
          return pts;
        }

        spawnCircuit(x, y) {
          if (this.traces.length > 48) this.traces.shift();
          const dirs = [0, 45, 90, 135, 180, 225, 270, 315];
          const rad = (dirs[Math.floor(Math.random() * dirs.length)] * Math.PI) / 180;
          this.traces.push({
            pts: [{ x, y }],
            x, y,
            angle: rad,
            speed: (3.2 + Math.random() * 2.2) * this.scale,
            steps: 0,
            maxSteps: 14 + Math.floor(Math.random() * 14),
            life: 0,
            maxLife: 46 + Math.floor(Math.random() * 20),
            colorIdx: Math.floor(Math.random() * 3)
          });
        }

        spawnEMP(x, y, boost = 1) {
          const ang = Math.random() * Math.PI * 2;
          const dist = (55 + Math.random() * 95) * this.scale * boost;
          const tx = Math.max(8, Math.min(this.width - 8, x + Math.cos(ang) * dist));
          const ty = Math.max(8, Math.min(this.height - 8, y + Math.sin(ang) * dist));
          this.bolts.push({
            pts: this.buildBolt(x, y, tx, ty, 24 * this.scale, 4),
            life: 0,
            maxLife: 11 + Math.floor(Math.random() * 6),
            colorIdx: Math.floor(Math.random() * 3)
          });
        }

        emit(x, y, count = this.density, overrideMode = null) {
          const m = overrideMode || this.mode;
          if (m === 'breach') {
            this.emit(x, y, Math.ceil(count * 0.4), 'glitch');
            this.emit(x, y, Math.ceil(count * 0.3), 'matrix');
            this.emit(x, y, Math.ceil(count * 0.2), 'circuit');
            this.emit(x, y, Math.max(1, Math.ceil(count * 0.15)), 'holo');
            return;
          }

          if (m === 'circuit') {
            const n = Math.max(2, Math.round(count * 0.38));
            for (let i = 0; i < n; i++) this.spawnCircuit(x, y);
            return;
          }

          if (m === 'emp') {
            const bCount = Math.max(2, Math.round(count * 0.25));
            for (let i = 0; i < bCount; i++) this.spawnEMP(x, y, 1);
            this.waves.push({ x, y, r: 8, maxR: 72 * this.scale, life: 0, maxLife: 24, type: 'hex' });
            for (let i = 0; i < Math.ceil(count * 0.5); i++) this.pushParticle(x, y, 'emp');
            return;
          }

          for (let i = 0; i < count; i++) {
            this.pushParticle(x, y, m);
          }
        }

        pushParticle(x, y, kind) {
          if (this.particles.length >= this.maxParticles) this.particles.shift();
          const ang = Math.random() * Math.PI * 2;
          const spd = (1.4 + Math.random() * 3.4) * (kind === 'holo' ? 0.65 : 1);

          this.particles.push({
            x, y,
            vx: Math.cos(ang) * spd,
            vy: kind === 'matrix' ? (Math.random() * 1.4 - 0.8) : Math.sin(ang) * spd,
            kind,
            size: (kind === 'holo' ? (10 + Math.random() * 10) : (3 + Math.random() * 5)) * this.scale,
            w: (8 + Math.random() * 24) * this.scale,
            h: (2 + Math.random() * 5) * this.scale,
            life: 0,
            maxLife: kind === 'matrix' ? (38 + Math.random() * 24) : (24 + Math.random() * 22),
            colorIdx: Math.floor(Math.random() * 3),
            glyph: MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)],
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 0.12,
            shape: Math.floor(Math.random() * 3) // 0: cube, 1: reticle, 2: diamond
          });
        }

        // Spacebar: Horizontal RGB Scanline Tear
        scanlineTear(y) {
          this.waves.push({ x: 0, y, r: 0, maxR: this.width, life: 0, maxLife: 18, type: 'tear' });
        }

        // Backspace: Red-Shift Pixel Shred Implosion
        implodeAt(x, y) {
          this.waves.push({ x, y, r: 75 * this.scale, maxR: 75 * this.scale, life: 0, maxLife: 16, type: 'implode' });
          for (const p of this.particles) {
            const dx = x - p.x;
            const dy = y - p.y;
            const d = Math.hypot(dx, dy);
            if (d < 190 && d > 4) {
              const pull = (1 - d / 190) * 4.6;
              p.vx += (dx / d) * pull;
              p.vy += (dy / d) * pull;
            }
          }
        }

        // Enter: SYSTEM BREACH Overload Burst
        breachBurst(y) {
          const cx = this.width * 0.5;
          this.waves.push({ x: cx, y, r: 10, maxR: Math.max(this.width, this.height) * 0.52, life: 0, maxLife: 28, type: 'breach' });
          for (let i = 0; i < 5; i++) {
            const px = this.width * (0.2 + i * 0.15);
            this.emit(px, y, Math.max(6, Math.round(this.density * 0.65)), 'breach');
          }
        }

        drawHexagon(ctx, x, y, r) {
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i - Math.PI / 6;
            const px = x + Math.cos(a) * r;
            const py = y + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }

        loop() {
          const ctx = this.ctx;
          const cols = getPalColors(this.palette);
          const light = isLight();
          const splitPx = (this.split / 100) * 5.5;

          ctx.clearRect(0, 0, this.width, this.height);

          // 1. Waves (Scanline Tear, Hex EMP, Implode, Breach Shockwave)
          for (let i = this.waves.length - 1; i >= 0; i--) {
            const w = this.waves[i];
            w.life++;
            const t = w.life / w.maxLife;
            if (t >= 1) { this.waves.splice(i, 1); continue; }
            const alpha = 1 - t;

            ctx.save();
            ctx.globalAlpha = alpha;
            if (w.type === 'tear') {
              const bandH = (4 + (1 - t) * 10) * this.scale;
              ctx.fillStyle = cols[2];
              ctx.fillRect(0, w.y - bandH - 2, this.width, 2);
              ctx.fillStyle = cols[1];
              ctx.fillRect(0, w.y + bandH, this.width, 2);
              ctx.fillStyle = cols[0];
              ctx.globalAlpha = alpha * 0.25;
              ctx.fillRect(0, w.y - bandH * 0.5, this.width, bandH);
            } else if (w.type === 'hex') {
              ctx.strokeStyle = cols[1];
              ctx.lineWidth = 2 * this.scale;
              this.drawHexagon(ctx, w.x, w.y, 8 + (w.maxR - 8) * (1 - Math.pow(1 - t, 3)));
            } else if (w.type === 'implode') {
              ctx.strokeStyle = cols[2];
              ctx.lineWidth = 2 * this.scale;
              ctx.beginPath();
              ctx.arc(w.x, w.y, Math.max(2, w.maxR * (1 - t)), 0, Math.PI * 2);
              ctx.stroke();
            } else if (w.type === 'breach') {
              const r = 10 + (w.maxR - 10) * (1 - Math.pow(1 - t, 3));
              ctx.lineWidth = 2.5 * this.scale;
              ctx.strokeStyle = cols[2];
              ctx.beginPath(); ctx.arc(w.x - splitPx, w.y, r, 0, Math.PI * 2); ctx.stroke();
              ctx.strokeStyle = cols[1];
              ctx.beginPath(); ctx.arc(w.x + splitPx, w.y, r, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.restore();
          }

          // 2. Neon Circuit PCB Traces
          for (let i = this.traces.length - 1; i >= 0; i--) {
            const tr = this.traces[i];
            tr.life++;
            if (tr.life >= tr.maxLife) { this.traces.splice(i, 1); continue; }

            if (tr.steps < tr.maxSteps) {
              tr.steps++;
              if (tr.steps % 4 === 0 && Math.random() < 0.6) {
                tr.angle += (Math.random() < 0.5 ? 1 : -1) * (Math.PI / 4);
              }
              tr.x = Math.max(6, Math.min(this.width - 6, tr.x + Math.cos(tr.angle) * tr.speed));
              tr.y = Math.max(6, Math.min(this.height - 6, tr.y + Math.sin(tr.angle) * tr.speed));
              tr.pts.push({ x: tr.x, y: tr.y });
            }

            const alpha = 1 - tr.life / tr.maxLife;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = cols[tr.colorIdx];
            ctx.lineWidth = 1.8 * this.scale;
            ctx.beginPath();
            ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
            for (let k = 1; k < tr.pts.length; k++) ctx.lineTo(tr.pts[k].x, tr.pts[k].y);
            ctx.stroke();

            // Pulsing terminal solder node
            const last = tr.pts[tr.pts.length - 1];
            ctx.beginPath();
            ctx.arc(last.x, last.y, 3 * this.scale, 0, Math.PI * 2);
            ctx.fillStyle = light ? cols[tr.colorIdx] : '#ffffff';
            ctx.fill();
            ctx.restore();
          }

          // 3. EMP Lightning Bolts
          for (let i = this.bolts.length - 1; i >= 0; i--) {
            const b = this.bolts[i];
            b.life++;
            const t = b.life / b.maxLife;
            if (t >= 1) { this.bolts.splice(i, 1); continue; }

            ctx.save();
            ctx.globalAlpha = 1 - t;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.strokeStyle = cols[b.colorIdx];
            ctx.shadowColor = cols[b.colorIdx];
            ctx.shadowBlur = light ? 4 : 12;
            ctx.lineWidth = 2.4 * this.scale;
            ctx.beginPath();
            ctx.moveTo(b.pts[0].x, b.pts[0].y);
            for (let k = 1; k < b.pts.length; k++) ctx.lineTo(b.pts[k].x, b.pts[k].y);
            ctx.stroke();
            ctx.restore();
          }

          // 4. Particles (RGB Glitch, Netrunner Matrix, Holo Wireframe, EMP Motes)
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life++;
            const t = p.life / p.maxLife;
            if (t >= 1) { this.particles.splice(i, 1); continue; }

            // Physics per mode
            if (p.kind === 'matrix') {
              p.vy += 0.14;
              p.vx *= 0.94;
              if (p.life % 5 === 0) {
                p.glyph = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
              }
            } else if (p.kind === 'glitch') {
              p.vx *= 0.91;
              p.vy *= 0.91;
              if (p.life % 3 === 0 && this.split > 15) {
                p.x += (Math.random() - 0.5) * (splitPx * 2.2);
              }
            } else if (p.kind === 'holo') {
              p.vx *= 0.96;
              p.vy *= 0.96;
              p.rot += p.vrot;
            } else {
              p.vx *= 0.93;
              p.vy *= 0.93;
            }

            p.x += p.vx;
            p.y += p.vy;

            ctx.save();
            ctx.globalAlpha = 1 - t;

            if (p.kind === 'glitch') {
              // Chromatic-aberration ghost layers
              if (splitPx > 0.4) {
                ctx.fillStyle = cols[2];
                ctx.fillRect(p.x - splitPx, p.y, p.w, p.h);
                ctx.fillStyle = cols[1];
                ctx.fillRect(p.x + splitPx, p.y, p.w, p.h);
              }
              ctx.fillStyle = cols[p.colorIdx];
              ctx.fillRect(p.x, p.y, p.w, p.h);
            } else if (p.kind === 'matrix') {
              const fs = Math.round(11 * this.scale);
              ctx.font = `700 ${fs}px "JetBrains Mono", monospace`;
              // Fading trail ghost
              ctx.globalAlpha = (1 - t) * 0.38;
              ctx.fillStyle = cols[1];
              ctx.fillText(p.glyph, p.x, p.y - fs * 1.1);
              // Bright leading head
              ctx.globalAlpha = 1 - t;
              ctx.fillStyle = t < 0.25 && !light ? '#ffffff' : cols[0];
              ctx.fillText(p.glyph, p.x, p.y);
            } else if (p.kind === 'holo') {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              ctx.strokeStyle = cols[p.colorIdx];
              ctx.lineWidth = 1.5 * this.scale;
              const s = p.size * (1 - t * 0.35);
              if (p.shape === 0) {
                // 3D-style projected double-square cyber cube
                const off = s * 0.35;
                ctx.strokeRect(-s / 2, -s / 2, s, s);
                ctx.strokeRect(-s / 2 + off, -s / 2 - off, s, s);
              } else if (p.shape === 1) {
                // HUD Target Reticle
                ctx.beginPath();
                ctx.arc(0, 0, s * 0.55, 0, Math.PI * 2);
                ctx.moveTo(-s * 0.8, 0); ctx.lineTo(-s * 0.3, 0);
                ctx.moveTo(s * 0.3, 0); ctx.lineTo(s * 0.8, 0);
                ctx.moveTo(0, -s * 0.8); ctx.lineTo(0, -s * 0.3);
                ctx.moveTo(0, s * 0.3); ctx.lineTo(0, s * 0.8);
                ctx.stroke();
              } else {
                // Diamond bracket
                ctx.beginPath();
                ctx.moveTo(0, -s * 0.7);
                ctx.lineTo(s * 0.7, 0);
                ctx.lineTo(0, s * 0.7);
                ctx.lineTo(-s * 0.7, 0);
                ctx.closePath();
                ctx.stroke();
              }
            } else {
              // EMP static mote
              ctx.fillStyle = cols[p.colorIdx];
              ctx.fillRect(p.x, p.y, p.size * 0.7, p.size * 0.7);
            }
            ctx.restore();
          }

          requestAnimationFrame(this.loop);
        }
      }

      // -------------------------------------------------------------------
      // 5. HERO PLAYGROUND WIRING & TELEMETRY
      // -------------------------------------------------------------------
      const heroStage = document.getElementById('hero-stage');
      const heroCanvas = document.getElementById('hero-canvas');
      const heroInput = document.getElementById('hero-input');
      const heroShell = document.getElementById('hero-shell');
      const heroGlow = document.getElementById('hero-glow');
      const crtOverlay = document.getElementById('crt-overlay');
      const hudCoords = document.getElementById('hud-coords');
      const hudWpm = document.getElementById('hud-wpm');
      const hudCorrText = document.getElementById('hud-corr-text');
      const hudCorrFill = document.getElementById('hud-corr-fill');
      const hudChars = document.getElementById('hud-chars');
      const hudModeChip = document.getElementById('hud-mode-chip');
      const breachOutput = document.getElementById('breach-output');
      const dynamicCodeEl = document.getElementById('dynamic-code');

      let scanlinesOn = true;
      let hudShakeOn = true;
      let keyTimestamps = [];
      let corruption = 0;

      const heroEngine = new CyberEngine(heroStage, heroCanvas, {
        mode: 'glitch',
        palette: 'nightcity',
        density: 12,
        split: 70,
        scale: 1.0,
        onPointer: (x, y) => {
          hudCoords.textContent = `X:${String(x).padStart(3, '0')} Y:${String(y).padStart(3, '0')}`;
        }
      });

      // Live WPM & Corruption decay
      setInterval(() => {
        const now = Date.now();
        keyTimestamps = keyTimestamps.filter(ts => now - ts < 4000);
        hudWpm.textContent = Math.round((keyTimestamps.length / 5) * 15);

        corruption = Math.max(0, corruption - 0.028);
        const pct = Math.round(corruption * 100);
        hudCorrText.textContent = pct >= 95 ? 'OVERCLOCK' : `${pct}%`;
        hudCorrFill.style.width = `${pct}%`;
        heroGlow.style.opacity = (0.35 + corruption * 0.55).toFixed(2);
        heroInput.classList.toggle('chromatic-twitch', pct > 55);
      }, 120);

      function triggerBreach(payloadText) {
        const y = heroEngine.height * 0.5;
        heroEngine.breachBurst(y);
        sfxBreach();
        corruption = 1;
        heroShell.classList.add('breach-flash');
        setTimeout(() => heroShell.classList.remove('breach-flash'), 280);
        if (hudShakeOn) {
          heroStage.classList.remove('hud-shake');
          void heroStage.offsetWidth;
          heroStage.classList.add('hud-shake');
        }
        const ts = new Date().toTimeString().slice(0, 8);
        const msg = (payloadText || 'OVERRIDE_PROTOCOL').slice(0, 32);
        breachOutput.textContent = `[${ts}] // SYSTEM_BREACH_CONFIRMED :: "${msg}"`;
        breachOutput.classList.add('show');
      }

      heroInput.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace') {
          const pos = getCaretPosition(heroInput, heroStage);
          heroEngine.implodeAt(pos.x, pos.y);
          sfxBackspace();
        } else if (e.key === ' ') {
          const pos = getCaretPosition(heroInput, heroStage);
          heroEngine.scanlineTear(pos.y);
          heroEngine.emit(pos.x, pos.y, heroEngine.density);
          sfxSpace();
        } else if (e.key === 'Enter') {
          triggerBreach(heroInput.value.trim());
        }
      });

      heroInput.addEventListener('input', (e) => {
        hudChars.textContent = heroInput.value.length;
        if (e.inputType && e.inputType.startsWith('delete')) return;
        keyTimestamps.push(Date.now());
        corruption = Math.min(1, corruption + 0.09);

        if (heroInput.value.slice(-1) !== ' ') {
          const pos = getCaretPosition(heroInput, heroStage);
          hudCoords.textContent = `X:${String(Math.round(pos.x)).padStart(3, '0')} Y:${String(Math.round(pos.y)).padStart(3, '0')}`;
          heroEngine.emit(pos.x, pos.y, heroEngine.density);
          sfxKeystroke(corruption);
        }
      });

      // Header Quick Action Buttons
      document.getElementById('btn-test-burst').addEventListener('click', () => {
        document.getElementById('tab-preview').click();
        heroEngine.emit(heroEngine.width * 0.5, heroEngine.height * 0.5, heroEngine.density + 6);
        sfxClick();
      });
      document.getElementById('btn-breach').addEventListener('click', () => {
        document.getElementById('tab-preview').click();
        triggerBreach(heroInput.value.trim() || 'MANUAL_BREACH_TEST');
      });
      document.getElementById('btn-clear').addEventListener('click', () => {
        heroInput.value = '';
        hudChars.textContent = '0';
        breachOutput.classList.remove('show');
        heroInput.focus();
      });

      // Dynamic React/TypeScript Code Generator
      function updateDynamicCode() {
        dynamicCodeEl.innerHTML = `<code><span class="tok-kw">import</span> { CyberGlitchInput } <span class="tok-kw">from</span> <span class="tok-str">"@cyber-ui/glitch-input"</span>

<span class="tok-kw">export function</span> <span class="tok-fn">CyberDeckField</span>() {
  <span class="tok-kw">return</span> (
    &lt;<span class="tok-tag">CyberGlitchInput</span>
      <span class="tok-attr">mode</span>=<span class="tok-str">"${heroEngine.mode}"</span>
      <span class="tok-attr">palette</span>=<span class="tok-str">"${heroEngine.palette}"</span>
      <span class="tok-attr">density</span>={<span class="tok-num">${heroEngine.density}</span>}
      <span class="tok-attr">chromaticSplit</span>={<span class="tok-num">${heroEngine.split}</span>}
      <span class="tok-attr">scale</span>={<span class="tok-num">${heroEngine.scale.toFixed(1)}</span>}
      <span class="tok-attr">scanlines</span>={<span class="tok-kw">${scanlinesOn}</span>}
      <span class="tok-attr">hudShake</span>={<span class="tok-kw">${hudShakeOn}</span>}
      <span class="tok-attr">sound</span>={<span class="tok-kw">${audioEnabled}</span>}
      <span class="tok-attr">placeholder</span>=<span class="tok-str">"jack_in --override ice_protocol..."</span>
    /&gt;
  )
}</code>`;
      }

      // Mode & Palette Switchers
      function setMode(mode) {
        heroEngine.mode = mode;
        hudModeChip.textContent = MODE_NAMES[mode];
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
        updateDynamicCode();
        heroEngine.emit(heroEngine.width * 0.5, heroEngine.height * 0.5, heroEngine.density);
        sfxClick();
      }

      function setPalette(pal) {
        heroEngine.palette = pal;
        document.documentElement.setAttribute('data-palette', pal);
        document.querySelectorAll('.pal-btn').forEach(b => b.classList.toggle('active', b.dataset.palette === pal));
        updateDynamicCode();
        heroEngine.emit(heroEngine.width * 0.5, heroEngine.height * 0.5, heroEngine.density);
      }

      document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
      document.querySelectorAll('.pal-btn').forEach(b => b.addEventListener('click', () => setPalette(b.dataset.palette)));

      // Sliders
      document.getElementById('sl-density').addEventListener('input', (e) => {
        heroEngine.density = Number(e.target.value);
        document.getElementById('val-density').textContent = `${e.target.value} / key`;
        updateDynamicCode();
      });
      document.getElementById('sl-split').addEventListener('input', (e) => {
        heroEngine.split = Number(e.target.value);
        document.getElementById('val-split').textContent = `${e.target.value}%`;
        updateDynamicCode();
      });
      document.getElementById('sl-scale').addEventListener('input', (e) => {
        heroEngine.scale = Number(e.target.value);
        document.getElementById('val-scale').textContent = `${Number(e.target.value).toFixed(1)}x`;
        updateDynamicCode();
      });

      // Toggles
      document.getElementById('tg-scanlines').addEventListener('change', (e) => {
        scanlinesOn = e.target.checked;
        crtOverlay.classList.toggle('off', !scanlinesOn);
        updateDynamicCode();
      });
      document.getElementById('tg-shake').addEventListener('change', (e) => {
        hudShakeOn = e.target.checked;
        updateDynamicCode();
      });

      function syncAudioUI(on) {
        audioEnabled = on;
        document.getElementById('tg-sound').checked = on;
        document.getElementById('header-sfx-btn').classList.toggle('active', on);
        document.getElementById('header-sfx-text').textContent = on ? 'SFX: ON' : 'SFX: OFF';
        updateDynamicCode();
      }
      document.getElementById('tg-sound').addEventListener('change', (e) => syncAudioUI(e.target.checked));
      document.getElementById('header-sfx-btn').addEventListener('click', () => syncAudioUI(!audioEnabled));

      // -------------------------------------------------------------------
      // 6. LIVE MINI VARIANTS (INDEPENDENT CANVASES & CARET TRACKERS)
      // -------------------------------------------------------------------
      // Variant 1: Netrunner Command Bar (Neon Circuit + RGB Glitch + Typewriter Chips)
      const miniCmdStage = document.getElementById('mini-cmd-stage');
      const miniCmdInput = document.getElementById('mini-cmd-input');
      const miniCmdEngine = new CyberEngine(miniCmdStage, document.getElementById('mini-cmd-canvas'), {
        mode: 'circuit', palette: 'nightcity', density: 8, split: 65, scale: 0.85, maxParticles: 110
      });

      function fireMiniCmdCaret() {
        const pos = getCaretPosition(miniCmdInput, miniCmdStage);
        miniCmdEngine.emit(pos.x, pos.y, 6, 'circuit');
        miniCmdEngine.emit(pos.x, pos.y, 4, 'glitch');
        sfxKeystroke(0.35);
      }

      miniCmdInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        fireMiniCmdCaret();
      });

      let typeTimer = null;
      document.querySelectorAll('.chip-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          clearInterval(typeTimer);
          const text = btn.dataset.type;
          miniCmdInput.value = '';
          miniCmdInput.focus();
          let idx = 0;
          typeTimer = setInterval(() => {
            if (idx >= text.length) {
              clearInterval(typeTimer);
              miniCmdEngine.scanlineTear(miniCmdEngine.height * 0.45);
              return;
            }
            miniCmdInput.value += text[idx++];
            fireMiniCmdCaret();
          }, 42);
        });
      });

      // Variant 2: Encrypted Comms Terminal (Matrix + Holo Wireframe)
      const miniCommsStage = document.getElementById('mini-comms-stage');
      const miniCommsInput = document.getElementById('mini-comms-input');
      const commsLog = document.getElementById('comms-log');
      const miniCommsEngine = new CyberEngine(miniCommsStage, document.getElementById('mini-comms-canvas'), {
        mode: 'matrix', palette: 'netrunner', density: 8, split: 55, scale: 0.85, maxParticles: 110
      });

      miniCommsInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        const pos = getCaretPosition(miniCommsInput, miniCommsStage);
        miniCommsEngine.emit(pos.x, pos.y, 6, 'matrix');
        miniCommsEngine.emit(pos.x, pos.y, 2, 'holo');
        sfxKeystroke(0.2);
      });

      miniCommsInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && miniCommsInput.value.trim()) {
          const raw = miniCommsInput.value.trim();
          const hex = Array.from(raw.slice(0, 6)).map(c => c.charCodeAt(0).toString(16).toUpperCase()).join('');
          const ts = new Date().toTimeString().slice(0, 5);
          const line = document.createElement('div');
          line.className = 'comms-line';
          line.innerHTML = `<span class="ts">[${ts}]</span><span class="enc">0x${hex}</span> → ${raw.replace(/</g, '&lt;')}`;
          commsLog.appendChild(line);
          commsLog.scrollTop = commsLog.scrollHeight;
          miniCommsInput.value = '';
          miniCommsEngine.breachBurst(miniCommsEngine.height * 0.65);
          sfxBreach();
        }
      });

      // -------------------------------------------------------------------
      // 7. TABS, THEME TOGGLE, CLI TABS, COPY & CMD+K MODAL
      // -------------------------------------------------------------------
      const tabPreview = document.getElementById('tab-preview');
      const tabCode = document.getElementById('tab-code');
      const panelPreview = document.getElementById('panel-preview');
      const panelCode = document.getElementById('panel-code');

      tabPreview.addEventListener('click', () => {
        tabPreview.classList.add('active');
        tabCode.classList.remove('active');
        panelPreview.classList.remove('hidden');
        panelCode.classList.remove('active');
      });
      tabCode.addEventListener('click', () => {
        tabCode.classList.add('active');
        tabPreview.classList.remove('active');
        panelPreview.classList.add('hidden');
        panelCode.classList.add('active');
      });

      function toggleTheme() {
        const next = isLight() ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        document.getElementById('svg-sun').style.display = next === 'dark' ? '' : 'none';
        document.getElementById('svg-moon').style.display = next === 'light' ? '' : 'none';
      }
      document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);

      // Install CLI Tabs
      const PM_CMDS = {
        npm:  'npm install @cyber-ui/glitch-input',
        pnpm: 'pnpm add @cyber-ui/glitch-input',
        yarn: 'yarn add @cyber-ui/glitch-input',
        bun:  'bun add @cyber-ui/glitch-input'
      };
      document.querySelectorAll('.pm-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.pm-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          document.getElementById('install-cmd').textContent = PM_CMDS[btn.dataset.pm];
        });
      });

      // Toast & iFrame-Safe Clipboard Copy
      const toastEl = document.getElementById('toast');
      let toastTimer = null;
      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
      }

      document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', () => {
          const el = document.getElementById(btn.dataset.copy);
          if (!el) return;
          const ta = document.createElement('textarea');
          ta.value = el.innerText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (_) {}
          document.body.removeChild(ta);
          const sp = btn.querySelector('span');
          if (sp) {
            const orig = sp.textContent;
            sp.textContent = 'COPIED!';
            setTimeout(() => { sp.textContent = orig; }, 1400);
          }
          showToast('COPIED TO CLIPBOARD');
        });
      });

      // Cmd/Ctrl+K Modal
      const cmdModal = document.getElementById('cmd-modal');
      const cmdSearch = document.getElementById('cmd-search-input');
      const openCmd = () => {
        cmdModal.classList.add('open');
        cmdSearch.value = '';
        cmdSearch.focus();
        document.querySelectorAll('.cmd-item').forEach(i => { i.style.display = 'flex'; });
      };
      const closeCmd = () => cmdModal.classList.remove('open');

      document.getElementById('open-cmd-btn').addEventListener('click', openCmd);
      cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmd(); });
      window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          openCmd();
        } else if (e.key === 'Escape') {
          closeCmd();
        }
      });
      cmdSearch.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        document.querySelectorAll('.cmd-item').forEach(item => {
          item.style.display = item.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
        });
      });
      document.querySelectorAll('.cmd-item').forEach(item => {
        item.addEventListener('click', () => {
          closeCmd();
          if (item.dataset.cmdMode) {
            setMode(item.dataset.cmdMode);
            document.getElementById('preview').scrollIntoView({ behavior: 'smooth' });
          } else if (item.dataset.cmdPal) {
            setPalette(item.dataset.cmdPal);
            document.getElementById('preview').scrollIntoView({ behavior: 'smooth' });
          } else if (item.dataset.cmdAction === 'theme') {
            toggleTheme();
          } else if (item.dataset.cmdAction === 'sound') {
            syncAudioUI(!audioEnabled);
          } else if (item.dataset.cmdJump) {
            const target = document.querySelector(item.dataset.cmdJump);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });

      // Init dynamic code & welcome glitch burst
      updateDynamicCode();
      window.addEventListener('load', () => {
        setTimeout(() => heroEngine.emit(heroEngine.width * 0.5, heroEngine.height * 0.5, 14), 260);
      });
    })();