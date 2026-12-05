/* ==========================================================================
       1. CONSTANTS & PAINTERLY STORYBOOK TURTLE PALETTE
       ========================================================================== */
    const LOGICAL_W = 320;
    const LOGICAL_H = 124;
    const GROUND_Y = 100;
    const LEFT_X = 76;
    const RIGHT_X = 246;

    const TURTLE = {
      skinTop: '#8db870',
      skinMid: '#6f9d58',
      skinFar: '#517942',
      throat: '#e2e9b8',
      blush: 'rgba(236, 134, 126, 0.45)',
      toe: '#efe7c8',
      shellTopDay: '#469672',
      shellMidDay: '#2b6e55',
      shellDeepDay: '#1b4a3b',
      shellSeamDay: 'rgba(182, 206, 122, 0.55)',
      shellTopNight: '#2c6b6e',
      shellMidNight: '#1a4952',
      shellDeepNight: '#0f2d38',
      shellSeamNight: 'rgba(128, 214, 210, 0.36)',
      plastron: '#ecdcb8',
      plastronShade: '#d5be90',
      rimShadow: '#16332a',
      eyeCream: '#fffdf4',
      iris: '#c4832b',
      irisGlow: '#f2be5c',
      pupil: '#1d2b24'
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (t) => t * t * (3 - 2 * t);

    /* ==========================================================================
       2. ILLUSTRATED SVG COASTAL COVE TRACK + HIGH-DPI CANVAS MARKUP BUILDER
       ========================================================================== */
    function createTurtleToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'turtle-toggle--compact' : '';
      return `
        <button
          type="button"
          class="turtle-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Coastal Day and Night Mode"
          data-uid="${uid}"
        >
          <span class="turtle-track-clip" aria-hidden="true">
            <svg class="turtle-track-svg" viewBox="0 0 320 124" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="92" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#5ec2d8"/>
                  <stop offset="56%" stop-color="#a8e2ea"/>
                  <stop offset="100%" stop-color="#fef1cf"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="92" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#081226"/>
                  <stop offset="56%" stop-color="#102544"/>
                  <stop offset="100%" stop-color="#193b57"/>
                </linearGradient>
                <linearGradient id="${uid}-water-day" x1="0" y1="74" x2="0" y2="98" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#4ecdc4"/>
                  <stop offset="100%" stop-color="#2fa4b2"/>
                </linearGradient>
                <linearGradient id="${uid}-water-night" x1="0" y1="74" x2="0" y2="98" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#133d54"/>
                  <stop offset="100%" stop-color="#0b2436"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe794" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#f7be52" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#d8f6ff" stop-opacity="0.48"/>
                  <stop offset="100%" stop-color="#64d2d8" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day & Night Skies -->
              <rect width="320" height="124" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="320" height="124" fill="url(#${uid}-sky-night)"/>

              <!-- DAY: Rotating Golden Sun (Left) & Soft Drifting Clouds -->
              <g class="sun-group">
                <circle cx="68" cy="36" r="30" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f2b53c" stroke-width="2.4" stroke-linecap="round">
                  <line x1="68" y1="12" x2="68" y2="17"/>
                  <line x1="68" y1="55" x2="68" y2="60"/>
                  <line x1="44" y1="36" x2="49" y2="36"/>
                  <line x1="87" y1="36" x2="92" y2="36"/>
                  <line x1="51" y1="19" x2="55" y2="23"/>
                  <line x1="81" y1="49" x2="85" y2="53"/>
                  <line x1="85" y1="19" x2="81" y2="23"/>
                  <line x1="55" y1="49" x2="51" y2="53"/>
                </g>
                <circle cx="68" cy="36" r="13" fill="#ffd966"/>
                <circle cx="64" cy="32" r="3.2" fill="#fff7d4" opacity="0.85"/>
              </g>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M142 30 C142 25 146.5 21.5 151.5 22.2 C153.5 17 160.5 15.5 165 19 C169.5 17.8 174.5 21 175 25.5 C178.5 26.5 180 30.5 177.5 33.2 C176 34.5 173.5 35 171 35 L146.5 35 C143.5 35 142 32.8 142 30 Z" fill="#fffef9" opacity="0.92"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M214 52 C214 48.5 217.5 46 221.5 46.5 C223 42.8 228.5 41.8 232 44.5 C235.5 43.8 239 46.2 239.5 49.5 C242 50.5 242.8 53.5 241 55.5 L217.5 55.5 C215 55.5 214 54 214 52 Z" fill="#fffaf0" opacity="0.84"/>
                </g>
              </g>

              <!-- NIGHT: Rising Crescent Moon (Right), Twinkling Stars & Bioluminescent Sparkles -->
              <g class="moon-group">
                <circle cx="250" cy="36" r="28" fill="url(#${uid}-moon-glow)"/>
                <path d="M256 21 C246 21.5 239 30 240 40 C241 50 250 56.5 259.5 54.5 C253.2 51.6 249.4 45 250.2 37.8 C251 30.6 255.6 25 261.8 22.8 C260 21.5 258 20.9 256 21 Z" fill="#fff4c7"/>
              </g>

              <g class="stars-night" fill="#fff8d6">
                <path class="star-twinkle s1" d="M126 20 L128 25 L133 27 L128 29 L126 34 L124 29 L119 27 L124 25 Z"/>
                <path class="star-twinkle s2" d="M186 34 L187.5 37.5 L191 39 L187.5 40.5 L186 44 L184.5 40.5 L181 39 L184.5 37.5 Z"/>
                <circle class="star-twinkle s3" cx="92" cy="42" r="2"/>
                <circle class="star-twinkle s4" cx="158" cy="18" r="1.7"/>
                <circle class="star-twinkle s2" cx="46" cy="48" r="1.6"/>
                <circle class="star-twinkle s3" cx="212" cy="22" r="1.8"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="56" cy="70" r="2.3" fill="#5eead4"/>
                <circle class="firefly f2" cx="146" cy="66" r="2.2" fill="#fde047"/>
                <circle class="firefly f3" cx="204" cy="72" r="2.1" fill="#5eead4"/>
              </g>

              <!-- Distant Coastal Cove Hills -->
              <path class="cove-hill-far" d="M-10 82 Q68 54 152 72 T330 68 L330 100 L-10 100 Z"/>
              <path class="cove-hill-near" d="M-10 84 Q96 66 196 79 T330 75 L330 100 L-10 100 Z"/>

              <!-- Gentle Shimmering Aqua Lagoon Water Edge -->
              <rect x="0" y="78" width="320" height="22" fill="url(#${uid}-water-day)"/>
              <rect class="water-night-layer" x="0" y="78" width="320" height="22" fill="url(#${uid}-water-night)"/>

              <g class="water-shimmer" opacity="0.45">
                <rect x="26" y="83" width="34" height="2" rx="1" fill="#e0fbff"/>
                <rect x="118" y="86" width="42" height="2" rx="1" fill="#e0fbff"/>
                <rect x="210" y="82" width="30" height="2" rx="1" fill="#e0fbff"/>
              </g>

              <!-- Moonlit Water Reflection Shimmer -->
              <g class="moon-reflection" fill="#bae6fd" opacity="0.45">
                <rect x="234" y="82" width="32" height="2.6" rx="1.3"/>
                <rect x="240" y="87" width="20" height="2.2" rx="1.1" opacity="0.7"/>
              </g>

              <!-- Warm Sandy Pebble Shoreline Trail -->
              <path class="sand-rim" d="M-10 92 Q86 87 166 91 T330 90 L330 124 L-10 124 Z"/>
              <path class="sand-shore" d="M-10 96 Q86 92 166 95 T330 94 L330 124 L-10 124 Z"/>

              <!-- Tiny Smooth Coastal Pebbles -->
              <g class="pebble">
                <ellipse cx="42" cy="109" rx="5.5" ry="2.4"/>
                <ellipse cx="128" cy="112" rx="4.2" ry="1.9"/>
                <ellipse cx="186" cy="108" rx="6" ry="2.5"/>
                <ellipse cx="278" cy="111" rx="4.8" ry="2"/>
              </g>

              <!-- Swaying Coastal Sea-Grass Blades -->
              <g class="grass-sway-1">
                <path class="seagrass" d="M24 98 Q20 84 15 74" stroke-width="2.4" stroke-linecap="round"/>
                <path class="seagrass" d="M30 99 Q30 87 34 78" stroke-width="2.1" stroke-linecap="round"/>
              </g>
              <g class="grass-sway-2">
                <path class="seagrass" d="M294 98 Q298 84 303 74" stroke-width="2.4" stroke-linecap="round"/>
                <path class="seagrass" d="M288 99 Q287 87 283 79" stroke-width="2.1" stroke-linecap="round"/>
              </g>
            </svg>

            <!-- High-DPI 60fps 2D Canvas for the Storybook Turtle & Particles -->
            <canvas class="turtle-canvas"></canvas>
          </span>

          <!-- Crisp Inner Bevel Rim -->
          <span class="turtle-track-rim" aria-hidden="true"></span>
        </button>
      `;
    }

    /* ==========================================================================
       3. PROCEDURAL WEB AUDIO API SOUND ENGINE (ZERO EXTERNAL FILES)
       ========================================================================== */
    class TurtleAudioEngine {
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

      /* Tactile soft wooden/marimba switch click */
      playSwitchClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.055);
      }

      /* Soft rhythmic sand-pat footstep on paw-ground contacts */
      playSandStep(pitchOffset = 0) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140 + pitchOffset, now);
        osc.frequency.exponentialRampToValueAtTime(58, now + 0.045);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.055);

        // Soft sandy brush noise
        const bufSize = Math.floor(this.ctx.sampleRate * 0.045);
        const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buf;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1250 + pitchOffset * 6, now);
        filter.Q.value = 1.2;

        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.038, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.ctx.destination);
        noise.start(now);
      }

      /* Descending wooden-marimba lullaby chime + soft tuck swoosh */
      playNightSleepChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const notes = [659.25, 587.33, 493.88, 392.0]; // E5 -> D5 -> B4 -> G4
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.085;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.07, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.34);
        });
      }

      /* Ascending kalimba/marimba wake chime + cute soft happy chirp */
      playDayWakeChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.075;
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.065, t + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.3);
        });
      }

      /* Hollow wooden shell-knock + curious upward blip */
      playShellBoop() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        // Hollow wooden knock (two quick taps)
        [0, 0.09].forEach((offset, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          const base = idx === 0 ? 310 : 365;
          osc.frequency.setValueAtTime(base, now + offset);
          osc.frequency.exponentialRampToValueAtTime(base * 0.62, now + offset + 0.055);
          gain.gain.setValueAtTime(0.14, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.065);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.07);
        });

        // Curious upward blip
        const blip = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        blip.type = 'sine';
        blip.frequency.setValueAtTime(440, now + 0.16);
        blip.frequency.exponentialRampToValueAtTime(680, now + 0.25);
        bGain.gain.setValueAtTime(0.001, now + 0.16);
        bGain.gain.linearRampToValueAtTime(0.06, now + 0.18);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
        blip.connect(bGain);
        bGain.connect(this.ctx.destination);
        blip.start(now + 0.16);
        blip.stop(now + 0.28);
      }
    }

    /* ==========================================================================
       4. HIGH-DPI 2D CANVAS STORYBOOK TURTLE RENDERING ENGINE
       ========================================================================== */
    class TurtleCanvasRenderer {
      constructor(buttonEl, isCompact = false) {
        this.btn = buttonEl;
        this.canvas = buttonEl.querySelector('.turtle-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.isCompact = isCompact;

        this.isHovered = false;
        this.hoverPeek = 0; // 0..1 smooth hover response
        this.particles = [];
        this.sleepZs = [];
        this.nextZTimer = 0.5;
        this.nextSparkleTimer = 0.3;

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

      spawnSandPuff(x, y, dir, isNight) {
        for (let i = 0; i < 2; i++) {
          this.particles.push({
            type: 'dust',
            x: x + (Math.random() - 0.5) * 8,
            y: y - 1,
            vx: -dir * (12 + Math.random() * 18),
            vy: -(10 + Math.random() * 14),
            r: 2.8 + Math.random() * 2.8,
            life: 0,
            maxLife: 0.45 + Math.random() * 0.18,
            color: isNight ? 'rgba(130, 214, 218, 0.52)' : 'rgba(244, 226, 190, 0.88)'
          });
        }
        if (Math.random() > 0.5) {
          this.particles.push({
            type: 'sparkle',
            x: x + (Math.random() - 0.5) * 10,
            y: y - 4,
            vx: -dir * (8 + Math.random() * 14),
            vy: -(18 + Math.random() * 16),
            r: 3 + Math.random() * 2,
            life: 0,
            maxLife: 0.55,
            color: isNight ? '#5eead4' : '#ffe680'
          });
        }
      }

      spawnHappySparkle(x, y) {
        if (this.isCompact) return;
        this.particles.push({
          type: Math.random() > 0.45 ? 'sparkle' : 'heart',
          x: x + (Math.random() - 0.5) * 22,
          y: y - 28 - Math.random() * 8,
          vx: (Math.random() - 0.5) * 10,
          vy: -(16 + Math.random() * 12),
          r: 3.6 + Math.random() * 1.8,
          life: 0,
          maxLife: 0.85,
          color: Math.random() > 0.45 ? '#5eead4' : '#fda4af'
        });
      }

      updateParticles(dt, sim) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
          const p = this.particles[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            this.particles.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.94;
          p.vy *= 0.95;
        }

        // Smooth hover interpolation
        const targetHover = this.isHovered ? 1 : 0;
        this.hoverPeek += (targetHover - this.hoverPeek) * Math.min(1, dt * 8);

        // Day hover happy sparkles
        if (this.isHovered && sim.phaseLabel === 'Awake · Sunlit Day' && !this.isCompact) {
          this.nextSparkleTimer -= dt;
          if (this.nextSparkleTimer <= 0) {
            this.nextSparkleTimer = 0.42;
            this.spawnHappySparkle(sim.x + 18, GROUND_Y);
          }
        }

        // Night sleeping floating 'z Z' letters
        if (sim.tuck > 0.88 && sim.targetNight && !this.isCompact) {
          this.nextZTimer -= dt;
          if (this.nextZTimer <= 0) {
            this.nextZTimer = 1.05;
            this.sleepZs.push({
              x: sim.x + 8 + (Math.random() - 0.5) * 8,
              y: GROUND_Y - 34,
              char: Math.random() > 0.45 ? 'Z' : 'z',
              size: Math.random() > 0.45 ? 13 : 10,
              life: 0,
              maxLife: 2.3
            });
          }
        }
        for (let i = this.sleepZs.length - 1; i >= 0; i--) {
          const z = this.sleepZs[i];
          z.life += dt;
          if (z.life >= z.maxLife || sim.tuck < 0.7) {
            this.sleepZs.splice(i, 1);
            continue;
          }
          z.x += 6.5 * dt;
          z.y -= 12 * dt;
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
          } else if (p.type === 'sparkle') {
            const s = p.r * (0.6 + Math.sin(t * Math.PI) * 0.6);
            ctx.translate(p.x, p.y);
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.quadraticCurveTo(0, 0, s, 0);
            ctx.quadraticCurveTo(0, 0, 0, s);
            ctx.quadraticCurveTo(0, 0, -s, 0);
            ctx.quadraticCurveTo(0, 0, 0, -s);
            ctx.fill();
          } else if (p.type === 'heart') {
            const s = p.r * 0.85;
            ctx.translate(p.x, p.y);
            ctx.beginPath();
            ctx.moveTo(0, s * 0.6);
            ctx.bezierCurveTo(-s * 1.2, -s * 0.3, -s * 0.6, -s * 1.2, 0, -s * 0.35);
            ctx.bezierCurveTo(s * 0.6, -s * 1.2, s * 1.2, -s * 0.3, 0, s * 0.6);
            ctx.fill();
          }
          ctx.restore();
        }

        // Draw floating sleep 'z Z'
        for (const z of this.sleepZs) {
          const t = z.life / z.maxLife;
          const alpha = Math.sin(t * Math.PI) * 0.85;
          ctx.save();
          ctx.globalAlpha = clamp(alpha, 0, 1);
          ctx.fillStyle = '#c8f0f4';
          ctx.font = `800 ${z.size}px 'SF Pro Rounded', system-ui, sans-serif`;
          ctx.fillText(z.char, z.x, z.y);
          ctx.restore();
        }
      }

      /* ======================================================================
         DRAW SINGLE CONTINUOUS ARTICULATED LEG (ZERO DISJOINTED OVALS)
         ====================================================================== */
      drawArticulatedLeg(ctx, rootX, rootY, swingAngle, liftAmt, tuck, isFar) {
        if (tuck > 0.96) return;
        const vis = 1 - tuck;

        // Smooth tucking pulls leg upward into shell cavity
        const rx = lerp(rootX, rootX * 0.65, tuck);
        const ry = lerp(rootY, rootY - 7, tuck);
        const legLen = 13.5 * vis;
        const swing = swingAngle * vis;
        const lift = liftAmt * vis;

        // Knee and ankle positions driven smoothly by sinusoidal gait
        const footX = rx + Math.sin(swing) * 8.5;
        const footY = ry + legLen - lift * 4.5;
        const kneeX = lerp(rx, footX, 0.52) + Math.cos(swing) * 1.8;
        const kneeY = lerp(ry, footY, 0.48) - lift * 1.5;

        ctx.save();
        ctx.fillStyle = isFar ? TURTLE.skinFar : TURTLE.skinMid;

        // Single continuous closed organic Bezier leg silhouette
        ctx.beginPath();
        ctx.moveTo(rx - 4.8, ry - 2);
        ctx.quadraticCurveTo(kneeX - 5.2, kneeY, footX - 4.4, footY - 1);
        // Rounded webbed paw bottom
        ctx.bezierCurveTo(footX - 4.5, footY + 3.2, footX + 5.8, footY + 3.2, footX + 6.2, footY - 0.5);
        ctx.quadraticCurveTo(kneeX + 4.4, kneeY - 0.5, rx + 4.8, ry - 2);
        ctx.closePath();
        ctx.fill();

        // Tiny soft cream toes on near legs
        if (!isFar && vis > 0.35) {
          ctx.fillStyle = TURTLE.toe;
          ctx.beginPath();
          ctx.arc(footX + 4.6, footY + 0.8, 1.35 * vis, 0, Math.PI * 2);
          ctx.arc(footX + 2.1, footY + 1.5, 1.25 * vis, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      /* ======================================================================
         DRAW SEAMLESS S-CURVE NECK & HEAD (ZERO NECK-TO-HEAD SEAM!)
         ====================================================================== */
      drawNeckAndHead(ctx, sim, effectiveTuck, headBob, isNightBlend) {
        const emerge = 1 - effectiveTuck;
        if (emerge < 0.04) return;

        // Smooth retraction into the shadowed front shell opening
        const neckReach = lerp(4, 24.5, emerge);
        const headY = lerp(-8, -17.5 + headBob, emerge);
        const headTilt = lerp(0.18, -0.04, emerge) + (sim.isWalking ? Math.sin(sim.walkPhase * 2) * 0.04 : 0);

        ctx.save();
        ctx.translate(16, 0); // Anchored cleanly inside front shell opening

        // Continuous skin gradient from neck into head
        const skinGrad = ctx.createLinearGradient(0, headY - 12, neckReach + 12, headY + 10);
        skinGrad.addColorStop(0, TURTLE.skinMid);
        skinGrad.addColorStop(0.55, TURTLE.skinTop);
        skinGrad.addColorStop(1, '#98c279');

        // 1. Single continuous Bezier S-curve Neck + Rounded Head silhouette
        ctx.fillStyle = skinGrad;
        ctx.beginPath();
        // Top of neck emerging from shell
        ctx.moveTo(-4, -12);
        ctx.bezierCurveTo(
          neckReach * 0.35, -13,
          neckReach * 0.55, headY - 10,
          neckReach - 2, headY - 10.5
        );
        // Rounded dome of head & cute snout
        ctx.bezierCurveTo(
          neckReach + 8.5, headY - 11,
          neckReach + 14.5, headY - 5,
          neckReach + 14, headY + 1.5
        );
        // Gentle chin & lower S-curve throat back into shell
        ctx.bezierCurveTo(
          neckReach + 13, headY + 7.5,
          neckReach + 3, headY + 8.5,
          neckReach - 3, headY + 6.5
        );
        ctx.bezierCurveTo(
          neckReach * 0.45, headY + 5.5,
          neckReach * 0.25, -2,
          -4, -3
        );
        ctx.closePath();
        ctx.fill();

        // 2. Soft Yellow-Cream Throat Shading (blended smoothly along underside)
        ctx.fillStyle = TURTLE.throat;
        ctx.beginPath();
        ctx.moveTo(neckReach + 12, headY + 2.8);
        ctx.bezierCurveTo(
          neckReach + 8, headY + 7.2,
          neckReach - 1, headY + 7.2,
          neckReach - 4, headY + 5.2
        );
        ctx.quadraticCurveTo(neckReach * 0.4, headY + 3, 0, -3.5);
        ctx.quadraticCurveTo(neckReach * 0.5, headY + 0.5, neckReach + 12, headY + 2.8);
        ctx.closePath();
        ctx.fill();

        // 3. Facial Details (positioned smoothly relative to head center)
        const hx = neckReach + 2.5;
        const hy = headY - 1;

        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(headTilt);

        // Subtle warm cheek blush
        ctx.fillStyle = TURTLE.blush;
        ctx.beginPath();
        ctx.ellipse(2.5, 3.2, 3.2, 1.9, 0, 0, Math.PI * 2);
        ctx.fill();

        // Gentle curved smile
        ctx.strokeStyle = '#334d39';
        ctx.lineWidth = 1.45;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(5.2, 3.4);
        ctx.quadraticCurveTo(8.5, 4.4, 11, 2.2);
        ctx.stroke();

        // Tiny nostril dot
        ctx.fillStyle = '#3b5742';
        ctx.beginPath();
        ctx.arc(9.4, -1.2, 0.75, 0, Math.PI * 2);
        ctx.fill();

        // 4. Expressive Layered Eye
        const isPeeking = sim.tuck > 0.7 && (this.hoverPeek > 0.2 || sim.boopProgress > 0.15);
        const isHappyHover = !sim.targetNight && !sim.isWalking && (this.hoverPeek > 0.25 || sim.boopProgress > 0.2);

        if (isHappyHover) {
          // Happy squinting curved eye on Day hover / boop
          ctx.strokeStyle = TURTLE.pupil;
          ctx.lineWidth = 1.9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(3.2, -1.2, 3.2, 1.15 * Math.PI, 1.85 * Math.PI);
          ctx.stroke();
        } else if (sim.isBlinking || (effectiveTuck > 0.65 && !isPeeking)) {
          // Peaceful closed sleeping eyelid
          ctx.strokeStyle = TURTLE.pupil;
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(3.2, -2.5, 3.2, 0.2 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();
        } else {
          // Awake layered eye with live cursor tracking!
          let px = 0.6;
          let py = -0.2;
          if (!sim.targetNight || isPeeking) {
            const rect = this.btn.getBoundingClientRect();
            const eyeScreenX = rect.left + rect.width * ((sim.x + sim.facing * 24) / LOGICAL_W);
            const eyeScreenY = rect.top + rect.height * 0.56;
            const dx = (sim.pointerX - eyeScreenX) * (sim.facing >= 0 ? 1 : -1);
            const dy = sim.pointerY - eyeScreenY;
            const angle = Math.atan2(dy, dx);
            const dist = Math.min(Math.hypot(dx, dy) / 70, 1);
            px = Math.cos(angle) * dist * 1.25;
            py = Math.sin(angle) * dist * 1.15;
          }

          // Warm cream sclera
          ctx.fillStyle = TURTLE.eyeCream;
          ctx.beginPath();
          ctx.arc(3.2, -2.2, 3.8, 0, Math.PI * 2);
          ctx.fill();

          // Rich amber-hazel iris
          ctx.fillStyle = TURTLE.iris;
          ctx.beginPath();
          ctx.arc(3.4 + px * 0.5, -2.2 + py * 0.5, 2.7, 0, Math.PI * 2);
          ctx.fill();

          // Dark glossy pupil
          ctx.fillStyle = TURTLE.pupil;
          ctx.beginPath();
          ctx.arc(3.5 + px, -2.2 + py, 1.65, 0, Math.PI * 2);
          ctx.fill();

          // Crisp catchlight
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(2.4 + px * 0.4, -3.3 + py * 0.4, 0.95, 0, Math.PI * 2);
          ctx.fill();

          // Sleepy half-lid if peeking curiously from shell
          if (isPeeking) {
            ctx.fillStyle = TURTLE.skinTop;
            ctx.beginPath();
            ctx.rect(-1, -6.5, 8.5, 3.4);
            ctx.fill();
          }
        }

        ctx.restore();
        ctx.restore();
      }

      /* ======================================================================
         DRAW UNIFIED SCULPTED SHELL (CARAPACE + SCUTES + PLASTRON + RIM)
         ====================================================================== */
      drawSculptedShell(ctx, isNight) {
        // 1. Warm Cream-Sand Ribbed Plastron Underside
        ctx.fillStyle = TURTLE.plastron;
        ctx.beginPath();
        ctx.moveTo(-24, -2);
        ctx.quadraticCurveTo(0, 4.5, 24, -2);
        ctx.quadraticCurveTo(0, -6, -24, -2);
        ctx.closePath();
        ctx.fill();

        // Subtle plastron shade line
        ctx.strokeStyle = TURTLE.plastronShade;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-19, -0.5);
        ctx.quadraticCurveTo(0, 2.8, 19, -0.5);
        ctx.stroke();

        // 2. Shadowed Rim Arch under Shell Edge (seamless cavity for neck/legs/tail)
        ctx.fillStyle = TURTLE.rimShadow;
        ctx.beginPath();
        ctx.ellipse(0, -4.5, 23.5, 5.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // 3. Sculpted Dome Carapace with Painterly Gradient
        const shellGrad = ctx.createRadialGradient(-6, -24, 4, 0, -14, 32);
        if (isNight) {
          shellGrad.addColorStop(0, TURTLE.shellTopNight);
          shellGrad.addColorStop(0.58, TURTLE.shellMidNight);
          shellGrad.addColorStop(1, TURTLE.shellDeepNight);
        } else {
          shellGrad.addColorStop(0, TURTLE.shellTopDay);
          shellGrad.addColorStop(0.58, TURTLE.shellMidDay);
          shellGrad.addColorStop(1, TURTLE.shellDeepDay);
        }

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-27, -4.5);
        ctx.bezierCurveTo(-28, -26, -15, -34, 0, -34);
        ctx.bezierCurveTo(16, -34, 28, -25, 27, -4.5);
        ctx.quadraticCurveTo(0, -1.5, -27, -4.5);
        ctx.closePath();
        ctx.fillStyle = shellGrad;
        ctx.fill();

        // Clip curved organic hexagonal scutes cleanly inside dome
        ctx.clip();

        ctx.strokeStyle = isNight ? TURTLE.shellSeamNight : TURTLE.shellSeamDay;
        ctx.lineWidth = 1.7;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Center hexagonal scute
        ctx.beginPath();
        ctx.moveTo(-8, -22);
        ctx.lineTo(0, -27);
        ctx.lineTo(8, -22);
        ctx.lineTo(7, -12);
        ctx.lineTo(-7, -12);
        ctx.closePath();
        ctx.stroke();

        // Radiating organic scute seams
        ctx.beginPath();
        ctx.moveTo(0, -27); ctx.lineTo(0, -35);
        ctx.moveTo(-8, -22); ctx.quadraticCurveTo(-18, -22, -24, -15);
        ctx.moveTo(8, -22); ctx.quadraticCurveTo(18, -22, 24, -15);
        ctx.moveTo(-7, -12); ctx.lineTo(-14, -4);
        ctx.moveTo(7, -12); ctx.lineTo(14, -4);
        ctx.stroke();

        // Warm sunlit top sheen OR cool moonlit silver-teal rim light
        if (isNight) {
          ctx.strokeStyle = 'rgba(176, 236, 245, 0.36)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, -10, 23, 1.18 * Math.PI, 1.82 * Math.PI);
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(255, 250, 212, 0.22)';
          ctx.beginPath();
          ctx.ellipse(-7, -25, 11, 4.5, -0.22, 0, Math.PI * 2);
          ctx.fill();
        }

        // Marginal shell rim lip along bottom edge
        ctx.strokeStyle = isNight ? 'rgba(90, 178, 176, 0.35)' : 'rgba(196, 218, 148, 0.45)';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-27, -5.2);
        ctx.quadraticCurveTo(0, -2.2, 27, -5.2);
        ctx.stroke();

        ctx.restore();
      }

      /* ======================================================================
         MASTER TURTLE RENDERER (UNIFIED ACROSS ALL STATES)
         ====================================================================== */
      render(sim) {
        const ctx = this.ctx;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.scale(this.scaleX, this.scaleY);

        // Draw dust/sparkle particles behind/around paws
        this.drawParticles(ctx);

        // Compute effective tuck (boop in Day Mode does a playful quick shy tuck; hover/boop in Night Mode pokes head out!)
        let effectiveTuck = sim.tuck;
        if (!sim.targetNight && sim.boopProgress > 0) {
          effectiveTuck = Math.max(effectiveTuck, Math.sin(sim.boopProgress * Math.PI) * 0.58);
        }
        if (sim.tuck > 0.85 && sim.targetNight) {
          const peekAmt = Math.max(this.hoverPeek * 0.42, Math.sin(sim.boopProgress * Math.PI) * 0.52);
          effectiveTuck = clamp(sim.tuck - peekAmt, 0.35, 1);
        }

        // Gentle breathing & walking shell rhythm
        const breathe = Math.sin(sim.time * (sim.tuck > 0.7 ? 1.8 : 2.5)) * 0.024;
        const walkBob = sim.isWalking ? Math.abs(Math.sin(sim.walkPhase)) * 2.4 : 0;
        const walkPitch = sim.isWalking ? Math.sin(sim.walkPhase) * 0.045 : 0;
        const boopShake = sim.boopProgress > 0 && sim.tuck > 0.7
          ? Math.sin(sim.boopProgress * Math.PI * 4) * 0.045 * (1 - sim.boopProgress)
          : 0;

        // Turtle settles gently onto sand when tucked
        const bodyLiftY = lerp(11.5, 2.5, sim.tuck) + walkBob;
        const headBob = sim.isWalking
          ? Math.sin(sim.walkPhase * 2) * 1.4
          : Math.sin(sim.time * 2.5 - 0.6) * 1.1 - (this.hoverPeek * (!sim.targetNight ? 2.2 : 0));

        // 1. Dynamic Ground Contact Shadow
        const shadowRx = lerp(29, 25, sim.tuck) * (1 - walkBob * 0.02);
        ctx.save();
        ctx.fillStyle = sim.targetNight ? 'rgba(4, 12, 22, 0.44)' : 'rgba(54, 72, 60, 0.22)';
        ctx.beginPath();
        ctx.ellipse(sim.x, GROUND_Y + 1.5, shadowRx, 5.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 2. Transform into Turtle Local Space (smooth horizontal pivot via sim.facing!)
        ctx.save();
        ctx.translate(sim.x, GROUND_Y - bodyLiftY);
        const safeFacing = Math.abs(sim.facing) < 0.08 ? (sim.facing >= 0 ? 0.08 : -0.08) : sim.facing;
        ctx.scale(safeFacing * (1 + breathe * 0.6), 1 - breathe);
        ctx.rotate(walkPitch + boopShake);

        // Tetrapod diagonal walk phase angles
        const wp = sim.walkPhase;
        const amp = sim.isWalking ? 0.62 : 0;
        const farBackSwing = Math.sin(wp + Math.PI) * amp;
        const farFrontSwing = Math.sin(wp) * amp;
        const nearBackSwing = Math.sin(wp) * amp;
        const nearFrontSwing = Math.sin(wp + Math.PI) * amp;

        const farBackLift = sim.isWalking ? Math.max(0, Math.cos(wp + Math.PI)) : 0;
        const farFrontLift = sim.isWalking ? Math.max(0, Math.cos(wp)) : 0;
        const nearBackLift = sim.isWalking ? Math.max(0, Math.cos(wp)) : 0;
        const nearFrontLift = sim.isWalking ? Math.max(0, Math.cos(wp + Math.PI)) : 0;

        // 3. FAR-SIDE LEGS (Darker shading for 2.5D depth)
        this.drawArticulatedLeg(ctx, -14, -1, farBackSwing, farBackLift, sim.tuck, true);
        this.drawArticulatedLeg(ctx, 13, -1, farFrontSwing, farFrontLift, sim.tuck, true);

        // 4. TINY SMOOTH TAPERED TAIL (Wags when walking, tucks cleanly under shell)
        if (sim.tuck < 0.92) {
          const tailVis = 1 - sim.tuck;
          const tailWag = Math.sin(sim.isWalking ? wp * 2 : sim.time * 3.2) * (sim.isWalking ? 0.25 : 0.08);
          ctx.save();
          ctx.translate(-22, -4);
          ctx.rotate(tailWag);
          ctx.fillStyle = TURTLE.skinMid;
          ctx.beginPath();
          ctx.moveTo(2, -2);
          ctx.quadraticCurveTo(-5 * tailVis, -1, -10 * tailVis, 2.5 * tailVis);
          ctx.quadraticCurveTo(-4 * tailVis, 4 * tailVis, 2, 2.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // 5. SEAMLESS S-CURVE NECK & HEAD
        this.drawNeckAndHead(ctx, sim, effectiveTuck, headBob, sim.targetNight);

        // 6. UNIFIED SCULPTED SHELL (Carapace + Scutes + Plastron)
        this.drawSculptedShell(ctx, sim.targetNight);

        // 7. NEAR-SIDE LEGS (Brighter olive-sage with tiny cream toes)
        this.drawArticulatedLeg(ctx, -15, 0, nearBackSwing, nearBackLift, sim.tuck, false);
        this.drawArticulatedLeg(ctx, 14, 0, nearFrontSwing, nearFrontLift, sim.tuck, false);

        ctx.restore();
        ctx.restore();
      }
    }

    /* ==========================================================================
       5. MASTER CONTINUOUS STATE MACHINE & 60FPS ANIMATION LOOP
       ========================================================================== */
    const audio = new TurtleAudioEngine();

    document.getElementById('heroToggleMount').innerHTML = createTurtleToggleMarkup('turtle-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createTurtleToggleMarkup('turtle-mini', true);

    const allToggleEls = Array.from(document.querySelectorAll('.turtle-toggle'));
    const renderers = allToggleEls.map((el) => new TurtleCanvasRenderer(el, el.classList.contains('turtle-toggle--compact')));

    const statusPill = document.getElementById('statusPill');
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const rootStyle = document.documentElement.style;

    const sim = {
      targetNight: false,
      x: LEFT_X,
      tuck: 0,              // 0 = fully emerged, 1 = tucked snugly in shell
      facing: 1,            // +1 = facing right, -1 = facing left (smoothly interpolated!)
      walkPhase: 0,
      isWalking: false,
      lastStepIndex: -1,
      arrivedSoundPlayed: true,
      phaseLabel: 'Awake · Sunlit Day',
      speedMult: 1,
      soundOn: true,
      bioOn: true,
      time: 0,
      pointerX: window.innerWidth / 2,
      pointerY: window.innerHeight / 2,
      isBlinking: false,
      boopProgress: 0,
      lastHoverSound: 0
    };

    function updateTelemetry(label, isMoving) {
      if (sim.phaseLabel !== label) {
        sim.phaseLabel = label;
        statusText.textContent = label;
      }
      statusPill.classList.toggle('is-moving', isMoving);
    }

    function setNightMode(nextNight) {
      if (sim.targetNight === nextNight) return;
      sim.targetNight = nextNight;
      sim.arrivedSoundPlayed = false;
      audio.playSwitchClick();

      document.body.classList.toggle('night', nextNight);
      previewBadge.textContent = nextNight ? 'Moonlit Cove' : 'Sunlit Cove';
      allToggleEls.forEach((btn) => {
        btn.classList.toggle('is-night', nextNight);
        btn.setAttribute('aria-checked', String(nextNight));
      });

      if (prefersReducedMotion) {
        sim.x = nextNight ? RIGHT_X : LEFT_X;
        sim.tuck = nextNight ? 1 : 0;
        sim.facing = 1;
        sim.isWalking = false;
        sim.arrivedSoundPlayed = true;
        updateTelemetry(nextNight ? 'Sleeping · Moonlit Night' : 'Awake · Sunlit Day', false);
        if (nextNight) audio.playNightSleepChime();
        else audio.playDayWakeChime();
      }
    }

    function triggerShellBoop() {
      sim.boopProgress = 0.001;
      audio.playShellBoop();
      if (!sim.targetNight && !sim.isWalking) {
        renderers.forEach((r) => {
          r.spawnHappySparkle(sim.x + 14, GROUND_Y);
          r.spawnHappySparkle(sim.x - 4, GROUND_Y - 4);
        });
      }
    }

    // Bind Toggle & Hover Listeners
    allToggleEls.forEach((btn, idx) => {
      btn.addEventListener('click', () => setNightMode(!sim.targetNight));

      btn.addEventListener('pointerenter', () => {
        renderers[idx].isHovered = true;
        if (sim.tuck > 0.85 && sim.targetNight) {
          const now = Date.now();
          if (now - sim.lastHoverSound > 700) {
            sim.lastHoverSound = now;
            audio.playShellBoop();
          }
        }
      });

      btn.addEventListener('pointerleave', () => {
        renderers[idx].isHovered = false;
      });
    });

    window.addEventListener('pointermove', (e) => {
      sim.pointerX = e.clientX;
      sim.pointerY = e.clientY;
    }, { passive: true });

    // Natural randomized blinking in Day Mode
    function scheduleBlink() {
      setTimeout(() => {
        if (!sim.targetNight && !sim.isWalking) {
          sim.isBlinking = true;
          setTimeout(() => { sim.isBlinking = false; }, 140);
        }
        scheduleBlink();
      }, 2400 + Math.random() * 3400);
    }
    scheduleBlink();

    // Main 60fps Continuous State Machine & Render Loop
    let lastTs = performance.now();
    function tick(now) {
      const rawDt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const dt = rawDt / sim.speedMult;
      sim.time += dt;

      const walkSpeed = 138; // logical px/sec (adorable steady turtle stride)
      const tuckRate = 2.1;  // full tuck/emerge in ~0.48s
      const turnRate = 5.2;  // smooth horizontal pivot without snapping

      sim.isWalking = false;

      if (sim.targetNight) {
        // --- HEADING TO NIGHT MODE (Right, x = 246, tucked) ---
        if (sim.x < RIGHT_X - 0.5) {
          if (sim.tuck > 0.02) {
            sim.tuck = Math.max(0, sim.tuck - dt * tuckRate);
            updateTelemetry('Waking Up…', true);
          } else if (sim.facing < 0.96) {
            sim.facing = Math.min(1, sim.facing + dt * turnRate);
            updateTelemetry('Walking Right →', true);
          } else {
            sim.facing = 1;
            sim.isWalking = true;
            const distLeft = RIGHT_X - sim.x;
            const easeFactor = clamp(distLeft / 24, 0.35, 1);
            sim.x = Math.min(RIGHT_X, sim.x + walkSpeed * easeFactor * dt);
            sim.walkPhase += dt * 9.5;
            updateTelemetry('Walking Right →', true);
          }
        } else {
          sim.x = RIGHT_X;
          if (sim.tuck < 0.995) {
            sim.tuck = Math.min(1, sim.tuck + dt * tuckRate);
            updateTelemetry('Tucking In…', true);
          } else {
            sim.tuck = 1;
            updateTelemetry('Sleeping · Moonlit Night', false);
            if (!sim.arrivedSoundPlayed) {
              sim.arrivedSoundPlayed = true;
              audio.playNightSleepChime();
            }
          }
        }
      } else {
        // --- HEADING TO DAY MODE (Left, x = 76, awake facing right) ---
        if (sim.x > LEFT_X + 0.5) {
          if (sim.tuck > 0.02) {
            sim.tuck = Math.max(0, sim.tuck - dt * tuckRate);
            updateTelemetry('Waking Up…', true);
          } else if (sim.facing > -0.96) {
            sim.facing = Math.max(-1, sim.facing - dt * turnRate);
            updateTelemetry('Walking Left ←', true);
          } else {
            sim.facing = -1;
            sim.isWalking = true;
            const distLeft = sim.x - LEFT_X;
            const easeFactor = clamp(distLeft / 24, 0.35, 1);
            sim.x = Math.max(LEFT_X, sim.x - walkSpeed * easeFactor * dt);
            sim.walkPhase += dt * 9.5;
            updateTelemetry('Walking Left ←', true);
          }
        } else {
          sim.x = LEFT_X;
          if (sim.tuck > 0.01) {
            sim.tuck = Math.max(0, sim.tuck - dt * tuckRate);
            updateTelemetry('Waking Up…', true);
          } else if (sim.facing < 0.995) {
            sim.facing = Math.min(1, sim.facing + dt * turnRate);
            updateTelemetry('Waking Up…', true);
          } else {
            sim.facing = 1;
            updateTelemetry('Awake · Sunlit Day', false);
            if (!sim.arrivedSoundPlayed) {
              sim.arrivedSoundPlayed = true;
              audio.playDayWakeChime();
            }
          }
        }
      }

      // Stride-synced sand-pat footsteps & dust particles
      if (sim.isWalking) {
        const stepIdx = Math.floor(sim.walkPhase / Math.PI);
        if (stepIdx !== sim.lastStepIndex) {
          sim.lastStepIndex = stepIdx;
          audio.playSandStep((stepIdx % 2 === 0 ? 14 : -10) + Math.random() * 10);
          const dir = sim.facing >= 0 ? 1 : -1;
          renderers.forEach((r) => r.spawnSandPuff(sim.x - dir * 8, GROUND_Y, dir, sim.targetNight));
        }
      } else {
        sim.lastStepIndex = -1;
      }

      // Update Shell Boop animation
      if (sim.boopProgress > 0) {
        sim.boopProgress += dt / 0.65;
        if (sim.boopProgress >= 1) sim.boopProgress = 0;
      }

      // Update & Render all Canvas instances
      renderers.forEach((r) => {
        r.updateParticles(dt, sim);
        r.render(sim);
      });

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    /* ==========================================================================
       6. CONTROL BAR & LAGOON STUDIO SETTINGS INTERACTIONS
       ========================================================================== */
    const btnSound = document.getElementById('btnSound');
    const labelSound = document.getElementById('labelSound');
    const iconSound = document.getElementById('iconSound');
    const switchAudio = document.getElementById('switchAudio');
    const switchBio = document.getElementById('switchBio');

    function syncAudioState(nextOn) {
      sim.soundOn = nextOn;
      audio.enabled = nextOn;
      btnSound.classList.toggle('is-active', nextOn);
      btnSound.setAttribute('aria-pressed', String(nextOn));
      switchAudio.setAttribute('aria-checked', String(nextOn));
      labelSound.textContent = nextOn ? 'Sound ON' : 'Sound OFF';
      iconSound.innerHTML = nextOn
        ? `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>`
        : `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
    }

    btnSound.addEventListener('click', () => syncAudioState(!sim.soundOn));
    switchAudio.addEventListener('click', () => syncAudioState(!sim.soundOn));

    switchBio.addEventListener('click', () => {
      sim.bioOn = !sim.bioOn;
      switchBio.setAttribute('aria-checked', String(sim.bioOn));
      document.body.classList.toggle('no-bio', !sim.bioOn);
    });

    document.getElementById('btnShellBoop').addEventListener('click', triggerShellBoop);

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