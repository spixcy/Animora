/* ==========================================================================
       1. REUSABLE 2D FROG TOGGLE SVG TEMPLATE BUILDER
       Unique SVG IDs per instance so Hero & Compact toggles never conflict
       ========================================================================== */
    function createFrogToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'frog-toggle--compact' : '';
      return `
        <button
          type="button"
          class="frog-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Day and Night Pond Mode"
          data-uid="${uid}"
        >
          <!-- Clipped Scenic 2D Pond Track -->
          <span class="frog-track-clip" aria-hidden="true">
            <svg class="frog-track-svg" viewBox="0 0 266 118" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#76cbe8"/>
                  <stop offset="65%" stop-color="#c4eef7"/>
                  <stop offset="100%" stop-color="#fef2d6"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0b152a"/>
                  <stop offset="58%" stop-color="#142b47"/>
                  <stop offset="100%" stop-color="#193f4f"/>
                </linearGradient>
                <linearGradient id="${uid}-water-day" x1="0" y1="74" x2="0" y2="118" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#4ecdc4"/>
                  <stop offset="100%" stop-color="#299fa8"/>
                </linearGradient>
                <linearGradient id="${uid}-water-night" x1="0" y1="74" x2="0" y2="118" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#12424d"/>
                  <stop offset="100%" stop-color="#092330"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe78f" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#ffd05c" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#daf6ff" stop-opacity="0.45"/>
                  <stop offset="100%" stop-color="#6cd4c6" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day & Night Sky Layers -->
              <rect width="266" height="118" fill="url(#${uid}-sky-day)"/>
              <rect class="sky-night-layer" width="266" height="118" fill="url(#${uid}-sky-night)"/>

              <!-- DAY CELESTIAL: Sun, Clouds & Fluttering Turquoise Dragonfly -->
              <g class="sun-group">
                <circle cx="206" cy="40" r="30" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f4b63c" stroke-width="2.8" stroke-linecap="round">
                  <line x1="206" y1="16" x2="206" y2="21"/>
                  <line x1="206" y1="59" x2="206" y2="64"/>
                  <line x1="182" y1="40" x2="187" y2="40"/>
                  <line x1="225" y1="40" x2="230" y2="40"/>
                  <line x1="189" y1="23" x2="193" y2="27"/>
                  <line x1="219" y1="53" x2="223" y2="57"/>
                  <line x1="223" y1="23" x2="219" y2="27"/>
                  <line x1="193" y1="53" x2="189" y2="57"/>
                </g>
                <circle cx="206" cy="40" r="13.5" fill="#ffd966" stroke="#2e4532" stroke-width="2.2"/>
                <circle cx="202" cy="36" r="3" fill="#fff7d4" opacity="0.85"/>
              </g>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M124 34 C124 29 128.5 25.5 133.5 26.2 C135.5 21 142.5 19.5 147 23 C151.5 21.8 156.5 25 157 29.5 C160.5 30.5 162 34.5 159.5 37.2 C158 38.5 155.5 39 153 39 L128.5 39 C125.5 39 124 36.8 124 34 Z" fill="#fffef9" opacity="0.93"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M162 63 C162 59 165.5 56.2 169.5 56.8 C171.2 52.8 177 51.8 180.5 54.8 C184 54 187.5 56.5 188 60 C190.8 61 191.5 64.5 189.5 66.5 L165.5 66.5 C163 66.5 162 65 162 63 Z" fill="#fffaf0" opacity="0.85"/>
                </g>
              </g>

              <!-- Tiny Fluttering Turquoise Dragonfly (Day Mode) -->
              <g class="dragonfly-day">
                <g class="dragonfly-flight">
                  <g class="dragonfly-wings" fill="#e0f7ff" opacity="0.82" stroke="#2a8a9e" stroke-width="0.9">
                    <ellipse cx="144" cy="54" rx="6.5" ry="2.2" transform="rotate(-18 144 54)"/>
                    <ellipse cx="151" cy="54" rx="6.5" ry="2.2" transform="rotate(18 151 54)"/>
                  </g>
                  <line x1="143" y1="58" x2="154" y2="56" stroke="#14b8a6" stroke-width="2.4" stroke-linecap="round"/>
                  <circle cx="142.5" cy="58" r="2.2" fill="#0d9488"/>
                </g>
              </g>

              <!-- NIGHT CELESTIAL: Crescent Moon, Twinkling Stars & Fireflies -->
              <g class="moon-group">
                <circle cx="58" cy="38" r="27" fill="url(#${uid}-moon-glow)"/>
                <path d="M64 23 C54 23.5 47 32 48 42 C49 52 58 58.5 67.5 56.5 C61.2 53.6 57.4 47 58.2 39.8 C59 32.6 63.6 27 69.8 24.8 C68 23.5 66 22.9 64 23 Z" fill="#fff3c4" stroke="#224459" stroke-width="2" stroke-linejoin="round"/>
              </g>

              <g class="stars-night" fill="#fff8d6">
                <path class="star-twinkle s1" d="M106 22 L108 27 L113 29 L108 31 L106 36 L104 31 L99 29 L104 27 Z"/>
                <path class="star-twinkle s2" d="M136 40 L137.5 43.5 L141 45 L137.5 46.5 L136 50 L134.5 46.5 L131 45 L134.5 43.5 Z"/>
                <circle class="star-twinkle s3" cx="92" cy="54" r="2"/>
                <circle class="star-twinkle s4" cx="126" cy="20" r="1.7"/>
                <circle class="star-twinkle s2" cx="42" cy="60" r="1.5"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="34" cy="70" r="2.4" fill="#fde047"/>
                <circle class="firefly f2" cx="102" cy="68" r="2" fill="#fef08a"/>
                <!-- Target firefly hovering near the awake frog's tongue reach! -->
                <g class="target-firefly">
                  <circle class="firefly f3" cx="144" cy="56" r="5.5" fill="#fde047" opacity="0.28"/>
                  <circle class="firefly f3" cx="144" cy="56" r="2.6" fill="#fef08a"/>
                </g>
              </g>

              <!-- SWAYING CATTAILS / REEDS -->
              <g class="reed-sway-l">
                <path class="reed-stem" d="M20 92 Q18 68 14 48" stroke-width="2.5" stroke-linecap="round"/>
                <path class="reed-stem" d="M27 94 Q28 74 32 58" stroke-width="2.2" stroke-linecap="round"/>
                <rect class="reed-head" x="11" y="42" width="6.5" height="15" rx="3.2" transform="rotate(-10 14 49)" stroke-width="1.8"/>
              </g>
              <g class="reed-sway-r">
                <path class="reed-stem" d="M248 92 Q250 68 253 48" stroke-width="2.5" stroke-linecap="round"/>
                <path class="reed-stem" d="M240 94 Q238 74 234 60" stroke-width="2.2" stroke-linecap="round"/>
                <rect class="reed-head" x="249" y="42" width="6.5" height="15" rx="3.2" transform="rotate(8 252 49)" stroke-width="1.8"/>
              </g>

              <!-- BACK WATER WAVE LAYER -->
              <g class="wave-back">
                <path d="M-20 82 Q15 76 50 82 T120 82 T190 82 T260 82 T304 82 L304 120 L-20 120 Z" fill="url(#${uid}-water-day)" opacity="0.72"/>
                <path class="water-night-layer" d="M-20 82 Q15 76 50 82 T120 82 T190 82 T260 82 T304 82 L304 120 L-20 120 Z" fill="url(#${uid}-water-night)" opacity="0.82"/>
              </g>

              <!-- SMALL BLOOMING PINK LOTUS ON POND -->
              <g class="lily-group">
                <path class="bg-lily-pad" d="M126 89 C126 83.5 134 80.5 143 81 C152 81.5 159 84.5 159 89 C159 93.5 151 96 142 96 C135 96 129 93.8 126 90.8 L135 89 Z" stroke-width="1.8" stroke-linejoin="round"/>
                <g class="lotus-flower">
                  <path d="M142 87 C136 84 134 78 139 76 C140.5 79 141.5 83 142 87 Z" fill="#f9a8d4" stroke="#2e4532" stroke-width="1.4"/>
                  <path d="M142 87 C148 84 150 78 145 76 C143.5 79 142.5 83 142 87 Z" fill="#f9a8d4" stroke="#2e4532" stroke-width="1.4"/>
                  <path d="M142 87 C139 81 139.5 74 142 72.5 C144.5 74 145 81 142 87 Z" fill="#fbcfe8" stroke="#2e4532" stroke-width="1.4"/>
                </g>
              </g>

              <!-- FRONT WATER WAVE LAYER -->
              <g class="wave-front">
                <path d="M-20 92 Q22 86 64 92 T148 92 T232 92 T304 92 L304 122 L-20 122 Z" fill="url(#${uid}-water-day)"/>
                <path class="water-night-layer" d="M-20 92 Q22 86 64 92 T148 92 T232 92 T304 92 L304 122 L-20 122 Z" fill="url(#${uid}-water-night)"/>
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
          <span class="frog-track-rim" aria-hidden="true"></span>

          <!-- Water Splash & Ripple Particle Layer -->
          <span class="particle-layer" aria-hidden="true"></span>

          <!-- Sliding Lily Pad & 2D Frog Thumb -->
          <span class="frog-thumb-track" aria-hidden="true">
            <span class="frog-thumb-body">
              <!-- Floating Sleep 'z Z' (Day Mode) -->
              <span class="sleep-zzz">
                <span class="z-char z1">z</span>
                <span class="z-char z2">Z</span>
                <span class="z-char z3">z</span>
              </span>

              <!-- Custom Hand-Crafted 2D Frog on Lily Pad SVG -->
              <svg class="frog-char-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- Notched Floating Lily Pad Base -->
                <ellipse cx="50" cy="84" rx="37" ry="10.5" fill="rgba(0,0,0,0.14)"/>
                <path class="knob-lily-pad" d="M14 80 C14 71 30 67 50 67 C70 67 86 71 86 80 C86 88 70 92 50 92 C33 92 19 88.5 15 83.2 L29 80.5 L15 77.5 Z" stroke-width="2.4" stroke-linejoin="round"/>
                <!-- Subtle Lily Pad Veins -->
                <path d="M50 79 L68 74 M50 79 L72 82 M50 79 L36 73" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" stroke-linecap="round"/>

                <!-- Expressive 2D Frog Character -->
                <g class="frog-whole">
                  <!-- Tucked Hind Legs (Stretch out mid-leap!) -->
                  <g class="hind-leg-l">
                    <path d="M27 65 C15 64 14 78 24 81 L32 80 Z" fill="#3fa856" stroke="#223b25" stroke-width="2.5" stroke-linejoin="round"/>
                    <path d="M17 81 L12 83 M20 82 L17 85" stroke="#223b25" stroke-width="2.2" stroke-linecap="round"/>
                  </g>
                  <g class="hind-leg-r">
                    <path d="M73 65 C85 64 86 78 76 81 L68 80 Z" fill="#3fa856" stroke="#223b25" stroke-width="2.5" stroke-linejoin="round"/>
                    <path d="M83 81 L88 83 M80 82 L83 85" stroke="#223b25" stroke-width="2.2" stroke-linecap="round"/>
                  </g>

                  <!-- Plump Emerald-and-Lime Body -->
                  <path d="M24 58 C24 38 35 30 50 30 C65 30 76 38 76 58 C76 74 66 82 50 82 C34 82 24 74 24 58 Z" fill="#52c468" stroke="#223b25" stroke-width="2.7"/>

                  <!-- Subtle Darker Green Back Spots -->
                  <circle cx="31" cy="54" r="3" fill="#3fa856" opacity="0.7"/>
                  <circle cx="69" cy="54" r="3" fill="#3fa856" opacity="0.7"/>
                  <circle cx="34" cy="64" r="2.2" fill="#3fa856" opacity="0.6"/>
                  <circle cx="66" cy="64" r="2.2" fill="#3fa856" opacity="0.6"/>

                  <!-- Soft Cream Belly -->
                  <ellipse cx="50" cy="67" rx="18" ry="13.5" fill="#eef7c8"/>

                  <!-- Inflatable Vocal Throat Sac -->
                  <ellipse class="vocal-sac" cx="50" cy="56" rx="13" ry="7.5" fill="#f7fad9" stroke="#99c77f" stroke-width="1.4"/>

                  <!-- Cute Webbed Front Feet -->
                  <g fill="#52c468" stroke="#223b25" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M35 66 L33 78 M33 78 L28 80 M33 78 L33 82 M33 78 L37 80"/>
                    <path d="M65 66 L67 78 M67 78 L63 80 M67 78 L67 82 M67 78 L72 80"/>
                  </g>

                  <!-- Prominent Bulging Frog Eye Bumps on Top of Head -->
                  <circle cx="36" cy="31" r="11.5" fill="#52c468" stroke="#223b25" stroke-width="2.7"/>
                  <circle cx="64" cy="31" r="11.5" fill="#52c468" stroke="#223b25" stroke-width="2.7"/>
                  <!-- Seamless brow bridge fill -->
                  <path d="M34 36 Q50 31 66 36 L66 46 L34 46 Z" fill="#52c468"/>

                  <!-- Rosy Cheeks -->
                  <ellipse cx="31" cy="46" rx="4.2" ry="2.6" fill="#fda4af" opacity="0.78"/>
                  <ellipse cx="69" cy="46" rx="4.2" ry="2.6" fill="#fda4af" opacity="0.78"/>

                  <!-- Wide Friendly Smile -->
                  <path d="M37 46 Q50 53.5 63 46" stroke="#223b25" stroke-width="2.5" stroke-linecap="round" fill="none"/>

                  <!-- Playful Pink Tongue Flick (Night Hover / Ribbit) -->
                  <g class="frog-tongue">
                    <path d="M44 48 L12 46 C7 45.5 7 50.5 12 50 L44 50 Z" fill="#fb7185" stroke="#881337" stroke-width="1.6" stroke-linejoin="round"/>
                    <circle cx="10" cy="48" r="2.6" fill="#fda4af"/>
                  </g>

                  <!-- DAY STATE: Gently Closed Curved Sleeping Eyelids -->
                  <g class="eyes-sleep" stroke="#223b25" stroke-width="2.7" stroke-linecap="round" fill="none">
                    <path d="M29.5 31.5 Q36 36.5 42.5 31.5"/>
                    <path class="eye-sleep-right" d="M57.5 31.5 Q64 36.5 70.5 31.5"/>
                  </g>

                  <!-- DAY HOVER: Curiously Peeking Right Eyelid -->
                  <g class="eye-peek">
                    <ellipse cx="64" cy="31.5" rx="6.8" ry="4.6" fill="#ffffff" stroke="#223b25" stroke-width="2.1"/>
                    <circle cx="63" cy="31.5" r="2.9" fill="#182219"/>
                    <circle cx="61.9" cy="30.4" r="1.1" fill="#ffffff"/>
                    <path d="M56.5 29.5 Q64 31 71.5 29.5" stroke="#223b25" stroke-width="2.3" stroke-linecap="round"/>
                  </g>

                  <!-- NIGHT STATE: Big Glossy Wide-Awake Frog Eyes with Live Pupil Tracking -->
                  <g class="eyes-awake">
                    <!-- Left Eye -->
                    <circle cx="36" cy="31" r="7.8" fill="#ffffff" stroke="#223b25" stroke-width="2.2"/>
                    <g class="frog-pupil-left">
                      <circle cx="36" cy="31" r="4.3" fill="#162118"/>
                      <circle cx="34.2" cy="29.2" r="1.7" fill="#ffffff"/>
                      <circle cx="37.8" cy="32.8" r="0.8" fill="#ffffff" opacity="0.85"/>
                    </g>

                    <!-- Right Eye -->
                    <circle cx="64" cy="31" r="7.8" fill="#ffffff" stroke="#223b25" stroke-width="2.2"/>
                    <g class="frog-pupil-right">
                      <circle cx="64" cy="31" r="4.3" fill="#162118"/>
                      <circle cx="62.2" cy="29.2" r="1.7" fill="#ffffff"/>
                      <circle cx="65.8" cy="32.8" r="0.8" fill="#ffffff" opacity="0.85"/>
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
       2. WEB AUDIO API PROCEDURAL FROG SOUND ENGINE (NO EXTERNAL FILES)
       ========================================================================== */
    class FrogAudioEngine {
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

      /* Tactile switch click + water splash swoosh */
      playSwitchAndSplash() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        const clickOsc = this.ctx.createOscillator();
        const clickGain = this.ctx.createGain();
        clickOsc.type = 'triangle';
        clickOsc.frequency.setValueAtTime(520, now);
        clickOsc.frequency.exponentialRampToValueAtTime(150, now + 0.04);
        clickGain.gain.setValueAtTime(0.12, now);
        clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        clickOsc.connect(clickGain);
        clickGain.connect(this.ctx.destination);
        clickOsc.start(now);
        clickOsc.stop(now + 0.05);

        // Filtered-noise water splash
        const bufferSize = Math.floor(this.ctx.sampleRate * 0.22);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.34));
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(850, now);
        filter.frequency.exponentialRampToValueAtTime(2100, now + 0.11);
        filter.frequency.exponentialRampToValueAtTime(650, now + 0.22);
        filter.Q.value = 1.6;

        const splashGain = this.ctx.createGain();
        splashGain.gain.setValueAtTime(0.001, now);
        splashGain.gain.linearRampToValueAtTime(0.1, now + 0.03);
        splashGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

        noise.connect(filter);
        filter.connect(splashGain);
        splashGain.connect(this.ctx.destination);
        noise.start(now);
      }

      /* Cute synthesized double frog "ribbit-ribbit" croak (Day -> Night) */
      playDoubleRibbit() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.09;
        const croaks = [
          { offset: 0, startFreq: 185, endFreq: 390, dur: 0.11 },
          { offset: 0.15, startFreq: 210, endFreq: 450, dur: 0.13 }
        ];

        croaks.forEach(({ offset, startFreq, endFreq, dur }) => {
          const osc = this.ctx.createOscillator();
          const filter = this.ctx.createBiquadFilter();
          const gain = this.ctx.createGain();

          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(startFreq, now + offset);
          osc.frequency.exponentialRampToValueAtTime(endFreq, now + offset + dur * 0.75);
          osc.frequency.exponentialRampToValueAtTime(startFreq * 1.15, now + offset + dur);

          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(720, now + offset);
          filter.frequency.exponentialRampToValueAtTime(1450, now + offset + dur * 0.7);
          filter.Q.value = 3.2;

          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.linearRampToValueAtTime(0.13, now + offset + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + dur + 0.02);
        });
      }

      /* Subtle cute tongue-flick "blip" on Night hover */
      playTongueBlip() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(740, now + 0.065);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.11);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.115);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      }

      /* Soft water plop + warm sleepy pentatonic chime (Night -> Day) */
      playSleepyChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.05;

        const plop = this.ctx.createOscillator();
        const plopGain = this.ctx.createGain();
        plop.type = 'sine';
        plop.frequency.setValueAtTime(220, now);
        plop.frequency.exponentialRampToValueAtTime(490, now + 0.075);
        plopGain.gain.setValueAtTime(0.085, now);
        plopGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        plop.connect(plopGain);
        plopGain.connect(this.ctx.destination);
        plop.start(now);
        plop.stop(now + 0.09);

        const notes = [659.25, 587.33, 523.25]; // E5 -> D5 -> C5 warm settle
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const start = now + 0.06 + i * 0.09;

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);

          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(0.065, start + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.38);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(start);
          osc.stop(start + 0.4);
        });
      }
    }

    /* ==========================================================================
       3. APP STATE, LEAP CHOREOGRAPHY & PARTICLE EFFECTS
       ========================================================================== */
    const state = {
      isNight: false,
      speedMult: 1,
      soundOn: true,
      lastHoverBlip: 0
    };

    const audio = new FrogAudioEngine();

    // Mount Hero and Compact toggles with unique SVG IDs
    document.getElementById('heroToggleMount').innerHTML = createFrogToggleMarkup('frog-hero', false);
    document.getElementById('compactToggleMount').innerHTML = createFrogToggleMarkup('frog-mini', true);

    const allToggles = Array.from(document.querySelectorAll('.frog-toggle'));
    const statusText = document.getElementById('statusText');
    const previewBadge = document.getElementById('previewBadge');
    const notifTitle = document.getElementById('notifTitle');
    const notifBody = document.getElementById('notifBody');
    const tagFrog = document.getElementById('tagFrog');
    const tagCritter = document.getElementById('tagCritter');
    const btnRibbitAction = document.getElementById('btnRibbitAction');
    const rootStyle = document.documentElement.style;

    /* Emit arcing water splash droplets & concentric ripple rings on takeoff & landing */
    function emitPondSplash(toggleEl, toNight) {
      const layer = toggleEl.querySelector('.particle-layer');
      if (!layer) return;

      const isCompact = toggleEl.classList.contains('frog-toggle--compact');
      const dropCount = isCompact ? 5 : 9;

      // Takeoff & Landing Ripples
      const ripplePoints = [
        { x: toNight ? '28%' : '72%', delay: 0 },
        { x: toNight ? '72%' : '28%', delay: 0.24 * state.speedMult }
      ];

      ripplePoints.forEach(({ x, delay }) => {
        const ripple = document.createElement('span');
        ripple.className = 'wake-ripple';
        const size = isCompact ? 15 : 36;
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = x;
        ripple.style.top = '78%';
        ripple.style.animationDelay = `${delay}s`;
        layer.appendChild(ripple);
        setTimeout(() => ripple.remove(), (850 + delay * 1000) * state.speedMult);
      });

      // Arcing water splash droplets
      const originX = toNight ? '66%' : '34%';
      for (let i = 0; i < dropCount; i++) {
        const drop = document.createElement('span');
        drop.className = 'splash-drop';

        const spread = (Math.random() - 0.5) * (isCompact ? 34 : 86);
        const peakY = -(isCompact ? 16 : 38) - Math.random() * (isCompact ? 10 : 22);
        const endY = (isCompact ? 8 : 16) + Math.random() * 10;

        drop.style.left = originX;
        drop.style.top = '72%';
        drop.style.setProperty('--dx', `${spread.toFixed(1)}px`);
        drop.style.setProperty('--dy-peak', `${peakY.toFixed(1)}px`);
        drop.style.setProperty('--dy-end', `${endY.toFixed(1)}px`);

        const color = toNight ? '#6ee7b7' : '#d8f8ff';
        const size = isCompact ? 6 : 10;
        drop.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 12 12"><path d="M6 1 C8.5 5 10 7 10 8.5 A4 4 0 1 1 2 8.5 C2 7 3.5 5 6 1 Z" fill="${color}" stroke="#299fa8" stroke-width="1"/></svg>`;

        layer.appendChild(drop);
        setTimeout(() => drop.remove(), 700 * state.speedMult);
      }
    }

    /* Master Toggle Function */
    function setNightMode(nextNight) {
      if (state.isNight === nextNight) return;
      state.isNight = nextNight;

      document.body.classList.toggle('night', nextNight);
      statusText.textContent = nextNight ? 'Midnight Ribbit · Night Mode' : 'Daylight Nap · Day Mode';
      previewBadge.textContent = nextNight ? 'Midnight Ribbit Active' : 'Daylight Nap Active';
      notifTitle.textContent = nextNight ? 'Midnight Pond Chorus' : 'Sunlit Pond Quiet Hours';
      notifBody.textContent = nextNight
        ? 'Deep emerald-navy surfaces and firefly accents keep late-night sessions comfortable and lively.'
        : 'Soft sage surfaces and crisp contrast keep daytime interfaces calm while the frog naps.';
      tagFrog.textContent = nextNight ? 'Frog: Wide Awake' : 'Frog: Napping';
      tagCritter.textContent = nextNight ? 'Fireflies: Glowing' : 'Dragonfly: Out';
      btnRibbitAction.textContent = nextNight ? 'Ribbit! (Flick Tongue)' : 'Wake Up & Ribbit';

      audio.playSwitchAndSplash();
      if (nextNight) {
        audio.playDoubleRibbit();
      } else {
        audio.playSleepyChime();
      }

      const leapClass = nextNight ? 'is-leaping-right' : 'is-leaping-left';
      const animDuration = 660 * state.speedMult;

      allToggles.forEach((btn) => {
        btn.classList.toggle('is-night', nextNight);
        btn.setAttribute('aria-checked', String(nextNight));

        btn.classList.remove('is-leaping-right', 'is-leaping-left', 'is-ribbiting');
        void btn.offsetWidth;
        btn.classList.add(leapClass);

        emitPondSplash(btn, nextNight);

        setTimeout(() => {
          btn.classList.remove('is-leaping-right', 'is-leaping-left');
        }, animDuration);
      });
    }

    /* Trigger playful tongue flick & vocal sac puff */
    function triggerRibbitFlick() {
      if (!state.isNight) {
        setNightMode(true);
        return;
      }
      audio.playDoubleRibbit();
      allToggles.forEach((btn) => {
        btn.classList.remove('is-ribbiting');
        void btn.offsetWidth;
        btn.classList.add('is-ribbiting');
        setTimeout(() => btn.classList.remove('is-ribbiting'), 560 * state.speedMult);
      });
    }

    allToggles.forEach((btn) => {
      btn.addEventListener('click', () => setNightMode(!state.isNight));

      // Subtle tongue-flick audio blip when hovering awake frog in Night Mode
      btn.addEventListener('pointerenter', () => {
        if (state.isNight) {
          const now = Date.now();
          if (now - state.lastHoverBlip > 600) {
            state.lastHoverBlip = now;
            audio.playTongueBlip();
          }
        }
      });
    });

    btnRibbitAction.addEventListener('click', triggerRibbitFlick);

    /* ==========================================================================
       4. LIVE CURSOR-TRACKING EYES (NIGHT MODE)
       ========================================================================== */
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let rafPending = false;

    function updateFrogPupils() {
      rafPending = false;
      if (!state.isNight) return;

      allToggles.forEach((btn) => {
        const thumb = btn.querySelector('.frog-thumb-body');
        const pLeft = btn.querySelector('.frog-pupil-left');
        const pRight = btn.querySelector('.frog-pupil-right');
        if (!thumb || !pLeft || !pRight) return;

        const rect = thumb.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const dx = pointerX - cx;
        const dy = pointerY - cy;
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(Math.hypot(dx, dy) / 55, 1);

        const maxOffset = 2.2;
        const ox = Math.cos(angle) * dist * maxOffset;
        const oy = Math.sin(angle) * dist * maxOffset;

        const transformStr = `translate(${ox.toFixed(2)}px, ${oy.toFixed(2)}px)`;
        pLeft.style.transform = transformStr;
        pRight.style.transform = transformStr;
      });
    }

    window.addEventListener('pointermove', (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateFrogPupils);
      }
    }, { passive: true });

    /* ==========================================================================
       5. NATURAL RANDOMIZED BLINKING (NIGHT MODE)
       ========================================================================== */
    function scheduleBlink() {
      const delay = 2400 + Math.random() * 3400;
      setTimeout(() => {
        if (state.isNight) {
          allToggles.forEach((btn) => btn.classList.add('is-blinking'));
          setTimeout(() => {
            allToggles.forEach((btn) => btn.classList.remove('is-blinking'));
          }, 135);
        }
        scheduleBlink();
      }, delay);
    }
    scheduleBlink();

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