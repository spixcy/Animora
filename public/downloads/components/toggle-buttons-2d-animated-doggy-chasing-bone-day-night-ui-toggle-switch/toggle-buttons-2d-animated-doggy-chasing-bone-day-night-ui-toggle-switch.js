/* ==========================================================================
       1. CONSTANTS & WARM HARMONIOUS STORYBOOK PALETTE
       ========================================================================== */
    const LOGICAL_W = 320;
    const LOGICAL_H = 124;
    const GROUND_Y = 102;
    const LEFT_X = 74;
    const RIGHT_X = 248;

    const DOG = {
      furHi: '#f5b864',
      furMid: '#e3913c',
      furLow: '#c87424',
      farLimb: '#b3621c',
      farDeep: '#9c5115',
      cream: '#fff7e8',
      creamShade: '#f2dfc2',
      contour: 'rgba(138, 75, 25, 0.28)',
      espresso: '#362118',
      collar: '#e84f4a',
      collarDark: '#c43a35',
      tag: '#f7c948',
      tongue: '#f47c8a',
      blush: 'rgba(244, 124, 138, 0.30)',
      bone: '#fff9ee',
      boneBevel: '#e2cfa9'
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (t) => t * t * (3 - 2 * t);

    /* ==========================================================================
       2. ILLUSTRATED 320x124 PARK MEADOW SVG TRACK + CANVAS MARKUP
       ========================================================================== */
    function createDogToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'dog-toggle--compact' : '';
      return `
        <button
          type="button"
          class="dog-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Sunny Meadow Day and Starlit Park Night Mode"
          data-uid="${uid}"
        >
          <span class="dog-track-clip" aria-hidden="true">
            <svg class="dog-track-svg" viewBox="0 0 320 124" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#84cdf0"/>
                  <stop offset="56%" stop-color="#cdecf8"/>
                  <stop offset="100%" stop-color="#fef2d0"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#162240"/>
                  <stop offset="56%" stop-color="#1d2c52"/>
                  <stop offset="100%" stop-color="#24345c"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe996" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#f7be4a" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#e3eeff" stop-opacity="0.48"/>
                  <stop offset="100%" stop-color="#81a8ff" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day & Night Skies -->
              <rect width="320" height="124" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="320" height="124" fill="url(#${uid}-sky-night)"/>

              <!-- DAY: Rotating Golden Sun & Drifting Fluffy Clouds -->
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
                  <path d="M134 29 C134 24 138.5 20.5 143.5 21.2 C145.5 16 152.5 14.5 157 18 C161.5 16.8 166.5 20 167 24.5 C170.5 25.5 172 29.5 169.5 32.2 C168 33.5 165.5 34 163 34 L138.5 34 C135.5 34 134 31.8 134 29 Z" fill="#fffef9" opacity="0.92"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M204 46 C204 42.5 207.5 40 211.5 40.5 C213 36.8 218.5 35.8 222 38.5 C225.5 37.8 229 40.2 229.5 43.5 C232 44.5 232.8 47.5 231 49.5 L207.5 49.5 C205 49.5 204 48 204 46 Z" fill="#fffaf0" opacity="0.84"/>
                </g>
              </g>

              <!-- NIGHT: Crescent Moon with Halo, Twinkling Stars & Fireflies -->
              <g class="moon-group">
                <circle cx="250" cy="34" r="27" fill="url(#${uid}-moon-glow)"/>
                <path d="M256 19 C246 19.5 239 28 240 38 C241 48 250 54.5 259.5 52.5 C253.2 49.6 249.4 43 250.2 35.8 C251 28.6 255.6 23 261.8 20.8 C260 19.5 258 18.9 256 19 Z" fill="#fff4c7"/>
              </g>

              <g class="stars-night" fill="#fff8d6">
                <path class="star-twinkle s1" d="M124 18 L126 23 L131 25 L126 27 L124 32 L122 27 L117 25 L122 23 Z"/>
                <path class="star-twinkle s2" d="M184 30 L185.5 33.5 L189 35 L185.5 36.5 L184 40 L182.5 36.5 L179 35 L182.5 33.5 Z"/>
                <circle class="star-twinkle s3" cx="88" cy="38" r="2"/>
                <circle class="star-twinkle s4" cx="154" cy="18" r="1.7"/>
                <circle class="star-twinkle s2" cx="44" cy="44" r="1.6"/>
                <circle class="star-twinkle s3" cx="210" cy="22" r="1.8"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="62" cy="70" r="2.2" fill="#fde047"/>
                <circle class="firefly f2" cx="158" cy="64" r="2.0" fill="#fef08a"/>
                <circle class="firefly f3" cx="212" cy="72" r="2.3" fill="#fde047"/>
              </g>

              <!-- Rolling Park Hills -->
              <path class="hill-far" d="M-10 94 Q54 64 118 82 Q188 60 256 80 Q296 68 330 82 L330 124 L-10 124 Z"/>
              <path class="hill-mid" d="M-10 96 Q74 74 148 88 Q224 72 292 86 Q314 82 330 88 L330 124 L-10 124 Z"/>

              <!-- Subtle Park Wooden Fence -->
              <g class="fence-wood">
                <rect x="0" y="83" width="320" height="2.4" opacity="0.85"/>
                <rect x="0" y="90" width="320" height="2.4" opacity="0.85"/>
                <path d="M18 96 L18 77 L22 73 L26 77 L26 96 Z"/>
                <path d="M44 96 L44 77 L48 73 L52 77 L52 96 Z"/>
                <path d="M70 96 L70 77 L74 73 L78 77 L78 96 Z"/>
                <path d="M96 96 L96 77 L100 73 L104 77 L104 96 Z"/>
                <path d="M122 96 L122 77 L126 73 L130 77 L130 96 Z"/>
                <path d="M148 96 L148 77 L152 73 L156 77 L156 96 Z"/>
                <path d="M174 96 L174 77 L178 73 L182 77 L182 96 Z"/>
                <path d="M200 96 L200 77 L204 73 L208 77 L208 96 Z"/>
                <path d="M226 96 L226 77 L230 73 L234 77 L234 96 Z"/>
                <path d="M252 96 L252 77 L256 73 L260 77 L260 96 Z"/>
                <path d="M278 96 L278 77 L282 73 L286 77 L286 96 Z"/>
                <path d="M304 96 L304 77 L308 73 L312 77 L312 96 Z"/>
              </g>

              <!-- Foreground Park Lawn -->
              <path class="lawn-top" d="M-10 96 Q84 92 164 95 T330 94 L330 124 L-10 124 Z"/>
              <path class="lawn-front" d="M-10 106 Q92 103 176 106 T330 105 L330 124 L-10 124 Z"/>

              <!-- Swaying Grass Tufts & Blooming Wildflowers -->
              <g class="tuft-sway">
                <path class="grass-tuft" d="M28 99 Q24 91 20 89 Q26 92 29 97 Q32 90 36 89 Q32 94 31 99 Z"/>
                <circle cx="29" cy="89" r="2.2" fill="#fffdf7"/>
                <circle cx="29" cy="89" r="1.0" fill="#f7c948"/>
              </g>
              <g class="tuft-sway t2">
                <path class="grass-tuft" d="M158 98 Q155 92 152 90 Q157 93 159 96 Q162 91 165 90 Q162 94 161 98 Z"/>
                <circle cx="160" cy="91" r="2.0" fill="#fffdf7"/>
                <circle cx="160" cy="91" r="0.9" fill="#f7c948"/>
              </g>
              <g class="tuft-sway">
                <path class="grass-tuft" d="M288 99 Q284 92 280 90 Q286 93 289 97 Q292 91 296 90 Q292 95 291 99 Z"/>
              </g>
            </svg>

            <!-- High-DPI 60fps 2D Canvas for the Storybook Puppy, Bone & Particles -->
            <canvas class="dog-canvas"></canvas>
          </span>

          <!-- Crisp Inner Bevel Rim -->
          <span class="dog-track-rim" aria-hidden="true"></span>
        </button>
      `;
    }

    /* ==========================================================================
       3. PROCEDURAL WEB AUDIO API SOUND ENGINE (ZERO EXTERNAL FILES)
       ========================================================================== */
    class DogAudioEngine {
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

      playToggleClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.036);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.048);
      }

      playBoneWhoosh() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.16);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      }

      playBoneBounce(isSecond = false) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        const baseFreq = isSecond ? 690 : 540;
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.45, now + 0.035);
        gain.gain.setValueAtTime(isSecond ? 0.055 : 0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }

      playPawPatter(stepIdx = 0) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(145 + (stepIdx % 2 === 0 ? 18 : -10), now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.038);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);

        // Delicate gold collar-tag jingle on alternate strides
        if (stepIdx % 2 === 0) {
          const jingle = this.ctx.createOscillator();
          const jGain = this.ctx.createGain();
          jingle.type = 'sine';
          jingle.frequency.setValueAtTime(2480 + (stepIdx % 4) * 140, now);
          jGain.gain.setValueAtTime(0.013, now);
          jGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.055);
          jingle.connect(jGain);
          jGain.connect(this.ctx.destination);
          jingle.start(now);
          jingle.stop(now + 0.06);
        }
      }

      playWoof(double = true, withChime = true) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const barks = double ? [0, 0.14] : [0];
        barks.forEach((off, i) => {
          const now = this.ctx.currentTime + off;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          const peak = i === 0 ? 520 : 590;
          osc.frequency.setValueAtTime(260, now);
          osc.frequency.exponentialRampToValueAtTime(peak, now + 0.032);
          osc.frequency.exponentialRampToValueAtTime(210, now + 0.095);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.1, now + 0.018);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.105);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.11);
        });

        if (withChime) {
          const base = this.ctx.currentTime + (double ? 0.18 : 0.08);
          [523.25, 659.25, 783.99].forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const t = base + i * 0.065;
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.05, t + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + 0.32);
          });
        }
      }

      playNightLullaby() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.03;
        [440.0, 392.0, 329.63].forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.095;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.055, t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.4);
        });
      }
    }

    /* ==========================================================================
       4. REUSABLE HIGH-DPI 2D STORYBOOK PUPPY ENGINE (ZERO-DISJOINT BEZIER)
       ========================================================================== */
    class DogEngine {
      constructor(buttonEl, isCompact = false) {
        this.btn = buttonEl;
        this.canvas = buttonEl.querySelector('.dog-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.isCompact = isCompact;

        this.isHovered = false;
        this.hoverBlend = 0;
        this.particles = [];
        this.sleepZs = [];
        this.nextZTimer = 0.55;
        this.nextSparkleTimer = 0.35;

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

      spawnGrassDust(x, y, dir, isNight) {
        this.particles.push({
          type: 'dust',
          x: x + (Math.random() - 0.5) * 6,
          y: y - 1,
          vx: -dir * (12 + Math.random() * 18),
          vy: -(9 + Math.random() * 11),
          r: 2.6 + Math.random() * 2.2,
          life: 0,
          maxLife: 0.42 + Math.random() * 0.16,
          color: isNight ? 'rgba(165, 198, 255, 0.45)' : 'rgba(246, 236, 210, 0.85)'
        });
        if (Math.random() > 0.38) {
          this.particles.push({
            type: 'grass',
            x: x + (Math.random() - 0.5) * 6,
            y: y - 2,
            vx: -dir * (16 + Math.random() * 20),
            vy: -(22 + Math.random() * 16),
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 12,
            r: 3.8,
            life: 0,
            maxLife: 0.52,
            color: isNight ? '#356b68' : '#58a848'
          });
        }
      }

      spawnCelebration(x, y, count = 6) {
        if (this.isCompact && count > 3) count = 3;
        for (let i = 0; i < count; i++) {
          const isHeart = i % 2 === 0;
          this.particles.push({
            type: isHeart ? 'heart' : 'sparkle',
            x: x + (Math.random() - 0.5) * 22,
            y: y - 28 - Math.random() * 10,
            vx: (Math.random() - 0.5) * 32,
            vy: -(18 + Math.random() * 24),
            r: isHeart ? 4.2 : 3.2,
            life: 0,
            maxLife: 0.72 + Math.random() * 0.25,
            color: isHeart ? '#f47c8a' : '#f7c948'
          });
        }
      }

      updateParticles(dt, sim) {
        const targetHover = this.isHovered ? 1 : 0;
        this.hoverBlend += (targetHover - this.hoverBlend) * Math.min(1, dt * 8);

        for (let i = this.particles.length - 1; i >= 0; i--) {
          const p = this.particles[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            this.particles.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.type === 'grass') {
            p.vy += 80 * dt;
            p.rot += p.vrot * dt;
          } else {
            p.vx *= 0.94;
            p.vy *= 0.95;
          }
        }

        // Day Hover sparkles
        if (this.isHovered && sim.state === 'SITTING_DAY' && !this.isCompact) {
          this.nextSparkleTimer -= dt;
          if (this.nextSparkleTimer <= 0) {
            this.nextSparkleTimer = 0.48;
            this.particles.push({
              type: Math.random() > 0.65 ? 'heart' : 'sparkle',
              x: LEFT_X + (Math.random() - 0.5) * 28,
              y: GROUND_Y - 38 - Math.random() * 10,
              vx: (Math.random() - 0.5) * 10,
              vy: -14,
              r: 3.1,
              life: 0,
              maxLife: 0.68,
              color: Math.random() > 0.5 ? '#f7c948' : '#f47c8a'
            });
          }
        }

        // Night floating 'z Z' sleep letters
        if (sim.state === 'SLEEPING_NIGHT' && !this.isCompact && this.hoverBlend < 0.35 && sim.tossHop === 0) {
          this.nextZTimer -= dt;
          if (this.nextZTimer <= 0) {
            this.nextZTimer = 1.05;
            this.sleepZs.push({
              x: RIGHT_X - 18 + (Math.random() - 0.5) * 6,
              y: GROUND_Y - 26,
              char: Math.random() > 0.45 ? 'Z' : 'z',
              size: Math.random() > 0.45 ? 13 : 10,
              life: 0,
              maxLife: 2.2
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
          z.x -= 6 * dt;
          z.y -= 12.5 * dt;
        }
      }

      drawParticles(ctx) {
        for (const p of this.particles) {
          const t = p.life / p.maxLife;
          const alpha = Math.sin(Math.min(1, t) * Math.PI);
          ctx.save();
          ctx.globalAlpha = clamp(alpha, 0, 1);
          ctx.fillStyle = p.color;
          if (p.type === 'dust') {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * (0.65 + t * 0.7), 0, Math.PI * 2);
            ctx.fill();
          } else if (p.type === 'grass') {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r, 1.3, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.type === 'sparkle') {
            const s = p.r * (0.7 + alpha * 0.5);
            ctx.translate(p.x, p.y);
            ctx.beginPath();
            ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0);
            ctx.quadraticCurveTo(0, 0, 0, s); ctx.quadraticCurveTo(0, 0, -s, 0);
            ctx.quadraticCurveTo(0, 0, 0, -s);
            ctx.fill();
          } else if (p.type === 'heart') {
            const s = p.r;
            ctx.translate(p.x, p.y);
            ctx.beginPath();
            ctx.moveTo(0, s * 0.65);
            ctx.bezierCurveTo(-s * 1.2, -s * 0.3, -s * 0.6, -s * 1.2, 0, -s * 0.35);
            ctx.bezierCurveTo(s * 0.6, -s * 1.2, s * 1.2, -s * 0.3, 0, s * 0.65);
            ctx.fill();
          }
          ctx.restore();
        }

        for (const z of this.sleepZs) {
          const t = z.life / z.maxLife;
          ctx.save();
          ctx.globalAlpha = clamp(Math.sin(t * Math.PI) * 0.85, 0, 1);
          ctx.fillStyle = '#c7dcff';
          ctx.font = `800 ${z.size}px 'SF Pro Rounded', sans-serif`;
          ctx.fillText(z.char, z.x, z.y);
          ctx.restore();
        }
      }

      /* Hand-Drawn 2D Cream Dog Bone with Inner Bevel & Warm Contour */
      drawDogBone(ctx, bx, by, rot, scale = 1, isNight = false) {
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(rot);
        ctx.scale(scale, scale);

        if (by > GROUND_Y - 12) {
          ctx.fillStyle = isNight ? 'rgba(4, 10, 24, 0.36)' : 'rgba(54, 42, 22, 0.18)';
          ctx.beginPath();
          ctx.ellipse(0, 4.5, 9.5, 2.6, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Single cohesive bone path
        ctx.beginPath();
        ctx.moveTo(-6, -2.5);
        ctx.lineTo(6, -2.5);
        ctx.arc(7.2, -2.6, 3.0, Math.PI * 0.75, Math.PI * 2.15, false);
        ctx.arc(7.2, 2.6, 3.0, -Math.PI * 0.15, Math.PI * 1.25, false);
        ctx.lineTo(-6, 2.5);
        ctx.arc(-7.2, 2.6, 3.0, -Math.PI * 0.25, Math.PI * 1.15, false);
        ctx.arc(-7.2, -2.6, 3.0, Math.PI * 0.85, Math.PI * 2.25, false);
        ctx.closePath();

        ctx.fillStyle = DOG.bone;
        ctx.fill();
        ctx.strokeStyle = DOG.contour;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Warm inner bevel highlight
        ctx.fillStyle = DOG.boneBevel;
        ctx.beginPath();
        ctx.roundRect(-5.2, 0.8, 10.4, 1.4, 0.7);
        ctx.fill();
        ctx.restore();
      }

      /* ======================================================================
         ONE-PIECE CURVED TAPERED CUBIC BEZIER LEG + CREAM PAW MITTEN
         (Anchored deep inside torso — NEVER detaches or breaks!)
         ====================================================================== */
      drawOnePieceLeg(ctx, rootX, rootY, pawX, pawY, bendAmt, rootHalfW, isFar) {
        const midX = (rootX + pawX) * 0.5 + bendAmt;
        const midY = (rootY + pawY) * 0.5;
        const pawHalfW = 2.6;

        ctx.save();
        // 1. Continuous tapered limb from deep inside torso down to ankle
        ctx.beginPath();
        ctx.moveTo(rootX - rootHalfW, rootY);
        ctx.quadraticCurveTo(midX - pawHalfW * 1.2, midY, pawX - pawHalfW, pawY - 1.5);
        ctx.lineTo(pawX + pawHalfW, pawY - 1.5);
        ctx.quadraticCurveTo(midX + pawHalfW * 1.2, midY, rootX + rootHalfW, rootY);
        ctx.closePath();

        if (isFar) {
          ctx.fillStyle = DOG.farLimb;
        } else {
          const grad = ctx.createLinearGradient(rootX, rootY, pawX, pawY);
          grad.addColorStop(0, DOG.furMid);
          grad.addColorStop(0.75, DOG.furLow);
          grad.addColorStop(1, DOG.furLow);
          ctx.fillStyle = grad;
        }
        ctx.fill();
        ctx.strokeStyle = DOG.contour;
        ctx.lineWidth = 1.0;
        ctx.stroke();

        // 2. Plump Rounded Cream Paw Mitten with Subtle Toe Dimples
        ctx.fillStyle = isFar ? DOG.creamShade : DOG.cream;
        ctx.beginPath();
        ctx.ellipse(pawX + 1.6, pawY - 0.5, 4.3, 2.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = DOG.contour;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Subtle toe dimple lines
        ctx.strokeStyle = 'rgba(138, 75, 25, 0.25)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(pawX + 3.2, pawY - 0.8);
        ctx.lineTo(pawX + 3.2, pawY + 1.4);
        ctx.moveTo(pawX + 4.6, pawY - 0.4);
        ctx.lineTo(pawX + 4.6, pawY + 1.3);
        ctx.stroke();
        ctx.restore();
      }

      /* Unified Fluffy Curved Tail with Cream-Dipped Tip */
      drawFluffyTail(ctx, rootX, rootY, wagAngle, isNight = false) {
        ctx.save();
        ctx.translate(rootX, rootY);
        ctx.rotate(wagAngle);

        // Full plush tapered plume silhouette
        ctx.beginPath();
        ctx.moveTo(2, -2);
        ctx.bezierCurveTo(-6, -4, -13, -10, -11, -18);
        ctx.bezierCurveTo(-10, -21, -5, -21, -4, -17);
        ctx.bezierCurveTo(-3, -12, 0, -6, 4, 2);
        ctx.closePath();

        const tailGrad = ctx.createLinearGradient(0, 0, -10, -20);
        tailGrad.addColorStop(0, DOG.furMid);
        tailGrad.addColorStop(0.6, DOG.furHi);
        tailGrad.addColorStop(1, DOG.cream);
        ctx.fillStyle = tailGrad;
        ctx.fill();

        // Cream dipped tip overlay
        ctx.fillStyle = DOG.cream;
        ctx.beginPath();
        ctx.ellipse(-7.8, -17.5, 3.6, 3.2, -0.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = DOG.contour;
        ctx.lineWidth = 1.0;
        ctx.stroke();
        ctx.restore();
      }

      /* Coral-Red Collar Band + Swinging Shiny Gold ID Tag (Bridges Head & Torso!) */
      drawCollar(ctx, cx, cy, angle, tagSwing = 0) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);

        // Curved coral band hugging the neck
        ctx.strokeStyle = DOG.collar;
        ctx.lineWidth = 4.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-6.5, -2.5);
        ctx.quadraticCurveTo(1.5, 2.2, 8.5, -1.8);
        ctx.stroke();

        // Subtle collar top highlight
        ctx.strokeStyle = 'rgba(255, 220, 215, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-5, -3.2);
        ctx.quadraticCurveTo(1.5, 0.8, 7.2, -2.4);
        ctx.stroke();

        // Swinging shiny gold circular ID tag
        ctx.save();
        ctx.translate(6.2, 1.0);
        ctx.rotate(tagSwing);
        ctx.fillStyle = DOG.tag;
        ctx.beginPath();
        ctx.arc(0, 3.2, 2.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(138, 75, 25, 0.32)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.fillStyle = '#fffbe0';
        ctx.beginPath();
        ctx.arc(-0.8, 2.3, 0.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.restore();
      }

      /* Unified Cohesive Storybook Puppy Head + Spring-Damper Floppy Ears */
      drawUnifiedHead(ctx, hx, hy, headTilt, sim, mode) {
        const earAng = sim.earAngle;
        const hoverPerk = (mode === 'sit' && this.hoverBlend > 0.05) ? -0.22 * this.hoverBlend : 0;
        const sleepLift = (mode === 'sleep' && this.hoverBlend > 0.05) ? -0.35 * this.hoverBlend : 0;

        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(headTilt);

        // 1. Far Floppy Ear peeking gently behind cranial silhouette
        ctx.save();
        ctx.translate(-3.5, -7.2);
        ctx.rotate(-0.28 - earAng * 0.65 + hoverPerk);
        ctx.fillStyle = DOG.farDeep;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-5, 2, -7.5, 9, -4.5, 14);
        ctx.bezierCurveTo(-2, 16, 2.5, 13, 2, 7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // 2. Single Cohesive Rounded Cranial + Soft Cheek + Upturned Snout Silhouette
        const headGrad = ctx.createRadialGradient(-2, -6, 2, 1, 1, 16);
        headGrad.addColorStop(0, DOG.furHi);
        headGrad.addColorStop(0.65, DOG.furMid);
        headGrad.addColorStop(1, DOG.furLow);

        ctx.beginPath();
        ctx.moveTo(-10.5, 1.5);
        // Back & top of rounded head
        ctx.bezierCurveTo(-11.5, -8.5, -4, -12.2, 4.5, -10.2);
        // Forehead dipping gently into cute upturned snout
        ctx.bezierCurveTo(8.5, -9.0, 10.5, -5.2, 14.2, -3.2);
        // Snout tip & lower muzzle curve
        ctx.bezierCurveTo(16.8, -1.8, 16.5, 3.5, 12.2, 5.2);
        // Plump lower cheek & jaw
        ctx.bezierCurveTo(7.5, 7.5, -3.5, 9.2, -8.8, 6.2);
        ctx.bezierCurveTo(-10.5, 5.0, -10.8, 3.2, -10.5, 1.5);
        ctx.closePath();

        ctx.fillStyle = headGrad;
        ctx.fill();
        ctx.strokeStyle = DOG.contour;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // 3. Soft Cream Muzzle & Cheek Overlay
        ctx.fillStyle = DOG.cream;
        ctx.beginPath();
        ctx.moveTo(2.5, 0.5);
        ctx.bezierCurveTo(7.5, -2.5, 14.5, -2.2, 14.8, 1.8);
        ctx.bezierCurveTo(15.0, 5.5, 8.0, 7.2, 2.0, 6.2);
        ctx.bezierCurveTo(-1.0, 5.6, -0.5, 2.2, 2.5, 0.5);
        ctx.closePath();
        ctx.fill();

        // Rosy Cheek Blush
        ctx.fillStyle = DOG.blush;
        ctx.beginPath();
        ctx.ellipse(3.2, 2.8, 3.0, 1.8, 0, 0, Math.PI * 2);
        ctx.fill();

        // 4. Bobbing Soft Pink Panting Tongue (when happy/running)
        if (mode !== 'sleep' && mode !== 'catch') {
          const pant = Math.sin(sim.time * (mode === 'run' ? 18 : 9)) * 1.1;
          ctx.fillStyle = DOG.tongue;
          ctx.beginPath();
          ctx.ellipse(9.5, 5.8 + Math.max(0, pant) * 0.7, 2.2, 3.2 + pant * 0.35, 0.14, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(190, 70, 86, 0.35)';
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(9.5, 4.5);
          ctx.lineTo(9.5, 7.2);
          ctx.stroke();
        }

        // 5. Charming Curved Smile Mouth & Warm Espresso Button Nose
        ctx.strokeStyle = DOG.espresso;
        ctx.lineWidth = 1.25;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(8.8, 3.2, 2.2, 0.12 * Math.PI, 0.88 * Math.PI);
        ctx.stroke();

        // Rounded triangular-oval button nose with soft oval highlight
        ctx.fillStyle = DOG.espresso;
        ctx.beginPath();
        ctx.ellipse(14.5, -0.8, 2.7, 2.0, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
        ctx.beginPath();
        ctx.ellipse(13.8, -1.5, 1.0, 0.6, -0.2, 0, Math.PI * 2);
        ctx.fill();

        // 6. Large Expressive Eyes (Happy ^ ^ on catch, u u on sleep, tracking when awake)
        if (mode === 'catch') {
          ctx.strokeStyle = DOG.espresso;
          ctx.lineWidth = 1.9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(5.2, -1.6, 2.8, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
        } else if (mode === 'sleep') {
          if (this.hoverBlend > 0.25 || sim.tossHop > 0.1) {
            const open = Math.max(this.hoverBlend, Math.sin(sim.tossHop * Math.PI));
            ctx.fillStyle = DOG.espresso;
            ctx.beginPath();
            ctx.ellipse(5.0, -1.8, 2.5, 2.0 * open, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(4.3, -2.4, 0.8 * open, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.strokeStyle = DOG.espresso;
            ctx.lineWidth = 1.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(5.0, -2.0, 2.7, 0.16 * Math.PI, 0.84 * Math.PI);
            ctx.stroke();
          }
        } else if (sim.isBlinking) {
          ctx.strokeStyle = DOG.espresso;
          ctx.lineWidth = 1.7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(2.6, -1.8);
          ctx.lineTo(7.4, -1.8);
          ctx.stroke();
        } else {
          // Track flying bone first, otherwise mouse cursor
          let px = 0.4, py = 0;
          if (sim.bone.inAir) {
            const dx = (sim.bone.x - sim.x) * (sim.facingBlend >= 0 ? 1 : -1);
            const dy = sim.bone.y - (GROUND_Y - 34);
            const ang = Math.atan2(dy, dx);
            px = Math.cos(ang) * 1.05;
            py = Math.sin(ang) * 0.95;
          } else {
            const rect = this.btn.getBoundingClientRect();
            const eyeScreenX = rect.left + rect.width * (sim.x / LOGICAL_W);
            const eyeScreenY = rect.top + rect.height * 0.45;
            const dx = (sim.pointerX - eyeScreenX) * (sim.facingBlend >= 0 ? 1 : -1);
            const dy = sim.pointerY - eyeScreenY;
            const ang = Math.atan2(dy, dx);
            const dist = Math.min(Math.hypot(dx, dy) / 70, 1);
            px = Math.cos(ang) * dist * 1.0;
            py = Math.sin(ang) * dist * 0.9;
          }

          ctx.fillStyle = DOG.espresso;
          ctx.beginPath();
          ctx.arc(5.0 + px * 0.4, -2.2 + py * 0.4, 2.8, 0, Math.PI * 2);
          ctx.fill();
          // Crisp twin white catchlights
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(4.2 + px * 0.45, -3.1 + py * 0.45, 1.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(6.0 + px * 0.35, -1.2 + py * 0.35, 0.45, 0, Math.PI * 2);
          ctx.fill();
        }

        // 7. Foreground Rounded Teardrop Floppy Ear (Real Spring-Damper Physics!)
        ctx.save();
        ctx.translate(-5.2, -6.2);
        ctx.rotate(0.22 - earAng + hoverPerk + sleepLift);
        const earGrad = ctx.createLinearGradient(0, 0, -2, 16);
        earGrad.addColorStop(0, DOG.furLow);
        earGrad.addColorStop(1, DOG.farLimb);
        ctx.fillStyle = earGrad;
        ctx.beginPath();
        ctx.moveTo(0, -1);
        ctx.bezierCurveTo(-5.5, 1.5, -7.8, 10.5, -4.0, 15.8);
        ctx.bezierCurveTo(-1.0, 18.2, 3.8, 15.2, 3.2, 8.2);
        ctx.bezierCurveTo(2.8, 3.5, 2.0, 0.5, 0, -1);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = DOG.contour;
        ctx.lineWidth = 1.0;
        ctx.stroke();

        // Warm highlight along ear ridge
        ctx.fillStyle = DOG.furMid;
        ctx.beginPath();
        ctx.ellipse(-1.4, 7.2, 2.2, 5.2, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.restore();
      }

      /* ======================================================================
         MASTER 60FPS STORYBOOK PUPPY + BONE RENDERER
         ====================================================================== */
      render(sim) {
        const ctx = this.ctx;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.scale(this.scaleX, this.scaleY);

        this.drawParticles(ctx);

        const isSitting = sim.state === 'SITTING_DAY' || sim.state === 'ANTICIPATION';
        const isSleeping = sim.state === 'SLEEPING_NIGHT' || sim.state === 'WAKING';
        const isRunning = sim.state === 'RUNNING';
        const isCatching = sim.state === 'CATCHING' || sim.state === 'SETTLING';

        const breathe = Math.sin(sim.time * (isSleeping ? 1.8 : 3.1)) * 0.022;
        const hoverBounce = (sim.state === 'SITTING_DAY' && this.isHovered)
          ? Math.abs(Math.sin(sim.time * 8.5)) * 4.2 : 0;
        const tossJump = (sim.tossHop > 0) ? Math.sin(sim.tossHop * Math.PI) * 14 : 0;
        const gallopArc = isRunning ? Math.abs(Math.sin(sim.gaitPhase)) * 7.5 : 0;
        const catchHop = (sim.state === 'CATCHING') ? Math.sin(sim.stateT * Math.PI) * 10.5 : 0;

        const hopY = hoverBounce + tossJump + gallopArc + catchHop;

        // Smooth squash-and-stretch per state
        let sx = 1 + breathe * 0.45;
        let sy = 1 - breathe * 0.85;
        if (sim.state === 'ANTICIPATION') {
          const a = Math.sin(sim.stateT * Math.PI);
          sx *= 1 + a * 0.14;
          sy *= 1 - a * 0.16;
        } else if (sim.state === 'WAKING') {
          const w = Math.sin(sim.stateT * Math.PI);
          sx *= 1 - w * 0.1;
          sy *= 1 + w * 0.14;
        } else if (sim.state === 'SETTLING') {
          const s = Math.sin(sim.stateT * Math.PI);
          sx *= 1 + s * 0.12;
          sy *= 1 - s * 0.12;
        }

        // Dynamic Ground Contact Shadow
        const baseShadowRx = isSleeping ? 28 : (isSitting ? 22 : 26);
        const shadowRx = baseShadowRx * clamp(1 - hopY / 42, 0.55, 1);
        ctx.save();
        ctx.fillStyle = sim.targetNight ? 'rgba(6, 12, 28, 0.46)' : 'rgba(66, 48, 24, 0.22)';
        ctx.beginPath();
        ctx.ellipse(sim.x, GROUND_Y + 1.5, shadowRx, 4.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Draw Dog Bone (when in air or resting in Day Mode)
        if (sim.bone.inAir || sim.state !== 'SLEEPING_NIGHT') {
          this.drawDogBone(ctx, sim.bone.x, sim.bone.y, sim.bone.rot, 1, sim.targetNight);
        }

        // Transform into Puppy Local Space
        ctx.save();
        ctx.translate(sim.x, GROUND_Y - hopY);
        const safeFacing = Math.abs(sim.facingBlend) < 0.1 ? (sim.facingBlend >= 0 ? 0.1 : -0.1) : sim.facingBlend;
        ctx.scale(safeFacing * sx, sy);

        if (isSleeping) {
          // --- COZY CURLED-UP NIGHT SLEEPING PUPPY BALL ---
          const thump = this.hoverBlend > 0.08
            ? Math.sin(sim.time * 10) * 0.25 * this.hoverBlend
            : Math.sin(sim.time * 1.4) * 0.07;
          this.drawFluffyTail(ctx, -21, -7, -0.75 + thump, true);

          // Smooth Rounded Golden Sleeping Body
          const bodyGrad = ctx.createRadialGradient(-4, -18, 4, 0, -10, 26);
          bodyGrad.addColorStop(0, DOG.furHi);
          bodyGrad.addColorStop(0.65, DOG.furMid);
          bodyGrad.addColorStop(1, DOG.furLow);

          ctx.fillStyle = bodyGrad;
          ctx.beginPath();
          ctx.moveTo(-25, -2);
          ctx.bezierCurveTo(-27, -22, -10, -29, 7, -25);
          ctx.bezierCurveTo(21, -21, 25, -11, 22, -2);
          ctx.bezierCurveTo(13, 2, -14, 2, -25, -2);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = DOG.contour;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Warm cream belly tuck
          ctx.fillStyle = DOG.cream;
          ctx.beginPath();
          ctx.ellipse(2, -4.5, 11, 4.2, 0, 0, Math.PI * 2);
          ctx.fill();

          // Coral Collar Peek
          this.drawCollar(ctx, 10, -13.5, 0.45, 0);

          // Cream Bone Tucked Snugly Right Beside Front Paws
          ctx.save();
          ctx.scale(safeFacing >= 0 ? 1 : -1, 1);
          this.drawDogBone(ctx, (safeFacing >= 0 ? 16 : -16), -4.2, 0.1, 0.92, true);
          ctx.restore();

          // Tucked Cream Front Paws
          ctx.fillStyle = DOG.cream;
          ctx.beginPath();
          ctx.ellipse(11.5, -3.2, 5.2, 2.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = DOG.contour;
          ctx.lineWidth = 0.9;
          ctx.stroke();

          // Resting Head Nestled Comfortably Over Paws
          this.drawUnifiedHead(ctx, 9.5, -14.5 - this.hoverBlend * 1.8, 0.14 - this.hoverBlend * 0.1, sim, 'sleep');
        } else if (isSitting) {
          // --- ADORABLE UPRIGHT SITTING DAY PUPPY ---
          const wagFreq = (sim.state === 'ANTICIPATION' || this.isHovered) ? 19 : 9.5;
          const wagAmp = (sim.state === 'ANTICIPATION' || this.isHovered) ? 0.42 : 0.26;
          this.drawFluffyTail(ctx, -14, -10, Math.sin(sim.time * wagFreq) * wagAmp);

          // Far front leg (one-piece curved, anchored inside torso)
          this.drawOnePieceLeg(ctx, 6.5, -19, 10.5, -0.5, 1.8, 3.6, true);

          // Plump Teardrop Upright Torso
          const torsoGrad = ctx.createRadialGradient(-2, -24, 3, 0, -16, 22);
          torsoGrad.addColorStop(0, DOG.furHi);
          torsoGrad.addColorStop(0.65, DOG.furMid);
          torsoGrad.addColorStop(1, DOG.furLow);

          ctx.fillStyle = torsoGrad;
          ctx.beginPath();
          ctx.moveTo(-16, -2);
          ctx.bezierCurveTo(-19, -18, -10, -34, 1, -35);
          ctx.bezierCurveTo(12, -35, 16, -20, 13.5, -2);
          ctx.quadraticCurveTo(0, 1.5, -16, -2);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = DOG.contour;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Soft Rounded Tucked Hind Haunch + Forward Resting Hind Paw
          ctx.fillStyle = DOG.furLow;
          ctx.beginPath();
          ctx.ellipse(-9.5, -9.5, 7.2, 8.8, 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = DOG.cream;
          ctx.beginPath();
          ctx.ellipse(-4.5, -2.0, 4.4, 2.6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = DOG.contour;
          ctx.lineWidth = 0.9;
          ctx.stroke();

          // Fluffy Cream Chest Bib
          ctx.fillStyle = DOG.cream;
          ctx.beginPath();
          ctx.ellipse(6.8, -20.5, 6.8, 11.8, -0.08, 0, Math.PI * 2);
          ctx.fill();

          // Near front leg (one-piece curved, anchored inside torso)
          this.drawOnePieceLeg(ctx, 2.5, -18.5, 5.2, -0.5, 1.5, 3.8, false);

          // Coral Collar + Gold ID Tag bridging torso & head
          const tagSwing = Math.sin(sim.time * 6) * 0.08 + (this.isHovered ? Math.sin(sim.time * 16) * 0.25 : 0);
          this.drawCollar(ctx, 3.8, -31.5, 0.14, tagSwing);

          // Happy Head
          const tilt = (sim.state === 'ANTICIPATION' ? 0.16 : 0) + (this.isHovered ? -0.08 : 0);
          this.drawUnifiedHead(ctx, 4.5, -39.5, tilt, sim, 'sit');
        } else {
          // --- SMOOTH BOUNDING 2D ROTARY PUPPY GALLOP / CATCHING ---
          const p = sim.gaitPhase;
          const pitch = isRunning ? Math.cos(p) * 0.13 : -0.08;
          ctx.rotate(pitch);

          // Elliptical stride paw targets for all 4 one-piece curved legs
          const stride = (phase, baseX, reachX, liftY) => ({
            x: baseX + Math.sin(phase) * reachX,
            y: -1.5 - Math.max(0, Math.cos(phase)) * liftY
          });

          const fNear = stride(p, 14, 11.5, 8.5);
          const fFar = stride(p + 0.55, 12, 11.5, 8.5);
          const hNear = stride(p + Math.PI, -14, 12.0, 8.5);
          const hFar = stride(p + Math.PI + 0.55, -12, 12.0, 8.5);

          // 1. Far-side one-piece curved legs (deeper warm ochre for 2.5D depth)
          this.drawOnePieceLeg(ctx, -11, -18, hFar.x, hFar.y, -4.5, 4.4, true);
          this.drawOnePieceLeg(ctx, 11, -19, fFar.x, fFar.y, 4.0, 4.0, true);

          // 2. Trailing S-Wave Fluffy Tail
          this.drawFluffyTail(ctx, -18, -22, Math.sin(sim.time * 22) * 0.3 - 0.32);

          // 3. Unified Elongated Bean Torso (flexes gently with gallop)
          const flex = Math.sin(p) * 2.2;
          const beanGrad = ctx.createLinearGradient(0, -32, 0, -10);
          beanGrad.addColorStop(0, DOG.furHi);
          beanGrad.addColorStop(0.6, DOG.furMid);
          beanGrad.addColorStop(1, DOG.furLow);

          ctx.fillStyle = beanGrad;
          ctx.beginPath();
          ctx.moveTo(-20, -18);
          ctx.bezierCurveTo(-20, -29 - flex, -6, -31 - flex, 8, -29 + flex * 0.5);
          ctx.bezierCurveTo(18, -27, 22, -19, 17, -13);
          ctx.bezierCurveTo(8, -10, -8, -11, -17, -13);
          ctx.bezierCurveTo(-20, -14, -20, -16, -20, -18);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = DOG.contour;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Soft Cream Belly & Chest Patch
          ctx.fillStyle = DOG.cream;
          ctx.beginPath();
          ctx.ellipse(2, -13.5, 12.5, 4.0, -0.05, 0, Math.PI * 2);
          ctx.fill();

          // 4. Near-side one-piece curved legs
          this.drawOnePieceLeg(ctx, -13, -18, hNear.x, hNear.y, -5.0, 4.6, false);
          this.drawOnePieceLeg(ctx, 12, -19, fNear.x, fNear.y, 4.2, 4.2, false);

          // 5. Coral Collar + Backward-Swinging Gold Tag
          this.drawCollar(ctx, 15.5, -24.5, 0.52, -0.45);

          // 6. Eager Galloping / Joyful Catching Head
          this.drawUnifiedHead(
            ctx,
            19.5,
            -30.5,
            -0.06 - pitch * 0.45,
            sim,
            isCatching ? 'catch' : 'run'
          );
        }

        ctx.restore();
        ctx.restore();
      }
    }

    /* ==========================================================================
       5. INTERRUPTION-SAFE 7-STATE MACHINE & 60FPS ANIMATION LOOP
       ========================================================================== */
    const audio = new DogAudioEngine();

    document.getElementById('heroToggleMount').innerHTML = createDogToggleMarkup('dog-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createDogToggleMarkup('dog-mini', true);

    const allToggleEls = Array.from(document.querySelectorAll('.dog-toggle'));
    const engines = allToggleEls.map((el) => new DogEngine(el, el.classList.contains('dog-toggle--compact')));

    const statusPill = document.getElementById('statusPill');
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const metricAppearance = document.getElementById('metricAppearance');
    const metricMood = document.getElementById('metricMood');
    const metricSky = document.getElementById('metricSky');
    const rootStyle = document.documentElement.style;

    const sim = {
      targetNight: false,
      state: 'SITTING_DAY', // SITTING_DAY | ANTICIPATION | RUNNING | CATCHING | SETTLING | SLEEPING_NIGHT | WAKING
      stateT: 0,
      x: LEFT_X,
      facingBlend: 1,
      gaitPhase: 0,
      lastStrideHalf: -1,
      tossHop: 0,
      // Real spring-damper physics for floppy ears
      earAngle: 0,
      earVel: 0,
      // Parabolic flying bone physics
      bone: {
        x: LEFT_X + 22,
        y: GROUND_Y - 4,
        rot: 0.08,
        inAir: false,
        t: 0,
        dur: 0.52,
        startX: LEFT_X + 22,
        targetX: RIGHT_X,
        bounceT: 0,
        bouncedOnce: false,
        bouncedTwice: false
      },
      speedMult: 1,
      soundOn: true,
      time: 0,
      pointerX: window.innerWidth / 2,
      pointerY: window.innerHeight / 2,
      isBlinking: false
    };

    function updateTelemetry() {
      document.body.classList.toggle('night', sim.targetNight);
      allToggleEls.forEach((btn) => {
        btn.classList.toggle('is-night', sim.targetNight);
        btn.setAttribute('aria-checked', String(sim.targetNight));
      });

      const isActive = sim.state !== 'SITTING_DAY' && sim.state !== 'SLEEPING_NIGHT';
      statusPill.classList.toggle('is-chasing', isActive);

      const labels = {
        SITTING_DAY: 'Sunny Play · Day',
        ANTICIPATION: sim.targetNight ? 'Chasing Bone →' : 'Fetching Back ←',
        RUNNING: sim.targetNight ? 'Chasing Bone →' : 'Fetching Back ←',
        CATCHING: 'Caught Bone!',
        SETTLING: sim.targetNight ? 'Cozy Nap · Night' : 'Sunny Play · Day',
        SLEEPING_NIGHT: 'Cozy Nap · Night',
        WAKING: 'Fetching Back ←'
      };
      statusText.textContent = labels[sim.state];

      previewBadge.textContent = sim.targetNight ? 'Starlit Park' : 'Sunny Meadow';
      metricAppearance.textContent = sim.targetNight ? 'Midnight Slate' : 'Sunlit Parchment';
      metricMood.textContent = isActive ? 'Bounding Fast!' : (sim.targetNight ? 'Dreaming of Bones' : 'Playful & Alert');
      metricSky.textContent = sim.targetNight ? 'Crescent & Stars' : 'Clear Meadow';
    }

    function launchBone(toX) {
      sim.bone.inAir = true;
      sim.bone.t = 0;
      sim.bone.dur = 0.52;
      sim.bone.startX = sim.bone.x;
      sim.bone.targetX = toX;
      sim.bone.bounceT = 0;
      sim.bone.bouncedOnce = false;
      sim.bone.bouncedTwice = false;
      audio.playBoneWhoosh();
    }

    function setNightMode(nextNight) {
      if (sim.targetNight === nextNight && (sim.state === 'SITTING_DAY' || sim.state === 'SLEEPING_NIGHT')) return;
      sim.targetNight = nextNight;
      audio.playToggleClick();

      if (prefersReducedMotion) {
        sim.x = nextNight ? RIGHT_X : LEFT_X;
        sim.facingBlend = nextNight ? -1 : 1;
        sim.bone.inAir = false;
        sim.bone.x = nextNight ? RIGHT_X : LEFT_X + 22;
        sim.bone.y = GROUND_Y - 4;
        sim.state = nextNight ? 'SLEEPING_NIGHT' : 'SITTING_DAY';
        updateTelemetry();
        if (nextNight) audio.playNightLullaby();
        else audio.playWoof(true, true);
        return;
      }

      // Interruption-safe transitions
      sim.stateT = 0;
      if (nextNight) {
        launchBone(RIGHT_X);
        sim.state = (sim.state === 'SITTING_DAY') ? 'ANTICIPATION' : 'RUNNING';
      } else {
        launchBone(LEFT_X + 22);
        sim.state = (sim.state === 'SLEEPING_NIGHT') ? 'WAKING' : 'RUNNING';
      }
      updateTelemetry();
    }

    /* Action Button: Toss Bone! */
    function triggerTossBone() {
      if (sim.state === 'SITTING_DAY') {
        sim.tossHop = 0.001;
        sim.bone.inAir = true;
        sim.bone.t = 0;
        sim.bone.dur = 0.5;
        sim.bone.startX = LEFT_X + 22;
        sim.bone.targetX = LEFT_X + 22;
        sim.bone.bouncedOnce = true;
        sim.bone.bouncedTwice = true;
        audio.playBoneWhoosh();
        audio.playWoof(true, false);
        engines.forEach((e) => e.spawnCelebration(LEFT_X + 8, GROUND_Y, 6));
      } else if (sim.state === 'SLEEPING_NIGHT') {
        sim.tossHop = 0.001;
        audio.playWoof(false, false);
        engines.forEach((e) => e.spawnCelebration(RIGHT_X - 8, GROUND_Y, 4));
      }
    }

    allToggleEls.forEach((btn, idx) => {
      btn.addEventListener('click', () => setNightMode(!sim.targetNight));
      btn.addEventListener('pointerenter', () => { engines[idx].isHovered = true; });
      btn.addEventListener('pointerleave', () => { engines[idx].isHovered = false; });
    });

    window.addEventListener('pointermove', (e) => {
      sim.pointerX = e.clientX;
      sim.pointerY = e.clientY;
    }, { passive: true });

    function scheduleBlink() {
      setTimeout(() => {
        if (sim.state === 'SITTING_DAY') {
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

      // 1. Parabolic Flying Bone + Crisp Double Bounce (e = 0.42)
      if (sim.bone.inAir) {
        sim.bone.t += dt / sim.bone.dur;
        if (sim.bone.t < 1) {
          const u = sim.bone.t;
          sim.bone.x = lerp(sim.bone.startX, sim.bone.targetX, u);
          const arcH = sim.bone.startX === sim.bone.targetX ? 34 : 52;
          sim.bone.y = GROUND_Y - 4 - Math.sin(u * Math.PI) * arcH;
          sim.bone.rot += dt * 11;
        } else {
          sim.bone.x = sim.bone.targetX;
          if (!sim.bone.bouncedOnce) {
            sim.bone.bouncedOnce = true;
            audio.playBoneBounce(false);
            engines.forEach((e) => e.spawnGrassDust(sim.bone.x, GROUND_Y, 0, sim.targetNight));
          }
          sim.bone.bounceT += dt / 0.28;
          if (sim.bone.bounceT < 0.6) {
            const b1 = sim.bone.bounceT / 0.6;
            sim.bone.y = GROUND_Y - 4 - Math.sin(b1 * Math.PI) * 11.5;
            sim.bone.rot += dt * 4;
          } else if (sim.bone.bounceT < 1) {
            if (!sim.bone.bouncedTwice) {
              sim.bone.bouncedTwice = true;
              audio.playBoneBounce(true);
            }
            const b2 = (sim.bone.bounceT - 0.6) / 0.4;
            sim.bone.y = GROUND_Y - 4 - Math.sin(b2 * Math.PI) * 4.8;
          } else {
            sim.bone.y = GROUND_Y - 4;
            sim.bone.rot = 0.08;
            sim.bone.inAir = false;
          }
        }
      }

      if (sim.tossHop > 0) {
        sim.tossHop += dt / 0.5;
        if (sim.tossHop >= 1) sim.tossHop = 0;
      }

      // 2. 7-State Puppy Choreography
      const runSpeed = 200; // ~0.88s across 174px track
      const turnRate = 8.2;
      let earTarget = 0;

      if (sim.state === 'ANTICIPATION') {
        sim.stateT += dt / 0.18;
        earTarget = 0.35;
        if (sim.stateT >= 1) {
          sim.state = 'RUNNING';
          sim.stateT = 0;
          updateTelemetry();
        }
      } else if (sim.state === 'WAKING') {
        sim.stateT += dt / 0.16;
        earTarget = -0.3;
        if (sim.stateT >= 1) {
          sim.state = 'RUNNING';
          sim.stateT = 0;
          audio.playWoof(false, false);
          updateTelemetry();
        }
      } else if (sim.state === 'RUNNING') {
        const targetX = sim.targetNight ? RIGHT_X : LEFT_X;
        const dir = sim.targetNight ? 1 : -1;
        sim.facingBlend = clamp(sim.facingBlend + dir * dt * turnRate, -1, 1);

        if (sim.facingBlend * dir > 0.65) {
          const dist = Math.abs(targetX - sim.x);
          const ease = clamp(dist / 28, 0.42, 1);
          sim.x += dir * Math.min(dist, runSpeed * ease * dt);
          sim.gaitPhase += dt * 16.0;
          earTarget = 0.58 + Math.sin(sim.gaitPhase) * 0.35;

          const half = Math.floor(sim.gaitPhase / Math.PI);
          if (half !== sim.lastStrideHalf) {
            sim.lastStrideHalf = half;
            audio.playPawPatter(half);
            engines.forEach((e) => e.spawnGrassDust(sim.x - dir * 8, GROUND_Y, dir, sim.targetNight));
          }

          if (dist <= 0.6) {
            sim.x = targetX;
            sim.state = 'CATCHING';
            sim.stateT = 0;
            updateTelemetry();
            engines.forEach((e) => e.spawnCelebration(sim.x, GROUND_Y, 6));
            if (!sim.targetNight) audio.playWoof(true, true);
          }
        }
      } else if (sim.state === 'CATCHING') {
        sim.stateT += dt / 0.24;
        earTarget = 0.45;
        if (sim.stateT >= 1) {
          sim.state = 'SETTLING';
          sim.stateT = 0;
          updateTelemetry();
        }
      } else if (sim.state === 'SETTLING') {
        sim.stateT += dt / 0.22;
        const targetFace = sim.targetNight ? -1 : 1;
        sim.facingBlend = clamp(sim.facingBlend + targetFace * dt * turnRate, -1, 1);
        earTarget = 0;
        if (sim.stateT >= 1) {
          sim.facingBlend = targetFace;
          sim.state = sim.targetNight ? 'SLEEPING_NIGHT' : 'SITTING_DAY';
          sim.stateT = 0;
          updateTelemetry();
          if (sim.targetNight) audio.playNightLullaby();
        }
      } else if (sim.state === 'SITTING_DAY') {
        sim.facingBlend = Math.min(1, sim.facingBlend + dt * turnRate);
        earTarget = Math.sin(sim.time * 3.1) * 0.05 + (sim.tossHop > 0 ? 0.45 : 0);
      } else if (sim.state === 'SLEEPING_NIGHT') {
        sim.facingBlend = Math.max(-1, sim.facingBlend - dt * turnRate);
        earTarget = -0.12;
      }

      // 3. Real Spring-Damper Physics for Floppy Ears
      const stiffness = 125;
      const damping = 12;
      const force = (earTarget - sim.earAngle) * stiffness - sim.earVel * damping;
      sim.earVel += force * dt;
      sim.earAngle += sim.earVel * dt;

      engines.forEach((eng) => {
        eng.updateParticles(dt, sim);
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

    document.getElementById('btnTossBone').addEventListener('click', triggerTossBone);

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