(() => {
      // ==========================================
      // 1. MODE METADATA & COLOR PALETTES
      // ==========================================
      const MODE_META = {
        planets: {
          label: '🪐 Planets & Moons',
          icon: '🪐',
          placeholder: 'Type to launch planets & stars...',
          defaultGravity: 0.0,
          glow1: 'bg-violet-500/20',
          glow2: 'bg-cyan-400/20',
          demoText: 'Orbiting Saturn across the midnight nebula...'
        },
        spring: {
          label: '🌸 Spring Equinox',
          icon: '🌸',
          placeholder: 'Type to scatter cherry blossoms...',
          defaultGravity: -0.15,
          glow1: 'bg-pink-400/20',
          glow2: 'bg-emerald-300/18',
          demoText: 'Cherry blossoms drifting on a warm spring breeze...'
        },
        summer: {
          label: '☀️ Summer Solstice',
          icon: '☀️',
          placeholder: 'Type to ignite golden solar flares...',
          defaultGravity: -0.35,
          glow1: 'bg-amber-400/22',
          glow2: 'bg-orange-500/18',
          demoText: 'Golden solstice rays shimmering across the horizon...'
        },
        autumn: {
          label: '🍁 Autumn Equinox',
          icon: '🍁',
          placeholder: 'Type to flutter crimson maple leaves...',
          defaultGravity: 0.35,
          glow1: 'bg-orange-500/20',
          glow2: 'bg-red-500/18',
          demoText: 'Amber maple leaves falling through crisp autumn air...'
        },
        winter: {
          label: '❄️ Winter Solstice',
          icon: '❄️',
          placeholder: 'Type to summon crystalline snowflakes...',
          defaultGravity: 0.25,
          glow1: 'bg-sky-400/20',
          glow2: 'bg-indigo-400/20',
          demoText: 'Delicate frost crystals sparkling under winter aurora...'
        },
        mix: {
          label: '✨ Cosmic Seasons Mix',
          icon: '✨',
          placeholder: 'Type for planets, petals, suns & snow...',
          defaultGravity: 0.05,
          glow1: 'bg-fuchsia-500/20',
          glow2: 'bg-cyan-400/20',
          demoText: 'Four seasons dancing in harmony among the stars...'
        }
      };

      const PALETTES = {
        cosmos: ['#818cf8', '#38bdf8', '#c084fc', '#f472b6', '#fbbf24', '#34d399'],
        aurora: ['#2dd4bf', '#38bdf8', '#a78bfa', '#34d399', '#818cf8', '#e879f9'],
        solar:  ['#fbbf24', '#f97316', '#ef4444', '#fde047', '#fb7185', '#f59e0b'],
        pastel: ['#f9a8d4', '#c4b5fd', '#93c5fd', '#86efac', '#fde68a', '#fda4af']
      };

      const SEASON_COLORS = {
        planets: ['#60a5fa', '#a78bfa', '#f97316', '#2dd4bf', '#f472b6', '#fbbf24'],
        spring:  ['#f9a8d4', '#f472b6', '#fbcfe8', '#c4b5fd', '#86efac', '#fde68a'],
        summer:  ['#fde047', '#fbbf24', '#f59e0b', '#fb923c', '#f97316', '#fef08a'],
        autumn:  ['#dc2626', '#ea580c', '#d97706', '#f59e0b', '#b91c1c', '#eab308'],
        winter:  ['#e0f2fe', '#bae6fd', '#7dd3fc', '#c7d2fe', '#a5f3fc', '#ffffff']
      };

      function hexToRgba(hex, alpha) {
        const c = hex.replace('#', '');
        const r = parseInt(c.substring(0, 2), 16);
        const g = parseInt(c.substring(2, 4), 16);
        const b = parseInt(c.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }

      // ==========================================
      // 2. PROCEDURAL WEB AUDIO SYNTHESIZER
      // ==========================================
      let soundEnabled = true;
      let audioCtx = null;

      function getAudio() {
        if (!soundEnabled) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      const SCALES = {
        planets: [329.63, 392.0, 493.88, 587.33, 659.25, 783.99], // Ethereal Lydian/Add9
        spring:  [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5], // Pentatonic Koto
        summer:  [293.66, 369.99, 440.0, 554.37, 587.33, 739.99], // Warm D-Major Marimba
        autumn:  [261.63, 311.13, 349.23, 392.0, 466.16, 523.25], // Woody C-Minor Kalimba
        winter:  [659.25, 783.99, 987.77, 1174.66, 1318.5, 1567.98], // Crystalline Celesta
        mix:     [392.0, 493.88, 587.33, 659.25, 783.99, 987.77]
      };

      function playModeNote(mode = 'planets', pitchShift = 1) {
        const ctx = getAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const scale = SCALES[mode] || SCALES.planets;
          const freq = scale[Math.floor(Math.random() * scale.length)] * pitchShift;

          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = mode === 'summer' || mode === 'autumn' ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, now);
          if (mode === 'planets') {
            osc.frequency.exponentialRampToValueAtTime(freq * 1.008, now + 0.25);
          }

          const dur = mode === 'winter' ? 0.28 : 0.2;
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.032, now + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + dur + 0.02);
        } catch (_) {}
      }

      function playHarmonicShimmer(mode = 'planets') {
        const ctx = getAudio();
        if (!ctx) return;
        const scale = SCALES[mode] || SCALES.planets;
        [0, 2, 4].forEach((idx, i) => {
          setTimeout(() => {
            try {
              const now = ctx.currentTime;
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(scale[idx], now);
              gain.gain.setValueAtTime(0.0001, now);
              gain.gain.linearRampToValueAtTime(0.024, now + 0.02);
              gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(now);
              osc.stop(now + 0.45);
            } catch (_) {}
          }, i * 35);
        });
      }

      function playCrystalPop() {
        const ctx = getAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(720, now);
          osc.frequency.exponentialRampToValueAtTime(1480, now + 0.07);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.1);
        } catch (_) {}
      }

      // ==========================================
      // 3. EXACT CARET COORDINATE TRACKER (Mirror Span)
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

        const pos = inputEl.selectionStart ?? inputEl.value.length;
        mirror.textContent = inputEl.value.substring(0, pos);

        const marker = document.createElement('span');
        marker.textContent = '\u200b';
        mirror.appendChild(marker);

        document.body.appendChild(mirror);
        const mRect = marker.getBoundingClientRect();
        document.body.removeChild(mirror);

        // Clamp within visible input bounds
        const rawX = mRect.left - inputEl.scrollLeft;
        const clampedX = Math.max(inputRect.left + 8, Math.min(inputRect.right - 8, rawX));
        const rawY = mRect.top - inputEl.scrollTop + (mRect.height || 18) * 0.45;
        const clampedY = Math.max(inputRect.top + 8, Math.min(inputRect.bottom - 8, rawY));

        return {
          x: clampedX - stageRect.left,
          y: clampedY - stageRect.top
        };
      }

      // ==========================================
      // 4. HIGH-DPI CELESTIAL & SEASONS ENGINE
      // ==========================================
      class SolsticeEngine {
        constructor(stageEl, canvasEl, opts = {}) {
          this.stage = stageEl;
          this.canvas = canvasEl;
          this.ctx = canvasEl.getContext('2d');

          this.mode = opts.mode || 'planets';
          this.palette = opts.palette || 'cosmos';
          this.burstCount = opts.burstCount ?? 4;
          this.gravity = opts.gravity ?? 0.0;
          this.scale = opts.scale ?? 1.0;
          this.orbitTrails = opts.orbitTrails ?? true;
          this.starfield = opts.starfield ?? true;
          this.maxParticles = opts.maxParticles ?? 140;
          this.onCount = opts.onCount || null;

          this.particles = [];
          this.rings = [];
          this.sparks = [];
          this.stars = [];
          this.width = 0;
          this.height = 0;
          this.mouse = { x: -999, y: -999, vx: 0, vy: 0, active: false };

          this.resize();
          this.initStars();
          this.ro = new ResizeObserver(() => {
            this.resize();
            this.initStars();
          });
          this.ro.observe(this.stage);

          // Interactive solar-wind & click-to-pop / click-to-burst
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
            if (e.target.closest('input, textarea, button, form')) return;
            const rect = this.stage.getBoundingClientRect();
            const cx = e.clientX - rect.left;
            const cy = e.clientY - rect.top;

            // Check if user clicked directly on a floating particle to pop it
            let popped = false;
            for (let i = this.particles.length - 1; i >= 0; i--) {
              const p = this.particles[i];
              if (Math.hypot(p.x - cx, p.y - cy) <= Math.max(16, p.size * 1.6)) {
                this.popParticle(i);
                popped = true;
                break;
              }
            }

            if (!popped) {
              this.spawnAt(cx, cy, Math.max(4, this.burstCount), true);
              playModeNote(this.mode, 1.15);
            }
          });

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

        initStars() {
          this.stars = [];
          const count = Math.min(48, Math.floor((this.width * this.height) / 6500));
          for (let i = 0; i < count; i++) {
            this.stars.push({
              x: Math.random() * this.width,
              y: Math.random() * this.height,
              r: 0.6 + Math.random() * 1.4,
              phase: Math.random() * Math.PI * 2,
              speed: 0.02 + Math.random() * 0.04
            });
          }
        }

        pickColor(kind) {
          if (this.palette !== 'cosmos' || this.mode === 'mix') {
            const pArr = PALETTES[this.palette] || PALETTES.cosmos;
            if (Math.random() < 0.65) return pArr[Math.floor(Math.random() * pArr.length)];
          }
          const sArr = SEASON_COLORS[kind] || PALETTES.cosmos;
          return sArr[Math.floor(Math.random() * sArr.length)];
        }

        spawnRing(x, y, maxR, color, implode = false) {
          this.rings.push({
            x, y,
            r: implode ? maxR : 4,
            maxR,
            color,
            implode,
            life: 0,
            maxLife: 24
          });
        }

        popParticle(index) {
          const p = this.particles[index];
          this.particles.splice(index, 1);
          this.spawnRing(p.x, p.y, p.size * 2.8, p.color, false);

          for (let i = 0; i < 9; i++) {
            const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.4;
            const sp = 1.4 + Math.random() * 2.6;
            this.sparks.push({
              x: p.x,
              y: p.y,
              vx: Math.cos(a) * sp,
              vy: Math.sin(a) * sp,
              r: 1.5 + Math.random() * 2,
              color: p.color,
              life: 0,
              maxLife: 24 + Math.random() * 14
            });
          }
          playCrystalPop();
        }

        spawnAt(x, y, count = this.burstCount, isHero = false) {
          const kinds = ['planets', 'spring', 'summer', 'autumn', 'winter'];
          if (isHero) {
            this.spawnRing(x, y, 42 * this.scale, this.pickColor(this.mode), false);
          }

          for (let i = 0; i < count; i++) {
            if (this.particles.length >= this.maxParticles) {
              this.particles.shift();
            }

            const hero = isHero && i === 0;
            const kind = this.mode === 'mix' ? kinds[Math.floor(Math.random() * kinds.length)] : this.mode;
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
            const speed = hero ? (1.4 + Math.random() * 1.0) : (0.9 + Math.random() * 2.2);

            let baseSize = (7.5 + Math.random() * 6.5) * this.scale;
            if (hero) baseSize *= 1.65;

            this.particles.push({
              x,
              y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - (kind === 'summer' ? 0.7 : 0.25),
              kind,
              variant: Math.floor(Math.random() * 4), // Sub-type per mode
              color: this.pickColor(kind),
              color2: this.pickColor(kind),
              size: baseSize,
              rot: Math.random() * Math.PI * 2,
              rotSpeed: (Math.random() - 0.5) * 0.055,
              tilt: (Math.random() - 0.5) * 0.9,
              phase: Math.random() * Math.PI * 2,
              life: 0,
              maxLife: hero ? 210 : 125 + Math.random() * 85,
              trail: []
            });
          }
        }

        // Backspace Gravity Implosion Pull
        triggerGravityPull(x, y) {
          this.spawnRing(x, y, 52 * this.scale, '#a78bfa', true);
          for (const p of this.particles) {
            const dx = x - p.x;
            const dy = y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 4) {
              const pull = (1 - dist / 170) * 2.4;
              p.vx += (dx / dist) * pull;
              p.vy += (dy / dist) * pull;
            }
          }
        }

        // ---- CUSTOM VECTOR RENDERERS ----

        // 1. Planets & Moons (Ringed Saturn, Banded Gas Giant, Crescent Moon, 4-pt Star)
        drawPlanet(ctx, p) {
          const r = p.size;

          if (p.variant === 0) {
            // Ringed Saturn-style Planet (Back-arc -> Sphere -> Front-arc)
            ctx.save();
            ctx.rotate(p.tilt);

            // Back ring arc
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 2.05, r * 0.56, 0, Math.PI, Math.PI * 2);
            ctx.strokeStyle = hexToRgba(p.color2, 0.72);
            ctx.lineWidth = Math.max(1.6, r * 0.22);
            ctx.stroke();

            // Planet sphere with radial shading
            const grad = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r);
            grad.addColorStop(0, '#ffffff');
            grad.addColorStop(0.28, p.color);
            grad.addColorStop(1, '#0f172a');
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();

            // Front ring arc
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 2.05, r * 0.56, 0, 0, Math.PI);
            ctx.strokeStyle = hexToRgba(p.color2, 0.92);
            ctx.lineWidth = Math.max(1.6, r * 0.22);
            ctx.stroke();
            ctx.restore();
          } else if (p.variant === 1) {
            // Banded Gas Giant with Atmospheric Rim Glow & Tiny Satellite
            ctx.save();
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
            grad.addColorStop(0, '#ffffff');
            grad.addColorStop(0.35, p.color);
            grad.addColorStop(1, '#090d1a');
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();

            // Equatorial cloud band
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 0.92, r * 0.22, p.tilt * 0.4, 0, Math.PI * 2);
            ctx.fillStyle = hexToRgba('#ffffff', 0.22);
            ctx.fill();

            // Tiny orbiting moon
            const mx = Math.cos(p.life * 0.08 + p.phase) * r * 1.65;
            const my = Math.sin(p.life * 0.08 + p.phase) * r * 0.7;
            ctx.beginPath();
            ctx.arc(mx, my, Math.max(1.6, r * 0.22), 0, Math.PI * 2);
            ctx.fillStyle = '#e2e8f0';
            ctx.fill();
            ctx.restore();
          } else if (p.variant === 2) {
            // Luminous Crescent Moon
            ctx.save();
            ctx.rotate(p.rot);
            ctx.shadowColor = '#fde68a';
            ctx.shadowBlur = 8;
            ctx.fillStyle = '#fef3c7';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.9, 0.25 * Math.PI, 1.75 * Math.PI, false);
            ctx.arc(r * 0.36, 0, r * 0.72, 1.68 * Math.PI, 0.32 * Math.PI, true);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          } else {
            // Twinkling 4-Point Solstice Star
            const tw = 0.75 + 0.35 * Math.sin(p.life * 0.16 + p.phase);
            const s = r * 1.05 * tw;
            ctx.save();
            ctx.rotate(p.rot * 0.5);
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.quadraticCurveTo(0, 0, s, 0);
            ctx.quadraticCurveTo(0, 0, 0, s);
            ctx.quadraticCurveTo(0, 0, -s, 0);
            ctx.quadraticCurveTo(0, 0, 0, -s);
            ctx.fill();
            ctx.restore();
          }
        }

        // 2. Spring Equinox (5-Petal Sakura Blossom, Tumbling Petal, Green Sprout)
        drawSpring(ctx, p) {
          const s = p.size;
          ctx.save();
          ctx.rotate(p.rot);

          if (p.variant === 0) {
            // 5-Petal Cherry Blossom
            for (let i = 0; i < 5; i++) {
              ctx.save();
              ctx.rotate((Math.PI * 2 * i) / 5);
              ctx.fillStyle = p.color;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.bezierCurveTo(s * 0.55, -s * 0.25, s * 0.5, -s * 0.95, 0, -s);
              ctx.bezierCurveTo(-s * 0.5, -s * 0.95, -s * 0.55, -s * 0.25, 0, 0);
              ctx.fill();
              ctx.restore();
            }
            ctx.beginPath();
            ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
            ctx.fillStyle = '#fde047';
            ctx.fill();
          } else if (p.variant === 1 || p.variant === 2) {
            // 3D-Tumbling Notched Petal
            ctx.scale(1, 0.5 + 0.5 * Math.cos(p.life * 0.1 + p.phase));
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(0, s * 0.85);
            ctx.bezierCurveTo(s * 0.85, s * 0.2, s * 0.75, -s * 0.7, s * 0.2, -s * 0.85);
            ctx.lineTo(0, -s * 0.55);
            ctx.lineTo(-s * 0.2, -s * 0.85);
            ctx.bezierCurveTo(-s * 0.75, -s * 0.7, -s * 0.85, s * 0.2, 0, s * 0.85);
            ctx.fill();
          } else {
            // Fresh Spring Leaf Sprout
            ctx.fillStyle = '#4ade80';
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.quadraticCurveTo(s * 0.7, 0, 0, s);
            ctx.quadraticCurveTo(-s * 0.7, 0, 0, -s);
            ctx.fill();
          }
          ctx.restore();
        }

        // 3. Summer Solstice (Radiating Sun, Solar Flare Orb, Golden Sparkle)
        drawSummer(ctx, p) {
          const r = p.size;
          ctx.save();
          if (p.variant === 0 || p.variant === 1) {
            // Miniature Glowing Sun with Corona Rays
            ctx.rotate(p.rot);
            const halo = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.9);
            halo.addColorStop(0, '#fef08a');
            halo.addColorStop(0.45, hexToRgba(p.color, 0.6));
            halo.addColorStop(1, hexToRgba(p.color, 0));
            ctx.beginPath();
            ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
            ctx.fillStyle = halo;
            ctx.fill();

            // Rays
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = Math.max(1.1, r * 0.14);
            ctx.lineCap = 'round';
            for (let i = 0; i < 8; i++) {
              const a = (Math.PI * 2 * i) / 8;
              ctx.beginPath();
              ctx.moveTo(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75);
              ctx.lineTo(Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.35);
              ctx.stroke();
            }

            ctx.beginPath();
            ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
          } else {
            // Warm Amber Lens-Flare Orb
            const g = ctx.createRadialGradient(-r * 0.25, -r * 0.25, 0, 0, 0, r * 1.2);
            g.addColorStop(0, '#ffffff');
            g.addColorStop(0.4, p.color);
            g.addColorStop(1, hexToRgba(p.color, 0));
            ctx.beginPath();
            ctx.arc(0, 0, r * 1.2, 0, Math.PI * 2);
            ctx.fillStyle = g;
            ctx.fill();
          }
          ctx.restore();
        }

        // 4. Autumn Equinox (Maple Leaf, Birch Leaf, Harvest Ember)
        drawAutumn(ctx, p) {
          const s = p.size;
          ctx.save();
          ctx.rotate(p.rot);
          ctx.scale(0.48 + 0.52 * Math.cos(p.life * 0.09 + p.phase), 1);

          if (p.variant === 0 || p.variant === 1) {
            // Stylized Maple Leaf
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(0, -s * 1.05);
            ctx.lineTo(s * 0.28, -s * 0.35);
            ctx.lineTo(s * 0.92, -s * 0.42);
            ctx.lineTo(s * 0.48, s * 0.08);
            ctx.lineTo(s * 0.72, s * 0.55);
            ctx.lineTo(0, s * 0.4);
            ctx.lineTo(-s * 0.72, s * 0.55);
            ctx.lineTo(-s * 0.48, s * 0.08);
            ctx.lineTo(-s * 0.92, -s * 0.42);
            ctx.lineTo(-s * 0.28, -s * 0.35);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = 'rgba(255,255,255,0.35)';
            ctx.lineWidth = Math.max(0.8, s * 0.08);
            ctx.beginPath();
            ctx.moveTo(0, -s * 0.7);
            ctx.lineTo(0, s * 0.95);
            ctx.stroke();
          } else {
            // Birch Leaf with Central Vein
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.bezierCurveTo(s * 0.8, -s * 0.4, s * 0.75, s * 0.5, 0, s);
            ctx.bezierCurveTo(-s * 0.75, s * 0.5, -s * 0.8, -s * 0.4, 0, -s);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.35)';
            ctx.lineWidth = Math.max(0.8, s * 0.07);
            ctx.beginPath();
            ctx.moveTo(0, -s * 0.75);
            ctx.lineTo(0, s * 1.1);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 5. Winter Solstice (Symmetric 6-Branch Snowflake, Diamond Frost Crystal)
        drawWinter(ctx, p) {
          const s = p.size;
          ctx.save();
          ctx.rotate(p.rot);
          ctx.shadowColor = '#7dd3fc';
          ctx.shadowBlur = 7;

          if (p.variant !== 3) {
            // Intricate 6-Branch Snowflake
            ctx.strokeStyle = p.color;
            ctx.lineWidth = Math.max(1.1, s * 0.12);
            ctx.lineCap = 'round';
            for (let i = 0; i < 6; i++) {
              ctx.save();
              ctx.rotate((Math.PI * 2 * i) / 6);
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(0, -s);
              // Side barbs
              ctx.moveTo(0, -s * 0.55);
              ctx.lineTo(s * 0.28, -s * 0.78);
              ctx.moveTo(0, -s * 0.55);
              ctx.lineTo(-s * 0.28, -s * 0.78);
              ctx.stroke();
              ctx.restore();
            }
          } else {
            // Diamond Ice Crystal
            ctx.fillStyle = hexToRgba(p.color, 0.9);
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.lineTo(s * 0.6, 0);
            ctx.lineTo(0, s);
            ctx.lineTo(-s * 0.6, 0);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }

        tick() {
          const ctx = this.ctx;
          ctx.clearRect(0, 0, this.width, this.height);

          // 1. Ambient Starfield
          if (this.starfield) {
            for (const st of this.stars) {
              st.phase += st.speed;
              const a = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(st.phase));
              ctx.beginPath();
              ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(186, 230, 253, ${a})`;
              ctx.fill();
            }
          }

          // 2. Shockwave & Gravity Implosion Rings
          for (let i = this.rings.length - 1; i >= 0; i--) {
            const rg = this.rings[i];
            rg.life++;
            const prog = rg.life / rg.maxLife;
            if (prog >= 1) {
              this.rings.splice(i, 1);
              continue;
            }
            const curR = rg.implode
              ? rg.maxR * (1 - prog)
              : 4 + (rg.maxR - 4) * (1 - Math.pow(1 - prog, 3));
            ctx.beginPath();
            ctx.arc(rg.x, rg.y, Math.max(1, curR), 0, Math.PI * 2);
            ctx.strokeStyle = hexToRgba(rg.color, (1 - prog) * 0.7);
            ctx.lineWidth = 2 * (1 - prog) + 0.5;
            ctx.stroke();
          }

          // 3. Stardust Pop Micro-Droplets
          for (let i = this.sparks.length - 1; i >= 0; i--) {
            const sp = this.sparks[i];
            sp.life++;
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vx *= 0.94;
            sp.vy *= 0.94;
            const prog = sp.life / sp.maxLife;
            if (prog >= 1) {
              this.sparks.splice(i, 1);
              continue;
            }
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.r * (1 - prog * 0.5), 0, Math.PI * 2);
            ctx.fillStyle = hexToRgba(sp.color, 1 - prog);
            ctx.fill();
          }

          // 4. Main Vector Particles
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life++;
            const lifeFrac = p.life / p.maxLife;
            const alpha = lifeFrac < 0.1
              ? lifeFrac / 0.1
              : (lifeFrac > 0.75 ? Math.max(0, 1 - (lifeFrac - 0.75) / 0.25) : 1);

            // Physics: user-controlled gravity + organic seasonal sway
            p.vy += this.gravity * 0.045;
            if (p.kind === 'autumn' || p.kind === 'spring' || p.kind === 'winter') {
              p.vx += Math.sin(p.life * 0.055 + p.phase) * 0.038;
            }
            p.vx *= 0.982;
            p.vy *= 0.982;
            p.rot += p.rotSpeed;

            // Mouse solar-wind / orbital swirl
            if (this.mouse.active) {
              const dx = p.x - this.mouse.x;
              const dy = p.y - this.mouse.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 90 && dist > 1) {
                const f = (1 - dist / 90) * 0.42;
                p.vx += (dx / dist) * f + this.mouse.vx * 0.03;
                p.vy += (dy / dist) * f + this.mouse.vy * 0.03;
              }
            }

            p.x += p.vx;
            p.y += p.vy;

            if (this.orbitTrails) {
              p.trail.push({ x: p.x, y: p.y });
              if (p.trail.length > 9) p.trail.shift();
            } else if (p.trail.length) {
              p.trail.length = 0;
            }

            if (p.life >= p.maxLife || p.x < -50 || p.x > this.width + 50 || p.y < -50 || p.y > this.height + 50) {
              this.particles.splice(i, 1);
              continue;
            }

            // Draw Orbit Trail
            if (this.orbitTrails && p.trail.length > 1) {
              for (let t = 1; t < p.trail.length; t++) {
                const ta = (t / p.trail.length) * 0.35 * alpha;
                ctx.beginPath();
                ctx.moveTo(p.trail[t - 1].x, p.trail[t - 1].y);
                ctx.lineTo(p.trail[t].x, p.trail[t].y);
                ctx.strokeStyle = hexToRgba(p.color, ta);
                ctx.lineWidth = Math.max(0.8, p.size * 0.2 * (t / p.trail.length));
                ctx.lineCap = 'round';
                ctx.stroke();
              }
            }

            // Draw Particle
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(p.x, p.y);
            if (p.kind === 'planets') this.drawPlanet(ctx, p);
            else if (p.kind === 'spring') this.drawSpring(ctx, p);
            else if (p.kind === 'summer') this.drawSummer(ctx, p);
            else if (p.kind === 'autumn') this.drawAutumn(ctx, p);
            else this.drawWinter(ctx, p);
            ctx.restore();
          }

          if (this.onCount) this.onCount(this.particles.length);
          requestAnimationFrame(this.tick);
        }
      }

      // ==========================================
      // 5. INITIALIZE HERO SHOWCASE & DYNAMIC CODE
      // ==========================================
      const heroStage = document.getElementById('hero-stage');
      const heroCanvas = document.getElementById('hero-canvas');
      const heroInput = document.getElementById('hero-input');
      const heroCountEl = document.getElementById('hero-particle-count');
      const heroModeBadge = document.getElementById('hero-mode-badge');
      const heroLeadingIcon = document.getElementById('hero-leading-icon');
      const glowOrb1 = document.getElementById('glow-orb-1');
      const glowOrb2 = document.getElementById('glow-orb-2');
      const dynamicCodeBlock = document.getElementById('dynamic-code-block');

      const heroEngine = new SolsticeEngine(heroStage, heroCanvas, {
        mode: 'planets',
        palette: 'cosmos',
        burstCount: 4,
        gravity: 0.0,
        scale: 1.0,
        orbitTrails: true,
        starfield: true,
        onCount: (n) => { heroCountEl.textContent = n; }
      });

      function updateDynamicCode() {
        const meta = MODE_META[heroEngine.mode];
        dynamicCodeBlock.innerHTML = `<code><span class="tok-kw">import</span> { CelestialSeasonsInput } <span class="tok-kw">from</span> <span class="tok-str">"@/components/solstice/celestial-input"</span>

<span class="tok-kw">export function</span> <span class="tok-fn">SolsticePlayground</span>() {
  <span class="tok-kw">return</span> (
    &lt;<span class="tok-tag">CelestialSeasonsInput</span>
      <span class="tok-attr">mode</span>=<span class="tok-str">"${heroEngine.mode}"</span>
      <span class="tok-attr">palette</span>=<span class="tok-str">"${heroEngine.palette}"</span>
      <span class="tok-attr">burstCount</span>={<span class="tok-num">${heroEngine.burstCount}</span>}
      <span class="tok-attr">gravity</span>={<span class="tok-num">${heroEngine.gravity.toFixed(2)}</span>}
      <span class="tok-attr">scale</span>={<span class="tok-num">${heroEngine.scale.toFixed(1)}</span>}
      <span class="tok-attr">orbitTrails</span>={<span class="tok-kw">${heroEngine.orbitTrails}</span>}
      <span class="tok-attr">caretTracking</span>={<span class="tok-kw">true</span>}
      <span class="tok-attr">sound</span>={<span class="tok-kw">${soundEnabled}</span>}
      <span class="tok-attr">placeholder</span>=<span class="tok-str">"${meta.placeholder}"</span>
    /&gt;
  )
}</code>`;
      }

      let demoTimer = null;
      let isDemoRunning = false;

      function stopDemo() {
        isDemoRunning = false;
        if (demoTimer) {
          clearTimeout(demoTimer);
          demoTimer = null;
        }
      }

      function runDemoType() {
        stopDemo();
        isDemoRunning = true;
        heroInput.value = '';
        const text = MODE_META[heroEngine.mode].demoText;
        let idx = 0;

        function step() {
          if (!isDemoRunning) return;
          if (idx < text.length) {
            const ch = text[idx];
            heroInput.value += ch;
            const pos = getCaretCoords(heroInput, heroStage);
            if (ch === ' ') {
              heroEngine.spawnAt(pos.x, pos.y, heroEngine.burstCount + 2, true);
            } else {
              heroEngine.spawnAt(pos.x, pos.y, heroEngine.burstCount, false);
            }
            idx++;
            demoTimer = setTimeout(step, 70 + Math.random() * 50);
          } else {
            isDemoRunning = false;
          }
        }
        demoTimer = setTimeout(step, 260);
      }

      heroInput.addEventListener('focus', () => {
        if (isDemoRunning) {
          stopDemo();
          heroInput.value = '';
        }
      });

      heroInput.addEventListener('keydown', (e) => {
        if (isDemoRunning) {
          stopDemo();
          heroInput.value = '';
        }
        if (e.key === 'Backspace') {
          const pos = getCaretCoords(heroInput, heroStage);
          heroEngine.triggerGravityPull(pos.x, pos.y);
        } else if (e.key === ' ') {
          const pos = getCaretCoords(heroInput, heroStage);
          heroEngine.spawnAt(pos.x, pos.y, heroEngine.burstCount + 2, true);
          playHarmonicShimmer(heroEngine.mode);
        }
      });

      heroInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        const pos = getCaretCoords(heroInput, heroStage);
        if (heroInput.value.slice(-1) !== ' ') {
          heroEngine.spawnAt(pos.x, pos.y, heroEngine.burstCount, false);
          playModeNote(heroEngine.mode, 1);
        }
      });

      document.getElementById('hero-clear-btn').addEventListener('click', () => {
        stopDemo();
        heroInput.value = '';
        heroInput.focus();
      });

      document.getElementById('demo-type-btn').addEventListener('click', () => {
        document.getElementById('tab-preview-btn').click();
        runDemoType();
      });

      // Sound Toggle
      document.getElementById('hero-sound-btn').addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        document.getElementById('icon-sound-on').classList.toggle('hidden', !soundEnabled);
        document.getElementById('icon-sound-off').classList.toggle('hidden', soundEnabled);
        updateDynamicCode();
        if (soundEnabled) playModeNote(heroEngine.mode, 1.15);
      });

      // Mode Switcher
      function setHeroMode(mode) {
        const meta = MODE_META[mode];
        if (!meta) return;
        heroEngine.mode = mode;
        heroEngine.gravity = meta.defaultGravity;

        // Sync gravity slider
        document.getElementById('slider-gravity').value = meta.defaultGravity;
        document.getElementById('val-gravity').textContent = meta.defaultGravity.toFixed(2);

        // Update UI badges, placeholder, and ambient glows
        heroModeBadge.textContent = meta.label;
        heroLeadingIcon.textContent = meta.icon;
        heroInput.placeholder = meta.placeholder;
        glowOrb1.className = `ambient-orb pointer-events-none absolute -top-24 -left-16 w-96 h-96 rounded-full ${meta.glow1} blur-3xl`;
        glowOrb2.className = `ambient-orb pointer-events-none absolute -bottom-24 -right-16 w-96 h-96 rounded-full ${meta.glow2} blur-3xl`;

        document.querySelectorAll('.mode-pill').forEach((btn) => {
          const active = btn.dataset.mode === mode;
          btn.className = active
            ? 'mode-pill px-3 py-1 rounded-full text-xs font-semibold bg-indigo-600 text-white shadow-sm transition-all'
            : 'mode-pill px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-cosmos-800 text-slate-700 dark:text-slate-200 border border-ivory-200 dark:border-cosmos-700 hover:border-indigo-500/50 transition-all';
        });

        document.querySelectorAll('.sidebar-preset-btn').forEach((btn) => {
          const active = btn.dataset.preset === mode;
          btn.className = active
            ? 'sidebar-preset-btn w-full text-left flex items-center justify-between px-2.5 py-1.5 rounded-lg font-medium bg-indigo-500/12 text-indigo-600 dark:text-indigo-300 border border-indigo-500/25'
            : 'sidebar-preset-btn w-full text-left flex items-center justify-between px-2.5 py-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-ivory-100 dark:hover:bg-cosmos-900 transition-colors';
        });

        updateDynamicCode();
        heroEngine.spawnAt(heroEngine.width / 2, heroEngine.height / 2, 6, true);
        playModeNote(mode, 1.1);
      }

      document.querySelectorAll('.mode-pill').forEach((btn) => {
        btn.addEventListener('click', () => setHeroMode(btn.dataset.mode));
      });

      document.querySelectorAll('.sidebar-preset-btn, .mobile-preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          setHeroMode(btn.dataset.preset);
          document.getElementById('mobile-drawer').classList.add('hidden');
          document.getElementById('preview').scrollIntoView({ behavior: 'smooth' });
        });
      });

      // Palette Switcher
      document.querySelectorAll('.palette-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          heroEngine.palette = btn.dataset.palette;
          document.querySelectorAll('.palette-pill').forEach((p) => {
            const active = p === btn;
            p.classList.toggle('border-2', active);
            p.classList.toggle('border-indigo-500', active);
            p.classList.toggle('font-semibold', active);
            p.classList.toggle('border', !active);
          });
          updateDynamicCode();
          heroEngine.spawnAt(heroEngine.width / 2, heroEngine.height / 2, 5, false);
          playModeNote(heroEngine.mode, 1.2);
        });
      });

      // Sliders & Toggles
      document.getElementById('slider-burst').addEventListener('input', (e) => {
        heroEngine.burstCount = Number(e.target.value);
        document.getElementById('val-burst').textContent = `${e.target.value} / key`;
        updateDynamicCode();
      });

      document.getElementById('slider-gravity').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        heroEngine.gravity = v;
        document.getElementById('val-gravity').textContent = v.toFixed(2);
        updateDynamicCode();
      });

      document.getElementById('slider-scale').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        heroEngine.scale = v;
        document.getElementById('val-scale').textContent = `${v.toFixed(1)}x`;
        updateDynamicCode();
      });

      document.getElementById('toggle-trails').addEventListener('change', (e) => {
        heroEngine.orbitTrails = e.target.checked;
        updateDynamicCode();
      });

      document.getElementById('toggle-starfield').addEventListener('change', (e) => {
        heroEngine.starfield = e.target.checked;
      });

      // ==========================================
      // 6. INITIALIZE LIVE MINI VARIANTS
      // ==========================================
      // Variant 1: Orbital Search Bar
      const orbitalStage = document.getElementById('orbital-stage');
      const orbitalEngine = new SolsticeEngine(
        orbitalStage,
        document.getElementById('orbital-canvas'),
        { mode: 'planets', palette: 'cosmos', burstCount: 3, gravity: 0, scale: 0.72, orbitTrails: true, starfield: true, maxParticles: 80 }
      );
      const orbitalInput = document.getElementById('orbital-input');
      orbitalInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        const pos = getCaretCoords(orbitalInput, orbitalStage);
        orbitalEngine.spawnAt(pos.x, pos.y, 3, false);
        playModeNote('planets', 1.25);
      });

      // Variant 2: Four-Seasons Journal Composer
      const journalStage = document.getElementById('journal-stage');
      const journalEngine = new SolsticeEngine(
        journalStage,
        document.getElementById('journal-canvas'),
        { mode: 'spring', palette: 'pastel', burstCount: 3, gravity: -0.15, scale: 0.78, orbitTrails: false, starfield: false, maxParticles: 80 }
      );
      const journalInput = document.getElementById('journal-input');
      const journalSeasonLabel = document.getElementById('journal-season-label');
      const journalToast = document.getElementById('journal-toast');
      let toastTimer = null;

      journalInput.addEventListener('input', (e) => {
        if (e.inputType && e.inputType.startsWith('delete')) return;
        const pos = getCaretCoords(journalInput, journalStage);
        journalEngine.spawnAt(pos.x, pos.y, 3, false);
        playModeNote(journalEngine.mode, 1.0);
      });

      document.querySelectorAll('.mini-season-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const s = btn.dataset.miniSeason;
          journalEngine.mode = s;
          journalEngine.gravity = MODE_META[s].defaultGravity;
          journalSeasonLabel.textContent = MODE_META[s].label.slice(2).trim();
          document.querySelectorAll('.mini-season-btn').forEach((b) => {
            b.classList.remove('bg-pink-500/20', 'border-pink-400/60', 'bg-indigo-500/20', 'border-indigo-400/60');
            b.classList.add('border-transparent');
          });
          btn.classList.remove('border-transparent');
          btn.classList.add('bg-indigo-500/20', 'border-indigo-400/60');
          journalEngine.spawnAt(journalEngine.width / 2, journalEngine.height * 0.45, 5, true);
          playModeNote(s, 1.1);
        });
      });

      document.getElementById('journal-form').addEventListener('submit', (e) => {
        e.preventDefault();
        journalEngine.spawnAt(journalEngine.width / 2, journalEngine.height * 0.6, 7, true);
        playHarmonicShimmer(journalEngine.mode);
        journalInput.value = '';
        journalToast.classList.remove('opacity-0', 'translate-y-2');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          journalToast.classList.add('opacity-0', 'translate-y-2');
        }, 1800);
      });

      // ==========================================
      // 7. TABS, CLI, COPY, THEME, DRAWER, ⌘K MODAL
      // ==========================================
      const tabPreviewBtn = document.getElementById('tab-preview-btn');
      const tabCodeBtn = document.getElementById('tab-code-btn');
      const panelPreview = document.getElementById('panel-preview');
      const panelCode = document.getElementById('panel-code');

      tabPreviewBtn.addEventListener('click', () => {
        panelPreview.classList.remove('hidden');
        panelCode.classList.add('hidden');
        tabPreviewBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold bg-white dark:bg-cosmos-800 text-slate-900 dark:text-white shadow-sm transition-all';
        tabCodeBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all';
      });

      tabCodeBtn.addEventListener('click', () => {
        panelCode.classList.remove('hidden');
        panelPreview.classList.add('hidden');
        tabCodeBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold bg-white dark:bg-cosmos-800 text-slate-900 dark:text-white shadow-sm transition-all';
        tabPreviewBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all';
      });

      // Theme Toggle
      document.getElementById('theme-toggle-btn').addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        document.getElementById('theme-sun').classList.toggle('hidden', !isDark);
        document.getElementById('theme-moon').classList.toggle('hidden', isDark);
      });

      // CLI Tabs
      const PM_CMDS = {
        npm: '<span class="text-indigo-400">npx</span> solstice-ui@latest add celestial-input',
        pnpm: '<span class="text-indigo-400">pnpm</span> dlx solstice-ui@latest add celestial-input',
        yarn: '<span class="text-indigo-400">npx</span> solstice-ui@latest add celestial-input',
        bun: '<span class="text-indigo-400">bunx</span> --bun solstice-ui@latest add celestial-input'
      };
      document.querySelectorAll('.pm-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('.pm-tab').forEach((t) => {
            t.className = 'pm-tab px-2.5 py-1 rounded text-slate-400 hover:text-white';
          });
          tab.className = 'pm-tab px-2.5 py-1 rounded bg-cosmos-800 text-indigo-300 font-semibold';
          document.getElementById('install-cmd-text').innerHTML = PM_CMDS[tab.dataset.pm];
        });
      });

      // iFrame-safe Copy Buttons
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

          const span = btn.querySelector('span');
          const prev = span.textContent;
          span.textContent = 'Copied!';
          setTimeout(() => { span.textContent = prev; }, 1600);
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

      // ⌘K Command Palette
      const searchModal = document.getElementById('search-modal');
      const modalSearchInput = document.getElementById('modal-search-input');
      const openSearch = () => {
        searchModal.classList.remove('hidden');
        searchModal.classList.add('flex');
        modalSearchInput.value = '';
        modalSearchInput.focus();
        document.querySelectorAll('.cmd-item').forEach((el) => el.classList.remove('hidden'));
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

      modalSearchInput.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        document.querySelectorAll('.cmd-item').forEach((item) => {
          item.classList.toggle('hidden', !item.textContent.toLowerCase().includes(q));
        });
      });

      document.querySelectorAll('.cmd-item').forEach((item) => {
        item.addEventListener('click', () => {
          closeSearch();
          if (item.dataset.cmdMode) {
            setHeroMode(item.dataset.cmdMode);
            document.getElementById('preview').scrollIntoView({ behavior: 'smooth' });
          } else if (item.dataset.cmdJump) {
            const el = document.querySelector(item.dataset.cmdJump);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });

      // Initialize dynamic code & welcome burst on load
      updateDynamicCode();
      window.addEventListener('load', () => {
        heroEngine.spawnAt(heroEngine.width / 2, heroEngine.height / 2, 7, true);
      });
    })();