(() => {
      // ==========================================
      // 1. SEASONAL PALETTES & PROCEDURAL NATURE AUDIO
      // ==========================================
      const SEASONS = {
        emerald: ['#10b981', '#34d399', '#6ee7b7', '#84cc16', '#059669', '#a7f3d0'],
        autumn: ['#dc2626', '#ea580c', '#f59e0b', '#d97706', '#eab308', '#b91c1c'],
        sakura: ['#f9a8d4', '#f472b6', '#fbcfe8', '#fda4af', '#fef3c7', '#fb7185'],
        twilight: ['#fde047', '#2dd4bf', '#10b981', '#99f6e4', '#e2e8f0', '#fbbf24']
      };

      const PENTATONIC_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      let audioEnabled = true;
      let audioCtx = null;

      function getAudioContext() {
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

      // Soft pentatonic bamboo / kalimba chime
      function playBambooChime(pitchMult = 1) {
        const ctx = getAudioContext();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const baseFreq = PENTATONIC_FREQS[Math.floor(Math.random() * PENTATONIC_FREQS.length)] * pitchMult;

          osc.type = 'sine';
          osc.frequency.setValueAtTime(baseFreq, now);
          osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.992, now + 0.16);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.032, now + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.24);
        } catch (_) {}
      }

      // Ultra-soft filtered white noise leaf rustle for wind gusts
      function playLeafRustle() {
        const ctx = getAudioContext();
        if (!ctx) return;
        try {
          const duration = 0.28;
          const bufferSize = Math.floor(ctx.sampleRate * duration);
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * 0.5;
          }

          const noise = ctx.createBufferSource();
          noise.buffer = buffer;

          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(1400, ctx.currentTime);
          filter.frequency.exponentialRampToValueAtTime(650, ctx.currentTime + duration);
          filter.Q.value = 1.4;

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.001, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + duration);

          noise.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          noise.start();
        } catch (_) {}
      }

      function hexToRgba(hex, alpha) {
        const c = hex.replace('#', '');
        const r = parseInt(c.substring(0, 2), 16);
        const g = parseInt(c.substring(2, 4), 16);
        const b = parseInt(c.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }

      // ==========================================
      // 2. EXACT CARET COORDINATE TRACKER (Mirror Div)
      // ==========================================
      function getCaretCoords(inputEl, stageEl) {
        const stageRect = stageEl.getBoundingClientRect();
        const inputRect = inputEl.getBoundingClientRect();

        const mirror = document.createElement('div');
        const style = window.getComputedStyle(inputEl);
        const props = [
          'boxSizing', 'width', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
          'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
          'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'lineHeight',
          'textTransform', 'wordSpacing', 'textIndent'
        ];

        mirror.style.position = 'fixed';
        mirror.style.visibility = 'hidden';
        mirror.style.pointerEvents = 'none';
        mirror.style.top = `${inputRect.top}px`;
        mirror.style.left = `${inputRect.left}px`;
        mirror.style.whiteSpace = inputEl.tagName === 'TEXTAREA' ? 'pre-wrap' : 'pre';
        mirror.style.wordWrap = 'break-word';
        mirror.style.overflow = 'hidden';

        props.forEach((p) => { mirror.style[p] = style[p]; });

        const pos = inputEl.selectionEnd ?? inputEl.value.length;
        mirror.textContent = inputEl.value.substring(0, pos);

        const marker = document.createElement('span');
        marker.textContent = '\u200b';
        mirror.appendChild(marker);

        document.body.appendChild(mirror);
        const mRect = marker.getBoundingClientRect();
        document.body.removeChild(mirror);

        const x = Math.max(14, Math.min(stageRect.width - 14, mRect.left - stageRect.left - inputEl.scrollLeft));
        const y = Math.max(16, Math.min(stageRect.height - 16, mRect.top - stageRect.top - inputEl.scrollTop + (mRect.height || 18) * 0.45));
        return { x, y };
      }

      // ==========================================
      // 3. BOTANICAL HIGH-DPI CANVAS ENGINE
      // ==========================================
      class FoliaCanvasEngine {
        constructor(stageEl, canvasEl, opts = {}) {
          this.stage = stageEl;
          this.canvas = canvasEl;
          this.ctx = canvasEl.getContext('2d');

          this.mode = opts.mode || 'leaves';
          this.season = opts.season || 'emerald';
          this.windForce = opts.windForce ?? 1.2;
          this.burstCount = opts.burstCount ?? 4;
          this.particleScale = opts.particleScale ?? 1.0;
          this.interactiveBreeze = opts.interactiveBreeze ?? true;
          this.maxParticles = opts.maxParticles ?? 140;
          this.onCount = opts.onCount || null;
          this.mixedMode = opts.mixedMode || null; // Optional secondary mode for Field Journal

          this.particles = [];
          this.ripples = [];
          this.width = 0;
          this.height = 0;
          this.mouse = { x: -999, y: -999, vx: 0, vy: 0, active: false };

          this.resize();
          this.ro = new ResizeObserver(() => this.resize());
          this.ro.observe(this.stage);

          // Mouse interactive breeze & click-to-burst
          if (this.interactiveBreeze) {
            this.stage.addEventListener('pointermove', (e) => {
              const rect = this.stage.getBoundingClientRect();
              const nx = e.clientX - rect.left;
              const ny = e.clientY - rect.top;
              this.mouse.vx = this.mouse.active ? (nx - this.mouse.x) : 0;
              this.mouse.vy = this.mouse.active ? (ny - this.mouse.y) : 0;
              this.mouse.x = nx;
              this.mouse.y = ny;
              this.mouse.active = true;
            });

            this.stage.addEventListener('pointerleave', () => {
              this.mouse.active = false;
            });

            this.stage.addEventListener('pointerdown', (e) => {
              // Avoid double-spawning when clicking directly inside input/button
              if (e.target.closest('input, textarea, button')) return;
              const rect = this.stage.getBoundingClientRect();
              this.spawnAt(e.clientX - rect.left, e.clientY - rect.top, Math.max(4, this.burstCount), true);
              playBambooChime(1.1);
            });
          }

          this.tick = this.tick.bind(this);
          requestAnimationFrame(this.tick);
        }

        resize() {
          const rect = this.stage.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          this.width = rect.width;
          this.height = rect.height;
          this.canvas.width = Math.floor(this.width * dpr);
          this.canvas.height = Math.floor(this.height * dpr);
          this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        pickColor() {
          const arr = SEASONS[this.season] || SEASONS.emerald;
          return arr[Math.floor(Math.random() * arr.length)];
        }

        spawnRipple(x, y) {
          this.ripples.push({
            x, y,
            r: 4,
            maxR: 28 * this.particleScale,
            color: this.pickColor(),
            life: 0,
            maxLife: 22
          });
        }

        spawnAt(x, y, count = this.burstCount, isHero = false) {
          this.spawnRipple(x, y);

          for (let i = 0; i < count; i++) {
            if (this.particles.length >= this.maxParticles) {
              this.particles.shift();
            }

            const hero = isHero && i === 0;
            const activeMode = (this.mixedMode && Math.random() < 0.35) ? this.mixedMode : this.mode;
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
            const speed = hero ? (2.2 + Math.random() * 1.2) : (0.9 + Math.random() * 2.1);

            let size = (9 + Math.random() * 7) * this.particleScale;
            if (hero) size *= 1.45;
            if (activeMode === 'fireflies') size = (3.5 + Math.random() * 3.5) * this.particleScale;

            this.particles.push({
              x,
              y,
              vx: Math.cos(angle) * speed + this.windForce * 0.15,
              vy: Math.sin(angle) * speed - (activeMode === 'fireflies' || activeMode === 'dandelion' ? 0.6 : 0.3),
              mode: activeMode,
              leafVariant: Math.floor(Math.random() * 3), // 0: birch, 1: maple, 2: slender
              isPollen: activeMode === 'dandelion' && Math.random() < 0.4,
              color: this.pickColor(),
              size,
              rot: Math.random() * Math.PI * 2,
              rotSpeed: (Math.random() - 0.5) * 0.08,
              flutterPhase: Math.random() * Math.PI * 2,
              flutterSpeed: 0.06 + Math.random() * 0.06,
              swayPhase: Math.random() * Math.PI * 2,
              swayAmp: 0.4 + Math.random() * 0.9,
              life: 0,
              maxLife: hero ? 190 : 120 + Math.random() * 90,
              trail: []
            });
          }
        }

        // Sweeping wind gust across the preview box
        triggerWindGust(originX = this.width * 0.25, originY = this.height * 0.5) {
          const dir = this.windForce >= 0 ? 1 : -1;
          for (const p of this.particles) {
            p.vx += dir * (2.6 + Math.random() * 2.4);
            p.vy -= 0.8 + Math.random() * 1.4;
            p.rotSpeed += (Math.random() - 0.5) * 0.12;
          }
          this.spawnAt(originX, originY, Math.max(3, Math.floor(this.burstCount * 0.8)), true);
          playLeafRustle();
        }

        // Gentle inward updraft curl on Backspace
        triggerUpdraft(x, y) {
          for (const p of this.particles) {
            const dx = x - p.x;
            const dy = y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 130 && dist > 1) {
              p.vx += (dx / dist) * 1.1;
              p.vy -= 1.2;
              p.rotSpeed += 0.06;
            }
          }
        }

        // 1. Detailed Vector Leaves (Birch, Maple, Slender)
        drawLeaf(ctx, p) {
          const s = p.size;
          const flipX = 0.45 + 0.55 * Math.cos(p.flutterPhase);
          ctx.rotate(p.rot);
          ctx.scale(flipX, 1);

          ctx.fillStyle = p.color;
          ctx.beginPath();

          if (p.leafVariant === 0) {
            // Birch / Botanical Oval Leaf
            ctx.moveTo(0, -s);
            ctx.bezierCurveTo(s * 0.85, -s * 0.45, s * 0.8, s * 0.55, 0, s);
            ctx.bezierCurveTo(-s * 0.8, s * 0.55, -s * 0.85, -s * 0.45, 0, -s);
          } else if (p.leafVariant === 1) {
            // Stylized Maple Lobed Leaf
            ctx.moveTo(0, -s * 1.05);
            ctx.lineTo(s * 0.28, -s * 0.35);
            ctx.lineTo(s * 0.92, -s * 0.4);
            ctx.lineTo(s * 0.5, s * 0.08);
            ctx.lineTo(s * 0.72, s * 0.55);
            ctx.lineTo(0, s * 0.42);
            ctx.lineTo(-s * 0.72, s * 0.55);
            ctx.lineTo(-s * 0.5, s * 0.08);
            ctx.lineTo(-s * 0.92, -s * 0.4);
            ctx.lineTo(-s * 0.28, -s * 0.35);
            ctx.closePath();
          } else {
            // Slender Willow / Olive Leaf
            ctx.moveTo(0, -s * 1.2);
            ctx.quadraticCurveTo(s * 0.55, 0, 0, s * 1.15);
            ctx.quadraticCurveTo(-s * 0.55, 0, 0, -s * 1.2);
          }
          ctx.fill();

          // Midrib stem & delicate side veins
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
          ctx.lineWidth = Math.max(0.8, s * 0.07);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.78);
          ctx.lineTo(0, s * 1.18);
          ctx.moveTo(0, -s * 0.2);
          ctx.lineTo(s * 0.32, -s * 0.45);
          ctx.moveTo(0, -s * 0.2);
          ctx.lineTo(-s * 0.32, -s * 0.45);
          ctx.moveTo(0, s * 0.2);
          ctx.lineTo(s * 0.28, -s * 0.02);
          ctx.moveTo(0, s * 0.2);
          ctx.lineTo(-s * 0.28, -s * 0.02);
          ctx.stroke();
        }

        // 2. Notched Sakura Petals
        drawSakura(ctx, p) {
          const s = p.size * 0.92;
          const flipY = 0.5 + 0.5 * Math.sin(p.flutterPhase);
          ctx.rotate(p.rot);
          ctx.scale(1, flipY);

          const grad = ctx.createLinearGradient(0, -s, 0, s);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.35, p.color);
          grad.addColorStop(1, hexToRgba(p.color, 0.85));

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.9);
          ctx.bezierCurveTo(s * 0.95, s * 0.3, s * 0.85, -s * 0.75, s * 0.22, -s * 0.9);
          ctx.lineTo(0, -s * 0.58); // Characteristic sakura notch
          ctx.lineTo(-s * 0.22, -s * 0.9);
          ctx.bezierCurveTo(-s * 0.85, -s * 0.75, -s * 0.95, s * 0.3, 0, s * 0.9);
          ctx.closePath();
          ctx.fill();
        }

        // 3. Bioluminescent Forest Fireflies + Light Trails
        drawFirefly(ctx, p) {
          const pulse = 0.6 + 0.4 * Math.sin(p.life * 0.14 + p.flutterPhase);
          const r = p.size * (0.85 + pulse * 0.3);

          // Fading light trail
          if (p.trail.length > 1) {
            ctx.save();
            ctx.setTransform(Math.min(window.devicePixelRatio || 1, 2), 0, 0, Math.min(window.devicePixelRatio || 1, 2), 0, 0);
            for (let i = 1; i < p.trail.length; i++) {
              const tAlpha = (i / p.trail.length) * 0.32 * pulse;
              ctx.beginPath();
              ctx.moveTo(p.trail[i - 1].x, p.trail[i - 1].y);
              ctx.lineTo(p.trail[i].x, p.trail[i].y);
              ctx.strokeStyle = hexToRgba(p.color, tAlpha);
              ctx.lineWidth = Math.max(0.8, r * 0.45 * (i / p.trail.length));
              ctx.lineCap = 'round';
              ctx.stroke();
            }
            ctx.restore();
          }

          // Outer glow halo
          const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 4.2);
          halo.addColorStop(0, hexToRgba('#fef08a', 0.85 * pulse));
          halo.addColorStop(0.35, hexToRgba(p.color, 0.42 * pulse));
          halo.addColorStop(1, hexToRgba(p.color, 0));

          ctx.beginPath();
          ctx.arc(0, 0, r * 4.2, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();

          // Bright core
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }

        // 4. Dandelion Pappus Tufts & Golden Pollen Motes
        drawDandelion(ctx, p) {
          if (p.isPollen) {
            const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 0.45);
            g.addColorStop(0, '#fef08a');
            g.addColorStop(1, hexToRgba(p.color, 0));
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fillStyle = g;
            ctx.fill();
            return;
          }

          const s = p.size * 0.95;
          ctx.rotate(p.rot * 0.35);

          // Tiny seed body at bottom
          ctx.fillStyle = '#b45309';
          ctx.beginPath();
          ctx.ellipse(0, s * 0.75, s * 0.12, s * 0.26, 0, 0, Math.PI * 2);
          ctx.fill();

          // Delicate stem
          ctx.strokeStyle = 'rgba(226, 232, 240, 0.78)';
          ctx.lineWidth = Math.max(0.8, s * 0.06);
          ctx.beginPath();
          ctx.moveTo(0, s * 0.55);
          ctx.lineTo(0, -s * 0.25);
          ctx.stroke();

          // Fanned silky filaments (pappus)
          const filaments = 7;
          ctx.strokeStyle = 'rgba(248, 250, 252, 0.85)';
          ctx.lineWidth = Math.max(0.6, s * 0.045);
          for (let i = 0; i < filaments; i++) {
            const frac = (i / (filaments - 1)) - 0.5;
            const a = -Math.PI / 2 + frac * 1.45;
            ctx.beginPath();
            ctx.moveTo(0, -s * 0.25);
            ctx.lineTo(Math.cos(a) * s * 0.85, -s * 0.25 + Math.sin(a) * s * 0.78);
            ctx.stroke();
          }
        }

        tick() {
          const ctx = this.ctx;
          ctx.clearRect(0, 0, this.width, this.height);

          // Update & draw sunlit caret ripples
          for (let i = this.ripples.length - 1; i >= 0; i--) {
            const rp = this.ripples[i];
            rp.life++;
            const prog = rp.life / rp.maxLife;
            if (prog >= 1) {
              this.ripples.splice(i, 1);
              continue;
            }
            const curR = rp.r + (rp.maxR - rp.r) * (1 - Math.pow(1 - prog, 3));
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, curR, 0, Math.PI * 2);
            ctx.strokeStyle = hexToRgba(rp.color, (1 - prog) * 0.55);
            ctx.lineWidth = 1.5 * (1 - prog);
            ctx.stroke();
          }

          // Update & draw botanical particles
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life++;
            p.flutterPhase += p.flutterSpeed;

            const lifeFrac = p.life / p.maxLife;
            const alpha = lifeFrac < 0.12
              ? lifeFrac / 0.12
              : (lifeFrac > 0.72 ? Math.max(0, 1 - (lifeFrac - 0.72) / 0.28) : 1);

            // Mode-specific organic physics
            if (p.mode === 'leaves' || p.mode === 'sakura') {
              p.vy += 0.028; // Gentle gravity
              p.vx += (this.windForce * 0.025) + Math.sin(p.life * 0.05 + p.swayPhase) * 0.045;
              p.vx *= 0.97;
              p.vy *= 0.975;
              p.rot += p.rotSpeed + Math.cos(p.flutterPhase) * 0.02;
            } else if (p.mode === 'fireflies') {
              p.vx += Math.cos(p.life * 0.055 + p.swayPhase) * 0.06 + this.windForce * 0.01;
              p.vy += Math.sin(p.life * 0.045 + p.flutterPhase) * 0.05 - 0.022;
              p.vx *= 0.96;
              p.vy *= 0.96;
              p.trail.push({ x: p.x, y: p.y });
              if (p.trail.length > 10) p.trail.shift();
            } else {
              // Dandelion seeds float upward & sideways on warm drafts
              p.vy -= 0.02 + Math.sin(p.life * 0.04 + p.swayPhase) * 0.015;
              p.vx += (this.windForce * 0.032) + Math.cos(p.life * 0.04 + p.swayPhase) * 0.035;
              p.vx *= 0.965;
              p.vy *= 0.965;
              p.rot += p.rotSpeed * 0.5;
            }

            // Interactive mouse breeze deflection
            if (this.interactiveBreeze && this.mouse.active) {
              const dx = p.x - this.mouse.x;
              const dy = p.y - this.mouse.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 85 && dist > 1) {
                const force = (1 - dist / 85) * 0.45;
                p.vx += (dx / dist) * force + this.mouse.vx * 0.035;
                p.vy += (dy / dist) * force + this.mouse.vy * 0.035;
              }
            }

            p.x += p.vx;
            p.y += p.vy;

            if (p.life >= p.maxLife || p.y > this.height + 30 || p.y < -30 || p.x > this.width + 40 || p.x < -40) {
              this.particles.splice(i, 1);
              continue;
            }

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(p.x, p.y);
            if (p.mode === 'leaves') this.drawLeaf(ctx, p);
            else if (p.mode === 'sakura') this.drawSakura(ctx, p);
            else if (p.mode === 'fireflies') this.drawFirefly(ctx, p);
            else this.drawDandelion(ctx, p);
            ctx.restore();
          }

          if (this.onCount) this.onCount(this.particles.length);
          requestAnimationFrame(this.tick);
        }
      }

      // ==========================================
      // 4. INITIALIZE HERO PREVIEW BOX & AUTO-DEMO
      // ==========================================
      const heroStage = document.getElementById('hero-stage-box');
      const heroCanvas = document.getElementById('hero-canvas');
      const heroInput = document.getElementById('hero-input');
      const heroStatCount = document.getElementById('hero-stat-count');

      const heroEngine = new FoliaCanvasEngine(heroStage, heroCanvas, {
        mode: 'leaves',
        season: 'emerald',
        windForce: 1.2,
        burstCount: 4,
        particleScale: 1.0,
        interactiveBreeze: true,
        onCount: (n) => { heroStatCount.textContent = n; }
      });

      let demoTimeout = null;
      let isDemoPlaying = false;

      function stopDemo() {
        isDemoPlaying = false;
        if (demoTimeout) {
          clearTimeout(demoTimeout);
          demoTimeout = null;
        }
      }

      function runAutoDemo() {
        stopDemo();
        isDemoPlaying = true;
        heroInput.value = '';
        const text = 'Breathe in the quiet forest breeze...';
        let i = 0;

        function nextChar() {
          if (!isDemoPlaying) return;
          if (i < text.length) {
            const ch = text[i];
            heroInput.value += ch;
            const pos = getCaretCoords(heroInput, heroStage);
            if (ch === ' ') {
              heroEngine.triggerWindGust(pos.x, pos.y);
            } else {
              heroEngine.spawnAt(pos.x, pos.y, heroEngine.burstCount, false);
            }
            i++;
            demoTimeout = setTimeout(nextChar, 75 + Math.random() * 55);
          } else {
            isDemoPlaying = false;
          }
        }
        demoTimeout = setTimeout(nextChar, 320);
      }

      heroInput.addEventListener('focus', () => {
        if (isDemoPlaying) {
          stopDemo();
          heroInput.value = '';
        }
      });

      heroInput.addEventListener('keydown', (e) => {
        if (isDemoPlaying) {
          stopDemo();
          heroInput.value = '';
        }
        if (e.key === 'Backspace') {
          const pos = getCaretCoords(heroInput, heroStage);
          heroEngine.triggerUpdraft(pos.x, pos.y);
        } else if (e.key === ' ') {
          const pos = getCaretCoords(heroInput, heroStage);
          heroEngine.triggerWindGust(pos.x, pos.y);
        }
      });

      heroInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        const pos = getCaretCoords(heroInput, heroStage);
        const lastChar = heroInput.value.slice(-1);
        if (lastChar !== ' ') {
          heroEngine.spawnAt(pos.x, pos.y, heroEngine.burstCount, false);
          playBambooChime(1);
        }
      });

      document.getElementById('hero-clear-btn').addEventListener('click', () => {
        stopDemo();
        heroInput.value = '';
        heroInput.focus();
      });

      document.getElementById('auto-demo-btn').addEventListener('click', () => {
        document.getElementById('tab-preview-btn').click();
        runAutoDemo();
      });

      document.getElementById('wind-gust-btn').addEventListener('click', () => {
        heroEngine.triggerWindGust(heroEngine.width * 0.25, heroEngine.height * 0.5);
      });

      // ==========================================
      // 5. INITIALIZE LIVE MINI VARIANTS
      // ==========================================
      const searchStage = document.getElementById('search-stage-box');
      const searchEngine = new FoliaCanvasEngine(
        searchStage,
        document.getElementById('search-canvas'),
        { mode: 'leaves', season: 'emerald', windForce: 1.0, burstCount: 3, particleScale: 0.72 }
      );

      const searchInput = document.getElementById('search-variant-input');
      searchInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        const pos = getCaretCoords(searchInput, searchStage);
        searchEngine.spawnAt(pos.x, pos.y, 3, false);
        playBambooChime(1.25);
      });

      const journalStage = document.getElementById('journal-stage-box');
      const journalEngine = new FoliaCanvasEngine(
        journalStage,
        document.getElementById('journal-canvas'),
        { mode: 'leaves', mixedMode: 'fireflies', season: 'autumn', windForce: 0.8, burstCount: 3, particleScale: 0.82 }
      );

      const journalInput = document.getElementById('journal-variant-input');
      const journalToast = document.getElementById('journal-toast');
      let toastTimer = null;

      journalInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        const pos = getCaretCoords(journalInput, journalStage);
        journalEngine.spawnAt(pos.x, pos.y, 3, false);
        playBambooChime(0.88);
      });

      document.getElementById('journal-form').addEventListener('submit', (e) => {
        e.preventDefault();
        journalEngine.triggerWindGust(journalEngine.width * 0.5, journalEngine.height * 0.65);
        journalInput.value = '';
        journalToast.classList.remove('opacity-0', 'translate-y-2');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          journalToast.classList.add('opacity-0', 'translate-y-2');
        }, 1800);
      });

      // ==========================================
      // 6. PLAYGROUND CONTROLS, TABS, THEME, SEARCH
      // ==========================================
      function setHeroMode(mode) {
        heroEngine.mode = mode;

        document.querySelectorAll('.mode-pill').forEach((btn) => {
          const active = btn.dataset.mode === mode;
          btn.className = active
            ? 'mode-pill px-3 py-1 rounded-full text-xs font-semibold bg-emerald-600 text-white shadow-sm transition-all'
            : 'mode-pill px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-forest-800 text-emerald-900 dark:text-emerald-100 border border-parchment-200 dark:border-forest-700 hover:border-emerald-500/50 transition-all';
        });

        document.querySelectorAll('.sidebar-preset-btn').forEach((btn) => {
          const active = btn.dataset.preset === mode;
          btn.className = active
            ? 'sidebar-preset-btn w-full text-left flex items-center justify-between px-2 py-1.5 rounded-md font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
            : 'sidebar-preset-btn w-full text-left flex items-center justify-between px-2 py-1.5 rounded-md text-emerald-900/65 dark:text-emerald-100/60 hover:text-emerald-950 dark:hover:text-emerald-50 hover:bg-parchment-100 dark:hover:bg-forest-900 transition-colors';
        });

        heroEngine.spawnAt(heroEngine.width / 2, heroEngine.height / 2, 6, true);
        playBambooChime(1.05);
      }

      document.querySelectorAll('.mode-pill').forEach((btn) => {
        btn.addEventListener('click', () => setHeroMode(btn.dataset.mode));
      });

      document.querySelectorAll('.sidebar-preset-btn, .mobile-preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const preset = btn.dataset.preset;
          setHeroMode(preset);
          if (preset === 'sakura') setHeroSeason('sakura');
          else if (preset === 'fireflies') setHeroSeason('twilight');
          else if (preset === 'leaves') setHeroSeason('emerald');
          document.getElementById('mobile-drawer').classList.add('hidden');
          document.getElementById('preview').scrollIntoView({ behavior: 'smooth' });
        });
      });

      function setHeroSeason(season) {
        heroEngine.season = season;
        document.querySelectorAll('.season-pill').forEach((btn) => {
          const active = btn.dataset.season === season;
          btn.classList.toggle('border-2', active);
          btn.classList.toggle('border-emerald-500', active);
          btn.classList.toggle('font-semibold', active);
          btn.classList.toggle('border', !active);
        });
        heroEngine.spawnAt(heroEngine.width / 2, heroEngine.height / 2, 5, false);
      }

      document.querySelectorAll('.season-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          setHeroSeason(btn.dataset.season);
          playBambooChime(1.12);
        });
      });

      // Sliders
      document.getElementById('slider-burst').addEventListener('input', (e) => {
        heroEngine.burstCount = Number(e.target.value);
        document.getElementById('val-burst').textContent = `${e.target.value} / key`;
      });

      document.getElementById('slider-wind').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        heroEngine.windForce = v;
        document.getElementById('val-wind').textContent = v > 0 ? `+${v.toFixed(1)}` : v.toFixed(1);
      });

      document.getElementById('slider-scale').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        heroEngine.particleScale = v;
        document.getElementById('val-scale').textContent = `${v.toFixed(1)}x`;
      });

      // Preview / Code Tabs
      const tabPreviewBtn = document.getElementById('tab-preview-btn');
      const tabCodeBtn = document.getElementById('tab-code-btn');
      const panelPreview = document.getElementById('panel-preview');
      const panelCode = document.getElementById('panel-code');

      tabPreviewBtn.addEventListener('click', () => {
        panelPreview.classList.remove('hidden');
        panelCode.classList.add('hidden');
        tabPreviewBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold bg-white dark:bg-forest-800 text-emerald-950 dark:text-emerald-50 shadow-sm transition-all';
        tabCodeBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold text-emerald-900/60 dark:text-emerald-200/60 hover:text-emerald-950 dark:hover:text-emerald-50 transition-all';
      });

      tabCodeBtn.addEventListener('click', () => {
        panelCode.classList.remove('hidden');
        panelPreview.classList.add('hidden');
        tabCodeBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold bg-white dark:bg-forest-800 text-emerald-950 dark:text-emerald-50 shadow-sm transition-all';
        tabPreviewBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold text-emerald-900/60 dark:text-emerald-200/60 hover:text-emerald-950 dark:hover:text-emerald-50 transition-all';
      });

      // Nature Audio Toggle
      document.getElementById('nav-sound-btn').addEventListener('click', () => {
        audioEnabled = !audioEnabled;
        document.getElementById('nav-sound-dot').className = audioEnabled
          ? 'w-2 h-2 rounded-full bg-emerald-500'
          : 'w-2 h-2 rounded-full bg-zinc-400';
        if (audioEnabled) playBambooChime(1.1);
      });

      // Dark / Light Theme Toggle
      document.getElementById('theme-toggle-btn').addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        document.getElementById('theme-sun').classList.toggle('hidden', !isDark);
        document.getElementById('theme-moon').classList.toggle('hidden', isDark);
      });

      // Package Manager CLI Tabs
      const PM_CMDS = {
        npm: '<span class="text-emerald-400">npx</span> folia-ui@latest add leaf-drift-input',
        pnpm: '<span class="text-emerald-400">pnpm</span> dlx folia-ui@latest add leaf-drift-input',
        yarn: '<span class="text-emerald-400">npx</span> folia-ui@latest add leaf-drift-input',
        bun: '<span class="text-emerald-400">bunx</span> --bun folia-ui@latest add leaf-drift-input'
      };

      document.querySelectorAll('.pm-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('.pm-tab').forEach((t) => {
            t.className = 'pm-tab px-2.5 py-1 rounded text-emerald-100/50 hover:text-emerald-50';
          });
          tab.className = 'pm-tab px-2.5 py-1 rounded bg-forest-800 text-emerald-300 font-semibold';
          document.getElementById('install-cmd-text').innerHTML = PM_CMDS[tab.dataset.pm];
        });
      });

      // Copy Buttons (iFrame-safe execCommand)
      document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(btn.dataset.copyTarget);
          if (!target) return;
          const ta = document.createElement('textarea');
          ta.value = target.innerText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (_) {}
          document.body.removeChild(ta);

          const label = btn.querySelector('span');
          const prev = label.textContent;
          label.textContent = 'Copied!';
          setTimeout(() => { label.textContent = prev; }, 1600);
        });
      });

      // Mobile Drawer
      const mobileDrawer = document.getElementById('mobile-drawer');
      document.getElementById('mobile-menu-btn').addEventListener('click', () => mobileDrawer.classList.remove('hidden'));
      document.getElementById('close-mobile-drawer').addEventListener('click', () => mobileDrawer.classList.add('hidden'));
      document.getElementById('mobile-drawer-backdrop').addEventListener('click', () => mobileDrawer.classList.add('hidden'));
      document.querySelectorAll('.mobile-nav-link').forEach((a) => {
        a.addEventListener('click', () => mobileDrawer.classList.add('hidden'));
      });

      // ⌘K / Ctrl+K Search Modal
      const searchModal = document.getElementById('search-modal');
      const modalSearchInput = document.getElementById('modal-search-input');
      const openSearch = () => {
        searchModal.classList.remove('hidden');
        searchModal.classList.add('flex');
        modalSearchInput.value = '';
        modalSearchInput.focus();
      };
      const closeSearch = () => {
        searchModal.classList.add('hidden');
        searchModal.classList.remove('flex');
      };

      document.getElementById('open-search-btn').addEventListener('click', openSearch);
      document.getElementById('search-backdrop').addEventListener('click', closeSearch);
      window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          openSearch();
        } else if (e.key === 'Escape') {
          closeSearch();
        }
      });

      document.querySelectorAll('.search-item').forEach((item) => {
        item.addEventListener('click', () => {
          closeSearch();
          const el = document.querySelector(item.dataset.jump);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      });

      modalSearchInput.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        document.querySelectorAll('.search-item').forEach((item) => {
          item.classList.toggle('hidden', !item.textContent.toLowerCase().includes(q));
        });
      });

      // Right Sidebar Scroll-Spy
      const secIds = ['preview', 'playground', 'installation', 'usage', 'variants', 'props'];
      const tocLinks = document.querySelectorAll('.toc-link');
      window.addEventListener('scroll', () => {
        let cur = secIds[0];
        for (const id of secIds) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 140) cur = id;
        }
        tocLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${cur}`;
          link.className = active
            ? 'toc-link block pl-3 -ml-px border-l-2 border-emerald-500 text-emerald-600 dark:text-emerald-400'
            : 'toc-link block pl-3 -ml-px border-l-2 border-transparent text-emerald-900/55 dark:text-emerald-100/55 hover:text-emerald-950 dark:hover:text-emerald-50';
        });
      }, { passive: true });

      // Launch gentle welcome demo on load
      window.addEventListener('load', () => {
        runAutoDemo();
      });
    })();