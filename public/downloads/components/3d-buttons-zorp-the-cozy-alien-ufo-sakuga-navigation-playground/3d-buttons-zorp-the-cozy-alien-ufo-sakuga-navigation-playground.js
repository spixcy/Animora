(function () {
            'use strict';

            // =========================================================================
            // 0. CLEAN DEVELOPER CONFIGURATION & SAFE CALLBACK REGISTRY
            // =========================================================================
            const STORAGE_KEY = 'zorp_alien_ufo_nav_items_v1';
            const MIN_NAV_ITEMS = 1;
            const MAX_NAV_ITEMS = 8;

            // Permanent Fixed Alien & UFO Palette (NEVER changes across tabs!)
            const FIXED_ZORP_PALETTE = Object.freeze({
                alienSkinHex: 0x9BE8A8,
                antennaGoldHex: 0xF5D77F,
                blushHex: 0xFFA8B8,
                tonguePinkHex: 0xF4859E,
                collarPeriwinkleHex: 0xB8B5E8,
                ufoUpperHex: 0xE8E5FA,
                ufoLowerHex: 0xB8B5E8,
                thrusterSlateHex: 0x3B355B,
                tractorBeamHex: 0x9BE8D8,
                rimLights: [0xF5D77F, 0xFFA8B8, 0x8CD49B]
            });

            const DEFAULT_NAV_ITEMS = [
                {
                    id: 'home',
                    label: 'Home',
                    icon: '🏠',
                    actionType: 'panel',
                    target: 'home'
                },
                {
                    id: 'profile',
                    label: 'Profile',
                    icon: '👽',
                    actionType: 'panel',
                    target: 'profile'
                },
                {
                    id: 'settings',
                    label: 'Settings',
                    icon: '⚙️',
                    actionType: 'panel',
                    target: 'settings'
                }
            ];

            const DEMO_PANEL_CONTENT = {
                home: 'Welcome aboard Zorp\'s cozy mini-UFO navigation bar! Click any tab to watch him bank, swoop, and hover over it.',
                profile: 'Commander Zorp • Home Planet: Mint-Nebula 9 • Favorite Snack: Starlight Marshmallows & Moon Cheese 🛸✨',
                settings: 'Customize up to 8 buttons in the Cozy Alien Button Studio below—Zorp and his lavender-silver saucer stay locked to every tab!'
            };

            // Safe developer-registered JS callbacks (zero eval or arbitrary code execution)
            window.ZORP_NAV_CALLBACKS = {
                cosmicParty: (item) => {
                    showDemoPanel(item.icon || '🛸', `${item.label} — Cosmic Party!`, 'Registered callback "cosmicParty" launched a starlight celebration!');
                },
                scrollTop: (item) => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    showDemoPanel(item.icon || '⬆️', item.label, 'Registered callback "scrollTop" smoothly scrolled back to the top!');
                },
                toggleStudio: () => {
                    const shell = document.getElementById('studioShell');
                    const btn = document.getElementById('studioToggleBtn');
                    if (shell && !shell.classList.contains('is-open')) {
                        shell.classList.add('is-open');
                        if (btn) btn.setAttribute('aria-expanded', 'true');
                    }
                }
            };

            function cloneItems(list) {
                return list.map((item) => Object.assign({}, item));
            }

            function loadInitialNavItems() {
                try {
                    const raw = localStorage.getItem(STORAGE_KEY);
                    if (!raw) return cloneItems(DEFAULT_NAV_ITEMS);
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed) && parsed.length >= MIN_NAV_ITEMS && parsed.length <= MAX_NAV_ITEMS) {
                        return parsed.map((item, idx) => ({
                            id: String(item.id || `nav_${idx}_${Date.now()}`),
                            label: String(item.label || `Tab ${idx + 1}`).slice(0, 18),
                            icon: String(item.icon || '').slice(0, 4),
                            actionType: ['panel', 'url', 'scroll', 'callback'].includes(item.actionType) ? item.actionType : 'panel',
                            target: String(item.target || '').slice(0, 120)
                        }));
                    }
                } catch (e) {
                    // Gracefully fall back if localStorage is restricted
                }
                return cloneItems(DEFAULT_NAV_ITEMS);
            }

            window.NAV_ITEMS = loadInitialNavItems();

            const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            // =========================================================================
            // 1. AMBIENT BACKGROUND DECORATION (PASTEL STARS, RINGED PLANETS & MOONS)
            // =========================================================================
            const ambientDecor = document.getElementById('ambientDecor');

            const starPositions = [
                { x: '8%',  y: '24%', size: 22, color: '#F5D77F', dur: '4.2s', delay: '0s' },
                { x: '11%', y: '78%', size: 24, color: '#F5D77F', dur: '5.1s', delay: '0.6s' },
                { x: '17%', y: '86%', size: 15, color: '#FFA8B8', dur: '4.4s', delay: '0.9s' },
                { x: '91%', y: '30%', size: 22, color: '#F5D77F', dur: '4.7s', delay: '0.3s' },
                { x: '84%', y: '90%', size: 20, color: '#F5D77F', dur: '5.4s', delay: '1.1s' },
                { x: '24%', y: '18%', size: 14, color: '#B8B5E8', dur: '3.9s', delay: '0.8s' }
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

            // Cute ringed mini-planets and crescent moons drifting gently
            const cosmicDecor = [
                { x: '6%',  y: '46%', type: 'planet', size: 34, rot: '-12deg', dur: '7.4s', delay: '0.2s', dx: '8px', fill: '#B8B5E8', ring: '#F5D77F' },
                { x: '86%', y: '41%', type: 'moon',   size: 28, rot: '14deg',  dur: '6.8s', delay: '0.8s', dx: '-9px', fill: '#F5D77F' },
                { x: '88%', y: '81%', type: 'planet', size: 32, rot: '10deg',  dur: '7.9s', delay: '1.2s', dx: '7px', fill: '#FFA8B8', ring: '#9BE8D8' },
                { x: '74%', y: '15%', type: 'moon',   size: 24, rot: '-18deg', dur: '6.6s', delay: '1.5s', dx: '-6px', fill: '#B8B5E8' }
            ];

            cosmicDecor.forEach((c) => {
                const el = document.createElement('div');
                el.className = 'ambient-planet';
                el.style.left = c.x;
                el.style.top = c.y;
                el.style.setProperty('--rot', c.rot);
                el.style.setProperty('--dur', c.dur);
                el.style.setProperty('--delay', c.delay);
                el.style.setProperty('--dx', c.dx);

                if (c.type === 'planet') {
                    el.innerHTML = `
                        <svg width="${c.size}" height="${c.size}" viewBox="0 0 36 36" fill="none">
                            <ellipse cx="18" cy="18" rx="15" ry="5.5" transform="rotate(-18 18 18)" stroke="#231F42" stroke-width="3.2" fill="none"/>
                            <circle cx="18" cy="18" r="8.5" fill="${c.fill}" stroke="#231F42" stroke-width="2.1"/>
                            <path d="M5.5 22.2 C11.5 24.5, 24.5 20.5, 30.8 14.2" stroke="${c.ring}" stroke-width="2.4" stroke-linecap="round"/>
                        </svg>
                    `;
                } else {
                    el.innerHTML = `
                        <svg width="${c.size}" height="${c.size}" viewBox="0 0 30 30" fill="none">
                            <path d="M19.5 4.5 C12.5 5.2 7.5 11.2 8.2 18.2 C8.8 24.0 13.8 27.6 19.6 26.8 C15.2 25.0 13.2 20.4 14.0 15.6 C14.6 11.4 16.8 7.6 19.5 4.5 Z"
                                  fill="${c.fill}" stroke="#231F42" stroke-width="2.1" stroke-linejoin="round"/>
                        </svg>
                    `;
                }
                ambientDecor.appendChild(el);
            });

            // =========================================================================
            // 2. PROCEDURAL WEB AUDIO API SOUND ENGINE (ZORP ALIEN & UFO AUDIO)
            // =========================================================================
            class ZorpAudio {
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
                playUfoTakeoff() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Cozy sci-fi UFO hover-zoom warble
                    const osc = ctx.createOscillator();
                    const lfo = ctx.createOscillator();
                    const lfoGain = ctx.createGain();
                    const gain = ctx.createGain();

                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(290, now);
                    osc.frequency.exponentialRampToValueAtTime(760, now + 0.16);
                    osc.frequency.exponentialRampToValueAtTime(540, now + 0.28);

                    lfo.type = 'sine';
                    lfo.frequency.setValueAtTime(26, now);
                    lfoGain.gain.setValueAtTime(28, now);
                    lfo.connect(lfoGain);
                    lfoGain.connect(osc.frequency);

                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.10, now + 0.025);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.29);

                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    lfo.start(now);
                    osc.stop(now + 0.30);
                    lfo.stop(now + 0.30);
                }
                playTractorChime() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Soft sci-fi tractor-beam landing chime
                    const notes = [587.33, 880, 1174.66];
                    notes.forEach((freq, idx) => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = 'triangle';
                        const start = now + idx * 0.028;
                        osc.frequency.setValueAtTime(freq, start);
                        osc.frequency.exponentialRampToValueAtTime(freq * 1.03, start + 0.12);

                        gain.gain.setValueAtTime(0.001, start);
                        gain.gain.linearRampToValueAtTime(0.07, start + 0.014);
                        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);

                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(start);
                        osc.stop(start + 0.17);
                    });
                }
                playAlienBleepBloop() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Cute happy alien "bleep-bloop!" chirp
                    const seq = [
                        { t: 0.00, f1: 680, f2: 1020, dur: 0.075 },
                        { t: 0.085, f1: 860, f2: 1320, dur: 0.085 },
                        { t: 0.18, f1: 1120, f2: 1520, dur: 0.11 }
                    ];
                    seq.forEach((n) => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(n.f1, now + n.t);
                        osc.frequency.exponentialRampToValueAtTime(n.f2, now + n.t + n.dur);

                        gain.gain.setValueAtTime(0.001, now + n.t);
                        gain.gain.linearRampToValueAtTime(0.085, now + n.t + 0.012);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.dur);

                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(now + n.t);
                        osc.stop(now + n.t + n.dur + 0.01);
                    });
                }
                playButtonPop(pitch = 560) {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(pitch, now);
                    osc.frequency.exponentialRampToValueAtTime(pitch * 1.42, now + 0.075);
                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.08, now + 0.012);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.10);
                }
            }

            const audio = new ZorpAudio();
            const muteBtn = document.getElementById('muteBtn');
            const soundOnIcon = document.getElementById('soundOnIcon');
            const soundOffIcon = document.getElementById('soundOffIcon');
            const soundLabel = document.getElementById('soundLabel');

            muteBtn.addEventListener('click', () => {
                audio.muted = !audio.muted;
                soundOnIcon.classList.toggle('hidden', audio.muted);
                soundOffIcon.classList.toggle('hidden', !audio.muted);
                soundLabel.textContent = audio.muted ? 'MUTED' : 'SFX ON';
                if (!audio.muted) audio.playButtonPop(620);
            });

            // =========================================================================
            // 3. 2D SAKUGA ALIEN & UFO VFX PARTICLE SPAWNERS
            // =========================================================================
            const vfxLayer = document.getElementById('vfxLayer');

            function spawnZzz(screenX, screenY) {
                const el = document.createElement('div');
                el.className = 'zzz-particle';
                const glyphs = ['z', 'Z', 'z'];
                el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
                el.style.left = `${screenX + (Math.random() * 12 - 3)}px`;
                el.style.top = `${screenY - 12}px`;
                el.style.fontSize = `${13 + Math.random() * 8}px`;
                vfxLayer.appendChild(el);
                setTimeout(() => el.remove(), 2150);
            }

            function spawnAlertWedges(screenX, screenY, dirSign = 1) {
                if (prefersReducedMotion) return;
                const el = document.createElement('div');
                el.className = 'alert-wedges';
                el.style.left = `${screenX - dirSign * 48}px`;
                el.style.top = `${screenY - 72}px`;
                el.innerHTML = `
                    <svg width="34" height="30" viewBox="0 0 36 32" fill="none" style="transform: scaleX(${dirSign > 0 ? 1 : -1});">
                        <path d="M6 12 L22 4 L25 11 L9 17 Z" fill="#F5D77F" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
                        <path d="M9 21 L26 17 L27 24 L10 26 Z" fill="#F5D77F" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
                    </svg>
                `;
                vfxLayer.appendChild(el);
                setTimeout(() => el.remove(), 460);
            }

            let trailDotCounter = 0;
            function spawnFlightTrailDot(screenX, screenY, angleDeg = 0) {
                if (prefersReducedMotion) return;
                const dot = document.createElement('div');
                dot.className = 'flight-trail-dot';
                const colors = ['#9BE8D8', '#B8B5E8', '#F5D77F'];
                dot.style.setProperty('--dot-color', colors[trailDotCounter++ % colors.length]);
                dot.style.left = `${screenX}px`;
                dot.style.top = `${screenY}px`;
                dot.style.setProperty('--ang', `${angleDeg.toFixed(1)}deg`);
                vfxLayer.appendChild(dot);
                setTimeout(() => dot.remove(), 580);
            }

            function spawnHoverSparkle(screenX, screenY) {
                if (prefersReducedMotion) return;
                const el = document.createElement('div');
                el.className = 'hover-sparkle';
                el.style.left = `${screenX + (Math.random() * 26 - 13)}px`;
                el.style.top = `${screenY + (Math.random() * 10 - 5)}px`;
                el.innerHTML = `
                    <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
                        <path d="M14 2 C15 10, 18 13, 26 14 C18 15, 15 18, 14 26 C13 18, 10 15, 2 14 C10 13, 13 10, 14 2 Z"
                              fill="#F5D77F" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
                    </svg>
                `;
                vfxLayer.appendChild(el);
                setTimeout(() => el.remove(), 580);
            }

            function spawnTakeoffPuffs(screenX, screenY, dirSign = 1) {
                if (prefersReducedMotion) return;
                for (let i = 0; i < 3; i++) {
                    const el = document.createElement('div');
                    el.className = 'vfx-burst';
                    const tx = -dirSign * (20 + i * 12);
                    const ty = -8 - i * 8;
                    el.style.left = `${screenX}px`;
                    el.style.top = `${screenY - 12}px`;
                    el.style.setProperty('--tx', `${tx}px`);
                    el.style.setProperty('--ty', `${ty}px`);
                    el.style.setProperty('--rot', `${-dirSign * (20 + i * 12)}deg`);
                    el.style.setProperty('--dur', '0.44s');
                    el.innerHTML = i === 1
                        ? `<svg width="18" height="18" viewBox="0 0 28 28" fill="none">
                             <path d="M14 2 C15 10, 18 13, 26 14 C18 15, 15 18, 14 26 C13 18, 10 15, 2 14 C10 13, 13 10, 14 2 Z"
                                   fill="#9BE8D8" stroke="#231F42" stroke-width="2" stroke-linejoin="round"/>
                           </svg>`
                        : `<svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                             <circle cx="10" cy="10" r="6" fill="#ECEBFA" stroke="#231F42" stroke-width="1.8"/>
                           </svg>`;
                    vfxLayer.appendChild(el);
                    setTimeout(() => el.remove(), 460);
                }
            }

            function spawnCosmicSakugaBurst(screenX, screenY, includeHearts = false) {
                if (prefersReducedMotion) return;

                const count = includeHearts ? 11 : 8;
                for (let i = 0; i < count; i++) {
                    const el = document.createElement('div');
                    el.className = 'vfx-burst';

                    const spread = -Math.PI * 0.10 - (Math.PI * 0.80 * i) / Math.max(1, count - 1);
                    const dist = 36 + Math.random() * 44;
                    const tx = Math.cos(spread) * dist;
                    const ty = Math.sin(spread) * dist - 8;
                    const rot = `${Math.round(Math.random() * 140 - 70)}deg`;

                    el.style.left = `${screenX}px`;
                    el.style.top = `${screenY}px`;
                    el.style.setProperty('--tx', `${tx.toFixed(1)}px`);
                    el.style.setProperty('--ty', `${ty.toFixed(1)}px`);
                    el.style.setProperty('--rot', rot);
                    el.style.setProperty('--dur', `${(0.52 + Math.random() * 0.22).toFixed(2)}s`);

                    if (includeHearts && i % 3 === 0) {
                        el.innerHTML = `
                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                                <path d="M12 21s-7.5-4.8-9.2-9.2C1.6 8.6 3.7 5.5 6.8 5.5c1.9 0 3.6 1 5.2 2.8 1.6-1.8 3.3-2.8 5.2-2.8 3.1 0 5.2 3.1 4 6.3C19.5 16.2 12 21 12 21z"
                                      fill="#FFA8B8" stroke="#231F42" stroke-width="2" stroke-linejoin="round"/>
                            </svg>
                        `;
                    } else if (i % 3 === 1) {
                        // Cute mini ringed planet
                        el.innerHTML = `
                            <svg width="20" height="20" viewBox="0 0 36 36" fill="none">
                                <ellipse cx="18" cy="18" rx="14" ry="5" transform="rotate(-16 18 18)" stroke="#231F42" stroke-width="3" fill="none"/>
                                <circle cx="18" cy="18" r="7.5" fill="#9BE8A8" stroke="#231F42" stroke-width="2.2"/>
                            </svg>
                        `;
                    } else {
                        // 4-point starlight sparkle in gold or mint-cyan
                        const starColor = i % 2 === 0 ? '#F5D77F' : '#9BE8D8';
                        el.innerHTML = `
                            <svg width="18" height="18" viewBox="0 0 28 28" fill="none">
                                <path d="M14 2 C15 10, 18 13, 26 14 C18 15, 15 18, 14 26 C13 18, 10 15, 2 14 C10 13, 13 10, 14 2 Z"
                                      fill="${starColor}" stroke="#231F42" stroke-width="2.1" stroke-linejoin="round"/>
                            </svg>
                        `;
                    }

                    vfxLayer.appendChild(el);
                    setTimeout(() => el.remove(), 780);
                }
            }

            // =========================================================================
            // 4. INTERNAL DEMO PANEL & BUTTON ACTION EXECUTOR
            // =========================================================================
            const demoPanelCard = document.getElementById('demoPanelCard');
            const demoPanelIcon = document.getElementById('demoPanelIcon');
            const demoPanelTitle = document.getElementById('demoPanelTitle');
            const demoPanelBadge = document.getElementById('demoPanelBadge');
            const demoPanelDesc = document.getElementById('demoPanelDesc');
            const closeDemoPanelBtn = document.getElementById('closeDemoPanelBtn');

            function showDemoPanel(icon, title, desc, badge = 'Internal Panel') {
                demoPanelIcon.textContent = icon || '👽';
                demoPanelTitle.textContent = title;
                demoPanelBadge.textContent = badge;
                demoPanelDesc.textContent = desc;
                demoPanelCard.classList.remove('is-hidden');
            }

            closeDemoPanelBtn.addEventListener('click', () => {
                demoPanelCard.classList.add('is-hidden');
                audio.playButtonPop(420);
            });

            function executeNavItemAction(item) {
                if (!item) return;
                const type = item.actionType || 'panel';
                const target = (item.target || '').trim();

                if (type === 'url') {
                    if (target) {
                        const safeUrl = /^(https?:\/\/|\/|\.\/|\.\.\/|#)/i.test(target) ? target : `https://${target}`;
                        showDemoPanel(item.icon || '🔗', item.label, `Navigating to ${safeUrl}…`, 'URL Action');
                        setTimeout(() => {
                            window.open(safeUrl, '_blank', 'noopener,noreferrer');
                        }, 260);
                    } else {
                        showDemoPanel(item.icon || '🔗', item.label, 'No destination URL configured yet.', 'URL Action');
                    }
                } else if (type === 'scroll') {
                    const cleanId = target.replace(/^#/, '');
                    const targetEl = cleanId ? document.getElementById(cleanId) : null;
                    if (targetEl) {
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        showDemoPanel(item.icon || '🧭', item.label, `Scrolled smoothly to #${cleanId}!`, 'Scroll Anchor');
                    } else {
                        showDemoPanel(item.icon || '🧭', item.label, `Target section "#${cleanId || 'unknown'}" not found on page.`, 'Scroll Anchor');
                    }
                } else if (type === 'callback') {
                    const registry = window.ZORP_NAV_CALLBACKS || {};
                    const fn = registry[target];
                    if (typeof fn === 'function') {
                        fn(item);
                    } else {
                        const available = Object.keys(registry).join(', ');
                        showDemoPanel(item.icon || '⚡', item.label, `Callback "${target || 'none'}" not registered. Try: ${available}`, 'JS Callback');
                    }
                } else {
                    const msg = DEMO_PANEL_CONTENT[target] || target || `Viewing the ${item.label} section aboard Zorp's mini-UFO playground.`;
                    showDemoPanel(item.icon || '👽', item.label, msg, 'Internal Panel');
                }
            }

            // =========================================================================
            // 5. THREE.JS r128 PROCEDURAL CHIBI ALIEN "ZORP" & FLOATING MINI-UFO RIG
            // =========================================================================
            const pillNavWrapper = document.getElementById('pillNavWrapper');
            const pillNav = document.getElementById('pillNav');
            const statusText = document.getElementById('statusText');
            const statusDot = document.getElementById('statusDot');

            let activeTabIdx = 0;
            let segmentEls = [];
            let ufoController = null;

            function setStatus(text, dotColor = '#8CD49B') {
                statusText.textContent = text;
                statusDot.style.backgroundColor = dotColor;
            }

            function renderPillNavigation(preserveActiveId = null) {
                if (preserveActiveId) {
                    const foundIdx = window.NAV_ITEMS.findIndex((it) => it.id === preserveActiveId);
                    activeTabIdx = foundIdx >= 0 ? foundIdx : Math.min(activeTabIdx, window.NAV_ITEMS.length - 1);
                } else {
                    activeTabIdx = Math.max(0, Math.min(activeTabIdx, window.NAV_ITEMS.length - 1));
                }

                const count = window.NAV_ITEMS.length;
                const isNarrow = window.innerWidth < 540;
                const useMultiRow = isNarrow && count > 4;
                const cols = useMultiRow ? Math.ceil(count / 2) : count;

                pillNav.style.setProperty('--nav-cols', String(cols));
                pillNav.classList.toggle('is-multirow', useMultiRow);

                const targetMaxW = count <= 3 ? 560 : Math.min(820, 560 + (count - 3) * 68);
                pillNavWrapper.style.maxWidth = `${targetMaxW}px`;

                pillNav.innerHTML = '';
                segmentEls = window.NAV_ITEMS.map((item, idx) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.setAttribute('role', 'tab');
                    btn.setAttribute('aria-selected', String(idx === activeTabIdx));
                    btn.dataset.tab = String(idx);
                    btn.dataset.id = item.id;
                    btn.dataset.label = item.label;
                    btn.className = 'pill-segment' + (idx === activeTabIdx ? ' is-active' : '');

                    if (item.icon) {
                        const iconSpan = document.createElement('span');
                        iconSpan.className = 'seg-icon';
                        iconSpan.textContent = item.icon;
                        btn.appendChild(iconSpan);
                    }

                    const labelSpan = document.createElement('span');
                    labelSpan.className = 'seg-label';
                    labelSpan.textContent = item.label;
                    btn.appendChild(labelSpan);

                    btn.addEventListener('pointerenter', () => {
                        if (!btn.classList.contains('is-active')) {
                            const r = btn.getBoundingClientRect();
                            spawnHoverSparkle(r.left + r.width * 0.5, r.top + 8);
                        }
                    });

                    btn.addEventListener('click', () => {
                        audio.ensure();
                        executeNavItemAction(item);

                        if (idx === activeTabIdx) {
                            btn.classList.remove('is-pressed', 'is-tap-press');
                            void btn.offsetWidth;
                            btn.classList.add('is-pressed');
                            if (ufoController) {
                                ufoController.celebrateOnActive(item.label);
                            }
                        } else {
                            btn.classList.remove('is-tap-press');
                            void btn.offsetWidth;
                            btn.classList.add('is-tap-press');
                            if (ufoController) {
                                ufoController.flyToTab(idx);
                            } else {
                                setActiveButtonUI(idx, true);
                            }
                        }
                    });

                    return btn;
                });

                segmentEls.forEach((el) => pillNav.appendChild(el));

                if (ufoController) {
                    ufoController.syncAnchors(true);
                }
            }

            function setActiveButtonUI(idx, withPressAnim = true) {
                activeTabIdx = Math.max(0, Math.min(idx, segmentEls.length - 1));
                segmentEls.forEach((seg, i) => {
                    const isAct = i === activeTabIdx;
                    seg.classList.toggle('is-active', isAct);
                    seg.setAttribute('aria-selected', String(isAct));
                    if (isAct && withPressAnim) {
                        seg.classList.remove('is-pressed', 'is-tap-press');
                        void seg.offsetWidth;
                        seg.classList.add('is-pressed');
                    }
                });
                if (typeof updateStudioActiveHighlight === 'function') {
                    updateStudioActiveHighlight();
                }
                if (ufoController) {
                    ufoController.syncAnchors(false);
                }
            }

            function initThreeZorpScene() {
                if (typeof THREE === 'undefined') {
                    setStatus('Zorp is ready (2D fallback mode)! 🛸👽', '#8CD49B');
                    return;
                }

                const canvas = document.getElementById('webglCanvas');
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

                const camera = new THREE.PerspectiveCamera(26, window.innerWidth / window.innerHeight, 0.1, 100);
                camera.position.set(0, 0.25, 14.5);
                camera.lookAt(0, 0, 0);

                // Calibrated studio lighting for soft pastel cel-shading
                const hemiLight = new THREE.HemisphereLight(0xFFFFFF, 0xDFD9F2, 0.88);
                scene.add(hemiLight);

                const keyLight = new THREE.DirectionalLight(0xFFFDF8, 0.44);
                keyLight.position.set(3.2, 6.2, 7.5);
                scene.add(keyLight);

                const rimLight = new THREE.DirectionalLight(0xEEF9FF, 0.30);
                rimLight.position.set(-4.5, 4.2, -5.0);
                scene.add(rimLight);

                // 4-Step Soft Cel-Shading Gradient Map
                const gradData = new Uint8Array([
                    210, 206, 228, 255,
                    232, 228, 244, 255,
                    246, 245, 252, 255,
                    255, 255, 255, 255
                ]);
                const toonGradient = new THREE.DataTexture(gradData, 4, 1, THREE.RGBAFormat);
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

                function createBasicMat(hex, extra = {}) {
                    return new THREE.MeshBasicMaterial(Object.assign({
                        color: hex
                    }, extra));
                }

                function addInkOutline(mesh, sx = 1.046, sy = 1.046, sz = 1.046) {
                    const hull = new THREE.Mesh(mesh.geometry, outlineMat);
                    hull.scale.set(sx, sy, sz);
                    mesh.add(hull);
                    return hull;
                }

                // Custom smooth capsule using LatheGeometry (100% Three.js r128 compatible)
                function createSmoothCapsule(radius, cylinderLength, capSegs = 10, radialSegs = 20) {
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

                // Soft cream-mint highlight canvas texture for Zorp's chibi alien head
                function buildAlienHeadTexture() {
                    const c = document.createElement('canvas');
                    c.width = 256;
                    c.height = 256;
                    const ctx = c.getContext('2d');
                    ctx.fillStyle = '#9BE8A8';
                    ctx.fillRect(0, 0, 256, 256);
                    const grad = ctx.createRadialGradient(128, 118, 12, 128, 128, 110);
                    grad.addColorStop(0.0, '#C7F7CE');
                    grad.addColorStop(0.55, '#A6EEB2');
                    grad.addColorStop(1.0, '#9BE8A8');
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, 256, 256);
                    return applyColorSpace(new THREE.CanvasTexture(c));
                }

                // Soft glowing lavender-mint grounded hover shadow texture
                function buildHoverShadowTexture() {
                    const c = document.createElement('canvas');
                    c.width = 128;
                    c.height = 128;
                    const ctx = c.getContext('2d');
                    const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 60);
                    grad.addColorStop(0.0, 'rgba(155, 232, 216, 0.50)');
                    grad.addColorStop(0.45, 'rgba(184, 181, 232, 0.34)');
                    grad.addColorStop(1.0, 'rgba(184, 181, 232, 0.0)');
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, 128, 128);
                    return applyColorSpace(new THREE.CanvasTexture(c));
                }

                // ---------------------------------------------------------------------
                // BUILD MULTI-JOINT 3D RIG: "ZORP & FLOATING MINI-UFO"
                // Hierarchy:
                //   ufoRoot -> ufoHoverGroup
                //     ├── saucerGroup (upper/lower discs, cockpit rim, 8 rim lights, thruster, tractorBeam)
                //     └── alienPelvisGroup (seated cleanly in open-top UFO cockpit)
                //           ├── torso + periwinkle space collar
                //           ├── leftArmRig / rightArmRig (shoulder -> elbow -> mitten hand)
                //           └── neckPivot -> headGroup
                //                 ├── leftAntennaRig / rightAntennaRig (2-bone spring + gold bobble)
                //                 ├── leftEyeRig / rightEyeRig (4-state 3D eyes + eyebrows)
                //                 └── blush cheeks + 3 expressive mouths
                // ---------------------------------------------------------------------
                const ufoRoot = new THREE.Group();
                scene.add(ufoRoot);

                const contactShadowMat = new THREE.MeshBasicMaterial({
                    map: buildHoverShadowTexture(),
                    transparent: true,
                    depthWrite: false
                });
                const contactShadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.82, 1.12), contactShadowMat);
                contactShadowMesh.rotation.x = -Math.PI / 2;
                contactShadowMesh.renderOrder = -2;
                scene.add(contactShadowMesh);

                const ufoHoverGroup = new THREE.Group();
                ufoRoot.add(ufoHoverGroup);

                // Materials (permanent fixed palette)
                const alienSkinMat = createToonMat({ color: FIXED_ZORP_PALETTE.alienSkinHex });
                const alienHeadMat = createToonMat({ map: buildAlienHeadTexture() });
                const antennaGoldMat = createToonMat({ color: FIXED_ZORP_PALETTE.antennaGoldHex });
                const collarMat = createToonMat({ color: FIXED_ZORP_PALETTE.collarPeriwinkleHex });
                const ufoUpperMat = createToonMat({ color: FIXED_ZORP_PALETTE.ufoUpperHex });
                const ufoLowerMat = createToonMat({ color: FIXED_ZORP_PALETTE.ufoLowerHex });
                const thrusterMat = createToonMat({ color: FIXED_ZORP_PALETTE.thrusterSlateHex });

                const inkBasicMat = createBasicMat(0x231F42);
                const eyeBlackNavyMat = createBasicMat(0x18152E);
                const whiteBasicMat = createBasicMat(0xFFFFFF);
                const cyanIrisMat = createBasicMat(0x9BE8E8);
                const starSparkleMat = createBasicMat(0xFFF6C2);
                const blushMat = createBasicMat(FIXED_ZORP_PALETTE.blushHex);
                const tonguePinkMat = createBasicMat(FIXED_ZORP_PALETTE.tonguePinkHex);

                // ---------------------------------------------------------------------
                // A. MINI-UFO SAUCER GROUP
                // ---------------------------------------------------------------------
                const saucerGroup = new THREE.Group();
                ufoHoverGroup.add(saucerGroup);

                // Upper saucer disc (glossy pastel lavender-silver #E8E5FA)
                const upperSaucerGeo = new THREE.SphereGeometry(0.92, 36, 20);
                upperSaucerGeo.scale(1.0, 0.28, 1.0);
                const upperSaucerMesh = new THREE.Mesh(upperSaucerGeo, ufoUpperMat);
                upperSaucerMesh.position.set(0, 0.04, 0);
                addInkOutline(upperSaucerMesh, 1.036, 1.09, 1.036);
                saucerGroup.add(upperSaucerMesh);

                // Lower saucer hull (soft periwinkle #B8B5E8)
                const lowerSaucerGeo = new THREE.SphereGeometry(0.84, 34, 18);
                lowerSaucerGeo.scale(1.0, 0.25, 1.0);
                const lowerSaucerMesh = new THREE.Mesh(lowerSaucerGeo, ufoLowerMat);
                lowerSaucerMesh.position.set(0, -0.05, 0);
                addInkOutline(lowerSaucerMesh, 1.038, 1.09, 1.038);
                saucerGroup.add(lowerSaucerMesh);

                // Open-top cockpit rim ring around Zorp's seat
                const cockpitRimGeo = new THREE.TorusGeometry(0.49, 0.068, 14, 34);
                const cockpitRimMesh = new THREE.Mesh(cockpitRimGeo, collarMat);
                cockpitRimMesh.rotation.x = Math.PI / 2;
                cockpitRimMesh.position.set(0, 0.24, 0);
                addInkOutline(cockpitRimMesh, 1.04, 1.04, 1.14);
                saucerGroup.add(cockpitRimMesh);

                // Dark cozy interior seat recess
                const seatRecessMesh = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.46, 0.42, 0.12, 24),
                    thrusterMat
                );
                seatRecessMesh.position.set(0, 0.18, 0);
                saucerGroup.add(seatRecessMesh);

                // 8 evenly spaced glowing rim lights around the saucer equator
                const rimLightMeshes = [];
                const rimLightMats = [];
                const rimCount = 8;
                const rimRadius = 0.87;
                for (let i = 0; i < rimCount; i++) {
                    const ang = (i / rimCount) * Math.PI * 2;
                    const baseHex = FIXED_ZORP_PALETTE.rimLights[i % FIXED_ZORP_PALETTE.rimLights.length];
                    const lMat = new THREE.MeshBasicMaterial({ color: baseHex });
                    const lMesh = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 12), lMat);
                    lMesh.position.set(Math.cos(ang) * rimRadius, 0.01, Math.sin(ang) * rimRadius);
                    addInkOutline(lMesh, 1.16, 1.16, 1.16);
                    saucerGroup.add(lMesh);
                    rimLightMeshes.push(lMesh);
                    rimLightMats.push({ mat: lMat, baseColor: new THREE.Color(baseHex) });
                }

                // Bottom dark slate thruster ring (#3B355B)
                const thrusterRingGeo = new THREE.CylinderGeometry(0.38, 0.28, 0.14, 24);
                const thrusterRingMesh = new THREE.Mesh(thrusterRingGeo, thrusterMat);
                thrusterRingMesh.position.set(0, -0.22, 0);
                addInkOutline(thrusterRingMesh, 1.07, 1.07, 1.07);
                saucerGroup.add(thrusterRingMesh);

                // Glowing thruster core disc
                const thrusterCoreMat = new THREE.MeshBasicMaterial({ color: FIXED_ZORP_PALETTE.tractorBeamHex });
                const thrusterCoreMesh = new THREE.Mesh(new THREE.CircleGeometry(0.24, 20), thrusterCoreMat);
                thrusterCoreMesh.rotation.x = Math.PI / 2;
                thrusterCoreMesh.position.set(0, -0.292, 0);
                saucerGroup.add(thrusterCoreMesh);

                // Translucent pastel mint-cyan tractor beam cone (#9BE8D8) beneath the saucer
                const tractorBeamGeo = new THREE.CylinderGeometry(0.24, 0.72, 0.88, 28, 1, true);
                tractorBeamGeo.translate(0, -0.44, 0);
                const tractorBeamMat = new THREE.MeshBasicMaterial({
                    color: FIXED_ZORP_PALETTE.tractorBeamHex,
                    transparent: true,
                    opacity: 0.26,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });
                const tractorBeamMesh = new THREE.Mesh(tractorBeamGeo, tractorBeamMat);
                tractorBeamMesh.position.set(0, -0.28, 0);
                tractorBeamMesh.renderOrder = -1;
                saucerGroup.add(tractorBeamMesh);

                // ---------------------------------------------------------------------
                // B. CHIBI ALIEN "ZORP" SEATED INSIDE THE OPEN-TOP COCKPIT
                // ---------------------------------------------------------------------
                const alienPelvisGroup = new THREE.Group();
                alienPelvisGroup.position.set(0, 0.22, 0.02);
                ufoHoverGroup.add(alienPelvisGroup);

                // Chubby mint-green torso
                const torsoGeo = new THREE.SphereGeometry(0.34, 28, 22);
                torsoGeo.scale(1.06, 0.94, 0.96);
                const torsoMesh = new THREE.Mesh(torsoGeo, alienSkinMat);
                torsoMesh.position.set(0, 0.14, 0);
                addInkOutline(torsoMesh, 1.055, 1.055, 1.055);
                alienPelvisGroup.add(torsoMesh);

                // Cute periwinkle space-suit collar
                const collarGeo = new THREE.TorusGeometry(0.26, 0.056, 12, 26);
                const collarMesh = new THREE.Mesh(collarGeo, collarMat);
                collarMesh.rotation.x = Math.PI / 2;
                collarMesh.position.set(0, 0.34, 0.01);
                addInkOutline(collarMesh, 1.06, 1.06, 1.12);
                alienPelvisGroup.add(collarMesh);

                // Articulated Arms (Shoulder -> Elbow -> Cute Mitten Hand)
                const upperArmGeo = createSmoothCapsule(0.072, 0.12, 8, 16);
                const forearmGeo = createSmoothCapsule(0.068, 0.11, 8, 16);
                const mittenGeo = new THREE.SphereGeometry(0.082, 14, 12);

                function createAlienArmRig(sideSign) {
                    const shoulderPivot = new THREE.Group();
                    shoulderPivot.position.set(sideSign * 0.31, 0.25, 0.12);

                    const upperMesh = new THREE.Mesh(upperArmGeo, alienSkinMat);
                    upperMesh.position.set(0, -0.06, 0.02);
                    addInkOutline(upperMesh, 1.10, 1.07, 1.10);
                    shoulderPivot.add(upperMesh);

                    const elbowPivot = new THREE.Group();
                    elbowPivot.position.set(0, -0.11, 0.04);
                    shoulderPivot.add(elbowPivot);

                    const foreMesh = new THREE.Mesh(forearmGeo, alienSkinMat);
                    foreMesh.position.set(0, -0.05, 0.03);
                    addInkOutline(foreMesh, 1.10, 1.07, 1.10);
                    elbowPivot.add(foreMesh);

                    const handMesh = new THREE.Mesh(mittenGeo, alienSkinMat);
                    handMesh.position.set(0, -0.11, 0.05);
                    handMesh.scale.set(1.06, 0.92, 1.10);
                    addInkOutline(handMesh, 1.10, 1.10, 1.10);
                    elbowPivot.add(handMesh);

                    return { shoulder: shoulderPivot, elbow: elbowPivot };
                }

                const leftArmRig = createAlienArmRig(-1);
                const rightArmRig = createAlienArmRig(1);
                alienPelvisGroup.add(leftArmRig.shoulder);
                alienPelvisGroup.add(rightArmRig.shoulder);

                // Neck Pivot & Wide-Cheeked Chibi Alien Head
                const neckPivot = new THREE.Group();
                neckPivot.position.set(0, 0.36, 0.02);
                alienPelvisGroup.add(neckPivot);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 0.34, 0.01);
                neckPivot.add(headGroup);

                const headGeo = new THREE.SphereGeometry(0.50, 44, 34);
                headGeo.rotateY(-Math.PI / 2);
                const posAttr = headGeo.attributes.position;
                for (let i = 0; i < posAttr.count; i++) {
                    let x = posAttr.getX(i);
                    let y = posAttr.getY(i);
                    let z = posAttr.getZ(i);
                    // Wide-cheeked cute chibi alien silhouette
                    const cheekBoost = y < 0.06 ? 1.0 + 0.15 * Math.max(0, 1.0 - Math.abs(y + 0.12) * 2.1) : 1.0;
                    x *= 1.18 * cheekBoost;
                    y *= 0.90;
                    z *= 0.96;
                    posAttr.setXYZ(i, x, y, z);
                }
                headGeo.computeVertexNormals();

                const headMesh = new THREE.Mesh(headGeo, alienHeadMat);
                addInkOutline(headMesh, 1.045, 1.048, 1.048);
                headGroup.add(headMesh);

                // 2-Bone Flexible Spring Antennae with Glowing Pastel Gold Bobbles
                function createSpringAntennaRig(sideSign) {
                    const basePivot = new THREE.Group();
                    basePivot.position.set(sideSign * 0.25, 0.40, 0.0);
                    basePivot.rotation.z = -sideSign * 0.26;

                    const stalkGeo = createSmoothCapsule(0.036, 0.18, 8, 14);
                    const stalkMesh = new THREE.Mesh(stalkGeo, alienSkinMat);
                    stalkMesh.position.set(0, 0.10, 0);
                    addInkOutline(stalkMesh, 1.20, 1.06, 1.20);
                    basePivot.add(stalkMesh);

                    const midPivot = new THREE.Group();
                    midPivot.position.set(0, 0.20, 0);
                    basePivot.add(midPivot);

                    const tipStalkGeo = createSmoothCapsule(0.030, 0.15, 8, 14);
                    const tipStalkMesh = new THREE.Mesh(tipStalkGeo, alienSkinMat);
                    tipStalkMesh.position.set(0, 0.08, 0);
                    addInkOutline(tipStalkMesh, 1.22, 1.06, 1.22);
                    midPivot.add(tipStalkMesh);

                    // Glowing pastel gold bobble sphere (#F5D77F)
                    const bobbleMesh = new THREE.Mesh(new THREE.SphereGeometry(0.095, 18, 14), antennaGoldMat);
                    bobbleMesh.position.set(0, 0.20, 0);
                    addInkOutline(bobbleMesh, 1.12, 1.12, 1.12);
                    midPivot.add(bobbleMesh);

                    // Tiny specular highlight dot on the gold bobble
                    const bobbleGlint = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), whiteBasicMat);
                    bobbleGlint.position.set(-0.032, 0.232, 0.072);
                    midPivot.add(bobbleGlint);

                    return { base: basePivot, mid: midPivot };
                }

                const leftAntennaRig = createSpringAntennaRig(-1);
                const rightAntennaRig = createSpringAntennaRig(1);
                headGroup.add(leftAntennaRig.base);
                headGroup.add(rightAntennaRig.base);

                // Helper: crisp curved tube arc for eyes, eyebrows & mouths
                function createArcMesh(curvePts, radius = 0.020, mat = inkBasicMat) {
                    const curve = new THREE.CatmullRomCurve3(curvePts);
                    const geo = new THREE.TubeGeometry(curve, 18, radius, 10, false);
                    return new THREE.Mesh(geo, mat);
                }

                function createFourPointStarMesh(size = 0.028) {
                    const inner = size * 0.32;
                    const shape = new THREE.Shape();
                    for (let i = 0; i < 8; i++) {
                        const r = i % 2 === 0 ? size : inner;
                        const ang = (i * Math.PI) / 4;
                        const px = Math.cos(ang) * r;
                        const py = Math.sin(ang) * r;
                        if (i === 0) shape.moveTo(px, py);
                        else shape.lineTo(px, py);
                    }
                    shape.closePath();
                    return new THREE.Mesh(new THREE.ShapeGeometry(shape), starSparkleMat);
                }

                // 100% Unobstructed Front-Mounted 3D Glossy Anime Alien Eyes & Eyebrows
                function createAlienEyeRig(sideSign) {
                    const socket = new THREE.Group();
                    socket.position.set(sideSign * 0.205, 0.02, 0.470);
                    socket.rotation.y = sideSign * 0.24;

                    const browPivot = new THREE.Group();
                    browPivot.position.set(0, 0.138, 0.004);
                    const browArc = createArcMesh([
                        new THREE.Vector3(-0.044, -0.006, 0.002),
                        new THREE.Vector3( 0.000,  0.011, 0.008),
                        new THREE.Vector3( 0.044, -0.006, 0.002)
                    ], 0.015);
                    browPivot.add(browArc);
                    socket.add(browPivot);

                    // A) OPEN GLOSSY ANIME ALIEN EYE ('idle', 'excited', 'surprised')
                    const openGroup = new THREE.Group();
                    socket.add(openGroup);

                    const pupilAssembly = new THREE.Group();
                    openGroup.add(pupilAssembly);

                    const irisGeo = new THREE.SphereGeometry(0.092, 26, 20);
                    irisGeo.scale(0.95, 1.14, 0.22);
                    const irisMesh = new THREE.Mesh(irisGeo, eyeBlackNavyMat);
                    pupilAssembly.add(irisMesh);

                    // Pastel cyan-lavender lower iris glow crescent
                    const glowGeo = new THREE.SphereGeometry(0.052, 18, 12);
                    glowGeo.scale(1.16, 0.62, 0.22);
                    const glowMesh = new THREE.Mesh(glowGeo, cyanIrisMat);
                    glowMesh.position.set(0, -0.046, 0.005);
                    pupilAssembly.add(glowMesh);

                    const coreGeo = new THREE.SphereGeometry(0.048, 18, 12);
                    coreGeo.scale(1.08, 0.70, 0.22);
                    const coreMesh = new THREE.Mesh(coreGeo, eyeBlackNavyMat);
                    coreMesh.position.set(0, -0.028, 0.008);
                    pupilAssembly.add(coreMesh);

                    // Dual white specular sparkles
                    const mainSparkleGeo = new THREE.SphereGeometry(0.029, 14, 10);
                    mainSparkleGeo.scale(0.95, 1.16, 0.24);
                    const mainSparkle = new THREE.Mesh(mainSparkleGeo, whiteBasicMat);
                    mainSparkle.position.set(-0.029, 0.038, 0.016);
                    pupilAssembly.add(mainSparkle);

                    const subSparkle = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 8), whiteBasicMat);
                    subSparkle.position.set(0.030, -0.030, 0.016);
                    pupilAssembly.add(subSparkle);

                    // 4-point star sparkle for EXCITED expression
                    const excitedStar = createFourPointStarMesh(0.028);
                    excitedStar.position.set(0.032, 0.032, 0.018);
                    excitedStar.visible = false;
                    pupilAssembly.add(excitedStar);

                    // B) HAPPY UPTURNED ARC (◠ ◠)
                    const happyGroup = new THREE.Group();
                    happyGroup.visible = false;
                    happyGroup.add(createArcMesh([
                        new THREE.Vector3(-0.084, -0.020, 0.006),
                        new THREE.Vector3(-0.032,  0.038, 0.016),
                        new THREE.Vector3( 0.032,  0.038, 0.016),
                        new THREE.Vector3( 0.084, -0.020, 0.006)
                    ], 0.022));
                    socket.add(happyGroup);

                    // C) BLINKING CLOSED ARC
                    const blinkGroup = new THREE.Group();
                    blinkGroup.visible = false;
                    blinkGroup.add(createArcMesh([
                        new THREE.Vector3(-0.080,  0.008, 0.006),
                        new THREE.Vector3( 0.000, -0.014, 0.016),
                        new THREE.Vector3( 0.080,  0.008, 0.006)
                    ], 0.020));
                    socket.add(blinkGroup);

                    // D) SLEEPING PEACEFUL ARC (︶ ︶)
                    const sleepGroup = new THREE.Group();
                    sleepGroup.visible = false;
                    sleepGroup.add(createArcMesh([
                        new THREE.Vector3(-0.080,  0.022, 0.006),
                        new THREE.Vector3(-0.030, -0.024, 0.016),
                        new THREE.Vector3( 0.030, -0.024, 0.016),
                        new THREE.Vector3( 0.080,  0.022, 0.006)
                    ], 0.021));
                    socket.add(sleepGroup);

                    return {
                        socket,
                        browPivot,
                        openGroup,
                        pupilAssembly,
                        excitedStar,
                        happyGroup,
                        blinkGroup,
                        sleepGroup
                    };
                }

                const leftEyeRig = createAlienEyeRig(-1);
                const rightEyeRig = createAlienEyeRig(1);
                headGroup.add(leftEyeRig.socket);
                headGroup.add(rightEyeRig.socket);

                // Rosy oval cheek blushes (#FFA8B8)
                [-1, 1].forEach((sideSign) => {
                    const blushGeo = new THREE.SphereGeometry(0.095, 20, 14);
                    blushGeo.scale(1.22, 0.62, 0.22);
                    const blush = new THREE.Mesh(blushGeo, blushMat);
                    blush.position.set(sideSign * 0.32, -0.068, 0.432);
                    blush.rotation.y = sideSign * 0.36;
                    headGroup.add(blush);
                });

                // 3 Expressive 3D Mouths (:3 smile, open laugh with bobbing pink tongue, surprised 'o')
                const mouthGroup = new THREE.Group();
                mouthGroup.position.set(0, -0.075, 0.478);
                headGroup.add(mouthGroup);

                const smileWMouth = new THREE.Group();
                smileWMouth.add(createArcMesh([
                    new THREE.Vector3(-0.070,  0.012, -0.005),
                    new THREE.Vector3(-0.034, -0.018,  0.006),
                    new THREE.Vector3( 0.000,  0.012,  0.009)
                ], 0.015));
                smileWMouth.add(createArcMesh([
                    new THREE.Vector3( 0.000,  0.012,  0.009),
                    new THREE.Vector3( 0.034, -0.018,  0.006),
                    new THREE.Vector3( 0.070,  0.012, -0.005)
                ], 0.015));
                mouthGroup.add(smileWMouth);

                const openLaughMouth = new THREE.Group();
                openLaughMouth.visible = false;
                const dShape = new THREE.Shape();
                dShape.moveTo(-0.080, 0.016);
                dShape.lineTo(0.080, 0.016);
                dShape.absarc(0, 0.016, 0.080, 0, -Math.PI, true);
                dShape.closePath();

                const dRim = new THREE.Mesh(new THREE.ShapeGeometry(dShape), inkBasicMat);
                openLaughMouth.add(dRim);

                const tonguePivot = new THREE.Group();
                tonguePivot.position.set(0, -0.022, 0.006);
                const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.046, 14, 10), tonguePinkMat);
                tongue.scale.set(1.08, 1.06, 0.28);
                tongue.position.set(0, -0.012, 0);
                tonguePivot.add(tongue);
                openLaughMouth.add(tonguePivot);
                mouthGroup.add(openLaughMouth);

                const surprisedMouth = new THREE.Group();
                surprisedMouth.visible = false;
                const oRim = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), inkBasicMat);
                oRim.scale.set(0.88, 1.15, 0.25);
                surprisedMouth.add(oRim);
                const oInner = new THREE.Mesh(new THREE.SphereGeometry(0.021, 14, 10), blushMat);
                oInner.scale.set(0.85, 1.10, 0.25);
                oInner.position.z = 0.005;
                surprisedMouth.add(oInner);
                mouthGroup.add(surprisedMouth);

                // ---------------------------------------------------------------------
                // TRUE 3D DEPTH-OCCLUSION MASK FOR THE PILL NAVIGATION BAR
                // ---------------------------------------------------------------------
                const occluderMat = new THREE.MeshBasicMaterial({
                    colorWrite: false,
                    depthWrite: true
                });
                const occluderMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.65), occluderMat);
                occluderMesh.renderOrder = -10;
                scene.add(occluderMesh);

                // ---------------------------------------------------------------------
                // SCREEN-TO-WORLD PROJECTION & SCROLL-LOCKED DOM ANCHOR SYNC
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

                let tabAnchors = [];
                let ufoBaseScale = 0.42;
                let lastBarCenterX = null;
                let lastBarTopY = null;

                function updateRendererViewport() {
                    const w = window.innerWidth;
                    const h = window.innerHeight;
                    camera.aspect = w / h;
                    camera.updateProjectionMatrix();
                    renderer.setSize(w, h, false);
                }

                function syncAnchors(snapIdle = false) {
                    const navRect = pillNav.getBoundingClientRect();
                    if (navRect.width === 0 || navRect.height === 0) return;

                    const topLeft = screenToWorld(navRect.left, navRect.top, 0);
                    const bottomRight = screenToWorld(navRect.right, navRect.bottom, 0);

                    const worldW = Math.abs(bottomRight.x - topLeft.x);
                    const worldH = Math.abs(topLeft.y - bottomRight.y);
                    const centerX = (topLeft.x + bottomRight.x) * 0.5;
                    const centerY = (topLeft.y + bottomRight.y) * 0.5;

                    if (lastBarCenterX !== null && lastBarTopY !== null) {
                        const dx = centerX - lastBarCenterX;
                        const dy = topLeft.y - lastBarTopY;
                        if (dx !== 0 || dy !== 0) {
                            curPos.x += dx;
                            curPos.y += dy;
                            startPos.x += dx;
                            startPos.y += dy;
                            flightStartPos.x += dx;
                            flightStartPos.y += dy;
                        }
                    }
                    lastBarCenterX = centerX;
                    lastBarTopY = topLeft.y;

                    occluderMesh.position.set(centerX, centerY - 0.04, 0.0);
                    occluderMesh.scale.set(worldW + 0.14, worldH + 0.12, 1.0);

                    const count = Math.max(1, segmentEls.length);
                    const densityFactor = count > 5 ? 0.85 : count > 3 ? 0.92 : 1.0;
                    ufoBaseScale = THREE.MathUtils.clamp(worldW * 0.106 * densityFactor, 0.32, 0.47);

                    tabAnchors = segmentEls.map((seg) => {
                        const r = seg.getBoundingClientRect();
                        const cx = r.left + r.width * 0.5;
                        const topEdge = r.top;
                        const wTop = screenToWorld(cx, topEdge, 0);
                        const wBot = screenToWorld(cx, r.bottom, 0);
                        return {
                            x: wTop.x,
                            topY: wTop.y,
                            bottomY: wBot.y,
                            screenX: cx,
                            screenTopY: topEdge
                        };
                    });

                    if (snapIdle && tabAnchors[activeTabIdx] && (state === 'IDLE' || state === 'SLEEPING')) {
                        curPos.set(tabAnchors[activeTabIdx].x, tabAnchors[activeTabIdx].topY + 0.46 * ufoBaseScale, 0.10);
                    }
                }

                // ---------------------------------------------------------------------
                // FINITE STATE MACHINE FOR ZORP & HIS MINI-UFO
                // States: 'IDLE' | 'SLEEPING' | 'ANTICIPATION' | 'FLYING' | 'LANDING' | 'CELEBRATE'
                // ---------------------------------------------------------------------
                let state = 'IDLE';
                let stateTime = 0;
                let targetTabIdx = 0;
                let currentExpression = '';

                const startPos = new THREE.Vector3();
                const curPos = new THREE.Vector3();
                const flightStartPos = new THREE.Vector3();

                let idleDuration = 0;
                let blinkTimer = 2.6;
                let microBoostCooldown = 3.8;
                let zzzTimer = 0;
                let antennaTwitchTimer = 0;
                let flightTrailCooldown = 0;

                const pointerNDC = { x: 0, y: 0 };
                window.addEventListener('pointermove', (e) => {
                    pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
                    pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;

                    if (state === 'SLEEPING' && antennaTwitchTimer <= 0) {
                        const zorpScreen = worldToScreen(new THREE.Vector3(curPos.x, curPos.y + 0.85 * ufoBaseScale, curPos.z));
                        if (Math.hypot(e.clientX - zorpScreen.x, e.clientY - zorpScreen.y) < 105) {
                            antennaTwitchTimer = 0.48;
                        }
                    }
                });

                function setExpression(expr) {
                    if (currentExpression === expr) return;
                    currentExpression = expr;

                    const isOpen = (expr === 'idle' || expr === 'excited' || expr === 'surprised');
                    const isHappy = (expr === 'happy');
                    const isBlink = (expr === 'blinking');
                    const isSleep = (expr === 'sleeping');

                    [leftEyeRig, rightEyeRig].forEach((rig) => {
                        rig.openGroup.visible = isOpen;
                        rig.happyGroup.visible = isHappy;
                        rig.blinkGroup.visible = isBlink;
                        rig.sleepGroup.visible = isSleep;
                        rig.excitedStar.visible = (expr === 'excited');

                        const pScale = expr === 'surprised' ? 0.84 : (expr === 'excited' ? 1.08 : 1.0);
                        rig.pupilAssembly.scale.set(pScale, pScale, 1.0);

                        const browY = (expr === 'surprised' || expr === 'happy' || expr === 'excited') ? 0.160 : (isSleep ? 0.120 : 0.138);
                        rig.browPivot.position.y = browY;
                    });

                    smileWMouth.visible = (expr === 'idle' || expr === 'blinking' || expr === 'sleeping');
                    openLaughMouth.visible = (expr === 'happy' || expr === 'excited');
                    surprisedMouth.visible = (expr === 'surprised');
                }

                setExpression('idle');

                function enterState(nextState) {
                    state = nextState;
                    stateTime = 0;
                    startPos.copy(curPos);
                }

                function flyToTab(nextIdx) {
                    if (nextIdx < 0 || nextIdx >= tabAnchors.length) return;
                    targetTabIdx = nextIdx;
                    idleDuration = 0;

                    const nextItem = window.NAV_ITEMS[nextIdx];
                    const targetLabel = nextItem?.label || 'Tab';
                    setExpression('surprised');
                    audio.playUfoTakeoff();
                    setStatus(`Zorp is flying to ${targetLabel}… 🛸✨`, '#8CD49B');

                    const fromAnchor = tabAnchors[activeTabIdx];
                    const toAnchor = tabAnchors[nextIdx];
                    if (fromAnchor && toAnchor) {
                        const dirSign = toAnchor.x >= fromAnchor.x ? 1 : -1;
                        spawnAlertWedges(fromAnchor.screenX, fromAnchor.screenTopY, dirSign);
                    }

                    if (prefersReducedMotion) {
                        setActiveButtonUI(nextIdx, true);
                        const dest = tabAnchors[nextIdx];
                        curPos.set(dest.x, dest.topY + 0.46 * ufoBaseScale, 0.10);
                        spawnCosmicSakugaBurst(dest.screenX, dest.screenTopY + 6, false);
                        audio.playTractorChime();
                        setStatus(`Zorp hovered over ${targetLabel}! 🛸👽`, '#8CD49B');
                        enterState('IDLE');
                        return;
                    }

                    if (state === 'FLYING' || state === 'ANTICIPATION') {
                        flightStartPos.copy(curPos);
                        flightTrailCooldown = 0;
                        setExpression('happy');
                        enterState('FLYING');
                    } else {
                        enterState('ANTICIPATION');
                    }
                }

                function celebrateOnActive(label) {
                    idleDuration = 0;
                    setExpression('happy');
                    audio.playAlienBleepBloop();
                    setStatus(`Zorp is doing a 360° UFO Saucer Spin over ${label}! 🛸💫`, '#FFA8B8');

                    const anchor = tabAnchors[activeTabIdx];
                    if (anchor) {
                        spawnCosmicSakugaBurst(anchor.screenX, anchor.screenTopY + 4, true);
                    }
                    if (!prefersReducedMotion) {
                        enterState('CELEBRATE');
                    }
                }

                ufoController = {
                    syncAnchors,
                    flyToTab,
                    celebrateOnActive
                };

                function easeInOutQuad(t) {
                    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
                }

                updateRendererViewport();
                syncAnchors(true);
                if (tabAnchors[0]) {
                    curPos.set(tabAnchors[0].x, tabAnchors[0].topY + 0.46 * ufoBaseScale, 0.10);
                    ufoRoot.position.copy(curPos);
                }

                const handleResize = () => {
                    updateRendererViewport();
                    syncAnchors(state === 'IDLE' || state === 'SLEEPING');
                };
                const handleScroll = () => syncAnchors(false);

                window.addEventListener('resize', handleResize);
                window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
                if (typeof ResizeObserver !== 'undefined') {
                    const ro = new ResizeObserver(() => syncAnchors(state === 'IDLE' || state === 'SLEEPING'));
                    ro.observe(pillNav);
                }

                // ---------------------------------------------------------------------
                // MAIN 60FPS MULTI-JOINT SKELETAL & UFO ANIMATION LOOP
                // ---------------------------------------------------------------------
                let lastTime = performance.now();
                let saucerSpinAngle = 0;

                function animate(now) {
                    requestAnimationFrame(animate);
                    const dt = Math.min((now - lastTime) * 0.001, 0.05);
                    lastTime = now;
                    stateTime += dt;
                    const tSec = now * 0.001;

                    // Default per-frame transform targets
                    let sx = 1.0, sy = 1.0, sz = 1.0;
                    let hoverRotX = 0, hoverRotY = 0, hoverRotZ = 0;
                    let saucerSpinSpeed = 0.85;
                    let rimChaseSpeed = 4.2;
                    let rimBrightness = 1.0;
                    let beamOpacity = 0.24;
                    let beamScaleY = 1.0;

                    let neckRotX = 0, neckRotY = 0, neckRotZ = 0;
                    let lAntBaseX = 0.0, lAntBaseZ = 0.26, lAntMidX = 0.05, lAntMidZ = 0.06;
                    let rAntBaseX = 0.0, rAntBaseZ = -0.26, rAntMidX = 0.05, rAntMidZ = -0.06;

                    // Hands resting comfortably on the UFO cockpit rim in idle
                    let lShRotX = -0.58, lShRotZ = 0.20, lElbRotX = -0.35;
                    let rShRotX = -0.58, rShRotZ = -0.20, rElbRotX = -0.35;

                    syncAnchors(false);
                    const safeActiveIdx = Math.min(activeTabIdx, Math.max(0, tabAnchors.length - 1));
                    const activeAnchor = tabAnchors[safeActiveIdx] || { x: 0, topY: 0, bottomY: -1, screenX: window.innerWidth * 0.5, screenTopY: window.innerHeight * 0.4 };
                    const baseHoverY = activeAnchor.topY + 0.52 * ufoBaseScale;

                    if (state === 'IDLE') {
                        idleDuration += dt;
                        const bob = Math.sin(tSec * 2.6) * 0.11 * ufoBaseScale;
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 10);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, baseHoverY + bob, dt * 10);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.10, dt * 10);

                        hoverRotZ = Math.sin(tSec * 1.8) * 0.06;
                        hoverRotX = Math.cos(tSec * 2.1) * 0.04;

                        // Gentle alien breathing & antenna sway
                        const breath = Math.sin(tSec * 2.5);
                        sx = 1.0 + breath * 0.022;
                        sy = 1.0 - breath * 0.018;
                        neckRotZ = Math.sin(tSec * 1.4) * 0.06;

                        const antSway = Math.sin(tSec * 2.6);
                        lAntBaseZ += antSway * 0.06;
                        lAntMidZ  += Math.sin(tSec * 2.6 - 0.55) * 0.10;
                        rAntBaseZ -= Math.sin(tSec * 2.6 + 0.4) * 0.06;
                        rAntMidZ  -= Math.sin(tSec * 2.6 - 0.15) * 0.10;

                        beamOpacity = 0.22 + Math.sin(tSec * 3.4) * 0.06;

                        // Occasional cute mini hover-boost hop!
                        microBoostCooldown -= dt;
                        if (!prefersReducedMotion && microBoostCooldown <= 0 && microBoostCooldown > -0.36) {
                            const hp = -microBoostCooldown / 0.36;
                            const arc = Math.sin(hp * Math.PI);
                            curPos.y = baseHoverY + bob + arc * 0.24 * ufoBaseScale;
                            sy = 1.0 + arc * 0.10;
                            sx = 1.0 - arc * 0.06;
                            lAntBaseX = -0.24 * arc;
                            rAntBaseX = -0.24 * arc;
                            beamOpacity = 0.38;
                        } else if (microBoostCooldown <= -0.36) {
                            microBoostCooldown = 3.8 + Math.random() * 2.6;
                        }

                        // Natural micro-blinking while awake
                        blinkTimer -= dt;
                        if (blinkTimer <= 0) {
                            setExpression('blinking');
                            if (blinkTimer <= -0.13) {
                                setExpression('idle');
                                blinkTimer = 2.6 + Math.random() * 2.2;
                            }
                        } else {
                            setExpression('idle');
                        }

                        // Drift into gentle autopilot nap after ~5.5s
                        if (idleDuration > 5.5) {
                            const btnLabel = window.NAV_ITEMS[safeActiveIdx]?.label || 'Home';
                            setStatus(`Zorp is napping on autopilot over ${btnLabel}… zZz`, '#B8B5E8');
                            zzzTimer = 0.35;
                            enterState('SLEEPING');
                        }
                    } else if (state === 'SLEEPING') {
                        setExpression('sleeping');
                        const slowBob = Math.sin(tSec * 1.4) * 0.06 * ufoBaseScale;
                        const sleepHoverY = activeAnchor.topY + 0.38 * ufoBaseScale;
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 8);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, sleepHoverY + slowBob, dt * 8);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.10, dt * 8);

                        saucerSpinSpeed = 0.25;
                        rimChaseSpeed = 1.5;
                        rimBrightness = 0.55;
                        beamOpacity = 0.11 + Math.sin(tSec * 1.6) * 0.03;

                        const breath = Math.sin(tSec * 1.8);
                        sx = 1.02 + breath * 0.022;
                        sy = 0.96 - breath * 0.018;
                        neckRotX = 0.24 + breath * 0.03;
                        neckRotZ = Math.sin(tSec * 0.9) * 0.04;

                        // Antennae droop softly in sleep
                        lAntBaseZ = 0.56; lAntBaseX = 0.26; lAntMidX = 0.32;
                        rAntBaseZ = -0.56; rAntBaseX = 0.26; rAntMidX = 0.32;

                        // Hands resting forward on the rim
                        lShRotX = -0.78; lElbRotX = -0.45;
                        rShRotX = -0.78; rElbRotX = -0.45;

                        zzzTimer += dt;
                        if (zzzTimer > 1.45) {
                            zzzTimer = 0;
                            const scr = worldToScreen(new THREE.Vector3(
                                curPos.x + 0.44 * ufoBaseScale,
                                curPos.y + 1.32 * ufoBaseScale,
                                curPos.z
                            ));
                            spawnZzz(scr.x, scr.y);
                        }
                    } else if (state === 'ANTICIPATION') {
                        // Instant wake-up! UFO dips/tilts back & revs thruster before blasting off
                        const dur = 0.16;
                        const p = Math.min(stateTime / dur, 1);
                        const dip = Math.sin(p * Math.PI * 0.72);
                        const dest = tabAnchors[targetTabIdx] || activeAnchor;
                        const dirSign = dest.x >= activeAnchor.x ? 1 : -1;

                        setExpression(p < 0.55 ? 'surprised' : 'excited');
                        curPos.x = activeAnchor.x - dirSign * dip * 0.10 * ufoBaseScale;
                        curPos.y = baseHoverY - dip * 0.16 * ufoBaseScale;
                        curPos.z = 0.10;

                        sy = 1.0 - dip * 0.20;
                        sx = 1.0 + dip * 0.18;
                        sz = 1.0 + dip * 0.14;
                        hoverRotZ = dirSign * dip * 0.22;
                        hoverRotX = -0.14 * dip;

                        saucerSpinSpeed = 6.0;
                        rimChaseSpeed = 14.0;
                        beamOpacity = 0.44;

                        // Perked-up antennae!
                        lAntBaseX = -0.26 * dip; lAntBaseZ = 0.18;
                        rAntBaseX = -0.26 * dip; rAntBaseZ = -0.18;

                        if (p >= 1) {
                            flightStartPos.copy(curPos);
                            flightTrailCooldown = 0;
                            spawnTakeoffPuffs(activeAnchor.screenX, activeAnchor.screenTopY, dirSign);
                            enterState('FLYING');
                        }
                    } else if (state === 'FLYING') {
                        // Smooth swooping UFO flight! Banks into turn, pitches forward, antennae stream back
                        const dest = tabAnchors[targetTabIdx] || activeAnchor;
                        const dx = dest.x - flightStartPos.x;
                        const dist = Math.abs(dx);
                        const dur = THREE.MathUtils.clamp(0.46 + dist * 0.045, 0.46, 0.68);
                        const p = Math.min(stateTime / dur, 1);
                        const horizEase = easeInOutQuad(p);
                        const dirSign = dx >= 0 ? 1 : -1;

                        setExpression(p > 0.16 && p < 0.86 ? 'happy' : 'excited');

                        const destHoverY = dest.topY + 0.52 * ufoBaseScale;
                        const arcHeight = THREE.MathUtils.clamp(0.95 + dist * 0.22, 0.95, 1.55) * ufoBaseScale;
                        const arc = Math.sin(p * Math.PI);

                        curPos.x = THREE.MathUtils.lerp(flightStartPos.x, dest.x, horizEase);
                        curPos.y = THREE.MathUtils.lerp(flightStartPos.y, destHoverY, horizEase) + arc * arcHeight;
                        curPos.z = 0.10 + arc * 0.24;

                        sy = 1.0 + arc * 0.12;
                        sx = 1.0 - arc * 0.08;
                        hoverRotZ = -dirSign * arc * 0.36;
                        hoverRotX = 0.18 * arc;
                        hoverRotY = dirSign * arc * 0.24;

                        saucerSpinSpeed = 9.5;
                        rimChaseSpeed = 18.0;
                        beamOpacity = 0.16;

                        // Antennae stream dynamically backward in flight!
                        lAntBaseX = -0.58 * arc; lAntMidX = -0.45 * arc; lAntBaseZ = 0.26 + dirSign * 0.22 * arc;
                        rAntBaseX = -0.58 * arc; rAntMidX = -0.45 * arc; rAntBaseZ = -0.26 + dirSign * 0.22 * arc;

                        // Zorp grips the cockpit rim tightly!
                        lShRotX = -0.82; lElbRotX = -0.52;
                        rShRotX = -0.82; rElbRotX = -0.52;

                        // Dashed lavender/mint starlight flight trail
                        flightTrailCooldown -= dt;
                        if (flightTrailCooldown <= 0 && p > 0.08 && p < 0.92) {
                            flightTrailCooldown = 0.052;
                            const scr = worldToScreen(new THREE.Vector3(curPos.x, curPos.y - 0.10 * ufoBaseScale, curPos.z));
                            const slopeAng = Math.atan2(-Math.cos(p * Math.PI) * 0.9, dirSign * 1.0) * (180 / Math.PI);
                            spawnFlightTrailDot(scr.x, scr.y, slopeAng);
                        }

                        if (p >= 1) {
                            setActiveButtonUI(targetTabIdx, true);
                            audio.playTractorChime();

                            const landedItem = window.NAV_ITEMS[targetTabIdx];
                            setStatus(`Zorp hovered over ${landedItem ? landedItem.label : 'Tab'}! 🛸✨`, '#8CD49B');

                            const updatedAnchor = tabAnchors[targetTabIdx] || dest;
                            spawnCosmicSakugaBurst(updatedAnchor.screenX, updatedAnchor.screenTopY + 5, false);
                            enterState('LANDING');
                        }
                    } else if (state === 'LANDING') {
                        // Smooth hover-brake deceleration + tractor beam flare + spring settle
                        const dur = 0.38;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;
                        const destHoverY = dest.topY + 0.52 * ufoBaseScale;

                        setExpression(p < 0.75 ? 'happy' : 'idle');

                        curPos.x = dest.x;
                        curPos.z = 0.10;
                        saucerSpinSpeed = 4.2 * (1 - p) + 0.85;
                        rimChaseSpeed = 10.0;

                        if (p < 0.48) {
                            const k = p / 0.48;
                            const dip = Math.sin(k * Math.PI);
                            curPos.y = destHoverY - dip * 0.14 * ufoBaseScale;
                            sy = 1.0 - dip * 0.16;
                            sx = 1.0 + dip * 0.14;
                            beamOpacity = 0.26 + dip * 0.34;
                            beamScaleY = 1.0 + dip * 0.18;

                            // Antennae bounce forward on hover-brake!
                            lAntBaseX = 0.36 * dip; lAntMidX = 0.38 * dip;
                            rAntBaseX = 0.36 * dip; rAntMidX = 0.38 * dip;
                        } else {
                            const k = (p - 0.48) / 0.52;
                            const rebound = Math.sin(k * Math.PI);
                            curPos.y = destHoverY + rebound * 0.12 * ufoBaseScale;
                            sy = 1.0 + rebound * 0.08;
                            sx = 1.0 - rebound * 0.05;
                            beamOpacity = 0.28;
                            lAntBaseX = -0.14 * rebound;
                            rAntBaseX = -0.14 * rebound;
                        }

                        if (p >= 1) {
                            enterState('IDLE');
                        }
                    } else if (state === 'CELEBRATE') {
                        // Clicking active tab: joyful 360° UFO saucer spin + hover hop + disco tractor beam + waving Zorp!
                        const dur = 0.88;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;
                        const destHoverY = dest.topY + 0.52 * ufoBaseScale;

                        setExpression('happy');
                        curPos.x = dest.x;
                        curPos.z = 0.10;

                        if (p < 0.74) {
                            const k = p / 0.74;
                            const arc = Math.sin(k * Math.PI);
                            curPos.y = destHoverY + arc * 0.58 * ufoBaseScale;
                            hoverRotY = easeInOutQuad(k) * Math.PI * 2;
                            hoverRotZ = Math.sin(k * Math.PI * 2) * 0.16;
                            sy = 1.0 + arc * 0.14;
                            sx = 1.0 - arc * 0.08;

                            saucerSpinSpeed = 14.0;
                            rimChaseSpeed = 24.0;
                            beamOpacity = 0.32 + Math.abs(Math.sin(tSec * 22)) * 0.28;

                            // Antennae boing playfully!
                            lAntBaseZ = 0.44 + Math.sin(tSec * 26) * 0.24;
                            lAntMidZ  = 0.22 + Math.cos(tSec * 26) * 0.24;
                            rAntBaseZ = -0.44 - Math.sin(tSec * 26) * 0.24;
                            rAntMidZ  = -0.22 - Math.cos(tSec * 26) * 0.24;

                            // Zorp throws both arms up and waves enthusiastically!
                            lShRotX = -2.25;
                            lShRotZ =  0.42 - Math.sin(tSec * 26) * 0.26;
                            lElbRotX = -0.28 + Math.cos(tSec * 26) * 0.22;
                            rShRotX = -2.25;
                            rShRotZ = -0.42 + Math.sin(tSec * 26) * 0.26;
                            rElbRotX = -0.28 + Math.cos(tSec * 26) * 0.22;
                        } else {
                            const landK = (p - 0.74) / 0.26;
                            const sq = Math.sin(landK * Math.PI);
                            curPos.y = destHoverY - sq * 0.08 * ufoBaseScale;
                            sy = 1.0 - sq * 0.14;
                            sx = 1.0 + sq * 0.12;
                            beamOpacity = 0.34;
                            lAntBaseX = 0.30 * sq;
                            rAntBaseX = 0.30 * sq;
                        }

                        if (p >= 1) {
                            const btnLabel = window.NAV_ITEMS[activeTabIdx]?.label || 'Home';
                            setStatus(`Zorp is cruising happily over ${btnLabel}… 🛸✨`, '#8CD49B');
                            enterState('IDLE');
                        }
                    }

                    // Gentle cursor look-at when awake
                    const lookX = state !== 'SLEEPING' ? THREE.MathUtils.clamp(pointerNDC.x * 0.36, -0.40, 0.40) : 0;
                    const lookY = state !== 'SLEEPING' ? THREE.MathUtils.clamp(-pointerNDC.y * 0.20, -0.20, 0.20) : 0;
                    neckRotY += lookX;
                    neckRotX += lookY;

                    const pupilOffsetX = THREE.MathUtils.clamp(pointerNDC.x * 0.012, -0.014, 0.014);
                    const pupilOffsetY = THREE.MathUtils.clamp(pointerNDC.y * 0.010, -0.012, 0.012);
                    leftEyeRig.pupilAssembly.position.x = THREE.MathUtils.lerp(leftEyeRig.pupilAssembly.position.x, pupilOffsetX, dt * 16);
                    leftEyeRig.pupilAssembly.position.y = THREE.MathUtils.lerp(leftEyeRig.pupilAssembly.position.y, pupilOffsetY, dt * 16);
                    rightEyeRig.pupilAssembly.position.x = THREE.MathUtils.lerp(rightEyeRig.pupilAssembly.position.x, pupilOffsetX, dt * 16);
                    rightEyeRig.pupilAssembly.position.y = THREE.MathUtils.lerp(rightEyeRig.pupilAssembly.position.y, pupilOffsetY, dt * 16);

                    if (openLaughMouth.visible) {
                        tonguePivot.scale.y = 1.0 + Math.sin(tSec * 18) * 0.12;
                    }

                    // Cute antenna micro-twitch when hovered while napping
                    let antTwitch = 0;
                    if (antennaTwitchTimer > 0) {
                        antennaTwitchTimer -= dt;
                        antTwitch = Math.sin(antennaTwitchTimer * 36) * 0.30;
                    }

                    // Animate UFO saucer spin & 8 twinkling chase rim lights
                    saucerSpinAngle += dt * saucerSpinSpeed;
                    saucerGroup.rotation.y = saucerSpinAngle;

                    const chasePhase = tSec * rimChaseSpeed;
                    for (let i = 0; i < rimLightMats.length; i++) {
                        const wave = 0.55 + 0.45 * Math.sin(chasePhase - i * 0.85);
                        const intensity = wave * rimBrightness;
                        rimLightMats[i].mat.color.copy(rimLightMats[i].baseColor).lerp(whiteBasicMat.color, intensity * 0.45);
                        const lScale = 0.88 + intensity * 0.24;
                        rimLightMeshes[i].scale.set(lScale, lScale, lScale);
                    }

                    // Update tractor beam opacity & grounded hover shadow on the button surface
                    tractorBeamMat.opacity = THREE.MathUtils.lerp(tractorBeamMat.opacity, beamOpacity, dt * 12);
                    tractorBeamMesh.scale.set(1.0, THREE.MathUtils.lerp(tractorBeamMesh.scale.y, beamScaleY, dt * 12), 1.0);

                    const heightAboveButton = Math.max(0, curPos.y - activeAnchor.topY);
                    const shadowScale = Math.max(0.46, 1.08 - heightAboveButton * 0.50) * ufoBaseScale;
                    contactShadowMesh.position.set(curPos.x, activeAnchor.topY + 0.008, Math.max(0.02, curPos.z));
                    contactShadowMesh.scale.set(shadowScale * sx, shadowScale * sz, 1.0);
                    contactShadowMat.opacity = Math.max(0.20, 0.90 - heightAboveButton * 0.72);

                    // Apply hierarchical skeletal & UFO transforms smoothly
                    ufoRoot.position.copy(curPos);
                    ufoHoverGroup.scale.set(ufoBaseScale * sx, ufoBaseScale * sy, ufoBaseScale * sz);
                    ufoHoverGroup.rotation.x = THREE.MathUtils.lerp(ufoHoverGroup.rotation.x, hoverRotX, dt * 12);
                    ufoHoverGroup.rotation.y = THREE.MathUtils.lerp(ufoHoverGroup.rotation.y, hoverRotY, dt * 12);
                    ufoHoverGroup.rotation.z = THREE.MathUtils.lerp(ufoHoverGroup.rotation.z, hoverRotZ, dt * 12);

                    neckPivot.rotation.x = THREE.MathUtils.lerp(neckPivot.rotation.x, neckRotX, dt * 14);
                    neckPivot.rotation.y = THREE.MathUtils.lerp(neckPivot.rotation.y, neckRotY, dt * 14);
                    neckPivot.rotation.z = THREE.MathUtils.lerp(neckPivot.rotation.z, neckRotZ, dt * 14);

                    // 2-Bone Spring Antennae with smooth secondary lag
                    leftAntennaRig.base.rotation.x = THREE.MathUtils.lerp(leftAntennaRig.base.rotation.x, lAntBaseX, dt * 13);
                    leftAntennaRig.base.rotation.z = THREE.MathUtils.lerp(leftAntennaRig.base.rotation.z, lAntBaseZ - antTwitch, dt * 13);
                    leftAntennaRig.mid.rotation.x = THREE.MathUtils.lerp(leftAntennaRig.mid.rotation.x, lAntMidX, dt * 9);
                    leftAntennaRig.mid.rotation.z = THREE.MathUtils.lerp(leftAntennaRig.mid.rotation.z, lAntMidZ - antTwitch * 0.7, dt * 9);

                    rightAntennaRig.base.rotation.x = THREE.MathUtils.lerp(rightAntennaRig.base.rotation.x, rAntBaseX, dt * 13);
                    rightAntennaRig.base.rotation.z = THREE.MathUtils.lerp(rightAntennaRig.base.rotation.z, rAntBaseZ + antTwitch * 0.5, dt * 13);
                    rightAntennaRig.mid.rotation.x = THREE.MathUtils.lerp(rightAntennaRig.mid.rotation.x, rAntMidX, dt * 9);
                    rightAntennaRig.mid.rotation.z = THREE.MathUtils.lerp(rightAntennaRig.mid.rotation.z, rAntMidZ + antTwitch * 0.4, dt * 9);

                    // Articulated alien arms
                    leftArmRig.shoulder.rotation.x = THREE.MathUtils.lerp(leftArmRig.shoulder.rotation.x, lShRotX, dt * 16);
                    leftArmRig.shoulder.rotation.z = THREE.MathUtils.lerp(leftArmRig.shoulder.rotation.z, lShRotZ, dt * 16);
                    leftArmRig.elbow.rotation.x = THREE.MathUtils.lerp(leftArmRig.elbow.rotation.x, lElbRotX, dt * 16);

                    rightArmRig.shoulder.rotation.x = THREE.MathUtils.lerp(rightArmRig.shoulder.rotation.x, rShRotX, dt * 16);
                    rightArmRig.shoulder.rotation.z = THREE.MathUtils.lerp(rightArmRig.shoulder.rotation.z, rShRotZ, dt * 16);
                    rightArmRig.elbow.rotation.x = THREE.MathUtils.lerp(rightArmRig.elbow.rotation.x, rElbRotX, dt * 16);

                    renderer.render(scene, camera);
                }

                requestAnimationFrame(animate);
            }

            // =========================================================================
            // 6. COZY ALIEN BUTTON STUDIO (NAVIGATION BUTTON BUILDER)
            // =========================================================================
            const studioShell = document.getElementById('studioShell');
            const studioToggleBtn = document.getElementById('studioToggleBtn');
            const navCountBadge = document.getElementById('navCountBadge');
            const openAddFormBtn = document.getElementById('openAddFormBtn');
            const saveLocalBtn = document.getElementById('saveLocalBtn');
            const restoreDefaultBtn = document.getElementById('restoreDefaultBtn');
            const exportJsonBtn = document.getElementById('exportJsonBtn');
            const copyJsonBtn = document.getElementById('copyJsonBtn');
            const copyJsonLabel = document.getElementById('copyJsonLabel');
            const buttonEditorForm = document.getElementById('buttonEditorForm');
            const formModeTitle = document.getElementById('formModeTitle');
            const cancelFormBtn = document.getElementById('cancelFormBtn');
            const fieldLabel = document.getElementById('fieldLabel');
            const fieldIcon = document.getElementById('fieldIcon');
            const iconQuickSelect = document.getElementById('iconQuickSelect');
            const fieldActionType = document.getElementById('fieldActionType');
            const fieldTargetLabel = document.getElementById('fieldTargetLabel');
            const fieldTarget = document.getElementById('fieldTarget');
            const submitFormLabel = document.getElementById('submitFormLabel');
            const studioNotice = document.getElementById('studioNotice');
            const studioButtonList = document.getElementById('studioButtonList');

            let editingIndex = null;

            function flashStudioNotice(msg) {
                studioNotice.textContent = msg;
                studioNotice.classList.remove('hidden');
                clearTimeout(flashStudioNotice._t);
                flashStudioNotice._t = setTimeout(() => {
                    studioNotice.classList.add('hidden');
                }, 2600);
            }

            function updateTargetPlaceholder() {
                const t = fieldActionType.value;
                if (t === 'url') {
                    fieldTargetLabel.textContent = 'Destination URL';
                    fieldTarget.placeholder = 'https://example.com or /about';
                } else if (t === 'scroll') {
                    fieldTargetLabel.textContent = 'Section Element ID';
                    fieldTarget.placeholder = 'starlight-crater or nebula-pad';
                } else if (t === 'callback') {
                    fieldTargetLabel.textContent = 'Registered Callback Name';
                    fieldTarget.placeholder = 'cosmicParty, scrollTop, or toggleStudio';
                } else {
                    fieldTargetLabel.textContent = 'Internal Panel Key or Message';
                    fieldTarget.placeholder = 'Custom panel message shown when clicked';
                }
            }

            fieldActionType.addEventListener('change', updateTargetPlaceholder);
            iconQuickSelect.addEventListener('change', () => {
                if (iconQuickSelect.value) {
                    fieldIcon.value = iconQuickSelect.value;
                    iconQuickSelect.value = '';
                }
            });

            function openEditorForm(editIdx = null) {
                editingIndex = editIdx;
                if (editIdx !== null && window.NAV_ITEMS[editIdx]) {
                    const item = window.NAV_ITEMS[editIdx];
                    formModeTitle.textContent = `✏️ Edit "${item.label}"`;
                    submitFormLabel.textContent = 'Update';
                    fieldLabel.value = item.label;
                    fieldIcon.value = item.icon || '';
                    fieldActionType.value = item.actionType || 'panel';
                    fieldTarget.value = item.target || '';
                } else {
                    if (window.NAV_ITEMS.length >= MAX_NAV_ITEMS) {
                        flashStudioNotice(`Maximum of ${MAX_NAV_ITEMS} buttons reached!`);
                        return;
                    }
                    formModeTitle.textContent = '✨ Add New Navigation Button';
                    submitFormLabel.textContent = 'Add Button';
                    fieldLabel.value = '';
                    fieldIcon.value = '🛸';
                    fieldActionType.value = 'panel';
                    fieldTarget.value = '';
                }
                updateTargetPlaceholder();
                buttonEditorForm.classList.remove('hidden');
                fieldLabel.focus();
            }

            function closeEditorForm() {
                editingIndex = null;
                buttonEditorForm.classList.add('hidden');
            }

            studioToggleBtn.addEventListener('click', () => {
                const isOpen = studioShell.classList.toggle('is-open');
                studioToggleBtn.setAttribute('aria-expanded', String(isOpen));
                audio.playButtonPop(isOpen ? 580 : 440);
            });

            openAddFormBtn.addEventListener('click', () => {
                audio.playButtonPop(600);
                openEditorForm(null);
            });

            cancelFormBtn.addEventListener('click', () => {
                audio.playButtonPop(420);
                closeEditorForm();
            });

            buttonEditorForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const label = fieldLabel.value.trim();
                if (!label) return;

                const icon = fieldIcon.value.trim().slice(0, 4);
                const actionType = fieldActionType.value;
                const target = fieldTarget.value.trim();
                const prevActiveId = window.NAV_ITEMS[activeTabIdx]?.id;

                if (editingIndex !== null && window.NAV_ITEMS[editingIndex]) {
                    window.NAV_ITEMS[editingIndex] = Object.assign({}, window.NAV_ITEMS[editingIndex], {
                        label,
                        icon,
                        actionType,
                        target
                    });
                    flashStudioNotice(`Updated "${label}"!`);
                } else {
                    if (window.NAV_ITEMS.length >= MAX_NAV_ITEMS) {
                        flashStudioNotice(`Maximum of ${MAX_NAV_ITEMS} buttons reached!`);
                        return;
                    }
                    const newItem = {
                        id: `${label.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${Date.now().toString(36)}`,
                        label,
                        icon,
                        actionType,
                        target
                    };
                    window.NAV_ITEMS.push(newItem);
                    flashStudioNotice(`Added "${label}"! Click it in the bar to watch Zorp fly over.`);
                }

                closeEditorForm();
                syncAllUI(prevActiveId);
                audio.playAlienBleepBloop();
            });

            document.querySelectorAll('.preset-chip').forEach((chip) => {
                chip.addEventListener('click', () => {
                    if (window.NAV_ITEMS.length >= MAX_NAV_ITEMS) {
                        flashStudioNotice(`Maximum of ${MAX_NAV_ITEMS} buttons reached!`);
                        return;
                    }
                    const label = chip.dataset.presetLabel;
                    const icon = chip.dataset.presetIcon || '';
                    const prevActiveId = window.NAV_ITEMS[activeTabIdx]?.id;

                    window.NAV_ITEMS.push({
                        id: `${label.toLowerCase()}_${Date.now().toString(36)}`,
                        label,
                        icon,
                        actionType: 'panel',
                        target: `${icon} ${label} — Added via Cozy Alien Button Studio!`
                    });
                    syncAllUI(prevActiveId);
                    flashStudioNotice(`Added "${label}" to the navigation bar!`);
                    audio.playButtonPop(640);
                });
            });

            saveLocalBtn.addEventListener('click', () => {
                try {
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(window.NAV_ITEMS));
                    flashStudioNotice('Saved configuration to browser localStorage! ✓');
                    audio.playAlienBleepBloop();
                } catch (e) {
                    flashStudioNotice('Could not write to localStorage in this browser context.');
                }
            });

            restoreDefaultBtn.addEventListener('click', () => {
                window.NAV_ITEMS = cloneItems(DEFAULT_NAV_ITEMS);
                activeTabIdx = 0;
                try {
                    localStorage.removeItem(STORAGE_KEY);
                } catch (e) {}
                closeEditorForm();
                syncAllUI('home');
                flashStudioNotice('Restored default Home, Profile & Settings buttons!');
                audio.playButtonPop(520);
            });

            exportJsonBtn.addEventListener('click', () => {
                const jsonStr = JSON.stringify(window.NAV_ITEMS, null, 2);
                const blob = new Blob([jsonStr], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'zorp-alien-ufo-nav-config.json';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                flashStudioNotice('Downloaded zorp-alien-ufo-nav-config.json!');
                audio.playButtonPop(620);
            });

            copyJsonBtn.addEventListener('click', () => {
                const jsonStr = JSON.stringify(window.NAV_ITEMS, null, 2);
                copyTextSafely(jsonStr);
                const prev = copyJsonLabel.textContent;
                copyJsonLabel.textContent = 'Copied! ✓';
                flashStudioNotice('Copied NAV_ITEMS JSON to clipboard!');
                audio.playAlienBleepBloop();
                setTimeout(() => {
                    copyJsonLabel.textContent = prev;
                }, 1600);
            });

            function updateStudioActiveHighlight() {
                const rows = studioButtonList.querySelectorAll('.studio-item-row');
                rows.forEach((row, i) => {
                    row.classList.toggle('is-current', i === activeTabIdx);
                });
            }

            function renderStudioList() {
                const count = window.NAV_ITEMS.length;
                navCountBadge.textContent = String(count);
                openAddFormBtn.disabled = count >= MAX_NAV_ITEMS;

                const actionLabels = {
                    panel: 'Panel',
                    url: 'URL',
                    scroll: 'Scroll ID',
                    callback: 'Callback'
                };

                studioButtonList.innerHTML = '';
                window.NAV_ITEMS.forEach((item, idx) => {
                    const row = document.createElement('div');
                    row.className = 'studio-item-row flex flex-wrap items-center justify-between gap-2' + (idx === activeTabIdx ? ' is-current' : '');

                    const leftInfo = document.createElement('div');
                    leftInfo.className = 'flex items-center gap-2 min-w-0';
                    leftInfo.innerHTML = `
                        <span class="w-7 h-7 rounded-lg bg-[#ECEBFA] border-2 border-[#231F42] flex items-center justify-center text-sm shrink-0">${item.icon || '🛸'}</span>
                        <div class="min-w-0">
                            <div class="flex items-center gap-1.5">
                                <span class="text-sm font-bold text-[#231F42] truncate">${escapeHtml(item.label)}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#ECEBFA] border border-[#231F42]/30 text-[#231F42]">${actionLabels[item.actionType] || 'Panel'}</span>
                            </div>
                            <p class="font-body text-[11px] text-[#6C6791] truncate max-w-[230px] sm:max-w-[300px]">${escapeHtml(item.target || 'Default interactive panel')}</p>
                        </div>
                    `;

                    const controls = document.createElement('div');
                    controls.className = 'flex items-center gap-1 shrink-0';

                    const leftBtn = makeMiniBtn('←', 'Move left', idx === 0, () => {
                        const prevActiveId = window.NAV_ITEMS[activeTabIdx]?.id;
                        const tmp = window.NAV_ITEMS[idx - 1];
                        window.NAV_ITEMS[idx - 1] = window.NAV_ITEMS[idx];
                        window.NAV_ITEMS[idx] = tmp;
                        syncAllUI(prevActiveId);
                        audio.playButtonPop(540);
                    });

                    const rightBtn = makeMiniBtn('→', 'Move right', idx === count - 1, () => {
                        const prevActiveId = window.NAV_ITEMS[activeTabIdx]?.id;
                        const tmp = window.NAV_ITEMS[idx + 1];
                        window.NAV_ITEMS[idx + 1] = window.NAV_ITEMS[idx];
                        window.NAV_ITEMS[idx] = tmp;
                        syncAllUI(prevActiveId);
                        audio.playButtonPop(540);
                    });

                    const editBtn = makeMiniBtn('Edit', 'Edit button', false, () => {
                        audio.playButtonPop(580);
                        openEditorForm(idx);
                    });

                    const dupBtn = makeMiniBtn('Dup', 'Duplicate button', count >= MAX_NAV_ITEMS, () => {
                        const prevActiveId = window.NAV_ITEMS[activeTabIdx]?.id;
                        const copy = Object.assign({}, item, {
                            id: `${item.id}_copy_${Date.now().toString(36)}`,
                            label: `${item.label} 2`.slice(0, 18)
                        });
                        window.NAV_ITEMS.splice(idx + 1, 0, copy);
                        syncAllUI(prevActiveId);
                        flashStudioNotice(`Duplicated "${item.label}"!`);
                        audio.playButtonPop(620);
                    });

                    const delBtn = makeMiniBtn('✕', 'Delete button', count <= MIN_NAV_ITEMS, () => {
                        const prevActiveId = window.NAV_ITEMS[activeTabIdx]?.id;
                        const removed = window.NAV_ITEMS.splice(idx, 1)[0];
                        if (editingIndex === idx) closeEditorForm();
                        syncAllUI(prevActiveId);
                        flashStudioNotice(`Removed "${removed.label}".`);
                        audio.playButtonPop(400);
                    }, true);

                    controls.append(leftBtn, rightBtn, editBtn, dupBtn, delBtn);
                    row.append(leftInfo, controls);
                    studioButtonList.appendChild(row);
                });
            }

            function makeMiniBtn(text, title, disabled, onClick, isDanger = false) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.textContent = text;
                btn.title = title;
                btn.ariaLabel = title;
                btn.disabled = disabled;
                btn.className = `px-2 py-1 rounded-lg text-xs font-bold border-2 border-[#231F42] transition-transform cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                    isDanger ? 'bg-[#FFA8B8]/65 hover:bg-[#FFA8B8]' : 'bg-white hover:bg-[#ECEBFA]'
                }`;
                btn.addEventListener('click', onClick);
                return btn;
            }

            function escapeHtml(str) {
                return String(str)
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;');
            }

            function syncAllUI(preserveActiveId = null) {
                renderPillNavigation(preserveActiveId);
                renderStudioList();
            }

            // =========================================================================
            // 7. SAKUGA-VFX DOCS DRAWER (5 TABS + CLIPBOARD COPY)
            // =========================================================================
            const docsShell = document.getElementById('docsShell');
            const docsToggleBtn = document.getElementById('docsToggleBtn');
            const docsCodeView = document.getElementById('docsCodeView');
            const docsTabs = document.querySelectorAll('.docs-tab');
            const copyDocBtn = document.getElementById('copyDocBtn');
            const copyBtnLabel = document.getElementById('copyBtnLabel');

            const DOC_SNIPPETS = {
                css: `/* Zorp's Interactive Pill Button Elevation & UFO-Landing Keyframes */
.pill-segment.is-active {
  background: linear-gradient(180deg, #FFFFFF 0%, #ECEBFA 100%);
  transform: translateY(-9px);
  border: 3.5px solid #231F42;
  border-radius: 20px;
  box-shadow: 0 9px 0 -2px #B8B5E8, 0 9px 0 1px #231F42;
}

.pill-segment.is-pressed {
  animation: ufoButtonPress 0.42s cubic-bezier(0.22, 1.45, 0.36, 1);
}

@keyframes ufoButtonPress {
  0%   { transform: translateY(-6px) scale(1, 1); }
  26%  { transform: translateY(7px) scale(1.045, 0.87); }
  58%  { transform: translateY(-13px) scale(0.97, 1.055); }
  82%  { transform: translateY(-7.5px) scale(1.015, 0.985); }
  100% { transform: translateY(-9px) scale(1, 1); }
}`,

                svg: `<!-- Sakuga Mini Ringed Planet & Yellow Alert Wedges SVG -->
<svg width="24" height="24" viewBox="0 0 36 36" fill="none">
  <ellipse cx="18" cy="18" rx="14" ry="5" transform="rotate(-16 18 18)" stroke="#231F42" stroke-width="3" fill="none"/>
  <circle cx="18" cy="18" r="7.5" fill="#9BE8A8" stroke="#231F42" stroke-width="2.2"/>
</svg>

<svg width="36" height="32" viewBox="0 0 36 32" fill="none">
  <path d="M6 12 L22 4 L25 11 L9 17 Z" fill="#F5D77F" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M9 21 L26 17 L27 24 L10 26 Z" fill="#F5D77F" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
</svg>`,

                three: `// Zorp & Floating Mini-UFO — Multi-Joint 3D Rig & Flight FSM
// Hierarchy: ufoRoot -> ufoHoverGroup
//   ├── saucerGroup (upper/lower discs, cockpit rim, 8 chasing rim lights, thruster, tractorBeam)
//   └── alienPelvisGroup (torso + space collar + shoulder/elbow arms + neckPivot -> headGroup)
//         ├── 2-Bone Spring Antennae (base -> mid + glowing gold bobbles)
//         └── 4-State Unobstructed 3D Eyes + Eyebrows + Blush + 3 Mouths
// States: 'IDLE' | 'SLEEPING' | 'ANTICIPATION' | 'FLYING' | 'LANDING' | 'CELEBRATE'
// 1. Flight Physics: UFO banks into turn, pitches forward, rim lights chase fast,
//    antennae stream backward, and a dashed lavender/mint trail follows behind.
// 2. Tractor Beam: glows softly in IDLE, dims in SLEEPING, flares brightly on LANDING & CELEBRATE.`,

                integration: `// Standalone Integration Using window.NAV_ITEMS (No Builder Required)
// 1. Hide or remove #studioShell if you don't want the live editor UI.
// 2. Register safe JS callbacks on window.ZORP_NAV_CALLBACKS:
window.ZORP_NAV_CALLBACKS.launchMission = (item) => {
  console.log('Launching mission from:', item.label);
};

// 3. Configure window.NAV_ITEMS with routes, section IDs, or callbacks:
window.NAV_ITEMS = [
  { id: 'home',     label: 'Home',     icon: '🏠', actionType: 'scroll',   target: 'starlight-crater' },
  { id: 'missions', label: 'Missions', icon: '🛸', actionType: 'scroll',   target: 'nebula-pad' },
  { id: 'about',    label: 'About',    icon: '👽', actionType: 'url',      target: '/about' },
  { id: 'launch',   label: 'Launch',   icon: '🚀', actionType: 'callback', target: 'launchMission' }
];
// Zorp automatically locks his UFO to every button's getBoundingClientRect() via ResizeObserver!`,

                prompt: `Create a complete, self-contained single-file interactive web application titled "Zorp — The Cozy Alien & UFO Sakuga Navigation Playground" using HTML, CSS, vanilla JavaScript, Tailwind CSS (CDN), Google Fonts (Fredoka, Nunito, JetBrains Mono), and Three.js r128:
- Palette: #FAF9F5 dotted cream paper, #231F42 bold ink outlines, #B8B5E8 extruded shadows, #ECEBFA soft periwinkle, #F5D77F starlight gold, #FFA8B8 rosy blush, #9BE8A8 mint alien skin, #E8E5FA lavender-silver UFO hull, and #9BE8D8 translucent tractor beam.
- Multi-Joint 3D Rig ("Zorp & Mini-UFO"): 4-step MeshToonMaterial + #231F42 BackSide inverted-hull outlines, open-top convertible saucer with 8 chasing rim lights, thruster ring & translucent tractor beam, seated mint-green chibi alien with periwinkle space collar, shoulder/elbow mitten arms, 2-bone spring antennae with glowing gold bobbles, 100% unobstructed 4-state 3D eyes with cursor tracking, blush cheeks, and 3 mouths.
- Finite State Machine: IDLE (anti-gravity bob + chasing lights + mini boost hop), SLEEPING (autopilot hover + dim beam + drooping antennae + zZz + hover twitch), ANTICIPATION (dip/rev + alert wedges), FLYING (parabolic swoop + banking roll + dashed starlight trail), LANDING (hover-brake + tractor beam flare + cosmic burst), and CELEBRATE (360° UFO saucer spin + disco beam + waving arms + hearts). Include the Cozy Alien Button Studio (1–8 buttons), procedural Web Audio ZorpAudio SFX, and 5-tab SAKUGA-VFX DOCS drawer.`
            };

            let activeDocTab = 'css';
            docsCodeView.textContent = DOC_SNIPPETS[activeDocTab];

            docsToggleBtn.addEventListener('click', () => {
                const isOpen = docsShell.classList.toggle('is-open');
                docsToggleBtn.setAttribute('aria-expanded', String(isOpen));
                audio.playButtonPop(isOpen ? 560 : 420);
            });

            docsTabs.forEach((tab) => {
                tab.addEventListener('click', () => {
                    activeDocTab = tab.dataset.docTab;
                    docsTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
                    docsCodeView.textContent = DOC_SNIPPETS[activeDocTab];
                    copyBtnLabel.textContent = activeDocTab === 'prompt' ? 'Copy Prompt' : 'Copy Snippet';
                    audio.playButtonPop(620);
                });
            });

            function copyTextSafely(text) {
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
            }

            copyDocBtn.addEventListener('click', () => {
                copyTextSafely(DOC_SNIPPETS[activeDocTab]);
                const prev = copyBtnLabel.textContent;
                copyBtnLabel.textContent = 'Copied! ✓';
                audio.playAlienBleepBloop();
                setTimeout(() => {
                    copyBtnLabel.textContent = prev;
                }, 1600);
            });

            // =========================================================================
            // 8. INITIALIZE UI & THREE.JS SCENE
            // =========================================================================
            syncAllUI('home');

            if (document.readyState === 'complete') {
                initThreeZorpScene();
            } else {
                window.addEventListener('load', initThreeZorpScene);
            }
        })();