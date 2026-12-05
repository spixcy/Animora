/* ==========================================================================
       1. REUSABLE 2D DUCK TOGGLE SVG TEMPLATE BUILDER
       Unique SVG IDs per instance so Hero & Compact toggles never conflict
       ========================================================================== */
    function createDuckToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'duck-toggle--compact' : '';
      return `
        <button
          type="button"
          class="duck-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Day and Night Pond Mode"
          data-uid="${uid}"
        >
          <!-- Clipped Scenic 2D Pond Track -->
          <span class="duck-track-clip" aria-hidden="true">
            <svg class="duck-track-svg" viewBox="0 0 262 118" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#78cbf0"/>
                  <stop offset="65%" stop-color="#c3eaf8"/>
                  <stop offset="100%" stop-color="#fff0d4"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0b152c"/>
                  <stop offset="60%" stop-color="#14294a"/>
                  <stop offset="100%" stop-color="#1d3e5e"/>
                </linearGradient>
                <linearGradient id="${uid}-water-day" x1="0" y1="74" x2="0" y2="118" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#65cfe3"/>
                  <stop offset="100%" stop-color="#35a6c7"/>
                </linearGradient>
                <linearGradient id="${uid}-water-night" x1="0" y1="74" x2="0" y2="118" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#194563"/>
                  <stop offset="100%" stop-color="#0c263d"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe78f" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#ffd05c" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#daf0ff" stop-opacity="0.45"/>
                  <stop offset="100%" stop-color="#78c4f5" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day & Night Sky Layers -->
              <rect width="262" height="118" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="262" height="118" fill="url(#${uid}-sky-night)"/>

              <!-- DAY CELESTIAL: Sun & Puffy Clouds -->
              <g class="sun-group">
                <circle cx="204" cy="40" r="30" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f4b63c" stroke-width="2.8" stroke-linecap="round">
                  <line x1="204" y1="16" x2="204" y2="21"/>
                  <line x1="204" y1="59" x2="204" y2="64"/>
                  <line x1="180" y1="40" x2="185" y2="40"/>
                  <line x1="223" y1="40" x2="228" y2="40"/>
                  <line x1="187" y1="23" x2="191" y2="27"/>
                  <line x1="217" y1="53" x2="221" y2="57"/>
                  <line x1="221" y1="23" x2="217" y2="27"/>
                  <line x1="191" y1="53" x2="187" y2="57"/>
                </g>
                <circle cx="204" cy="40" r="13.5" fill="#ffd966" stroke="#4c3d34" stroke-width="2.2"/>
                <circle cx="200" cy="36" r="3" fill="#fff7d4" opacity="0.85"/>
              </g>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M124 34 C124 29 128.5 25.5 133.5 26.2 C135.5 21 142.5 19.5 147 23 C151.5 21.8 156.5 25 157 29.5 C160.5 30.5 162 34.5 159.5 37.2 C158 38.5 155.5 39 153 39 L128.5 39 C125.5 39 124 36.8 124 34 Z" fill="#fffef9" opacity="0.93"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M158 62 C158 58 161.5 55.2 165.5 55.8 C167.2 51.8 173 50.8 176.5 53.8 C180 53 183.5 55.5 184 59 C186.8 60 187.5 63.5 185.5 65.5 L161.5 65.5 C159 65.5 158 64 158 62 Z" fill="#fffaf0" opacity="0.85"/>
                </g>
              </g>

              <!-- NIGHT CELESTIAL: Crescent Moon, Twinkling Stars & Fireflies -->
              <g class="moon-group">
                <circle cx="58" cy="38" r="27" fill="url(#${uid}-moon-glow)"/>
                <path d="M64 23 C54 23.5 47 32 48 42 C49 52 58 58.5 67.5 56.5 C61.2 53.6 57.4 47 58.2 39.8 C59 32.6 63.6 27 69.8 24.8 C68 23.5 66 22.9 64 23 Z" fill="#fff3c4" stroke="#2c4a6e" stroke-width="2" stroke-linejoin="round"/>
              </g>

              <g class="stars-night" fill="#fff8d6">
                <path class="star-twinkle s1" d="M106 22 L108 27 L113 29 L108 31 L106 36 L104 31 L99 29 L104 27 Z"/>
                <path class="star-twinkle s2" d="M136 40 L137.5 43.5 L141 45 L137.5 46.5 L136 50 L134.5 46.5 L131 45 L134.5 43.5 Z"/>
                <circle class="star-twinkle s3" cx="92" cy="54" r="2"/>
                <circle class="star-twinkle s4" cx="126" cy="20" r="1.7"/>
                <circle class="star-twinkle s2" cx="42" cy="60" r="1.5"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="34" cy="70" r="2.3" fill="#fde047"/>
                <circle class="firefly f2" cx="112" cy="68" r="2" fill="#fef08a"/>
                <circle class="firefly f3" cx="232" cy="64" r="2.1" fill="#fde047"/>
              </g>

              <!-- SWAYING CATTAILS / REEDS AT POND EDGES -->
              <g class="reed-sway-l">
                <path class="reed-stem" d="M20 92 Q18 68 14 48" stroke-width="2.5" stroke-linecap="round"/>
                <path class="reed-stem" d="M27 94 Q28 74 32 58" stroke-width="2.2" stroke-linecap="round"/>
                <rect class="reed-head" x="11" y="42" width="6.5" height="15" rx="3.2" transform="rotate(-10 14 49)" stroke-width="1.8"/>
              </g>
              <g class="reed-sway-r">
                <path class="reed-stem" d="M244 92 Q246 68 249 48" stroke-width="2.5" stroke-linecap="round"/>
                <path class="reed-stem" d="M236 94 Q234 74 230 60" stroke-width="2.2" stroke-linecap="round"/>
                <rect class="reed-head" x="245" y="42" width="6.5" height="15" rx="3.2" transform="rotate(8 248 49)" stroke-width="1.8"/>
              </g>

              <!-- BACK WATER WAVE LAYER -->
              <g class="wave-back">
                <path d="M-20 82 Q15 76 50 82 T120 82 T190 82 T260 82 T300 82 L300 120 L-20 120 Z" fill="url(#${uid}-water-day)" opacity="0.72"/>
                <path class="water-night-layer" d="M-20 82 Q15 76 50 82 T120 82 T190 82 T260 82 T300 82 L300 120 L-20 120 Z" fill="url(#${uid}-water-night)" opacity="0.82"/>
              </g>

              <!-- FLOATING LILY PAD & BLOOMING PINK LOTUS -->
              <g class="lily-group">
                <path class="lily-pad" d="M126 89 C126 83.5 134 80.5 143 81 C152 81.5 159 84.5 159 89 C159 93.5 151 96 142 96 C135 96 129 93.8 126 90.8 L135 89 Z" stroke-width="1.8" stroke-linejoin="round"/>
                <g class="lotus-flower">
                  <path d="M142 87 C136 84 134 78 139 76 C140.5 79 141.5 83 142 87 Z" fill="#f9a8d4" stroke="#4c3d34" stroke-width="1.4"/>
                  <path d="M142 87 C148 84 150 78 145 76 C143.5 79 142.5 83 142 87 Z" fill="#f9a8d4" stroke="#4c3d34" stroke-width="1.4"/>
                  <path d="M142 87 C139 81 139.5 74 142 72.5 C144.5 74 145 81 142 87 Z" fill="#fbcfe8" stroke="#4c3d34" stroke-width="1.4"/>
                </g>
              </g>

              <!-- FRONT WATER WAVE LAYER -->
              <g class="wave-front">
                <path d="M-20 92 Q22 86 64 92 T148 92 T232 92 T300 92 L300 122 L-20 122 Z" fill="url(#${uid}-water-day)"/>
                <path class="water-night-layer" d="M-20 92 Q22 86 64 92 T148 92 T232 92 T300 92 L300 122 L-20 122 Z" fill="url(#${uid}-water-night)"/>
                <!-- Shimmering Moonbeam Reflection in Night Mode -->
                <g class="moon-reflection" fill="#bae6fd" opacity="0.45">
                  <rect x="44" y="96" width="28" height="3" rx="1.5"/>
                  <rect x="49" y="102" width="18" height="2.5" rx="1.25" opacity="0.7"/>
                  <rect x="53" y="107" width="10" height="2" rx="1" opacity="0.5"/>
                </g>
              </g>
            </svg>
          </span>

          <!-- Inner Tactile Rim Highlight -->
          <span class="duck-track-rim" aria-hidden="true"></span>

          <!-- Water Splash & Ripple Particle Layer -->
          <span class="particle-layer" aria-hidden="true"></span>

          <!-- Sliding 2D Duck Thumb -->
          <span class="duck-thumb-track" aria-hidden="true">
            <span class="duck-thumb-body">
              <!-- Floating Sleep 'z Z' (Night Mode) -->
              <span class="sleep-zzz">
                <span class="z-char z1">z</span>
                <span class="z-char z2">Z</span>
                <span class="z-char z3">z</span>
              </span>

              <!-- Custom Hand-Crafted 2D Storybook Duck SVG -->
              <svg class="duck-char-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- Subtle Water Ripple Line Underneath Duck -->
                <ellipse cx="49" cy="83" rx="28" ry="5.5" fill="rgba(255,255,255,0.34)"/>
                <path d="M24 83 Q36 87 49 84 T74 83" stroke="rgba(255,255,255,0.72)" stroke-width="2" stroke-linecap="round"/>

                <g class="duck-whole">
                  <!-- Upturned Little Tail Feathers -->
                  <path class="duck-tail" d="M24 62 C14 58 12 49 17 47 C19 52 23 53 27 54 Z" fill="#f7cf54" stroke="#4c3d34" stroke-width="2.6" stroke-linejoin="round"/>

                  <!-- Plump Floating Duck Body -->
                  <path d="M21 63 C21 52 31 48 48 48 C65 48 75 55 75 66 C75 76 65 82 48 82 C30 82 21 75 21 63 Z" fill="#ffe175" stroke="#4c3d34" stroke-width="2.7"/>

                  <!-- Soft Warm Underbelly Shading -->
                  <path d="M25 69 C28 77 37 80.5 48 80.5 C61 80.5 70 76 72.5 69 C66 73 57 74.5 48 74.5 C38 74.5 30 72.5 25 69 Z" fill="#f5c342" opacity="0.72"/>

                  <!-- Layered Tucked Wing (Flaps during transition) -->
                  <g class="duck-wing">
                    <path d="M32 57 C32 52 46 51 56 58 C61 62 59 71 49 72 C38 73 32 65 32 57 Z" fill="#f7cf54" stroke="#4c3d34" stroke-width="2.5" stroke-linejoin="round"/>
                    <path d="M39 62 Q46 64 52 62" stroke="#d99f26" stroke-width="2" stroke-linecap="round"/>
                  </g>

                  <!-- Head Group (Nestles lower when sleeping) -->
                  <g class="duck-head-group">
                    <!-- Cute 3-Feather Tuft on Top of Head -->
                    <path d="M46 21 C43 13 47 10 50 15 C52 9 57 10 56 16 C60 13 63 17 58 22 Z" fill="#ffe175" stroke="#4c3d34" stroke-width="2.4" stroke-linejoin="round"/>

                    <!-- Round Duck Head -->
                    <circle cx="54" cy="37" r="19" fill="#ffe47d" stroke="#4c3d34" stroke-width="2.7"/>

                    <!-- Soft Rosy Cheek Blush -->
                    <ellipse cx="52" cy="44" rx="4.5" ry="2.8" fill="#fca5a5" opacity="0.72"/>

                    <!-- Expressive Rounded Orange Bill (Lower jaw opens to quack!) -->
                    <path class="duck-bill-lower" d="M69 41 Q78 42 82 44.5 C80 48.5 73 49 67 47 Z" fill="#e87a24" stroke="#4c3d34" stroke-width="2.3" stroke-linejoin="round"/>
                    <path d="M68 35.5 C75 34.5 85 37 86 41 C86.5 43.8 78 44.8 68.5 43.2 Z" fill="#fb923c" stroke="#4c3d34" stroke-width="2.4" stroke-linejoin="round"/>
                    <circle cx="75.5" cy="38.5" r="1.1" fill="#4c3d34"/>

                    <!-- DAY STATE: Bright Glossy Eyes with Live Cursor-Tracking Pupils -->
                    <g class="eyes-awake">
                      <!-- Back eye (subtle perspective) -->
                      <circle cx="63.5" cy="34.5" r="4.3" fill="#ffffff" stroke="#4c3d34" stroke-width="1.8"/>
                      <g class="duck-pupil-back">
                        <circle cx="64.2" cy="34.5" r="2.7" fill="#231c18"/>
                        <circle cx="63.3" cy="33.4" r="1.05" fill="#ffffff"/>
                      </g>

                      <!-- Front eye -->
                      <circle cx="51" cy="35" r="5.1" fill="#ffffff" stroke="#4c3d34" stroke-width="2"/>
                      <g class="duck-pupil-front">
                        <circle cx="51.6" cy="35" r="3.3" fill="#231c18"/>
                        <circle cx="50.4" cy="33.6" r="1.3" fill="#ffffff"/>
                        <circle cx="53.1" cy="36.4" r="0.65" fill="#ffffff" opacity="0.85"/>
                      </g>
                    </g>

                    <!-- NIGHT STATE: Serene Curved Sleeping Eyelids -->
                    <g class="eyes-sleep" stroke="#4c3d34" stroke-width="2.6" stroke-linecap="round" fill="none">
                      <path class="eye-sleep-front" d="M46 35.5 Q51 40 56 35.5"/>
                      <path d="M60 35 Q63.5 38.5 67 35"/>
                    </g>

                    <!-- NIGHT HOVER: Adorable Peeking Eye -->
                    <g class="eye-peek">
                      <ellipse cx="51" cy="35.5" rx="4.8" ry="3.4" fill="#ffffff" stroke="#4c3d34" stroke-width="2"/>
                      <circle cx="51.8" cy="35.5" r="2.3" fill="#231c18"/>
                      <circle cx="50.9" cy="34.6" r="0.9" fill="#ffffff"/>
                      <path d="M45.5 33.5 Q51 35 56.5 33.5" stroke="#4c3d34" stroke-width="2.2" stroke-linecap="round"/>
                    </g>
                  </g>
                </g>
              </svg>
            </span>
          </span>
        </button>
      `;
    }

    /* ==========================================================================
       2. WEB AUDIO API SYNTHESIZED SOUND ENGINE (NO EXTERNAL FILES)
       ========================================================================== */
    class DuckAudioEngine {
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

      /* Tactile switch click + filtered-noise water splash swish */
      playSwitchAndSplash() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        // Subtle switch click
        const clickOsc = this.ctx.createOscillator();
        const clickGain = this.ctx.createGain();
        clickOsc.type = 'triangle';
        clickOsc.frequency.setValueAtTime(560, now);
        clickOsc.frequency.exponentialRampToValueAtTime(160, now + 0.04);
        clickGain.gain.setValueAtTime(0.12, now);
        clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        clickOsc.connect(clickGain);
        clickGain.connect(this.ctx.destination);
        clickOsc.start(now);
        clickOsc.stop(now + 0.05);

        // Filtered-noise water splash swish
        const bufferSize = Math.floor(this.ctx.sampleRate * 0.24);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(900, now);
        filter.frequency.exponentialRampToValueAtTime(2200, now + 0.12);
        filter.frequency.exponentialRampToValueAtTime(700, now + 0.24);
        filter.Q.value = 1.6;

        const splashGain = this.ctx.createGain();
        splashGain.gain.setValueAtTime(0.001, now);
        splashGain.gain.linearRampToValueAtTime(0.11, now + 0.03);
        splashGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

        noise.connect(filter);
        filter.connect(splashGain);
        splashGain.connect(this.ctx.destination);
        noise.start(now);
      }

      /* Cute double duck "quack-quack" pitch-envelope chirp (Night -> Day) */
      playQuackQuack() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.08;
        const quacks = [0, 0.145];

        quacks.forEach((offset) => {
          const osc = this.ctx.createOscillator();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();

          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(420, now + offset);
          osc.frequency.exponentialRampToValueAtTime(640, now + offset + 0.045);
          osc.frequency.exponentialRampToValueAtTime(340, now + offset + 0.11);

          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(1150, now + offset);
          filter.Q.value = 2.4;

          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.linearRampToValueAtTime(0.12, now + offset + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.115);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.125);
        });
      }

      /* Soft water plop + warm dreamy pentatonic lullaby chime (Day -> Night) */
      playNightLullaby() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.06;

        // Soft water plop
        const plop = this.ctx.createOscillator();
        const plopGain = this.ctx.createGain();
        plop.type = 'sine';
        plop.frequency.setValueAtTime(240, now);
        plop.frequency.exponentialRampToValueAtTime(520, now + 0.08);
        plopGain.gain.setValueAtTime(0.09, now);
        plopGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        plop.connect(plopGain);
        plopGain.connect(this.ctx.destination);
        plop.start(now);
        plop.stop(now + 0.095);

        // Dreamy pentatonic lullaby notes (G5 -> E5 -> D5)
        const notes = [783.99, 659.25, 587.33];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const start = now + 0.07 + i * 0.1;

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);

          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(0.065, start + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.42);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(start);
          osc.stop(start + 0.44);
        });
      }
    }

    /* ==========================================================================
       3. APP STATE, CHOREOGRAPHY & PARTICLE EFFECTS
       ========================================================================== */
    const state = {
      isNight: false,
      speedMult: 1,
      soundOn: true
    };

    const audio = new DuckAudioEngine();

    // Mount Hero and Compact toggles with unique SVG IDs
    document.getElementById('heroToggleMount').innerHTML = createDuckToggleMarkup('duck-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createDuckToggleMarkup('duck-mini', true);

    const allToggles = Array.from(document.querySelectorAll('.duck-toggle'));
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const readingTitle = document.getElementById('readingTitle');
    const readingBody = document.getElementById('readingBody');
    const tagDuck = document.getElementById('tagDuck');
    const tagLotus = document.getElementById('tagLotus');
    const mockQuickToggle = document.getElementById('mockQuickToggle');
    const rootStyle = document.documentElement.style;

    /* Emit arcing water splash droplets & concentric wake ripples */
    function emitWaterSplash(toggleEl, toNight) {
      const layer = toggleEl.querySelector('.particle-layer');
      if (!layer) return;

      const isCompact = toggleEl.classList.contains('duck-toggle--compact');
      const dropCount = isCompact ? 5 : 9;
      const originX = toNight ? '66%' : '34%';
      const originY = '72%';

      // Concentric wake ripples
      for (let r = 0; r < 2; r++) {
        const ripple = document.createElement('span');
        ripple.className = 'wake-ripple';
        const size = isCompact ? 14 : 34;
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = toNight ? '42%' : '58%';
        ripple.style.top = '78%';
        ripple.style.animationDelay = `${r * 0.14 * state.speedMult}s`;
        layer.appendChild(ripple);
        setTimeout(() => ripple.remove(), 950 * state.speedMult);
      }

      // Arcing water splash droplets
      for (let i = 0; i < dropCount; i++) {
        const drop = document.createElement('span');
        drop.className = 'splash-drop';

        const spread = (Math.random() - 0.5) * (isCompact ? 34 : 84);
        const peakY = -(isCompact ? 16 : 36) - Math.random() * (isCompact ? 10 : 22);
        const endY = (isCompact ? 8 : 16) + Math.random() * 10;

        drop.style.left = originX;
        drop.style.top = originY;
        drop.style.setProperty('--dx', `${spread.toFixed(1)}px`);
        drop.style.setProperty('--dy-peak', `${peakY.toFixed(1)}px`);
        drop.style.setProperty('--dy-end', `${endY.toFixed(1)}px`);

        const color = toNight ? '#7dd3fc' : '#e0f7ff';
        const size = isCompact ? 6 : 10;
        drop.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 12 12"><path d="M6 1 C8.5 5 10 7 10 8.5 A4 4 0 1 1 2 8.5 C2 7 3.5 5 6 1 Z" fill="${color}" stroke="#3898b8" stroke-width="1"/></svg>`;

        layer.appendChild(drop);
        setTimeout(() => drop.remove(), 700 * state.speedMult);
      }
    }

    /* Master Toggle Function (Syncs theme, UI widgets, audio & both toggles) */
    function setNightMode(nextNight) {
      if (state.isNight === nextNight) return;
      state.isNight = nextNight;

      document.body.classList.toggle('night', nextNight);
      statusText.textContent = nextNight ? 'Moonlit Pond · Night Mode' : 'Sunlit Pond · Day Mode';
      previewBadge.textContent = nextNight ? 'Dark Theme Active' : 'Light Theme Active';
      readingTitle.textContent = nextNight ? 'Midnight Pond Reflection' : 'Morning Pond Journal';
      readingBody.textContent = nextNight
        ? 'Deep twilight blues and soft moonlight accents ease eye strain during late-night reading.'
        : 'Warm cream surfaces and crisp contrast keep daytime reading effortless and calm.';
      tagDuck.textContent = nextNight ? 'Duck: Sleeping' : 'Duck: Awake';
      tagLotus.textContent = nextNight ? 'Lotus: Tucked' : 'Lotus: Blooming';
      mockQuickToggle.textContent = nextNight ? 'Switch to Sunlit Pond' : 'Switch to Night Pond';

      audio.playSwitchAndSplash();
      if (nextNight) {
        audio.playNightLullaby();
      } else {
        audio.playQuackQuack();
      }

      const glideClass = nextNight ? 'is-gliding-right' : 'is-gliding-left';
      const animDuration = 620 * state.speedMult;

      allToggles.forEach((btn) => {
        btn.classList.toggle('is-night', nextNight);
        btn.setAttribute('aria-checked', String(nextNight));

        btn.classList.remove('is-gliding-right', 'is-gliding-left', 'is-flapping', 'is-quacking');
        void btn.offsetWidth;
        btn.classList.add(glideClass, 'is-flapping');
        if (!nextNight) btn.classList.add('is-quacking');

        emitWaterSplash(btn, nextNight);

        setTimeout(() => {
          btn.classList.remove('is-gliding-right', 'is-gliding-left', 'is-flapping', 'is-quacking');
        }, animDuration);
      });
    }

    allToggles.forEach((btn) => {
      btn.addEventListener('click', () => setNightMode(!state.isNight));
    });

    mockQuickToggle.addEventListener('click', () => setNightMode(!state.isNight));

    /* ==========================================================================
       4. LIVE CURSOR-TRACKING EYES (DAY MODE)
       ========================================================================== */
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let rafPending = false;

    function updateDuckPupils() {
      rafPending = false;
      if (state.isNight) return;

      allToggles.forEach((btn) => {
        const thumb = btn.querySelector('.duck-thumb-body');
        const pFront = btn.querySelector('.duck-pupil-front');
        const pBack = btn.querySelector('.duck-pupil-back');
        if (!thumb || !pFront || !pBack) return;

        const rect = thumb.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const dx = pointerX - cx;
        const dy = pointerY - cy;
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(Math.hypot(dx, dy) / 55, 1);

        const maxOffset = 1.65;
        const ox = Math.cos(angle) * dist * maxOffset;
        const oy = Math.sin(angle) * dist * maxOffset;

        const transformStr = `translate(${ox.toFixed(2)}px, ${oy.toFixed(2)}px)`;
        pFront.style.transform = transformStr;
        pBack.style.transform = transformStr;
      });
    }

    window.addEventListener('pointermove', (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateDuckPupils);
      }
    }, { passive: true });

    /* ==========================================================================
       5. NATURAL RANDOMIZED BLINKING & HAPPY TAIL WIGGLES (DAY MODE)
       ========================================================================== */
    function scheduleBlink() {
      const delay = 2500 + Math.random() * 3200;
      setTimeout(() => {
        if (!state.isNight) {
          allToggles.forEach((btn) => btn.classList.add('is-blinking'));
          setTimeout(() => {
            allToggles.forEach((btn) => btn.classList.remove('is-blinking'));
          }, 135);
        }
        scheduleBlink();
      }, delay);
    }
    scheduleBlink();

    function scheduleTailWag() {
      const delay = 4200 + Math.random() * 4500;
      setTimeout(() => {
        if (!state.isNight) {
          allToggles.forEach((btn) => btn.classList.add('is-wagging'));
          setTimeout(() => {
            allToggles.forEach((btn) => btn.classList.remove('is-wagging'));
          }, 520 * state.speedMult);
        }
        scheduleTailWag();
      }, delay);
    }
    scheduleTailWag();

    /* ==========================================================================
       6. CONTROL BAR INTERACTIONS (SOUND, SPEED, SIZE)
       ========================================================================== */
    const btnSound = document.getElementById('btnSound');
    const labelSound = document.getElementById('labelSound');
    const iconSound = document.getElementById('iconSound');

    btnSound.addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      audio.enabled = state.soundOn;
      btnSound.classList.toggle('is-active', state.soundOn);
      btnSound.setAttribute('aria-pressed', String(state.soundOn));
      labelSound.textContent = state.soundOn ? 'Sound ON' : 'Sound OFF';
      iconSound.innerHTML = state.soundOn
        ? `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>`
        : `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
    });

    const speedBtns = document.querySelectorAll('[data-speed]');
    speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mult = parseFloat(btn.dataset.speed);
        state.speedMult = mult;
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