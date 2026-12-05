(() => {
      // ==========================================
      // 1. PALETTES & GLOBAL SOUND ENGINE
      // ==========================================
      const PALETTES = {
        rainbow: ['#ff4d8d', '#ff9f1c', '#facc15', '#4ade80', '#22d3ee', '#818cf8', '#e879f9'],
        neon: ['#00f5d4', '#00bbf9', '#9b5de5', '#f15bb5', '#fee440', '#38bdf8'],
        cotton: ['#f9a8d4', '#fbcfe8', '#c4b5fd', '#a5f3fc', '#93c5fd', '#fde68a'],
        tropical: ['#fb7185', '#fb923c', '#fbbf24', '#34d399', '#2dd4bf', '#38bdf8']
      };

      let globalSoundEnabled = true;
      let audioCtx = null;

      function getAudioCtx() {
        if (!globalSoundEnabled) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function playBloop(pitch = 1) {
        const ctx = getAudioCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          const freq = (320 + Math.random() * 140) * pitch;
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.75, now + 0.075);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.045, now + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.085);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.09);
        } catch (_) {}
      }

      function playPop(sizeFactor = 1) {
        const ctx = getAudioCtx();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const freq = (560 + Math.random() * 220) / Math.max(0.7, sizeFactor);
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 2.3, now + 0.042);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.05, now + 0.006);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.055);
        } catch (_) {}
      }

      function hexToRgba(hex, alpha) {
        const c = hex.replace('#', '');
        const r = parseInt(c.substring(0, 2), 16);
        const g = parseInt(c.substring(2, 4), 16);
        const b = parseInt(c.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }

      // ==========================================
      // 2. EXACT CARET COORDINATE TRACKER (Mirror Div)
      // ==========================================
      function getCaretCoordinatesRelativeTo(inputEl, containerEl) {
        const containerRect = containerEl.getBoundingClientRect();
        const inputRect = inputEl.getBoundingClientRect();

        const mirror = document.createElement('div');
        const style = window.getComputedStyle(inputEl);

        const propsToCopy = [
          'boxSizing', 'width', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
          'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
          'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'lineHeight',
          'textTransform', 'wordSpacing', 'textIndent'
        ];

        mirror.style.position = 'fixed';
        mirror.style.visibility = 'hidden';
        mirror.style.pointerEvents = 'none';
        mirror.style.top = `${inputRect.top}px`;
        mirror.style.left = `${inputRect.left}px`;
        mirror.style.whiteSpace = inputEl.tagName === 'TEXTAREA' ? 'pre-wrap' : 'pre';
        mirror.style.wordWrap = 'break-word';
        mirror.style.overflow = 'hidden';

        propsToCopy.forEach((prop) => {
          mirror.style[prop] = style[prop];
        });

        const pos = inputEl.selectionEnd ?? inputEl.value.length;
        const textBefore = inputEl.value.substring(0, pos);
        mirror.textContent = textBefore;

        const marker = document.createElement('span');
        marker.textContent = '\u200b';
        mirror.appendChild(marker);

        document.body.appendChild(mirror);
        const markerRect = marker.getBoundingClientRect();
        document.body.removeChild(mirror);

        const x = Math.max(12, Math.min(containerRect.width - 12, markerRect.left - containerRect.left - inputEl.scrollLeft));
        const y = Math.max(16, Math.min(containerRect.height - 16, markerRect.top - containerRect.top - inputEl.scrollTop + (markerRect.height || 18) * 0.45));
        return { x, y };
      }

      // ==========================================
      // 3. REUSABLE HIGH-DPI BUBBLE CANVAS ENGINE
      // ==========================================
      class BubbleCanvasEngine {
        constructor(containerEl, canvasEl, options = {}) {
          this.container = containerEl;
          this.canvas = canvasEl;
          this.ctx = canvasEl.getContext('2d');

          this.mode = options.mode || 'bubbles';
          this.paletteKey = options.palette || 'rainbow';
          this.burstCount = options.burstCount || 4;
          this.sizeScale = options.sizeScale || 1;
          this.speedScale = options.speedScale || 1;
          this.maxParticles = options.maxParticles || 120;
          this.onStats = options.onStats || null;

          this.particles = [];
          this.effects = [];
          this.poppedCount = 0;
          this.width = 0;
          this.height = 0;

          this.resize();
          this.resizeObserver = new ResizeObserver(() => this.resize());
          this.resizeObserver.observe(this.container);

          // Click-to-pop inside the preview box
          this.container.addEventListener('pointerdown', (e) => {
            const rect = this.container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            this.tryPopAt(x, y, 12);
          });

          this.loop = this.loop.bind(this);
          requestAnimationFrame(this.loop);
        }

        resize() {
          const rect = this.container.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          this.width = rect.width;
          this.height = rect.height;
          this.canvas.width = Math.floor(this.width * dpr);
          this.canvas.height = Math.floor(this.height * dpr);
          this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        randomColor() {
          const list = PALETTES[this.paletteKey] || PALETTES.rainbow;
          return list[Math.floor(Math.random() * list.length)];
        }

        spawnAt(x, y, count = this.burstCount, isHero = false) {
          for (let i = 0; i < count; i++) {
            if (this.particles.length >= this.maxParticles) {
              this.particles.shift();
            }
            const hero = isHero && i === 0;
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15;
            const spd = (hero ? 1.4 : 1.1 + Math.random() * 2.4) * this.speedScale;

            let baseR = (8 + Math.random() * 12) * this.sizeScale;
            if (hero) baseR = (22 + Math.random() * 10) * this.sizeScale;
            if (this.mode === 'puffs') baseR *= 1.35;

            this.particles.push({
              x,
              y,
              vx: Math.cos(angle) * spd,
              vy: Math.sin(angle) * spd - 0.7 * this.speedScale,
              mode: this.mode,
              color: this.randomColor(),
              secondary: this.randomColor(),
              baseRadius: baseR,
              radius: baseR * 0.25,
              life: 0,
              maxLife: (hero ? 125 : 70 + Math.random() * 75) / this.speedScale,
              buoyancy: (0.032 + Math.random() * 0.035) * this.speedScale,
              drag: 0.96,
              swayAmp: 0.3 + Math.random() * 0.65,
              swayFreq: 0.045 + Math.random() * 0.04,
              phase: Math.random() * Math.PI * 2,
              rot: Math.random() * Math.PI * 2,
              rotSpeed: (Math.random() - 0.5) * 0.16,
              shape: Math.floor(Math.random() * 3), // For confetti
              popping: false,
              popTimer: 0,
              dead: false
            });
          }
        }

        popNearby(x, y, radius = 90) {
          let popped = 0;
          for (const p of this.particles) {
            if (p.popping || p.dead) continue;
            const dx = p.x - x;
            const dy = p.y - y;
            if (dx * dx + dy * dy <= radius * radius) {
              this.triggerPop(p, popped > 0);
              popped++;
            }
          }
        }

        tryPopAt(x, y, pad = 10) {
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            if (p.popping || p.dead) continue;
            const dx = p.x - x;
            const dy = p.y - y;
            const hitR = p.radius + pad;
            if (dx * dx + dy * dy <= hitR * hitR) {
              this.triggerPop(p, false);
              return true;
            }
          }
          return false;
        }

        triggerPop(p, silent = false) {
          if (p.popping || p.dead) return;
          p.popping = true;
          p.popTimer = 0;
          this.poppedCount++;
          if (!silent) playPop(p.baseRadius / 16);
        }

        spawnPopBurst(p) {
          // 1. Expanding shockwave ring
          this.effects.push({
            type: 'ring',
            x: p.x,
            y: p.y,
            r: p.radius * 0.85,
            maxR: p.radius * 2.15,
            color: p.color,
            life: 0,
            maxLife: 15
          });

          // 2. 6-10 glossy micro-droplets
          const drops = 6 + Math.floor(Math.random() * 5);
          for (let i = 0; i < drops; i++) {
            const a = (Math.PI * 2 * i) / drops + (Math.random() - 0.5) * 0.45;
            const spd = 1.8 + Math.random() * 3.4;
            this.effects.push({
              type: 'droplet',
              x: p.x + Math.cos(a) * p.radius * 0.45,
              y: p.y + Math.sin(a) * p.radius * 0.45,
              vx: Math.cos(a) * spd,
              vy: Math.sin(a) * spd,
              r: 1.5 + Math.random() * 2.6,
              color: Math.random() < 0.72 ? p.color : '#ffffff',
              life: 0,
              maxLife: 16 + Math.random() * 12
            });
          }

          // 3. Tiny starburst lines
          for (let i = 0; i < 6; i++) {
            const a = (Math.PI * 2 * i) / 6 + Math.random() * 0.3;
            this.effects.push({
              type: 'line',
              x: p.x,
              y: p.y,
              a,
              r1: p.radius * 0.7,
              r2: p.radius * 1.3,
              life: 0,
              maxLife: 11
            });
          }
        }

        drawBubble(ctx, p) {
          const wobble = Math.sin(p.life * 0.14 + p.phase) * 0.06;
          ctx.scale(1 + wobble, 1 - wobble);
          const r = p.radius;

          // Translucent glossy radial fill
          const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.08, 0, 0, r);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.26)');
          grad.addColorStop(0.52, hexToRgba(p.color, 0.14));
          grad.addColorStop(0.84, hexToRgba(p.color, 0.46));
          grad.addColorStop(1, hexToRgba(p.secondary, 0.85));

          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          // Iridescent rim stroke
          ctx.lineWidth = Math.max(1.1, r * 0.07);
          const rim = ctx.createLinearGradient(-r, -r, r, r);
          rim.addColorStop(0, 'rgba(255, 255, 255, 0.88)');
          rim.addColorStop(0.5, hexToRgba(p.color, 0.92));
          rim.addColorStop(1, hexToRgba(p.secondary, 0.92));
          ctx.strokeStyle = rim;
          ctx.stroke();

          // Curved top-left specular highlight arc
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.72, Math.PI * 1.12, Math.PI * 1.48);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.lineWidth = Math.max(1.5, r * 0.11);
          ctx.lineCap = 'round';
          ctx.stroke();

          // Secondary bottom-right reflection dot
          ctx.beginPath();
          ctx.arc(r * 0.35, r * 0.36, Math.max(1.2, r * 0.11), 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
          ctx.fill();
        }

        drawFizz(ctx, p) {
          const r = p.radius;
          ctx.rotate(p.rot);
          ctx.shadowBlur = 12;
          ctx.shadowColor = p.color;

          // 4-point glowing star
          ctx.beginPath();
          const spikes = 4;
          const inner = r * 0.32;
          for (let i = 0; i < spikes * 2; i++) {
            const rad = i % 2 === 0 ? r : inner;
            const a = (i * Math.PI) / spikes;
            const px = Math.cos(a) * rad;
            const py = Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = hexToRgba(p.color, 0.92);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }

        drawConfetti(ctx, p) {
          const r = p.radius;
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;

          if (p.shape === 0) {
            // Rounded pill
            ctx.beginPath();
            ctx.roundRect(-r * 0.75, -r * 0.35, r * 1.5, r * 0.7, r * 0.35);
            ctx.fill();
          } else if (p.shape === 1) {
            // Mini triangle
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.75);
            ctx.lineTo(r * 0.7, r * 0.6);
            ctx.lineTo(-r * 0.7, r * 0.6);
            ctx.closePath();
            ctx.fill();
          } else {
            // Crisp circle
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        drawPuff(ctx, p) {
          const r = p.radius;
          const fade = Math.max(0, 1 - p.life / p.maxLife);
          ctx.globalAlpha = fade * 0.8;
          const lobes = [
            { x: 0, y: 0, s: 1 },
            { x: -r * 0.45, y: r * 0.14, s: 0.72 },
            { x: r * 0.45, y: r * 0.1, s: 0.74 },
            { x: 0, y: -r * 0.34, s: 0.7 }
          ];
          lobes.forEach((l) => {
            const g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, r * l.s);
            g.addColorStop(0, hexToRgba(p.color, 0.85));
            g.addColorStop(0.6, hexToRgba(p.color, 0.32));
            g.addColorStop(1, hexToRgba(p.color, 0));
            ctx.beginPath();
            ctx.arc(l.x, l.y, r * l.s, 0, Math.PI * 2);
            ctx.fillStyle = g;
            ctx.fill();
          });
        }

        loop() {
          const ctx = this.ctx;
          ctx.clearRect(0, 0, this.width, this.height);

          // Update & draw particles
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life++;

            if (p.popping) {
              p.popTimer++;
              p.radius = p.baseRadius * (1 + p.popTimer * 0.05);
              if (p.popTimer >= 3) {
                this.spawnPopBurst(p);
                p.dead = true;
              }
            } else {
              if (p.life < 10) {
                const t = p.life / 10;
                p.radius = p.baseRadius * (0.25 + 0.75 * (1 - Math.pow(1 - t, 3)));
              } else {
                p.radius = p.baseRadius;
              }

              p.vx *= p.drag;
              p.vy *= p.drag;
              p.vy -= p.buoyancy;
              p.x += p.vx + Math.sin(p.life * p.swayFreq + p.phase) * p.swayAmp;
              p.y += p.vy;
              p.rot += p.rotSpeed;

              if (p.life >= p.maxLife || p.y < 14) {
                this.triggerPop(p, true);
              }
            }

            if (p.dead) {
              this.particles.splice(i, 1);
              continue;
            }

            ctx.save();
            ctx.translate(p.x, p.y);
            if (p.mode === 'bubbles') this.drawBubble(ctx, p);
            else if (p.mode === 'fizz') this.drawFizz(ctx, p);
            else if (p.mode === 'confetti') this.drawConfetti(ctx, p);
            else this.drawPuff(ctx, p);
            ctx.restore();
          }

          // Update & draw pop effects
          for (let i = this.effects.length - 1; i >= 0; i--) {
            const e = this.effects[i];
            e.life++;
            const prog = e.life / e.maxLife;
            if (prog >= 1) {
              this.effects.splice(i, 1);
              continue;
            }

            ctx.save();
            if (e.type === 'ring') {
              const curR = e.r + (e.maxR - e.r) * (1 - Math.pow(1 - prog, 3));
              ctx.beginPath();
              ctx.arc(e.x, e.y, Math.max(0.5, curR), 0, Math.PI * 2);
              ctx.strokeStyle = hexToRgba(e.color, (1 - prog) * 0.85);
              ctx.lineWidth = Math.max(0.6, 2.2 * (1 - prog));
              ctx.stroke();
            } else if (e.type === 'droplet') {
              e.x += e.vx;
              e.y += e.vy;
              e.vy += 0.1;
              e.vx *= 0.94;
              ctx.beginPath();
              ctx.arc(e.x, e.y, Math.max(0.4, e.r * (1 - prog * 0.7)), 0, Math.PI * 2);
              ctx.fillStyle = e.color === '#ffffff'
                ? `rgba(255,255,255,${1 - prog})`
                : hexToRgba(e.color, 1 - prog);
              ctx.fill();
            } else if (e.type === 'line') {
              const r1 = e.r1 + prog * 8;
              const r2 = e.r2 + prog * 14;
              ctx.beginPath();
              ctx.moveTo(e.x + Math.cos(e.a) * r1, e.y + Math.sin(e.a) * r1);
              ctx.lineTo(e.x + Math.cos(e.a) * r2, e.y + Math.sin(e.a) * r2);
              ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - prog) * 0.8})`;
              ctx.lineWidth = 1.4;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
            ctx.restore();
          }

          if (this.onStats) {
            this.onStats(this.particles.length, this.poppedCount);
          }

          requestAnimationFrame(this.loop);
        }
      }

      // ==========================================
      // 4. INITIALIZE MAIN PREVIEW BOX + DEMO
      // ==========================================
      const mainStageBox = document.getElementById('main-stage-box');
      const mainCanvas = document.getElementById('main-canvas');
      const mainTextarea = document.getElementById('main-textarea');
      const statActive = document.getElementById('stat-active');
      const statPopped = document.getElementById('stat-popped');

      const mainEngine = new BubbleCanvasEngine(mainStageBox, mainCanvas, {
        mode: 'bubbles',
        palette: 'rainbow',
        burstCount: 4,
        onStats: (active, popped) => {
          statActive.textContent = active;
          statPopped.textContent = popped;
        }
      });

      let demoTimer = null;
      let isDemoRunning = false;

      function stopDemo() {
        if (!isDemoRunning) return;
        isDemoRunning = false;
        if (demoTimer) {
          clearTimeout(demoTimer);
          demoTimer = null;
        }
      }

      function runAutoDemo() {
        stopDemo();
        isDemoRunning = true;
        mainTextarea.value = '';
        const phrase = 'Watch colorful bubbles pop as you type! ✨';
        let idx = 0;

        function step() {
          if (!isDemoRunning) return;
          if (idx < phrase.length) {
            const ch = phrase[idx];
            mainTextarea.value += ch;
            const pos = getCaretCoordinatesRelativeTo(mainTextarea, mainStageBox);
            mainEngine.spawnAt(pos.x, pos.y, ch === ' ' ? 3 : mainEngine.burstCount, ch === ' ');
            idx++;
            demoTimer = setTimeout(step, 75 + Math.random() * 55);
          } else {
            isDemoRunning = false;
          }
        }
        demoTimer = setTimeout(step, 300);
      }

      mainTextarea.addEventListener('pointerdown', () => {
        if (isDemoRunning) {
          stopDemo();
          mainTextarea.value = '';
        }
      });

      mainTextarea.addEventListener('keydown', (e) => {
        if (isDemoRunning) {
          stopDemo();
          mainTextarea.value = '';
        }
        if (e.key === 'Backspace') {
          const pos = getCaretCoordinatesRelativeTo(mainTextarea, mainStageBox);
          mainEngine.popNearby(pos.x, pos.y, 100);
        } else if (e.key === 'Enter') {
          const pos = getCaretCoordinatesRelativeTo(mainTextarea, mainStageBox);
          mainEngine.spawnAt(pos.x, pos.y, mainEngine.burstCount + 4, true);
          playBloop(0.85);
        }
      });

      mainTextarea.addEventListener('input', (e) => {
        const pos = getCaretCoordinatesRelativeTo(mainTextarea, mainStageBox);
        const lastChar = mainTextarea.value.slice(-1);
        if (e.inputType && e.inputType.startsWith('delete')) return;

        if (lastChar === ' ') {
          mainEngine.spawnAt(pos.x, pos.y, Math.max(2, mainEngine.burstCount - 1), true);
          playBloop(0.75);
        } else {
          mainEngine.spawnAt(pos.x, pos.y, mainEngine.burstCount, false);
          playBloop(1 + Math.random() * 0.25);
        }
      });

      // ==========================================
      // 5. INITIALIZE MINI VARIANT BOXES
      // ==========================================
      const searchEngine = new BubbleCanvasEngine(
        document.getElementById('search-stage-box'),
        document.getElementById('search-canvas'),
        { mode: 'bubbles', palette: 'neon', burstCount: 3, sizeScale: 0.72, speedScale: 1.15 }
      );

      const searchInput = document.getElementById('search-variant-input');
      searchInput.addEventListener('input', () => {
        const pos = getCaretCoordinatesRelativeTo(searchInput, document.getElementById('search-stage-box'));
        searchEngine.spawnAt(pos.x, pos.y, 3, false);
        playBloop(1.25);
      });

      const chatStageBox = document.getElementById('chat-stage-box');
      const chatEngine = new BubbleCanvasEngine(
        chatStageBox,
        document.getElementById('chat-canvas'),
        { mode: 'bubbles', palette: 'cotton', burstCount: 3, sizeScale: 0.85 }
      );

      const chatInput = document.getElementById('chat-variant-input');
      const chatToast = document.getElementById('chat-toast');
      let toastTimer = null;

      chatInput.addEventListener('input', () => {
        const pos = getCaretCoordinatesRelativeTo(chatInput, chatStageBox);
        chatEngine.spawnAt(pos.x, pos.y, 3, false);
        playBloop(1.05);
      });

      document.getElementById('chat-variant-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const rect = chatStageBox.getBoundingClientRect();
        chatEngine.spawnAt(rect.width * 0.5, rect.height * 0.75, 12, true);
        playBloop(0.9);
        chatInput.value = '';
        chatToast.classList.remove('opacity-0', 'translate-y-2');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          chatToast.classList.add('opacity-0', 'translate-y-2');
        }, 1800);
      });

      // ==========================================
      // 6. UI CONTROLS, TABS, THEME, COPY, SEARCH
      // ==========================================
      function setMainMode(mode) {
        mainEngine.mode = mode;

        // Update Playground Pills
        document.querySelectorAll('.mode-pill').forEach((btn) => {
          const active = btn.dataset.mode === mode;
          btn.className = active
            ? 'mode-pill px-3 py-1 rounded-full text-xs font-semibold bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm transition-all'
            : 'mode-pill px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 transition-all';
        });

        // Update Sidebar Preset Buttons
        document.querySelectorAll('.sidebar-preset-btn').forEach((btn) => {
          const active = btn.dataset.preset === mode;
          btn.className = active
            ? 'sidebar-preset-btn w-full text-left flex items-center justify-between px-2 py-1.5 rounded-md font-medium bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-500/20'
            : 'sidebar-preset-btn w-full text-left flex items-center justify-between px-2 py-1.5 rounded-md text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors';
        });

        // Visual burst feedback
        mainEngine.spawnAt(mainEngine.width / 2, mainEngine.height / 2, 6, true);
        playBloop(1.1);
      }

      document.querySelectorAll('.mode-pill').forEach((btn) => {
        btn.addEventListener('click', () => setMainMode(btn.dataset.mode));
      });

      document.querySelectorAll('.sidebar-preset-btn, .mobile-preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          setMainMode(btn.dataset.preset);
          document.getElementById('mobile-drawer').classList.add('hidden');
          document.getElementById('preview').scrollIntoView({ behavior: 'smooth' });
        });
      });

      document.querySelectorAll('.palette-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          mainEngine.paletteKey = btn.dataset.palette;
          document.querySelectorAll('.palette-pill').forEach((b) => {
            const active = b === btn;
            b.classList.toggle('border-2', active);
            b.classList.toggle('border-pink-500', active);
            b.classList.toggle('font-semibold', active);
            b.classList.toggle('border', !active);
          });
          mainEngine.spawnAt(mainEngine.width / 2, mainEngine.height / 2, 6, false);
          playBloop(1.15);
        });
      });

      // Sliders
      document.getElementById('slider-burst').addEventListener('input', (e) => {
        mainEngine.burstCount = Number(e.target.value);
        document.getElementById('val-burst').textContent = `${e.target.value} / key`;
      });

      document.getElementById('slider-size').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        mainEngine.sizeScale = v;
        document.getElementById('val-size').textContent = v < 0.9 ? 'Small' : v > 1.2 ? 'Large' : 'Medium';
      });

      document.getElementById('slider-speed').addEventListener('input', (e) => {
        const v = Number(e.target.value);
        mainEngine.speedScale = v;
        document.getElementById('val-speed').textContent = v < 0.85 ? 'Slow' : v > 1.25 ? 'Fast' : 'Normal';
      });

      // Preview / Code Tabs
      const tabPreviewBtn = document.getElementById('tab-preview-btn');
      const tabCodeBtn = document.getElementById('tab-code-btn');
      const panelPreview = document.getElementById('panel-preview');
      const panelCode = document.getElementById('panel-code');

      tabPreviewBtn.addEventListener('click', () => {
        panelPreview.classList.remove('hidden');
        panelCode.classList.add('hidden');
        tabPreviewBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white shadow-sm transition-all';
        tabCodeBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all';
      });

      tabCodeBtn.addEventListener('click', () => {
        panelCode.classList.remove('hidden');
        panelPreview.classList.add('hidden');
        tabCodeBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white shadow-sm transition-all';
        tabPreviewBtn.className = 'px-3 py-1 rounded-md text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all';
      });

      // Replay & Clear
      document.getElementById('replay-demo-btn').addEventListener('click', () => {
        tabPreviewBtn.click();
        runAutoDemo();
      });

      document.getElementById('clear-input-btn').addEventListener('click', () => {
        stopDemo();
        mainTextarea.value = '';
        mainTextarea.focus();
      });

      // Sound Toggles (Synced between Navbar & Card)
      function syncSoundUI() {
        document.getElementById('nav-sound-on').classList.toggle('hidden', !globalSoundEnabled);
        document.getElementById('nav-sound-off').classList.toggle('hidden', globalSoundEnabled);
        document.getElementById('card-sound-label').textContent = globalSoundEnabled ? 'Sound ON' : 'Sound OFF';
        document.getElementById('card-sound-dot').className = globalSoundEnabled
          ? 'w-2 h-2 rounded-full bg-emerald-500'
          : 'w-2 h-2 rounded-full bg-zinc-400';
      }

      function toggleSound() {
        globalSoundEnabled = !globalSoundEnabled;
        syncSoundUI();
        if (globalSoundEnabled) playBloop(1.1);
      }

      document.getElementById('nav-sound-btn').addEventListener('click', toggleSound);
      document.getElementById('card-sound-btn').addEventListener('click', toggleSound);

      // Dark / Light Theme Toggle
      document.getElementById('theme-toggle-btn').addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        document.getElementById('theme-sun').classList.toggle('hidden', !isDark);
        document.getElementById('theme-moon').classList.toggle('hidden', isDark);
      });

      // Package Manager Tabs
      const PM_COMMANDS = {
        npm: '<span class="text-pink-400">npx</span> bubble-ui@latest add bubble-pop-input',
        pnpm: '<span class="text-pink-400">pnpm</span> dlx bubble-ui@latest add bubble-pop-input',
        yarn: '<span class="text-pink-400">npx</span> bubble-ui@latest add bubble-pop-input',
        bun: '<span class="text-pink-400">bunx</span> --bun bubble-ui@latest add bubble-pop-input'
      };

      document.querySelectorAll('.pm-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('.pm-tab').forEach((t) => {
            t.className = 'pm-tab px-2.5 py-1 rounded text-zinc-400 hover:text-white';
          });
          tab.className = 'pm-tab px-2.5 py-1 rounded bg-zinc-800 text-white font-semibold';
          document.getElementById('install-cmd-text').innerHTML = PM_COMMANDS[tab.dataset.pm];
        });
      });

      // Copy Buttons (with execCommand fallback for iFrame safety)
      document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetEl = document.getElementById(btn.dataset.copyTarget);
          if (!targetEl) return;
          const text = targetEl.innerText;

          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (_) {}
          document.body.removeChild(ta);

          const labelSpan = btn.querySelector('span');
          const orig = labelSpan.textContent;
          labelSpan.textContent = 'Copied!';
          setTimeout(() => { labelSpan.textContent = orig; }, 1600);
        });
      });

      // Mobile Drawer
      const mobileDrawer = document.getElementById('mobile-drawer');
      document.getElementById('mobile-menu-btn').addEventListener('click', () => mobileDrawer.classList.remove('hidden'));
      document.getElementById('close-mobile-drawer').addEventListener('click', () => mobileDrawer.classList.add('hidden'));
      document.getElementById('mobile-drawer-backdrop').addEventListener('click', () => mobileDrawer.classList.add('hidden'));
      document.querySelectorAll('.mobile-nav-link').forEach((a) => {
        a.addEventListener('click', () => mobileDrawer.classList.add('hidden'));
      });

      // Quick-Jump Search Modal (⌘K)
      const searchModal = document.getElementById('search-modal');
      const modalSearchInput = document.getElementById('modal-search-input');

      function openSearch() {
        searchModal.classList.remove('hidden');
        searchModal.classList.add('flex');
        modalSearchInput.value = '';
        modalSearchInput.focus();
      }
      function closeSearch() {
        searchModal.classList.add('hidden');
        searchModal.classList.remove('flex');
      }

      document.getElementById('open-search-btn').addEventListener('click', openSearch);
      document.getElementById('search-backdrop').addEventListener('click', closeSearch);
      window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          openSearch();
        } else if (e.key === 'Escape') {
          closeSearch();
        }
      });

      document.querySelectorAll('.search-item').forEach((item) => {
        item.addEventListener('click', () => {
          closeSearch();
          const target = document.querySelector(item.dataset.jump);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
      });

      modalSearchInput.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        document.querySelectorAll('.search-item').forEach((item) => {
          item.classList.toggle('hidden', !item.textContent.toLowerCase().includes(q));
        });
      });

      // Right Sidebar Scroll-Spy
      const sections = ['preview', 'playground', 'installation', 'usage', 'variants', 'props'];
      const tocLinks = document.querySelectorAll('.toc-link');
      window.addEventListener('scroll', () => {
        let current = sections[0];
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 140) {
            current = id;
          }
        }
        tocLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${current}`;
          link.className = active
            ? 'toc-link block pl-3 -ml-px border-l-2 border-pink-500 text-pink-600 dark:text-pink-400'
            : 'toc-link block pl-3 -ml-px border-l-2 border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white';
        });
      }, { passive: true });

      // Start initial auto-demo on load
      window.addEventListener('load', () => {
        runAutoDemo();
      });
    })();