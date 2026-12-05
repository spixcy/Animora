(function () {
            'use strict';

            // =========================================================================
            // 1. AMBIENT BACKGROUND DECORATION (PASTEL STARS & PAW PRINTS)
            // =========================================================================
            const ambientDecor = document.getElementById('ambientDecor');
            const starPositions = [
                { x: '8%',  y: '18%', size: 22, color: '#F5D77F', dur: '4.2s', delay: '0s' },
                { x: '16%', y: '72%', size: 26, color: '#B8B5E8', dur: '5.1s', delay: '0.6s' },
                { x: '86%', y: '20%', size: 24, color: '#F5D77F', dur: '4.7s', delay: '0.3s' },
                { x: '91%', y: '62%', size: 20, color: '#B8B5E8', dur: '5.4s', delay: '1.1s' },
                { x: '24%', y: '26%', size: 15, color: '#B8B5E8', dur: '3.9s', delay: '0.8s' },
                { x: '76%', y: '74%', size: 18, color: '#F5D77F', dur: '4.6s', delay: '1.4s' },
                { x: '11%', y: '48%', size: 16, color: '#FFB5C2', dur: '4.8s', delay: '0.4s' },
                { x: '82%', y: '42%', size: 16, color: '#F5D77F', dur: '4.1s', delay: '0.9s' }
            ];

            starPositions.forEach((s) => {
                const el = document.createElement('div');
                el.className = 'ambient-star';
                el.style.left = s.x;
                el.style.top = s.y;
                el.style.setProperty('--dur', s.dur);
                el.style.setProperty('--delay', s.delay);
                el.innerHTML = `
                    <svg width="${s.size}" height="${s.size}" viewBox="0 0 28 28" fill="none">
                        <path d="M14 2 C15 10, 18 13, 26 14 C18 15, 15 18, 14 26 C13 18, 10 15, 2 14 C10 13, 13 10, 14 2 Z"
                              fill="${s.color}" stroke="#231F42" stroke-width="2" stroke-linejoin="round"/>
                    </svg>
                `;
                ambientDecor.appendChild(el);
            });

            // =========================================================================
            // 2. PROCEDURAL WEB AUDIO API SOUND ENGINE (ZERO EXTERNAL FILES)
            // =========================================================================
            class NekoAudio {
                constructor() {
                    this.ctx = null;
                    this.muted = false;
                }
                ensure() {
                    if (this.muted) return null;
                    if (!this.ctx) {
                        const AudioCtx = window.AudioContext || window.webkitAudioContext;
                        if (AudioCtx) this.ctx = new AudioCtx();
                    }
                    if (this.ctx && this.ctx.state === 'suspended') {
                        this.ctx.resume().catch(() => {});
                    }
                    return this.ctx;
                }
                playPop(pitch = 520) {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(pitch, now);
                    osc.frequency.exponentialRampToValueAtTime(pitch * 1.65, now + 0.09);
                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.13);
                }
                playWhoosh() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;
                    // Filtered noise burst for crisp anime "whoosh"
                    const bufferSize = Math.floor(ctx.sampleRate * 0.16);
                    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
                    const data = buffer.getChannelData(0);
                    for (let i = 0; i < bufferSize; i++) {
                        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
                    }
                    const noise = ctx.createBufferSource();
                    noise.buffer = buffer;

                    const filter = ctx.createBiquadFilter();
                    filter.type = 'bandpass';
                    filter.frequency.setValueAtTime(750, now);
                    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.14);
                    filter.Q.value = 1.6;

                    const gain = ctx.createGain();
                    gain.gain.setValueAtTime(0.12, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

                    noise.connect(filter);
                    filter.connect(gain);
                    gain.connect(ctx.destination);
                    noise.start(now);

                    // Soft tactile button thump
                    const thump = ctx.createOscillator();
                    const tGain = ctx.createGain();
                    thump.type = 'triangle';
                    thump.frequency.setValueAtTime(210, now);
                    thump.frequency.exponentialRampToValueAtTime(85, now + 0.09);
                    tGain.gain.setValueAtTime(0.14, now);
                    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
                    thump.connect(tGain);
                    tGain.connect(ctx.destination);
                    thump.start(now);
                    thump.stop(now + 0.11);
                }
                playChirp() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;
                    const notes = [660, 880, 1046];
                    notes.forEach((freq, idx) => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = 'sine';
                        const start = now + idx * 0.055;
                        osc.frequency.setValueAtTime(freq, start);
                        osc.frequency.exponentialRampToValueAtTime(freq * 1.12, start + 0.09);
                        gain.gain.setValueAtTime(0.001, start);
                        gain.gain.linearRampToValueAtTime(0.085, start + 0.018);
                        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(start);
                        osc.stop(start + 0.13);
                    });
                }
                playSoftLand() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(260, now);
                    osc.frequency.exponentialRampToValueAtTime(140, now + 0.08);
                    gain.gain.setValueAtTime(0.09, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.1);
                }
            }

            const audio = new NekoAudio();
            const muteBtn = document.getElementById('muteBtn');
            const soundOnIcon = document.getElementById('soundOnIcon');
            const soundOffIcon = document.getElementById('soundOffIcon');
            const soundLabel = document.getElementById('soundLabel');

            muteBtn.addEventListener('click', () => {
                audio.muted = !audio.muted;
                soundOnIcon.classList.toggle('hidden', audio.muted);
                soundOffIcon.classList.toggle('hidden', !audio.muted);
                soundLabel.textContent = audio.muted ? 'MUTED' : 'SFX ON';
                if (!audio.muted) audio.playPop(580);
            });

            // =========================================================================
            // 3. 2D SAKUGA VFX PARTICLE SPAWNERS (ZZZ, WHOOSH, STARS, PAW PRINTS)
            // =========================================================================
            const vfxLayer = document.getElementById('vfxLayer');

            function spawnZzz(screenX, screenY) {
                const el = document.createElement('div');
                el.className = 'zzz-particle';
                const glyphs = ['z', 'Z', 'Z'];
                el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
                el.style.left = `${screenX + (Math.random() * 14 - 4)}px`;
                el.style.top = `${screenY - 12}px`;
                el.style.fontSize = `${14 + Math.random() * 9}px`;
                vfxLayer.appendChild(el);
                setTimeout(() => el.remove(), 2150);
            }

            function spawnWhoosh(screenX, screenY) {
                const el = document.createElement('div');
                el.className = 'whoosh-text';
                el.textContent = 'whoosh!';
                el.style.left = `${screenX}px`;
                el.style.top = `${screenY - 14}px`;
                vfxLayer.appendChild(el);
                setTimeout(() => el.remove(), 700);
            }

            function spawnStarAndPawBurst(screenX, screenY, includeHearts = false) {
                const count = includeHearts ? 11 : 10;
                for (let i = 0; i < count; i++) {
                    const el = document.createElement('div');
                    el.className = 'vfx-burst';
                    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.17);
                    const dist = 48 + Math.random() * 58;
                    const tx = Math.cos(angle) * dist;
                    const ty = Math.sin(angle) * dist - 14;
                    const rot = `${Math.round(Math.random() * 160 - 80)}deg`;

                    el.style.left = `${screenX}px`;
                    el.style.top = `${screenY}px`;
                    el.style.setProperty('--tx', `${tx.toFixed(1)}px`);
                    el.style.setProperty('--ty', `${ty.toFixed(1)}px`);
                    el.style.setProperty('--rot', rot);
                    el.style.setProperty('--dur', `${(0.55 + Math.random() * 0.25).toFixed(2)}s`);

                    if (includeHearts && i % 3 === 0) {
                        el.innerHTML = `
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M12 21s-7.5-4.8-9.2-9.2C1.6 8.6 3.7 5.5 6.8 5.5c1.9 0 3.6 1 5.2 2.8 1.6-1.8 3.3-2.8 5.2-2.8 3.1 0 5.2 3.1 4 6.3C19.5 16.2 12 21 12 21z"
                                      fill="#FFB5C2" stroke="#231F42" stroke-width="2" stroke-linejoin="round"/>
                            </svg>
                        `;
                    } else if (i % 3 === 1) {
                        // Cute paw print SVG
                        el.innerHTML = `
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <ellipse cx="12" cy="15.5" rx="4.5" ry="3.6" fill="#FFB5C2" stroke="#231F42" stroke-width="1.8"/>
                                <circle cx="6.8" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.6"/>
                                <circle cx="12" cy="8.2" r="2.2" fill="#FFB5C2" stroke="#231F42" stroke-width="1.6"/>
                                <circle cx="17.2" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.6"/>
                            </svg>
                        `;
                    } else {
                        // Crisp 4-point sakuga star SVG
                        const starColor = i % 2 === 0 ? '#F5D77F' : '#B8B5E8';
                        el.innerHTML = `
                            <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                                <path d="M14 2 C15 10, 18 13, 26 14 C18 15, 15 18, 14 26 C13 18, 10 15, 2 14 C10 13, 13 10, 14 2 Z"
                                      fill="${starColor}" stroke="#231F42" stroke-width="2.1" stroke-linejoin="round"/>
                            </svg>
                        `;
                    }

                    vfxLayer.appendChild(el);
                    setTimeout(() => el.remove(), 860);
                }
            }

            // =========================================================================
            // 4. SAKUGA-VFX DOCS DRAWER LOGIC
            // =========================================================================
            const docsShell = document.getElementById('docsShell');
            const docsToggleBtn = document.getElementById('docsToggleBtn');
            const docsCodeView = document.getElementById('docsCodeView');
            const docsTabs = document.querySelectorAll('.docs-tab');
            const copyDocBtn = document.getElementById('copyDocBtn');
            const copyBtnLabel = document.getElementById('copyBtnLabel');

            const DOC_SNIPPETS = {
                css: `/* Sakuga 3D Pill Button Press & Floating Zzz Keyframes */
.pill-segment.is-active {
  background: linear-gradient(180deg, #FFFFFF 0%, #ECEBFA 100%);
  transform: translateY(-9px);
  border: 3.5px solid #231F42;
  border-radius: 20px;
  box-shadow: 0 9px 0 -2px #B8B5E8, 0 9px 0 1px #231F42;
}

.pill-segment.is-pressed {
  animation: sakugaButtonPress 0.36s cubic-bezier(0.22, 1.4, 0.36, 1);
}

@keyframes sakugaButtonPress {
  0%   { transform: translateY(-4px) scale(1, 1); }
  30%  { transform: translateY(7px) scale(1.03, 0.90); }
  65%  { transform: translateY(-12px) scale(0.98, 1.04); }
  100% { transform: translateY(-9px) scale(1, 1); }
}

@keyframes zzzFloat {
  0%   { opacity: 0; transform: translate(0, 0) scale(0.55) rotate(-10deg); }
  22%  { opacity: 0.95; transform: translate(8px, -16px) scale(1) rotate(4deg); }
  100% { opacity: 0; transform: translate(26px, -62px) scale(1.22) rotate(14deg); }
}`,

                svg: `<!-- Sakuga 4-Point Sparkle Star & Pink Toe-Bean Paw VFX -->
<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
  <path d="M14 2 C15 10, 18 13, 26 14 C18 15, 15 18, 14 26
           C13 18, 10 15, 2 14 C10 13, 13 10, 14 2 Z"
        fill="#F5D77F" stroke="#231F42" stroke-width="2.1" stroke-linejoin="round"/>
</svg>

<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
  <ellipse cx="12" cy="15.5" rx="4.5" ry="3.6" fill="#FFB5C2" stroke="#231F42" stroke-width="1.8"/>
  <circle cx="6.8" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.6"/>
  <circle cx="12" cy="8.2" r="2.2" fill="#FFB5C2" stroke="#231F42" stroke-width="1.6"/>
  <circle cx="17.2" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.6"/>
</svg>`,

                prompt: `Build a single-file interactive 3D Segmented Pill Navigation Bar ('Home', 'Profile', 'Settings') with ONE studio-quality, cel-shaded Three.js chibi calico cat:
- Camera: fov 26 PerspectiveCamera, transparent WebGL canvas, 3-step MeshToonMaterial gradientMap, and #231F42 BackSide inverted-hull ink outlines.
- Cohesive 3D Rig: LatheGeometry mochi torso with canvas-painted calico patches, vertex-sculpted chubby-cheek SphereGeometry head rotated so u=0.5 faces +Z, 1024x1024 UV-painted anime face textures ('awake', 'blink', 'sleep'), beveled ExtrudeGeometry ears with pink inner ears, stubby capsule paws with pink toe beans, and CatmullRomCurve3 TubeGeometry tail.
- Depth-Occluded Choreography: Sync an invisible depthWrite:true / colorWrite:false box to the pill nav rect. On tab switch, the cat hops, ducks behind the pill bar, glides to the target tab, reaches a paw over the top lip to physically press the button down with a 'whoosh!' + star/paw burst, then arcs onto the top to loaf and sleep with rising Zzz particles. Clicking the active tab triggers a celebratory 360° hop & paw wave without ever leaving the button.`
            };

            let activeDocTab = 'css';
            docsCodeView.textContent = DOC_SNIPPETS[activeDocTab];

            docsToggleBtn.addEventListener('click', () => {
                const isOpen = docsShell.classList.toggle('is-open');
                docsToggleBtn.setAttribute('aria-expanded', String(isOpen));
                audio.playPop(isOpen ? 560 : 420);
            });

            docsTabs.forEach((tab) => {
                tab.addEventListener('click', () => {
                    activeDocTab = tab.dataset.docTab;
                    docsTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
                    docsCodeView.textContent = DOC_SNIPPETS[activeDocTab];
                    copyBtnLabel.textContent = activeDocTab === 'prompt' ? 'Copy Prompt' : 'Copy Snippet';
                    audio.playPop(620);
                });
            });

            copyDocBtn.addEventListener('click', () => {
                const text = DOC_SNIPPETS[activeDocTab];
                let copied = false;
                try {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    copied = document.execCommand('copy');
                    document.body.removeChild(ta);
                } catch (e) {
                    copied = false;
                }
                if (!copied && navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text).catch(() => {});
                }
                const prev = copyBtnLabel.textContent;
                copyBtnLabel.textContent = 'Copied! ✓';
                audio.playChirp();
                setTimeout(() => {
                    copyBtnLabel.textContent = prev;
                }, 1600);
            });

            // =========================================================================
            // 5. THREE.JS STUDIO-QUALITY 3D CHIBI CALICO CAT RIG & CHOREOGRAPHY
            // =========================================================================
            function initThreeScene() {
                if (typeof THREE === 'undefined') return;

                const canvas = document.getElementById('webglCanvas');
                const pillNav = document.getElementById('pillNav');
                const segments = Array.from(document.querySelectorAll('.pill-segment'));
                const statusText = document.getElementById('statusText');
                const statusDot = document.getElementById('statusDot');

                // Renderer setup (transparent, antialiased, sRGB)
                const renderer = new THREE.WebGLRenderer({
                    canvas,
                    alpha: true,
                    antialias: true,
                    powerPreference: 'high-performance'
                });
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
                renderer.setSize(window.innerWidth, window.innerHeight, false);
                if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
                    renderer.outputColorSpace = THREE.SRGBColorSpace;
                } else {
                    renderer.outputEncoding = THREE.sRGBEncoding;
                }
                renderer.sortObjects = true;

                const scene = new THREE.Scene();

                // Low-FOV PerspectiveCamera (fov: 26) for crisp Nendoroid figurine proportions
                const camera = new THREE.PerspectiveCamera(26, window.innerWidth / window.innerHeight, 0.1, 100);
                camera.position.set(0, 0.25, 14.5);
                camera.lookAt(0, 0, 0);

                // Soft studio cel-shading lighting
                const hemiLight = new THREE.HemisphereLight(0xFFFDF8, 0xDBD6F4, 0.96);
                scene.add(hemiLight);

                const keyLight = new THREE.DirectionalLight(0xFFFDF5, 0.68);
                keyLight.position.set(3.2, 5.8, 7.5);
                scene.add(keyLight);

                const rimLight = new THREE.DirectionalLight(0xEAE6FF, 0.42);
                rimLight.position.set(-4.5, 4.0, -5.0);
                scene.add(rimLight);

                // ---------------------------------------------------------------------
                // Smooth 3-Step Anime Toon Gradient Map (bright warm tones, zero muddy gray)
                // ---------------------------------------------------------------------
                const gradData = new Uint8Array([
                    214, 210, 224, 255,
                    240, 238, 245, 255,
                    255, 255, 255, 255
                ]);
                const toonGradient = new THREE.DataTexture(gradData, 3, 1, THREE.RGBAFormat);
                toonGradient.minFilter = THREE.NearestFilter;
                toonGradient.magFilter = THREE.NearestFilter;
                toonGradient.generateMipmaps = false;
                toonGradient.needsUpdate = true;

                const outlineMat = new THREE.MeshBasicMaterial({
                    color: 0x231F42,
                    side: THREE.BackSide
                });

                function applyColorSpace(tex) {
                    if ('colorSpace' in tex && THREE.SRGBColorSpace) {
                        tex.colorSpace = THREE.SRGBColorSpace;
                    } else {
                        tex.encoding = THREE.sRGBEncoding;
                    }
                    tex.needsUpdate = true;
                    return tex;
                }

                function createToonMat(options) {
                    return new THREE.MeshToonMaterial(Object.assign({
                        gradientMap: toonGradient
                    }, options));
                }

                function addInkOutline(mesh, scaleX = 1.048, scaleY = 1.048, scaleZ = 1.048) {
                    const hull = new THREE.Mesh(mesh.geometry, outlineMat);
                    hull.scale.set(scaleX, scaleY, scaleZ);
                    mesh.add(hull);
                    return hull;
                }

                // Universal rounded capsule geometry via LatheGeometry (works in all Three.js versions)
                function createSmoothCapsule(radius, cylinderLength, capSegs = 12, radialSegs = 24) {
                    const pts = [];
                    const half = cylinderLength * 0.5;
                    for (let i = 0; i <= capSegs; i++) {
                        const a = -Math.PI / 2 + (i / capSegs) * (Math.PI / 2);
                        pts.push(new THREE.Vector2(Math.cos(a) * radius, -half + Math.sin(a) * radius));
                    }
                    for (let i = 0; i <= capSegs; i++) {
                        const a = (i / capSegs) * (Math.PI / 2);
                        pts.push(new THREE.Vector2(Math.cos(a) * radius, half + Math.sin(a) * radius));
                    }
                    return new THREE.LatheGeometry(pts, radialSegs);
                }

                // ---------------------------------------------------------------------
                // CRISP 1024x1024 UV-PAINTED ANIME FACE TEXTURES ('awake', 'blink', 'sleep')
                // ---------------------------------------------------------------------
                function buildFaceTexture(expression) {
                    const c = document.createElement('canvas');
                    c.width = 1024;
                    c.height = 1024;
                    const ctx = c.getContext('2d');

                    // 1. Warm cream fur base
                    ctx.fillStyle = '#FFF8EC';
                    ctx.fillRect(0, 0, 1024, 1024);

                    // 2. Organic Calico Head Markings (Orange #F4A246 + Warm Brown #6B4423)
                    // Right-side forehead & ear-base calico orange patch
                    ctx.save();
                    ctx.fillStyle = '#F4A246';
                    ctx.beginPath();
                    ctx.ellipse(660, 290, 210, 165, 0.22, 0, Math.PI * 2);
                    ctx.fill();

                    // Smaller cozy orange cheek accent on right side
                    ctx.beginPath();
                    ctx.ellipse(760, 440, 115, 95, -0.15, 0, Math.PI * 2);
                    ctx.fill();

                    // Warm brown calico accent overlapping top-right crown
                    ctx.fillStyle = '#6B4423';
                    ctx.beginPath();
                    ctx.ellipse(690, 225, 118, 92, 0.18, 0, Math.PI * 2);
                    ctx.fill();

                    // Subtle cute warm brown ear-base patch on far left temple
                    ctx.beginPath();
                    ctx.ellipse(340, 250, 92, 68, -0.25, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    // Face center is at (512, 535) because SphereGeometry is rotated so u=0.5 faces +Z
                    const cx = 512;
                    const cy = 545;

                    // 3. Soft pink oval blush cheeks
                    ctx.save();
                    ctx.fillStyle = 'rgba(255, 158, 181, 0.58)';
                    ctx.beginPath();
                    ctx.ellipse(cx - 110, cy + 50, 40, 22, -0.08, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.ellipse(cx + 110, cy + 50, 40, 22, 0.08, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    // 4. Expressive Eyes
                    if (expression === 'awake') {
                        [-72, 72].forEach((dx) => {
                            const ex = cx + dx;
                            const ey = cy - 6;

                            // Main glossy dark-navy anime eye
                            ctx.fillStyle = '#231F42';
                            ctx.beginPath();
                            ctx.ellipse(ex, ey, 28, 34, 0, 0, Math.PI * 2);
                            ctx.fill();

                            // Subtle warm amber lower-iris glow
                            ctx.fillStyle = '#F4B95F';
                            ctx.beginPath();
                            ctx.ellipse(ex, ey + 15, 16, 10, 0, 0, Math.PI * 2);
                            ctx.fill();

                            // Re-mask inner pupil core so glow stays a crisp crescent
                            ctx.fillStyle = '#231F42';
                            ctx.beginPath();
                            ctx.ellipse(ex, ey + 9, 14, 10, 0, 0, Math.PI * 2);
                            ctx.fill();

                            // Large white specular sparkle (upper-left)
                            ctx.fillStyle = '#FFFFFF';
                            ctx.beginPath();
                            ctx.ellipse(ex - 9, ey - 11, 9.5, 11, -0.25, 0, Math.PI * 2);
                            ctx.fill();

                            // Tiny secondary sparkle (lower-right)
                            ctx.beginPath();
                            ctx.arc(ex + 9, ey + 11, 4.2, 0, Math.PI * 2);
                            ctx.fill();
                        });
                    } else if (expression === 'blink') {
                        // Joyful curved upward anime happy eyes (^  ^)
                        ctx.strokeStyle = '#231F42';
                        ctx.lineWidth = 12;
                        ctx.lineCap = 'round';
                        [-72, 72].forEach((dx) => {
                            const ex = cx + dx;
                            const ey = cy + 6;
                            ctx.beginPath();
                            ctx.arc(ex, ey + 8, 28, Math.PI * 1.15, Math.PI * 1.85);
                            ctx.stroke();
                        });
                    } else {
                        // Peaceful closed sleeping eyes (u  u)
                        ctx.strokeStyle = '#231F42';
                        ctx.lineWidth = 11;
                        ctx.lineCap = 'round';
                        [-72, 72].forEach((dx) => {
                            const ex = cx + dx;
                            const ey = cy - 2;
                            ctx.beginPath();
                            ctx.arc(ex, ey - 8, 26, Math.PI * 0.16, Math.PI * 0.84);
                            ctx.stroke();
                        });
                    }

                    // 5. Tiny soft pastel-teal/coral triangular nose (nod to Neko Imasu palette)
                    ctx.save();
                    ctx.fillStyle = '#87C7C5';
                    ctx.strokeStyle = '#231F42';
                    ctx.lineWidth = 5;
                    ctx.lineJoin = 'round';
                    ctx.beginPath();
                    ctx.moveTo(cx - 12, cy + 20);
                    ctx.lineTo(cx + 12, cy + 20);
                    ctx.lineTo(cx, cy + 33);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();

                    // 6. Crisp ':3' cat mouth
                    ctx.save();
                    ctx.strokeStyle = '#231F42';
                    ctx.lineWidth = 8.5;
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';
                    ctx.beginPath();
                    ctx.arc(cx - 17, cy + 43, 17, Math.PI * 0.04, Math.PI * 0.86);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.arc(cx + 17, cy + 43, 17, Math.PI * 0.14, Math.PI * 0.96);
                    ctx.stroke();
                    ctx.restore();

                    // 7. Three delicate dark-brown whiskers on each cheek
                    ctx.save();
                    ctx.strokeStyle = '#6B4423';
                    ctx.lineWidth = 5.5;
                    ctx.lineCap = 'round';
                    const whiskerRows = [
                        { dy: 20, angle: -0.14 },
                        { dy: 38, angle: 0.02 },
                        { dy: 56, angle: 0.18 }
                    ];
                    whiskerRows.forEach((w) => {
                        // Left cheek
                        ctx.beginPath();
                        ctx.moveTo(cx - 132, cy + w.dy);
                        ctx.lineTo(cx - 188, cy + w.dy + Math.sin(w.angle) * 55);
                        ctx.stroke();
                        // Right cheek
                        ctx.beginPath();
                        ctx.moveTo(cx + 132, cy + w.dy);
                        ctx.lineTo(cx + 188, cy + w.dy + Math.sin(w.angle) * 55);
                        ctx.stroke();
                    });
                    ctx.restore();

                    const tex = new THREE.CanvasTexture(c);
                    tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
                    return applyColorSpace(tex);
                }

                // Body calico texture (painted smoothly onto the LatheGeometry torso)
                function buildBodyTexture() {
                    const c = document.createElement('canvas');
                    c.width = 512;
                    c.height = 512;
                    const ctx = c.getContext('2d');
                    ctx.fillStyle = '#FFF8EC';
                    ctx.fillRect(0, 0, 512, 512);

                    // Soft calico orange saddle patch wrapping over back & right flank
                    ctx.fillStyle = '#F4A246';
                    ctx.beginPath();
                    ctx.ellipse(365, 250, 125, 130, 0.2, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.beginPath();
                    ctx.ellipse(115, 285, 88, 95, -0.2, 0, Math.PI * 2);
                    ctx.fill();

                    // Warm brown spot nestled inside the calico patch
                    ctx.fillStyle = '#6B4423';
                    ctx.beginPath();
                    ctx.ellipse(395, 225, 58, 52, -0.15, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.beginPath();
                    ctx.ellipse(95, 310, 42, 46, 0.1, 0, Math.PI * 2);
                    ctx.fill();

                    const tex = new THREE.CanvasTexture(c);
                    return applyColorSpace(tex);
                }

                // Tail calico texture (orange base transitioning to cream & brown tip)
                function buildTailTexture() {
                    const c = document.createElement('canvas');
                    c.width = 256;
                    c.height = 256;
                    const ctx = c.getContext('2d');
                    ctx.fillStyle = '#F4A246';
                    ctx.fillRect(0, 0, 256, 256);
                    // Cream band near tip
                    ctx.fillStyle = '#FFF8EC';
                    ctx.fillRect(160, 0, 52, 256);
                    // Warm brown tip
                    ctx.fillStyle = '#6B4423';
                    ctx.fillRect(204, 0, 52, 256);
                    const tex = new THREE.CanvasTexture(c);
                    return applyColorSpace(tex);
                }

                const faceTextures = {
                    awake: buildFaceTexture('awake'),
                    blink: buildFaceTexture('blink'),
                    sleep: buildFaceTexture('sleep')
                };

                // ---------------------------------------------------------------------
                // BUILD COHESIVE HIERARCHICAL 3D CHIBI CALICO CAT RIG (ONE CAT ONLY)
                // ---------------------------------------------------------------------
                const catRoot = new THREE.Group();
                scene.add(catRoot);

                // Inner rig pivot at the very bottom of the cat's belly/paws (y = 0 sits flush on button top)
                const bodyGroup = new THREE.Group();
                catRoot.add(bodyGroup);

                // 1. Plush Mochi Torso via smooth LatheGeometry
                const torsoProfile = [
                    new THREE.Vector2(0.001, 0.00),
                    new THREE.Vector2(0.28,  0.02),
                    new THREE.Vector2(0.46,  0.10),
                    new THREE.Vector2(0.55,  0.24),
                    new THREE.Vector2(0.54,  0.42),
                    new THREE.Vector2(0.47,  0.58),
                    new THREE.Vector2(0.39,  0.72),
                    new THREE.Vector2(0.26,  0.80),
                    new THREE.Vector2(0.001, 0.82)
                ];
                const bodyGeo = new THREE.LatheGeometry(torsoProfile, 40);
                // Slightly fuller front-to-back mochi cushion feel
                bodyGeo.scale(1.03, 1.0, 0.96);

                const bodyMat = createToonMat({ map: buildBodyTexture() });
                const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
                addInkOutline(bodyMesh, 1.045, 1.045, 1.045);
                bodyGroup.add(bodyMesh);

                // 2. Plump Chibi Head (embedded slightly into top of torso -> ZERO neck gap)
                const headGroup = new THREE.Group();
                headGroup.position.set(0, 0.96, 0.06);
                bodyGroup.add(headGroup);

                const headGeo = new THREE.SphereGeometry(0.62, 48, 36);
                // Rotate so UV u=0.5 is dead-front facing +Z!
                headGeo.rotateY(-Math.PI / 2);

                // Deform vertices gently for adorable chubby mochi-cat cheeks
                const posAttr = headGeo.attributes.position;
                for (let i = 0; i < posAttr.count; i++) {
                    let x = posAttr.getX(i);
                    let y = posAttr.getY(i);
                    let z = posAttr.getZ(i);

                    // Wider chubby cheeks, especially on lower half
                    const cheekBoost = y < 0.05 ? 1.0 + 0.09 * Math.max(0, 1.0 - Math.abs(y + 0.16) * 2.1) : 1.0;
                    x *= 1.13 * cheekBoost;
                    y *= 0.93;
                    z *= 0.94;

                    posAttr.setXYZ(i, x, y, z);
                }
                headGeo.computeVertexNormals();

                const headMat = createToonMat({ map: faceTextures.sleep });
                const headMesh = new THREE.Mesh(headGeo, headMat);
                addInkOutline(headMesh, 1.042, 1.042, 1.042);
                headGroup.add(headMesh);

                // 3. Smooth Beveled Cat Ears (anchored deeply into head -> ZERO gap)
                function createBeveledEar(outerColor, innerColor) {
                    const earGroup = new THREE.Group();

                    const shape = new THREE.Shape();
                    shape.moveTo(-0.22, -0.06);
                    shape.quadraticCurveTo(-0.18, 0.24, -0.03, 0.36);
                    shape.quadraticCurveTo(0.0, 0.40, 0.03, 0.36);
                    shape.quadraticCurveTo(0.18, 0.24, 0.22, -0.06);
                    shape.quadraticCurveTo(0.0, -0.10, -0.22, -0.06);

                    const earGeo = new THREE.ExtrudeGeometry(shape, {
                        depth: 0.08,
                        bevelEnabled: true,
                        bevelSegments: 5,
                        steps: 1,
                        bevelSize: 0.055,
                        bevelThickness: 0.055
                    });
                    earGeo.center();

                    const earMat = createToonMat({ color: outerColor });
                    const earMesh = new THREE.Mesh(earGeo, earMat);
                    addInkOutline(earMesh, 1.09, 1.07, 1.12);
                    earGroup.add(earMesh);

                    // Soft pink inner ear recessed cleanly on front face
                    const innerShape = new THREE.Shape();
                    innerShape.moveTo(-0.11, -0.03);
                    innerShape.quadraticCurveTo(-0.08, 0.13, 0.0, 0.21);
                    innerShape.quadraticCurveTo(0.08, 0.13, 0.11, -0.03);
                    innerShape.closePath();

                    const innerGeo = new THREE.ShapeGeometry(innerShape, 12);
                    const innerMat = createToonMat({ color: innerColor });
                    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
                    innerMesh.position.set(0, -0.02, 0.098);
                    earGroup.add(innerMesh);

                    return earGroup;
                }

                // Left ear: warm dark brown #6B4423; Right ear: calico orange #F4A246
                const leftEar = createBeveledEar(0x6B4423, 0xFFB5C2);
                leftEar.position.set(-0.42, 0.44, 0.02);
                leftEar.rotation.set(0.08, -0.12, 0.42);
                headGroup.add(leftEar);

                const rightEar = createBeveledEar(0xF4A246, 0xFFB5C2);
                rightEar.position.set(0.42, 0.44, 0.02);
                rightEar.rotation.set(0.08, 0.12, -0.42);
                headGroup.add(rightEar);

                // 4. Chubby Articulated Paws with Pink Toe Beans
                const creamMat = createToonMat({ color: 0xFFF8EC });
                const beanMat = createToonMat({ color: 0xFFB5C2 });
                const pawGeo = createSmoothCapsule(0.135, 0.22, 10, 20);
                const hindPawGeo = createSmoothCapsule(0.145, 0.20, 10, 20);

                function createPaw(isFront) {
                    const pivot = new THREE.Group();
                    const mesh = new THREE.Mesh(isFront ? pawGeo : hindPawGeo, creamMat);
                    mesh.position.set(0, -0.14, 0);
                    addInkOutline(mesh, 1.09, 1.07, 1.09);
                    pivot.add(mesh);

                    if (isFront) {
                        // Cute flat pink toe-bean pads on the underside/front tip
                        const padGroup = new THREE.Group();
                        padGroup.position.set(0, -0.23, 0.095);
                        padGroup.rotation.x = 0.45;

                        const mainPad = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), beanMat);
                        mainPad.scale.set(1.15, 0.85, 0.35);
                        padGroup.add(mainPad);

                        const beanOffsets = [
                            [-0.052, 0.055],
                            [0.0,    0.072],
                            [0.052,  0.055]
                        ];
                        beanOffsets.forEach(([bx, by]) => {
                            const toe = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), beanMat);
                            toe.scale.set(1.0, 1.1, 0.4);
                            toe.position.set(bx, by, 0.008);
                            padGroup.add(toe);
                        });
                        pivot.add(padGroup);
                    }
                    return pivot;
                }

                const frontLeftPaw = createPaw(true);
                frontLeftPaw.position.set(-0.27, 0.42, 0.34);
                bodyGroup.add(frontLeftPaw);

                const frontRightPaw = createPaw(true);
                frontRightPaw.position.set(0.27, 0.42, 0.34);
                bodyGroup.add(frontRightPaw);

                const backLeftPaw = createPaw(false);
                backLeftPaw.position.set(-0.36, 0.22, -0.08);
                bodyGroup.add(backLeftPaw);

                const backRightPaw = createPaw(false);
                backRightPaw.position.set(0.36, 0.22, -0.08);
                bodyGroup.add(backRightPaw);

                // 5. Smooth Articulated Calico Tail (TubeGeometry + rounded tip cap)
                const tailGroup = new THREE.Group();
                tailGroup.position.set(0, 0.24, -0.44);
                bodyGroup.add(tailGroup);

                const tailCurve = new THREE.CatmullRomCurve3([
                    new THREE.Vector3(0.0,  0.0,   0.04),
                    new THREE.Vector3(0.08, 0.06, -0.26),
                    new THREE.Vector3(0.28, 0.34, -0.42),
                    new THREE.Vector3(0.46, 0.68, -0.34),
                    new THREE.Vector3(0.38, 0.90, -0.24)
                ]);
                const tailGeo = new THREE.TubeGeometry(tailCurve, 28, 0.088, 14, false);
                const tailMat = createToonMat({ map: buildTailTexture() });
                const tailMesh = new THREE.Mesh(tailGeo, tailMat);
                addInkOutline(tailMesh, 1.09, 1.05, 1.09);
                tailGroup.add(tailMesh);

                const tailTip = new THREE.Mesh(
                    new THREE.SphereGeometry(0.092, 16, 14),
                    createToonMat({ color: 0x6B4423 })
                );
                tailTip.position.copy(tailCurve.getPoint(1));
                addInkOutline(tailTip, 1.12, 1.12, 1.12);
                tailGroup.add(tailTip);

                // ---------------------------------------------------------------------
                // TRUE 3D DEPTH-OCCLUSION MASK FOR THE PILL NAVIGATION BAR
                // ---------------------------------------------------------------------
                const occluderMat = new THREE.MeshBasicMaterial({
                    colorWrite: false,
                    depthWrite: true
                });
                const occluderMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.6), occluderMat);
                occluderMesh.renderOrder = -10;
                scene.add(occluderMesh);

                // ---------------------------------------------------------------------
                // SCREEN-TO-WORLD PROJECTION & PIXEL-PERFECT PILL BAR SYNC
                // ---------------------------------------------------------------------
                const tempVec = new THREE.Vector3();

                function screenToWorld(clientX, clientY, targetZ = 0) {
                    const ndcX = (clientX / window.innerWidth) * 2 - 1;
                    const ndcY = -(clientY / window.innerHeight) * 2 + 1;
                    tempVec.set(ndcX, ndcY, 0.5).unproject(camera);
                    const dir = tempVec.sub(camera.position).normalize();
                    const dist = (targetZ - camera.position.z) / dir.z;
                    return camera.position.clone().add(dir.multiplyScalar(dist));
                }

                function worldToScreen(worldPos) {
                    const v = worldPos.clone().project(camera);
                    return {
                        x: (v.x * 0.5 + 0.5) * window.innerWidth,
                        y: (-v.y * 0.5 + 0.5) * window.innerHeight
                    };
                }

                // Store exact world anchor points for each button segment
                const tabAnchors = [
                    { x: -1.5, topY: 0, bottomY: -1, width: 1.5 },
                    { x: 0,    topY: 0, bottomY: -1, width: 1.5 },
                    { x: 1.5,  topY: 0, bottomY: -1, width: 1.5 }
                ];

                let catBaseScale = 0.72;
                let barTopY = 0;
                let barBottomY = -1;

                function syncLayoutWith3D() {
                    const w = window.innerWidth;
                    const h = window.innerHeight;
                    camera.aspect = w / h;
                    camera.updateProjectionMatrix();
                    renderer.setSize(w, h, false);

                    const navRect = pillNav.getBoundingClientRect();
                    const topLeft = screenToWorld(navRect.left, navRect.top, 0);
                    const bottomRight = screenToWorld(navRect.right, navRect.bottom, 0);

                    const worldW = Math.abs(bottomRight.x - topLeft.x);
                    const worldH = Math.abs(topLeft.y - bottomRight.y);
                    const centerX = (topLeft.x + bottomRight.x) * 0.5;
                    const centerY = (topLeft.y + bottomRight.y) * 0.5;

                    barTopY = topLeft.y;
                    barBottomY = bottomRight.y;

                    // Position invisible depth-occlusion box exactly over the pill bar
                    occluderMesh.position.set(centerX, centerY - 0.04, 0.0);
                    occluderMesh.scale.set(worldW + 0.14, worldH + 0.12, 1.0);

                    // Responsive cat scale proportional to pill bar width
                    catBaseScale = THREE.MathUtils.clamp(worldW * 0.165, 0.54, 0.78);

                    segments.forEach((seg, idx) => {
                        const r = seg.getBoundingClientRect();
                        const cx = r.left + r.width * 0.5;
                        // Active segment sits 9px higher than inactive ones
                        const topEdge = seg.classList.contains('is-active') ? r.top : navRect.top;
                        const wTop = screenToWorld(cx, topEdge, 0);
                        const wBot = screenToWorld(cx, r.bottom, 0);
                        tabAnchors[idx] = {
                            x: wTop.x,
                            topY: wTop.y,
                            bottomY: wBot.y,
                            screenX: cx,
                            screenTopY: topEdge
                        };
                    });
                }

                // ---------------------------------------------------------------------
                // CHOREOGRAPHY STATE MACHINE (ONE CAT, SMOOTH SAKUGA PHYSICS)
                // ---------------------------------------------------------------------
                let activeTabIdx = 0;
                let targetTabIdx = 0;
                let state = 'SLEEPING';
                let stateTime = 0;
                let currentFace = 'sleep';

                // Dynamic transform trackers
                let startPos = new THREE.Vector3();
                let curPos = new THREE.Vector3();
                let pressImpactFired = false;
                let zzzTimer = 0;
                let blinkTimer = 2.5;
                let earTwitchTimer = 0;

                // Subtle 3D cursor tracking
                const pointerNDC = { x: 0, y: 0 };
                window.addEventListener('pointermove', (e) => {
                    pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
                    pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;

                    // Gentle ear twitch when hovering near the sleeping cat
                    if (state === 'SLEEPING' && earTwitchTimer <= 0) {
                        const catScreen = worldToScreen(new THREE.Vector3(curPos.x, curPos.y + 0.7 * catBaseScale, curPos.z));
                        const dist = Math.hypot(e.clientX - catScreen.x, e.clientY - catScreen.y);
                        if (dist < 110) {
                            earTwitchTimer = 0.45;
                        }
                    }
                });

                function setFace(expr) {
                    if (currentFace === expr) return;
                    currentFace = expr;
                    headMat.map = faceTextures[expr];
                    headMat.needsUpdate = true;
                }

                function setStatus(text, dotColor = '#87C7C5') {
                    statusText.textContent = text;
                    statusDot.style.backgroundColor = dotColor;
                }

                function setActiveSegmentUI(idx, withPressAnim = true) {
                    segments.forEach((seg, i) => {
                        const isAct = i === idx;
                        seg.classList.toggle('is-active', isAct);
                        seg.setAttribute('aria-selected', String(isAct));
                        if (isAct && withPressAnim) {
                            seg.classList.remove('is-pressed');
                            void seg.offsetWidth; // restart keyframe
                            seg.classList.add('is-pressed');
                        }
                    });
                    // Re-sync anchor heights after active elevation changes
                    syncLayoutWith3D();
                }

                function enterState(nextState) {
                    state = nextState;
                    stateTime = 0;
                    startPos.copy(curPos);
                    pressImpactFired = false;
                }

                // Tab click handlers
                segments.forEach((seg, idx) => {
                    seg.addEventListener('click', () => {
                        const label = seg.dataset.label;
                        // Ensure Web Audio unlocks on user gesture
                        audio.ensure();

                        if (idx === activeTabIdx) {
                            // Clicking the ALREADY ACTIVE tab: cat stays on top & celebrates!
                            if (state === 'SLEEPING' || state === 'CELEBRATE') {
                                setFace('awake');
                                audio.playChirp();
                                seg.classList.remove('is-pressed');
                                void seg.offsetWidth;
                                seg.classList.add('is-pressed');

                                const scr = worldToScreen(new THREE.Vector3(curPos.x, curPos.y + 0.65 * catBaseScale, curPos.z));
                                spawnStarAndPawBurst(scr.x, scr.y, true);
                                setStatus(`Mochi is happy on ${label}! ✨`, '#FFB5C2');
                                enterState('CELEBRATE');
                            }
                            return;
                        }

                        // Clicking a DIFFERENT tab: full depth-occluded paw-press choreography
                        targetTabIdx = idx;
                        setFace('awake');
                        audio.playPop(540);
                        setStatus(`Mochi is sneaking behind to ${label}…`, '#F4A246');

                        if (state === 'SLEEPING' || state === 'CELEBRATE') {
                            enterState('STARTLE');
                        } else {
                            // If already mid-transit behind the bar, redirect smoothly!
                            enterState('GLIDE_BEHIND');
                        }
                    });
                });

                // Easing helpers
                function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
                function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
                function easeOutBack(t) {
                    const c1 = 1.70158;
                    const c3 = c1 + 1;
                    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
                }

                // Initial placement: peacefully loafed on top of Home
                syncLayoutWith3D();
                curPos.set(tabAnchors[0].x, tabAnchors[0].topY - 0.04, 0.08);
                catRoot.position.copy(curPos);

                window.addEventListener('resize', () => {
                    syncLayoutWith3D();
                    if (state === 'SLEEPING') {
                        curPos.set(tabAnchors[activeTabIdx].x, tabAnchors[activeTabIdx].topY - 0.04, 0.08);
                    }
                });

                // ---------------------------------------------------------------------
                // MAIN ANIMATION LOOP (60FPS SAKUGA RIG & PHYSICS)
                // ---------------------------------------------------------------------
                let lastTime = performance.now();

                function animate(now) {
                    requestAnimationFrame(animate);
                    const dt = Math.min((now - lastTime) * 0.001, 0.05);
                    lastTime = now;
                    stateTime += dt;
                    const tSec = now * 0.001;

                    // Default neutral joint targets
                    let sx = 1.0, sy = 1.0, sz = 1.0;
                    let bodyRotX = 0, bodyRotY = 0, bodyRotZ = 0;
                    let headRotX = 0, headRotY = 0, headRotZ = 0;
                    let flRotX = 0.25, flRotZ = 0.12;
                    let frRotX = 0.25, frRotZ = -0.12;
                    let blRotX = 0.2, brRotX = 0.2;
                    let tailYaw = Math.sin(tSec * 2.2) * 0.22;
                    let tailPitch = Math.sin(tSec * 1.6) * 0.08;

                    const activeAnchor = tabAnchors[activeTabIdx];
                    const targetAnchor = tabAnchors[targetTabIdx];
                    const loafY = activeAnchor.topY - 0.04;
                    const hiddenY = barBottomY - 0.12;
                    const peekY = barTopY - 0.44 * catBaseScale;

                    if (state === 'SLEEPING') {
                        setFace('sleep');
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 10);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, loafY, dt * 10);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.08, dt * 10);

                        // Cozy loaf breathing squash-and-stretch
                        const breath = Math.sin(tSec * 2.1);
                        sx = 1.08 + breath * 0.032;
                        sy = 0.87 - breath * 0.028;
                        sz = 1.05 + breath * 0.02;

                        // Head nestled down comfortably
                        headRotX = 0.16 + breath * 0.03;
                        headRotZ = Math.sin(tSec * 1.05) * 0.045;

                        // Paws tucked neatly underneath
                        flRotX = -0.85; flRotZ = -0.25;
                        frRotX = -0.85; frRotZ = 0.25;
                        blRotX = -0.75; brRotX = -0.75;

                        // Gentle sleepy tail curl
                        tailYaw = 0.35 + Math.sin(tSec * 1.35) * 0.14;

                        // Periodic floating Zzz particles
                        zzzTimer += dt;
                        if (zzzTimer > 1.35) {
                            zzzTimer = 0;
                            const headWorld = new THREE.Vector3(
                                curPos.x + 0.38 * catBaseScale,
                                curPos.y + 1.15 * catBaseScale,
                                curPos.z
                            );
                            const scr = worldToScreen(headWorld);
                            spawnZzz(scr.x, scr.y);
                        }
                    } else if (state === 'STARTLE') {
                        const dur = 0.20;
                        const p = Math.min(stateTime / dur, 1);
                        const arc = Math.sin(p * Math.PI);

                        curPos.y = loafY + arc * 0.38 * catBaseScale;
                        curPos.z = THREE.MathUtils.lerp(0.08, -0.15, p);

                        // Snappy sakuga stretch on jump
                        sy = 1.0 + arc * 0.24;
                        sx = 1.0 - arc * 0.14;
                        sz = 1.0 - arc * 0.10;
                        headRotX = -0.15;
                        flRotX = -0.45; frRotX = -0.45;
                        tailYaw = Math.sin(tSec * 14) * 0.35;

                        if (p >= 1) enterState('DUCK_BEHIND');
                    } else if (state === 'DUCK_BEHIND') {
                        const dur = 0.26;
                        const p = Math.min(stateTime / dur, 1);
                        const e = easeInOutCubic(p);

                        // Drop cleanly behind the depth-occluded pill bar
                        curPos.y = THREE.MathUtils.lerp(startPos.y, hiddenY, e);
                        curPos.z = THREE.MathUtils.lerp(startPos.z, -0.88, Math.min(p * 1.5, 1));
                        bodyRotX = 0.22 * (1 - p);
                        sy = 1.12 - p * 0.16;
                        sx = 0.92 + p * 0.10;

                        if (p >= 1) enterState('GLIDE_BEHIND');
                    } else if (state === 'GLIDE_BEHIND') {
                        const dur = 0.32;
                        const p = Math.min(stateTime / dur, 1);
                        const e = easeInOutCubic(p);

                        // Glide behind the pill bar with playful ear-tips peeking slightly
                        curPos.x = THREE.MathUtils.lerp(startPos.x, targetAnchor.x, e);
                        curPos.y = hiddenY + Math.sin(p * Math.PI) * 0.24 * catBaseScale;
                        curPos.z = -0.88;

                        const dir = targetAnchor.x >= startPos.x ? 1 : -1;
                        bodyRotZ = -dir * Math.sin(p * Math.PI) * 0.18;
                        bodyRotY = dir * 0.28 * Math.sin(p * Math.PI);

                        if (p >= 1) enterState('PEEK_AND_PRESS');
                    } else if (state === 'PEEK_AND_PRESS') {
                        const dur = 0.50;
                        const p = Math.min(stateTime / dur, 1);

                        curPos.x = targetAnchor.x;

                        if (p < 0.38) {
                            // Pop up behind the target tab with curious eyes
                            const k = easeOutBack(p / 0.38);
                            curPos.y = THREE.MathUtils.lerp(hiddenY, peekY, k);
                            curPos.z = THREE.MathUtils.lerp(-0.88, -0.52, p / 0.38);
                            // Raise right front paw high preparing to press!
                            frRotX = THREE.MathUtils.lerp(0.2, -2.15, k);
                            frRotZ = -0.18;
                            flRotX = -0.75;
                            headRotX = -0.08;
                        } else if (p < 0.68) {
                            // Reach paw forward over the top lip & SLAM/PRESS the button!
                            const k = (p - 0.38) / 0.30;
                            const pressEase = easeOutCubic(k);
                            curPos.y = peekY - Math.sin(k * Math.PI) * 0.10 * catBaseScale;
                            curPos.z = THREE.MathUtils.lerp(-0.52, -0.34, pressEase);
                            bodyRotX = 0.24 * pressEase;
                            // Front right paw slaps down over the button lip
                            frRotX = THREE.MathUtils.lerp(-2.15, -1.05, pressEase);
                            frRotZ = -0.08;
                            flRotX = -0.95;

                            if (!pressImpactFired && k >= 0.42) {
                                pressImpactFired = true;
                                activeTabIdx = targetTabIdx;
                                setActiveSegmentUI(activeTabIdx, true);
                                audio.playWhoosh();

                                const btnLabel = segments[activeTabIdx].dataset.label;
                                setStatus(`Mochi pressed ${btnLabel}!`, '#F4A246');

                                const impactScreen = {
                                    x: tabAnchors[activeTabIdx].screenX,
                                    y: tabAnchors[activeTabIdx].screenTopY
                                };
                                spawnWhoosh(impactScreen.x + 28, impactScreen.y + 4);
                                spawnStarAndPawBurst(impactScreen.x, impactScreen.y + 8, false);
                            }
                        } else {
                            // Anticipation crouch before leaping onto the top
                            const k = (p - 0.68) / 0.32;
                            curPos.y = peekY - k * 0.08 * catBaseScale;
                            curPos.z = -0.34;
                            sy = 1.0 - k * 0.18;
                            sx = 1.0 + k * 0.14;
                            frRotX = -1.05;
                            flRotX = -0.95;
                        }

                        if (p >= 1) {
                            audio.playPop(640);
                            enterState('HOP_ONTO_TOP');
                        }
                    } else if (state === 'HOP_ONTO_TOP') {
                        const dur = 0.44;
                        const p = Math.min(stateTime / dur, 1);
                        const destY = tabAnchors[activeTabIdx].topY - 0.04;

                        curPos.x = tabAnchors[activeTabIdx].x;
                        const arc = Math.sin(p * Math.PI);
                        curPos.y = THREE.MathUtils.lerp(startPos.y, destY, easeOutCubic(p)) + arc * 0.88 * catBaseScale;
                        curPos.z = THREE.MathUtils.lerp(startPos.z, 0.08, easeInOutCubic(p));

                        if (p < 0.78) {
                            // Mid-air stretch
                            sy = 1.0 + arc * 0.22;
                            sx = 1.0 - arc * 0.13;
                            bodyRotX = (0.5 - p) * 0.45;
                            flRotX = -0.55; frRotX = -0.55;
                            blRotX = 0.45; brRotX = 0.45;
                        } else {
                            // Squishy landing bounce
                            const landK = (p - 0.78) / 0.22;
                            const sq = Math.sin(landK * Math.PI);
                            sy = 1.0 - sq * 0.24;
                            sx = 1.0 + sq * 0.20;
                            if (!pressImpactFired) {
                                pressImpactFired = true;
                                audio.playSoftLand();
                            }
                        }

                        if (p >= 1) {
                            const btnLabel = segments[activeTabIdx].dataset.label;
                            setStatus(`Mochi is napping peacefully on ${btnLabel}… zZz`, '#87C7C5');
                            zzzTimer = 0.6;
                            enterState('SLEEPING');
                        }
                    } else if (state === 'CELEBRATE') {
                        // Joyful 360° celebratory hop & paw wave right on top of the active button!
                        const dur = 0.85;
                        const p = Math.min(stateTime / dur, 1);
                        const destY = tabAnchors[activeTabIdx].topY - 0.04;

                        // Happy blink expression at apex
                        setFace(p > 0.18 && p < 0.82 ? 'blink' : 'awake');

                        curPos.x = tabAnchors[activeTabIdx].x;
                        curPos.z = 0.08;

                        if (p < 0.72) {
                            const k = p / 0.72;
                            const arc = Math.sin(k * Math.PI);
                            curPos.y = destY + arc * 0.78 * catBaseScale;
                            bodyRotY = easeInOutCubic(k) * Math.PI * 2;
                            sy = 1.0 + arc * 0.18;
                            sx = 1.0 - arc * 0.10;
                            // Wave front right paw enthusiastically showing pink toe beans!
                            frRotX = -2.15 + Math.sin(tSec * 28) * 0.35;
                            frRotZ = -0.28;
                            flRotX = -0.6;
                            tailYaw = Math.sin(tSec * 18) * 0.48;
                        } else {
                            const landK = (p - 0.72) / 0.28;
                            const sq = Math.sin(landK * Math.PI);
                            curPos.y = destY;
                            sy = 1.0 - sq * 0.22;
                            sx = 1.0 + sq * 0.18;
                            if (!pressImpactFired) {
                                pressImpactFired = true;
                                audio.playSoftLand();
                            }
                        }

                        if (p >= 1) {
                            const btnLabel = segments[activeTabIdx].dataset.label;
                            setStatus(`Mochi is napping peacefully on ${btnLabel}… zZz`, '#87C7C5');
                            enterState('SLEEPING');
                        }
                    }

                    // Subtle 3D cursor tracking when awake
                    if (state !== 'SLEEPING') {
                        headRotY += THREE.MathUtils.clamp(pointerNDC.x * 0.42, -0.45, 0.45);
                        headRotX += THREE.MathUtils.clamp(-pointerNDC.y * 0.25, -0.25, 0.25);

                        // Natural micro-blink when awake
                        if (state !== 'CELEBRATE') {
                            blinkTimer -= dt;
                            if (blinkTimer <= 0) {
                                setFace('blink');
                                if (blinkTimer <= -0.11) {
                                    setFace('awake');
                                    blinkTimer = 2.2 + Math.random() * 2.4;
                                }
                            }
                        }
                    }

                    // Cute ear micro-twitch when hovered while napping
                    let earTwitch = 0;
                    if (earTwitchTimer > 0) {
                        earTwitchTimer -= dt;
                        earTwitch = Math.sin(earTwitchTimer * 36) * 0.24;
                    }

                    // Apply transforms cleanly to the hierarchical rig
                    catRoot.position.copy(curPos);
                    catRoot.scale.set(catBaseScale * sx, catBaseScale * sy, catBaseScale * sz);

                    bodyGroup.rotation.set(bodyRotX, bodyRotY, bodyRotZ);
                    headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, headRotX, dt * 14);
                    headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, headRotY, dt * 14);
                    headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, headRotZ, dt * 14);

                    leftEar.rotation.z = 0.42 + earTwitch + (state === 'STARTLE' ? -0.14 : 0);
                    rightEar.rotation.z = -0.42 - earTwitch * 0.6 + (state === 'STARTLE' ? 0.14 : 0);

                    frontLeftPaw.rotation.x = THREE.MathUtils.lerp(frontLeftPaw.rotation.x, flRotX, dt * 16);
                    frontLeftPaw.rotation.z = THREE.MathUtils.lerp(frontLeftPaw.rotation.z, flRotZ, dt * 16);
                    frontRightPaw.rotation.x = THREE.MathUtils.lerp(frontRightPaw.rotation.x, frRotX, dt * 16);
                    frontRightPaw.rotation.z = THREE.MathUtils.lerp(frontRightPaw.rotation.z, frRotZ, dt * 16);
                    backLeftPaw.rotation.x = THREE.MathUtils.lerp(backLeftPaw.rotation.x, blRotX, dt * 14);
                    backRightPaw.rotation.x = THREE.MathUtils.lerp(backRightPaw.rotation.x, brRotX, dt * 14);

                    tailGroup.rotation.y = tailYaw;
                    tailGroup.rotation.x = tailPitch;

                    renderer.render(scene, camera);
                }

                requestAnimationFrame(animate);
            }

            // Start once DOM & Three.js are loaded
            if (document.readyState === 'complete') {
                initThreeScene();
            } else {
                window.addEventListener('load', initThreeScene);
            }
        })();