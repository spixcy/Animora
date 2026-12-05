(() => {
      // -------------------------------------------------------------------
      // 1. PALETTES & MODE DEFINITIONS
      // -------------------------------------------------------------------
      const PALETTES = {
        ember:  { name: 'Forge Ember',   core: '#fffbeb', primary: '#fbbf24', mid: '#f97316', cool: '#dc2626', darkEdge: '#7c2d12' },
        cyan:   { name: 'Arc Cyan',      core: '#f0f9ff', primary: '#38bdf8', mid: '#06b6d4', cool: '#0284c7', darkEdge: '#164e63' },
        violet: { name: 'Plasma Violet', core: '#fdf4ff', primary: '#e879f9', mid: '#a855f7', cool: '#7e22ce', darkEdge: '#4c1d95' },
        matrix: { name: 'Acid Matrix',   core: '#f7fee7', primary: '#a3e635', mid: '#22c55e', cool: '#15803d', darkEdge: '#14532d' }
      };

      const MODE_LABELS = {
        sparks: 'Molten Sparks',
        tesla:  'Tesla Arcs',
        glitch: 'Cyber Glitch',
        sonic:  'Sonic Pulse'
      };

      const GLITCH_GLYPHS = ['0', '1', '+', '⚡', '#', '/', 'x', '0x'];

      function isLightTheme() {
        return document.documentElement.getAttribute('data-theme') === 'light';
      }

      // -------------------------------------------------------------------
      // 2. PROCEDURAL WEB AUDIO SYNTHESIZER (Zero Dependencies)
      // -------------------------------------------------------------------
      let globalSound = true;
      let audioCtx = null;

      function ensureAudio() {
        if (!globalSound) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function playModeSFX(mode, chargeBoost = 0) {
        const ctx = ensureAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const gain = ctx.createGain();
          gain.connect(ctx.destination);

          if (mode === 'sparks') {
            // Crisp metallic forge clink
            const osc = ctx.createOscillator();
            osc.type = 'triangle';
            const f = 1400 + Math.random() * 900 + chargeBoost * 500;
            osc.frequency.setValueAtTime(f, now);
            osc.frequency.exponentialRampToValueAtTime(f * 0.45, now + 0.055);
            gain.gain.setValueAtTime(0.028, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
            osc.connect(gain);
            osc.start(now);
            osc.stop(now + 0.065);
          } else if (mode === 'tesla') {
            // Crackling electric snap (short filtered sawtooth + noise-like chirp)
            const osc = ctx.createOscillator();
            osc.type = 'sawtooth';
            const f = 520 + Math.random() * 1200;
            osc.frequency.setValueAtTime(f, now);
            osc.frequency.exponentialRampToValueAtTime(140, now + 0.045);
            gain.gain.setValueAtTime(0.022, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
            osc.connect(gain);
            osc.start(now);
            osc.stop(now + 0.055);
          } else if (mode === 'glitch') {
            // Retro digital synth blip
            const osc = ctx.createOscillator();
            osc.type = 'square';
            const steps = [440, 587, 659, 880, 1174];
            const f = steps[Math.floor(Math.random() * steps.length)];
            osc.frequency.setValueAtTime(f, now);
            osc.frequency.setValueAtTime(f * 1.25, now + 0.02);
            gain.gain.setValueAtTime(0.016, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
            osc.connect(gain);
            osc.start(now);
            osc.stop(now + 0.055);
          } else {
            // Sonic Pulse harmonic ping
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            const scale = [392, 493.88, 587.33, 659.25, 783.99, 987.77];
            const f = scale[Math.floor(Math.random() * scale.length)];
            osc.frequency.setValueAtTime(f, now);
            gain.gain.setValueAtTime(0.032, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
            osc.connect(gain);
            osc.start(now);
            osc.stop(now + 0.17);
          }
        } catch (_) {}
      }

      function playDischargeSFX() {
        const ctx = ensureAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.exponentialRampToValueAtTime(660, now + 0.14);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.24);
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
      // 4. KINETIC PARTICLE ENGINE (60fps High-DPI Canvas)
      // -------------------------------------------------------------------
      class VoltEngine {
        constructor(stageEl, canvasEl, opts = {}) {
          this.stage = stageEl;
          this.canvas = canvasEl;
          this.ctx = canvasEl.getContext('2d');

          this.mode = opts.mode || 'sparks';
          this.palette = opts.palette || 'ember';
          this.burstCount = opts.burstCount ?? 9;
          this.gravity = opts.gravity ?? 0.65;
          this.scale = opts.scale ?? 1.0;
          this.bounce = opts.bounce ?? true;
          this.wpmOverdrive = opts.wpmOverdrive ?? true;
          this.maxParticles = opts.maxParticles ?? 220;
          this.onCount = opts.onCount || null;

          this.particles = [];
          this.bolts = [];
          this.rings = [];
          this.bars = [];
          this.charge = 0; // 0 to 1
          this.width = 0;
          this.height = 0;
          this.pointer = { x: -999, y: -999, active: false, down: false };

          this.resize();
          this.ro = new ResizeObserver(() => this.resize());
          this.ro.observe(this.stage);

          // Pointer magnetic field & click/drag to fire
          this.stage.addEventListener('pointermove', (e) => {
            const r = this.stage.getBoundingClientRect();
            this.pointer.x = e.clientX - r.left;
            this.pointer.y = e.clientY - r.top;
            this.pointer.active = true;
            if (this.pointer.down && !e.target.closest('input, button')) {
              this.emit(this.pointer.x, this.pointer.y, Math.max(2, Math.floor(this.burstCount * 0.45)), false);
            }
          });
          this.stage.addEventListener('pointerdown', (e) => {
            if (e.target.closest('input, button')) return;
            const r = this.stage.getBoundingClientRect();
            this.pointer.x = e.clientX - r.left;
            this.pointer.y = e.clientY - r.top;
            this.pointer.down = true;
            this.emit(this.pointer.x, this.pointer.y, this.burstCount, true);
            playModeSFX(this.mode, this.charge);
          });
          window.addEventListener('pointerup', () => { this.pointer.down = false; });
          this.stage.addEventListener('pointerleave', () => { this.pointer.active = false; });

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

        getPal() {
          return PALETTES[this.palette] || PALETTES.ember;
        }

        // Midpoint-displacement jagged lightning generator
        buildBoltPoints(x1, y1, x2, y2, displace = 26, depth = 4) {
          let pts = [{ x: x1, y: y1 }, { x: x2, y: y2 }];
          let disp = displace;
          for (let d = 0; d < depth; d++) {
            const next = [pts[0]];
            for (let i = 0; i < pts.length - 1; i++) {
              const a = pts[i], b = pts[i + 1];
              const mx = (a.x + b.x) * 0.5 + (Math.random() - 0.5) * disp;
              const my = (a.y + b.y) * 0.5 + (Math.random() - 0.5) * disp;
              next.push({ x: mx, y: my }, b);
            }
            pts = next;
            disp *= 0.54;
          }
          return pts;
        }

        spawnBolt(x, y, boost = 1) {
          const angle = Math.random() * Math.PI * 2;
          const dist = (55 + Math.random() * 115) * this.scale * boost;
          const tx = Math.max(10, Math.min(this.width - 10, x + Math.cos(angle) * dist));
          const ty = Math.max(10, Math.min(this.height - 10, y + Math.sin(angle) * dist));
          const mainPts = this.buildBoltPoints(x, y, tx, ty, 28 * this.scale, 4);

          const forks = [];
          const forkCount = boost > 1.2 ? 2 : (Math.random() < 0.65 ? 1 : 0);
          for (let f = 0; f < forkCount; f++) {
            const anchor = mainPts[Math.floor(mainPts.length * (0.35 + Math.random() * 0.35))];
            const fa = angle + (Math.random() - 0.5) * 1.4;
            const fd = dist * (0.35 + Math.random() * 0.35);
            forks.push(this.buildBoltPoints(anchor.x, anchor.y, anchor.x + Math.cos(fa) * fd, anchor.y + Math.sin(fa) * fd, 14 * this.scale, 3));
          }

          this.bolts.push({
            pts: mainPts,
            forks,
            life: 0,
            maxLife: 11 + Math.floor(Math.random() * 7),
            width: (1.8 + Math.random() * 1.4) * this.scale
          });
        }

        emit(x, y, count = this.burstCount, isSurge = false) {
          const overdriveMult = this.wpmOverdrive ? (1 + this.charge * 0.75) : 1;
          const total = Math.min(28, Math.round(count * (isSurge ? 1.55 : 1) * (0.85 + overdriveMult * 0.2)));

          if (isSurge) {
            this.rings.push({ x, y, r: 6, maxR: 85 * this.scale * overdriveMult, life: 0, maxLife: 24, implode: false });
          }

          if (this.mode === 'tesla') {
            const boltNum = isSurge ? 4 : Math.max(1, Math.round((total / 5) * overdriveMult));
            for (let b = 0; b < boltNum; b++) this.spawnBolt(x, y, isSurge ? 1.35 : overdriveMult);
            // Crackling plasma motes
            for (let i = 0; i < Math.ceil(total * 0.65); i++) {
              this.pushParticle(x, y, 'tesla', overdriveMult, isSurge);
            }
          } else if (this.mode === 'sonic') {
            this.rings.push({ x, y, r: 4, maxR: (54 + Math.random() * 36) * this.scale * overdriveMult, life: 0, maxLife: 26, implode: false });
            // Radiating mini equalizer bars
            const barCount = isSurge ? 12 : 7;
            for (let i = 0; i < barCount; i++) {
              const a = (Math.PI * 2 * i) / barCount + Math.random() * 0.2;
              this.bars.push({
                x, y, angle: a,
                dist: 12 * this.scale,
                len: (10 + Math.random() * 20) * this.scale * overdriveMult,
                speed: (1.6 + Math.random() * 1.6) * overdriveMult,
                life: 0, maxLife: 20 + Math.random() * 10
              });
            }
            for (let i = 0; i < Math.ceil(total * 0.6); i++) {
              this.pushParticle(x, y, 'sonic', overdriveMult, isSurge);
            }
          } else {
            for (let i = 0; i < total; i++) {
              this.pushParticle(x, y, this.mode, overdriveMult, isSurge);
            }
          }
        }

        pushParticle(x, y, kind, overdriveMult, isSurge) {
          if (this.particles.length >= this.maxParticles) this.particles.shift();
          const angle = kind === 'sparks'
            ? (-Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.35)
            : (Math.random() * Math.PI * 2);
          const speed = (isSurge ? 3.4 : 2.1) * (0.55 + Math.random() * 1.35) * overdriveMult;

          this.particles.push({
            x, y,
            px: x, py: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - (kind === 'sparks' ? 1.8 : 0),
            kind,
            size: (2.2 + Math.random() * 3.4) * this.scale,
            life: 0,
            maxLife: kind === 'glitch' ? (18 + Math.random() * 18) : (36 + Math.random() * 34),
            bounced: 0,
            glyph: Math.random() < 0.28 ? GLITCH_GLYPHS[Math.floor(Math.random() * GLITCH_GLYPHS.length)] : null,
            phase: Math.random() * Math.PI * 2
          });
        }

        // Backspace Magnetic Implosion
        implodeAt(x, y) {
          this.rings.push({ x, y, r: 68 * this.scale, maxR: 68 * this.scale, life: 0, maxLife: 18, implode: true });
          for (const p of this.particles) {
            const dx = x - p.x;
            const dy = y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 180 && dist > 3) {
              const pull = (1 - dist / 180) * 4.2;
              p.vx += (dx / dist) * pull;
              p.vy += (dy / dist) * pull;
            }
          }
        }

        // Enter Overdrive Discharge across the input bar
        dischargeAcross(y) {
          const steps = 6;
          const startX = this.width * 0.22;
          const endX = this.width * 0.78;
          for (let i = 0; i <= steps; i++) {
            const px = startX + ((endX - startX) * i) / steps;
            this.emit(px, y, Math.max(4, Math.floor(this.burstCount * 0.75)), i === Math.floor(steps / 2));
          }
          playDischargeSFX();
        }

        loop() {
          const ctx = this.ctx;
          const pal = this.getPal();
          const light = isLightTheme();
          ctx.clearRect(0, 0, this.width, this.height);

          // 1. Shockwave / Sonic Rings
          for (let i = this.rings.length - 1; i >= 0; i--) {
            const rg = this.rings[i];
            rg.life++;
            const t = rg.life / rg.maxLife;
            if (t >= 1) { this.rings.splice(i, 1); continue; }
            const curR = rg.implode ? rg.maxR * (1 - t) : 4 + (rg.maxR - 4) * (1 - Math.pow(1 - t, 3));
            ctx.save();
            ctx.beginPath();
            ctx.arc(rg.x, rg.y, Math.max(1, curR), 0, Math.PI * 2);
            ctx.strokeStyle = light ? pal.cool : pal.primary;
            ctx.globalAlpha = (1 - t) * (light ? 0.85 : 0.72);
            ctx.lineWidth = (2.4 * (1 - t) + 0.6) * this.scale;
            ctx.stroke();
            ctx.restore();
          }

          // 2. Sonic Equalizer Bars
          for (let i = this.bars.length - 1; i >= 0; i--) {
            const b = this.bars[i];
            b.life++;
            b.dist += b.speed;
            const t = b.life / b.maxLife;
            if (t >= 1) { this.bars.splice(i, 1); continue; }
            const x1 = b.x + Math.cos(b.angle) * b.dist;
            const y1 = b.y + Math.sin(b.angle) * b.dist;
            const x2 = b.x + Math.cos(b.angle) * (b.dist + b.len * (1 - t * 0.6));
            const y2 = b.y + Math.sin(b.angle) * (b.dist + b.len * (1 - t * 0.6));
            ctx.save();
            ctx.globalAlpha = 1 - t;
            ctx.strokeStyle = light ? pal.mid : pal.primary;
            ctx.lineWidth = 2.4 * this.scale;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            ctx.restore();
          }

          // 3. Tesla Lightning Bolts
          for (let i = this.bolts.length - 1; i >= 0; i--) {
            const b = this.bolts[i];
            b.life++;
            const t = b.life / b.maxLife;
            if (t >= 1) { this.bolts.splice(i, 1); continue; }
            const alpha = 1 - t;

            const drawPath = (pts, w) => {
              ctx.beginPath();
              ctx.moveTo(pts[0].x, pts[0].y);
              for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
              ctx.lineWidth = w;
              ctx.stroke();
            };

            ctx.save();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.globalAlpha = alpha;
            // Outer electric bloom
            ctx.shadowColor = pal.mid;
            ctx.shadowBlur = light ? 8 : 16;
            ctx.strokeStyle = light ? pal.darkEdge : pal.mid;
            drawPath(b.pts, b.width * 2.1);
            b.forks.forEach(f => drawPath(f, b.width * 1.2));
            // Crisp white-hot core
            ctx.shadowBlur = 0;
            ctx.strokeStyle = light ? pal.primary : '#ffffff';
            drawPath(b.pts, Math.max(1, b.width * 0.75));
            b.forks.forEach(f => drawPath(f, Math.max(0.8, b.width * 0.45)));
            ctx.restore();
          }

          // 4. Main Particles (Sparks, Plasma Motes, Glitch Shards, Harmonic Motes)
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life++;
            const t = p.life / p.maxLife;
            if (t >= 1) { this.particles.splice(i, 1); continue; }

            p.px = p.x;
            p.py = p.y;

            // Physics
            if (p.kind === 'sparks') {
              p.vy += 0.26 * this.gravity;
              p.vx *= 0.99;
              p.vy *= 0.99;
            } else if (p.kind === 'glitch') {
              // Snappy step decay
              p.vx *= 0.92;
              p.vy *= 0.92;
              if (p.life % 4 === 0) p.x += (Math.random() - 0.5) * 4;
            } else if (p.kind === 'sonic') {
              p.vx *= 0.96;
              p.vy *= 0.96;
              p.vy += Math.sin(p.life * 0.35 + p.phase) * 0.14;
            } else {
              p.vy += 0.08 * this.gravity;
              p.vx *= 0.95;
              p.vy *= 0.95;
            }

            // Mouse magnetic deflection
            if (this.pointer.active) {
              const dx = p.x - this.pointer.x;
              const dy = p.y - this.pointer.y;
              const d = Math.hypot(dx, dy);
              if (d < 85 && d > 2) {
                const force = (1 - d / 85) * 0.45;
                p.vx += (dx / d) * force;
                p.vy += (dy / d) * force;
              }
            }

            p.x += p.vx;
            p.y += p.vy;

            // Floor & Wall Bounce with Secondary Micro-Sparks
            if (this.bounce) {
              if (p.y > this.height - 3) {
                p.y = this.height - 3;
                p.vy = -Math.abs(p.vy) * 0.56;
                p.vx *= 0.84;
                if (p.kind === 'sparks' && p.bounced === 0 && Math.abs(p.vy) > 1.4 && this.particles.length < this.maxParticles) {
                  p.bounced = 1;
                  for (let s = 0; s < 2; s++) {
                    this.particles.push({
                      x: p.x, y: p.y, px: p.x, py: p.y,
                      vx: (Math.random() - 0.5) * 3.4,
                      vy: -(1.2 + Math.random() * 2.2),
                      kind: 'sparks', size: p.size * 0.55,
                      life: 0, maxLife: 18 + Math.random() * 12,
                      bounced: 1, glyph: null, phase: 0
                    });
                  }
                }
              }
              if (p.x < 3) { p.x = 3; p.vx = Math.abs(p.vx) * 0.7; }
              if (p.x > this.width - 3) { p.x = this.width - 3; p.vx = -Math.abs(p.vx) * 0.7; }
            }

            // Render by Mode
            ctx.save();
            const alpha = 1 - t;
            ctx.globalAlpha = alpha;

            if (p.kind === 'sparks') {
              // Blackbody thermal cooling: core -> primary -> mid -> cool
              const col = t < 0.22 ? (light ? pal.mid : pal.core)
                        : t < 0.52 ? pal.primary
                        : t < 0.82 ? pal.mid
                        : pal.cool;
              const sx = p.x - p.vx * 2.4;
              const sy = p.y - p.vy * 2.4;
              if (light) {
                ctx.strokeStyle = pal.darkEdge;
                ctx.lineWidth = p.size * 0.95;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(sx, sy);
                ctx.lineTo(p.x, p.y);
                ctx.stroke();
              }
              ctx.strokeStyle = col;
              ctx.lineWidth = Math.max(1.2, p.size * 0.65);
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(sx, sy);
              ctx.lineTo(p.x, p.y);
              ctx.stroke();
            } else if (p.kind === 'glitch') {
              if (p.glyph) {
                ctx.font = `600 ${Math.round(9 + p.size * 1.4)}px "JetBrains Mono", monospace`;
                ctx.fillStyle = light ? pal.darkEdge : pal.primary;
                ctx.fillText(p.glyph, p.x, p.y);
              } else {
                const w = p.size * (1.8 + (p.life % 3));
                const h = p.size * 0.95;
                // Chromatic RGB split offset
                ctx.fillStyle = 'rgba(239, 68, 68, 0.75)';
                ctx.fillRect(p.x - 2, p.y, w, h);
                ctx.fillStyle = 'rgba(6, 182, 212, 0.75)';
                ctx.fillRect(p.x + 2, p.y, w, h);
                ctx.fillStyle = light ? pal.darkEdge : pal.core;
                ctx.fillRect(p.x, p.y, w, h);
              }
            } else {
              // Plasma / Harmonic glowing mote
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * 0.75, 0, Math.PI * 2);
              ctx.fillStyle = light ? pal.mid : pal.core;
              ctx.shadowColor = pal.mid;
              ctx.shadowBlur = light ? 4 : 10;
              ctx.fill();
            }
            ctx.restore();
          }

          if (this.onCount) {
            this.onCount(this.particles.length + this.bolts.length + this.rings.length);
          }
          requestAnimationFrame(this.loop);
        }
      }

      // -------------------------------------------------------------------
      // 5. HERO ENGINE, TELEMETRY (WPM + VOLTAGE), & PLAYGROUND CONTROLS
      // -------------------------------------------------------------------
      const heroStage = document.getElementById('hero-stage');
      const heroCanvas = document.getElementById('hero-canvas');
      const heroInput = document.getElementById('hero-input');
      const heroInputWrap = document.getElementById('hero-input-wrap');
      const heroInputShell = document.getElementById('hero-input-shell');
      const heroGlow = document.getElementById('hero-glow');
      const hudModeLabel = document.getElementById('hud-mode-label');
      const hudPcount = document.getElementById('hud-pcount');
      const hudWpm = document.getElementById('hud-wpm');
      const hudChargeLabel = document.getElementById('hud-charge-label');
      const hudChargeFill = document.getElementById('hud-charge-fill');
      const dynamicCodeEl = document.getElementById('dynamic-code');

      let recoilEnabled = true;
      let keyTimestamps = [];
      let chargeLevel = 0;

      const heroEngine = new VoltEngine(heroStage, heroCanvas, {
        mode: 'sparks',
        palette: 'ember',
        burstCount: 9,
        gravity: 0.65,
        scale: 1.0,
        bounce: true,
        wpmOverdrive: true,
        onCount: (n) => { hudPcount.textContent = n; }
      });

      // Live WPM & Voltage decay loop
      setInterval(() => {
        const now = Date.now();
        keyTimestamps = keyTimestamps.filter(ts => now - ts < 4000);
        const wpm = Math.round((keyTimestamps.length / 5) * 15);
        hudWpm.textContent = wpm;

        // Smooth decay when idle
        chargeLevel = Math.max(0, chargeLevel - 0.025);
        heroEngine.charge = chargeLevel;
        const pct = Math.round(chargeLevel * 100);
        hudChargeLabel.textContent = pct >= 98 ? 'OVERDRIVE' : `${pct}%`;
        hudChargeFill.style.width = `${pct}%`;
        heroGlow.style.opacity = (0.38 + chargeLevel * 0.55).toFixed(2);
      }, 120);

      function triggerRecoil() {
        if (!recoilEnabled) return;
        const dx = (Math.random() - 0.5) * 2.2;
        heroInputWrap.style.transform = `translate(${dx}px, 1.5px) scale(0.996)`;
        setTimeout(() => { heroInputWrap.style.transform = ''; }, 70);
      }

      heroInput.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace') {
          const pos = getCaretPosition(heroInput, heroStage);
          heroEngine.implodeAt(pos.x, pos.y);
          triggerRecoil();
        } else if (e.key === ' ') {
          const pos = getCaretPosition(heroInput, heroStage);
          heroEngine.emit(pos.x, pos.y, heroEngine.burstCount, true);
          playDischargeSFX();
          triggerRecoil();
        } else if (e.key === 'Enter') {
          const pos = getCaretPosition(heroInput, heroStage);
          heroEngine.dischargeAcross(pos.y);
          heroInputShell.classList.add('overdrive-flash');
          setTimeout(() => heroInputShell.classList.remove('overdrive-flash'), 260);
        }
      });

      heroInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        keyTimestamps.push(Date.now());
        chargeLevel = Math.min(1, chargeLevel + 0.085);
        heroEngine.charge = chargeLevel;

        if (heroInput.value.slice(-1) !== ' ') {
          const pos = getCaretPosition(heroInput, heroStage);
          heroEngine.emit(pos.x, pos.y, heroEngine.burstCount, false);
          playModeSFX(heroEngine.mode, chargeLevel);
          triggerRecoil();
        }
      });

      document.getElementById('hero-clear-btn').addEventListener('click', () => {
        heroInput.value = '';
        heroInput.focus();
      });

      document.getElementById('discharge-btn').addEventListener('click', () => {
        document.getElementById('tab-preview').click();
        heroEngine.dischargeAcross(heroEngine.height * 0.5);
        chargeLevel = Math.min(1, chargeLevel + 0.45);
        heroInputShell.classList.add('overdrive-flash');
        setTimeout(() => heroInputShell.classList.remove('overdrive-flash'), 260);
      });

      // Dynamic React/TSX Code Generator
      function updateDynamicCode() {
        dynamicCodeEl.innerHTML = `<code><span class="tok-kw">import</span> { KineticSparkInput } <span class="tok-kw">from</span> <span class="tok-str">"@volt-ui/kinetic-input"</span>

<span class="tok-kw">export function</span> <span class="tok-fn">VoltPlayground</span>() {
  <span class="tok-kw">return</span> (
    &lt;<span class="tok-tag">KineticSparkInput</span>
      <span class="tok-attr">mode</span>=<span class="tok-str">"${heroEngine.mode}"</span>
      <span class="tok-attr">palette</span>=<span class="tok-str">"${heroEngine.palette}"</span>
      <span class="tok-attr">burstCount</span>={<span class="tok-num">${heroEngine.burstCount}</span>}
      <span class="tok-attr">gravity</span>={<span class="tok-num">${heroEngine.gravity.toFixed(2)}</span>}
      <span class="tok-attr">scale</span>={<span class="tok-num">${heroEngine.scale.toFixed(1)}</span>}
      <span class="tok-attr">bounce</span>={<span class="tok-kw">${heroEngine.bounce}</span>}
      <span class="tok-attr">wpmOverdrive</span>={<span class="tok-kw">${heroEngine.wpmOverdrive}</span>}
      <span class="tok-attr">recoil</span>={<span class="tok-kw">${recoilEnabled}</span>}
      <span class="tok-attr">sound</span>={<span class="tok-kw">${globalSound}</span>}
      <span class="tok-attr">placeholder</span>=<span class="tok-str">"Type fast to charge the arc..."</span>
    /&gt;
  )
}</code>`;
      }

      // Mode & Palette Switchers
      function setMode(mode) {
        heroEngine.mode = mode;
        hudModeLabel.textContent = MODE_LABELS[mode];
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
        updateDynamicCode();
        heroEngine.emit(heroEngine.width * 0.5, heroEngine.height * 0.5, heroEngine.burstCount, true);
        playModeSFX(mode, 0.5);
      }

      function setPalette(pal) {
        heroEngine.palette = pal;
        document.documentElement.setAttribute('data-palette', pal);
        document.querySelectorAll('.pal-btn').forEach(b => b.classList.toggle('active', b.dataset.palette === pal));
        updateDynamicCode();
        heroEngine.emit(heroEngine.width * 0.5, heroEngine.height * 0.5, heroEngine.burstCount, false);
      }

      document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
      document.querySelectorAll('.pal-btn').forEach(b => b.addEventListener('click', () => setPalette(b.dataset.palette)));

      // Sliders
      document.getElementById('sl-burst').addEventListener('input', (e) => {
        heroEngine.burstCount = Number(e.target.value);
        document.getElementById('val-burst').textContent = `${e.target.value} / key`;
        updateDynamicCode();
      });
      document.getElementById('sl-gravity').addEventListener('input', (e) => {
        heroEngine.gravity = Number(e.target.value) / 100;
        document.getElementById('val-gravity').textContent = `${e.target.value}%`;
        updateDynamicCode();
      });
      document.getElementById('sl-scale').addEventListener('input', (e) => {
        heroEngine.scale = Number(e.target.value);
        document.getElementById('val-scale').textContent = `${Number(e.target.value).toFixed(1)}x`;
        updateDynamicCode();
      });

      // Toggles
      document.getElementById('tg-overdrive').addEventListener('change', (e) => {
        heroEngine.wpmOverdrive = e.target.checked;
        updateDynamicCode();
      });
      document.getElementById('tg-bounce').addEventListener('change', (e) => {
        heroEngine.bounce = e.target.checked;
        updateDynamicCode();
      });
      document.getElementById('tg-recoil').addEventListener('change', (e) => {
        recoilEnabled = e.target.checked;
        updateDynamicCode();
      });

      function syncSoundUI(enabled) {
        globalSound = enabled;
        document.getElementById('tg-sound').checked = enabled;
        document.getElementById('header-sound-btn').classList.toggle('active', enabled);
        document.getElementById('svg-sound-on').style.display = enabled ? '' : 'none';
        document.getElementById('svg-sound-off').style.display = enabled ? 'none' : '';
        updateDynamicCode();
      }
      document.getElementById('tg-sound').addEventListener('change', (e) => syncSoundUI(e.target.checked));
      document.getElementById('header-sound-btn').addEventListener('click', () => syncSoundUI(!globalSound));

      // -------------------------------------------------------------------
      // 6. LIVE MINI VARIANTS (Independent Canvases & Caret Trackers)
      // -------------------------------------------------------------------
      // Variant 1: Command Palette Search (Tesla Arcs + Arc Cyan)
      const miniCmdStage = document.getElementById('mini-cmd-stage');
      const miniCmdInput = document.getElementById('mini-cmd-input');
      const miniCmdEngine = new VoltEngine(miniCmdStage, document.getElementById('mini-cmd-canvas'), {
        mode: 'tesla', palette: 'cyan', burstCount: 6, gravity: 0.2, scale: 0.85, bounce: false, maxParticles: 90
      });
      miniCmdInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        const pos = getCaretPosition(miniCmdInput, miniCmdStage);
        miniCmdEngine.emit(pos.x, pos.y, 6, false);
        playModeSFX('tesla', 0.3);
      });

      // Variant 2: Terminal Commit Input (Molten Sparks + Forge Ember)
      const miniTermStage = document.getElementById('mini-term-stage');
      const miniTermInput = document.getElementById('mini-term-input');
      const miniTermEngine = new VoltEngine(miniTermStage, document.getElementById('mini-term-canvas'), {
        mode: 'sparks', palette: 'ember', burstCount: 8, gravity: 0.72, scale: 0.9, bounce: true, maxParticles: 110
      });
      miniTermInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        const pos = getCaretPosition(miniTermInput, miniTermStage);
        miniTermEngine.emit(pos.x, pos.y, 8, false);
        playModeSFX('sparks', 0.25);
      });
      miniTermInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          miniTermEngine.dischargeAcross(miniTermEngine.height * 0.5);
          showToast('Committed with spark surge!');
        }
      });

      // -------------------------------------------------------------------
      // 7. TABS, INSTALL CLI, COPY, THEME, & CMD+K MODAL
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

      // Theme Toggle
      document.getElementById('theme-toggle-btn').addEventListener('click', () => {
        const next = isLightTheme() ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        document.getElementById('svg-sun').style.display = next === 'dark' ? '' : 'none';
        document.getElementById('svg-moon').style.display = next === 'light' ? '' : 'none';
      });

      // Package Manager CLI Tabs
      const PM_CMDS = {
        npm:  'npm install @volt-ui/kinetic-input',
        pnpm: 'pnpm add @volt-ui/kinetic-input',
        yarn: 'yarn add @volt-ui/kinetic-input',
        bun:  'bun add @volt-ui/kinetic-input'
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

      function copyElementText(elId, btnEl) {
        const el = document.getElementById(elId);
        if (!el) return;
        const ta = document.createElement('textarea');
        ta.value = el.innerText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);

        if (btnEl) {
          const sp = btnEl.querySelector('span');
          if (sp) {
            const orig = sp.textContent;
            sp.textContent = 'Copied!';
            setTimeout(() => { sp.textContent = orig; }, 1500);
          }
        }
        showToast('Copied to clipboard!');
      }

      document.getElementById('copy-dynamic-btn').addEventListener('click', function () {
        copyElementText('dynamic-code', this);
      });
      document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', () => copyElementText(btn.dataset.copy, btn));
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
          } else if (item.dataset.cmdJump) {
            const target = document.querySelector(item.dataset.cmdJump);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });

      // Initialize dynamic code & initial welcome spark bursts
      updateDynamicCode();
      window.addEventListener('load', () => {
        setTimeout(() => heroEngine.emit(heroEngine.width * 0.45, heroEngine.height * 0.48, 12, true), 250);
        setTimeout(() => heroEngine.emit(heroEngine.width * 0.56, heroEngine.height * 0.5, 9, false), 650);
      });
    })();