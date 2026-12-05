/* ==========================================================================
       1. CONSTANTS & GHIBLI-INSPIRED STORYBOOK PANDA PALETTE
       ========================================================================== */
    const LOGICAL_W = 320;
    const LOGICAL_H = 124;
    const GROUND_Y = 102;
    const LEFT_X = 70;
    const RIGHT_X = 248;
    const ROLL_RADIUS = 23;

    const PANDA = {
      fur: '#faf7f0',
      furShade: '#e4dfd3',
      ink: '#252930',
      inkHi: '#3b414c',
      blush: '#f4968c',
      pawPad: '#f5b2b2',
      bambooDark: '#2e7d32',
      bambooMid: '#4caf50',
      bambooBright: '#7bc950',
      bambooNode: '#c8e6a0'
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (t) => t * t * (3 - 2 * t);

    /* ==========================================================================
       2. ILLUSTRATED 2D VECTOR SVG BAMBOO GROVE TRACK + CANVAS MARKUP
       ========================================================================== */
    function createPandaToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'panda-toggle--compact' : '';
      return `
        <button
          type="button"
          class="panda-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Sunlit Bamboo Valley and Lantern Bamboo Sanctuary"
          data-uid="${uid}"
        >
          <span class="panda-track-clip" aria-hidden="true">
            <svg class="panda-track-svg" viewBox="0 0 320 124" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#89cfe0"/>
                  <stop offset="56%" stop-color="#d2efe3"/>
                  <stop offset="100%" stop-color="#f7f2d2"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0a1621"/>
                  <stop offset="58%" stop-color="#142938"/>
                  <stop offset="100%" stop-color="#1d3c47"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe896" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#f7c459" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#e3f6ff" stop-opacity="0.45"/>
                  <stop offset="100%" stop-color="#76c4d4" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-lantern-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffd06b" stop-opacity="0.42"/>
                  <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day & Night Skies -->
              <rect width="320" height="124" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="320" height="124" fill="url(#${uid}-sky-night)"/>

              <!-- Subtle Warm Paper-Lantern Halo in Night Mode -->
              <circle class="lantern-glow-layer" cx="268" cy="74" r="56" fill="url(#${uid}-lantern-glow)"/>

              <!-- DAY: Rotating Golden Sun & Drifting Fluffy Clouds -->
              <g class="sun-group">
                <circle cx="68" cy="36" r="28" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f2b841" stroke-width="2.3" stroke-linecap="round">
                  <line x1="68" y1="13" x2="68" y2="18"/>
                  <line x1="68" y1="54" x2="68" y2="59"/>
                  <line x1="45" y1="36" x2="50" y2="36"/>
                  <line x1="86" y1="36" x2="91" y2="36"/>
                  <line x1="52" y1="20" x2="56" y2="24"/>
                  <line x1="80" y1="48" x2="84" y2="52"/>
                  <line x1="84" y1="20" x2="80" y2="24"/>
                  <line x1="56" y1="48" x2="52" y2="52"/>
                </g>
                <circle cx="68" cy="36" r="12.5" fill="#ffdc6e"/>
                <circle cx="64" cy="32" r="3" fill="#fff8d6" opacity="0.85"/>
              </g>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M132 30 C132 25 136.5 21.5 141.5 22.2 C143.5 17 150.5 15.5 155 19 C159.5 17.8 164.5 21 165 25.5 C168.5 26.5 170 30.5 167.5 33.2 C166 34.5 163.5 35 161 35 L136.5 35 C133.5 35 132 32.8 132 30 Z" fill="#fffef9" opacity="0.92"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M196 48 C196 44.5 199.5 42 203.5 42.5 C205 38.8 210.5 37.8 214 40.5 C217.5 39.8 221 42.2 221.5 45.5 C224 46.5 224.8 49.5 223 51.5 L199.5 51.5 C197 51.5 196 50 196 48 Z" fill="#fffaf0" opacity="0.82"/>
                </g>
              </g>

              <!-- NIGHT: Crescent Moon, Twinkling Stars & Drifting Golden Fireflies -->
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
                <circle class="firefly f1" cx="62" cy="74" r="2.3" fill="#fde047"/>
                <circle class="firefly f2" cx="152" cy="68" r="2.1" fill="#fef08a"/>
                <circle class="firefly f3" cx="212" cy="76" r="2.3" fill="#fde047"/>
              </g>

              <!-- Soft Misty Guilin-Style Karst Mountains -->
              <path class="karst-far" d="M-10 96 C15 62, 42 56, 62 76 C84 52, 114 48, 134 78 C158 58, 186 58, 212 80 C238 50, 272 54, 294 78 C308 66, 322 68, 330 82 L330 124 L-10 124 Z"/>
              <path class="karst-near" d="M-10 98 C24 72, 58 76, 86 88 C118 68, 152 72, 182 90 C216 70, 256 72, 288 88 C306 78, 322 82, 330 92 L330 124 L-10 124 Z"/>

              <!-- Layered Swaying Background Bamboo Stalks -->
              <g class="bamboo-sway-1" opacity="0.58">
                <line class="bamboo-bg-stalk" x1="28" y1="100" x2="24" y2="12" stroke-width="4.5" stroke-linecap="round"/>
                <line class="bamboo-bg-stalk" x1="40" y1="100" x2="43" y2="24" stroke-width="3.2" stroke-linecap="round"/>
                <line class="bamboo-bg-stalk" x1="112" y1="98" x2="109" y2="30" stroke-width="3" stroke-linecap="round"/>
              </g>
              <g class="bamboo-sway-2" opacity="0.55">
                <line class="bamboo-bg-stalk" x1="214" y1="98" x2="218" y2="26" stroke-width="3.2" stroke-linecap="round"/>
                <line class="bamboo-bg-stalk" x1="296" y1="100" x2="300" y2="10" stroke-width="5" stroke-linecap="round"/>
              </g>

              <!-- Rich Fresh Bamboo Cluster Anchored on the Right Side (rustles on arrival!) -->
              <g class="bamboo-cluster-right">
                <!-- Stalk 1 -->
                <line class="bamboo-fg-stalk" x1="274" y1="104" x2="278" y2="14" stroke-width="5.5" stroke-linecap="round"/>
                <line class="bamboo-fg-node" x1="272" y1="80" x2="279" y2="80" stroke-width="1.6"/>
                <line class="bamboo-fg-node" x1="273" y1="54" x2="280" y2="54" stroke-width="1.6"/>
                <line class="bamboo-fg-node" x1="274" y1="30" x2="281" y2="30" stroke-width="1.6"/>
                <!-- Stalk 2 -->
                <line class="bamboo-fg-stalk" x1="287" y1="104" x2="293" y2="24" stroke-width="4.5" stroke-linecap="round"/>
                <line class="bamboo-fg-node" x1="285" y1="74" x2="292" y2="74" stroke-width="1.5"/>
                <line class="bamboo-fg-node" x1="287" y1="48" x2="294" y2="48" stroke-width="1.5"/>
                <!-- Tender Shoot -->
                <path class="bamboo-fg-leaf" d="M264 102 Q266 86 270 80 Q272 90 271 102 Z"/>
                <!-- Fluttering Bamboo Leaves -->
                <path class="bamboo-fg-leaf" d="M276 54 Q260 48 254 56 Q264 60 276 54 Z"/>
                <path class="bamboo-fg-leaf" d="M277 44 Q264 34 256 38 Q265 46 277 44 Z"/>
                <path class="bamboo-fg-leaf" d="M289 48 Q304 42 310 49 Q300 54 289 48 Z"/>
                <path class="bamboo-fg-leaf" d="M278 30 Q264 22 256 26 Q266 34 278 30 Z"/>
              </g>

              <!-- Rolling Lush Mossy Ground Path & Cozy Left Sleeping Hollow -->
              <path class="ground-moss" d="M-10 96 Q80 91 160 95 T330 93 L330 124 L-10 124 Z"/>
              <ellipse class="ground-hollow" cx="70" cy="103" rx="38" ry="8.5"/>
              <path class="ground-path" d="M-10 106 Q90 102 168 105 T330 104 L330 124 L-10 124 Z"/>

              <!-- Tiny Clover & Pebbles -->
              <circle cx="126" cy="96" r="2.2" fill="#c8e6a0" opacity="0.85"/>
              <circle cx="130" cy="97" r="1.8" fill="#7bc950" opacity="0.85"/>
              <ellipse cx="182" cy="109" rx="5" ry="2" fill="#9c8a6b" opacity="0.55"/>
            </svg>

            <!-- High-DPI 60fps 2D Canvas for the Storybook Panda & Particles -->
            <canvas class="panda-canvas"></canvas>
          </span>

          <!-- Crisp Inner Bevel Rim -->
          <span class="panda-track-rim" aria-hidden="true"></span>
        </button>
      `;
    }

    /* ==========================================================================
       3. PROCEDURAL WEB AUDIO API SOUND ENGINE (ZERO EXTERNAL FILES)
       ========================================================================== */
    class PandaAudioEngine {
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

      /* Crisp hollow bamboo woodblock click on toggle press */
      playWoodblockClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(760, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.035);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }

      /* Plush rolling thump + soft bamboo leaf swish */
      playRollThump(pitchOffset = 0) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(135 + pitchOffset, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.06);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.068);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.072);

        // Soft leaf swish
        const bufSize = Math.floor(this.ctx.sampleRate * 0.055);
        const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buf;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1650;
        filter.Q.value = 1.3;
        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.04, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.ctx.destination);
        noise.start(now);
      }

      /* Crisp double bamboo crunch ("crunch-crunch!") */
      playBambooCrunch(double = true) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const offsets = double ? [0, 0.13] : [0];
        offsets.forEach((off, idx) => {
          const now = this.ctx.currentTime + off;
          // Woody snap
          const osc = this.ctx.createOscillator();
          const oGain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(idx === 0 ? 480 : 540, now);
          osc.frequency.exponentialRampToValueAtTime(160, now + 0.035);
          oGain.gain.setValueAtTime(0.09, now);
          oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
          osc.connect(oGain);
          oGain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.045);

          // Crisp filtered crunch noise burst
          const bufSize = Math.floor(this.ctx.sampleRate * 0.065);
          const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < bufSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.28));
          }
          const noise = this.ctx.createBufferSource();
          noise.buffer = buf;
          const filter = this.ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.value = idx === 0 ? 2400 : 2850;
          filter.Q.value = 1.6;
          const nGain = this.ctx.createGain();
          nGain.gain.setValueAtTime(0.11, now);
          nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
          noise.connect(filter);
          filter.connect(nGain);
          nGain.connect(this.ctx.destination);
          noise.start(now);
        });
      }

      /* Bright uplifting 3-note pentatonic arpeggio on arriving at Bamboo Feast */
      playFeastChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5 pentatonic
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.075;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.075, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.36);
        });
      }

      /* Warm soothing low pentatonic chord + soft sleepy sigh on Day Nap */
      playNapChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const notes = [392.0, 329.63, 261.63]; // G4 -> E4 -> C4
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.09;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.06, t + 0.025);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.45);
        });
      }
    }

    /* ==========================================================================
       4. HIGH-DPI 2D CANVAS STORYBOOK PANDA & PARTICLE ENGINE
       ========================================================================== */
    class PandaCanvasRenderer {
      constructor(buttonEl, isCompact = false) {
        this.btn = buttonEl;
        this.canvas = buttonEl.querySelector('.panda-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.bambooCluster = buttonEl.querySelector('.bamboo-cluster-right');
        this.isCompact = isCompact;

        this.isHovered = false;
        this.hoverPeek = 0;
        this.particles = [];
        this.sleepZs = [];
        this.nextZTimer = 0.5;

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

      triggerBambooRustle() {
        if (!this.bambooCluster) return;
        this.bambooCluster.classList.remove('is-rustling');
        void this.bambooCluster.offsetWidth;
        this.bambooCluster.classList.add('is-rustling');
      }

      spawnRollParticles(x, y, dir, isNight) {
        // Soft moss/dirt puffs
        for (let i = 0; i < 2; i++) {
          this.particles.push({
            type: 'dust',
            x: x - dir * 8 + (Math.random() - 0.5) * 8,
            y: y - 2,
            vx: -dir * (16 + Math.random() * 20),
            vy: -(12 + Math.random() * 14),
            r: 3 + Math.random() * 3,
            life: 0,
            maxLife: 0.45 + Math.random() * 0.2,
            color: isNight ? 'rgba(130, 196, 174, 0.45)' : 'rgba(222, 212, 186, 0.85)'
          });
        }
        // Spinning bamboo leaf or golden firefly
        if (Math.random() > 0.35) {
          this.particles.push({
            type: isNight && Math.random() > 0.5 ? 'sparkle' : 'leaf',
            x: x - dir * 6,
            y: y - 5,
            vx: -dir * (20 + Math.random() * 24),
            vy: -(24 + Math.random() * 20),
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 11,
            r: 4.5,
            life: 0,
            maxLife: 0.65 + Math.random() * 0.25,
            color: isNight ? '#fde047' : PANDA.bambooBright
          });
        }
      }

      spawnCrunchBurst(x, y, big = false) {
        const count = big ? 7 : 3;
        for (let i = 0; i < count; i++) {
          const isLeaf = i % 2 === 0;
          this.particles.push({
            type: isLeaf ? 'leaf' : 'sparkle',
            x: x + (Math.random() - 0.5) * 14,
            y: y + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * (big ? 58 : 34),
            vy: -(18 + Math.random() * (big ? 36 : 22)),
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 12,
            r: isLeaf ? 4.2 : 3.0,
            life: 0,
            maxLife: 0.55 + Math.random() * 0.25,
            color: isLeaf ? PANDA.bambooBright : PANDA.bambooNode
          });
        }
      }

      spawnTossedBamboo(x, y) {
        this.particles.push({
          type: 'stalk',
          x,
          y,
          vx: 26,
          vy: -42,
          rot: -0.3,
          vrot: 7.5,
          life: 0,
          maxLife: 0.72,
          color: PANDA.bambooMid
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
          if (p.type === 'leaf' || p.type === 'stalk') {
            p.vy += 65 * dt;
            p.rot += p.vrot * dt;
          } else {
            p.vx *= 0.94;
            p.vy *= 0.94;
          }
        }

        // Smooth hover peek
        const targetPeek = this.isHovered ? 1 : 0;
        this.hoverPeek += (targetPeek - this.hoverPeek) * Math.min(1, dt * 9);

        // Floating 'z Z' sleep letters in Day Mode
        if (sim.state === 'SLEEPING_DAY' && !this.isCompact && this.hoverPeek < 0.35) {
          this.nextZTimer -= dt;
          if (this.nextZTimer <= 0) {
            this.nextZTimer = 1.0;
            this.sleepZs.push({
              x: LEFT_X + 18 + (Math.random() - 0.5) * 6,
              y: GROUND_Y - 30,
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
          z.x += 6.5 * dt;
          z.y -= 13 * dt;
        }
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
            ctx.arc(p.x, p.y, p.r * (0.65 + t * 0.75), 0, Math.PI * 2);
            ctx.fill();
          } else if (p.type === 'leaf') {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r * 1.15, p.r * 0.45, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.type === 'sparkle') {
            const s = p.r * (0.7 + Math.sin(t * Math.PI) * 0.5);
            ctx.translate(p.x, p.y);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.quadraticCurveTo(0, 0, s, 0);
            ctx.quadraticCurveTo(0, 0, 0, s);
            ctx.quadraticCurveTo(0, 0, -s, 0);
            ctx.quadraticCurveTo(0, 0, 0, -s);
            ctx.fill();
          } else if (p.type === 'stalk') {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.strokeStyle = PANDA.bambooMid;
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-8, 0);
            ctx.lineTo(8, 0);
            ctx.stroke();
          }
          ctx.restore();
        }

        for (const z of this.sleepZs) {
          const t = z.life / z.maxLife;
          ctx.save();
          ctx.globalAlpha = clamp(Math.sin(t * Math.PI) * 0.85, 0, 1);
          ctx.fillStyle = '#2d5236';
          ctx.font = `800 ${z.size}px 'SF Pro Rounded', sans-serif`;
          ctx.fillText(z.char, z.x, z.y);
          ctx.restore();
        }
      }

      /* Ground Contact Shadow */
      drawShadow(ctx, x, rx, liftY, isNight) {
        const s = clamp(1 - liftY / 35, 0.55, 1);
        ctx.save();
        ctx.fillStyle = isNight ? 'rgba(4, 12, 16, 0.44)' : 'rgba(34, 62, 38, 0.22)';
        ctx.beginPath();
        ctx.ellipse(x, GROUND_Y + 1.5, rx * s, 5 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      /* ======================================================================
         POSE A: COZY SLEEPING PANDA (DAY MODE, x = 70)
         ====================================================================== */
      drawSleepingPanda(ctx, x, t, tuckAmt) {
        const breathe = Math.sin(t * 2.0) * 0.032;
        const peek = this.hoverPeek;
        const sniff = peek > 0.2 ? Math.sin(t * 16) * 0.9 * peek : 0;
        const earWiggle = peek > 0.1 ? Math.sin(t * 12) * 0.14 * peek : 0;

        this.drawShadow(ctx, x, lerp(30, 22, tuckAmt), 0, false);

        ctx.save();
        ctx.translate(x, GROUND_Y);
        // Smooth morph-tuck compression into dumpling ball
        const sx = lerp(1 + breathe * 0.7, 0.86, tuckAmt);
        const sy = lerp(1 - breathe, 1.06, tuckAmt);
        ctx.scale(sx, sy);

        // 1. Plump Curled Cream Body
        ctx.fillStyle = PANDA.fur;
        ctx.beginPath();
        ctx.ellipse(-2, -16, 26, 17, 0, 0, Math.PI * 2);
        ctx.fill();

        // Soft warm underside shadow
        ctx.fillStyle = PANDA.furShade;
        ctx.beginPath();
        ctx.ellipse(-2, -5, 22, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // 2. Velvety Charcoal Shoulder/Back Band & Curled Rump
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(-18, -14, 11, 13, 0.25, 0, Math.PI * 2);
        ctx.fill();

        // Curled Rear Paw with Soft Pink Pad peeking out
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(-21, -5, 7.5, 5.5, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = PANDA.pawPad;
        ctx.beginPath();
        ctx.ellipse(-21.5, -4.5, 3.2, 2.2, -0.15, 0, Math.PI * 2);
        ctx.fill();

        // Resting Charcoal Front Arm wrapped snugly
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(2, -10, 12, 6.2, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // 3. Round Panda Head resting comfortably forward
        ctx.save();
        ctx.translate(12, -16 - peek * 2.5);
        ctx.rotate(0.1 - peek * 0.14);

        // Round Charcoal Ears
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.arc(-9, -12, 6, 0, Math.PI * 2);
        ctx.arc(8, -12, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = PANDA.inkHi;
        ctx.beginPath();
        ctx.arc(-9.5, -13, 2.2, 0, Math.PI * 2);
        ctx.arc(7.5, -13, 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Head Sphere
        ctx.fillStyle = PANDA.fur;
        ctx.beginPath();
        ctx.ellipse(0, 0, 15.5, 13.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Tiny Bright Green Bamboo Leaf resting on top of head!
        ctx.save();
        ctx.translate(-1, -13.5);
        ctx.rotate(-0.2 + Math.sin(t * 2.0) * 0.08 + earWiggle * 1.4);
        ctx.fillStyle = PANDA.bambooBright;
        ctx.beginPath();
        ctx.ellipse(4, -1, 6.5, 2.6, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PANDA.bambooDark;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-1, 0);
        ctx.lineTo(8, -2);
        ctx.stroke();
        ctx.restore();

        // Iconic Dark Eye Patches
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(-4.5, 0.5, 4.4, 3.4, -0.25, 0, Math.PI * 2);
        ctx.ellipse(6.5, 0.5, 4.4, 3.4, 0.25, 0, Math.PI * 2);
        ctx.fill();

        // Rosy Cheek Blush
        ctx.fillStyle = PANDA.blush;
        ctx.globalAlpha = 0.52;
        ctx.beginPath();
        ctx.ellipse(-9, 4.5, 3, 1.8, 0, 0, Math.PI * 2);
        ctx.ellipse(10.5, 4.5, 3, 1.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // Closed Happy Sleeping Eyes (Right eye peeks half-open toward bamboo on hover!)
        ctx.strokeStyle = PANDA.fur;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(-4.5, 0.2, 2.2, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        if (peek > 0.25) {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(7.2, 0.5, 2.0 * peek, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = PANDA.ink;
          ctx.beginPath();
          ctx.arc(7.8, 0.5, 1.0 * peek, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(6.5, 0.2, 2.2, 0.15 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();
        }

        // Cute Little Sniffing Nose
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(1.5, 3.2 + sniff * 0.5, 2.5, 1.7, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
        ctx.restore();
      }

      /* ======================================================================
         POSE B: PLUMP COHESIVE ROLLING PANDA DUMPLING BALL
         ====================================================================== */
      drawRollingPandaBall(ctx, x, angle, speedRatio, isNight) {
        const bounce = Math.abs(Math.sin(angle * 2)) * 3.8;
        const stretch = clamp(speedRatio * 0.08, 0, 0.08);

        this.drawShadow(ctx, x, ROLL_RADIUS + 3, bounce, isNight);

        ctx.save();
        ctx.translate(x, GROUND_Y - ROLL_RADIUS - bounce);
        // Subtle speed-linked plush squash-and-stretch
        ctx.scale(1 + stretch, 1 - stretch * 0.8);
        ctx.rotate(angle);

        // 1. Peeking Round Ears rotating seamlessly with the dumpling ball
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.arc(-11, -20, 6.2, 0, Math.PI * 2);
        ctx.arc(11, -20, 6.2, 0, Math.PI * 2);
        ctx.fill();

        // 2. Main Cohesive Panda Dumpling Ball
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, ROLL_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = PANDA.fur;
        ctx.fill();
        ctx.clip();

        // Wrapping Charcoal Shoulder Band across ball
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(0, -1, ROLL_RADIUS + 4, 8.5, 0.15, 0, Math.PI * 2);
        ctx.fill();

        // Charcoal Rump / Tucked Legs Arc at bottom
        ctx.beginPath();
        ctx.arc(0, 22, 16, 0, Math.PI * 2);
        ctx.fill();

        // Cute Curled Paws with Pink Pads tucked against belly
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(-10, 10, 6.5, 5, -0.4, 0, Math.PI * 2);
        ctx.ellipse(10, 10, 6.5, 5, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = PANDA.pawPad;
        ctx.beginPath();
        ctx.arc(-10, 10.5, 2.2, 0, Math.PI * 2);
        ctx.arc(10, 10.5, 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Subtle Painterly Soft Shading on Ball
        const ballGrad = ctx.createRadialGradient(-7, -8, 3, 0, 0, ROLL_RADIUS);
        ballGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
        ballGrad.addColorStop(0.75, 'rgba(0,0,0,0)');
        ballGrad.addColorStop(1, 'rgba(28,36,42,0.22)');
        ctx.fillStyle = ballGrad;
        ctx.fillRect(-ROLL_RADIUS, -ROLL_RADIUS, ROLL_RADIUS * 2, ROLL_RADIUS * 2);
        ctx.restore();

        ctx.restore();
      }

      /* ======================================================================
         POSE C: SEATED BAMBOO FEAST PANDA (NIGHT MODE, x = 248)
         ====================================================================== */
      drawMunchingPanda(ctx, x, t, sim, tuckAmt) {
        const chompWave = Math.sin(t * 7.5);
        const bigMunch = sim.munchBurstProgress > 0 ? Math.sin(sim.munchBurstProgress * Math.PI) : 0;
        const happyBounce = bigMunch * 5.5;
        const chewScale = 1 + Math.max(0, chompWave) * 0.045 + bigMunch * 0.06;

        this.drawShadow(ctx, x, lerp(27, 22, tuckAmt), happyBounce, true);

        ctx.save();
        ctx.translate(x, GROUND_Y - happyBounce);
        const sx = lerp(1, 0.88, tuckAmt);
        const sy = lerp(1, 0.86, tuckAmt);
        ctx.scale(sx, sy);

        // 1. Chubby Seated Cream Body
        ctx.fillStyle = PANDA.fur;
        ctx.beginPath();
        ctx.ellipse(0, -18, 21, 18.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Soft warm belly shade
        ctx.fillStyle = PANDA.furShade;
        ctx.beginPath();
        ctx.ellipse(0, -6, 17, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // 2. Velvety Charcoal Shoulder Saddle
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(0, -28, 19.5, 8.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // 3. Cute Tucked Hind Legs Showing Soft Pink Paw Pads
        [-13, 13].forEach((lx) => {
          const sign = lx < 0 ? -1 : 1;
          ctx.fillStyle = PANDA.ink;
          ctx.beginPath();
          ctx.ellipse(lx, -6, 8, 6.5, sign * 0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = PANDA.pawPad;
          ctx.beginPath();
          ctx.ellipse(lx + sign * 0.5, -5.5, 3.6, 2.6, sign * 0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(lx - 2, -8.2, 1.1, 0, Math.PI * 2);
          ctx.arc(lx + 0.5, -8.8, 1.1, 0, Math.PI * 2);
          ctx.arc(lx + 2.8, -8.0, 1.1, 0, Math.PI * 2);
          ctx.fill();
        });

        // 4. Round Panda Head (3/4 view, cheeks puff with chomping!)
        ctx.save();
        ctx.translate(0, -40 + Math.abs(chompWave) * 1.1);

        // Perky Round Charcoal Ears
        const earPerk = bigMunch * 0.16 + Math.max(0, chompWave) * 0.05;
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.arc(-13, -12 - earPerk * 8, 6.4, 0, Math.PI * 2);
        ctx.arc(13, -12 - earPerk * 8, 6.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = PANDA.inkHi;
        ctx.beginPath();
        ctx.arc(-13.5, -13 - earPerk * 8, 2.2, 0, Math.PI * 2);
        ctx.arc(12.5, -13 - earPerk * 8, 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Head Sphere with chubby chewing cheeks
        ctx.fillStyle = PANDA.fur;
        ctx.beginPath();
        ctx.ellipse(0, 0, 16.5 * chewScale, 14.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Iconic Charcoal Eye Patches
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(-6.5, -0.5, 4.8, 3.8, -0.22, 0, Math.PI * 2);
        ctx.ellipse(6.5, -0.5, 4.8, 3.8, 0.22, 0, Math.PI * 2);
        ctx.fill();

        // Cozy Rosy Cheeks
        ctx.fillStyle = PANDA.blush;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.ellipse(-11.5, 4.2, 3.4, 2.0, 0, 0, Math.PI * 2);
        ctx.ellipse(11.5, 4.2, 3.4, 2.0, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // Expressive Eyes: Joyful ^ ^ on Hover/Munch!, Blinking, or Cursor-Tracking Glossy Pupils
        if (bigMunch > 0.15 || this.isHovered) {
          ctx.strokeStyle = PANDA.fur;
          ctx.lineWidth = 1.9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(-6.5, 0.2, 2.5, 1.15 * Math.PI, 1.85 * Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(6.5, 0.2, 2.5, 1.15 * Math.PI, 1.85 * Math.PI);
          ctx.stroke();
        } else if (sim.isBlinking) {
          ctx.strokeStyle = PANDA.fur;
          ctx.lineWidth = 1.7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-9, -0.5); ctx.lineTo(-4, -0.5);
          ctx.moveTo(4, -0.5); ctx.lineTo(9, -0.5);
          ctx.stroke();
        } else {
          // Live mouse-cursor eye tracking
          const rect = this.btn.getBoundingClientRect();
          const eyeScreenX = rect.left + rect.width * (RIGHT_X / LOGICAL_W);
          const eyeScreenY = rect.top + rect.height * 0.45;
          const dx = sim.pointerX - eyeScreenX;
          const dy = sim.pointerY - eyeScreenY;
          const angle = Math.atan2(dy, dx);
          const dist = Math.min(Math.hypot(dx, dy) / 75, 1);
          const px = Math.cos(angle) * dist * 1.1;
          const py = Math.sin(angle) * dist * 0.9;

          [-6.5, 6.5].forEach((ex) => {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(ex + px, -0.8 + py, 2.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = PANDA.ink;
            ctx.beginPath();
            ctx.arc(ex + px * 1.25, -0.8 + py * 1.25, 1.05, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(ex + px * 0.6 - 0.7, -1.6 + py * 0.6, 0.65, 0, Math.PI * 2);
            ctx.fill();
          });
        }

        // Cute Little Nose & Chomping Mouth
        ctx.fillStyle = PANDA.ink;
        ctx.beginPath();
        ctx.ellipse(0, 2.8, 2.6, 1.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PANDA.ink;
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(-1.8, 4.6, 2, 0.1 * Math.PI, 0.85 * Math.PI);
        ctx.arc(1.8, 4.6, 2, 0.15 * Math.PI, 0.9 * Math.PI);
        ctx.stroke();

        ctx.restore();

        // 5. Crisp Segmented Green Bamboo Stalk Cradled in Both Paws
        if (tuckAmt < 0.35) {
          const lift = Math.max(0, chompWave) * 2.2 + bigMunch * 3;
          ctx.save();
          ctx.translate(-3, -24 - lift);
          ctx.rotate(-0.32 + chompWave * 0.05);

          // Segmented Bamboo Stalk
          ctx.strokeStyle = PANDA.bambooMid;
          ctx.lineWidth = 5.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-18, 6);
          ctx.lineTo(14, -8);
          ctx.stroke();

          // Crisp Bamboo Nodes
          ctx.strokeStyle = PANDA.bambooNode;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(-8, 0); ctx.lineTo(-6, 4);
          ctx.moveTo(3, -5); ctx.lineTo(5, -1);
          ctx.stroke();

          // Fresh Green Bamboo Leaves
          ctx.fillStyle = PANDA.bambooBright;
          ctx.beginPath();
          ctx.ellipse(-18, 2, 6.5, 2.6, -0.5, 0, Math.PI * 2);
          ctx.ellipse(-14, 9, 5.5, 2.2, 0.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // 6. Both Velvety Charcoal Arms Cradling the Bamboo Stalk
          ctx.fillStyle = PANDA.ink;
          ctx.beginPath();
          ctx.ellipse(-12, -23 - lift * 0.7, 7.2, 5.2, 0.45, 0, Math.PI * 2);
          ctx.ellipse(9, -22 - lift * 0.7, 7.2, 5.2, -0.45, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      render(sim) {
        const ctx = this.ctx;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.scale(this.scaleX, this.scaleY);

        this.drawParticles(ctx);

        if (sim.state === 'SLEEPING_DAY') {
          this.drawSleepingPanda(ctx, LEFT_X, sim.time, 0);
        } else if (sim.state === 'MUNCHING_NIGHT') {
          this.drawMunchingPanda(ctx, RIGHT_X, sim.time, sim, 0);
        } else if (sim.state === 'TUCKING' || sim.state === 'UNCURLING') {
          const t = smoothstep(sim.tuckFactor);
          if (t < 0.55) {
            if (sim.tuckOrigin === 'day') {
              this.drawSleepingPanda(ctx, sim.x, sim.time, t / 0.55);
            } else {
              this.drawMunchingPanda(ctx, sim.x, sim.time, sim, t / 0.55);
            }
          } else {
            this.drawRollingPandaBall(ctx, sim.x, sim.rollAngle, 0.2, sim.targetNight);
          }
        } else if (sim.state === 'ROLLING') {
          this.drawRollingPandaBall(ctx, sim.x, sim.rollAngle, sim.rollSpeedRatio, sim.targetNight);
        }

        ctx.restore();
      }
    }

    /* ==========================================================================
       5. INTERRUPTION-SAFE STATE MACHINE & 60FPS ANIMATION LOOP
       ========================================================================== */
    const audio = new PandaAudioEngine();

    document.getElementById('heroToggleMount').innerHTML = createPandaToggleMarkup('panda-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createPandaToggleMarkup('panda-mini', true);

    const allToggleEls = Array.from(document.querySelectorAll('.panda-toggle'));
    const renderers = allToggleEls.map((el) => new PandaCanvasRenderer(el, el.classList.contains('panda-toggle--compact')));

    const statusPill = document.getElementById('statusPill');
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const rootStyle = document.documentElement.style;

    const sim = {
      targetNight: false,
      state: 'SLEEPING_DAY', // 'SLEEPING_DAY' | 'TUCKING' | 'ROLLING' | 'UNCURLING' | 'MUNCHING_NIGHT'
      tuckOrigin: 'day',     // 'day' | 'night'
      tuckFactor: 0,         // 0 = uncurled, 1 = full dumpling ball
      x: LEFT_X,
      rollAngle: 0,
      rollDir: 1,
      rollSpeedRatio: 0,
      distSinceThump: 0,
      speedMult: 1,
      soundOn: true,
      time: 0,
      pointerX: window.innerWidth / 2,
      pointerY: window.innerHeight / 2,
      isBlinking: false,
      munchBurstProgress: 0,
      idleCrunchTimer: 1.6
    };

    function updateUIState() {
      document.body.classList.toggle('night', sim.targetNight);
      allToggleEls.forEach((btn) => {
        btn.classList.toggle('is-night', sim.targetNight);
        btn.setAttribute('aria-checked', String(sim.targetNight));
      });

      const isMoving = sim.state === 'TUCKING' || sim.state === 'ROLLING' || sim.state === 'UNCURLING';
      statusPill.classList.toggle('is-rolling', isMoving);

      if (isMoving) {
        statusText.textContent = sim.targetNight ? 'Rolling for Bamboo →' : 'Rolling Home ←';
      } else {
        statusText.textContent = sim.targetNight ? 'Bamboo Feast · Night' : 'Cozy Nap · Day';
      }
      previewBadge.textContent = sim.targetNight ? 'Lantern Sanctuary' : 'Sunlit Valley';
    }

    function setNightMode(nextNight) {
      if (sim.targetNight === nextNight && (sim.state === 'SLEEPING_DAY' || sim.state === 'MUNCHING_NIGHT')) return;

      sim.targetNight = nextNight;
      sim.rollDir = nextNight ? 1 : -1;
      audio.playWoodblockClick();

      if (prefersReducedMotion) {
        sim.x = nextNight ? RIGHT_X : LEFT_X;
        sim.tuckFactor = 0;
        sim.state = nextNight ? 'MUNCHING_NIGHT' : 'SLEEPING_DAY';
        updateUIState();
        if (nextNight) audio.playFeastChime();
        else audio.playNapChime();
        return;
      }

      // Interruption-safe transitions!
      if (sim.state === 'SLEEPING_DAY') {
        sim.tuckOrigin = 'day';
        sim.tuckFactor = 0;
        sim.state = 'TUCKING';
      } else if (sim.state === 'MUNCHING_NIGHT') {
        sim.tuckOrigin = 'night';
        sim.tuckFactor = 0;
        sim.state = 'TUCKING';
        renderers.forEach((r) => r.spawnTossedBamboo(RIGHT_X - 8, GROUND_Y - 26));
      } else if (sim.state === 'UNCURLING') {
        sim.state = 'TUCKING';
      } else if (sim.state === 'ROLLING') {
        // Seamlessly reverses direction from exact current x & rollAngle!
      }

      updateUIState();
    }

    /* Action Button: 🎋 Munch! */
    function triggerMunchAction() {
      if (sim.state === 'MUNCHING_NIGHT') {
        sim.munchBurstProgress = 0.001;
        audio.playBambooCrunch(true);
        renderers.forEach((r) => {
          r.spawnCrunchBurst(RIGHT_X - 8, GROUND_Y - 34, true);
          r.triggerBambooRustle();
        });
      } else if (sim.state === 'SLEEPING_DAY') {
        // Wake the panda and roll it right over to grab bamboo!
        setNightMode(true);
      }
    }

    // Bind Toggle & Hover Listeners
    allToggleEls.forEach((btn, idx) => {
      btn.addEventListener('click', () => setNightMode(!sim.targetNight));

      btn.addEventListener('pointerenter', () => {
        renderers[idx].isHovered = true;
        if (sim.state === 'MUNCHING_NIGHT' && sim.munchBurstProgress === 0) {
          sim.munchBurstProgress = 0.001;
          audio.playBambooCrunch(true);
          renderers.forEach((r) => r.spawnCrunchBurst(RIGHT_X - 8, GROUND_Y - 34, true));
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

    // Natural randomized blinking during Bamboo Feast
    function scheduleBlink() {
      setTimeout(() => {
        if (sim.state === 'MUNCHING_NIGHT') {
          sim.isBlinking = true;
          setTimeout(() => { sim.isBlinking = false; }, 135);
        }
        scheduleBlink();
      }, 2400 + Math.random() * 3400);
    }
    scheduleBlink();

    // Main 60fps Animation Loop
    let lastTs = performance.now();
    function tick(now) {
      const rawDt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const dt = rawDt / sim.speedMult;
      sim.time += dt;

      const tuckSpeed = 5.2;  // ~0.19s smooth morph-tuck
      const maxRollSpeed = 245; // logical px/sec

      if (sim.state === 'TUCKING') {
        sim.tuckFactor += dt * tuckSpeed;
        if (sim.tuckFactor >= 1) {
          sim.tuckFactor = 1;
          sim.state = 'ROLLING';
          sim.distSinceThump = 0;
        }
      } else if (sim.state === 'ROLLING') {
        const targetX = sim.targetNight ? RIGHT_X : LEFT_X;
        const dist = targetX - sim.x;
        const dir = dist >= 0 ? 1 : -1;
        sim.rollDir = dir;

        // Smooth ease-in/out roll speed
        const absDist = Math.abs(dist);
        const speedFactor = clamp(absDist / 38, 0.32, 1);
        const stepX = dir * maxRollSpeed * speedFactor * dt;

        if (Math.abs(stepX) >= absDist) {
          sim.x = targetX;
          sim.rollAngle += dist / ROLL_RADIUS;
          sim.tuckOrigin = sim.targetNight ? 'night' : 'day';
          sim.state = 'UNCURLING';
          sim.rollSpeedRatio = 0;
          if (sim.targetNight) {
            renderers.forEach((r) => r.triggerBambooRustle());
          }
        } else {
          sim.x += stepX;
          // True rolling kinematics: rotation += dx / radius
          sim.rollAngle += stepX / ROLL_RADIUS;
          sim.rollSpeedRatio = speedFactor;

          // Distance-paced rolling thumps & dust/leaf particles (scales cleanly with Slow-Mo!)
          sim.distSinceThump += Math.abs(stepX);
          if (sim.distSinceThump >= 44) {
            sim.distSinceThump = 0;
            audio.playRollThump((Math.random() - 0.5) * 20);
            renderers.forEach((r) => r.spawnRollParticles(sim.x, GROUND_Y, dir, sim.targetNight));
          }
        }
      } else if (sim.state === 'UNCURLING') {
        sim.tuckFactor -= dt * tuckSpeed;
        if (sim.tuckFactor <= 0) {
          sim.tuckFactor = 0;
          sim.state = sim.targetNight ? 'MUNCHING_NIGHT' : 'SLEEPING_DAY';
          updateUIState();
          if (sim.targetNight) {
            sim.munchBurstProgress = 0.001;
            audio.playFeastChime();
            audio.playBambooCrunch(true);
            renderers.forEach((r) => r.spawnCrunchBurst(RIGHT_X - 8, GROUND_Y - 34, true));
          } else {
            audio.playNapChime();
          }
        }
      } else if (sim.state === 'MUNCHING_NIGHT') {
        // Periodic tiny crumb sparkles during idle rhythmic chomping
        sim.idleCrunchTimer -= dt;
        if (sim.idleCrunchTimer <= 0) {
          sim.idleCrunchTimer = 1.8 + Math.random() * 1.2;
          renderers.forEach((r) => r.spawnCrunchBurst(RIGHT_X - 8, GROUND_Y - 32, false));
        }
      }

      if (sim.munchBurstProgress > 0) {
        sim.munchBurstProgress += dt / 0.52;
        if (sim.munchBurstProgress >= 1) sim.munchBurstProgress = 0;
      }

      renderers.forEach((r) => {
        r.updateParticles(dt, sim);
        r.render(sim);
      });

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    /* ==========================================================================
       6. CONTROL BAR & PREFERENCES INTERACTIONS
       ========================================================================== */
    const btnSound = document.getElementById('btnSound');
    const labelSound = document.getElementById('labelSound');
    const switchAudio = document.getElementById('switchAudio');

    function syncAudio(nextOn) {
      sim.soundOn = nextOn;
      audio.enabled = nextOn;
      btnSound.classList.toggle('is-active', nextOn);
      btnSound.setAttribute('aria-pressed', String(nextOn));
      switchAudio.setAttribute('aria-checked', String(nextOn));
      labelSound.textContent = nextOn ? '🔊 Sound ON' : '🔇 Sound OFF';
    }

    btnSound.addEventListener('click', () => syncAudio(!sim.soundOn));
    switchAudio.addEventListener('click', () => syncAudio(!sim.soundOn));
    document.getElementById('btnMunch').addEventListener('click', triggerMunchAction);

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