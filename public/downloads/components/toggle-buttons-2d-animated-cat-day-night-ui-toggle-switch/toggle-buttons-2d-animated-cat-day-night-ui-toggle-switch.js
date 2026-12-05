/* ==========================================================================
       1. CONSTANTS & WARM GINGER-CREAM TABBY PALETTE
       ========================================================================== */
    const LOGICAL_W = 320;
    const LOGICAL_H = 124;
    const GROUND_Y = 100;
    const LEFT_X = 70;
    const RIGHT_X = 250;

    const CAT = {
      ginger: '#e68236',
      highlight: '#f6aa63',
      farGinger: '#bd5d22',
      stripe: '#ba571e',
      cream: '#fff6e9',
      creamShade: '#ebd9c3',
      pink: '#f0959c',
      eyeGreen: '#78cc66',
      eyeGold: '#c2e876',
      pupil: '#1f2326',
      whisker: 'rgba(255, 248, 238, 0.85)'
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (t) => t * t * (3 - 2 * t);

    /* ==========================================================================
       2. ILLUSTRATED ROOFTOP / WINDOWSILL SVG TRACK + CANVAS MARKUP
       ========================================================================== */
    function createCatToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'cat-toggle--compact' : '';
      return `
        <button
          type="button"
          class="cat-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Sunlit Day and Moonlit Night Mode"
          data-uid="${uid}"
        >
          <span class="cat-track-clip" aria-hidden="true">
            <svg class="cat-track-svg" viewBox="0 0 320 124" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#87cde8"/>
                  <stop offset="56%" stop-color="#cbe8f2"/>
                  <stop offset="100%" stop-color="#fde8c6"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0d1329"/>
                  <stop offset="56%" stop-color="#192145"/>
                  <stop offset="100%" stop-color="#2a2d5c"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe794" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#f7b955" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#e3ecff" stop-opacity="0.46"/>
                  <stop offset="100%" stop-color="#8ca8ff" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="${uid}-sunbeam" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#fff4c4" stop-opacity="0.6"/>
                  <stop offset="100%" stop-color="#fff4c4" stop-opacity="0"/>
                </linearGradient>
              </defs>

              <!-- Day & Night Skies -->
              <rect width="320" height="124" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="320" height="124" fill="url(#${uid}-sky-night)"/>

              <!-- DAY: Rotating Sun, Sunbeam & Drifting Clouds -->
              <g class="sun-group">
                <circle cx="66" cy="36" r="28" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f4b63d" stroke-width="2.3" stroke-linecap="round">
                  <line x1="66" y1="13" x2="66" y2="18"/>
                  <line x1="66" y1="54" x2="66" y2="59"/>
                  <line x1="43" y1="36" x2="48" y2="36"/>
                  <line x1="84" y1="36" x2="89" y2="36"/>
                  <line x1="50" y1="20" x2="54" y2="24"/>
                  <line x1="78" y1="48" x2="82" y2="52"/>
                  <line x1="82" y1="20" x2="78" y2="24"/>
                  <line x1="54" y1="48" x2="50" y2="52"/>
                </g>
                <circle cx="66" cy="36" r="12.5" fill="#ffdc6b"/>
                <circle cx="62" cy="32" r="3" fill="#fff8d6" opacity="0.85"/>
              </g>

              <polygon class="day-sunbeam" points="32,12 108,12 140,104 20,104" fill="url(#${uid}-sunbeam)"/>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M134 30 C134 25 138.5 21.5 143.5 22.2 C145.5 17 152.5 15.5 157 19 C161.5 17.8 166.5 21 167 25.5 C170.5 26.5 172 30.5 169.5 33.2 C168 34.5 165.5 35 163 35 L138.5 35 C135.5 35 134 32.8 134 30 Z" fill="#fffef9" opacity="0.92"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M204 48 C204 44.5 207.5 42 211.5 42.5 C213 38.8 218.5 37.8 222 40.5 C225.5 39.8 229 42.2 229.5 45.5 C232 46.5 232.8 49.5 231 51.5 L207.5 51.5 C205 51.5 204 50 204 48 Z" fill="#fffaf0" opacity="0.82"/>
                </g>
              </g>

              <!-- NIGHT: Crescent Moon, Twinkling Stars & Fireflies -->
              <g class="moon-group">
                <circle cx="248" cy="34" r="27" fill="url(#${uid}-moon-glow)"/>
                <path d="M254 19 C244 19.5 237 28 238 38 C239 48 248 54.5 257.5 52.5 C251.2 49.6 247.4 43 248.2 35.8 C249 28.6 253.6 23 259.8 20.8 C258 19.5 256 18.9 254 19 Z" fill="#fff4c7"/>
              </g>

              <g class="stars-night" fill="#fff8d6">
                <path class="star-twinkle s1" d="M126 18 L128 23 L133 25 L128 27 L126 32 L124 27 L119 25 L124 23 Z"/>
                <path class="star-twinkle s2" d="M184 32 L185.5 35.5 L189 37 L185.5 38.5 L184 42 L182.5 38.5 L179 37 L182.5 35.5 Z"/>
                <circle class="star-twinkle s3" cx="88" cy="40" r="2"/>
                <circle class="star-twinkle s4" cx="156" cy="18" r="1.7"/>
                <circle class="star-twinkle s2" cx="44" cy="46" r="1.6"/>
                <circle class="star-twinkle s3" cx="208" cy="22" r="1.8"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="60" cy="70" r="2.2" fill="#fde047"/>
                <circle class="firefly f2" cx="158" cy="64" r="2.0" fill="#fef08a"/>
                <circle class="firefly f3" cx="212" cy="72" r="2.3" fill="#fde047"/>
              </g>

              <!-- Pastel Rooftops & Distant Warm Night Windows -->
              <path class="roof-far" d="M0 96 L0 70 L28 58 L58 72 L58 64 L96 54 L132 70 L166 60 L204 72 L240 56 L278 68 L320 62 L320 96 Z"/>
              <path class="roof-mid" d="M0 98 L0 78 L46 68 L88 80 L138 68 L184 82 L236 70 L284 78 L320 72 L320 98 Z"/>

              <g class="night-windows" fill="#ffd97d">
                <rect x="34" y="72" width="5" height="6" rx="1" opacity="0.85"/>
                <rect x="42" y="72" width="5" height="6" rx="1" opacity="0.7"/>
                <rect x="94" y="64" width="5" height="6" rx="1" opacity="0.9"/>
                <rect x="164" y="70" width="5" height="6" rx="1" opacity="0.8"/>
                <rect x="236" y="66" width="5" height="6" rx="1" opacity="0.85"/>
                <rect x="244" y="66" width="5" height="6" rx="1" opacity="0.65"/>
              </g>

              <!-- Soft Garden Foliage Behind Sill -->
              <path class="garden-bush" d="M-8 98 Q18 82 46 92 Q78 80 112 94 Q152 82 192 94 Q236 80 278 92 Q302 82 328 96 L328 104 L-8 104 Z"/>

              <!-- Warm Sandstone Windowsill Ledge -->
              <rect class="sill-top" x="0" y="94" width="320" height="12"/>
              <rect class="sill-front" x="0" y="106" width="320" height="18"/>
              <rect class="moon-sill-sheen" x="180" y="94" width="120" height="3" fill="#a8c4ff" opacity="0.28"/>

              <!-- Tiny Potted Plant on Far Right Edge -->
              <g transform="translate(292, 95)">
                <path class="pot-leaf" d="M0 -8 Q-7 -18 -2 -23 Q3 -16 2 -8 Z"/>
                <path class="pot-leaf" d="M2 -8 Q9 -19 12 -14 Q8 -9 3 -8 Z"/>
                <path class="pot-leaf" d="M-1 -8 Q-10 -14 -11 -9 Q-6 -6 -1 -8 Z"/>
                <path class="pot-body" d="M-7 -9 L7 -9 L5.5 2 L-5.5 2 Z"/>
                <rect class="pot-body" x="-8" y="-11" width="16" height="3" rx="1.2"/>
              </g>
            </svg>

            <!-- High-DPI 60fps 2D Canvas for the Ginger Tabby Cat & Particles -->
            <canvas class="cat-canvas"></canvas>
          </span>

          <!-- Crisp Inner Bevel Rim -->
          <span class="cat-track-rim" aria-hidden="true"></span>
        </button>
      `;
    }

    /* ==========================================================================
       3. PROCEDURAL WEB AUDIO API SOUND ENGINE (NO EXTERNAL FILES)
       ========================================================================== */
    class CatAudioEngine {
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

      playSwitchClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(560, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.04);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }

      /* Soft padded feline paw-step synced to gait strikes */
      playPawStep(pitchOffset = 0) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(160 + pitchOffset, now);
        osc.frequency.exponentialRampToValueAtTime(64, now + 0.038);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }

      /* Melodic two-tone feline "mrrp-meow" chirp */
      playMeowTrill() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const osc = this.ctx.createOscillator();
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.14);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.28);

        // Gentle trill vibrato
        lfo.type = 'sine';
        lfo.frequency.value = 26;
        lfoGain.gain.value = 24;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.095, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.30);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        lfo.start(now);
        osc.stop(now + 0.32);
        lfo.stop(now + 0.32);
      }

      /* Warm soft purr + gentle kalimba lullaby chime on sleep */
      playPurrLullaby() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        // Soft low purr rumble
        const purr = this.ctx.createOscillator();
        const purrGain = this.ctx.createGain();
        purr.type = 'sine';
        purr.frequency.setValueAtTime(32, now);
        purrGain.gain.setValueAtTime(0.001, now);
        purrGain.gain.linearRampToValueAtTime(0.055, now + 0.08);
        purrGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        purr.connect(purrGain);
        purrGain.connect(this.ctx.destination);
        purr.start(now);
        purr.stop(now + 0.48);

        // Gentle descending kalimba notes
        const notes = [587.33, 523.25, 440];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.09;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.055, t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.36);
        });
      }
    }

    /* ==========================================================================
       4. HIGH-DPI 2D CANVAS ZERO-DISJOINT GINGER TABBY CAT ENGINE
       ========================================================================== */
    class CatCanvasRenderer {
      constructor(buttonEl, isCompact = false) {
        this.btn = buttonEl;
        this.canvas = buttonEl.querySelector('.cat-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.isCompact = isCompact;

        this.isHovered = false;
        this.hoverBlend = 0;
        this.particles = [];
        this.sleepZs = [];
        this.nextZTimer = 0.5;
        this.nextHeartTimer = 0.35;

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

      spawnPawDust(x, y, dir, isNight) {
        this.particles.push({
          type: 'dust',
          x: x + (Math.random() - 0.5) * 6,
          y: y - 1,
          vx: -dir * (10 + Math.random() * 14),
          vy: -(8 + Math.random() * 10),
          r: 2.5 + Math.random() * 2.2,
          life: 0,
          maxLife: 0.42 + Math.random() * 0.16,
          color: isNight ? 'rgba(182, 206, 255, 0.5)' : 'rgba(255, 240, 205, 0.85)'
        });
        if (Math.random() > 0.45) {
          this.particles.push({
            type: 'sparkle',
            x: x + (Math.random() - 0.5) * 8,
            y: y - 4,
            vx: -dir * (6 + Math.random() * 10),
            vy: -(14 + Math.random() * 14),
            r: 2.8,
            life: 0,
            maxLife: 0.5,
            color: isNight ? '#fde047' : '#fff5c4'
          });
        }
      }

      spawnAffection(x, y, withNote = false) {
        if (this.isCompact) return;
        this.particles.push({
          type: withNote && Math.random() > 0.45 ? 'note' : 'heart',
          x: x + (Math.random() - 0.5) * 20,
          y: y - 38 - Math.random() * 8,
          vx: (Math.random() - 0.5) * 10,
          vy: -(16 + Math.random() * 12),
          r: 4.2,
          life: 0,
          maxLife: 0.95,
          color: '#f48ea0'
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
          p.vx *= 0.95;
          p.vy *= 0.96;
        }

        const targetHover = this.isHovered ? 1 : 0;
        this.hoverBlend += (targetHover - this.hoverBlend) * Math.min(1, dt * 8);

        // Floating purr hearts on Night hover
        if (this.isHovered && sim.state === 'AWAKE_NIGHT' && !this.isCompact) {
          this.nextHeartTimer -= dt;
          if (this.nextHeartTimer <= 0) {
            this.nextHeartTimer = 0.55;
            this.spawnAffection(RIGHT_X - 4, GROUND_Y);
          }
        }

        // Floating 'z Z' letters in Day sleep
        if (sim.state === 'SLEEPING_DAY' && !this.isCompact && this.hoverBlend < 0.35) {
          this.nextZTimer -= dt;
          if (this.nextZTimer <= 0) {
            this.nextZTimer = 1.05;
            this.sleepZs.push({
              x: LEFT_X + 18 + (Math.random() - 0.5) * 6,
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
            const s = p.r * (0.7 + Math.sin(t * Math.PI) * 0.5);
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
          } else if (p.type === 'note') {
            ctx.font = '700 12px sans-serif';
            ctx.fillText('♪', p.x, p.y);
          }
          ctx.restore();
        }

        for (const z of this.sleepZs) {
          const t = z.life / z.maxLife;
          ctx.save();
          ctx.globalAlpha = clamp(Math.sin(t * Math.PI) * 0.82, 0, 1);
          ctx.fillStyle = '#5e412e';
          ctx.font = `800 ${z.size}px 'SF Pro Rounded', sans-serif`;
          ctx.fillText(z.char, z.x, z.y);
          ctx.restore();
        }
      }

      /* ======================================================================
         8-POINT TRAVELLING SINE-WAVE BEZIER RIBBON TAIL
         ====================================================================== */
      drawRibbonTail(ctx, rootX, rootY, t, mode, swaySpeed, tailLift) {
        const pts = [];
        const segs = 7;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          let px, py;
          if (mode === 'sleep') {
            // Curled snugly around front with lazy tip flick
            const flick = Math.sin(t * 1.6) * 2.5 * u * u;
            px = rootX - Math.sin(u * Math.PI * 0.85) * 14 + u * 30;
            py = rootY + Math.sin(u * Math.PI) * 9 - u * 4 + flick;
          } else if (mode === 'sit') {
            // Gracefully sweeping around side & curling upward at tip
            const wave = Math.sin(t * swaySpeed - u * 2.4) * (3.5 * u);
            px = rootX - u * 26 + wave;
            py = rootY + Math.sin(u * Math.PI * 0.9) * 5 - Math.pow(u, 2.2) * 15;
          } else {
            // Upright S-curved swaying tail while walking/stretching
            const wave = Math.sin(t * swaySpeed - u * 2.6) * (4.2 * u);
            px = rootX - u * 16 - Math.sin(u * Math.PI) * 5 + wave;
            py = rootY - u * (24 + tailLift * 6) + Math.sin(u * Math.PI * 1.4) * 3;
          }
          pts.push({ x: px, y: py });
        }

        // Draw lush tapered smooth ribbon from base to rounded cream tip
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < segs; i++) {
          const u = i / segs;
          ctx.strokeStyle = u > 0.72 ? CAT.cream : CAT.ginger;
          ctx.lineWidth = lerp(6.8, 4.4, u);
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
          ctx.stroke();

          // Subtle cinnamon tabby tail rings
          if (i === 2 || i === 4) {
            ctx.strokeStyle = CAT.stripe;
            ctx.lineWidth = lerp(6.2, 4.8, u);
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(lerp(pts[i].x, pts[i + 1].x, 0.45), lerp(pts[i].y, pts[i + 1].y, 0.45));
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      /* ======================================================================
         2-SEGMENT ARTICULATED SMOOTH IK FELINE LEG (ZERO SEAMS)
         ====================================================================== */
      drawFelineLeg(ctx, hipX, hipY, phase, gaitAmp, isHind, isFar) {
        const s = Math.sin(phase);
        const c = Math.cos(phase);
        const swing = s * gaitAmp;
        const lift = Math.max(0, c) * gaitAmp;

        const thighLen = isHind ? 11.5 : 10.5;
        const shinLen = isHind ? 10.5 : 10.0;

        // Smooth organic feline joint angles
        const hipAngle = swing * 0.52 + (isHind ? -0.14 : 0.08);
        const kneeBend = isHind ? (0.34 - lift * 0.45) : (-0.18 + lift * 0.5);

        const kneeX = hipX + Math.sin(hipAngle) * thighLen;
        const kneeY = hipY + Math.cos(hipAngle) * thighLen;
        const pawX = kneeX + Math.sin(hipAngle + kneeBend) * shinLen;
        const pawY = kneeY + Math.cos(hipAngle + kneeBend) * shinLen - lift * 3.5;

        const furColor = isFar ? CAT.farGinger : CAT.ginger;

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Tapered upper thigh/foreleg (anchored deeply inside torso)
        ctx.strokeStyle = furColor;
        ctx.lineWidth = isHind ? 7.6 : 6.4;
        ctx.beginPath();
        ctx.moveTo(hipX, hipY);
        ctx.lineTo(kneeX, kneeY);
        ctx.stroke();

        // Lower leg
        ctx.lineWidth = 5.0;
        ctx.beginPath();
        ctx.moveTo(kneeX, kneeY);
        ctx.lineTo(pawX, pawY);
        ctx.stroke();

        // Cute curved cream paw
        ctx.fillStyle = isFar ? CAT.creamShade : CAT.cream;
        ctx.beginPath();
        ctx.ellipse(pawX + 1.8, pawY + 0.5, 3.8, 2.3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      /* ======================================================================
         UNIFIED FELINE HEAD (SEAMLESS NECK BRIDGE, STRIPES, WHISKERS, EYES)
         ====================================================================== */
      drawCatHead(ctx, hx, hy, headTilt, sim, mode) {
        const earTwitch = sim.earTwitchProgress > 0
          ? Math.sin(sim.earTwitchProgress * Math.PI * 2) * 0.22
          : (mode === 'sleep' && this.hoverBlend > 0.1 ? Math.sin(sim.time * 12) * 0.14 * this.hoverBlend : 0);

        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(headTilt);

        // 1. Far Ear (soft rounded triangle)
        ctx.save();
        ctx.translate(-5.5, -8.5);
        ctx.rotate(-0.24);
        ctx.fillStyle = CAT.farGinger;
        ctx.beginPath();
        ctx.moveTo(-4.5, 4);
        ctx.quadraticCurveTo(-2, -10, 2, -10.5);
        ctx.quadraticCurveTo(6, -3, 5, 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // 2. Near Ear (with rose-pink inner bowl & twitch!)
        ctx.save();
        ctx.translate(4.5, -8.5);
        ctx.rotate(0.22 + earTwitch);
        ctx.fillStyle = CAT.ginger;
        ctx.beginPath();
        ctx.moveTo(-5, 4);
        ctx.quadraticCurveTo(-2, -11, 2.5, -11.5);
        ctx.quadraticCurveTo(7, -3, 5.5, 4);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = CAT.pink;
        ctx.beginPath();
        ctx.moveTo(-2, 2);
        ctx.quadraticCurveTo(0.5, -6, 2.5, -6.5);
        ctx.quadraticCurveTo(4.2, -1.5, 3, 2.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // 3. Softly Sculpted Feline Head Silhouette
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, 0, 12.2, 10.4, 0, 0, Math.PI * 2);
        ctx.fillStyle = CAT.ginger;
        ctx.fill();
        ctx.clip();

        // Warm apricot forehead highlight
        ctx.fillStyle = CAT.highlight;
        ctx.beginPath();
        ctx.ellipse(-2, -6, 8, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Clipped Cinnamon Tabby Forehead Stripes
        ctx.strokeStyle = CAT.stripe;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-2, -10); ctx.lineTo(-1, -5.5);
        ctx.moveTo(1.5, -10); ctx.lineTo(1.5, -5.5);
        ctx.moveTo(5, -9.5); ctx.lineTo(4, -5.5);
        ctx.stroke();

        // Soft Cream Muzzle & Lower Cheeks
        ctx.fillStyle = CAT.cream;
        ctx.beginPath();
        ctx.ellipse(3.5, 4.8, 8.8, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 4. Rose-Pink Nose & Cute Smile
        ctx.fillStyle = CAT.pink;
        ctx.beginPath();
        ctx.ellipse(8.2, 2.2, 2.1, 1.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#6b3e26';
        ctx.lineWidth = 1.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(6.8, 4.2, 1.8, 0.1 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        // 5. Delicate Curved Whiskers
        ctx.strokeStyle = CAT.whisker;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(7.5, 3.2); ctx.quadraticCurveTo(13, 2.5, 16.5, 3.8);
        ctx.moveTo(7.2, 4.6); ctx.quadraticCurveTo(12.5, 5.0, 15.8, 6.4);
        ctx.moveTo(0.5, 3.5); ctx.quadraticCurveTo(-5, 3.2, -9.5, 4.8);
        ctx.stroke();

        // 6. Expressive Emerald-Gold Eyes
        const isSlowBlink = (mode === 'sit' && (this.hoverBlend > 0.35 || sim.meowProgress > 0.15));
        if (mode === 'sleep') {
          if (this.hoverBlend > 0.25) {
            // Lazy emerald-eye peek on hover!
            ctx.fillStyle = CAT.eyeGreen;
            ctx.beginPath();
            ctx.ellipse(4.5, -0.8, 3.1, 2.2 * this.hoverBlend, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = CAT.pupil;
            ctx.beginPath();
            ctx.ellipse(5.0, -0.8, 1.1, 1.8 * this.hoverBlend, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(4.2, -1.5, 0.7, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.strokeStyle = '#5c341d';
            ctx.lineWidth = 1.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(4.5, -1.6, 3.1, 0.18 * Math.PI, 0.85 * Math.PI);
            ctx.stroke();
          }
        } else if (isSlowBlink) {
          // Happy affectionate curved slow-blink
          ctx.strokeStyle = '#5c341d';
          ctx.lineWidth = 1.9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(4.2, -0.4, 3.1, 1.15 * Math.PI, 1.85 * Math.PI);
          ctx.stroke();
        } else if (sim.isBlinking) {
          ctx.strokeStyle = '#5c341d';
          ctx.lineWidth = 1.7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(1.5, -1.2); ctx.lineTo(7.2, -1.2);
          ctx.stroke();
        } else {
          // Live cursor-tracking emerald-gold eye
          let px = 0.6, py = 0;
          if (mode === 'sit') {
            const rect = this.btn.getBoundingClientRect();
            const eyeScreenX = rect.left + rect.width * (RIGHT_X / LOGICAL_W);
            const eyeScreenY = rect.top + rect.height * 0.45;
            const dx = (sim.pointerX - eyeScreenX) * (sim.facingBlend >= 0 ? 1 : -1);
            const dy = sim.pointerY - eyeScreenY;
            const ang = Math.atan2(dy, dx);
            const dist = Math.min(Math.hypot(dx, dy) / 70, 1);
            px = Math.cos(ang) * dist * 1.15;
            py = Math.sin(ang) * dist * 1.05;
          }

          ctx.fillStyle = CAT.eyeGreen;
          ctx.beginPath();
          ctx.arc(4.4, -1.4, 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = CAT.eyeGold;
          ctx.beginPath();
          ctx.arc(4.4, -0.6, 2.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = CAT.pupil;
          ctx.beginPath();
          ctx.ellipse(4.4 + px, -1.4 + py, 1.35, 2.1, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(3.5 + px * 0.5, -2.4 + py * 0.5, 0.95, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      /* ======================================================================
         MASTER CONTINUOUS RENDERER (BLENDS SLEEP, STRETCH, WALK & SIT)
         ====================================================================== */
      render(sim) {
        const ctx = this.ctx;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.scale(this.scaleX, this.scaleY);

        this.drawParticles(ctx);

        const sleepB = smoothstep(sim.sleepBlend);
        const sitB = smoothstep(sim.sitBlend);
        const stretchB = Math.sin(sim.stretchBlend * Math.PI);
        const walkB = clamp(1 - sleepB - sitB, 0, 1);

        const breathe = Math.sin(sim.time * (sleepB > 0.5 ? 2.0 : 2.6)) * 0.025;
        const walkBob = walkB * Math.abs(Math.sin(sim.gaitPhase * 2)) * 1.8;
        const meowBounce = sim.meowProgress > 0 ? Math.sin(sim.meowProgress * Math.PI) * 3.5 : 0;

        // Ground Contact Shadow
        const shadowRx = lerp(27, 29, sleepB) * lerp(1, 0.84, sitB);
        ctx.save();
        ctx.fillStyle = sim.targetNight ? 'rgba(6, 10, 24, 0.44)' : 'rgba(68, 44, 24, 0.22)';
        ctx.beginPath();
        ctx.ellipse(sim.x, GROUND_Y + 1.5, shadowRx, 4.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Transform into Cat Local Space
        ctx.save();
        ctx.translate(sim.x, GROUND_Y - walkBob - meowBounce);
        const safeFacing = Math.abs(sim.facingBlend) < 0.08 ? (sim.facingBlend >= 0 ? 0.08 : -0.08) : sim.facingBlend;
        ctx.scale(safeFacing * (1 + breathe * 0.5), 1 - breathe);

        if (sleepB > 0.65) {
          // --- COZY SLEEPING CRESCENT LOAF ---
          const s = (sleepB - 0.65) / 0.35;
          ctx.save();
          ctx.scale(lerp(0.92, 1, s), lerp(1.06, 1, s));

          // Plump arched ginger back with clipped tabby stripes
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(-26, -2);
          ctx.bezierCurveTo(-28, -24, -10, -32, 8, -28);
          ctx.bezierCurveTo(23, -24, 28, -12, 25, -2);
          ctx.bezierCurveTo(16, 2, -16, 2, -26, -2);
          ctx.closePath();
          ctx.fillStyle = CAT.ginger;
          ctx.fill();
          ctx.clip();

          ctx.fillStyle = CAT.highlight;
          ctx.beginPath();
          ctx.ellipse(-4, -22, 13, 5, -0.15, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = CAT.stripe;
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          [-12, -4, 4].forEach((sx) => {
            ctx.beginPath();
            ctx.moveTo(sx, -32);
            ctx.quadraticCurveTo(sx - 2, -22, sx + 1, -15);
            ctx.stroke();
          });
          ctx.restore();

          // Tucked cream paws
          ctx.fillStyle = CAT.cream;
          ctx.beginPath();
          ctx.ellipse(15, -3.5, 6, 3.2, 0, 0, Math.PI * 2);
          ctx.fill();

          // Head resting softly near paws
          this.drawCatHead(ctx, 11, -13 - this.hoverBlend * 1.8, 0.1 - this.hoverBlend * 0.12, sim, 'sleep');

          // Curled tail around front
          this.drawRibbonTail(ctx, -20, -5, sim.time, 'sleep', 1.6, 0);
          ctx.restore();
        } else if (sitB > 0.65) {
          // --- POISED SEATED MOONLIT PERCH ---
          const s = (sitB - 0.65) / 0.35;
          ctx.save();
          ctx.scale(lerp(1.06, 1, s), lerp(0.94, 1, s));

          // Gracefully swaying tail curling past paws
          this.drawRibbonTail(ctx, -14, -7, sim.time, 'sit', this.isHovered ? 5.2 : 2.2, 0);

          // Continuous teardrop seated body with clipped tabby stripes
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(-16, -2);
          ctx.bezierCurveTo(-19, -18, -11, -34, 0, -36);
          ctx.bezierCurveTo(11, -36, 17, -22, 15, -2);
          ctx.quadraticCurveTo(0, 2, -16, -2);
          ctx.closePath();
          ctx.fillStyle = CAT.ginger;
          ctx.fill();
          ctx.clip();

          // Shaded rounded haunch
          ctx.fillStyle = CAT.farGinger;
          ctx.beginPath();
          ctx.ellipse(-10, -10, 8, 10, 0.25, 0, Math.PI * 2);
          ctx.fill();

          // Clipped back stripes
          ctx.strokeStyle = CAT.stripe;
          ctx.lineWidth = 2.8;
          ctx.lineCap = 'round';
          [-26, -19, -12].forEach((sy) => {
            ctx.beginPath();
            ctx.moveTo(-16, sy);
            ctx.quadraticCurveTo(-8, sy + 2, -4, sy + 1);
            ctx.stroke();
          });

          // Sleek Cream Chest Fluff
          ctx.fillStyle = CAT.cream;
          ctx.beginPath();
          ctx.ellipse(7, -20, 7.5, 13, -0.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Neatly tucked front legs & cream paws
          ctx.fillStyle = CAT.farGinger;
          ctx.beginPath();
          ctx.roundRect(7, -18, 5, 16, 2.5);
          ctx.fill();
          ctx.fillStyle = CAT.creamShade;
          ctx.beginPath();
          ctx.ellipse(10.5, -2, 3.8, 2.3, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = CAT.ginger;
          ctx.beginPath();
          ctx.roundRect(1, -18, 5.5, 16.5, 2.6);
          ctx.fill();
          ctx.fillStyle = CAT.cream;
          ctx.beginPath();
          ctx.ellipse(4.8, -2, 4.0, 2.4, 0, 0, Math.PI * 2);
          ctx.fill();

          // Poised Head with subtle affectionate tilt on hover/meow
          const tilt = (this.isHovered ? -0.09 : 0) + (sim.meowProgress > 0 ? Math.sin(sim.meowProgress * Math.PI) * -0.14 : 0);
          this.drawCatHead(ctx, 4, -39, tilt, sim, 'sit');
          ctx.restore();
        } else {
          // --- GRACEFUL 4-BEAT WALK & WAKING STRETCH ---
          const gp = sim.gaitPhase;
          // 4-beat feline lateral sequence: LH: 0, LF: 0.25, RH: 0.5, RF: 0.75
          const lhP = gp;
          const lfP = gp + Math.PI * 0.5;
          const rhP = gp + Math.PI;
          const rfP = gp + Math.PI * 1.5;

          const hipX = -14 - stretchB * 3;
          const hipY = -21 - stretchB * 2;
          const shX = 13 + stretchB * 3;
          const shY = -20 + stretchB * 5; // Lowers shoulders during cute waking stretch!
          const spineArch = -30 - stretchB * 8 + Math.sin(gp * 2) * 1.2;

          // 1. Far-side legs (RH & RF) shaded darker for 2.5D depth
          this.drawFelineLeg(ctx, hipX + 2, hipY + 2, rhP, walkB, true, true);
          this.drawFelineLeg(ctx, shX - 1, shY + 2, rfP, walkB, false, true);

          // 2. Upright S-curved swaying ribbon tail
          this.drawRibbonTail(ctx, hipX - 3, hipY - 3, sim.time, 'walk', 4.5, stretchB);

          // 3. Continuous Supple Bezier Torso & Seamless Neck Bridge
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(hipX - 6, hipY + 1);
          ctx.bezierCurveTo(hipX - 2, spineArch, shX - 6, spineArch, shX + 7, shY - 8);
          ctx.lineTo(shX + 12, shY - 3);
          ctx.lineTo(shX + 8, shY + 7);
          ctx.bezierCurveTo(shX - 2, shY + 11, hipX + 4, hipY + 10, hipX - 6, hipY + 5);
          ctx.closePath();
          ctx.fillStyle = CAT.ginger;
          ctx.fill();
          ctx.clip();

          // Warm top coat highlight
          ctx.fillStyle = CAT.highlight;
          ctx.beginPath();
          ctx.ellipse(0, spineArch + 5, 15, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();

          // Clipped Cinnamon Tabby Back Stripes
          ctx.strokeStyle = CAT.stripe;
          ctx.lineWidth = 2.8;
          ctx.lineCap = 'round';
          [-8, -1, 6].forEach((sx) => {
            ctx.beginPath();
            ctx.moveTo(sx, spineArch - 2);
            ctx.quadraticCurveTo(sx - 1.5, spineArch + 7, sx + 0.5, spineArch + 13);
            ctx.stroke();
          });

          // Subtle Cream Belly & Chest
          ctx.fillStyle = CAT.cream;
          ctx.beginPath();
          ctx.ellipse(2, shY + 8, 13, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // 4. Near-side legs (LH & LF)
          this.drawFelineLeg(ctx, hipX, hipY + 2, lhP, walkB, true, false);
          this.drawFelineLeg(ctx, shX + 1, shY + 2, lfP, walkB, false, false);

          // 5. Stabilized Feline Head
          const headBob = Math.sin(gp * 2) * 0.9;
          this.drawCatHead(ctx, shX + 12, shY - 8 + headBob, -0.04 + stretchB * 0.14, sim, 'walk');
        }

        ctx.restore();
        ctx.restore();
      }
    }

    /* ==========================================================================
       5. INTERRUPTION-SAFE STATE MACHINE & 60FPS ANIMATION LOOP
       ========================================================================== */
    const audio = new CatAudioEngine();

    document.getElementById('heroToggleMount').innerHTML = createCatToggleMarkup('cat-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createCatToggleMarkup('cat-mini', true);

    const allToggleEls = Array.from(document.querySelectorAll('.cat-toggle'));
    const renderers = allToggleEls.map((el) => new CatCanvasRenderer(el, el.classList.contains('cat-toggle--compact')));

    const statusPill = document.getElementById('statusPill');
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const rootStyle = document.documentElement.style;

    const sim = {
      targetNight: false,
      state: 'SLEEPING_DAY', // SLEEPING_DAY | WAKING_STRETCH | WALKING_RIGHT | SETTLING_NIGHT | AWAKE_NIGHT | WALKING_LEFT | SETTLING_DAY
      x: LEFT_X,
      sleepBlend: 1,         // 1 = sleeping loaf, 0 = upright
      sitBlend: 0,           // 1 = seated night perch, 0 = walking/sleeping
      stretchBlend: 0,       // 0..1 waking back-arch stretch
      facingBlend: 1,        // +1 = right, -1 = left
      gaitPhase: 0,
      lastStepQuarter: -1,
      speedMult: 1,
      soundOn: true,
      time: 0,
      pointerX: window.innerWidth / 2,
      pointerY: window.innerHeight / 2,
      isBlinking: false,
      earTwitchProgress: 0,
      meowProgress: 0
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
        SLEEPING_DAY: 'Sunlit Nap · Day',
        WAKING_STRETCH: 'Waking & Stretching',
        WALKING_RIGHT: 'Strolling Right →',
        SETTLING_NIGHT: 'Moonlit Perch · Night',
        AWAKE_NIGHT: 'Moonlit Perch · Night',
        WALKING_LEFT: 'Strolling Left ←',
        SETTLING_DAY: 'Sunlit Nap · Day'
      };
      statusText.textContent = labels[sim.state];
      previewBadge.textContent = sim.targetNight ? 'Moonlit Ledge' : 'Sunlit Sill';
    }

    function setNightMode(nextNight) {
      if (sim.targetNight === nextNight && (sim.state === 'SLEEPING_DAY' || sim.state === 'AWAKE_NIGHT')) return;
      sim.targetNight = nextNight;
      audio.playSwitchClick();

      if (prefersReducedMotion) {
        sim.x = nextNight ? RIGHT_X : LEFT_X;
        sim.sleepBlend = nextNight ? 0 : 1;
        sim.sitBlend = nextNight ? 1 : 0;
        sim.facingBlend = nextNight ? -1 : 1;
        sim.stretchBlend = 0;
        sim.state = nextNight ? 'AWAKE_NIGHT' : 'SLEEPING_DAY';
        updateTelemetry();
        if (nextNight) audio.playMeowTrill();
        else audio.playPurrLullaby();
        return;
      }

      // Interruption-safe transitions from ANY state
      if (nextNight) {
        if (sim.state === 'SLEEPING_DAY' || sim.state === 'SETTLING_DAY') {
          sim.state = 'WAKING_STRETCH';
          sim.stretchBlend = 0;
        } else {
          sim.state = 'WALKING_RIGHT';
        }
      } else {
        sim.state = 'WALKING_LEFT';
      }
      updateTelemetry();
    }

    function triggerMeowAndPurr() {
      sim.meowProgress = 0.001;
      audio.playMeowTrill();
      renderers.forEach((r) => {
        r.spawnAffection(sim.x, GROUND_Y, true);
        r.spawnAffection(sim.x + 8, GROUND_Y - 4, false);
      });
    }

    // Bind Toggle & Hover Listeners
    allToggleEls.forEach((btn, idx) => {
      btn.addEventListener('click', () => setNightMode(!sim.targetNight));
      btn.addEventListener('pointerenter', () => { renderers[idx].isHovered = true; });
      btn.addEventListener('pointerleave', () => { renderers[idx].isHovered = false; });
    });

    window.addEventListener('pointermove', (e) => {
      sim.pointerX = e.clientX;
      sim.pointerY = e.clientY;
    }, { passive: true });

    // Natural randomized blinking & ear twitches
    function scheduleBlink() {
      setTimeout(() => {
        if (sim.state === 'AWAKE_NIGHT') {
          sim.isBlinking = true;
          setTimeout(() => { sim.isBlinking = false; }, 135);
        }
        scheduleBlink();
      }, 2400 + Math.random() * 3400);
    }
    scheduleBlink();

    function scheduleEarTwitch() {
      setTimeout(() => {
        if (sim.state === 'AWAKE_NIGHT' && sim.earTwitchProgress === 0) {
          sim.earTwitchProgress = 0.001;
        }
        scheduleEarTwitch();
      }, 3600 + Math.random() * 4200);
    }
    scheduleEarTwitch();

    // Main 60fps Animation Loop
    let lastTs = performance.now();
    function tick(now) {
      const rawDt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const dt = rawDt / sim.speedMult;
      sim.time += dt;

      const walkSpeed = 162; // smooth graceful feline stroll (px/s)
      const blendRate = 4.6;
      const turnRate = 6.5;

      if (sim.state === 'WAKING_STRETCH') {
        sim.sleepBlend = Math.max(0, sim.sleepBlend - dt * blendRate);
        sim.sitBlend = Math.max(0, sim.sitBlend - dt * blendRate);
        sim.facingBlend = Math.min(1, sim.facingBlend + dt * turnRate);
        sim.stretchBlend += dt / 0.25;
        if (sim.stretchBlend >= 1) {
          sim.stretchBlend = 0;
          sim.state = 'WALKING_RIGHT';
          updateTelemetry();
        }
      } else if (sim.state === 'WALKING_RIGHT') {
        sim.sleepBlend = Math.max(0, sim.sleepBlend - dt * blendRate);
        sim.sitBlend = Math.max(0, sim.sitBlend - dt * blendRate);
        sim.stretchBlend = Math.max(0, sim.stretchBlend - dt * 6);
        sim.facingBlend = Math.min(1, sim.facingBlend + dt * turnRate);

        if (sim.facingBlend > 0.75) {
          const dist = RIGHT_X - sim.x;
          const ease = clamp(dist / 28, 0.36, 1);
          sim.x = Math.min(RIGHT_X, sim.x + walkSpeed * ease * dt);
          sim.gaitPhase += dt * 11.2;

          // Stride-synced paw strikes
          const q = Math.floor(sim.gaitPhase / (Math.PI * 0.5));
          if (q !== sim.lastStepQuarter) {
            sim.lastStepQuarter = q;
            audio.playPawStep((q % 2 === 0 ? 12 : -8));
            renderers.forEach((r) => r.spawnPawDust(sim.x - 4, GROUND_Y, 1, sim.targetNight));
          }

          if (sim.x >= RIGHT_X - 0.4) {
            sim.x = RIGHT_X;
            sim.state = 'SETTLING_NIGHT';
            updateTelemetry();
          }
        }
      } else if (sim.state === 'SETTLING_NIGHT') {
        sim.sitBlend = Math.min(1, sim.sitBlend + dt * blendRate);
        sim.facingBlend = Math.max(-1, sim.facingBlend - dt * turnRate);
        if (sim.sitBlend >= 0.995 && sim.facingBlend <= -0.98) {
          sim.sitBlend = 1;
          sim.facingBlend = -1;
          sim.state = 'AWAKE_NIGHT';
          updateTelemetry();
          audio.playMeowTrill();
        }
      } else if (sim.state === 'WALKING_LEFT') {
        sim.sleepBlend = Math.max(0, sim.sleepBlend - dt * blendRate);
        sim.sitBlend = Math.max(0, sim.sitBlend - dt * blendRate);
        sim.stretchBlend = 0;
        sim.facingBlend = Math.max(-1, sim.facingBlend - dt * turnRate);

        if (sim.facingBlend < -0.75) {
          const dist = sim.x - LEFT_X;
          const ease = clamp(dist / 28, 0.36, 1);
          sim.x = Math.max(LEFT_X, sim.x - walkSpeed * ease * dt);
          sim.gaitPhase += dt * 11.2;

          const q = Math.floor(sim.gaitPhase / (Math.PI * 0.5));
          if (q !== sim.lastStepQuarter) {
            sim.lastStepQuarter = q;
            audio.playPawStep((q % 2 === 0 ? 12 : -8));
            renderers.forEach((r) => r.spawnPawDust(sim.x + 4, GROUND_Y, -1, sim.targetNight));
          }

          if (sim.x <= LEFT_X + 0.4) {
            sim.x = LEFT_X;
            sim.state = 'SETTLING_DAY';
            updateTelemetry();
          }
        }
      } else if (sim.state === 'SETTLING_DAY') {
        sim.sleepBlend = Math.min(1, sim.sleepBlend + dt * blendRate);
        sim.facingBlend = Math.min(1, sim.facingBlend + dt * turnRate);
        if (sim.sleepBlend >= 0.995 && sim.facingBlend >= 0.98) {
          sim.sleepBlend = 1;
          sim.facingBlend = 1;
          sim.state = 'SLEEPING_DAY';
          updateTelemetry();
          audio.playPurrLullaby();
        }
      }

      if (sim.earTwitchProgress > 0) {
        sim.earTwitchProgress += dt / 0.36;
        if (sim.earTwitchProgress >= 1) sim.earTwitchProgress = 0;
      }
      if (sim.meowProgress > 0) {
        sim.meowProgress += dt / 0.5;
        if (sim.meowProgress >= 1) sim.meowProgress = 0;
      }

      renderers.forEach((r) => {
        r.updateParticles(dt, sim);
        r.render(sim);
      });

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    /* ==========================================================================
       6. CONTROL BAR & WHISKER STUDIO PREFERENCES INTERACTIONS
       ========================================================================== */
    const btnSound = document.getElementById('btnSound');
    const labelSound = document.getElementById('labelSound');
    const iconSound = document.getElementById('iconSound');
    const switchAudio = document.getElementById('switchAudio');

    function syncAudio(nextOn) {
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

    btnSound.addEventListener('click', () => syncAudio(!sim.soundOn));
    switchAudio.addEventListener('click', () => syncAudio(!sim.soundOn));
    document.getElementById('btnMeowPurr').addEventListener('click', triggerMeowAndPurr);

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