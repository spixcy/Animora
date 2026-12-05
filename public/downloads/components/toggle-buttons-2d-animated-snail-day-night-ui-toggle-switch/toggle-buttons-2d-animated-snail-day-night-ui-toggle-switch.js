/* ==========================================================================
       1. CONSTANTS & STORYBOOK SNAIL PALETTE
       ========================================================================== */
    const LOGICAL_W = 320;
    const LOGICAL_H = 124;
    const GROUND_Y = 102;
    const LEFT_X = 72;
    const RIGHT_X = 248;

    const SNAIL = {
      bodyTop: '#f7e5c6',
      bodyMid: '#e6c598',
      bodyDeep: '#cfa675',
      footSkirt: '#fef4e0',
      blush: '#ef9a9a',
      shellLight: '#e0824b',
      shellMid: '#be5b2e',
      shellDark: '#7d361c',
      shellStripe: '#f5c994',
      aperture: '#4a2011',
      eyeWhite: '#fffdf9',
      pupil: '#23201e'
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (t) => t * t * (3 - 2 * t);

    /* ==========================================================================
       2. ILLUSTRATED ENCHANTED MOSSY GARDEN SVG TRACK + CANVAS MARKUP
       ========================================================================== */
    function createSnailToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'snail-toggle--compact' : '';
      return `
        <button
          type="button"
          class="snail-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Sunlit Moss Day and Twilight Terrarium Night Mode"
          data-uid="${uid}"
        >
          <span class="snail-track-clip" aria-hidden="true">
            <svg class="snail-track-svg" viewBox="0 0 320 124" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#9ad4e3"/>
                  <stop offset="56%" stop-color="#d7efe4"/>
                  <stop offset="100%" stop-color="#f8f2d3"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0b1526"/>
                  <stop offset="56%" stop-color="#122638"/>
                  <stop offset="100%" stop-color="#17383e"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe999" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#f7c152" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#dff8ff" stop-opacity="0.45"/>
                  <stop offset="100%" stop-color="#6fd4cc" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-mush-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#6ef2df" stop-opacity="0.52"/>
                  <stop offset="55%" stop-color="#fde047" stop-opacity="0.16"/>
                  <stop offset="100%" stop-color="#36c2b4" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day & Night Skies -->
              <rect width="320" height="124" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="320" height="124" fill="url(#${uid}-sky-night)"/>

              <!-- DAY: Rotating Golden Sun, Clouds & Floating Pollen Motes -->
              <g class="sun-group">
                <circle cx="68" cy="36" r="28" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f2b841" stroke-width="2.2" stroke-linecap="round">
                  <line x1="68" y1="13" x2="68" y2="18"/>
                  <line x1="68" y1="54" x2="68" y2="59"/>
                  <line x1="45" y1="36" x2="50" y2="36"/>
                  <line x1="86" y1="36" x2="91" y2="36"/>
                  <line x1="52" y1="20" x2="56" y2="24"/>
                  <line x1="80" y1="48" x2="84" y2="52"/>
                  <line x1="84" y1="20" x2="80" y2="24"/>
                  <line x1="56" y1="48" x2="52" y2="52"/>
                </g>
                <circle cx="68" cy="36" r="12.5" fill="#ffde70"/>
                <circle cx="64" cy="32" r="3" fill="#fff8d6" opacity="0.85"/>
              </g>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M132 30 C132 25 136.5 21.5 141.5 22.2 C143.5 17 150.5 15.5 155 19 C159.5 17.8 164.5 21 165 25.5 C168.5 26.5 170 30.5 167.5 33.2 C166 34.5 163.5 35 161 35 L136.5 35 C133.5 35 132 32.8 132 30 Z" fill="#fffef9" opacity="0.86"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M202 47 C202 43.5 205.5 41 209.5 41.5 C211 37.8 216.5 36.8 220 39.5 C223.5 38.8 227 41.2 227.5 44.5 C230 45.5 230.8 48.5 229 50.5 L205.5 50.5 C203 50.5 202 49 202 47 Z" fill="#fffaf0" opacity="0.78"/>
                </g>
              </g>

              <g class="pollen-day" fill="#fff7cc">
                <circle class="pollen-mote p1" cx="108" cy="64" r="1.8"/>
                <circle class="pollen-mote p2" cx="174" cy="58" r="1.5"/>
                <circle class="pollen-mote p1" cx="238" cy="66" r="1.7"/>
              </g>

              <!-- NIGHT: Crescent Moon, Twinkling Stars & Glowing Fireflies -->
              <g class="moon-group">
                <circle cx="246" cy="34" r="27" fill="url(#${uid}-moon-glow)"/>
                <path d="M252 19 C242 19.5 235 28 236 38 C237 48 246 54.5 255.5 52.5 C249.2 49.6 245.4 43 246.2 35.8 C247 28.6 251.6 23 257.8 20.8 C256 19.5 254 18.9 252 19 Z" fill="#fff4c7"/>
              </g>

              <g class="stars-night" fill="#fff8d6">
                <path class="star-twinkle s1" d="M126 18 L128 23 L133 25 L128 27 L126 32 L124 27 L119 25 L124 23 Z"/>
                <path class="star-twinkle s2" d="M182 32 L183.5 35.5 L187 37 L183.5 38.5 L182 42 L180.5 38.5 L177 37 L180.5 35.5 Z"/>
                <circle class="star-twinkle s3" cx="88" cy="40" r="2"/>
                <circle class="star-twinkle s4" cx="156" cy="18" r="1.7"/>
                <circle class="star-twinkle s2" cx="44" cy="46" r="1.6"/>
                <circle class="star-twinkle s3" cx="206" cy="22" r="1.8"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="58" cy="70" r="2.2" fill="#fde047"/>
                <circle class="firefly f2" cx="152" cy="64" r="2.0" fill="#9ef0e2"/>
                <circle class="firefly f3" cx="210" cy="72" r="2.3" fill="#fde047"/>
              </g>

              <!-- Layered Rolling Mossy Mounds -->
              <path class="moss-far" d="M-10 92 Q42 64 98 84 Q154 62 214 82 Q272 60 330 82 L330 124 L-10 124 Z"/>
              <path class="moss-mid" d="M-10 96 Q58 76 124 90 Q188 74 256 88 Q296 78 330 90 L330 124 L-10 124 Z"/>

              <!-- Gently Swaying Fern Fronds -->
              <g class="fern-sway" opacity="0.85">
                <path class="fern-leaf" d="M26 98 Q18 76 12 66 Q24 72 28 84 Q34 72 42 68 Q34 82 29 98 Z"/>
              </g>
              <g class="fern-sway f2" opacity="0.82">
                <path class="fern-leaf" d="M168 96 Q162 80 158 74 Q167 78 170 86 Q175 78 181 76 Q175 86 171 96 Z"/>
              </g>

              <!-- Bioluminescent Mushroom Aura (Night) -->
              <circle class="mushroom-glow-layer" cx="284" cy="86" r="40" fill="url(#${uid}-mush-glow)"/>

              <!-- Spotted Forest Mushrooms on Right (x ~ 274..294) -->
              <g transform="translate(274, 96)">
                <!-- Tall Mushroom -->
                <path class="mush-stem" d="M6 -14 L12 -14 L13 2 L5 2 Z"/>
                <path class="mush-cap" d="M-2 -12 C-2 -25 20 -25 20 -12 Z"/>
                <circle class="mush-spot" cx="5" cy="-18" r="2.1"/>
                <circle class="mush-spot" cx="12.5" cy="-19.5" r="1.7"/>
                <circle class="mush-spot" cx="15" cy="-14.5" r="1.4"/>
                <!-- Small Companion Mushroom -->
                <path class="mush-stem" d="M-6 -6 L-2 -6 L-1.5 2 L-6.5 2 Z"/>
                <path class="mush-cap" d="M-11 -5 C-11 -13 3 -13 3 -5 Z"/>
                <circle class="mush-spot" cx="-6" cy="-9" r="1.4"/>
                <circle class="mush-spot" cx="-1" cy="-8.5" r="1.2"/>
              </g>

              <!-- Foreground Mossy Garden Floor -->
              <path class="moss-front" d="M-10 98 Q80 94 160 97 T330 95 L330 124 L-10 124 Z"/>
              <path class="moss-floor" d="M-10 106 Q92 103 176 106 T330 105 L330 124 L-10 124 Z"/>

              <!-- Smooth Warm Pebble Resting Spot on Left (x = 72) -->
              <ellipse class="pebble-base" cx="72" cy="103" rx="30" ry="7.5"/>
              <ellipse class="pebble-hi" cx="69" cy="100.5" rx="18" ry="3.2" opacity="0.72"/>

              <!-- Tiny Clover Leaves -->
              <circle cx="122" cy="99" r="2.3" fill="#8fd47b" opacity="0.85"/>
              <circle cx="126" cy="99.5" r="2.0" fill="#70bd60" opacity="0.85"/>
              <circle cx="212" cy="98" r="2.1" fill="#8fd47b" opacity="0.78"/>
            </svg>

            <!-- High-DPI 60fps 2D Canvas for the Storybook Snail & Pearlescent Dew Trail -->
            <canvas class="snail-canvas"></canvas>
          </span>

          <!-- Crisp Inner Bevel Rim -->
          <span class="snail-track-rim" aria-hidden="true"></span>
        </button>
      `;
    }

    /* ==========================================================================
       3. PROCEDURAL WEB AUDIO API SOUND ENGINE (ZERO EXTERNAL FILES)
       ========================================================================== */
    class SnailAudioEngine {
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

      /* Tactile soft click when toggling */
      playToggleClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.036);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.048);
      }

      /* Gentle rhythmic dew-shimmer / soft marimba glide tick synced to pedal-wave */
      playGlideTick(stepIndex = 0) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const notes = [392.0, 440.0, 523.25, 440.0];
        const freq = notes[stepIndex % notes.length];
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.03, now + 0.055);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      }

      /* Delicate sparkling celesta/glass-harp chord on waking in Night Mode */
      playNightCelesta() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.068;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.06, t + 0.014);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.45);
        });
      }

      /* Warm cozy marimba lullaby pluck when tucking into shell in Day Mode */
      playDayLullaby() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const notes = [440.0, 392.0, 329.63];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.095;
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.06, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.36);
        });
      }

      /* Cute bubbly water-drop "boop-bloop" synth for Dew Boop! */
      playDewBoop() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const drops = [
          { off: 0, f0: 360, f1: 720, dur: 0.09 },
          { off: 0.095, f0: 480, f1: 980, dur: 0.11 }
        ];
        drops.forEach((d) => {
          const t = now + d.off;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(d.f0, t);
          osc.frequency.exponentialRampToValueAtTime(d.f1, t + d.dur);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.09, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + d.dur + 0.02);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + d.dur + 0.03);
        });
      }
    }

    /* ==========================================================================
       4. REUSABLE HIGH-DPI 2D CANVAS STORYBOOK SNAIL ENGINE
       ========================================================================== */
    class SnailEngine {
      constructor(buttonEl, isCompact = false) {
        this.btn = buttonEl;
        this.canvas = buttonEl.querySelector('.snail-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.isCompact = isCompact;

        this.isHovered = false;
        this.hoverBlend = 0;
        this.trail = [];
        this.sparkles = [];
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

      addTrailPoint(x, y) {
        this.trail.push({ x, y, life: 0, maxLife: 2.5 });
        if (Math.random() > 0.58) {
          this.sparkles.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y - 1 - Math.random() * 4,
            vx: (Math.random() - 0.5) * 8,
            vy: -(6 + Math.random() * 10),
            r: 2.2 + Math.random() * 1.4,
            life: 0,
            maxLife: 0.7 + Math.random() * 0.4,
            color: Math.random() > 0.4 ? '#d8fff8' : '#fff8cc'
          });
        }
      }

      spawnDewBurst(x, y) {
        for (let i = 0; i < 8; i++) {
          const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
          const spd = 16 + Math.random() * 24;
          this.sparkles.push({
            x: x + Math.cos(ang) * 6,
            y: y - 18 + Math.sin(ang) * 6,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 12,
            r: 2.5 + Math.random() * 1.8,
            life: 0,
            maxLife: 0.65 + Math.random() * 0.25,
            color: i % 2 === 0 ? '#9ef0e2' : '#fff6cc'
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

        for (let i = this.sparkles.length - 1; i >= 0; i--) {
          const s = this.sparkles[i];
          s.life += dt;
          if (s.life >= s.maxLife) {
            this.sparkles.splice(i, 1);
            continue;
          }
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vx *= 0.94;
          s.vy *= 0.94;
        }

        // Soft floating 'z Z' sleep letters in Day Mode
        if (sim.state === 'SLEEPING_DAY' && !this.isCompact && this.hoverBlend < 0.35 && sim.boopProgress === 0) {
          this.nextZTimer -= dt;
          if (this.nextZTimer <= 0) {
            this.nextZTimer = 1.05;
            this.sleepZs.push({
              x: LEFT_X + 12 + (Math.random() - 0.5) * 6,
              y: GROUND_Y - 28,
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
          if (z.life >= z.maxLife || sim.state !== 'SLEEPING_DAY') {
            this.sleepZs.splice(i, 1);
            continue;
          }
          z.x += 6 * dt;
          z.y -= 12.5 * dt;
        }
      }

      /* Shimmering Pearlescent Dew Trail Ribbon */
      drawDewTrail(ctx, isNight) {
        if (this.trail.length < 2) return;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < this.trail.length; i++) {
          const p0 = this.trail[i - 1];
          const p1 = this.trail[i];
          if (Math.abs(p1.x - p0.x) > 18) continue;
          const alpha = clamp(1 - p1.life / p1.maxLife, 0, 1);
          ctx.strokeStyle = isNight
            ? `rgba(158, 240, 226, ${alpha * 0.45})`
            : `rgba(255, 252, 236, ${alpha * 0.62})`;
          ctx.lineWidth = 4.6 * (0.45 + alpha * 0.55);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          // Iridescent center sheen
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.52})`;
          ctx.lineWidth = 1.6 * alpha;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y - 0.8);
          ctx.lineTo(p1.x, p1.y - 0.8);
          ctx.stroke();
        }
        ctx.restore();
      }

      drawSparklesAndZs(ctx) {
        for (const s of this.sparkles) {
          const t = s.life / s.maxLife;
          const alpha = Math.sin(Math.min(1, t) * Math.PI);
          const sz = s.r * (0.65 + alpha * 0.5);
          ctx.save();
          ctx.globalAlpha = clamp(alpha, 0, 1);
          ctx.translate(s.x, s.y);
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.moveTo(0, -sz); ctx.quadraticCurveTo(0, 0, sz, 0);
          ctx.quadraticCurveTo(0, 0, 0, sz); ctx.quadraticCurveTo(0, 0, -sz, 0);
          ctx.quadraticCurveTo(0, 0, 0, -sz);
          ctx.fill();
          ctx.restore();
        }

        for (const z of this.sleepZs) {
          const t = z.life / z.maxLife;
          ctx.save();
          ctx.globalAlpha = clamp(Math.sin(t * Math.PI) * 0.82, 0, 1);
          ctx.fillStyle = '#4e6641';
          ctx.font = `800 ${z.size}px 'SF Pro Rounded', sans-serif`;
          ctx.fillText(z.char, z.x, z.y);
          ctx.restore();
        }
      }

      /* Sculpted Spiral Shell with Clipped Logarithmic Swirl & Dynamic Rim Light */
      drawSpiralShell(ctx, sx, sy, shellTilt, nightMix) {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(shellTilt);

        // Warm Honey-Amber to Chestnut-Terracotta Radial Gradient
        const grad = ctx.createRadialGradient(-5, -8, 2, 0, 0, 20);
        grad.addColorStop(0, SNAIL.shellLight);
        grad.addColorStop(0.62, SNAIL.shellMid);
        grad.addColorStop(1, SNAIL.shellDark);

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, 0, 18.5, 16.5, -0.18, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.clip();

        // Creamy Curved Growth Stripes
        ctx.strokeStyle = SNAIL.shellStripe;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        [-8, -1, 7, 13].forEach((ox) => {
          ctx.beginPath();
          ctx.arc(ox, 2, 14, -1.2, 0.9);
          ctx.stroke();
        });
        ctx.globalAlpha = 1;

        // Smooth Continuous Logarithmic Spiral Swirl
        ctx.strokeStyle = SNAIL.shellDark;
        ctx.lineWidth = 2.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = i * 0.24;
          const r = 0.7 * Math.exp(0.24 * a);
          const px = 2 + Math.cos(a) * r;
          const py = 1 + Math.sin(a) * r * 0.88;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Subtle Spiral Specular Highlight
        ctx.strokeStyle = '#ffdfba';
        ctx.globalAlpha = 0.48;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(-4, -5, 9, -2.5, -0.7);
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Dynamic Rim Highlight (Golden Sunlight -> Silvery-Teal Moonlight)
        const rimR = Math.round(lerp(255, 142, nightMix));
        const rimG = Math.round(lerp(226, 245, nightMix));
        const rimB = Math.round(lerp(148, 232, nightMix));
        ctx.strokeStyle = `rgba(${rimR}, ${rimG}, ${rimB}, 0.72)`;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.ellipse(-1, -1, 17.5, 15.5, -0.18, -2.4, -0.35);
        ctx.stroke();
        ctx.restore();

        // Soft Dark-Warm Aperture Shadow where soft body emerges
        ctx.fillStyle = SNAIL.aperture;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.ellipse(12.5, 9.5, 6.2, 4.5, 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      /* Seamless Tapered Eye Stalk + Glossy Eye Bulb with Cursor Tracking */
      drawEyeStalk(ctx, baseX, baseY, tipX, tipY, ctrlX, ctrlY, stalkScale, sim, isFar) {
        if (stalkScale <= 0.04) return;
        const tx = lerp(baseX, tipX, stalkScale);
        const ty = lerp(baseY, tipY, stalkScale);
        const cx = lerp(baseX, ctrlX, stalkScale);
        const cy = lerp(baseY, ctrlY, stalkScale);

        ctx.save();
        ctx.lineCap = 'round';
        // Seamless flared base tapering smoothly up to bulb
        ctx.strokeStyle = isFar ? SNAIL.bodyDeep : SNAIL.bodyMid;
        ctx.lineWidth = 3.8 * stalkScale;
        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.quadraticCurveTo(cx, cy, tx, ty);
        ctx.stroke();

        ctx.strokeStyle = SNAIL.bodyTop;
        ctx.lineWidth = 2.0 * stalkScale;
        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.quadraticCurveTo(cx, cy, tx, ty);
        ctx.stroke();

        // Rounded Glossy Eye Bulb
        const bulbR = 3.5 * stalkScale;
        ctx.fillStyle = SNAIL.eyeWhite;
        ctx.beginPath();
        ctx.arc(tx, ty, bulbR, 0, Math.PI * 2);
        ctx.fill();

        if (sim.isBlinking) {
          ctx.strokeStyle = SNAIL.bodyDeep;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(tx - bulbR * 0.7, ty);
          ctx.lineTo(tx + bulbR * 0.7, ty);
          ctx.stroke();
        } else {
          // Live cursor-tracking pupil
          const rect = this.btn.getBoundingClientRect();
          const screenX = rect.left + rect.width * (sim.x / LOGICAL_W);
          const screenY = rect.top + rect.height * 0.55;
          const dx = (sim.pointerX - screenX) * (sim.facingBlend >= 0 ? 1 : -1);
          const dy = sim.pointerY - screenY;
          const ang = Math.atan2(dy, dx);
          const dist = Math.min(Math.hypot(dx, dy) / 70, 1);
          const px = Math.cos(ang) * dist * 1.15 * stalkScale;
          const py = Math.sin(ang) * dist * 1.0 * stalkScale;

          ctx.fillStyle = SNAIL.pupil;
          ctx.beginPath();
          ctx.arc(tx + px, ty + py, 1.8 * stalkScale, 0, Math.PI * 2);
          ctx.fill();

          // Specular white catchlight
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(tx + px * 0.4 - 0.7 * stalkScale, ty + py * 0.4 - 0.8 * stalkScale, 0.75 * stalkScale, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      /* ======================================================================
         MASTER 60FPS SNAIL RENDERER
         ====================================================================== */
      render(sim) {
        const ctx = this.ctx;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.scale(this.scaleX, this.scaleY);

        // 1. Pearlescent Dew Trail behind snail
        this.drawDewTrail(ctx, sim.nightMix > 0.5);

        const emerge = smoothstep(sim.emergeProgress);
        const boopWave = sim.boopProgress > 0 ? Math.sin(sim.boopProgress * Math.PI) : 0;
        const isSleeping = sim.state === 'SLEEPING_DAY';

        // Hover curious peek when sleeping in Day Mode
        const peekAmt = isSleeping ? clamp(this.hoverBlend * 0.82 + boopWave * 0.9, 0, 1) : 0;
        const activeEmerge = Math.max(emerge, peekAmt * 0.42);

        // Organic inch-stretch locomotion wave while gliding
        const inchWave = Math.sin(sim.pedalPhase * 0.85) * sim.glideIntensity;
        const stretchX = 1 + inchWave * 0.085;
        const breathe = Math.sin(sim.time * (isSleeping ? 2.0 : 2.8)) * 0.025;
        const shellWobble = isSleeping ? Math.sin(sim.time * 10) * 0.08 * (this.hoverBlend + boopWave) : 0;
        const happyWiggle = (sim.state === 'AWAKE_NIGHT' && this.isHovered) ? Math.sin(sim.time * 12) * 0.06 : 0;

        // 2. Dynamic Ground Contact Shadow
        const shadowRx = lerp(19, 28, activeEmerge) * stretchX;
        ctx.save();
        ctx.fillStyle = sim.nightMix > 0.5 ? 'rgba(4, 14, 18, 0.48)' : 'rgba(42, 62, 34, 0.24)';
        ctx.beginPath();
        ctx.ellipse(sim.x + sim.facingBlend * activeEmerge * 3, GROUND_Y + 1.5, shadowRx, 4.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 3. Transform into Snail Local Space (with continuous facing interpolation!)
        ctx.save();
        ctx.translate(sim.x, GROUND_Y);
        const safeFacing = Math.abs(sim.facingBlend) < 0.08 ? (sim.facingBlend >= 0 ? 0.08 : -0.08) : sim.facingBlend;
        ctx.scale(safeFacing * (1 + breathe * 0.45), 1 - breathe * 0.7);

        // 4. Soft Snail Body & Undulating Pedal-Wave Foot Skirt
        if (activeEmerge > 0.02) {
          const frontX = lerp(8, 28, activeEmerge) * stretchX;
          const tailX = lerp(-8, -24, activeEmerge) / stretchX;
          const headX = lerp(9, 23, activeEmerge) * stretchX;
          const headY = lerp(-8, -17, activeEmerge) - Math.max(0, inchWave) * 1.5;

          // Translucent Ruffled Foot Skirt with Travelling Pedal Waves
          ctx.save();
          ctx.fillStyle = SNAIL.footSkirt;
          ctx.beginPath();
          ctx.moveTo(tailX, -1.5);
          const wavePts = 14;
          for (let i = 0; i <= wavePts; i++) {
            const u = i / wavePts;
            const px = lerp(tailX, frontX + 2, u);
            const ripple = Math.sin(u * 16 - sim.pedalPhase * 2.4) * (1.25 * sim.glideIntensity + 0.25);
            ctx.lineTo(px, -0.5 + ripple);
          }
          ctx.quadraticCurveTo(frontX + 4, -4, frontX, -6);
          ctx.lineTo(tailX, -5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          // Continuous Butter-Cream to Caramel-Beige Soft Body & Neck
          const bodyGrad = ctx.createLinearGradient(0, -24, 0, 0);
          bodyGrad.addColorStop(0, SNAIL.bodyTop);
          bodyGrad.addColorStop(0.65, SNAIL.bodyMid);
          bodyGrad.addColorStop(1, SNAIL.bodyDeep);

          ctx.save();
          ctx.fillStyle = bodyGrad;
          ctx.beginPath();
          ctx.moveTo(tailX, -2);
          ctx.bezierCurveTo(tailX + 4, -9, -6, -12, 4, -14);
          ctx.bezierCurveTo(12, -16, headX - 4, headY - 6, headX + 3, headY - 2);
          ctx.bezierCurveTo(headX + 8, headY + 2, frontX + 3, -4, frontX, -1.5);
          ctx.lineTo(tailX, -1.5);
          ctx.closePath();
          ctx.fill();

          // Subtle Wet-Dew Highlight along neck & forehead
          ctx.strokeStyle = 'rgba(255, 254, 245, 0.72)';
          ctx.lineWidth = 2.0;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(8, -13);
          ctx.quadraticCurveTo(headX - 2, headY - 4, headX + 3, headY - 2);
          ctx.stroke();
          ctx.restore();

          // Delicate Rose Cheek Blush & Tiny Smile
          if (activeEmerge > 0.35) {
            ctx.fillStyle = SNAIL.blush;
            ctx.globalAlpha = 0.5 * activeEmerge;
            ctx.beginPath();
            ctx.ellipse(headX + 2, headY + 2.5, 2.8, 1.7, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;

            ctx.strokeStyle = '#9c6e46';
            ctx.lineWidth = 1.1;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(headX + 3.8, headY + 3.2, 2.0, 0.15 * Math.PI, 0.85 * Math.PI);
            ctx.stroke();
          }

          // Lower Sensory Feeler Tentacles (soft bobbing)
          const feelerScale = clamp((activeEmerge - 0.15) / 0.85, 0, 1);
          if (feelerScale > 0.05) {
            const bob = Math.sin(sim.time * 4.2) * 1.1;
            ctx.strokeStyle = SNAIL.bodyMid;
            ctx.lineWidth = 1.7 * feelerScale;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(headX + 4, headY + 3);
            ctx.quadraticCurveTo(headX + 8, headY + 5, headX + 10.5 * feelerScale, headY + 7 + bob);
            ctx.moveTo(headX + 2.5, headY + 3.5);
            ctx.quadraticCurveTo(headX + 6, headY + 6, headX + 8.5 * feelerScale, headY + 8.5 - bob * 0.7);
            ctx.stroke();
          }

          // Upper Eye Stalks with Spring-Lag Sway & Shy Dew-Boop Tuck!
          const boopTuck = !isSleeping ? boopWave * 0.78 : 0;
          const stalkScale = clamp((isSleeping ? peekAmt : activeEmerge) * (1 - boopTuck), 0, 1);
          const sway = Math.sin(sim.time * 3.1) * 1.8 - sim.glideIntensity * 4.5 + happyWiggle * 18;

          // Far upper stalk
          this.drawEyeStalk(
            ctx,
            headX + 1.5, headY - 3,
            headX + 7.5 + sway, headY - 17,
            headX + 3 + sway * 0.4, headY - 11,
            stalkScale, sim, true
          );
          // Near upper stalk
          this.drawEyeStalk(
            ctx,
            headX - 1.5, headY - 2.5,
            headX + 2.5 + sway * 0.9, headY - 18.5,
            headX - 1 + sway * 0.35, headY - 11.5,
            stalkScale, sim, false
          );
        }

        // 5. Sculpted Spiral Shell riding smoothly on the back
        const shellX = lerp(0, -6 - inchWave * 1.4, activeEmerge);
        const shellY = lerp(-16.5, -20.5 - Math.abs(inchWave) * 0.8, activeEmerge);
        const shellTilt = lerp(0.06, -0.14 - sim.glideIntensity * 0.08, activeEmerge) + shellWobble + happyWiggle;
        this.drawSpiralShell(ctx, shellX, shellY, shellTilt, sim.nightMix);

        ctx.restore();

        // 6. Sparkles & Sleep Letters on top
        this.drawSparklesAndZs(ctx);
        ctx.restore();
      }
    }

    /* ==========================================================================
       5. INTERRUPTION-SAFE STATE MACHINE & 60FPS ANIMATION LOOP
       ========================================================================== */
    const audio = new SnailAudioEngine();

    document.getElementById('heroToggleMount').innerHTML = createSnailToggleMarkup('snail-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createSnailToggleMarkup('snail-mini', true);

    const allToggleEls = Array.from(document.querySelectorAll('.snail-toggle'));
    const engines = allToggleEls.map((el) => new SnailEngine(el, el.classList.contains('snail-toggle--compact')));

    const statusPill = document.getElementById('statusPill');
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const metricHumidity = document.getElementById('metricHumidity');
    const metricLighting = document.getElementById('metricLighting');
    const metricFlora = document.getElementById('metricFlora');
    const rootStyle = document.documentElement.style;

    const sim = {
      targetNight: false,
      state: 'SLEEPING_DAY', // SLEEPING_DAY | EMERGING | GLIDING_RIGHT | AWAKE_NIGHT | TURNING_LEFT | GLIDING_LEFT | RETRACTING
      x: LEFT_X,
      emergeProgress: 0,     // 0 = tucked in shell, 1 = fully emerged
      facingBlend: 1,        // +1 = right, -1 = left (continuous, never snaps!)
      glideIntensity: 0,     // 0..1 smooth locomotion blend
      pedalPhase: 0,
      lastTickStep: -1,
      trailAccum: 0,
      nightMix: 0,           // 0 = sunlit day rim, 1 = moonlit night rim
      speedMult: 1,
      soundOn: true,
      time: 0,
      pointerX: window.innerWidth / 2,
      pointerY: window.innerHeight / 2,
      isBlinking: false,
      boopProgress: 0
    };

    function updateTelemetry() {
      document.body.classList.toggle('night', sim.targetNight);
      allToggleEls.forEach((btn) => {
        btn.classList.toggle('is-night', sim.targetNight);
        btn.setAttribute('aria-checked', String(sim.targetNight));
      });

      const isMoving = sim.state !== 'SLEEPING_DAY' && sim.state !== 'AWAKE_NIGHT';
      statusPill.classList.toggle('is-moving', isMoving);

      const labels = {
        SLEEPING_DAY: 'Tucked · Day',
        EMERGING: 'Emerging...',
        GLIDING_RIGHT: 'Gliding Right →',
        AWAKE_NIGHT: 'Exploring · Night',
        TURNING_LEFT: 'Gliding Left ←',
        GLIDING_LEFT: 'Gliding Left ←',
        RETRACTING: 'Tucking In...'
      };
      statusText.textContent = labels[sim.state];

      // Live Terrarium Studio Preview Metrics
      previewBadge.textContent = sim.targetNight ? 'Twilight Terrarium' : 'Sunlit Moss';
      metricHumidity.textContent = sim.targetNight ? '84% Misty' : '68% Dewy';
      metricLighting.textContent = sim.targetNight ? 'Crescent Glow' : 'Morning Sun';
      metricFlora.textContent = sim.targetNight ? 'Bioluminescent' : 'Dormant';
    }

    function setNightMode(nextNight) {
      if (sim.targetNight === nextNight && (sim.state === 'SLEEPING_DAY' || sim.state === 'AWAKE_NIGHT')) return;
      sim.targetNight = nextNight;
      audio.playToggleClick();

      if (prefersReducedMotion) {
        sim.x = nextNight ? RIGHT_X : LEFT_X;
        sim.emergeProgress = nextNight ? 1 : 0;
        sim.facingBlend = nextNight ? 1 : 1;
        sim.glideIntensity = 0;
        sim.nightMix = nextNight ? 1 : 0;
        sim.state = nextNight ? 'AWAKE_NIGHT' : 'SLEEPING_DAY';
        updateTelemetry();
        if (nextNight) audio.playNightCelesta();
        else audio.playDayLullaby();
        return;
      }

      // Interruption-safe transitions from ANY state
      if (nextNight) {
        if (sim.emergeProgress < 0.85) {
          sim.state = 'EMERGING';
        } else {
          sim.state = 'GLIDING_RIGHT';
        }
      } else {
        if (sim.x <= LEFT_X + 2) {
          sim.state = 'RETRACTING';
        } else {
          sim.state = 'TURNING_LEFT';
        }
      }
      updateTelemetry();
    }

    /* Action Button: Dew Boop! */
    function triggerDewBoop() {
      sim.boopProgress = 0.001;
      audio.playDewBoop();
      engines.forEach((eng) => eng.spawnDewBurst(sim.x + sim.facingBlend * 12, GROUND_Y));
    }

    // Bind Toggle & Hover Listeners
    allToggleEls.forEach((btn, idx) => {
      btn.addEventListener('click', () => setNightMode(!sim.targetNight));
      btn.addEventListener('pointerenter', () => {
        engines[idx].isHovered = true;
        if (sim.state === 'AWAKE_NIGHT') {
          engines[idx].spawnDewBurst(RIGHT_X + 12, GROUND_Y);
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

    // Natural randomized blinking in Night Mode
    function scheduleBlink() {
      setTimeout(() => {
        if (sim.state === 'AWAKE_NIGHT') {
          sim.isBlinking = true;
          setTimeout(() => { sim.isBlinking = false; }, 140);
        }
        scheduleBlink();
      }, 2400 + Math.random() * 3400);
    }
    scheduleBlink();

    // Main 60fps Animation Loop (with dt clamping for tab-switch safety)
    let lastTs = performance.now();
    function tick(now) {
      const rawDt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const dt = rawDt / sim.speedMult;
      sim.time += dt;

      // Smoothly blend shell rim lighting between Day (0) and Night (1)
      const targetMix = sim.targetNight ? 1 : 0;
      sim.nightMix += (targetMix - sim.nightMix) * Math.min(1, dt * 3.5);

      const glideSpeed = 132; // ~1.35s across 176px track at 1x, ~3.35s at 0.4x
      const emergeRate = 3.2;
      const turnRate = 5.4;

      if (sim.state === 'EMERGING') {
        sim.emergeProgress = Math.min(1, sim.emergeProgress + dt * emergeRate);
        sim.facingBlend = Math.min(1, sim.facingBlend + dt * turnRate);
        sim.glideIntensity = Math.max(0, sim.glideIntensity - dt * 4);
        if (sim.emergeProgress >= 1) {
          sim.state = 'GLIDING_RIGHT';
          updateTelemetry();
        }
      } else if (sim.state === 'GLIDING_RIGHT') {
        sim.emergeProgress = Math.min(1, sim.emergeProgress + dt * emergeRate);
        sim.facingBlend = Math.min(1, sim.facingBlend + dt * turnRate);
        sim.glideIntensity = Math.min(1, sim.glideIntensity + dt * 5);

        if (sim.facingBlend > 0.72) {
          const dist = RIGHT_X - sim.x;
          const ease = clamp(dist / 26, 0.38, 1);
          const step = Math.min(dist, glideSpeed * ease * dt);
          sim.x += step;
          sim.pedalPhase += dt * 9.2;

          sim.trailAccum += step;
          if (sim.trailAccum >= 4.5) {
            sim.trailAccum = 0;
            engines.forEach((e) => e.addTrailPoint(sim.x - 10, GROUND_Y - 1));
          }

          // Pedal-wave synced gentle marimba glide ticks
          const tickStep = Math.floor(sim.pedalPhase / (Math.PI * 0.9));
          if (tickStep !== sim.lastTickStep) {
            sim.lastTickStep = tickStep;
            audio.playGlideTick(tickStep);
          }

          if (sim.x >= RIGHT_X - 0.4) {
            sim.x = RIGHT_X;
            sim.state = 'AWAKE_NIGHT';
            updateTelemetry();
            audio.playNightCelesta();
            engines.forEach((e) => e.spawnDewBurst(RIGHT_X + 12, GROUND_Y));
          }
        }
      } else if (sim.state === 'TURNING_LEFT') {
        sim.glideIntensity = Math.max(0, sim.glideIntensity - dt * 4);
        sim.facingBlend = Math.max(-1, sim.facingBlend - dt * turnRate);
        if (sim.facingBlend <= -0.82) {
          sim.state = 'GLIDING_LEFT';
          updateTelemetry();
        }
      } else if (sim.state === 'GLIDING_LEFT') {
        sim.emergeProgress = Math.min(1, sim.emergeProgress + dt * emergeRate);
        sim.facingBlend = Math.max(-1, sim.facingBlend - dt * turnRate);
        sim.glideIntensity = Math.min(1, sim.glideIntensity + dt * 5);

        if (sim.facingBlend < -0.72) {
          const dist = sim.x - LEFT_X;
          const ease = clamp(dist / 26, 0.38, 1);
          const step = Math.min(dist, glideSpeed * ease * dt);
          sim.x -= step;
          sim.pedalPhase += dt * 9.2;

          sim.trailAccum += step;
          if (sim.trailAccum >= 4.5) {
            sim.trailAccum = 0;
            engines.forEach((e) => e.addTrailPoint(sim.x + 10, GROUND_Y - 1));
          }

          const tickStep = Math.floor(sim.pedalPhase / (Math.PI * 0.9));
          if (tickStep !== sim.lastTickStep) {
            sim.lastTickStep = tickStep;
            audio.playGlideTick(tickStep);
          }

          if (sim.x <= LEFT_X + 0.4) {
            sim.x = LEFT_X;
            sim.state = 'RETRACTING';
            updateTelemetry();
          }
        }
      } else if (sim.state === 'RETRACTING') {
        sim.glideIntensity = Math.max(0, sim.glideIntensity - dt * 5);
        sim.facingBlend = Math.min(1, sim.facingBlend + dt * turnRate * 0.85);
        sim.emergeProgress = Math.max(0, sim.emergeProgress - dt * emergeRate);
        if (sim.emergeProgress <= 0.005) {
          sim.emergeProgress = 0;
          sim.facingBlend = 1;
          sim.state = 'SLEEPING_DAY';
          updateTelemetry();
          audio.playDayLullaby();
        }
      } else {
        sim.glideIntensity = Math.max(0, sim.glideIntensity - dt * 5);
      }

      if (sim.boopProgress > 0) {
        sim.boopProgress += dt / 0.55;
        if (sim.boopProgress >= 1) sim.boopProgress = 0;
      }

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

    document.getElementById('btnDewBoop').addEventListener('click', triggerDewBoop);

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