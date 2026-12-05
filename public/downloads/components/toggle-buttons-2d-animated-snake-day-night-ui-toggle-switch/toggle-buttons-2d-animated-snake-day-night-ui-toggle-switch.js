/* ==========================================================================
       1. CONSTANTS & STORYBOOK EMERALD-JADE SNAKE PALETTE
       ========================================================================== */
    const LOGICAL_W = 320;
    const LOGICAL_H = 124;
    const GROUND_Y = 98;
    const NODE_COUNT = 28;
    const SEG_LEN = 4.3;

    const SNAKE = {
      dorsalDark: '#059669',
      dorsalMid: '#10b981',
      dorsalLight: '#34d399',
      belly: '#fef3c7',
      marking: '#047857',
      outline: '#064e3b',
      eyeAmber: '#fbbf24',
      eyeGold: '#fde68a',
      pupil: '#1c1917',
      blush: 'rgba(244, 114, 134, 0.42)',
      tongue: '#fb7185'
    };

    const GRASS_TUFTS = [
      { x: 118, y: 100 },
      { x: 152, y: 98 },
      { x: 186, y: 100 },
      { x: 214, y: 99 }
    ];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (t) => t * t * (3 - 2 * t);

    /* Tapered radius profile along the 28-node spine (neck -> plump mid -> curled tail tip) */
    function getNodeRadius(i) {
      const u = i / (NODE_COUNT - 1);
      if (u < 0.14) {
        return lerp(6.2, 7.0, u / 0.14); // Neck gently merges into head
      }
      if (u < 0.55) {
        return 7.0 + Math.sin(((u - 0.14) / 0.41) * Math.PI) * 1.1; // Plump rounded mid-body
      }
      return lerp(7.0, 1.5, Math.pow((u - 0.55) / 0.45, 1.25)); // Smooth taper to tail tip
    }

    /* ==========================================================================
       2. ILLUSTRATED 320x124 TROPICAL OASIS SVG TRACK + CANVAS MARKUP
       ========================================================================== */
    function createSnakeToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'snake-toggle--compact' : '';
      return `
        <button
          type="button"
          class="snake-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Sunlit Oasis Day and Moonlit Tropics Night Mode"
          data-uid="${uid}"
        >
          <span class="snake-track-clip" aria-hidden="true">
            <svg class="snake-track-svg" viewBox="0 0 320 124" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#5eead4"/>
                  <stop offset="52%" stop-color="#a7f3d0"/>
                  <stop offset="100%" stop-color="#fef3c7"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#061a23"/>
                  <stop offset="55%" stop-color="#0c2f3a"/>
                  <stop offset="100%" stop-color="#115e59"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#fef08a" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#d1fae5" stop-opacity="0.46"/>
                  <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-jasmine-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#fef08a" stop-opacity="0.58"/>
                  <stop offset="55%" stop-color="#34d399" stop-opacity="0.18"/>
                  <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day & Night Tropical Skies -->
              <rect width="320" height="124" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="320" height="124" fill="url(#${uid}-sky-night)"/>

              <!-- DAY: Rotating Radiant Sun & Drifting Fluffy Clouds -->
              <g class="sun-group">
                <circle cx="66" cy="34" r="28" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round">
                  <line x1="66" y1="11" x2="66" y2="16"/>
                  <line x1="66" y1="52" x2="66" y2="57"/>
                  <line x1="43" y1="34" x2="48" y2="34"/>
                  <line x1="84" y1="34" x2="89" y2="34"/>
                  <line x1="50" y1="18" x2="54" y2="22"/>
                  <line x1="78" y1="46" x2="82" y2="50"/>
                  <line x1="82" y1="18" x2="78" y2="22"/>
                  <line x1="54" y1="46" x2="50" y2="50"/>
                </g>
                <circle cx="66" cy="34" r="12.5" fill="#fde047"/>
                <circle cx="62" cy="30" r="3" fill="#fffbeb" opacity="0.85"/>
              </g>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M132 28 C132 23 136.5 19.5 141.5 20.2 C143.5 15 150.5 13.5 155 17 C159.5 15.8 164.5 19 165 23.5 C168.5 24.5 170 28.5 167.5 31.2 C166 32.5 163.5 33 161 33 L136.5 33 C133.5 33 132 30.8 132 28 Z" fill="#fffef9" opacity="0.88"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M202 44 C202 40.5 205.5 38 209.5 38.5 C211 34.8 216.5 33.8 220 36.5 C223.5 35.8 227 38.2 227.5 41.5 C230 42.5 230.8 45.5 229 47.5 L205.5 47.5 C203 47.5 202 46 202 44 Z" fill="#fffaf0" opacity="0.8"/>
                </g>
              </g>

              <!-- NIGHT: Crescent Moon, Twinkling Stars & Golden-Lime Fireflies -->
              <g class="moon-group">
                <circle cx="248" cy="32" r="27" fill="url(#${uid}-moon-glow)"/>
                <path d="M254 17 C244 17.5 237 26 238 36 C239 46 248 52.5 257.5 50.5 C251.2 47.6 247.4 41 248.2 33.8 C249 26.6 253.6 21 259.8 18.8 C258 17.5 256 16.9 254 17 Z" fill="#fef3c7"/>
              </g>

              <g class="stars-night" fill="#fef9c3">
                <path class="star-twinkle s1" d="M124 18 L126 23 L131 25 L126 27 L124 32 L122 27 L117 25 L122 23 Z"/>
                <path class="star-twinkle s2" d="M184 29 L185.5 32.5 L189 34 L185.5 35.5 L184 39 L182.5 35.5 L179 34 L182.5 32.5 Z"/>
                <circle class="star-twinkle s3" cx="88" cy="39" r="2"/>
                <circle class="star-twinkle s4" cx="154" cy="19" r="1.7"/>
                <circle class="star-twinkle s2" cx="44" cy="45" r="1.6"/>
                <circle class="star-twinkle s3" cx="208" cy="21" r="1.8"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="64" cy="68" r="2.2" fill="#d9f99d"/>
                <circle class="firefly f2" cx="156" cy="62" r="2.0" fill="#fde047"/>
                <circle class="firefly f3" cx="212" cy="68" r="2.3" fill="#bef264"/>
              </g>

              <!-- Soft Distant Tropical Hills -->
              <path class="hill-far" d="M-10 92 Q54 64 118 82 Q188 60 256 80 Q296 68 330 82 L330 124 L-10 124 Z"/>
              <path class="hill-mid" d="M-10 96 Q74 76 148 90 Q224 74 292 88 Q314 84 330 90 L330 124 L-10 124 Z"/>

              <!-- Left: Tropical Fern Fronds & Warm Hibiscus Blossom -->
              <g class="fern-sway">
                <path class="fern-leaf" d="M24 98 Q14 78 8 68 Q20 74 25 84 Q30 72 38 68 Q31 82 28 98 Z"/>
                <path class="fern-leaf" d="M34 98 Q36 82 44 74 Q42 84 38 98 Z" opacity="0.85"/>
              </g>
              <g transform="translate(34, 88)">
                <circle cx="-3.5" cy="-2" r="3.4" fill="#fb7185"/>
                <circle cx="3.5" cy="-2" r="3.4" fill="#fb7185"/>
                <circle cx="0" cy="-5.2" r="3.4" fill="#f43f5e"/>
                <circle cx="-2.2" cy="2.5" r="3.2" fill="#f43f5e"/>
                <circle cx="2.2" cy="2.5" r="3.2" fill="#fb7185"/>
                <circle cx="0" cy="-0.6" r="2.0" fill="#fde047"/>
              </g>

              <!-- Right: Stylized Monstera Leaves & Night-Blooming Jasmine Glow -->
              <circle class="jasmine-glow-layer" cx="286" cy="82" r="38" fill="url(#${uid}-jasmine-glow)"/>
              <g class="fern-sway f2">
                <path class="monstera-leaf" d="M286 98 Q296 76 306 66 Q296 64 288 72 Q284 62 276 66 Q278 78 282 98 Z"/>
                <path class="monstera-leaf" d="M276 98 Q270 84 264 78 Q272 80 278 90 Z" opacity="0.82"/>
              </g>
              <g transform="translate(284, 86)">
                <circle class="jasmine-bud" cx="0" cy="-4" r="2.6"/>
                <circle class="jasmine-bud" cx="6" cy="-1" r="2.1"/>
                <circle class="jasmine-bud" cx="-5" cy="1" r="2.0"/>
              </g>

              <!-- Center Winding Sandy/Mossy Oasis Path -->
              <path class="path-base" d="M-10 95 Q84 91 164 94 T330 93 L330 124 L-10 124 Z"/>
              <path class="path-front" d="M-10 105 Q92 102 176 105 T330 104 L330 124 L-10 124 Z"/>

              <!-- Left: Sunlit Sandstone Basking Rock (x = 72) -->
              <ellipse class="rock-day" cx="72" cy="100" rx="31" ry="8.5"/>
              <ellipse class="rock-day-hi" cx="69" cy="97.5" rx="20" ry="3.8" opacity="0.8"/>

              <!-- Right: Mossy Moonlit Stone Perch (x = 248) -->
              <ellipse class="rock-night" cx="248" cy="100" rx="30" ry="8.5"/>
              <ellipse class="rock-night-moss" cx="246" cy="97.2" rx="21" ry="4.2" opacity="0.88"/>

              <!-- Small Rounded River Pebbles along the Oasis Path -->
              <ellipse class="pebble-stone" cx="128" cy="104" rx="5.5" ry="2.2"/>
              <ellipse class="pebble-stone" cx="164" cy="102" rx="4.2" ry="1.8"/>
              <ellipse class="pebble-stone" cx="198" cy="105" rx="5.0" ry="2.0"/>
            </svg>

            <!-- High-DPI 60fps 2D Canvas: Rustling Grass Tufts, 28-Node Snake & Particles -->
            <canvas class="snake-canvas"></canvas>
          </span>

          <!-- Crisp Inner Bevel Rim -->
          <span class="snake-track-rim" aria-hidden="true"></span>
        </button>
      `;
    }

    /* ==========================================================================
       3. PROCEDURAL WEB AUDIO API SOUND ENGINE (ZERO EXTERNAL FILES)
       ========================================================================== */
    class SnakeAudioEngine {
      constructor() {
        this.ctx = null;
        this.enabled = true;
        this.noiseBuffer = null;
      }

      init() {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            this.ctx = new AudioCtx();
            // Pre-generate 1s white noise buffer for organic leaf/sand slither swish & tongue "tsss"
            const sr = this.ctx.sampleRate;
            const buf = this.ctx.createBuffer(1, sr, sr);
            const data = buf.getChannelData(0);
            for (let i = 0; i < sr; i++) data[i] = Math.random() * 2 - 1;
            this.noiseBuffer = buf;
          }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      }

      /* Crisp tactile UI switch click */
      playToggleClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.034);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.045);
      }

      /* Gentle band-pass filtered organic leaf/sand slither swish */
      playSlitherSwish(intensity = 1) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx || !this.noiseBuffer) return;

        const now = this.ctx.currentTime;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1450 + Math.random() * 350, now);
        filter.Q.setValueAtTime(2.6, now);

        const gain = this.ctx.createGain();
        const vol = clamp(0.028 * intensity, 0.008, 0.04);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        src.start(now);
        src.stop(now + 0.15);
      }

      /* Cute soft playful "tsss" tongue-flick micro-sound */
      playTongueFlick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx || !this.noiseBuffer) return;

        const now = this.ctx.currentTime;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(4200, now);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.034, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        src.start(now);
        src.stop(now + 0.1);
      }

      /* Melodic two-note wooden kalimba/marimba wake chime on Night arrival */
      playNightKalimba() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        this.playTongueFlick();
        const now = this.ctx.currentTime + 0.03;
        [523.25, 783.99].forEach((freq, i) => {
          const t = now + i * 0.085;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.068, t + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.36);
        });
      }

      /* Warm cozy pentatonic kalimba lullaby chord on Day basking arrival */
      playDayLullaby() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        [523.25, 440.0, 392.0, 329.63].forEach((freq, i) => {
          const t = now + i * 0.085;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.052, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.38);
        });
      }

      /* Playful rattle-chime + tongue-flick sound for Sss & Flick! */
      playRattleChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        this.playTongueFlick();
        const now = this.ctx.currentTime + 0.04;
        [659.25, 783.99, 1046.5].forEach((freq, i) => {
          const t = now + i * 0.055;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.055, t + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.24);
        });
      }
    }

    /* ==========================================================================
       4. REUSABLE HIGH-DPI 2D CANVAS 28-NODE PARAMETRIC SNAKE ENGINE
       ========================================================================== */
    class SnakeEngine {
      constructor(buttonEl, isCompact = false) {
        this.btn = buttonEl;
        this.canvas = buttonEl.querySelector('.snake-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.isCompact = isCompact;

        this.isHovered = false;
        this.hoverBlend = 0;
        this.particles = [];
        this.sleepZs = [];
        this.nextZTimer = 0.6;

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

      spawnSlitherDust(x, y, isNight) {
        this.particles.push({
          type: isNight ? 'sparkle' : 'dust',
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 3,
          vx: (Math.random() - 0.5) * 14,
          vy: -(8 + Math.random() * 14),
          r: isNight ? 2.4 + Math.random() * 1.4 : 2.2 + Math.random() * 1.8,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.28,
          color: isNight
            ? (Math.random() > 0.45 ? '#34d399' : '#fde047')
            : 'rgba(227, 195, 150, 0.82)'
        });
      }

      spawnDanceSparkles(x, y, count = 6) {
        const n = this.isCompact ? Math.min(count, 3) : count;
        for (let i = 0; i < n; i++) {
          this.particles.push({
            type: i % 2 === 0 ? 'heart' : 'sparkle',
            x: x + (Math.random() - 0.5) * 20,
            y: y - 10 - Math.random() * 10,
            vx: (Math.random() - 0.5) * 26,
            vy: -(16 + Math.random() * 20),
            r: i % 2 === 0 ? 3.8 : 3.0,
            life: 0,
            maxLife: 0.72 + Math.random() * 0.25,
            color: i % 2 === 0 ? '#fb7185' : '#fde047'
          });
        }
      }

      updateEffects(dt, sim) {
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
          p.vx *= 0.95;
          p.vy *= 0.96;
        }

        // Floating 'z Z' sleep letters in Day Basking Mode
        if (sim.state === 'SLEEPING_DAY' && !this.isCompact && this.hoverBlend < 0.35 && sim.danceProgress === 0) {
          this.nextZTimer -= dt;
          if (this.nextZTimer <= 0) {
            this.nextZTimer = 1.05;
            this.sleepZs.push({
              x: 78 + (Math.random() - 0.5) * 6,
              y: 74,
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
          z.x += 5.5 * dt;
          z.y -= 12 * dt;
        }
      }

      /* Delicate Grass Tufts along the path that softly lean/rustle as the snake slithers past */
      drawRustlingGrass(ctx, sim) {
        const headX = sim.nodes[0].x;
        const isNight = sim.nightMix > 0.5;
        ctx.save();
        ctx.fillStyle = isNight ? '#1b544c' : '#53a667';
        GRASS_TUFTS.forEach((g, idx) => {
          const dist = headX - g.x;
          const proximity = Math.abs(dist) < 28 ? (1 - Math.abs(dist) / 28) : 0;
          const lean = proximity * (dist >= 0 ? 0.35 : -0.35) + Math.sin(sim.time * 2.4 + idx) * 0.05;
          ctx.save();
          ctx.translate(g.x, g.y);
          ctx.rotate(lean);
          ctx.beginPath();
          ctx.moveTo(-4, 0);
          ctx.quadraticCurveTo(-5, -7, -8, -9);
          ctx.quadraticCurveTo(-3, -6, -1, -2);
          ctx.quadraticCurveTo(0, -8, 1, -10);
          ctx.quadraticCurveTo(2, -6, 2, -2);
          ctx.quadraticCurveTo(5, -7, 8, -8);
          ctx.quadraticCurveTo(4, -3, 3, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
        ctx.restore();
      }

      drawParticlesAndZs(ctx) {
        for (const p of this.particles) {
          const t = p.life / p.maxLife;
          const alpha = Math.sin(Math.min(1, t) * Math.PI);
          ctx.save();
          ctx.globalAlpha = clamp(alpha, 0, 1);
          ctx.fillStyle = p.color;
          if (p.type === 'dust') {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * (0.65 + t * 0.6), 0, Math.PI * 2);
            ctx.fill();
          } else if (p.type === 'sparkle') {
            const s = p.r * (0.65 + alpha * 0.55);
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
          ctx.globalAlpha = clamp(Math.sin(t * Math.PI) * 0.84, 0, 1);
          ctx.fillStyle = '#065f46';
          ctx.font = `800 ${z.size}px 'SF Pro Rounded', sans-serif`;
          ctx.fillText(z.char, z.x, z.y);
          ctx.restore();
        }
      }

      /* Smooth Cohesive Storybook Snake Head seamlessly integrated at Node 0 */
      drawSnakeHead(ctx, hx, hy, angle, sim) {
        const isSleeping = sim.state === 'SLEEPING_DAY';
        const isNightAwake = sim.state === 'AWAKE_NIGHT';
        const peekAmt = isSleeping ? clamp(this.hoverBlend + Math.sin(sim.danceProgress * Math.PI), 0, 1) : 0;

        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(angle);

        // Flip vertical orientation if head is facing left so eyes/smile stay upright!
        const facingLeft = Math.cos(angle) < 0;
        if (facingLeft) ctx.scale(1, -1);

        // 1. Animated Coral-Pink Forked Tongue extending smoothly from mouth
        if (sim.tongueExt > 0.04) {
          const len = 11.5 * sim.tongueExt;
          const wiggle = Math.sin(sim.time * 38) * 1.8 * sim.tongueExt;
          ctx.save();
          ctx.strokeStyle = SNAKE.tongue;
          ctx.lineWidth = 1.65;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(9, 1.5);
          ctx.quadraticCurveTo(9 + len * 0.55, 1.5 + wiggle * 0.4, 9 + len, 1.2 + wiggle);
          // Forked tips
          ctx.moveTo(9 + len, 1.2 + wiggle);
          ctx.lineTo(9 + len + 3.2, -1.2 + wiggle * 1.2);
          ctx.moveTo(9 + len, 1.2 + wiggle);
          ctx.lineTo(9 + len + 3.2, 3.6 + wiggle * 1.2);
          ctx.stroke();
          ctx.restore();
        }

        // 2. Rounded Heart/Oval Storybook Head Silhouette (zero neck seam!)
        const headGrad = ctx.createRadialGradient(2, -4, 1.5, 1, 0, 12);
        headGrad.addColorStop(0, SNAKE.dorsalLight);
        headGrad.addColorStop(0.62, SNAKE.dorsalMid);
        headGrad.addColorStop(1, SNAKE.dorsalDark);

        ctx.beginPath();
        ctx.moveTo(-7.5, -5.5);
        ctx.bezierCurveTo(-4, -9.8, 5, -9.2, 9.8, -4.5);
        ctx.bezierCurveTo(12.2, -2.0, 12.2, 3.2, 9.2, 5.5);
        ctx.bezierCurveTo(5.0, 8.8, -4.5, 8.8, -7.5, 5.2);
        ctx.closePath();
        ctx.fillStyle = headGrad;
        ctx.fill();
        ctx.strokeStyle = SNAKE.outline;
        ctx.lineWidth = 1.05;
        ctx.stroke();

        // Warm Cream-Gold Chin/Jaw Accent
        ctx.fillStyle = SNAKE.belly;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.ellipse(3.2, 5.4, 5.6, 2.0, -0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // Rosy Cheek Blush Dot & Tiny Nostril
        ctx.fillStyle = SNAKE.blush;
        ctx.beginPath();
        ctx.ellipse(2.5, 2.6, 2.5, 1.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = SNAKE.outline;
        ctx.beginPath();
        ctx.arc(8.8, -1.6, 0.75, 0, Math.PI * 2);
        ctx.fill();

        // Friendly Gentle Smile Curve
        ctx.strokeStyle = SNAKE.outline;
        ctx.lineWidth = 1.15;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(6.5, 2.6, 2.4, 0.12 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        // 3. Large Expressive Amber-Gold Eye (Sleeping / Happy Hover / Live Cursor Tracking)
        const ex = 2.8;
        const ey = -2.4;
        if (isSleeping && peekAmt < 0.25) {
          // Peaceful closed curved eyelid
          ctx.strokeStyle = SNAKE.outline;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(ex, ey + 0.5, 2.7, 0.15 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();
        } else if ((isNightAwake && this.isHovered) || sim.danceProgress > 0.1) {
          // Happy joyful ^ ^ eye when hovered in Night or dancing!
          ctx.strokeStyle = SNAKE.outline;
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(ex, ey + 0.8, 2.7, Math.PI * 1.12, Math.PI * 1.88);
          ctx.stroke();
        } else if (sim.isBlinking) {
          ctx.strokeStyle = SNAKE.outline;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(ex - 2.6, ey);
          ctx.lineTo(ex + 2.6, ey);
          ctx.stroke();
        } else {
          const openScale = isSleeping ? clamp(peekAmt, 0.2, 1) : 1;
          // Amber-gold iris
          ctx.fillStyle = SNAKE.eyeAmber;
          ctx.beginPath();
          ctx.ellipse(ex, ey, 3.3, 3.1 * openScale, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = SNAKE.outline;
          ctx.lineWidth = 0.85;
          ctx.stroke();

          // Live cursor-tracking vertical-oval cute pupil
          const rect = this.btn.getBoundingClientRect();
          const eyeScreenX = rect.left + rect.width * (hx / LOGICAL_W);
          const eyeScreenY = rect.top + rect.height * (hy / LOGICAL_H);
          const dx = (sim.pointerX - eyeScreenX) * (facingLeft ? -1 : 1);
          const dy = sim.pointerY - eyeScreenY;
          const pAng = Math.atan2(dy, dx);
          const pDist = Math.min(Math.hypot(dx, dy) / 70, 1);
          const px = Math.cos(pAng) * pDist * 1.0;
          const py = Math.sin(pAng) * pDist * 0.85 * openScale;

          ctx.fillStyle = SNAKE.pupil;
          ctx.beginPath();
          ctx.ellipse(ex + px, ey + py, 1.35, 2.15 * openScale, 0, 0, Math.PI * 2);
          ctx.fill();

          // Twin crisp white catchlights
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex + px * 0.45 - 0.9, ey + py * 0.45 - 1.0 * openScale, 0.95, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(ex + px * 0.35 + 0.9, ey + py * 0.35 + 0.9 * openScale, 0.42, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      /* ======================================================================
         MASTER 60FPS DEPTH-SORTED 28-NODE SNAKE RENDERER
         ====================================================================== */
      render(sim) {
        const ctx = this.ctx;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.scale(this.scaleX, this.scaleY);

        // 1. Softly rustling grass tufts behind/around path
        this.drawRustlingGrass(ctx, sim);

        const nodes = sim.nodes;
        const nightMix = sim.nightMix;

        // 2. Grounded Contact Shadow along entire snake footprint
        ctx.save();
        ctx.fillStyle = nightMix > 0.5 ? 'rgba(3, 12, 16, 0.44)' : 'rgba(42, 54, 34, 0.20)';
        for (let i = NODE_COUNT - 1; i >= 0; i--) {
          const n = nodes[i];
          const r = getNodeRadius(i);
          const shadowY = Math.min(GROUND_Y + 2, Math.max(n.y + r * 0.65, GROUND_Y - 2));
          const lift = clamp((GROUND_Y - n.y) / 48, 0, 1);
          ctx.beginPath();
          ctx.ellipse(n.x, shadowY, r * (1.05 - lift * 0.35), 2.8 * (1 - lift * 0.3), 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // 3. Depth-Sorted Overlapping Body Segments (Tail -> Neck)
        //    Rendering back-to-front gives genuine 2.5D stacked coils with soft cast shadows!
        const hiR = Math.round(lerp(254, 167, nightMix));
        const hiG = Math.round(lerp(240, 243, nightMix));
        const hiB = Math.round(lerp(138, 208, nightMix));
        const hiStroke = `rgba(${hiR}, ${hiG}, ${hiB}, 0.55)`;

        for (let i = NODE_COUNT - 1; i >= 1; i--) {
          const n = nodes[i];
          const prev = nodes[i - 1];
          const r = getNodeRadius(i);
          const ang = Math.atan2(prev.y - n.y, prev.x - n.x);

          ctx.save();
          ctx.translate(n.x, n.y);
          ctx.rotate(ang);

          // Soft cast shadow beneath upper coils when stacked
          if (i < 16 && (sim.state === 'SLEEPING_DAY' || sim.state === 'AWAKE_NIGHT')) {
            ctx.fillStyle = 'rgba(4, 32, 24, 0.16)';
            ctx.beginPath();
            ctx.ellipse(0, 2.2, r * 1.05, r * 0.9, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          // Subtle dark-emerald outer contour
          ctx.fillStyle = SNAKE.outline;
          ctx.beginPath();
          ctx.arc(0, 0, r + 0.95, 0, Math.PI * 2);
          ctx.fill();

          // Rich emerald-to-mint dorsal body gradient
          const segGrad = ctx.createRadialGradient(0, -r * 0.35, r * 0.12, 0, 0, r);
          segGrad.addColorStop(0, SNAKE.dorsalLight);
          segGrad.addColorStop(0.58, SNAKE.dorsalMid);
          segGrad.addColorStop(1, SNAKE.dorsalDark);
          ctx.fillStyle = segGrad;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();

          // Warm cream-gold underbelly accent along bottom edge
          ctx.fillStyle = SNAKE.belly;
          ctx.globalAlpha = 0.55;
          ctx.beginPath();
          ctx.ellipse(0, r * 0.58, r * 0.65, r * 0.28, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;

          // Organic darker-jade saddle/diamond dorsal markings every 3rd node
          if (i % 3 === 1 && i < NODE_COUNT - 3) {
            ctx.fillStyle = SNAKE.marking;
            ctx.globalAlpha = 0.62;
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.68);
            ctx.lineTo(r * 0.52, -r * 0.12);
            ctx.lineTo(0, r * 0.28);
            ctx.lineTo(-r * 0.52, -r * 0.12);
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = 1;
          }

          // Delicate continuous glossy highlight along the top spine
          ctx.fillStyle = hiStroke;
          ctx.beginPath();
          ctx.ellipse(0, -r * 0.52, r * 0.55, r * 0.22, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }

        // 4. Cohesive Storybook Head at Node 0
        const head = nodes[0];
        const neck = nodes[1];
        let headAng = Math.atan2(head.y - neck.y, head.x - neck.x);
        if (sim.state === 'SLEEPING_DAY') {
          headAng = 0.08 - this.hoverBlend * 0.18;
        } else if (sim.state === 'AWAKE_NIGHT') {
          headAng = Math.PI - 0.08 + Math.sin(sim.time * 2.2) * 0.08;
        }
        this.drawSnakeHead(ctx, head.x, head.y, headAng, sim);

        // 5. Dust, Firefly Sparkles, Hearts & Sleep Letters
        this.drawParticlesAndZs(ctx);
        ctx.restore();
      }
    }

    /* ==========================================================================
       5. POSE GENERATORS & INTERRUPTION-SAFE 60FPS STATE MACHINE
       ========================================================================== */
    const audio = new SnakeAudioEngine();

    document.getElementById('heroToggleMount').innerHTML = createSnakeToggleMarkup('snake-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createSnakeToggleMarkup('snake-mini', true);

    const allToggleEls = Array.from(document.querySelectorAll('.snake-toggle'));
    const engines = allToggleEls.map((el) => new SnakeEngine(el, el.classList.contains('snake-toggle--compact')));

    const statusPill = document.getElementById('statusPill');
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const metricClimate = document.getElementById('metricClimate');
    const metricSnake = document.getElementById('metricSnake');
    const metricFlora = document.getElementById('metricFlora');
    const rootStyle = document.documentElement.style;

    /* Target pose: Cozy Concentric Day Basking Spiral (centered at x=72, y=93) */
    function getDayCoilTarget(i, time, peekAmt) {
      const breathe = 1 + Math.sin(time * 2.1) * 0.028;
      if (i === 0) {
        return { x: 76, y: 84.5 - peekAmt * 7.5 };
      }
      const u = (i - 1) / (NODE_COUNT - 2);
      const theta = 0.35 + u * Math.PI * 3.15;
      const rx = lerp(11, 24, u) * breathe;
      const ry = lerp(4.2, 8.2, u) * breathe;
      const yLift = i < 4 ? (1 - i / 4) * peekAmt * 5.5 : 0;
      return {
        x: 72 + Math.cos(theta) * rx,
        y: 93 + Math.sin(theta) * ry - (1 - u) * 3.8 - yLift
      };
    }

    /* Target pose: Alert Night 2-Tier Sculptural Perch (base at x=248, y=95, head ~242, 55) */
    function getNightPerchTarget(i, time, danceAmt) {
      const sway = Math.sin(time * 2.4) * (3.2 + danceAmt * 5.5);
      if (i <= 10) {
        // Upper neck rising gracefully into an S-curve perch
        const u = i / 10; // 0 = head, 1 = coil join
        const x = lerp(240 + sway, 250, u) + Math.sin(u * Math.PI) * (7.5 + sway * 0.35);
        const y = lerp(55 - danceAmt * 4, 88, Math.pow(u, 0.92));
        return { x, y };
      }
      // Lower body coiled cleanly into a 2-tier stack on the mossy stone
      const u = (i - 10) / (NODE_COUNT - 11);
      const theta = u * Math.PI * 2.6;
      const rx = lerp(14, 22, u);
      const ry = lerp(4.8, 7.6, u);
      return {
        x: 248 + Math.cos(theta) * rx,
        y: 94.5 + Math.sin(theta) * ry - (1 - u) * 4.5
      };
    }

    const sim = {
      targetNight: false,
      state: 'SLEEPING_DAY', // SLEEPING_DAY | UNCOILING | SLITHERING_RIGHT | COILING_NIGHT | AWAKE_NIGHT | SLITHERING_LEFT | COILING_DAY
      nodes: Array.from({ length: NODE_COUNT }, (_, i) => getDayCoilTarget(i, 0, 0)),
      headAngle: 0,
      slitherPhase: 0,
      lastSwishStep: -1,
      dustAccum: 0,
      nightMix: 0,
      tongueTimer: 1.8,
      tongueExt: 0,
      tongueActive: false,
      tonguePhase: 0,
      danceProgress: 0,
      speedMult: 1,
      soundOn: true,
      time: 0,
      pointerX: window.innerWidth / 2,
      pointerY: window.innerHeight / 2,
      isBlinking: false
    };

    function triggerTongueFlick(withAudio = true) {
      sim.tongueActive = true;
      sim.tonguePhase = 0;
      if (withAudio) audio.playTongueFlick();
    }

    function updateTelemetry() {
      document.body.classList.toggle('night', sim.targetNight);
      allToggleEls.forEach((btn) => {
        btn.classList.toggle('is-night', sim.targetNight);
        btn.setAttribute('aria-checked', String(sim.targetNight));
      });

      const isMoving = sim.state !== 'SLEEPING_DAY' && sim.state !== 'AWAKE_NIGHT';
      statusPill.classList.toggle('is-moving', isMoving);

      const labels = {
        SLEEPING_DAY: 'Basking · Day',
        UNCOILING: 'Uncoiling…',
        SLITHERING_RIGHT: 'Slithering Right →',
        COILING_NIGHT: 'Coiling Up…',
        AWAKE_NIGHT: 'Alert · Night',
        SLITHERING_LEFT: 'Slithering Left ←',
        COILING_DAY: 'Coiling Up…'
      };
      statusText.textContent = labels[sim.state];

      previewBadge.textContent = sim.targetNight ? 'Moonlit Tropics' : 'Sunlit Oasis';
      metricClimate.textContent = sim.targetNight ? 'Misty Nocturnal' : 'Warm Sandstone';
      metricSnake.textContent = isMoving
        ? 'Serpentine Slither'
        : (sim.targetNight ? 'Alert S-Perch' : 'Coiled & Basking');
      metricFlora.textContent = sim.targetNight ? 'Glowing Jasmine' : 'Sunlit Hibiscus';
    }

    function setNightMode(nextNight) {
      if (sim.targetNight === nextNight && (sim.state === 'SLEEPING_DAY' || sim.state === 'AWAKE_NIGHT')) return;
      sim.targetNight = nextNight;
      audio.playToggleClick();

      if (prefersReducedMotion) {
        sim.nightMix = nextNight ? 1 : 0;
        sim.state = nextNight ? 'AWAKE_NIGHT' : 'SLEEPING_DAY';
        for (let i = 0; i < NODE_COUNT; i++) {
          const pt = nextNight ? getNightPerchTarget(i, sim.time, 0) : getDayCoilTarget(i, sim.time, 0);
          sim.nodes[i].x = pt.x;
          sim.nodes[i].y = pt.y;
        }
        updateTelemetry();
        if (nextNight) audio.playNightKalimba();
        else audio.playDayLullaby();
        return;
      }

      // Interruption-safe transitions from ANY state
      if (nextNight) {
        sim.state = sim.state === 'SLEEPING_DAY' ? 'UNCOILING' : 'SLITHERING_RIGHT';
        if (sim.state === 'UNCOILING') triggerTongueFlick(true);
      } else {
        sim.state = 'SLITHERING_LEFT';
      }
      updateTelemetry();
    }

    /* Action Button: Sss & Flick! */
    function triggerSssAndFlick() {
      sim.danceProgress = 0.001;
      triggerTongueFlick(false);
      audio.playRattleChime();
      const head = sim.nodes[0];
      engines.forEach((e) => e.spawnDanceSparkles(head.x, head.y, 6));
    }

    // Bind Toggle & Hover Listeners
    allToggleEls.forEach((btn, idx) => {
      btn.addEventListener('click', () => setNightMode(!sim.targetNight));
      btn.addEventListener('pointerenter', () => {
        engines[idx].isHovered = true;
        if (sim.state === 'SLEEPING_DAY' || sim.state === 'AWAKE_NIGHT') {
          triggerTongueFlick(true);
          if (sim.state === 'AWAKE_NIGHT') {
            engines[idx].spawnDanceSparkles(sim.nodes[0].x, sim.nodes[0].y, 4);
          }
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
          setTimeout(() => { sim.isBlinking = false; }, 135);
        }
        scheduleBlink();
      }, 2200 + Math.random() * 3400);
    }
    scheduleBlink();

    /* Distance-constrained ribbon kinematics (keeps segLen constant for liquid-silk slither) */
    function solveRibbonConstraints(nodes, segLen) {
      for (let i = 1; i < nodes.length; i++) {
        const prev = nodes[i - 1];
        const cur = nodes[i];
        const dx = cur.x - prev.x;
        const dy = cur.y - prev.y;
        const dist = Math.hypot(dx, dy) || 0.0001;
        cur.x = prev.x + (dx / dist) * segLen;
        cur.y = prev.y + (dy / dist) * segLen;
      }
    }

    // Main 60fps Animation Loop (dt clamped for tab-switch safety)
    let lastTs = performance.now();
    function tick(now) {
      const rawDt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const dt = rawDt / sim.speedMult;
      sim.time += dt;

      // Smooth Day/Night mix for Canvas lighting & grass
      const targetMix = sim.targetNight ? 1 : 0;
      sim.nightMix += (targetMix - sim.nightMix) * Math.min(1, dt * 3.6);

      // Update Sss & Flick dance timer
      if (sim.danceProgress > 0) {
        sim.danceProgress += dt / 0.85;
        if (sim.danceProgress >= 1) sim.danceProgress = 0;
      }
      const danceWave = sim.danceProgress > 0 ? Math.sin(sim.danceProgress * Math.PI) : 0;
      const maxHover = Math.max(engines[0].hoverBlend, engines[1].hoverBlend);

      // Periodic curious tongue flick in Night Mode
      if (sim.state === 'AWAKE_NIGHT' && !sim.tongueActive) {
        sim.tongueTimer -= dt;
        if (sim.tongueTimer <= 0) {
          sim.tongueTimer = 2.6 + Math.random() * 2.8;
          triggerTongueFlick(false);
        }
      }
      if (sim.tongueActive) {
        sim.tonguePhase += dt / 0.34;
        sim.tongueExt = Math.sin(clamp(sim.tonguePhase, 0, 1) * Math.PI);
        if (sim.tonguePhase >= 1) {
          sim.tongueActive = false;
          sim.tongueExt = 0;
        }
      }

      // 28-Node Spine State Machine
      const slitherSpeed = 165;

      if (sim.state === 'SLEEPING_DAY') {
        const peek = clamp(maxHover + danceWave, 0, 1);
        for (let i = 0; i < NODE_COUNT; i++) {
          const tgt = getDayCoilTarget(i, sim.time, peek);
          sim.nodes[i].x += (tgt.x - sim.nodes[i].x) * Math.min(1, dt * 8.5);
          sim.nodes[i].y += (tgt.y - sim.nodes[i].y) * Math.min(1, dt * 8.5);
        }
      } else if (sim.state === 'UNCOILING') {
        const head = sim.nodes[0];
        head.x += (104 - head.x) * Math.min(1, dt * 9);
        head.y += (GROUND_Y - 7 - head.y) * Math.min(1, dt * 9);
        solveRibbonConstraints(sim.nodes, SEG_LEN);
        if (head.x >= 98) {
          sim.state = 'SLITHERING_RIGHT';
          updateTelemetry();
        }
      } else if (sim.state === 'SLITHERING_RIGHT' || sim.state === 'SLITHERING_LEFT') {
        const goingRight = sim.state === 'SLITHERING_RIGHT';
        const targetX = goingRight ? 248 : 74;
        const dir = goingRight ? 1 : -1;

        sim.slitherPhase += dt * 13.5;
        const head = sim.nodes[0];
        const dist = Math.abs(targetX - head.x);
        const ease = clamp(dist / 24, 0.48, 1);

        // Organic sinusoidal wave path for the head
        head.x += dir * Math.min(dist, slitherSpeed * ease * dt);
        const waveY = GROUND_Y - 7 + Math.sin(sim.slitherPhase) * 6.5;
        head.y += (waveY - head.y) * Math.min(1, dt * 14);

        // Ribbon kinematics + subtle travelling lateral undulation
        solveRibbonConstraints(sim.nodes, SEG_LEN);
        for (let i = 2; i < NODE_COUNT; i++) {
          const ripple = Math.sin(sim.slitherPhase - i * 0.45) * 0.65;
          sim.nodes[i].y = clamp(sim.nodes[i].y + ripple * dt * 12, 66, GROUND_Y + 1);
        }

        // Rhythmic leaf/sand slither swish audio
        const swishStep = Math.floor(sim.slitherPhase / Math.PI);
        if (swishStep !== sim.lastSwishStep) {
          sim.lastSwishStep = swishStep;
          audio.playSlitherSwish(ease);
        }

        // Dust / firefly sparkle particles
        sim.dustAccum += dt;
        if (sim.dustAccum >= 0.065) {
          sim.dustAccum = 0;
          const tail = sim.nodes[Math.floor(NODE_COUNT * 0.6)];
          engines.forEach((e) => e.spawnSlitherDust(tail.x, GROUND_Y, sim.nightMix > 0.5));
        }

        if (dist <= 2.5) {
          sim.state = goingRight ? 'COILING_NIGHT' : 'COILING_DAY';
          updateTelemetry();
        }
      } else if (sim.state === 'COILING_NIGHT') {
        let maxErr = 0;
        for (let i = 0; i < NODE_COUNT; i++) {
          const tgt = getNightPerchTarget(i, sim.time, 0);
          sim.nodes[i].x += (tgt.x - sim.nodes[i].x) * Math.min(1, dt * 9.5);
          sim.nodes[i].y += (tgt.y - sim.nodes[i].y) * Math.min(1, dt * 9.5);
          maxErr = Math.max(maxErr, Math.hypot(tgt.x - sim.nodes[i].x, tgt.y - sim.nodes[i].y));
        }
        if (maxErr < 2.2) {
          sim.state = 'AWAKE_NIGHT';
          updateTelemetry();
          audio.playNightKalimba();
          engines.forEach((e) => e.spawnDanceSparkles(sim.nodes[0].x, sim.nodes[0].y, 5));
        }
      } else if (sim.state === 'COILING_DAY') {
        let maxErr = 0;
        for (let i = 0; i < NODE_COUNT; i++) {
          const tgt = getDayCoilTarget(i, sim.time, 0);
          sim.nodes[i].x += (tgt.x - sim.nodes[i].x) * Math.min(1, dt * 9.5);
          sim.nodes[i].y += (tgt.y - sim.nodes[i].y) * Math.min(1, dt * 9.5);
          maxErr = Math.max(maxErr, Math.hypot(tgt.x - sim.nodes[i].x, tgt.y - sim.nodes[i].y));
        }
        if (maxErr < 2.2) {
          sim.state = 'SLEEPING_DAY';
          updateTelemetry();
          audio.playDayLullaby();
        }
      } else if (sim.state === 'AWAKE_NIGHT') {
        for (let i = 0; i < NODE_COUNT; i++) {
          const tgt = getNightPerchTarget(i, sim.time, danceWave);
          sim.nodes[i].x += (tgt.x - sim.nodes[i].x) * Math.min(1, dt * 9);
          sim.nodes[i].y += (tgt.y - sim.nodes[i].y) * Math.min(1, dt * 9);
        }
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

    document.getElementById('btnSssFlick').addEventListener('click', triggerSssAndFlick);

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