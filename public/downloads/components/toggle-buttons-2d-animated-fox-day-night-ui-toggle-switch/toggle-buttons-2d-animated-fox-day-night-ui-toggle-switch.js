/* ==========================================================================
       1. SHARED CONSTANTS & STORYBOOK FOX PALETTE
       ========================================================================== */
    const LOGICAL_W = 320;
    const LOGICAL_H = 124;
    const GROUND_Y = 102;
    const LEFT_X = 68;
    const RIGHT_X = 252;

    const FOX = {
      coat: '#e86526',
      shadow: '#c94916',
      farLimb: '#b84014',
      highlight: '#f58a42',
      cream: '#fff6e8',
      creamShade: '#f0e2cc',
      espresso: '#32221f',
      earInner: '#f5b592',
      amber: '#f7b23b',
      amberGlow: '#ffd875'
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ==========================================================================
       2. SCENIC SVG TRACK + HIGH-DPI CANVAS MARKUP BUILDER (320 x 124)
       ========================================================================== */
    function createFoxToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'fox-toggle--compact' : '';
      return `
        <button
          type="button"
          class="fox-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Day and Night Woodland Mode"
          data-uid="${uid}"
        >
          <span class="fox-track-clip" aria-hidden="true">
            <!-- Layered Woodland SVG Scenery (320 x 124) -->
            <svg class="fox-track-svg" viewBox="0 0 320 124" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="98" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#7ec8df"/>
                  <stop offset="58%" stop-color="#cdebf0"/>
                  <stop offset="100%" stop-color="#fde5b8"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="98" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0b1226"/>
                  <stop offset="58%" stop-color="#152447"/>
                  <stop offset="100%" stop-color="#273a69"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe794" stop-opacity="0.9"/>
                  <stop offset="100%" stop-color="#f7b955" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#e0edff" stop-opacity="0.45"/>
                  <stop offset="100%" stop-color="#87b2ff" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day & Night Skies -->
              <rect width="320" height="124" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="320" height="124" fill="url(#${uid}-sky-night)"/>

              <!-- DAY: Rotating Sun & Drifting Fluffy Clouds -->
              <g class="sun-group">
                <circle cx="248" cy="38" r="30" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f2ae3d" stroke-width="2.4" stroke-linecap="round">
                  <line x1="248" y1="14" x2="248" y2="19"/>
                  <line x1="248" y1="57" x2="248" y2="62"/>
                  <line x1="224" y1="38" x2="229" y2="38"/>
                  <line x1="267" y1="38" x2="272" y2="38"/>
                  <line x1="231" y1="21" x2="235" y2="25"/>
                  <line x1="261" y1="51" x2="265" y2="55"/>
                  <line x1="265" y1="21" x2="261" y2="25"/>
                  <line x1="235" y1="51" x2="231" y2="55"/>
                </g>
                <circle cx="248" cy="38" r="13" fill="#ffd96b"/>
                <circle cx="244" cy="34" r="3.2" fill="#fff7d6" opacity="0.85"/>
              </g>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M136 32 C136 27 140.5 23.5 145.5 24.2 C147.5 19 154.5 17.5 159 21 C163.5 19.8 168.5 23 169 27.5 C172.5 28.5 174 32.5 171.5 35.2 C170 36.5 167.5 37 165 37 L140.5 37 C137.5 37 136 34.8 136 32 Z" fill="#fffdf8" opacity="0.92"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M188 55 C188 51.5 191.5 49 195.5 49.5 C197 45.8 202.5 44.8 206 47.5 C209.5 46.8 213 49.2 213.5 52.5 C216 53.5 216.8 56.5 215 58.5 L191.5 58.5 C189 58.5 188 57 188 55 Z" fill="#fff9ee" opacity="0.84"/>
                </g>
              </g>

              <!-- NIGHT: Glowing Crescent Moon, Twinkling Stars & Fireflies -->
              <g class="moon-group">
                <circle cx="68" cy="36" r="27" fill="url(#${uid}-moon-glow)"/>
                <path d="M74 21 C64 21.5 57 30 58 40 C59 50 68 56.5 77.5 54.5 C71.2 51.6 67.4 45 68.2 37.8 C69 30.6 73.6 25 79.8 22.8 C78 21.5 76 20.9 74 21 Z" fill="#fff4c7"/>
              </g>

              <g class="stars-night" fill="#fff8d6">
                <path class="star-twinkle s1" d="M126 20 L128 25 L133 27 L128 29 L126 34 L124 29 L119 27 L124 25 Z"/>
                <path class="star-twinkle s2" d="M168 38 L169.5 41.5 L173 43 L169.5 44.5 L168 48 L166.5 44.5 L163 43 L166.5 41.5 Z"/>
                <circle class="star-twinkle s3" cx="108" cy="48" r="2"/>
                <circle class="star-twinkle s4" cx="152" cy="18" r="1.7"/>
                <circle class="star-twinkle s2" cx="44" cy="54" r="1.5"/>
                <circle class="star-twinkle s3" cx="204" cy="24" r="1.8"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="48" cy="76" r="2.3" fill="#fde047"/>
                <circle class="firefly f2" cx="148" cy="72" r="2" fill="#fef08a"/>
                <circle class="firefly f3" cx="198" cy="68" r="2.2" fill="#fde047"/>
              </g>

              <!-- Layered Rolling Woodland Hills & Pine Silhouettes -->
              <path class="hill-far" d="M-10 96 Q70 64 160 84 T330 78 L330 124 L-10 124 Z"/>
              <g class="pine-sil">
                <path d="M22 92 L34 58 L46 92 Z"/>
                <path d="M112 92 L124 62 L136 92 Z"/>
                <path d="M188 92 L202 56 L216 92 Z"/>
                <path d="M276 92 L290 58 L304 92 Z"/>
              </g>
              <path class="hill-mid" d="M-10 98 Q84 78 176 94 T330 88 L330 124 L-10 124 Z"/>

              <!-- Foreground Grass, Mossy Sleeping Spot (Left) & Warm Woodland Trail -->
              <path class="ground-grass" d="M-10 97 Q78 92 160 96 T330 94 L330 124 L-10 124 Z"/>
              <ellipse class="moss-bed" cx="68" cy="103" rx="40" ry="9"/>
              <path class="ground-trail" d="M-10 105 Q90 101 168 104 T330 103 L330 124 L-10 124 Z"/>

              <!-- Tiny Wildflowers -->
              <g class="wildflower">
                <circle cx="128" cy="96" r="2.2" fill="#fff6e8"/>
                <circle cx="128" cy="96" r="0.9" fill="#f5b841"/>
                <circle cx="182" cy="95" r="2" fill="#ffd1dc"/>
                <circle cx="182" cy="95" r="0.8" fill="#f5b841"/>
                <circle cx="294" cy="96" r="2.1" fill="#fff6e8"/>
                <circle cx="294" cy="96" r="0.8" fill="#f5b841"/>
              </g>
            </svg>

            <!-- High-DPI 60fps 2D Canvas for the Storybook Fox & Particles -->
            <canvas class="fox-canvas"></canvas>
          </span>

          <!-- Crisp Inner Bevel Rim -->
          <span class="fox-track-rim" aria-hidden="true"></span>
        </button>
      `;
    }

    /* ==========================================================================
       3. PROCEDURAL WEB AUDIO API SOUND ENGINE (NO EXTERNAL FILES)
       ========================================================================== */
    class FoxAudioEngine {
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

      playClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.04);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }

      /* Soft paw-patter + tiny autumn leaf rustle synced to actual stride contact */
      playPawStep(pitchOffset = 0) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(175 + pitchOffset, now);
        osc.frequency.exponentialRampToValueAtTime(68, now + 0.045);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.055);

        const bufSize = Math.floor(this.ctx.sampleRate * 0.05);
        const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buf;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1550 + pitchOffset * 5, now);
        filter.Q.value = 1.4;

        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.04, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.ctx.destination);
        noise.start(now);
      }

      /* Cheerful melodic double fox "yip-yip!" */
      playFoxYip() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const yips = [
          { start: 0, f1: 520, f2: 980, f3: 690, dur: 0.095 },
          { start: 0.13, f1: 580, f2: 1100, f3: 750, dur: 0.11 }
        ];

        yips.forEach(({ start, f1, f2, f3, dur }) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f1, now + start);
          osc.frequency.exponentialRampToValueAtTime(f2, now + start + dur * 0.45);
          osc.frequency.exponentialRampToValueAtTime(f3, now + start + dur);

          gain.gain.setValueAtTime(0.001, now + start);
          gain.gain.linearRampToValueAtTime(0.11, now + start + 0.018);
          gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + start);
          osc.stop(now + start + dur + 0.015);
        });
      }

      /* Warm woodland lullaby chime on sleep */
      playSleepChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const notes = [587.33, 493.88, 440];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.09;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.06, t + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.36);
        });
      }

      /* Subtle ear-peek chirp on Day hover */
      playHoverPeek() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(460, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.06);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.05, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    }

    /* ==========================================================================
       4. HIGH-DPI 2D CANVAS STORYBOOK FOX RENDERING ENGINE
       ========================================================================== */
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    class FoxCanvasRenderer {
      constructor(buttonEl, isCompact = false) {
        this.btn = buttonEl;
        this.canvas = buttonEl.querySelector('.fox-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.isCompact = isCompact;

        this.isHovered = false;
        this.hoverPeek = 0; // 0..1 smooth peek while sleeping
        this.particles = [];
        this.sleepZs = [];
        this.nextZTimer = 0.4;

        this.resize();
        window.addEventListener('resize', () => this.resize());
      }

      resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 3);
        const w = this.isCompact ? 108 : LOGICAL_W;
        const h = this.isCompact ? 42 : LOGICAL_H;
        this.canvas.width = Math.round(w * dpr);
        this.canvas.height = Math.round(h * dpr);
        this.dpr = dpr;
        this.scaleX = (w * dpr) / LOGICAL_W;
        this.scaleY = (h * dpr) / LOGICAL_H;
      }

      spawnDust(x, y, dir, isNight) {
        for (let i = 0; i < 2; i++) {
          this.particles.push({
            type: 'dust',
            x: x + (Math.random() - 0.5) * 8,
            y: y - 2,
            vx: -dir * (18 + Math.random() * 24),
            vy: -(12 + Math.random() * 18),
            r: 3.5 + Math.random() * 3.5,
            life: 0,
            maxLife: 0.48 + Math.random() * 0.18,
            color: isNight ? 'rgba(176, 200, 255, 0.55)' : 'rgba(246, 232, 208, 0.85)'
          });
        }
        if (Math.random() > 0.45) {
          const leafColors = ['#e86526', '#f59e0b', '#d94e34'];
          this.particles.push({
            type: 'leaf',
            x: x + (Math.random() - 0.5) * 6,
            y: y - 4,
            vx: -dir * (22 + Math.random() * 28),
            vy: -(24 + Math.random() * 22),
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 10,
            life: 0,
            maxLife: 0.65 + Math.random() * 0.25,
            color: leafColors[Math.floor(Math.random() * leafColors.length)]
          });
        }
      }

      updateParticles(dt, simState) {
        // Update dust & autumn leaves
        for (let i = this.particles.length - 1; i >= 0; i--) {
          const p = this.particles[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            this.particles.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.type === 'leaf') {
            p.vy += 45 * dt; // gentle gravity
            p.rot += p.vrot * dt;
          } else {
            p.vx *= 0.94;
            p.vy *= 0.94;
          }
        }

        // Floating 'z Z' sleep particles in Day Mode
        if (simState.mode === 'day' && !this.isCompact) {
          this.nextZTimer -= dt;
          if (this.nextZTimer <= 0) {
            this.nextZTimer = 0.95;
            this.sleepZs.push({
              x: LEFT_X + 20 + (Math.random() - 0.5) * 6,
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
          if (z.life >= z.maxLife || simState.mode !== 'day') {
            this.sleepZs.splice(i, 1);
            continue;
          }
          z.x += 7 * dt;
          z.y -= 13 * dt;
        }

        // Smooth hover peek value for sleeping fox
        const targetPeek = (this.isHovered && simState.mode === 'day') ? 1 : 0;
        this.hoverPeek += (targetPeek - this.hoverPeek) * Math.min(1, dt * 10);
      }

      drawParticles(ctx) {
        for (const p of this.particles) {
          const t = p.life / p.maxLife;
          const alpha = Math.sin(Math.min(1, t) * Math.PI);
          ctx.save();
          ctx.globalAlpha = clamp(alpha, 0, 1);
          if (p.type === 'dust') {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * (0.6 + t * 0.8), 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, 4.5, 2.2, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Draw floating sleep Zs
        for (const z of this.sleepZs) {
          const t = z.life / z.maxLife;
          const alpha = Math.sin(t * Math.PI) * 0.82;
          ctx.save();
          ctx.globalAlpha = clamp(alpha, 0, 1);
          ctx.fillStyle = '#5a3c2b';
          ctx.font = `800 ${z.size}px Nunito, sans-serif`;
          ctx.fillText(z.char, z.x, z.y);
          ctx.restore();
        }
      }

      /* Ground Contact Shadow that scales & softens with height */
      drawGroundShadow(ctx, x, radiusX, liftY, isNight) {
        const liftFactor = clamp(1 - liftY / 36, 0.45, 1);
        ctx.save();
        ctx.fillStyle = isNight ? 'rgba(6, 10, 24, 0.42)' : 'rgba(62, 42, 24, 0.22)';
        ctx.beginPath();
        ctx.ellipse(x, GROUND_Y + 1, radiusX * liftFactor, 5 * liftFactor, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      /* ======================================================================
         POSE 1: COZY CURLED SLEEPING FOX (DAY MODE, x = 68)
         ====================================================================== */
      drawSleepingFox(ctx, x, t, stirAmt) {
        const breathe = Math.sin(t * 2.1) * 0.032;
        const peek = Math.max(this.hoverPeek, stirAmt);
        const earTwitch = peek > 0.05 ? Math.sin(t * 14) * 0.14 * peek : 0;

        this.drawGroundShadow(ctx, x, 31, 0, false);

        ctx.save();
        ctx.translate(x, GROUND_Y);
        ctx.scale(1 + breathe * 0.7, 1 - breathe);

        // 1. Plump Arched Orange Back (continuous smooth dome)
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(-28, -2);
        ctx.bezierCurveTo(-30, -26, -12, -36, 8, -32);
        ctx.bezierCurveTo(24, -28, 30, -14, 27, -2);
        ctx.bezierCurveTo(18, 2, -18, 2, -28, -2);
        ctx.closePath();
        ctx.fill();

        // Warm highlight along upper back
        ctx.fillStyle = FOX.highlight;
        ctx.beginPath();
        ctx.ellipse(-6, -24, 14, 5.5, -0.18, 0, Math.PI * 2);
        ctx.fill();

        // 2. Cozy Tucked Head resting forward on front paws
        ctx.save();
        ctx.translate(10, -13);
        ctx.rotate(0.08 - peek * 0.08);

        // Back Ear (relaxed)
        ctx.save();
        ctx.translate(-3, -11);
        ctx.rotate(-0.35);
        ctx.fillStyle = FOX.shadow;
        ctx.beginPath();
        ctx.moveTo(-5, 4);
        ctx.quadraticCurveTo(-3, -12, 3, -13);
        ctx.quadraticCurveTo(8, -4, 6, 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Front Ear (twitches on hover!)
        ctx.save();
        ctx.translate(5, -11);
        ctx.rotate(0.18 + earTwitch);
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(-6, 4);
        ctx.quadraticCurveTo(-2, -13, 4, -14);
        ctx.quadraticCurveTo(9, -3, 6, 5);
        ctx.closePath();
        ctx.fill();
        // Dark espresso ear tip
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.moveTo(-1, -7);
        ctx.quadraticCurveTo(2, -13, 4, -14);
        ctx.quadraticCurveTo(6.5, -9, 6.2, -6);
        ctx.closePath();
        ctx.fill();
        // Inner peach ear
        ctx.fillStyle = FOX.earInner;
        ctx.beginPath();
        ctx.moveTo(-2, 2);
        ctx.quadraticCurveTo(1, -6, 3.5, -6);
        ctx.quadraticCurveTo(5, -1, 3.5, 2.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Smooth Head Silhouette
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(-14, 2);
        ctx.bezierCurveTo(-15, -11, -3, -15, 8, -11);
        ctx.bezierCurveTo(15, -8, 19, -2, 20, 3);
        ctx.bezierCurveTo(14, 9, -6, 10, -14, 2);
        ctx.closePath();
        ctx.fill();

        // Cream Cheek Ruff tapering to nose
        ctx.fillStyle = FOX.cream;
        ctx.beginPath();
        ctx.moveTo(-11, 2);
        ctx.quadraticCurveTo(0, -1, 19, 2.5);
        ctx.quadraticCurveTo(12, 9.5, -2, 8.5);
        ctx.quadraticCurveTo(-9, 8, -11, 2);
        ctx.closePath();
        ctx.fill();

        // Cute Dark Espresso Nose
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.ellipse(19.5, 2.2, 2.6, 2, -0.1, 0, Math.PI * 2);
        ctx.fill();

        // Sleeping Curved Eye OR Peeking Eye on Hover
        if (peek > 0.25) {
          ctx.fillStyle = FOX.amber;
          ctx.beginPath();
          ctx.ellipse(6, -1.2, 3.4, 2.4 * peek, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = FOX.espresso;
          ctx.beginPath();
          ctx.arc(6.6, -1.2, 1.5 * peek, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(5.8, -1.9, 0.7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = FOX.espresso;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(6, -2.5, 3.8, 0.2 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();
        }
        ctx.restore();

        // 3. Big Fluffy Tail Wrapped Snugly Around the Front
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(-25, -4);
        ctx.bezierCurveTo(-32, -14, -22, -22, -10, -15);
        ctx.bezierCurveTo(-1, -10, 6, -4, 4, 2);
        ctx.bezierCurveTo(-4, 5, -20, 4, -25, -4);
        ctx.closePath();
        ctx.fill();

        // Soft Cream Tail Tip tucked right by the nose
        ctx.fillStyle = FOX.cream;
        ctx.beginPath();
        ctx.moveTo(-6, -12);
        ctx.bezierCurveTo(2, -10, 9, -4, 7, 1.5);
        ctx.bezierCurveTo(2, 4, -5, 3, -9, -1);
        ctx.quadraticCurveTo(-6, -6, -6, -12);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      /* ======================================================================
         POSE 2: FLUID GALLOPING RUNNER (TRANSITION x = 68 <-> 252)
         ====================================================================== */
      drawLeg2Seg(ctx, hipX, hipY, thighLen, shinLen, thighAngle, kneeAngle, coatColor) {
        const kneeX = hipX + Math.sin(thighAngle) * thighLen;
        const kneeY = hipY + Math.cos(thighAngle) * thighLen;
        const pawX = kneeX + Math.sin(thighAngle + kneeAngle) * shinLen;
        const pawY = kneeY + Math.cos(thighAngle + kneeAngle) * shinLen;

        // Upper tapered thigh/shoulder (overlaps smoothly into torso socket)
        ctx.strokeStyle = coatColor;
        ctx.lineCap = 'round';
        ctx.lineWidth = 7.5;
        ctx.beginPath();
        ctx.moveTo(hipX, hipY);
        ctx.lineTo(kneeX, kneeY);
        ctx.stroke();

        // Lower shin transitioning into dark espresso paw sock
        const midX = lerp(kneeX, pawX, 0.35);
        const midY = lerp(kneeY, pawY, 0.35);

        ctx.strokeStyle = coatColor;
        ctx.lineWidth = 5.4;
        ctx.beginPath();
        ctx.moveTo(kneeX, kneeY);
        ctx.lineTo(midX, midY);
        ctx.stroke();

        ctx.strokeStyle = FOX.espresso;
        ctx.lineWidth = 4.8;
        ctx.beginPath();
        ctx.moveTo(midX, midY);
        ctx.lineTo(pawX, pawY);
        ctx.stroke();

        // Cute rounded paw
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.ellipse(pawX + 1.5, pawY, 3.6, 2.3, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      drawRunningFox(ctx, x, dir, phase, squashX, squashY, isNight) {
        // Spine flexes (+1 = extended airborne stretch, -1 = gathered arched crunch)
        const flex = Math.sin(phase);
        const liftY = Math.max(0, Math.sin(phase + 0.45)) * 12;
        const pitch = Math.cos(phase + 0.3) * 0.12;

        this.drawGroundShadow(ctx, x, 28 + flex * 5, liftY, isNight);

        ctx.save();
        ctx.translate(x, GROUND_Y - 22 - liftY);
        ctx.scale(dir * squashX, squashY);
        ctx.rotate(pitch);

        // Key anatomical anchor points along unified flexible spine
        const hipX = -15 - flex * 3.5;
        const hipY = 3 - flex * 1.5;
        const shoulderX = 12 + flex * 3.5;
        const shoulderY = 0 + flex * 1.2;

        // Rotary quadruped gallop phase offsets
        const fHindA = Math.sin(phase + Math.PI * 0.85);
        const nHindA = Math.sin(phase + Math.PI * 1.15);
        const fFrontA = Math.sin(phase - 0.15);
        const nFrontA = Math.sin(phase + 0.2);

        // 1. FAR LEGS (Darker orange for depth clarity)
        this.drawLeg2Seg(
          ctx, hipX + 2, hipY + 3, 10, 10,
          fHindA * 0.72 - 0.1,
          fHindA > 0 ? -0.45 : -0.15,
          FOX.farLimb
        );
        this.drawLeg2Seg(
          ctx, shoulderX - 1, shoulderY + 4, 9.5, 9.5,
          fFrontA * 0.75 + 0.05,
          fFrontA < 0 ? 0.5 : 0.12,
          FOX.farLimb
        );

        // 2. FLOWING MULTI-NODE FLUFFY TAIL (Anchored inside hip, phase-lagged wave)
        const tailW1 = Math.sin(phase - 0.9) * 5;
        const tailW2 = Math.sin(phase - 1.7) * 9;
        ctx.save();
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(hipX + 3, hipY - 3);
        ctx.bezierCurveTo(
          hipX - 12, hipY - 12 + tailW1,
          hipX - 28, hipY - 11 + tailW2,
          hipX - 38, hipY - 1 + tailW2 * 0.9
        );
        ctx.bezierCurveTo(
          hipX - 30, hipY + 9 + tailW2 * 0.7,
          hipX - 14, hipY + 8 + tailW1 * 0.6,
          hipX + 2, hipY + 4
        );
        ctx.closePath();
        ctx.fill();

        // Crisp Cream Tail Tip
        ctx.fillStyle = FOX.cream;
        ctx.beginPath();
        ctx.moveTo(hipX - 24, hipY - 6 + tailW2 * 0.75);
        ctx.quadraticCurveTo(hipX - 33, hipY - 6 + tailW2, hipX - 38, hipY - 1 + tailW2 * 0.9);
        ctx.quadraticCurveTo(hipX - 32, hipY + 6 + tailW2 * 0.8, hipX - 23, hipY + 3 + tailW2 * 0.5);
        ctx.quadraticCurveTo(hipX - 26, hipY - 1 + tailW2 * 0.6, hipX - 24, hipY - 6 + tailW2 * 0.75);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // 3. UNIFIED FLEXIBLE SPINE, TORSO & NECK (Zero neck gap!)
        const archY = -6 + flex * 2.5;
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(hipX - 5, hipY + 1);
        // Smooth organic spine from haunch up into neck
        ctx.bezierCurveTo(hipX + 2, hipY - 11, shoulderX - 8, archY - 6, shoulderX + 9, shoulderY - 9);
        // Smooth merge into head base
        ctx.lineTo(shoulderX + 15, shoulderY - 4);
        ctx.lineTo(shoulderX + 11, shoulderY + 7);
        // Smooth chest & tucked belly back to hip
        ctx.bezierCurveTo(shoulderX + 2, shoulderY + 11, hipX + 6, hipY + 10 - flex * 2, hipX - 5, hipY + 5);
        ctx.closePath();
        ctx.fill();

        // Warm Cream Chest & Underbelly
        ctx.fillStyle = FOX.cream;
        ctx.beginPath();
        ctx.moveTo(shoulderX + 12, shoulderY - 1);
        ctx.quadraticCurveTo(shoulderX + 8, shoulderY + 9, shoulderX - 4, shoulderY + 8);
        ctx.quadraticCurveTo(hipX + 8, hipY + 9 - flex * 1.5, hipX + 2, hipY + 5);
        ctx.quadraticCurveTo(shoulderX - 2, shoulderY + 4, shoulderX + 12, shoulderY - 1);
        ctx.closePath();
        ctx.fill();

        // 4. NEAR LEGS (Bright burnt-orange, cleanly overlapping shoulder/hip sockets)
        this.drawLeg2Seg(
          ctx, hipX, hipY + 3, 10.5, 10,
          nHindA * 0.76 - 0.12,
          nHindA > 0 ? -0.48 : -0.15,
          FOX.coat
        );
        this.drawLeg2Seg(
          ctx, shoulderX + 1, shoulderY + 4, 10, 9.5,
          nFrontA * 0.78 + 0.08,
          nFrontA < 0 ? 0.52 : 0.12,
          FOX.coat
        );

        // 5. STREAMLINED RUNNING FOX HEAD (Seamlessly joined to neck)
        ctx.save();
        ctx.translate(shoulderX + 14, shoulderY - 6);
        ctx.rotate(-pitch * 0.5 + 0.06);

        // Swept-back Aerodynamic Ears with subtle bounce
        const earBounce = Math.sin(phase - 0.5) * 0.08;
        // Far ear
        ctx.save();
        ctx.translate(-3, -6);
        ctx.rotate(-0.68 + earBounce);
        ctx.fillStyle = FOX.shadow;
        ctx.beginPath();
        ctx.moveTo(-4, 3);
        ctx.quadraticCurveTo(-2, -13, 3, -14);
        ctx.quadraticCurveTo(7, -3, 5, 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Near ear
        ctx.save();
        ctx.translate(-5, -5);
        ctx.rotate(-0.55 + earBounce);
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(-5, 4);
        ctx.quadraticCurveTo(-2, -14, 4, -15);
        ctx.quadraticCurveTo(8, -3, 5, 5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.quadraticCurveTo(2.5, -14, 4, -15);
        ctx.quadraticCurveTo(6.5, -9, 6, -6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = FOX.earInner;
        ctx.beginPath();
        ctx.moveTo(-1, 2);
        ctx.quadraticCurveTo(1, -6, 3.5, -6);
        ctx.quadraticCurveTo(4.5, -1, 3, 3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Smooth Head & Pointed Snout
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(-11, 1);
        ctx.bezierCurveTo(-10, -10, 0, -12, 9, -7);
        ctx.bezierCurveTo(14, -4, 18, -1, 20, 1.5);
        ctx.bezierCurveTo(14, 6.5, -3, 8, -11, 1);
        ctx.closePath();
        ctx.fill();

        // White Cheek Ruff tapering neatly to dark nose
        ctx.fillStyle = FOX.cream;
        ctx.beginPath();
        ctx.moveTo(-9, 2);
        ctx.quadraticCurveTo(2, -0.5, 19.5, 1.5);
        ctx.quadraticCurveTo(12, 7.5, -2, 6.8);
        ctx.quadraticCurveTo(-7, 6.5, -9, 2);
        ctx.closePath();
        ctx.fill();

        // Sleek Espresso Nose
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.ellipse(20, 1.2, 2.5, 1.9, 0, 0, Math.PI * 2);
        ctx.fill();

        // Bright Focused Eye
        ctx.fillStyle = FOX.amber;
        ctx.beginPath();
        ctx.arc(6.5, -2.5, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.arc(7.3, -2.5, 1.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(6.5, -3.2, 0.75, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
        ctx.restore();
      }

      /* ======================================================================
         POSE 3: ALERT SEATED FOX (NIGHT MODE, x = 252, facing left toward center)
         ====================================================================== */
      drawSeatedFox(ctx, x, t, simState) {
        const yipP = simState.yipProgress; // 0..1 when hopping/yipping
        const hopY = yipP > 0 ? Math.sin(yipP * Math.PI) * 11 : 0;
        const idleBob = Math.sin(t * 2.4) * 0.9;
        const tailSway = Math.sin(t * 2.0) * 0.08 + (yipP > 0 ? Math.sin(yipP * Math.PI * 3) * 0.16 : 0);
        const earTwitch = simState.earTwitchProgress > 0
          ? Math.sin(simState.earTwitchProgress * Math.PI * 2) * 0.18
          : 0;

        this.drawGroundShadow(ctx, x + 2, 26, hopY, true);

        ctx.save();
        ctx.translate(x, GROUND_Y - hopY);

        // 1. Lush Tail Curled Gracefully Around Side
        ctx.save();
        ctx.translate(16, -8);
        ctx.rotate(tailSway);
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(-4, 4);
        ctx.bezierCurveTo(14, 6, 26, -6, 22, -20);
        ctx.bezierCurveTo(19, -30, 8, -28, 6, -16);
        ctx.bezierCurveTo(4, -8, 0, -2, -4, 4);
        ctx.closePath();
        ctx.fill();

        // Fluffy Cream Tail Tip
        ctx.fillStyle = FOX.cream;
        ctx.beginPath();
        ctx.moveTo(10, -24);
        ctx.bezierCurveTo(16, -29, 24, -24, 22, -16);
        ctx.bezierCurveTo(18, -14, 13, -15, 9, -18);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // 2. Smooth Teardrop Seated Body & Rounded Haunch
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(-14, -2);
        ctx.bezierCurveTo(-17, -18, -10, -34, 0, -36);
        ctx.bezierCurveTo(12, -37, 22, -22, 20, -4);
        ctx.bezierCurveTo(18, 2, -10, 2, -14, -2);
        ctx.closePath();
        ctx.fill();

        // Subtle warm shading on rounded haunch
        ctx.fillStyle = FOX.shadow;
        ctx.beginPath();
        ctx.ellipse(11, -11, 8, 10, -0.25, 0, Math.PI * 2);
        ctx.fill();

        // Fluffy Cream Chest Bib merging seamlessly into coat
        ctx.fillStyle = FOX.cream;
        ctx.beginPath();
        ctx.moveTo(-12, -10);
        ctx.bezierCurveTo(-15, -24, -8, -34, -1, -34);
        ctx.bezierCurveTo(5, -34, 6, -22, 1, -10);
        ctx.quadraticCurveTo(-5, -6, -12, -10);
        ctx.closePath();
        ctx.fill();

        // 3. Neat Tucked Front Legs with Espresso Paws
        // Far front leg
        ctx.fillStyle = FOX.farLimb;
        ctx.beginPath();
        ctx.roundRect(-12, -17, 5.5, 16, 2.8);
        ctx.fill();
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.roundRect(-13.5, -6, 6.5, 5.5, 2.5);
        ctx.fill();

        // Near front leg
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.roundRect(-4.5, -18, 6, 17, 3);
        ctx.fill();
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.roundRect(-6.5, -6, 7, 5.8, 2.6);
        ctx.fill();

        // 4. Classic Cute Stylized Fox Head (Facing Left toward center)
        ctx.save();
        ctx.translate(-3, -38 + idleBob);
        ctx.rotate(yipP > 0 ? 0.08 : 0);

        // Far Ear (Left)
        ctx.save();
        ctx.translate(-8, -9);
        ctx.rotate(-0.22 - (yipP > 0 ? 0.1 : 0));
        ctx.fillStyle = FOX.shadow;
        ctx.beginPath();
        ctx.moveTo(-5, 6);
        ctx.quadraticCurveTo(-5, -12, 1, -15);
        ctx.quadraticCurveTo(7, -5, 6, 6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.moveTo(-2, -8);
        ctx.quadraticCurveTo(0, -14, 1, -15);
        ctx.quadraticCurveTo(4, -10, 4.5, -7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Near Ear (Right, with occasional twitch!)
        ctx.save();
        ctx.translate(7, -9);
        ctx.rotate(0.24 + earTwitch + (yipP > 0 ? 0.12 : 0));
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(-6, 6);
        ctx.quadraticCurveTo(-4, -13, 2, -16);
        ctx.quadraticCurveTo(8, -5, 6, 6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.moveTo(-1, -9);
        ctx.quadraticCurveTo(1, -15, 2, -16);
        ctx.quadraticCurveTo(5, -10, 5.2, -7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = FOX.earInner;
        ctx.beginPath();
        ctx.moveTo(-2.5, 4);
        ctx.quadraticCurveTo(-1, -6, 1.5, -6.5);
        ctx.quadraticCurveTo(3.5, -1, 3, 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Smooth Fox Head Silhouette facing left
        ctx.fillStyle = FOX.coat;
        ctx.beginPath();
        ctx.moveTo(13, 1);
        ctx.bezierCurveTo(14, -12, 2, -15, -9, -11);
        ctx.bezierCurveTo(-16, -8, -21, -2, -23, 2.5);
        ctx.bezierCurveTo(-16, 9, 4, 10, 13, 1);
        ctx.closePath();
        ctx.fill();

        // Sweeping White Cheek Tufts tapering to snout
        ctx.fillStyle = FOX.cream;
        ctx.beginPath();
        ctx.moveTo(12, 1.5);
        ctx.quadraticCurveTo(0, -1, -22, 2.5);
        ctx.quadraticCurveTo(-13, 9.5, 2, 8.8);
        ctx.quadraticCurveTo(10, 8, 12, 1.5);
        ctx.closePath();
        ctx.fill();

        // Glossy Dark Nose
        ctx.fillStyle = FOX.espresso;
        ctx.beginPath();
        ctx.ellipse(-22.5, 2, 2.7, 2.1, 0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.arc(-22, 1.3, 0.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // Expressive Eyes: Happy Curved Eyes on Yip/Hover, Blinking, or Cursor-Tracking Golden-Amber Eyes
        if (yipP > 0 || this.isHovered) {
          ctx.strokeStyle = FOX.espresso;
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(-6.5, -1.5, 3.6, 1.15 * Math.PI, 1.85 * Math.PI);
          ctx.stroke();
        } else if (simState.isBlinking) {
          ctx.strokeStyle = FOX.espresso;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-10, -2.5);
          ctx.lineTo(-3, -2.5);
          ctx.stroke();
        } else {
          // Cursor-tracking pupil offset
          const rect = this.btn.getBoundingClientRect();
          const eyeScreenX = rect.left + rect.width * (RIGHT_X / LOGICAL_W);
          const eyeScreenY = rect.top + rect.height * 0.5;
          const dx = simState.pointerX - eyeScreenX;
          const dy = simState.pointerY - eyeScreenY;
          const angle = Math.atan2(dy, dx);
          const dist = Math.min(Math.hypot(dx, dy) / 70, 1);
          const px = Math.cos(angle) * dist * 1.45;
          const py = Math.sin(angle) * dist * 1.35;

          // Golden-amber iris
          ctx.fillStyle = FOX.amber;
          ctx.beginPath();
          ctx.arc(-6.5, -2.5, 4.1, 0, Math.PI * 2);
          ctx.fill();

          // Warm inner glow
          ctx.fillStyle = FOX.amberGlow;
          ctx.beginPath();
          ctx.arc(-6.5, -1.7, 2.5, 0, Math.PI * 2);
          ctx.fill();

          // Glossy pupil
          ctx.fillStyle = FOX.espresso;
          ctx.beginPath();
          ctx.arc(-6.5 + px, -2.5 + py, 2.2, 0, Math.PI * 2);
          ctx.fill();

          // Crisp highlight dots
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-7.4 + px * 0.5, -3.6 + py * 0.5, 1.05, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-5.3 + px * 0.5, -1.5 + py * 0.5, 0.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
        ctx.restore();
      }

      render(simState) {
        const ctx = this.ctx;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.scale(this.scaleX, this.scaleY);

        // Draw particles behind/around paws
        this.drawParticles(ctx);

        if (simState.mode === 'day') {
          this.drawSleepingFox(ctx, LEFT_X, simState.time, simState.sleepStir);
        } else if (simState.mode === 'night') {
          this.drawSeatedFox(ctx, RIGHT_X, simState.time, simState);
        } else {
          // Running state with smooth anticipation, gallop, and cushioned settle
          const p = simState.runProgress;
          const dir = simState.runDir;
          const fromX = dir === 1 ? LEFT_X : RIGHT_X;
          const toX = dir === 1 ? RIGHT_X : LEFT_X;
          const eased = easeInOutCubic(p);
          const curX = lerp(fromX, toX, eased);

          // Subtle squash-and-stretch at takeoff & cushioned landing
          let squashX = 1;
          let squashY = 1;
          if (p < 0.12) {
            const k = Math.sin((p / 0.12) * Math.PI);
            squashX = 1 + k * 0.08;
            squashY = 1 - k * 0.08;
          } else if (p > 0.86) {
            const k = Math.sin(((p - 0.86) / 0.14) * Math.PI);
            squashX = 1 + k * 0.1;
            squashY = 1 - k * 0.1;
          }

          this.drawRunningFox(ctx, curX, dir, simState.gallopPhase, squashX, squashY, simState.isNight);
        }

        ctx.restore();
      }
    }

    /* ==========================================================================
       5. MASTER SIMULATION STATE & 60FPS ANIMATION LOOP
       ========================================================================== */
    const audio = new FoxAudioEngine();

    document.getElementById('heroToggleMount').innerHTML = createFoxToggleMarkup('fox-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createFoxToggleMarkup('fox-mini', true);

    const allToggleEls = Array.from(document.querySelectorAll('.fox-toggle'));
    const renderers = allToggleEls.map((el) => new FoxCanvasRenderer(el, el.classList.contains('fox-toggle--compact')));

    const statusPill = document.getElementById('statusPill');
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const cardTitle = document.getElementById('cardTitle');
    const cardBody = document.getElementById('cardBody');
    const tagFox = document.getElementById('tagFox');
    const tagTrail = document.getElementById('tagTrail');
    const btnPreviewToggle = document.getElementById('btnPreviewToggle');
    const btnFoxYip = document.getElementById('btnFoxYip');
    const rootStyle = document.documentElement.style;

    const sim = {
      isNight: false,
      mode: 'day',          // 'day' | 'running' | 'night'
      runDir: 1,            // 1 = right, -1 = left
      runProgress: 0,       // 0..1
      runDuration: 0.92,    // base seconds at 1x speed
      gallopPhase: 0,
      lastStepIndex: -1,
      speedMult: 1,
      soundOn: true,
      time: 0,
      pointerX: window.innerWidth / 2,
      pointerY: window.innerHeight / 2,
      isBlinking: false,
      earTwitchProgress: 0,
      yipProgress: 0,
      sleepStir: 0,
      lastHoverSound: 0
    };

    function updateUIThemeAndLabels() {
      document.body.classList.toggle('night', sim.isNight);
      allToggleEls.forEach((btn) => {
        btn.classList.toggle('is-night', sim.isNight);
        btn.setAttribute('aria-checked', String(sim.isNight));
      });

      const isRunning = sim.mode === 'running';
      statusPill.classList.toggle('is-running', isRunning);

      if (isRunning) {
        statusText.textContent = sim.runDir === 1 ? 'Running Right →' : 'Running Left ←';
        tagFox.textContent = sim.runDir === 1 ? 'Fox: Sprinting →' : 'Fox: Sprinting ←';
      } else {
        statusText.textContent = sim.isNight ? 'Awake · Night' : 'Sleeping · Day';
        tagFox.textContent = sim.isNight ? 'Fox: Awake & Alert' : 'Fox: Sleeping';
      }

      previewBadge.textContent = sim.isNight ? 'Starlit Woodland' : 'Sunlit Woodland';
      cardTitle.textContent = sim.isNight ? 'Starlit Midnight Workspace' : 'Sunlit Parchment Workspace';
      cardBody.textContent = sim.isNight
        ? 'Deep indigo surfaces and warm amber highlights keep late-night work sharp while the fox stands watch.'
        : 'Warm cream surfaces and sage woodland tones keep daytime focus calm while the fox naps.';
      tagTrail.textContent = sim.isNight ? 'Trail: Moonlit' : 'Trail: Sunlit';
      btnPreviewToggle.textContent = sim.isNight ? 'Run to Day Mode' : 'Run to Night Mode';
    }

    function setNightMode(nextNight) {
      if (sim.isNight === nextNight && sim.mode !== 'running') return;

      sim.isNight = nextNight;
      audio.playClick();

      if (prefersReducedMotion) {
        sim.mode = nextNight ? 'night' : 'day';
        sim.runProgress = 0;
        updateUIThemeAndLabels();
        if (nextNight) audio.playFoxYip();
        else audio.playSleepChime();
        return;
      }

      sim.mode = 'running';
      sim.runDir = nextNight ? 1 : -1;
      sim.runProgress = 0;
      sim.gallopPhase = 0;
      sim.lastStepIndex = -1;
      updateUIThemeAndLabels();
    }

    /* Fox Yip! Action Button */
    function triggerFoxYip() {
      if (sim.mode === 'running') return;
      if (sim.isNight) {
        sim.yipProgress = 0.001;
        audio.playFoxYip();
      } else {
        // Cute sleepy stir when asleep
        sim.sleepStir = 1;
        audio.playHoverPeek();
      }
    }

    // Bind Toggle & Hover Listeners
    allToggleEls.forEach((btn, idx) => {
      btn.addEventListener('click', () => setNightMode(!sim.isNight));

      btn.addEventListener('pointerenter', () => {
        renderers[idx].isHovered = true;
        if (sim.mode === 'day') {
          const now = Date.now();
          if (now - sim.lastHoverSound > 550) {
            sim.lastHoverSound = now;
            audio.playHoverPeek();
          }
        }
      });

      btn.addEventListener('pointerleave', () => {
        renderers[idx].isHovered = false;
      });
    });

    btnPreviewToggle.addEventListener('click', () => setNightMode(!sim.isNight));
    btnFoxYip.addEventListener('click', triggerFoxYip);

    window.addEventListener('pointermove', (e) => {
      sim.pointerX = e.clientX;
      sim.pointerY = e.clientY;
    }, { passive: true });

    // Natural randomized blinking & ear twitches in Night Mode
    function scheduleBlink() {
      setTimeout(() => {
        if (sim.mode === 'night') {
          sim.isBlinking = true;
          setTimeout(() => { sim.isBlinking = false; }, 135);
        }
        scheduleBlink();
      }, 2400 + Math.random() * 3400);
    }
    scheduleBlink();

    function scheduleEarTwitch() {
      setTimeout(() => {
        if (sim.mode === 'night' && sim.earTwitchProgress === 0) {
          sim.earTwitchProgress = 0.001;
        }
        scheduleEarTwitch();
      }, 3600 + Math.random() * 4400);
    }
    scheduleEarTwitch();

    // Main 60fps requestAnimationFrame Loop
    let lastTs = performance.now();
    function tick(now) {
      const rawDt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const dt = rawDt / sim.speedMult;

      sim.time += dt;

      // Update active running transition
      if (sim.mode === 'running') {
        sim.runProgress += dt / sim.runDuration;
        // 3.5 full bounding gallop strides across the track
        sim.gallopPhase = sim.runProgress * Math.PI * 2 * 3.5;

        // Stride-synced paw contacts -> trigger dust puffs & footsteps!
        const stepIndex = Math.floor(sim.gallopPhase / Math.PI);
        if (stepIndex !== sim.lastStepIndex && sim.runProgress < 0.92) {
          sim.lastStepIndex = stepIndex;
          const fromX = sim.runDir === 1 ? LEFT_X : RIGHT_X;
          const toX = sim.runDir === 1 ? RIGHT_X : LEFT_X;
          const curX = lerp(fromX, toX, easeInOutCubic(clamp(sim.runProgress, 0, 1)));
          audio.playPawStep((stepIndex % 2 === 0 ? 16 : -10) + Math.random() * 12);
          renderers.forEach((r) => r.spawnDust(curX - sim.runDir * 10, GROUND_Y, sim.runDir, sim.isNight));
        }

        if (sim.runProgress >= 1) {
          sim.runProgress = 1;
          sim.mode = sim.isNight ? 'night' : 'day';
          updateUIThemeAndLabels();
          if (sim.isNight) {
            sim.yipProgress = 0.001;
            audio.playFoxYip();
          } else {
            audio.playSleepChime();
          }
        }
      }

      // Update Yip hop, Ear twitch & Sleep stir
      if (sim.yipProgress > 0) {
        sim.yipProgress += dt / 0.48;
        if (sim.yipProgress >= 1) sim.yipProgress = 0;
      }
      if (sim.earTwitchProgress > 0) {
        sim.earTwitchProgress += dt / 0.36;
        if (sim.earTwitchProgress >= 1) sim.earTwitchProgress = 0;
      }
      if (sim.sleepStir > 0) {
        sim.sleepStir = Math.max(0, sim.sleepStir - dt * 1.2);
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
       6. CONTROL BAR INTERACTIONS (SOUND, SPEED, SIZE)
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