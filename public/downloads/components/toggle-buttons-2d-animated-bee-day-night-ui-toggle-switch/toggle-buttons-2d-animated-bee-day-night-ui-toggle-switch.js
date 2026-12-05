/* ==========================================================================
       1. CONSTANTS & STORYBOOK BUMBLEBEE / MEADOW FLOWER PALETTE
       ========================================================================== */
    const LOGICAL_W = 320;
    const LOGICAL_H = 124;
    const GROUND_Y = 108;

    // 4 Interactive Meadow Flowers along the track
    const FLOWER_DEFS = [
      { id: 0, x: 68,  stemH: 23, type: 'daisy',     petal: '#fffdf7', center: '#f59e0b', glow: '#fde68a' },
      { id: 1, x: 132, stemH: 20, type: 'lavender',  petal: '#c4b5fd', center: '#fef08a', glow: '#ddd6fe' },
      { id: 2, x: 194, stemH: 22, type: 'tulip',     petal: '#fda4af', center: '#fde047', glow: '#fecdd3' },
      { id: 3, x: 252, stemH: 23, type: 'honeycomb', petal: '#fcd34d', center: '#d97706', glow: '#fef08a' }
    ];

    const BEE = {
      goldHi: '#ffe066',
      goldMid: '#f5a623',
      goldDeep: '#d97706',
      ruff: '#f9c74f',
      stripe: '#2c1d16',
      espresso: '#2c1d16',
      cheek: 'rgba(244, 114, 134, 0.42)',
      wingFill: 'rgba(240, 250, 255, 0.78)',
      wingFar: 'rgba(220, 240, 255, 0.56)',
      wingVein: 'rgba(148, 194, 224, 0.55)',
      contour: 'rgba(66, 40, 20, 0.25)'
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;

    /* ==========================================================================
       2. ILLUSTRATED 320x124 WILDFLOWER MEADOW SVG TRACK + CANVAS MARKUP
       ========================================================================== */
    function createBeeToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'bee-toggle--compact' : '';
      return `
        <button
          type="button"
          class="bee-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Sunlit Meadow Day and Starry Twilight Night Mode"
          data-uid="${uid}"
        >
          <span class="bee-track-clip" aria-hidden="true">
            <svg class="bee-track-svg" viewBox="0 0 320 124" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="98" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#8fd3f4"/>
                  <stop offset="56%" stop-color="#d2f0fb"/>
                  <stop offset="100%" stop-color="#fef5d4"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="98" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#111833"/>
                  <stop offset="56%" stop-color="#1a254d"/>
                  <stop offset="100%" stop-color="#22325c"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe996" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#f7be4a" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#fef3c7" stop-opacity="0.48"/>
                  <stop offset="100%" stop-color="#93c5fd" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day & Night Skies -->
              <rect width="320" height="124" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="320" height="124" fill="url(#${uid}-sky-night)"/>

              <!-- DAY: Rotating Sun & Drifting Clouds -->
              <g class="sun-group">
                <circle cx="64" cy="34" r="28" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f5b83d" stroke-width="2.3" stroke-linecap="round">
                  <line x1="64" y1="11" x2="64" y2="16"/>
                  <line x1="64" y1="52" x2="64" y2="57"/>
                  <line x1="41" y1="34" x2="46" y2="34"/>
                  <line x1="82" y1="34" x2="87" y2="34"/>
                  <line x1="48" y1="18" x2="52" y2="22"/>
                  <line x1="76" y1="46" x2="80" y2="50"/>
                  <line x1="80" y1="18" x2="76" y2="22"/>
                  <line x1="52" y1="46" x2="48" y2="50"/>
                </g>
                <circle cx="64" cy="34" r="12.5" fill="#ffde6b"/>
                <circle cx="60" cy="30" r="3" fill="#fff8d6" opacity="0.85"/>
              </g>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M132 28 C132 23 136.5 19.5 141.5 20.2 C143.5 15 150.5 13.5 155 17 C159.5 15.8 164.5 19 165 23.5 C168.5 24.5 170 28.5 167.5 31.2 C166 32.5 163.5 33 161 33 L136.5 33 C133.5 33 132 30.8 132 28 Z" fill="#fffef9" opacity="0.92"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M204 44 C204 40.5 207.5 38 211.5 38.5 C213 34.8 218.5 33.8 222 36.5 C225.5 35.8 229 38.2 229.5 41.5 C232 42.5 232.8 45.5 231 47.5 L207.5 47.5 C205 47.5 204 46 204 44 Z" fill="#fffaf0" opacity="0.84"/>
                </g>
              </g>

              <!-- NIGHT: Crescent Moon, Twinkling Stars & Glowing Fireflies -->
              <g class="moon-group">
                <circle cx="250" cy="32" r="27" fill="url(#${uid}-moon-glow)"/>
                <path d="M256 17 C246 17.5 239 26 240 36 C241 46 250 52.5 259.5 50.5 C253.2 47.6 249.4 41 250.2 33.8 C251 26.6 255.6 21 261.8 18.8 C260 17.5 258 16.9 256 17 Z" fill="#fff4c7"/>
              </g>

              <g class="stars-night" fill="#fff8d6">
                <path class="star-twinkle s1" d="M124 17 L126 22 L131 24 L126 26 L124 31 L122 26 L117 24 L122 22 Z"/>
                <path class="star-twinkle s2" d="M184 28 L185.5 31.5 L189 33 L185.5 34.5 L184 38 L182.5 34.5 L179 33 L182.5 31.5 Z"/>
                <circle class="star-twinkle s3" cx="88" cy="38" r="2"/>
                <circle class="star-twinkle s4" cx="154" cy="18" r="1.7"/>
                <circle class="star-twinkle s2" cx="44" cy="44" r="1.6"/>
                <circle class="star-twinkle s3" cx="210" cy="20" r="1.8"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="62" cy="68" r="2.2" fill="#fde047"/>
                <circle class="firefly f2" cx="158" cy="60" r="2.0" fill="#fef08a"/>
                <circle class="firefly f3" cx="212" cy="68" r="2.3" fill="#fde047"/>
              </g>

              <!-- Distant Rolling Meadow Hills -->
              <path class="hill-far" d="M-10 96 Q56 68 122 86 Q192 64 260 84 Q298 72 330 86 L330 124 L-10 124 Z"/>
              <path class="hill-mid" d="M-10 100 Q74 80 152 94 Q228 78 296 92 Q316 88 330 94 L330 124 L-10 124 Z"/>

              <!-- Foreground Meadow Ground -->
              <path class="meadow-base" d="M-10 103 Q84 99 164 102 T330 101 L330 124 L-10 124 Z"/>
              <path class="meadow-deep" d="M-10 112 Q92 109 176 112 T330 111 L330 124 L-10 124 Z"/>
            </svg>

            <!-- High-DPI 60fps 2D Canvas: Spring Flowers, Dotted Trail, Pollen & Storybook Bee -->
            <canvas class="bee-canvas"></canvas>
          </span>

          <!-- Crisp Inner Bevel Rim -->
          <span class="bee-track-rim" aria-hidden="true"></span>
        </button>
      `;
    }

    /* ==========================================================================
       3. PROCEDURAL WEB AUDIO API SOUND ENGINE (ZERO EXTERNAL FILES)
       ========================================================================== */
    class BeeAudioEngine {
      constructor() {
        this.ctx = null;
        this.enabled = true;
      }

      init() {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      }

      /* Crisp soft switch click */
      playToggleClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.032);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.042);
      }

      /* Friendly soft bumblebee buzz hum synced to a hop arc */
      playHopBuzz(durationSec = 0.34, pitchLift = 1) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const dur = clamp(durationSec, 0.18, 0.85);

        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        const baseFreq = 185 * pitchLift;
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.24, now + dur * 0.45);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.96, now + dur);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(460, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.048, now + dur * 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      }

      /* Playful bouncy petal "boing/pop" marimba note on each flower bounce */
      playFlowerPop(stepIndex = 0, descending = false) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const ascNotes = [523.25, 659.25, 783.99, 880.0];
        const descNotes = [659.25, 587.33, 523.25, 440.0];
        const notes = descending ? descNotes : ascNotes;
        const freq = notes[stepIndex % notes.length];

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 0.82, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.042);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.075, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
      }

      /* Soft sleepy chime when tucking in for Night Mode */
      playSleepChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        [523.25, 440.0, 392.0].forEach((freq, i) => {
          const t = now + i * 0.095;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.052, t + 0.018);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.38);
        });
      }
    }

    /* ==========================================================================
       4. REUSABLE HIGH-DPI 2D CANVAS STORYBOOK BEE & SPRING FLOWER ENGINE
       ========================================================================== */
    class BeeEngine {
      constructor(buttonEl, isCompact = false) {
        this.btn = buttonEl;
        this.canvas = buttonEl.querySelector('.bee-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.isCompact = isCompact;

        this.isHovered = false;
        this.hoverBlend = 0;
        this.trail = [];
        this.particles = [];
        this.sleepZs = [];
        this.nextZTimer = 0.55;

        this.resize();
        window.addEventListener('resize', () => this.resize());
      }

      resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 3);
        const w = this.isCompact ? 120 : LOGICAL_W;
        const h = this.isCompact ? 46 : LOGICAL_H;
        this.canvas.width = Math.round(w * dpr);
        this.canvas.height = Math.round(h * dpr);
        this.scaleX = (w * dpr) / LOGICAL_W;
        this.scaleY = (h * dpr) / LOGICAL_H;
      }

      addTrailDot(x, y) {
        this.trail.push({ x, y, life: 0, maxLife: 1.55 });
      }

      spawnPollenBurst(x, y, count = 7, color = '#fde047') {
        const n = this.isCompact ? Math.min(count, 4) : count;
        for (let i = 0; i < n; i++) {
          const ang = -Math.PI * (0.1 + Math.random() * 0.8);
          const spd = 16 + Math.random() * 28;
          this.particles.push({
            type: i % 3 === 0 ? 'sparkle' : 'pollen',
            x: x + (Math.random() - 0.5) * 10,
            y: y - 4 + (Math.random() - 0.5) * 4,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 6,
            r: 1.8 + Math.random() * 1.8,
            life: 0,
            maxLife: 0.58 + Math.random() * 0.3,
            color: i % 2 === 0 ? color : '#fffbeb'
          });
        }
      }

      updateEffects(dt, sim) {
        const targetHover = this.isHovered ? 1 : 0;
        this.hoverBlend += (targetHover - this.hoverBlend) * Math.min(1, dt * 8);

        for (let i = this.trail.length - 1; i >= 0; i--) {
          this.trail[i].life += dt;
          if (this.trail[i].life >= this.trail[i].maxLife) {
            this.trail.splice(i, 1);
          }
        }

        for (let i = this.particles.length - 1; i >= 0; i--) {
          const p = this.particles[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            this.particles.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 28 * dt;
          p.vx *= 0.96;
        }

        // Floating 'z Z' sleep letters in Night Mode
        if (sim.state === 'SLEEPING_NIGHT' && !this.isCompact && this.hoverBlend < 0.35) {
          this.nextZTimer -= dt;
          if (this.nextZTimer <= 0) {
            this.nextZTimer = 1.05;
            this.sleepZs.push({
              x: FLOWER_DEFS[3].x - 14 + (Math.random() - 0.5) * 6,
              y: GROUND_Y - FLOWER_DEFS[3].stemH - 22,
              char: Math.random() > 0.45 ? 'Z' : 'z',
              size: Math.random() > 0.45 ? 13 : 10,
              life: 0,
              maxLife: 2.1
            });
          }
        }
        for (let i = this.sleepZs.length - 1; i >= 0; i--) {
          const z = this.sleepZs[i];
          z.life += dt;
          if (z.life >= z.maxLife || sim.state !== 'SLEEPING_NIGHT') {
            this.sleepZs.splice(i, 1);
            continue;
          }
          z.x -= 5.5 * dt;
          z.y -= 12 * dt;
        }
      }

      /* Draw 4 Interactive Spring-Physics Meadow Flowers */
      drawFlowers(ctx, sim) {
        const nightMix = sim.nightMix;

        FLOWER_DEFS.forEach((f, idx) => {
          const phys = sim.flowers[idx];
          const sway = Math.sin(sim.time * 2.1 + idx * 1.4) * 0.045 + phys.bend;
          const compY = phys.squish * 7.5;
          const topX = f.x + sway * f.stemH;
          const topY = GROUND_Y - f.stemH + compY;

          ctx.save();
          // Curved green stem
          ctx.strokeStyle = nightMix > 0.5 ? '#265c52' : '#4a9642';
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(f.x, GROUND_Y + 2);
          ctx.quadraticCurveTo(f.x + sway * f.stemH * 0.45, GROUND_Y - f.stemH * 0.5 + compY * 0.5, topX, topY);
          ctx.stroke();

          // Small side leaves
          ctx.fillStyle = nightMix > 0.5 ? '#23544b' : '#58a84c';
          ctx.beginPath();
          ctx.ellipse(f.x - 5 + sway * 6, GROUND_Y - 8, 5.2, 2.3, -0.45, 0, Math.PI * 2);
          ctx.ellipse(f.x + 5 + sway * 6, GROUND_Y - 11, 4.8, 2.1, 0.45, 0, Math.PI * 2);
          ctx.fill();

          // Blossom head with spring-squish transform
          ctx.translate(topX, topY);
          ctx.rotate(sway * 0.8);
          const sqX = 1 + phys.squish * 0.22;
          const sqY = 1 - phys.squish * 0.24;
          ctx.scale(sqX, sqY);

          // Soft Night bioluminescent petal aura
          if (nightMix > 0.05) {
            const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 20);
            aura.addColorStop(0, f.glow);
            aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.globalAlpha = nightMix * 0.34;
            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.arc(0, 0, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }

          // Petals slightly tuck upward in Night Mode
          const tuck = nightMix * 0.16;

          if (f.type === 'daisy') {
            ctx.fillStyle = f.petal;
            for (let p = 0; p < 8; p++) {
              const a = (p / 8) * Math.PI * 2;
              ctx.save();
              ctx.rotate(a);
              ctx.beginPath();
              ctx.ellipse(0, -7.2 + tuck * 4, 3.0, 5.6 - tuck * 2, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
            ctx.fillStyle = f.center;
            ctx.beginPath();
            ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(-1.2, -1.2, 1.5, 0, Math.PI * 2);
            ctx.fill();
          } else if (f.type === 'lavender') {
            ctx.fillStyle = f.petal;
            for (let p = 0; p < 6; p++) {
              const a = (p / 6) * Math.PI * 2 - Math.PI / 6;
              ctx.save();
              ctx.rotate(a);
              ctx.beginPath();
              ctx.ellipse(0, -6.0 + tuck * 3, 3.4, 5.0 - tuck * 1.5, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
            ctx.fillStyle = f.center;
            ctx.beginPath();
            ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
            ctx.fill();
          } else if (f.type === 'tulip') {
            ctx.fillStyle = f.petal;
            ctx.beginPath();
            ctx.ellipse(-4.5, -2.5, 4.2, 7.0, -0.35 + tuck, 0, Math.PI * 2);
            ctx.ellipse(4.5, -2.5, 4.2, 7.0, 0.35 - tuck, 0, Math.PI * 2);
            ctx.ellipse(0, -4.0, 4.6, 7.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = f.center;
            ctx.beginPath();
            ctx.ellipse(0, -1.0, 3.4, 2.2, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Cozy Golden-Petal Sleep Blossom (Night Perch)
            ctx.fillStyle = f.petal;
            for (let p = 0; p < 7; p++) {
              const a = (p / 7) * Math.PI * 2;
              ctx.save();
              ctx.rotate(a);
              ctx.beginPath();
              ctx.ellipse(0, -7.8 + tuck * 4, 4.0, 6.2 - tuck * 1.5, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
            ctx.fillStyle = f.center;
            ctx.beginPath();
            ctx.ellipse(0, 0, 6.2, 4.8, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.ellipse(0, -0.8, 3.6, 2.2, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        });
      }

      /* Fading Dotted Cream-Gold Flight Trail */
      drawFlightTrail(ctx, nightMix) {
        if (!this.trail.length) return;
        ctx.save();
        for (const pt of this.trail) {
          const alpha = clamp(1 - pt.life / pt.maxLife, 0, 1);
          const r = 1.4 + alpha * 1.3;
          ctx.fillStyle = nightMix > 0.5
            ? `rgba(254, 240, 138, ${alpha * 0.65})`
            : `rgba(255, 250, 224, ${alpha * 0.82})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      drawParticlesAndZs(ctx) {
        for (const p of this.particles) {
          const t = p.life / p.maxLife;
          const alpha = Math.sin(Math.min(1, t) * Math.PI);
          ctx.save();
          ctx.globalAlpha = clamp(alpha, 0, 1);
          ctx.fillStyle = p.color;
          if (p.type === 'pollen') {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * (0.6 + alpha * 0.5), 0, Math.PI * 2);
            ctx.fill();
          } else {
            const s = p.r * 1.35 * (0.65 + alpha * 0.5);
            ctx.translate(p.x, p.y);
            ctx.beginPath();
            ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0);
            ctx.quadraticCurveTo(0, 0, 0, s); ctx.quadraticCurveTo(0, 0, -s, 0);
            ctx.quadraticCurveTo(0, 0, 0, -s);
            ctx.fill();
          }
          ctx.restore();
        }

        for (const z of this.sleepZs) {
          const t = z.life / z.maxLife;
          ctx.save();
          ctx.globalAlpha = clamp(Math.sin(t * Math.PI) * 0.86, 0, 1);
          ctx.fillStyle = '#fce38a';
          ctx.font = `800 ${z.size}px 'SF Pro Rounded', sans-serif`;
          ctx.fillText(z.char, z.x, z.y);
          ctx.restore();
        }
      }

      /* Iridescent Translucent Teardrop Wing with Delicate Inner Veins */
      drawWing(ctx, wx, wy, angle, isFar) {
        ctx.save();
        ctx.translate(wx, wy);
        ctx.rotate(angle);

        ctx.fillStyle = isFar ? BEE.wingFar : BEE.wingFill;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-5, -14, 7, -20, 11, -11);
        ctx.bezierCurveTo(13, -5, 5, 1, 0, 0);
        ctx.closePath();
        ctx.fill();

        // Delicate inner wing vein & sheen
        ctx.strokeStyle = BEE.wingVein;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(1, -1);
        ctx.quadraticCurveTo(3, -8, 7, -11);
        ctx.moveTo(2.5, -5.5);
        ctx.lineTo(7.5, -6.5);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      }

      /* ======================================================================
         MASTER 60FPS ZERO-DISJOINT STORYBOOK BUMBLEBEE RENDERER
         ====================================================================== */
      render(sim) {
        const ctx = this.ctx;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.scale(this.scaleX, this.scaleY);

        // 1. Dotted flight trail behind everything
        this.drawFlightTrail(ctx, sim.nightMix);

        // 2. Interactive Spring-Physics Meadow Flowers
        this.drawFlowers(ctx, sim);

        const isSleeping = sim.state === 'SLEEPING_NIGHT';
        const isHopping = sim.state === 'HOPPING_RIGHT' || sim.state === 'HOPPING_LEFT' || sim.state === 'BUZZ_DANCE';
        const isAwakeDay = sim.state === 'AWAKE_DAY';

        // Dynamic Hover/Breath offset
        const hoverBob = isAwakeDay
          ? Math.sin(sim.time * 4.4) * 3.8 + (this.isHovered ? -Math.abs(Math.sin(sim.time * 10)) * 5 : 0)
          : (isSleeping ? Math.sin(sim.time * 2.0) * 0.9 : 0);
        const bx = sim.x + (isAwakeDay ? Math.sin(sim.time * 2.2) * 3.5 : 0);
        const by = sim.y + hoverBob;

        // Dynamic Ground Contact Shadow
        const heightAboveGround = clamp(GROUND_Y - by, 10, 72);
        const shadowScale = clamp(1 - (heightAboveGround - 14) / 72, 0.35, 1);
        ctx.save();
        ctx.fillStyle = sim.nightMix > 0.5 ? 'rgba(6, 10, 26, 0.44)' : 'rgba(54, 48, 22, 0.18)';
        ctx.beginPath();
        ctx.ellipse(bx, GROUND_Y + 1, 14 * shadowScale, 3.2 * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Transform into Bee Local Space
        ctx.save();
        ctx.translate(bx, by);
        const safeFace = Math.abs(sim.facingX) < 0.08 ? (sim.facingX >= 0 ? 0.08 : -0.08) : sim.facingX;
        const tilt = isHopping ? clamp(sim.vy * 0.0022, -0.32, 0.32) : (isAwakeDay ? Math.sin(sim.time * 3.2) * 0.06 : 0.05);
        ctx.scale(safeFace * sim.scaleX, sim.scaleY);
        ctx.rotate(tilt);

        // Wing flutter angle (high-frequency when awake/hopping, neatly folded when sleeping)
        const wingFold = isSleeping ? 0.72 : 0;
        const flutterFreq = isHopping ? 52 : (this.isHovered ? 48 : 34);
        const flutter = isSleeping ? 0 : Math.sin(sim.time * flutterFreq) * (isHopping ? 0.52 : 0.36);

        // 3. Far Iridescent Wing
        this.drawWing(ctx, -3, -9, -0.45 + flutter * 0.85 - wingFold * 0.55, true);

        // 4. Tiny Tucked Espresso Feet (4 soft nubs)
        ctx.fillStyle = BEE.espresso;
        const footDrop = isSleeping ? 0.5 : (isHopping ? -1.0 : 0.8);
        [-6, -2, 3, 7].forEach((fx, i) => {
          ctx.beginPath();
          ctx.ellipse(fx, 10.5 + footDrop + (i % 2) * 0.6, 1.8, 2.5, isHopping ? -0.35 : 0.15, 0, Math.PI * 2);
          ctx.fill();
        });

        // 5. Tiny Cute Rounded Stinger Nub at Rear
        ctx.fillStyle = BEE.espresso;
        ctx.beginPath();
        ctx.moveTo(-14.5, 0.5);
        ctx.quadraticCurveTo(-19.5, 1.8, -15.0, 4.2);
        ctx.closePath();
        ctx.fill();

        // 6. Plump Fuzzy Honey-Gold Oval/Teardrop Body + Clipped Curved Stripes
        const bodyGrad = ctx.createRadialGradient(4, -5, 2, 0, 0, 18);
        bodyGrad.addColorStop(0, BEE.goldHi);
        bodyGrad.addColorStop(0.58, BEE.goldMid);
        bodyGrad.addColorStop(1, BEE.goldDeep);

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, 0, 15.5, 12.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = bodyGrad;
        ctx.fill();
        ctx.clip();

        // Clipped Curved Espresso Stripes wrapping naturally around torso contour
        ctx.strokeStyle = BEE.stripe;
        ctx.lineWidth = 4.2;
        ctx.lineCap = 'round';
        [-9.5, -2.5].forEach((sx) => {
          ctx.beginPath();
          ctx.moveTo(sx + 1.5, -13);
          ctx.quadraticCurveTo(sx - 2.5, 0, sx + 1.5, 13);
          ctx.stroke();
        });

        // Soft Volumetric Top Highlight
        ctx.fillStyle = 'rgba(255, 252, 224, 0.34)';
        ctx.beginPath();
        ctx.ellipse(2, -7.2, 10, 3.6, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Soft Warm Contour around body
        ctx.strokeStyle = BEE.contour;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.ellipse(0, 0, 15.5, 12.2, 0, 0, Math.PI * 2);
        ctx.stroke();

        // 7. Soft Warm-Amber Fuzzy Neck/Chest Ruff
        ctx.fillStyle = BEE.ruff;
        ctx.beginPath();
        ctx.arc(4.5, -6.5, 3.2, 0, Math.PI * 2);
        ctx.arc(5.5, 0, 3.4, 0, Math.PI * 2);
        ctx.arc(4.2, 6.2, 3.0, 0, Math.PI * 2);
        ctx.fill();

        // 8. Spring-Physics Espresso Antennae with Golden Bobble Tips
        const antLag = sim.antAngle + (isSleeping && this.hoverBlend > 0.2 ? Math.sin(sim.time * 16) * 0.14 : 0);
        [
          { bx: 10.5, by: -8.5, tx: 16.5, ty: -18.0 },
          { bx: 7.5,  by: -9.5, tx: 12.0, ty: -19.2 }
        ].forEach((a, i) => {
          const swing = antLag * (i === 0 ? 7.5 : 6.0);
          ctx.strokeStyle = BEE.espresso;
          ctx.lineWidth = 1.45;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(a.bx, a.by);
          ctx.quadraticCurveTo(a.bx + 2 + swing * 0.4, a.by - 6, a.tx + swing, a.ty);
          ctx.stroke();

          ctx.fillStyle = BEE.goldHi;
          ctx.beginPath();
          ctx.arc(a.tx + swing, a.ty, 2.0, 0, Math.PI * 2);
          ctx.fill();
        });

        // 9. Expressive Merged Face (Cheeks, Eyes, Smile)
        ctx.fillStyle = BEE.cheek;
        ctx.beginPath();
        ctx.ellipse(10.8, 3.0, 2.8, 1.8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Sweet tiny smile
        ctx.strokeStyle = BEE.espresso;
        ctx.lineWidth = 1.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(11.8, 2.2, 2.0, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        // Eyes: Happy ^ ^ during joyful hops, closed arcs at night (with hover peek), cursor tracking in Day
        if (isHopping) {
          ctx.strokeStyle = BEE.espresso;
          ctx.lineWidth = 1.75;
          ctx.beginPath();
          ctx.arc(10.2, -1.6, 2.4, Math.PI * 1.12, Math.PI * 1.88);
          ctx.stroke();
        } else if (isSleeping) {
          if (this.hoverBlend > 0.25) {
            ctx.fillStyle = BEE.espresso;
            ctx.beginPath();
            ctx.ellipse(10.2, -1.8, 2.3, 2.1 * this.hoverBlend, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(9.5, -2.5, 0.8 * this.hoverBlend, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.strokeStyle = BEE.espresso;
            ctx.lineWidth = 1.65;
            ctx.beginPath();
            ctx.arc(10.2, -1.8, 2.3, 0.15 * Math.PI, 0.85 * Math.PI);
            ctx.stroke();
          }
        } else if (sim.isBlinking) {
          ctx.strokeStyle = BEE.espresso;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(8.0, -1.8);
          ctx.lineTo(12.4, -1.8);
          ctx.stroke();
        } else {
          // Smooth live mouse-cursor pupil tracking
          const rect = this.btn.getBoundingClientRect();
          const eyeScreenX = rect.left + rect.width * (bx / LOGICAL_W);
          const eyeScreenY = rect.top + rect.height * (by / LOGICAL_H);
          const dx = (sim.pointerX - eyeScreenX) * (safeFace >= 0 ? 1 : -1);
          const dy = sim.pointerY - eyeScreenY;
          const ang = Math.atan2(dy, dx);
          const dist = Math.min(Math.hypot(dx, dy) / 70, 1);
          const px = Math.cos(ang) * dist * 0.9;
          const py = Math.sin(ang) * dist * 0.85;

          ctx.fillStyle = BEE.espresso;
          ctx.beginPath();
          ctx.arc(10.2 + px * 0.45, -2.0 + py * 0.45, 2.6, 0, Math.PI * 2);
          ctx.fill();
          // Twin white catchlights
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(9.4 + px * 0.45, -2.9 + py * 0.45, 0.95, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(11.1 + px * 0.35, -1.1 + py * 0.35, 0.45, 0, Math.PI * 2);
          ctx.fill();
        }

        // 10. Near Iridescent Wing
        this.drawWing(ctx, -1, -7.5, -0.22 - flutter - wingFold * 0.72, false);

        ctx.restore();

        // 11. Pollen Sparkles & Sleep Letters on top
        this.drawParticlesAndZs(ctx);
        ctx.restore();
      }
    }

    /* ==========================================================================
       5. INTERRUPTION-SAFE MULTI-HOP STATE MACHINE & 60FPS ANIMATION LOOP
       ========================================================================== */
    const audio = new BeeAudioEngine();

    document.getElementById('heroToggleMount').innerHTML = createBeeToggleMarkup('bee-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createBeeToggleMarkup('bee-mini', true);

    const allToggleEls = Array.from(document.querySelectorAll('.bee-toggle'));
    const engines = allToggleEls.map((el) => new BeeEngine(el, el.classList.contains('bee-toggle--compact')));

    const statusPill = document.getElementById('statusPill');
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const metricPalette = document.getElementById('metricPalette');
    const metricActivity = document.getElementById('metricActivity');
    const metricBlossoms = document.getElementById('metricBlossoms');
    const rootStyle = document.documentElement.style;

    function flowerPerchY(idx, sleeping = false) {
      return GROUND_Y - FLOWER_DEFS[idx].stemH - (sleeping ? 12 : 21);
    }

    const sim = {
      targetNight: false,
      state: 'AWAKE_DAY', // AWAKE_DAY | HOPPING_RIGHT | SETTLING_NIGHT | SLEEPING_NIGHT | WAKING_DAY | HOPPING_LEFT | BUZZ_DANCE
      x: FLOWER_DEFS[0].x,
      y: flowerPerchY(0, false),
      vy: 0,
      facingX: 1,
      scaleX: 1,
      scaleY: 1,
      nightMix: 0,
      // Antenna spring-damper physics
      antAngle: 0,
      antVel: 0,
      // 4 Flower spring-damper states
      flowers: FLOWER_DEFS.map(() => ({ bend: 0, bendVel: 0, squish: 0, squishVel: 0 })),
      // Hop queue for multi-hop sequences
      hopQueue: [],
      curHop: null,
      trailAccum: 0,
      hopStepCount: 0,
      microHopTimer: 3.4,
      speedMult: 1,
      soundOn: true,
      time: 0,
      pointerX: window.innerWidth / 2,
      pointerY: window.innerHeight / 2,
      isBlinking: false
    };

    function impulseFlower(idx, bendKick = 0.25, squishKick = 0.65) {
      const f = sim.flowers[idx];
      if (!f) return;
      f.bendVel += bendKick * 4.5;
      f.squishVel += squishKick * 7.5;
      engines.forEach((e) => e.spawnPollenBurst(FLOWER_DEFS[idx].x, GROUND_Y - FLOWER_DEFS[idx].stemH, 7, FLOWER_DEFS[idx].glow));
    }

    function updateTelemetry() {
      document.body.classList.toggle('night', sim.targetNight);
      allToggleEls.forEach((btn) => {
        btn.classList.toggle('is-night', sim.targetNight);
        btn.setAttribute('aria-checked', String(sim.targetNight));
      });

      const isHopping = sim.state !== 'AWAKE_DAY' && sim.state !== 'SLEEPING_NIGHT';
      statusPill.classList.toggle('is-hopping', isHopping);

      const labels = {
        AWAKE_DAY: 'Hovering · Day',
        HOPPING_RIGHT: 'Hopping Right →',
        SETTLING_NIGHT: 'Snoozing · Night',
        SLEEPING_NIGHT: 'Snoozing · Night',
        WAKING_DAY: 'Hopping Left ←',
        HOPPING_LEFT: 'Hopping Left ←',
        BUZZ_DANCE: 'Zig-Zag Hop!'
      };
      statusText.textContent = labels[sim.state];

      previewBadge.textContent = sim.targetNight ? 'Starry Twilight' : 'Sunlit Meadow';
      metricPalette.textContent = sim.targetNight ? 'Twilight Indigo' : 'Honey Cream';
      metricActivity.textContent = sim.state === 'BUZZ_DANCE'
        ? 'Zig-Zag Dancing!'
        : (isHopping ? 'Flower Hopping' : (sim.targetNight ? 'Cozy Snoozing' : 'Pollinating'));
      metricBlossoms.textContent = sim.targetNight ? 'Soft Moonlit Glow' : 'Open & Sunlit';
    }

    function startNextHop() {
      if (!sim.hopQueue.length) {
        sim.curHop = null;
        if (sim.state === 'HOPPING_RIGHT') {
          sim.state = 'SLEEPING_NIGHT';
          audio.playSleepChime();
          updateTelemetry();
        } else if (sim.state === 'HOPPING_LEFT') {
          sim.state = 'AWAKE_DAY';
          updateTelemetry();
        } else if (sim.state === 'BUZZ_DANCE') {
          sim.state = sim.targetNight ? 'SLEEPING_NIGHT' : 'AWAKE_DAY';
          if (sim.targetNight) audio.playSleepChime();
          updateTelemetry();
        }
        return;
      }

      const next = sim.hopQueue.shift();
      sim.curHop = {
        startX: sim.x,
        startY: sim.y,
        endX: FLOWER_DEFS[next.flowerIdx].x,
        endY: flowerPerchY(next.flowerIdx, next.sleepEnd),
        arcH: next.arcH,
        dur: next.dur,
        flowerIdx: next.flowerIdx,
        t: 0,
        descending: next.descending || false
      };

      // Takeoff anticipation stretch + buzz audio
      sim.scaleX = 0.84;
      sim.scaleY = 1.2;
      sim.antVel -= 4.2;
      audio.playHopBuzz(next.dur * sim.speedMult, 1 + (sim.hopStepCount % 3) * 0.08);
    }

    function setNightMode(nextNight) {
      if (sim.targetNight === nextNight && (sim.state === 'AWAKE_DAY' || sim.state === 'SLEEPING_NIGHT')) return;
      sim.targetNight = nextNight;
      audio.playToggleClick();

      if (prefersReducedMotion) {
        const idx = nextNight ? 3 : 0;
        sim.x = FLOWER_DEFS[idx].x;
        sim.y = flowerPerchY(idx, nextNight);
        sim.facingX = nextNight ? -1 : 1;
        sim.nightMix = nextNight ? 1 : 0;
        sim.hopQueue = [];
        sim.curHop = null;
        sim.state = nextNight ? 'SLEEPING_NIGHT' : 'AWAKE_DAY';
        updateTelemetry();
        if (nextNight) audio.playSleepChime();
        return;
      }

      sim.hopQueue = [];
      sim.curHop = null;
      sim.hopStepCount = 0;

      if (nextNight) {
        // 3-hop zig-zag flower-to-flower jump sequence: 68 -> 132 -> 194 -> 252
        sim.state = 'HOPPING_RIGHT';
        if (sim.x < 115) sim.hopQueue.push({ flowerIdx: 1, arcH: 38, dur: 0.34, sleepEnd: false });
        if (sim.x < 178) sim.hopQueue.push({ flowerIdx: 2, arcH: 46, dur: 0.36, sleepEnd: false });
        sim.hopQueue.push({ flowerIdx: 3, arcH: 36, dur: 0.36, sleepEnd: true, descending: true });
      } else {
        // Reverse 3-hop sequence: 252 -> 194 -> 132 -> 68
        sim.state = 'HOPPING_LEFT';
        if (sim.x > 210) sim.hopQueue.push({ flowerIdx: 2, arcH: 38, dur: 0.34, sleepEnd: false });
        if (sim.x > 148) sim.hopQueue.push({ flowerIdx: 1, arcH: 46, dur: 0.35, sleepEnd: false });
        sim.hopQueue.push({ flowerIdx: 0, arcH: 36, dur: 0.35, sleepEnd: false });
      }
      updateTelemetry();
      startNextHop();
    }

    /* Action Button: Buzz & Hop! (4-hop playful zig-zag dance between flowers) */
    function triggerBuzzAndHop() {
      if (prefersReducedMotion) return;
      sim.state = 'BUZZ_DANCE';
      sim.hopQueue = [];
      sim.curHop = null;
      sim.hopStepCount = 0;

      const homeIdx = sim.targetNight ? 3 : 0;
      const picks = [1, 2, homeIdx === 0 ? 2 : 1, homeIdx];
      picks.forEach((idx, i) => {
        sim.hopQueue.push({
          flowerIdx: idx,
          arcH: i % 2 === 0 ? 44 : 34,
          dur: 0.32,
          sleepEnd: i === picks.length - 1 && sim.targetNight
        });
      });
      updateTelemetry();
      startNextHop();
    }

    // Bind Toggle & Hover Listeners
    allToggleEls.forEach((btn, idx) => {
      btn.addEventListener('click', () => setNightMode(!sim.targetNight));
      btn.addEventListener('pointerenter', () => {
        engines[idx].isHovered = true;
        if (sim.state === 'AWAKE_DAY') {
          impulseFlower(0, 0.2, 0.45);
          sim.scaleX = 1.15;
          sim.scaleY = 0.86;
        }
      });
      btn.addEventListener('pointerleave', () => {
        engines[idx].isHovered = false;
      });
    });

    window.addEventListener('pointermove', (e) => {
      sim.pointerX = e.clientX;
      sim.pointerY = e.clientY;
    }, { passive: true });

    // Natural randomized blinking in Day Mode
    function scheduleBlink() {
      setTimeout(() => {
        if (sim.state === 'AWAKE_DAY') {
          sim.isBlinking = true;
          setTimeout(() => { sim.isBlinking = false; }, 130);
        }
        scheduleBlink();
      }, 2200 + Math.random() * 3200);
    }
    scheduleBlink();

    // Main 60fps Animation Loop (dt clamped for tab-switch safety)
    let lastTs = performance.now();
    function tick(now) {
      const rawDt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const dt = rawDt / sim.speedMult;
      sim.time += dt;

      // Smooth Day/Night blend for Canvas flowers & trail
      const targetMix = sim.targetNight ? 1 : 0;
      sim.nightMix += (targetMix - sim.nightMix) * Math.min(1, dt * 3.8);

      // Spring-relax squash & stretch back to (1, 1)
      sim.scaleX += (1 - sim.scaleX) * Math.min(1, dt * 11);
      sim.scaleY += (1 - sim.scaleY) * Math.min(1, dt * 11);

      // Update active multi-hop arc
      let antTarget = 0;
      if (sim.curHop) {
        const h = sim.curHop;
        const prevY = sim.y;
        h.t += dt / h.dur;
        const u = clamp(h.t, 0, 1);

        const dir = h.endX >= h.startX ? 1 : -1;
        sim.facingX = clamp(sim.facingX + dir * dt * 9.5, -1, 1);

        sim.x = lerp(h.startX, h.endX, u);
        sim.y = lerp(h.startY, h.endY, u) - Math.sin(u * Math.PI) * h.arcH;
        sim.vy = (sim.y - prevY) / Math.max(dt, 0.001);
        antTarget = -dir * 0.35;

        // Dotted flight trail
        sim.trailAccum += dt;
        if (sim.trailAccum >= 0.036) {
          sim.trailAccum = 0;
          engines.forEach((e) => e.addTrailDot(sim.x - dir * 8, sim.y + 3));
        }

        if (h.t >= 1) {
          sim.x = h.endX;
          sim.y = h.endY;
          sim.vy = 0;
          // Bouncy flower landing squash + pollen burst + marimba pop
          sim.scaleX = 1.22;
          sim.scaleY = 0.8;
          impulseFlower(h.flowerIdx, dir * 0.32, 0.72);
          audio.playFlowerPop(sim.hopStepCount++, h.descending);
          startNextHop();
        }
      } else if (sim.state === 'AWAKE_DAY') {
        sim.facingX = Math.min(1, sim.facingX + dt * 7);
        sim.x += (FLOWER_DEFS[0].x - sim.x) * Math.min(1, dt * 6);
        sim.y += (flowerPerchY(0, false) - sim.y) * Math.min(1, dt * 6);
        antTarget = Math.sin(sim.time * 4.4) * 0.1;

        // Occasional playful spontaneous micro-hop on the daisy
        sim.microHopTimer -= dt;
        if (sim.microHopTimer <= 0) {
          sim.microHopTimer = 3.6 + Math.random() * 2.5;
          impulseFlower(0, 0.16, 0.4);
          sim.scaleX = 0.88;
          sim.scaleY = 1.15;
        }
      } else if (sim.state === 'SLEEPING_NIGHT') {
        sim.facingX = Math.max(-1, sim.facingX - dt * 7);
        sim.x += (FLOWER_DEFS[3].x - sim.x) * Math.min(1, dt * 6);
        sim.y += (flowerPerchY(3, true) - sim.y) * Math.min(1, dt * 6);
        antTarget = -0.15;
      }

      // Real spring-damper physics for Bee Antennae
      const antForce = (antTarget - sim.antAngle) * 140 - sim.antVel * 11;
      sim.antVel += antForce * dt;
      sim.antAngle += sim.antVel * dt;

      // Real spring-damper physics for all 4 Meadow Flowers
      sim.flowers.forEach((f) => {
        const bForce = -f.bend * 110 - f.bendVel * 8.5;
        f.bendVel += bForce * dt;
        f.bend += f.bendVel * dt;

        const sForce = -f.squish * 135 - f.squishVel * 10;
        f.squishVel += sForce * dt;
        f.squish += f.squishVel * dt;
      });

      engines.forEach((eng) => {
        eng.updateEffects(dt, sim);
        eng.render(sim);
      });

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    /* ==========================================================================
       6. CONTROL BAR INTERACTIONS
       ========================================================================== */
    const btnSound = document.getElementById('btnSound');
    const labelSound = document.getElementById('labelSound');
    const iconSound = document.getElementById('iconSound');

    btnSound.addEventListener('click', () => {
      sim.soundOn = !sim.soundOn;
      audio.enabled = sim.soundOn;
      btnSound.classList.toggle('is-active', sim.soundOn);
      btnSound.setAttribute('aria-pressed', String(sim.soundOn));
      labelSound.textContent = sim.soundOn ? 'Sound ON' : 'Sound OFF';
      iconSound.innerHTML = sim.soundOn
        ? `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>`
        : `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
    });

    document.getElementById('btnBuzzHop').addEventListener('click', triggerBuzzAndHop);

    const speedBtns = document.querySelectorAll('[data-speed]');
    speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mult = parseFloat(btn.dataset.speed);
        sim.speedMult = mult;
        rootStyle.setProperty('--dur-mult', mult);
        speedBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });

    const sizeBtns = document.querySelectorAll('[data-size]');
    sizeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const scale = parseFloat(btn.dataset.size);
        rootStyle.setProperty('--toggle-scale', scale);
        sizeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });