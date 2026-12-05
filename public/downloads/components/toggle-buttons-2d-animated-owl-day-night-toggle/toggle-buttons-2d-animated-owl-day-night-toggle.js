/* ==========================================================================
       1. REUSABLE 2D OWL TOGGLE SVG TEMPLATE BUILDER
       Generates crisp inline SVG with unique gradient/clip IDs per instance
       ========================================================================== */
    function createOwlToggleMarkup(uid, isCompact = false) {
      const compactClass = isCompact ? 'owl-toggle--compact' : '';
      return `
        <button
          type="button"
          class="owl-toggle ${compactClass}"
          role="switch"
          aria-checked="false"
          aria-label="Toggle Day and Night Mode"
          data-uid="${uid}"
        >
          <!-- Clipped Scenic 2D Track -->
          <span class="owl-track-clip" aria-hidden="true">
            <svg class="owl-track-svg" viewBox="0 0 256 116" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${uid}-sky-day" x1="0" y1="0" x2="0" y2="116" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#87c8ea"/>
                  <stop offset="58%" stop-color="#bfe3f5"/>
                  <stop offset="100%" stop-color="#fce9cf"/>
                </linearGradient>
                <linearGradient id="${uid}-sky-night" x1="0" y1="0" x2="0" y2="116" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0d152d"/>
                  <stop offset="55%" stop-color="#1a294f"/>
                  <stop offset="100%" stop-color="#293d6e"/>
                </linearGradient>
                <radialGradient id="${uid}-sun-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ffe794" stop-opacity="0.9"/>
                  <stop offset="100%" stop-color="#ffd262" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="${uid}-moon-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#dbeaff" stop-opacity="0.45"/>
                  <stop offset="100%" stop-color="#8bb4ff" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- Day Sky Base -->
              <rect width="256" height="116" fill="url(#${uid}-sky-day)"/>

              <!-- Night Sky Overlay (Cross-fades in) -->
              <rect class="sky-night-layer" width="256" height="116" fill="url(#${uid}-sky-night)"/>

              <!-- DAY ELEMENTS: Sun & Fluffy Clouds -->
              <g class="sun-group">
                <circle cx="198" cy="46" r="32" fill="url(#${uid}-sun-glow)"/>
                <g class="sun-rays" stroke="#f5b841" stroke-width="3" stroke-linecap="round">
                  <line x1="198" y1="20" x2="198" y2="26"/>
                  <line x1="198" y1="66" x2="198" y2="72"/>
                  <line x1="172" y1="46" x2="178" y2="46"/>
                  <line x1="218" y1="46" x2="224" y2="46"/>
                  <line x1="179.6" y1="27.6" x2="183.8" y2="31.8"/>
                  <line x1="212.2" y1="60.2" x2="216.4" y2="64.4"/>
                  <line x1="216.4" y1="27.6" x2="212.2" y2="31.8"/>
                  <line x1="183.8" y1="60.2" x2="179.6" y2="64.4"/>
                </g>
                <circle cx="198" cy="46" r="14.5" fill="#ffd66b" stroke="#5a4438" stroke-width="2.4"/>
                <circle cx="194" cy="42" r="3.2" fill="#fff5cc" opacity="0.8"/>
              </g>

              <g class="clouds-day">
                <g class="cloud-drift-1">
                  <path d="M126 38 C126 32.5 131 28.5 136.5 29.5 C138.5 24 146 22.5 151 26 C155.5 24.5 161 28 161.5 33 C165.5 34 167 38.5 164 41.5 C162.5 43 160 43.5 157.5 43.5 L131 43.5 C127.5 43.5 126 41 126 38 Z" fill="#fffdf8" opacity="0.92"/>
                </g>
                <g class="cloud-drift-2">
                  <path d="M150 76 C150 71.5 154 68.5 158.5 69.2 C160.5 64.5 167 63.5 171 66.8 C175 66 179 69 179.5 73 C182.5 74 183.5 78 181 80.5 L154 80.5 C151 80.5 150 78.5 150 76 Z" fill="#fff9ef" opacity="0.85"/>
                </g>
              </g>

              <!-- NIGHT ELEMENTS: Crescent Moon, Twinkling Stars & Fireflies -->
              <g class="moon-group">
                <circle cx="58" cy="45" r="28" fill="url(#${uid}-moon-glow)"/>
                <path d="M64 29 C53.5 29.5 46 38.5 47 49 C48 59.5 57.5 66.5 67.5 64.5 C61 61.5 57 54.5 57.8 46.8 C58.6 39.2 63.5 33.2 70 30.8 C68 29.5 66 28.9 64 29 Z" fill="#fff3c4" stroke="#364873" stroke-width="2" stroke-linejoin="round"/>
              </g>

              <g class="stars-night" fill="#fff7d6">
                <path class="star-twinkle s1" d="M104 26 L106 31 L111 33 L106 35 L104 40 L102 35 L97 33 L102 31 Z"/>
                <path class="star-twinkle s2" d="M132 46 L133.5 49.5 L137 51 L133.5 52.5 L132 56 L130.5 52.5 L127 51 L130.5 49.5 Z"/>
                <circle class="star-twinkle s3" cx="89" cy="64" r="2.2"/>
                <circle class="star-twinkle s4" cx="122" cy="24" r="1.8"/>
                <circle class="star-twinkle s2" cx="42" cy="74" r="1.6"/>
              </g>

              <g class="fireflies-night">
                <circle class="firefly f1" cx="76" cy="84" r="2.5" fill="#fde047"/>
                <circle class="firefly f2" cx="116" cy="78" r="2" fill="#fef08a"/>
              </g>

              <!-- CHARMING 2D BRANCH ALONG LOWER EDGE -->
              <g class="scenic-branch">
                <path class="branch-wood" d="M-4 103 Q64 94 128 100 T260 95 L260 118 L-4 118 Z" stroke-width="2.4"/>
                <!-- Small leaves along the branch -->
                <path class="branch-leaf" d="M98 98 C93 88 103 82 110 89 C108 95 103 98 98 98 Z" stroke-width="2"/>
                <path class="branch-leaf" d="M142 99 C145 89 156 89 156 97 C151 101 146 101 142 99 Z" stroke-width="2"/>
                <path class="branch-leaf" d="M214 96 C210 86 221 82 226 90 C223 95 218 97 214 96 Z" stroke-width="2"/>
              </g>
            </svg>
          </span>

          <!-- Inner Tactile Rim Highlight -->
          <span class="owl-track-rim" aria-hidden="true"></span>

          <!-- Burst Particle Layer -->
          <span class="particle-layer" aria-hidden="true"></span>

          <!-- Sliding 2D Owl Thumb -->
          <span class="owl-thumb-track" aria-hidden="true">
            <span class="owl-thumb-body">
              <!-- Floating Sleep 'z Z' -->
              <span class="sleep-zzz">
                <span class="z-char z1">z</span>
                <span class="z-char z2">Z</span>
                <span class="z-char z3">z</span>
              </span>

              <!-- Custom Hand-Crafted 2D Owl SVG -->
              <svg class="owl-char-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g class="owl-whole">
                  <!-- Moonlit Rim Highlight (Night Mode) -->
                  <ellipse class="owl-rim-glow" cx="50" cy="54" rx="34" ry="34" stroke="#9ec5ff" stroke-width="3.5" opacity="0"/>

                  <!-- Tiny Perched Feet -->
                  <g fill="#f0a854" stroke="#4d3b32" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M36 82 C34 88 38 90 41 87 C42 90 46 89 46 84"/>
                    <path d="M54 84 C54 89 58 90 59 87 C62 90 66 88 64 82"/>
                  </g>

                  <!-- Tucked Side Wings (Flap on toggle) -->
                  <g class="wing-left">
                    <path d="M23 44 C13 52 14 70 24 77 C28 73 30 62 28 49 Z" fill="#638782" stroke="#4d3b32" stroke-width="2.8" stroke-linejoin="round"/>
                    <path d="M19 57 L22 60 M18 64 L22 67" stroke="#9ec2bc" stroke-width="2" stroke-linecap="round"/>
                  </g>
                  <g class="wing-right">
                    <path d="M77 44 C87 52 86 70 76 77 C72 73 70 62 72 49 Z" fill="#638782" stroke="#4d3b32" stroke-width="2.8" stroke-linejoin="round"/>
                    <path d="M81 57 L78 60 M82 64 L78 67" stroke="#9ec2bc" stroke-width="2" stroke-linecap="round"/>
                  </g>

                  <!-- Expressive Ear Tufts (Plumicorns) -->
                  <path class="ear-left" d="M26 30 L21 14 L38 23 Z" fill="#779c97" stroke="#4d3b32" stroke-width="2.8" stroke-linejoin="round"/>
                  <path class="ear-right" d="M74 30 L79 14 L62 23 Z" fill="#779c97" stroke="#4d3b32" stroke-width="2.8" stroke-linejoin="round"/>

                  <!-- Main Plump Feathered Body -->
                  <path d="M23 49 C23 28 34 21 50 21 C66 21 77 28 77 49 C77 73 66 85 50 85 C34 85 23 73 23 49 Z" fill="#7da39e" stroke="#4d3b32" stroke-width="2.8"/>

                  <!-- Soft Cream Belly -->
                  <path d="M31 54 C31 44 39 40 50 40 C61 40 69 44 69 54 C69 72 61 83 50 83 C39 83 31 72 31 54 Z" fill="#f7eedf"/>

                  <!-- Scalloped Belly Feathers -->
                  <g stroke="#8e7666" stroke-width="2.2" stroke-linecap="round" fill="none">
                    <path d="M38 62 Q41 66 44 62"/>
                    <path d="M47 65 Q50 69 53 65"/>
                    <path d="M56 62 Q59 66 62 62"/>
                    <path d="M42 73 Q45 77 48 73"/>
                    <path d="M52 73 Q55 77 58 73"/>
                  </g>

                  <!-- Heart-Shaped Facial Disc -->
                  <path d="M50 34 C44 26 28 28 28 42 C28 53 38 58 50 56 C62 58 72 53 72 42 C72 28 56 26 50 34 Z" fill="#fcf7ee" stroke="#4d3b32" stroke-width="2.4" stroke-linejoin="round"/>

                  <!-- DAY STATE: Sleeping Curved Eyelids -->
                  <g class="eyes-sleep" stroke="#4d3b32" stroke-width="2.8" stroke-linecap="round" fill="none">
                    <path d="M33 43 Q38.5 48.5 44 43"/>
                    <path class="eye-sleep-right" d="M56 43 Q61.5 48.5 67 43"/>
                  </g>

                  <!-- DAY HOVER: Half-Open Peeking Right Eye -->
                  <g class="eye-peek">
                    <ellipse cx="61.5" cy="43.5" rx="6.2" ry="4.5" fill="#fbbf24" stroke="#4d3b32" stroke-width="2.2"/>
                    <circle cx="60.5" cy="43.5" r="2.6" fill="#2c211c"/>
                    <circle cx="59.4" cy="42.4" r="1" fill="#ffffff"/>
                    <path d="M55 41.5 Q61.5 43 68 41.5" stroke="#4d3b32" stroke-width="2.4" stroke-linecap="round"/>
                  </g>

                  <!-- NIGHT STATE: Wide Luminous Amber-Gold Eyes with Live Pupil Tracking -->
                  <g class="eyes-awake">
                    <!-- Left Eye -->
                    <circle cx="38.5" cy="43" r="8.2" fill="#fbbf24" stroke="#4d3b32" stroke-width="2.4"/>
                    <circle cx="38.5" cy="43" r="6.2" fill="#fcd34d"/>
                    <g class="owl-pupil-left">
                      <circle cx="38.5" cy="43" r="4.1" fill="#1e1b2e"/>
                      <circle cx="36.8" cy="41.2" r="1.6" fill="#ffffff"/>
                      <circle cx="40.3" cy="44.8" r="0.8" fill="#ffffff" opacity="0.85"/>
                    </g>

                    <!-- Right Eye -->
                    <circle cx="61.5" cy="43" r="8.2" fill="#fbbf24" stroke="#4d3b32" stroke-width="2.4"/>
                    <circle cx="61.5" cy="43" r="6.2" fill="#fcd34d"/>
                    <g class="owl-pupil-right">
                      <circle cx="61.5" cy="43" r="4.1" fill="#1e1b2e"/>
                      <circle cx="59.8" cy="41.2" r="1.6" fill="#ffffff"/>
                      <circle cx="63.3" cy="44.8" r="0.8" fill="#ffffff" opacity="0.85"/>
                    </g>
                  </g>

                  <!-- Cute Golden Beak -->
                  <path d="M46.5 48.5 Q50 46 53.5 48.5 L50 56 Z" fill="#f5a638" stroke="#4d3b32" stroke-width="2.3" stroke-linejoin="round"/>
                </g>
              </svg>
            </span>
          </span>
        </button>
      `;
    }

    /* ==========================================================================
       2. SYNTHESIZED UI AUDIO ENGINE (WEB AUDIO API - NO EXTERNAL FILES)
       ========================================================================== */
    class OwlAudioEngine {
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
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.045);

        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.055);
      }

      /* Gentle two-note owl "hoo-hoo" chime when waking into Night Mode */
      playWakeHoo() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.06;
        const notes = [
          { start: 0, dur: 0.14, f1: 392, f2: 349 },
          { start: 0.17, dur: 0.28, f1: 349, f2: 293.6 }
        ];

        notes.forEach(({ start, dur, f1, f2 }) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f1, now + start);
          osc.frequency.exponentialRampToValueAtTime(f2, now + start + dur);

          gain.gain.setValueAtTime(0.001, now + start);
          gain.gain.linearRampToValueAtTime(0.11, now + start + 0.035);
          gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + start);
          osc.stop(now + start + dur + 0.02);
        });
      }

      /* Warm airy soft chime when settling into Day Mode */
      playSleepChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.05;
        const freqs = [523.25, 659.25]; // C5 -> E5 soft warm interval

        freqs.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);

          gain.gain.setValueAtTime(0.001, now + idx * 0.08);
          gain.gain.linearRampToValueAtTime(0.075, now + idx * 0.08 + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.36);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.38);
        });
      }
    }

    /* ==========================================================================
       3. APP STATE, INTERACTIONS & ANIMATION CHOREOGRAPHY
       ========================================================================== */
    const state = {
      isNight: false,
      speedMult: 1,
      soundOn: true
    };

    const audio = new OwlAudioEngine();

    // Mount Hero and Compact toggles
    document.getElementById('heroToggleMount').innerHTML = createOwlToggleMarkup('hero', false);
    document.getElementById('compactToggleMount').innerHTML = createOwlToggleMarkup('mini', true);

    const allToggles = Array.from(document.querySelectorAll('.owl-toggle'));
    const statusText = document.getElementById('statusText');
    const rootStyle = document.documentElement.style;

    /* Emit delicate 2D sparkle & feather particles from the toggle thumb */
    function emitParticles(toggleEl, toNight) {
      const layer = toggleEl.querySelector('.particle-layer');
      if (!layer) return;

      const isCompact = toggleEl.classList.contains('owl-toggle--compact');
      const count = isCompact ? 5 : 9;
      const originX = toNight ? '74%' : '26%';
      const originY = '50%';

      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'burst-particle';

        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const dist = (isCompact ? 18 : 42) + Math.random() * (isCompact ? 14 : 28);
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        const rot = (Math.random() - 0.5) * 140;

        el.style.left = originX;
        el.style.top = originY;
        el.style.setProperty('--dx', `${dx.toFixed(1)}px`);
        el.style.setProperty('--dy', `${dy.toFixed(1)}px`);
        el.style.setProperty('--rot', `${rot.toFixed(0)}deg`);

        // Alternate tiny 4-point sparkles and soft feather ovals
        if (i % 2 === 0) {
          const color = toNight ? '#fde047' : '#f59e0b';
          const size = isCompact ? 8 : 13;
          el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 16 16"><path d="M8 0 L10 6 L16 8 L10 10 L8 16 L6 10 L0 8 L6 6 Z" fill="${color}"/></svg>`;
        } else {
          const color = toNight ? '#9ec5ff' : '#7da39e';
          const size = isCompact ? 7 : 11;
          el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 14 14"><ellipse cx="7" cy="7" rx="5.5" ry="2.6" fill="${color}" stroke="#4d3b32" stroke-width="1"/></svg>`;
        }

        layer.appendChild(el);
        setTimeout(() => el.remove(), 750 * state.speedMult);
      }
    }

    /* Master Toggle Function (syncs page theme, status, audio & all toggle instances) */
    function setNightMode(nextNight) {
      if (state.isNight === nextNight) return;
      state.isNight = nextNight;

      document.body.classList.toggle('night', nextNight);
      statusText.textContent = nextNight ? 'Night Mode • Wide Awake' : 'Day Mode • Sleeping';

      audio.playClick();
      if (nextNight) {
        audio.playWakeHoo();
      } else {
        audio.playSleepChime();
      }

      const hopClass = nextNight ? 'is-hopping-right' : 'is-hopping-left';
      const animDuration = 600 * state.speedMult;

      allToggles.forEach((btn) => {
        btn.classList.toggle('is-night', nextNight);
        btn.setAttribute('aria-checked', String(nextNight));

        // Trigger hop & wing flap choreography
        btn.classList.remove('is-hopping-right', 'is-hopping-left', 'is-flapping');
        void btn.offsetWidth; // Force reflow for crisp re-trigger
        btn.classList.add(hopClass, 'is-flapping');

        emitParticles(btn, nextNight);

        setTimeout(() => {
          btn.classList.remove('is-hopping-right', 'is-hopping-left', 'is-flapping');
        }, animDuration);
      });
    }

    // Bind click & keyboard events to all owl toggles
    allToggles.forEach((btn) => {
      btn.addEventListener('click', () => setNightMode(!state.isNight));
    });

    /* ==========================================================================
       4. LIVE MOUSE-CURSOR PUPIL TRACKING (CLAMPED CLEANLY INSIDE EYES)
       ========================================================================== */
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let rafPending = false;

    function updatePupils() {
      rafPending = false;
      if (!state.isNight) return;

      allToggles.forEach((btn) => {
        const thumb = btn.querySelector('.owl-thumb-body');
        const pLeft = btn.querySelector('.owl-pupil-left');
        const pRight = btn.querySelector('.owl-pupil-right');
        if (!thumb || !pLeft || !pRight) return;

        const rect = thumb.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const dx = pointerX - cx;
        const dy = pointerY - cy;
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(Math.hypot(dx, dy) / 55, 1);

        // Clamp max offset to 2.2 SVG units so pupils stay cleanly inside amber iris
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
        requestAnimationFrame(updatePupils);
      }
    }, { passive: true });

    /* ==========================================================================
       5. PERIODIC NATURAL BLINKING IN NIGHT MODE
       ========================================================================== */
    function scheduleBlink() {
      const delay = 2600 + Math.random() * 3400;
      setTimeout(() => {
        if (state.isNight) {
          allToggles.forEach((btn) => btn.classList.add('is-blinking'));
          setTimeout(() => {
            allToggles.forEach((btn) => btn.classList.remove('is-blinking'));
          }, 145);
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

    // Animation Speed Selector
    const speedBtns = document.querySelectorAll('[data-speed]');
    speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mult = parseFloat(btn.dataset.speed);
        state.speedMult = mult;
        rootStyle.setProperty('--dur-mult', mult);
        speedBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });

    // Toggle Size Selector
    const sizeBtns = document.querySelectorAll('[data-size]');
    sizeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const scale = parseFloat(btn.dataset.size);
        rootStyle.setProperty('--toggle-scale', scale);
        sizeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });