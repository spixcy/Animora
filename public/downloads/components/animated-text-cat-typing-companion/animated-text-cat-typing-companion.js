/**
     * =========================================================================
     * CAT TYPING COMPANION — 4-STATE ENGINE, WEB AUDIO, 2.5D THEME & CODE GEN
     * =========================================================================
     */
    (function () {
      'use strict';

      const DEFAULTS = {
        fur: '#F5A352',
        textboxBg: '#FFFDF9',
        shadowColor: '#C9C2FF',
        speed: 1.0,
        soundEnabled: false
      };

      const config = { ...DEFAULTS };

      // Base timings (ms at 1.0x speed)
      const BASE_JUMP_MS     = 520;
      const BASE_LAND_SFX_MS = 400;
      const BASE_YAWN_MS     = 1300;
      const INACTIVITY_MS    = 2000;

      // DOM References
      const rootEl             = document.documentElement;
      const catSvg             = document.getElementById('cat-svg');
      const textarea           = document.getElementById('cat-textarea');
      const charCount          = document.getElementById('char-count');
      const statePill          = document.getElementById('state-pill');
      const statePillText      = document.getElementById('state-pill-text');
      const demoBtn            = document.getElementById('demo-btn');
      const demoPlayIcon       = document.getElementById('demo-play-icon');
      const demoStopIcon       = document.getElementById('demo-stop-icon');
      const demoBtnLabel       = document.getElementById('demo-btn-label');
      const soundBtn           = document.getElementById('sound-btn');
      const soundOffIcon       = document.getElementById('sound-off-icon');
      const soundOnIcon        = document.getElementById('sound-on-icon');
      const soundBtnLabel      = document.getElementById('sound-btn-label');
      const headerResetBtn     = document.getElementById('header-reset-btn');
      const generatedCodeEl    = document.getElementById('generated-code');

      // Customizer Controls
      const optFur             = document.getElementById('opt-fur');
      const optTextboxBg       = document.getElementById('opt-textbox-bg');
      const optShadowColor     = document.getElementById('opt-shadow-color');
      const optSpeed           = document.getElementById('opt-speed');
      const valFur             = document.getElementById('val-fur');
      const valTextboxBg       = document.getElementById('val-textbox-bg');
      const valShadowColor     = document.getElementById('val-shadow-color');
      const valSpeed           = document.getElementById('val-speed');
      const customizeSoundBtn  = document.getElementById('customize-sound-switch');
      const customizeResetBtn  = document.getElementById('customize-reset-btn');

      const inkLines = [
        document.getElementById('ink-1'),
        document.getElementById('ink-2'),
        document.getElementById('ink-3')
      ];

      // Runtime State
      let currentState    = 'sleeping'; // 'sleeping' | 'waking' | 'writing' | 'falling-asleep'
      let inactivityTimer = null;
      let jumpTimer       = null;
      let landSfxTimer    = null;
      let yawnTimer       = null;
      let blinkTimer      = null;
      let pulseTimer      = null;
      let lastKeyTime     = 0;
      let isDemoRunning   = false;
      let demoTimeouts    = [];

      // =======================================================================
      // 1. AUTO-COMPUTE 2.5D SHADING SHADES FROM ANY HEX COLOR
      // =======================================================================
      function clampByte(n) {
        return Math.max(0, Math.min(255, Math.round(n)));
      }

      function hexToRgb(hex) {
        const clean = hex.replace('#', '');
        if (clean.length !== 6) return { r: 245, g: 163, b: 82 };
        return {
          r: parseInt(clean.slice(0, 2), 16),
          g: parseInt(clean.slice(2, 4), 16),
          b: parseInt(clean.slice(4, 6), 16)
        };
      }

      function rgbToHex(r, g, b) {
        return '#' + [r, g, b].map((v) => clampByte(v).toString(16).padStart(2, '0')).join('').toUpperCase();
      }

      function mixHex(hexA, hexB, weightB) {
        const a = hexToRgb(hexA);
        const b = hexToRgb(hexB);
        const w = Math.max(0, Math.min(1, weightB));
        return rgbToHex(
          a.r + (b.r - a.r) * w,
          a.g + (b.g - a.g) * w,
          a.b + (b.b - a.b) * w
        );
      }

      function computeFurPalette(baseHex) {
        return {
          light: mixHex(baseHex, '#FFF4E0', 0.42),
          main: baseHex.toUpperCase(),
          shadow: mixHex(baseHex, '#6B2F12', 0.22),
          stripe: mixHex(baseHex, '#4A200D', 0.36)
        };
      }

      // =======================================================================
      // 2. WEB AUDIO API SYNTHESIZER (Jump Boing, Landing, Pencil, Yawn)
      // =======================================================================
      let audioCtx = null;

      function ensureAudio() {
        try {
          if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) audioCtx = new Ctx();
          }
          if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
          }
        } catch (err) {}
      }

      function playJumpBoing() {
        if (!config.soundEnabled || !audioCtx) return;
        try {
          const now = audioCtx.currentTime;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(245, now);
          osc.frequency.exponentialRampToValueAtTime(640, now + 0.13);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.075, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.16);
        } catch (err) {}
      }

      function playLandingThump() {
        if (!config.soundEnabled || !audioCtx) return;
        try {
          const now = audioCtx.currentTime;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(160, now);
          osc.frequency.exponentialRampToValueAtTime(68, now + 0.09);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.11);
        } catch (err) {}
      }

      function playPencilTick() {
        if (!config.soundEnabled || !audioCtx) return;
        try {
          const now = audioCtx.currentTime;
          const dur = 0.036 + Math.random() * 0.018;
          const len = Math.floor(audioCtx.sampleRate * dur);
          const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < len; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.34;
          }
          const src = audioCtx.createBufferSource();
          src.buffer = buf;

          const filter = audioCtx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.value = 1880 + Math.random() * 580;
          filter.Q.value = 1.7;

          const gain = audioCtx.createGain();
          gain.gain.setValueAtTime(0.048, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

          src.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);
          src.start(now);
        } catch (err) {}
      }

      function playYawnSigh() {
        if (!config.soundEnabled || !audioCtx) return;
        try {
          const now = audioCtx.currentTime;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(350, now);
          osc.frequency.exponentialRampToValueAtTime(430, now + 0.22);
          osc.frequency.exponentialRampToValueAtTime(205, now + 0.72);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.036, now + 0.16);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.74);

          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.76);
        } catch (err) {}
      }

      // =======================================================================
      // 3. FOUR-STATE ANIMATION MACHINE
      // =======================================================================
      function clearStateTimers() {
        clearTimeout(inactivityTimer);
        clearTimeout(jumpTimer);
        clearTimeout(landSfxTimer);
        clearTimeout(yawnTimer);
      }

      function stopBlinking() {
        clearTimeout(blinkTimer);
        blinkTimer = null;
        catSvg.classList.remove('is-blinking');
      }

      function scheduleBlink() {
        stopBlinking();
        blinkTimer = setTimeout(() => {
          if (currentState === 'writing') {
            catSvg.classList.add('is-blinking');
            setTimeout(() => {
              catSvg.classList.remove('is-blinking');
              if (currentState === 'writing') scheduleBlink();
            }, 125);
          }
        }, 2500 + Math.random() * 2000);
      }

      function setCatState(nextState) {
        if (currentState === nextState) return;
        currentState = nextState;

        catSvg.classList.remove(
          'state-sleeping',
          'state-waking',
          'state-writing',
          'state-falling-asleep',
          'is-key-pulse'
        );
        // Force clean reflow so one-shot animations always start at frame 0
        void catSvg.offsetWidth;
        catSvg.classList.add('state-' + nextState);

        statePill.classList.remove('is-waking', 'is-writing', 'is-falling-asleep');

        if (nextState === 'sleeping') {
          statePillText.textContent = 'Sleeping';
          stopBlinking();
        } else if (nextState === 'waking') {
          statePill.classList.add('is-waking');
          statePillText.textContent = 'Waking Up!';
          stopBlinking();
        } else if (nextState === 'writing') {
          statePill.classList.add('is-writing');
          statePillText.textContent = 'Writing...';
          scheduleBlink();
        } else if (nextState === 'falling-asleep') {
          statePill.classList.add('is-falling-asleep');
          statePillText.textContent = 'Falling Asleep...';
          stopBlinking();
        }
      }

      function updatePaperInk(text) {
        const len = text.trim().length;
        const perLine = 22;
        inkLines.forEach((line, idx) => {
          const p = Math.max(0, Math.min(1, (len - idx * perLine) / perLine));
          line.style.strokeDashoffset = (56 * (1 - p)).toFixed(1);
        });
      }

      function syncTypingCadence() {
        const now = performance.now();
        const delta = now - lastKeyTime;
        lastKeyTime = now;

        let scribbleDur = '0.28s';
        if (delta < 120) scribbleDur = '0.16s';
        else if (delta < 240) scribbleDur = '0.22s';
        catSvg.style.setProperty('--scribble-speed', scribbleDur);

        if (currentState === 'writing') {
          catSvg.classList.add('is-key-pulse');
          clearTimeout(pulseTimer);
          pulseTimer = setTimeout(() => catSvg.classList.remove('is-key-pulse'), 80);
        }
      }

      function beginFallingAsleep() {
        if (currentState === 'sleeping' || currentState === 'falling-asleep') return;
        clearTimeout(jumpTimer);
        clearTimeout(landSfxTimer);
        clearTimeout(yawnTimer);

        setCatState('falling-asleep');
        playYawnSigh();

        yawnTimer = setTimeout(() => {
          if (currentState === 'falling-asleep') {
            setCatState('sleeping');
          }
        }, Math.round(BASE_YAWN_MS / config.speed));
      }

      function handleTypingActivity() {
        const value = textarea.value;
        charCount.textContent = value.length + ' / 320';
        updatePaperInk(value);
        clearTimeout(inactivityTimer);

        if (value.trim().length === 0) {
          clearStateTimers();
          setCatState('sleeping');
          return;
        }

        syncTypingCadence();

        if (currentState === 'sleeping' || currentState === 'falling-asleep') {
          clearTimeout(yawnTimer);
          clearTimeout(jumpTimer);
          clearTimeout(landSfxTimer);

          setCatState('waking');
          playJumpBoing();

          landSfxTimer = setTimeout(() => {
            if (currentState === 'waking') playLandingThump();
          }, Math.round(BASE_LAND_SFX_MS / config.speed));

          jumpTimer = setTimeout(() => {
            if (currentState === 'waking' && textarea.value.trim().length > 0) {
              setCatState('writing');
            }
          }, Math.round(BASE_JUMP_MS / config.speed));
        } else if (currentState === 'writing') {
          playPencilTick();
        }

        inactivityTimer = setTimeout(() => {
          beginFallingAsleep();
        }, INACTIVITY_MS);
      }

      // =======================================================================
      // 4. PLAY DEMO & RESET
      // =======================================================================
      const DEMO_SENTENCE = 'Hey, are you writing this down? Purr-fect cozy notes!';

      function stopDemo() {
        isDemoRunning = false;
        demoTimeouts.forEach(clearTimeout);
        demoTimeouts = [];
        demoPlayIcon.classList.remove('hidden');
        demoStopIcon.classList.add('hidden');
        demoBtnLabel.textContent = 'Play Demo';
      }

      function toggleDemo() {
        if (isDemoRunning) {
          stopDemo();
          return;
        }
        switchTab('panel-preview');

        isDemoRunning = true;
        demoPlayIcon.classList.add('hidden');
        demoStopIcon.classList.remove('hidden');
        demoBtnLabel.textContent = 'Stop Demo';

        clearStateTimers();
        textarea.value = '';
        charCount.textContent = '0 / 320';
        updatePaperInk('');
        setCatState('sleeping');

        let elapsed = 480;
        for (let i = 0; i < DEMO_SENTENCE.length; i++) {
          const ch = DEMO_SENTENCE[i];
          elapsed += (ch === ',' || ch === '?' || ch === '!') ? 200 : (56 + Math.random() * 46);
          demoTimeouts.push(setTimeout(() => {
            if (!isDemoRunning) return;
            textarea.value += ch;
            handleTypingActivity();
          }, elapsed));
        }

        demoTimeouts.push(setTimeout(() => {
          stopDemo();
        }, elapsed + INACTIVITY_MS + Math.round(BASE_YAWN_MS / config.speed) + 800));
      }

      function resetAllText() {
        stopDemo();
        clearStateTimers();
        textarea.value = '';
        charCount.textContent = '0 / 320';
        updatePaperInk('');
        setCatState('sleeping');
      }

      // =======================================================================
      // 5. SOUND SYNC & CUSTOMIZATION ENGINE
      // =======================================================================
      function setSoundEnabled(enabled) {
        config.soundEnabled = Boolean(enabled);
        soundBtn.setAttribute('aria-pressed', String(config.soundEnabled));
        customizeSoundBtn.setAttribute('aria-pressed', String(config.soundEnabled));

        if (config.soundEnabled) {
          ensureAudio();
          soundOffIcon.classList.add('hidden');
          soundOnIcon.classList.remove('hidden');
          soundBtnLabel.textContent = 'SFX On';
          playJumpBoing();
        } else {
          soundOffIcon.classList.remove('hidden');
          soundOnIcon.classList.add('hidden');
          soundBtnLabel.textContent = 'SFX Off';
        }
        refreshGeneratedCode();
      }

      function applyConfig() {
        const pal = computeFurPalette(config.fur);

        rootEl.style.setProperty('--fur-light', pal.light);
        rootEl.style.setProperty('--fur-main', pal.main);
        rootEl.style.setProperty('--fur-shadow', pal.shadow);
        rootEl.style.setProperty('--stripe-color', pal.stripe);
        rootEl.style.setProperty('--textbox-bg', config.textboxBg);
        rootEl.style.setProperty('--shadow-color', config.shadowColor);
        rootEl.style.setProperty('--speed-scale', String(config.speed));

        optFur.value = config.fur;
        optTextboxBg.value = config.textboxBg;
        optShadowColor.value = config.shadowColor;
        optSpeed.value = String(config.speed);

        valFur.textContent = config.fur.toUpperCase();
        valTextboxBg.textContent = config.textboxBg.toUpperCase();
        valShadowColor.textContent = config.shadowColor.toUpperCase();
        valSpeed.textContent = config.speed.toFixed(1) + 'x';

        document.querySelectorAll('#fur-presets .preset-chip').forEach((btn) => {
          btn.classList.toggle('active', btn.getAttribute('data-fur').toUpperCase() === config.fur.toUpperCase());
        });

        ['textboxBg', 'shadowColor'].forEach((groupName) => {
          const wrap = document.querySelector('[data-swatch-group="' + groupName + '"]');
          if (!wrap) return;
          wrap.querySelectorAll('.swatch-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-color').toUpperCase() === config[groupName].toUpperCase());
          });
        });

        refreshGeneratedCode();
      }

      function resetCustomizeDefaults() {
        config.fur = DEFAULTS.fur;
        config.textboxBg = DEFAULTS.textboxBg;
        config.shadowColor = DEFAULTS.shadowColor;
        config.speed = DEFAULTS.speed;
        setSoundEnabled(DEFAULTS.soundEnabled);
        applyConfig();
      }

      // =======================================================================
      // 6. STANDALONE EMBED CODE GENERATOR (Reflects Current Customization)
      // =======================================================================
      function buildStandaloneCode() {
        const pal = computeFurPalette(config.fur);
        const svgMarkup = catSvg.outerHTML
          .replace(/class="cat-svg[^"]*"/, 'class="cat-svg state-sleeping"')
          .replace(/ style="[^"]*"/g, '');

        return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cat Typing Companion</title>
  <style>
    :root {
      --fur-light: ${pal.light};
      --fur-main: ${pal.main};
      --fur-shadow: ${pal.shadow};
      --stripe-color: ${pal.stripe};
      --belly-light: #FFF9F0;
      --belly-shadow: #F3E2C7;
      --cat-outline: #4A2E20;
      --textbox-bg: ${config.textboxBg.toUpperCase()};
      --shadow-color: ${config.shadowColor.toUpperCase()};
      --speed-scale: ${config.speed.toFixed(1)};
      --scribble-speed: 0.26s;
    }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 210px 16px 40px;
      background: #FAF6F0 radial-gradient(#E4D9EC 1.35px, transparent 1.35px) 0 0 / 22px 22px;
      font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', system-ui, sans-serif;
    }
    .cat-widget { position: relative; width: 100%; max-width: 480px; }
    .cat-stage {
      position: absolute; left: 50%; bottom: calc(100% - 32px);
      transform: translateX(-50%); width: 280px; max-width: 82vw;
      pointer-events: none; user-select: none; z-index: 5;
    }
    .cat-svg { width: 100%; height: auto; display: block; overflow: visible; }
    .cat-svg g, .cat-svg ellipse { transform-box: view-box; }
    .cat-box {
      background: var(--textbox-bg);
      border: 2.5px solid #3B2846;
      border-radius: 24px;
      box-shadow: 0 8px 0 0 var(--shadow-color), 0 18px 34px -14px rgba(59, 40, 70, 0.16);
      padding: 18px 18px 14px;
      transition: transform 0.22s ease, box-shadow 0.22s ease;
    }
    .cat-box:focus-within { transform: translateY(-2px); box-shadow: 0 10px 0 0 var(--shadow-color); }
    .cat-textarea {
      width: 100%; min-height: 104px; border: 0; outline: none; resize: none;
      background: transparent; font: 500 15.5px/1.6 inherit; color: #3B2846;
    }
    .cat-textarea::placeholder { color: #9A8BA8; }

    /* Transform Origins (viewBox 0 0 320 225) */
    #cat-shadow { transform-origin: 160px 188px; transition: transform 0.26s ease, opacity 0.26s ease; }
    #cat-root { transform-origin: 160px 188px; transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1); }
    #cat-tail { transform-origin: 198px 168px; transition: transform 0.3s ease; }
    #cat-hind-paws { transform-origin: 160px 182px; transition: opacity 0.12s ease; }
    #cat-torso { transform-origin: 160px 178px; }
    #cat-head-rig { transform-origin: 160px 128px; transition: transform 0.34s ease; }
    #cat-ear-left { transform-origin: 122px 80px; transition: transform 0.24s ease; }
    #cat-ear-right { transform-origin: 198px 80px; transition: transform 0.24s ease; }
    #cat-writing-paw-rig { transform-origin: 126px 172px; transition: opacity 0.12s ease, transform 0.24s ease; }
    #cat-paw-right { transform-origin: 193px 179px; transition: opacity 0.12s ease, transform 0.24s ease; }
    #cat-jump-paws { transform-origin: 160px 150px; transition: opacity 0.12s ease; }
    #sleep-bubble { transform-origin: 165px 115px; transition: opacity 0.18s ease; }
    #cat-eyes-awake { transform-origin: 160px 107px; }
    #cat-mouth-yawn { transform-origin: 160px 123px; }
    .paper-ink { stroke-dasharray: 56; stroke-dashoffset: 56; transition: stroke-dashoffset 0.18s ease-out; }

    /* State 1: Sleeping */
    .state-sleeping #cat-root { animation: catBreathe calc(3.2s / var(--speed-scale)) ease-in-out infinite; }
    .state-sleeping #cat-head-rig { animation: catSleepTilt calc(6.4s / var(--speed-scale)) ease-in-out infinite; }
    .state-sleeping #cat-ear-left { transform: rotate(-6deg) translateY(1.5px); }
    .state-sleeping #cat-ear-right { transform: rotate(6deg) translateY(1.5px); }
    .state-sleeping #cat-tail { animation: catTailTwitch calc(4.8s / var(--speed-scale)) ease-in-out infinite; }
    .state-sleeping #sleep-bubble { opacity: 1; animation: bubbleInflate calc(3.2s / var(--speed-scale)) ease-in-out infinite; }
    .state-sleeping #zzz-1 { animation: zzzFloat calc(2.9s / var(--speed-scale)) ease-out infinite 0s; }
    .state-sleeping #zzz-2 { animation: zzzFloat calc(2.9s / var(--speed-scale)) ease-out infinite calc(0.95s / var(--speed-scale)); }
    .state-sleeping #zzz-3 { animation: zzzFloat calc(2.9s / var(--speed-scale)) ease-out infinite calc(1.9s / var(--speed-scale)); }
    .state-sleeping #cat-writing-paw-rig { opacity: 1; transform: translate(0, 4px) rotate(3deg); }
    .state-sleeping #cat-paw-right, .state-sleeping #paper-resting-pencil, .state-sleeping #cat-eyes-sleeping, .state-sleeping #cat-mouth-sleeping { opacity: 1; }
    .state-sleeping #cat-pencil, .state-sleeping #cat-jump-paws, .state-sleeping #cat-hind-paws,
    .state-sleeping #cat-eyes-awake, .state-sleeping #cat-eyes-surprised, .state-sleeping #cat-eyes-sleepy,
    .state-sleeping #cat-mouth-awake, .state-sleeping #cat-mouth-surprised, .state-sleeping #cat-mouth-yawn,
    .state-sleeping #wake-motion-lines, .state-sleeping #scribble-fx { opacity: 0; }

    /* State 2: Waking / Jumping */
    .state-waking #cat-root { animation: catJumpArc calc(0.52s / var(--speed-scale)) linear forwards; }
    .state-waking #cat-shadow { animation: shadowJump calc(0.52s / var(--speed-scale)) linear forwards; }
    .state-waking #cat-ear-left { transform: rotate(11deg) translateY(-4px); }
    .state-waking #cat-ear-right { transform: rotate(-11deg) translateY(-4px); }
    .state-waking #cat-tail { animation: tailJumpUp calc(0.52s / var(--speed-scale)) ease-out forwards; }
    .state-waking #cat-jump-paws, .state-waking #cat-hind-paws, .state-waking #wake-motion-lines,
    .state-waking #paper-resting-pencil, .state-waking #cat-eyes-surprised, .state-waking #cat-mouth-surprised { opacity: 1; }
    .state-waking #cat-writing-paw-rig, .state-waking #cat-paw-right, .state-waking #cat-pencil,
    .state-waking #cat-eyes-sleeping, .state-waking #cat-eyes-awake, .state-waking #cat-eyes-sleepy,
    .state-waking #cat-mouth-sleeping, .state-waking #cat-mouth-awake, .state-waking #cat-mouth-yawn,
    .state-waking #sleep-bubble, .state-waking #zzz-group, .state-waking #scribble-fx { opacity: 0; }

    /* State 3: Writing */
    .state-writing #cat-head-rig { animation: headWriteBob calc(var(--scribble-speed) * 1.9 / var(--speed-scale)) ease-in-out infinite; }
    .state-writing #cat-tail { animation: tailWriteSway calc(1.35s / var(--speed-scale)) ease-in-out infinite; }
    .state-writing #cat-writing-paw-rig { opacity: 1; animation: pawPencilScribble calc(var(--scribble-speed) / var(--speed-scale)) ease-in-out infinite; }
    .state-writing #cat-paw-right, .state-writing #cat-pencil, .state-writing #cat-eyes-awake, .state-writing #cat-mouth-awake, .state-writing #scribble-fx { opacity: 1; }
    .state-writing #paper-resting-pencil, .state-writing #cat-jump-paws, .state-writing #cat-hind-paws,
    .state-writing #cat-eyes-sleeping, .state-writing #cat-eyes-surprised, .state-writing #cat-eyes-sleepy,
    .state-writing #cat-mouth-sleeping, .state-writing #cat-mouth-surprised, .state-writing #cat-mouth-yawn,
    .state-writing #sleep-bubble, .state-writing #zzz-group, .state-writing #wake-motion-lines { opacity: 0; }
    .is-blinking #cat-eyes-awake { transform: scaleY(0.1); }

    /* State 4: Falling Asleep */
    .state-falling-asleep #cat-head-rig { animation: headYawnDrop calc(1.3s / var(--speed-scale)) ease-in-out forwards; }
    .state-falling-asleep #cat-writing-paw-rig { opacity: 1; transform: translate(2px, 4px) rotate(3deg); }
    .state-falling-asleep #cat-paw-right, .state-falling-asleep #cat-pencil, .state-falling-asleep #cat-eyes-sleepy, .state-falling-asleep #cat-mouth-yawn { opacity: 1; }
    .state-falling-asleep #cat-mouth-yawn { animation: yawnMouthAnim calc(1.3s / var(--speed-scale)) ease-in-out forwards; }
    .state-falling-asleep #paper-resting-pencil, .state-falling-asleep #cat-jump-paws, .state-falling-asleep #cat-hind-paws,
    .state-falling-asleep #cat-eyes-sleeping, .state-falling-asleep #cat-eyes-surprised, .state-falling-asleep #cat-eyes-awake,
    .state-falling-asleep #cat-mouth-sleeping, .state-falling-asleep #cat-mouth-surprised, .state-falling-asleep #cat-mouth-awake,
    .state-falling-asleep #sleep-bubble, .state-falling-asleep #zzz-group, .state-falling-asleep #wake-motion-lines, .state-falling-asleep #scribble-fx { opacity: 0; }

    @keyframes catBreathe { 0%,100% { transform: scale(1) translateY(0); } 50% { transform: scale(1.026,0.97) translateY(2px); } }
    @keyframes catSleepTilt { 0%,100% { transform: translateY(3px) rotate(-1.4deg); } 50% { transform: translateY(5px) rotate(2.2deg); } }
    @keyframes catTailTwitch { 0%,74%,100% { transform: rotate(0); } 81% { transform: rotate(13deg); } 88% { transform: rotate(-4deg); } }
    @keyframes bubbleInflate { 0%,100% { transform: scale(0.42); opacity: 0.74; } 50% { transform: scale(1.1); opacity: 0.96; } }
    @keyframes zzzFloat { 0% { opacity: 0; transform: translate(0,8px) scale(0.58); } 25% { opacity: 0.92; } 100% { opacity: 0; transform: translate(18px,-30px) scale(1.16); } }
    @keyframes catJumpArc {
      0% { transform: translateY(4px) scale(1.13,0.85); }
      18% { transform: translateY(-16px) scale(0.89,1.13); }
      45% { transform: translateY(-40px) scale(0.96,1.04) rotate(-2deg); }
      74% { transform: translateY(-6px) scale(0.91,1.09); }
      88% { transform: translateY(5.5px) scale(1.14,0.84); }
      100% { transform: translateY(0) scale(1,1); }
    }
    @keyframes shadowJump { 0% { transform: scale(1.12); } 45% { transform: scale(0.52); opacity: 0.34; } 88% { transform: scale(1.14); } 100% { transform: scale(1); } }
    @keyframes tailJumpUp { 0% { transform: rotate(-6deg); } 40% { transform: rotate(28deg); } 100% { transform: rotate(0); } }
    @keyframes pawPencilScribble { 0%,100% { transform: translate(0,0) rotate(-4deg); } 25% { transform: translate(10px,-2px) rotate(5deg); } 50% { transform: translate(5px,3px) rotate(-5deg); } 75% { transform: translate(14px,1px) rotate(6deg); } }
    @keyframes headWriteBob { 0%,100% { transform: translateY(1px) rotate(-1.2deg); } 50% { transform: translateY(3.2px) rotate(1.4deg); } }
    @keyframes tailWriteSway { 0%,100% { transform: rotate(-6deg); } 50% { transform: rotate(14deg); } }
    @keyframes headYawnDrop { 0% { transform: translateY(1px); } 32% { transform: translateY(-4px) rotate(-3deg); } 100% { transform: translateY(4.5px) rotate(-1.4deg); } }
    @keyframes yawnMouthAnim { 0% { transform: scale(0.3); } 32% { transform: scale(1.12); } 100% { transform: scale(0.25); opacity: 0.2; } }
  </style>
</head>
<body>
  <div class="cat-widget">
    <div class="cat-stage">
      ${svgMarkup}
    </div>
    <div class="cat-box">
      <textarea id="catInput" class="cat-textarea" rows="4" placeholder="Type something to wake me up..."></textarea>
    </div>
  </div>
  <script>
    (function () {
      const input = document.getElementById('catInput');
      const svg = document.querySelector('.cat-svg');
      const inks = svg.querySelectorAll('.paper-ink');
      const speed = ${config.speed.toFixed(1)};
      let state = 'sleeping', idleTimer = null, jumpTimer = null, yawnTimer = null, lastKey = 0;

      function setState(next) {
        if (state === next) return;
        state = next;
        svg.classList.remove('state-sleeping', 'state-waking', 'state-writing', 'state-falling-asleep');
        void svg.offsetWidth;
        svg.classList.add('state-' + next);
      }

      input.addEventListener('input', () => {
        const len = input.value.trim().length;
        inks.forEach((el, i) => {
          const p = Math.max(0, Math.min(1, (len - i * 22) / 22));
          el.style.strokeDashoffset = (56 * (1 - p)).toFixed(1);
        });
        clearTimeout(idleTimer);
        if (!len) { clearTimeout(jumpTimer); clearTimeout(yawnTimer); setState('sleeping'); return; }

        const delta = performance.now() - lastKey;
        lastKey = performance.now();
        svg.style.setProperty('--scribble-speed', delta < 120 ? '0.16s' : delta < 240 ? '0.22s' : '0.28s');

        if (state === 'sleeping' || state === 'falling-asleep') {
          clearTimeout(yawnTimer);
          setState('waking');
          jumpTimer = setTimeout(() => { if (input.value.trim()) setState('writing'); }, Math.round(520 / speed));
        }

        idleTimer = setTimeout(() => {
          clearTimeout(jumpTimer);
          setState('falling-asleep');
          yawnTimer = setTimeout(() => { if (state === 'falling-asleep') setState('sleeping'); }, Math.round(1300 / speed));
        }, 2000);
      });

      input.addEventListener('blur', () => {
        if (state === 'writing' || state === 'waking') {
          clearTimeout(idleTimer); clearTimeout(jumpTimer);
          setState('falling-asleep');
          yawnTimer = setTimeout(() => { if (state === 'falling-asleep') setState('sleeping'); }, Math.round(1300 / speed));
        }
      });
    })();
  </scr` + `ipt>
</body>
</html>`;
      }

      function refreshGeneratedCode() {
        generatedCodeEl.textContent = buildStandaloneCode();
      }

      // =======================================================================
      // 7. TABS, RELIABLE IFRAME-SAFE COPY & EVENT BINDINGS
      // =======================================================================
      const tabBtns = document.querySelectorAll('[data-tab]');
      const tabPanels = document.querySelectorAll('[role="tabpanel"]');

      function switchTab(targetId) {
        tabBtns.forEach((btn) => {
          const active = btn.getAttribute('data-tab') === targetId;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        tabPanels.forEach((panel) => {
          panel.classList.toggle('hidden', panel.id !== targetId);
        });
      }

      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
      });

      document.querySelectorAll('[data-jump-preview]').forEach((btn) => {
        btn.addEventListener('click', () => switchTab('panel-preview'));
      });

      async function copyTextReliably(text) {
        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(text);
            return true;
          } catch (err) {}
        }
        try {
          const tmp = document.createElement('textarea');
          tmp.value = text;
          tmp.setAttribute('readonly', '');
          tmp.style.position = 'fixed';
          tmp.style.top = '-9999px';
          tmp.style.left = '-9999px';
          document.body.appendChild(tmp);
          tmp.select();
          tmp.setSelectionRange(0, tmp.value.length);
          const ok = document.execCommand('copy');
          document.body.removeChild(tmp);
          return ok;
        } catch (err) {
          return false;
        }
      }

      document.querySelectorAll('[data-copy-code]').forEach((btn) => {
        let resetTimer = null;
        const label = btn.querySelector('.copy-label');
        const iconCopy = btn.querySelector('.icon-copy');
        const iconCheck = btn.querySelector('.icon-check');
        const originalText = label ? label.textContent : 'Copy Code';

        btn.addEventListener('click', async () => {
          const ok = await copyTextReliably(generatedCodeEl.textContent);
          if (!ok) return;
          btn.classList.add('is-copied');
          if (label) label.textContent = 'Copied!';
          if (iconCopy) iconCopy.classList.add('hidden');
          if (iconCheck) iconCheck.classList.remove('hidden');

          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            btn.classList.remove('is-copied');
            if (label) label.textContent = originalText;
            if (iconCopy) iconCopy.classList.remove('hidden');
            if (iconCheck) iconCheck.classList.add('hidden');
          }, 2000);
        });
      });

      // Textarea listeners
      textarea.addEventListener('input', () => {
        if (isDemoRunning) stopDemo();
        handleTypingActivity();
      });

      textarea.addEventListener('keydown', () => {
        if (isDemoRunning) stopDemo();
        if (textarea.value.trim().length > 0) syncTypingCadence();
      });

      textarea.addEventListener('blur', () => {
        if (isDemoRunning) return;
        clearTimeout(inactivityTimer);
        if (currentState === 'writing' || currentState === 'waking') {
          beginFallingAsleep();
        }
      });

      // Header & Customizer buttons
      demoBtn.addEventListener('click', toggleDemo);
      soundBtn.addEventListener('click', () => setSoundEnabled(!config.soundEnabled));
      customizeSoundBtn.addEventListener('click', () => setSoundEnabled(!config.soundEnabled));
      headerResetBtn.addEventListener('click', resetAllText);
      customizeResetBtn.addEventListener('click', resetCustomizeDefaults);

      // Customizer inputs & presets
      optFur.addEventListener('input', (e) => {
        config.fur = e.target.value;
        applyConfig();
      });

      document.querySelectorAll('#fur-presets .preset-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          config.fur = btn.getAttribute('data-fur');
          applyConfig();
        });
      });

      optTextboxBg.addEventListener('input', (e) => {
        config.textboxBg = e.target.value;
        applyConfig();
      });

      optShadowColor.addEventListener('input', (e) => {
        config.shadowColor = e.target.value;
        applyConfig();
      });

      optSpeed.addEventListener('input', (e) => {
        config.speed = parseFloat(e.target.value);
        applyConfig();
      });

      document.querySelectorAll('[data-swatch-group]').forEach((group) => {
        const key = group.getAttribute('data-swatch-group');
        group.querySelectorAll('.swatch-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            config[key] = btn.getAttribute('data-color');
            applyConfig();
          });
        });
      });

      // Initialize on load
      applyConfig();
    })();