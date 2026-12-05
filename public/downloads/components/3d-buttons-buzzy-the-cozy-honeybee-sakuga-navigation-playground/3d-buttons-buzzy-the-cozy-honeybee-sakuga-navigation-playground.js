(function () {
            'use strict';

            // =========================================================================
            // 0. CLEAN DEVELOPER CONFIGURATION & SAFE CALLBACK REGISTRY
            // =========================================================================
            const STORAGE_KEY = 'buzzy_honeybee_nav_items_v1';
            const MIN_NAV_ITEMS = 1;
            const MAX_NAV_ITEMS = 8;

            // Permanent Fixed Honeybee Palette (NEVER changes across tabs!)
            const FIXED_BUZZY_PALETTE = Object.freeze({
                beeYellowHex: 0xFFD452,
                cocoaStripeHex: 0x3A261E,
                ruffCreamHex: 0xFFF3C4,
                wingSkyHex: 0xEAF7FF,
                blushHex: 0xFFA8B8,
                tonguePinkHex: 0xF4859E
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
                    icon: '🐝',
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
                home: 'Welcome to Buzzy\'s cozy honeybee navigation bar! Click any tab to watch him zip, bank, and hover over it.',
                profile: 'Buzzy the Honeybee • Home Hive: Sunbeam Meadow • Favorite Treat: Warm Clover Honey & Daisy Nectar 🐝🍯',
                settings: 'Customize up to 8 buttons in the Cozy Honeybee Button Studio below—Buzzy stays locked to every tab!'
            };

            // Safe developer-registered JS callbacks (zero eval or arbitrary code execution)
            window.BUZZY_NAV_CALLBACKS = {
                honeyParty: (item) => {
                    showDemoPanel(item.icon || '🍯', `${item.label} — Honey Party!`, 'Registered callback "honeyParty" launched a golden pollen celebration!');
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
            // 1. AMBIENT BACKGROUND DECORATION (STARS, HONEYCOMBS & DAISY BLOSSOMS)
            // =========================================================================
            const ambientDecor = document.getElementById('ambientDecor');

            const starPositions = [
                { x: '8%',  y: '24%', size: 22, color: '#F5D77F', dur: '4.2s', delay: '0s' },
                { x: '11%', y: '78%', size: 24, color: '#FFD452', dur: '5.1s', delay: '0.6s' },
                { x: '17%', y: '86%', size: 15, color: '#FFA8B8', dur: '4.4s', delay: '0.9s' },
                { x: '91%', y: '30%', size: 22, color: '#F5D77F', dur: '4.7s', delay: '0.3s' },
                { x: '84%', y: '90%', size: 20, color: '#FFD452', dur: '5.4s', delay: '1.1s' },
                { x: '24%', y: '18%', size: 14, color: '#F2C96B', dur: '3.9s', delay: '0.8s' }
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

            // Mini pastel honeycomb hexagons & cute daisy blossoms
            const floraDecor = [
                { x: '6%',  y: '46%', type: 'honeycomb', size: 32, rot: '-10deg', dur: '7.4s', delay: '0.2s', dx: '8px' },
                { x: '86%', y: '41%', type: 'daisy',     size: 30, rot: '14deg',  dur: '6.8s', delay: '0.8s', dx: '-9px' },
                { x: '88%', y: '81%', type: 'honeycomb', size: 30, rot: '12deg',  dur: '7.9s', delay: '1.2s', dx: '7px' },
                { x: '74%', y: '15%', type: 'daisy',     size: 24, rot: '-16deg', dur: '6.6s', delay: '1.5s', dx: '-6px' }
            ];

            floraDecor.forEach((f) => {
                const el = document.createElement('div');
                el.className = 'ambient-flora';
                el.style.left = f.x;
                el.style.top = f.y;
                el.style.setProperty('--rot', f.rot);
                el.style.setProperty('--dur', f.dur);
                el.style.setProperty('--delay', f.delay);
                el.style.setProperty('--dx', f.dx);

                if (f.type === 'honeycomb') {
                    el.innerHTML = `
                        <svg width="${f.size}" height="${f.size}" viewBox="0 0 36 36" fill="none">
                            <polygon points="18,4 29,10.5 29,23.5 18,30 7,23.5 7,10.5"
                                     fill="#FFF3C4" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
                            <polygon points="18,9.5 24.5,13.2 24.5,20.8 18,24.5 11.5,20.8 11.5,13.2"
                                     fill="#F2C96B" opacity="0.72"/>
                        </svg>
                    `;
                } else {
                    el.innerHTML = `
                        <svg width="${f.size}" height="${f.size}" viewBox="0 0 32 32" fill="none">
                            <circle cx="16" cy="8" r="4.5" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
                            <circle cx="24" cy="16" r="4.5" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
                            <circle cx="16" cy="24" r="4.5" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
                            <circle cx="8" cy="16" r="4.5" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
                            <circle cx="16" cy="16" r="5" fill="#FFD452" stroke="#231F42" stroke-width="2"/>
                        </svg>
                    `;
                }
                ambientDecor.appendChild(el);
            });

            // =========================================================================
            // 2. PROCEDURAL WEB AUDIO API SOUND ENGINE ("BuzzyAudio")
            // =========================================================================
            class BuzzyAudio {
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
                playBeeBuzzZip() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Soft musical cartoon bee buzz-zip with fast wing-flutter vibrato
                    const osc = ctx.createOscillator();
                    const lfo = ctx.createOscillator();
                    const lfoGain = ctx.createGain();
                    const filter = ctx.createBiquadFilter();
                    const gain = ctx.createGain();

                    osc.type = 'sawtooth';
                    osc.frequency.setValueAtTime(240, now);
                    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
                    osc.frequency.exponentialRampToValueAtTime(310, now + 0.28);

                    lfo.type = 'sine';
                    lfo.frequency.setValueAtTime(38, now);
                    lfoGain.gain.setValueAtTime(26, now);
                    lfo.connect(lfoGain);
                    lfoGain.connect(osc.frequency);

                    filter.type = 'lowpass';
                    filter.frequency.setValueAtTime(1150, now);

                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.065, now + 0.025);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.29);

                    osc.connect(filter);
                    filter.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    lfo.start(now);
                    osc.stop(now + 0.30);
                    lfo.stop(now + 0.30);
                }
                playHoneyChime() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Gentle warm honey-chime landing pop
                    const notes = [523.25, 659.25, 783.99];
                    notes.forEach((freq, idx) => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = 'triangle';
                        const start = now + idx * 0.025;
                        osc.frequency.setValueAtTime(freq, start);
                        osc.frequency.exponentialRampToValueAtTime(freq * 1.04, start + 0.10);

                        gain.gain.setValueAtTime(0.001, start);
                        gain.gain.linearRampToValueAtTime(0.075, start + 0.012);
                        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);

                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(start);
                        osc.stop(start + 0.15);
                    });
                }
                playBeeCelebrateChirp() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Cheerful happy buzz-chirp on celebrate
                    const seq = [
                        { t: 0.00, f1: 660, f2: 960, dur: 0.075 },
                        { t: 0.085, f1: 820, f2: 1180, dur: 0.08 },
                        { t: 0.175, f1: 980, f2: 1420, dur: 0.11 }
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

            const audio = new BuzzyAudio();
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
            // 3. 2D SAKUGA HONEYBEE VFX PARTICLE SPAWNERS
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
                el.style.left = `${screenX - dirSign * 46}px`;
                el.style.top = `${screenY - 68}px`;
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
                const colors = ['#FFD452', '#FFF3C4', '#F2C96B'];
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

            function spawnTakeoffPollenPuffs(screenX, screenY, dirSign = 1) {
                if (prefersReducedMotion) return;
                for (let i = 0; i < 3; i++) {
                    const el = document.createElement('div');
                    el.className = 'vfx-burst';
                    const tx = -dirSign * (18 + i * 12);
                    const ty = -8 - i * 8;
                    el.style.left = `${screenX}px`;
                    el.style.top = `${screenY - 12}px`;
                    el.style.setProperty('--tx', `${tx}px`);
                    el.style.setProperty('--ty', `${ty}px`);
                    el.style.setProperty('--rot', `${-dirSign * (20 + i * 12)}deg`);
                    el.style.setProperty('--dur', '0.44s');
                    el.innerHTML = i === 1
                        ? `<svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                             <circle cx="10" cy="10" r="6" fill="#FFD452" stroke="#231F42" stroke-width="1.8"/>
                           </svg>`
                        : `<svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                             <circle cx="10" cy="10" r="5.5" fill="#FFF3C4" stroke="#231F42" stroke-width="1.8"/>
                           </svg>`;
                    vfxLayer.appendChild(el);
                    setTimeout(() => el.remove(), 460);
                }
            }

            function spawnHoneySakugaBurst(screenX, screenY, includeHearts = false) {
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
                    } else if (i % 4 === 1) {
                        // Cute golden honey droplet
                        el.innerHTML = `
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path d="M12 3 C12 3 6 10.5 6 14.5 C6 17.8 8.7 20.5 12 20.5 C15.3 20.5 18 17.8 18 14.5 C18 10.5 12 3 12 3 Z"
                                      fill="#FFD452" stroke="#231F42" stroke-width="2" stroke-linejoin="round"/>
                            </svg>
                        `;
                    } else if (i % 4 === 2) {
                        // Mini daisy blossom
                        el.innerHTML = `
                            <svg width="18" height="18" viewBox="0 0 28 28" fill="none">
                                <circle cx="14" cy="7" r="4" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
                                <circle cx="21" cy="14" r="4" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
                                <circle cx="14" cy="21" r="4" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
                                <circle cx="7" cy="14" r="4" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
                                <circle cx="14" cy="14" r="4.2" fill="#FFD452" stroke="#231F42" stroke-width="1.8"/>
                            </svg>
                        `;
                    } else {
                        // 4-point golden pollen star sparkle
                        el.innerHTML = `
                            <svg width="17" height="17" viewBox="0 0 28 28" fill="none">
                                <path d="M14 2 C15 10, 18 13, 26 14 C18 15, 15 18, 14 26 C13 18, 10 15, 2 14 C10 13, 13 10, 14 2 Z"
                                      fill="#F5D77F" stroke="#231F42" stroke-width="2.1" stroke-linejoin="round"/>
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
                demoPanelIcon.textContent = icon || '🐝';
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
                    const registry = window.BUZZY_NAV_CALLBACKS || {};
                    const fn = registry[target];
                    if (typeof fn === 'function') {
                        fn(item);
                    } else {
                        const available = Object.keys(registry).join(', ');
                        showDemoPanel(item.icon || '⚡', item.label, `Callback "${target || 'none'}" not registered. Try: ${available}`, 'JS Callback');
                    }
                } else {
                    const msg = DEMO_PANEL_CONTENT[target] || target || `Viewing the ${item.label} section in Buzzy's honeybee playground.`;
                    showDemoPanel(item.icon || '🐝', item.label, msg, 'Internal Panel');
                }
            }

            // =========================================================================
            // 5. THREE.JS r128 PROCEDURAL CHIBI HONEYBEE "BUZZY" RIG
            // =========================================================================
            const pillNavWrapper = document.getElementById('pillNavWrapper');
            const pillNav = document.getElementById('pillNav');
            const statusText = document.getElementById('statusText');
            const statusDot = document.getElementById('statusDot');

            let activeTabIdx = 0;
            let segmentEls = [];
            let beeController = null;

            function setStatus(text, dotColor = '#FFD452') {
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
                            if (beeController) {
                                beeController.celebrateOnActive(item.label);
                            }
                        } else {
                            btn.classList.remove('is-tap-press');
                            void btn.offsetWidth;
                            btn.classList.add('is-tap-press');
                            if (beeController) {
                                beeController.flyToTab(idx);
                            } else {
                                setActiveButtonUI(idx, true);
                            }
                        }
                    });

                    return btn;
                });

                segmentEls.forEach((el) => pillNav.appendChild(el));

                if (beeController) {
                    beeController.syncAnchors(true);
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
                if (beeController) {
                    beeController.syncAnchors(false);
                }
            }

            function initThreeBuzzyScene() {
                if (typeof THREE === 'undefined') {
                    setStatus('Buzzy is ready (2D fallback mode)! 🐝🍯', '#FFD452');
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

                // Calibrated studio lighting for warm pastel cel-shading
                const hemiLight = new THREE.HemisphereLight(0xFFFFFF, 0xF5E7C6, 0.90);
                scene.add(hemiLight);

                const keyLight = new THREE.DirectionalLight(0xFFFDF5, 0.45);
                keyLight.position.set(3.2, 6.2, 7.5);
                scene.add(keyLight);

                const rimLight = new THREE.DirectionalLight(0xFFF6D6, 0.30);
                rimLight.position.set(-4.5, 4.2, -5.0);
                scene.add(rimLight);

                // 4-Step Soft Cel-Shading Gradient Map
                const gradData = new Uint8Array([
                    214, 206, 202, 255,
                    234, 228, 224, 255,
                    247, 244, 240, 255,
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

                function addInkOutline(mesh, sx = 1.05, sy = 1.05, sz = 1.05) {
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

                // Crisp procedural honey-yellow & cocoa-brown horizontal stripe texture (zero Z-fighting!)
                function buildBeeBodyStripeTexture() {
                    const c = document.createElement('canvas');
                    c.width = 256;
                    c.height = 256;
                    const ctx = c.getContext('2d');

                    // Base golden honey yellow
                    ctx.fillStyle = '#FFD452';
                    ctx.fillRect(0, 0, 256, 256);

                    // Clean horizontal cocoa-brown stripes across the plump bee body
                    ctx.fillStyle = '#3A261E';
                    ctx.fillRect(0, 74, 256, 34);
                    ctx.fillRect(0, 144, 256, 36);
                    ctx.fillRect(0, 212, 256, 44);

                    // Subtle warm highlight band on top yellow segment
                    ctx.fillStyle = 'rgba(255, 248, 212, 0.35)';
                    ctx.fillRect(0, 22, 256, 28);

                    return applyColorSpace(new THREE.CanvasTexture(c));
                }

                // Soft warm-honey highlight texture for Buzzy's round chibi head
                function buildBeeHeadTexture() {
                    const c = document.createElement('canvas');
                    c.width = 256;
                    c.height = 256;
                    const ctx = c.getContext('2d');
                    ctx.fillStyle = '#FFD452';
                    ctx.fillRect(0, 0, 256, 256);
                    const grad = ctx.createRadialGradient(128, 118, 14, 128, 128, 112);
                    grad.addColorStop(0.0, '#FFE896');
                    grad.addColorStop(0.55, '#FFD966');
                    grad.addColorStop(1.0, '#FFD452');
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, 256, 256);
                    return applyColorSpace(new THREE.CanvasTexture(c));
                }

                // Soft warm-honey grounded contact shadow texture
                function buildHoneyShadowTexture() {
                    const c = document.createElement('canvas');
                    c.width = 128;
                    c.height = 128;
                    const ctx = c.getContext('2d');
                    const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 60);
                    grad.addColorStop(0.0, 'rgba(242, 201, 107, 0.52)');
                    grad.addColorStop(0.45, 'rgba(58, 38, 30, 0.24)');
                    grad.addColorStop(1.0, 'rgba(242, 201, 107, 0.0)');
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, 128, 128);
                    return applyColorSpace(new THREE.CanvasTexture(c));
                }

                // ---------------------------------------------------------------------
                // BUILD MULTI-JOINT 3D RIG: "BUZZY THE COZY HONEYBEE"
                // Hierarchy:
                //   beeRoot -> hoverGroup -> thoraxGroup
                //     ├── stripedBeeBody + tiny rounded stinger + multi-puff cream collar ruff
                //     ├── leftWingPivot / rightWingPivot (forewing + hindwing with subtle ink rim)
                //     ├── leftArmRig / rightArmRig (shoulder -> elbow)
                //     ├── leftFootPivot / rightFootPivot (tucked dangling hind feet)
                //     └── neckPivot -> headGroup
                //           ├── leftAntennaRig / rightAntennaRig (2-bone curled bee antennae)
                //           ├── leftEyeRig / rightEyeRig (4-state 3D eyes + eyebrows)
                //           └── blush cheeks + 3 expressive mouths
                // ---------------------------------------------------------------------
                const beeRoot = new THREE.Group();
                scene.add(beeRoot);

                const contactShadowMat = new THREE.MeshBasicMaterial({
                    map: buildHoneyShadowTexture(),
                    transparent: true,
                    depthWrite: false
                });
                const contactShadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 0.96), contactShadowMat);
                contactShadowMesh.rotation.x = -Math.PI / 2;
                contactShadowMesh.renderOrder = -2;
                scene.add(contactShadowMesh);

                const hoverGroup = new THREE.Group();
                beeRoot.add(hoverGroup);

                const thoraxGroup = new THREE.Group();
                hoverGroup.add(thoraxGroup);

                // Permanent Honeybee Materials
                const beeBodyMat = createToonMat({ map: buildBeeBodyStripeTexture() });
                const beeHeadMat = createToonMat({ map: buildBeeHeadTexture() });
                const beeCocoaMat = createToonMat({ color: FIXED_BUZZY_PALETTE.cocoaStripeHex });
                const beeRuffMat = createToonMat({ color: FIXED_BUZZY_PALETTE.ruffCreamHex });
                const wingMat = new THREE.MeshBasicMaterial({
                    color: FIXED_BUZZY_PALETTE.wingSkyHex,
                    transparent: true,
                    opacity: 0.78,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });
                const wingRimMat = new THREE.MeshBasicMaterial({
                    color: 0x231F42,
                    transparent: true,
                    opacity: 0.55,
                    side: THREE.DoubleSide
                });

                const inkBasicMat = createBasicMat(0x231F42);
                const eyeBlackNavyMat = createBasicMat(0x18152E);
                const whiteBasicMat = createBasicMat(0xFFFFFF);
                const honeyIrisMat = createBasicMat(0xFFE082);
                const starSparkleMat = createBasicMat(0xFFF6C2);
                const blushMat = createBasicMat(FIXED_BUZZY_PALETTE.blushHex);
                const tonguePinkMat = createBasicMat(FIXED_BUZZY_PALETTE.tonguePinkHex);

                // Plump rounded chibi bee body with horizontal stripes
                const bodyGeo = new THREE.SphereGeometry(0.45, 34, 26);
                bodyGeo.scale(0.98, 1.06, 1.02);
                const bodyMesh = new THREE.Mesh(bodyGeo, beeBodyMat);
                bodyMesh.position.set(0, 0.04, -0.04);
                addInkOutline(bodyMesh, 1.05, 1.05, 1.05);
                thoraxGroup.add(bodyMesh);

                // Cute tiny rounded dark cocoa stinger nub at the back
                const stingerGeo = new THREE.ConeGeometry(0.082, 0.22, 16);
                stingerGeo.rotateX(-Math.PI * 0.62);
                const stingerMesh = new THREE.Mesh(stingerGeo, beeCocoaMat);
                stingerMesh.position.set(0, -0.22, -0.46);
                addInkOutline(stingerMesh, 1.14, 1.08, 1.14);
                thoraxGroup.add(stingerMesh);

                // Sculpted multi-puff cream-gold fuzzy collar ruff around the neck
                const ruffGroup = new THREE.Group();
                ruffGroup.position.set(0, 0.36, 0.02);
                const ruffCount = 9;
                const ruffGeo = new THREE.SphereGeometry(0.135, 14, 12);
                for (let i = 0; i < ruffCount; i++) {
                    const ang = (i / ruffCount) * Math.PI * 2;
                    const puff = new THREE.Mesh(ruffGeo, beeRuffMat);
                    puff.position.set(Math.cos(ang) * 0.30, Math.sin(ang * 2) * 0.02, Math.sin(ang) * 0.28);
                    puff.scale.set(1.08, 0.86, 1.02);
                    addInkOutline(puff, 1.10, 1.10, 1.10);
                    ruffGroup.add(puff);
                }
                thoraxGroup.add(ruffGroup);

                // Translucent 4-Wing Flutter Rig (Forewing + Hindwing per side)
                function createWingPairPivot(sideSign) {
                    const wingPivot = new THREE.Group();
                    wingPivot.position.set(sideSign * 0.24, 0.22, -0.32);

                    // Larger rounded forewing
                    const foreShape = new THREE.Shape();
                    foreShape.moveTo(0, 0);
                    foreShape.bezierCurveTo(sideSign * 0.26, 0.34, sideSign * 0.78, 0.38, sideSign * 0.82, 0.10);
                    foreShape.bezierCurveTo(sideSign * 0.84, -0.14, sideSign * 0.42, -0.22, 0, -0.04);
                    foreShape.closePath();

                    const foreGeo = new THREE.ShapeGeometry(foreShape, 18);
                    const foreMesh = new THREE.Mesh(foreGeo, wingMat);
                    foreMesh.renderOrder = 2;
                    wingPivot.add(foreMesh);

                    const foreRimPts = foreShape.getPoints(24).map((p) => new THREE.Vector3(p.x, p.y, 0));
                    foreRimPts.push(foreRimPts[0].clone());
                    const foreRimCurve = new THREE.CatmullRomCurve3(foreRimPts);
                    const foreRimMesh = new THREE.Mesh(new THREE.TubeGeometry(foreRimCurve, 32, 0.014, 6, false), wingRimMat);
                    wingPivot.add(foreRimMesh);

                    // Smaller rounded hindwing
                    const hindShape = new THREE.Shape();
                    hindShape.moveTo(0, -0.06);
                    hindShape.bezierCurveTo(sideSign * 0.20, -0.02, sideSign * 0.52, -0.08, sideSign * 0.50, -0.26);
                    hindShape.bezierCurveTo(sideSign * 0.48, -0.40, sideSign * 0.20, -0.36, 0, -0.14);
                    hindShape.closePath();

                    const hindGeo = new THREE.ShapeGeometry(hindShape, 16);
                    const hindMesh = new THREE.Mesh(hindGeo, wingMat);
                    hindMesh.position.set(0, -0.02, -0.02);
                    hindMesh.renderOrder = 2;
                    wingPivot.add(hindMesh);

                    const hindRimPts = hindShape.getPoints(20).map((p) => new THREE.Vector3(p.x, p.y, -0.02));
                    hindRimPts.push(hindRimPts[0].clone());
                    const hindRimCurve = new THREE.CatmullRomCurve3(hindRimPts);
                    const hindRimMesh = new THREE.Mesh(new THREE.TubeGeometry(hindRimCurve, 26, 0.012, 6, false), wingRimMat);
                    wingPivot.add(hindRimMesh);

                    return wingPivot;
                }

                const leftWingPivot = createWingPairPivot(-1);
                const rightWingPivot = createWingPairPivot(1);
                thoraxGroup.add(leftWingPivot);
                thoraxGroup.add(rightWingPivot);

                // Articulated Cute Dark-Cocoa Front Arms (Shoulder -> Elbow)
                const upperArmGeo = createSmoothCapsule(0.056, 0.10, 8, 14);
                const forearmGeo = createSmoothCapsule(0.052, 0.10, 8, 14);
                const pawGeo = new THREE.SphereGeometry(0.062, 12, 10);

                function createBeeArmRig(sideSign) {
                    const shoulderPivot = new THREE.Group();
                    shoulderPivot.position.set(sideSign * 0.34, 0.20, 0.22);

                    const upperMesh = new THREE.Mesh(upperArmGeo, beeCocoaMat);
                    upperMesh.position.set(0, -0.05, 0.02);
                    addInkOutline(upperMesh, 1.12, 1.08, 1.12);
                    shoulderPivot.add(upperMesh);

                    const elbowPivot = new THREE.Group();
                    elbowPivot.position.set(0, -0.10, 0.04);
                    shoulderPivot.add(elbowPivot);

                    const foreMesh = new THREE.Mesh(forearmGeo, beeCocoaMat);
                    foreMesh.position.set(0, -0.05, 0.02);
                    addInkOutline(foreMesh, 1.12, 1.08, 1.12);
                    elbowPivot.add(foreMesh);

                    const pawMesh = new THREE.Mesh(pawGeo, beeCocoaMat);
                    pawMesh.position.set(0, -0.10, 0.03);
                    addInkOutline(pawMesh, 1.12, 1.12, 1.12);
                    elbowPivot.add(pawMesh);

                    return { shoulder: shoulderPivot, elbow: elbowPivot };
                }

                const leftArmRig = createBeeArmRig(-1);
                const rightArmRig = createBeeArmRig(1);
                thoraxGroup.add(leftArmRig.shoulder);
                thoraxGroup.add(rightArmRig.shoulder);

                // Tucked Little Hind Feet that dangle & kick adorably mid-air
                function createHindFootPivot(sideSign) {
                    const footPivot = new THREE.Group();
                    footPivot.position.set(sideSign * 0.20, -0.34, 0.06);

                    const legMesh = new THREE.Mesh(createSmoothCapsule(0.052, 0.11, 8, 14), beeCocoaMat);
                    legMesh.position.set(0, -0.07, 0);
                    addInkOutline(legMesh, 1.14, 1.08, 1.14);
                    footPivot.add(legMesh);

                    const toeMesh = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), beeCocoaMat);
                    toeMesh.position.set(0, -0.13, 0.03);
                    toeMesh.scale.set(0.95, 0.80, 1.25);
                    addInkOutline(toeMesh, 1.14, 1.14, 1.14);
                    footPivot.add(toeMesh);

                    return footPivot;
                }

                const leftFootPivot = createHindFootPivot(-1);
                const rightFootPivot = createHindFootPivot(1);
                thoraxGroup.add(leftFootPivot);
                thoraxGroup.add(rightFootPivot);

                // Neck Pivot & Round Warm-Gold Chibi Head
                const neckPivot = new THREE.Group();
                neckPivot.position.set(0, 0.42, 0.06);
                thoraxGroup.add(neckPivot);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 0.34, 0.02);
                neckPivot.add(headGroup);

                const headGeo = new THREE.SphereGeometry(0.49, 42, 32);
                headGeo.rotateY(-Math.PI / 2);
                const posAttr = headGeo.attributes.position;
                for (let i = 0; i < posAttr.count; i++) {
                    let x = posAttr.getX(i);
                    let y = posAttr.getY(i);
                    let z = posAttr.getZ(i);
                    const cheekBoost = y < 0.06 ? 1.0 + 0.12 * Math.max(0, 1.0 - Math.abs(y + 0.12) * 2.1) : 1.0;
                    x *= 1.12 * cheekBoost;
                    y *= 0.94;
                    z *= 0.98;
                    posAttr.setXYZ(i, x, y, z);
                }
                headGeo.computeVertexNormals();

                const headMesh = new THREE.Mesh(headGeo, beeHeadMat);
                addInkOutline(headMesh, 1.045, 1.048, 1.048);
                headGroup.add(headMesh);

                // 2-Bone Articulated Curled Bee Antennae with Dark Cocoa Bobble Tips
                function createBeeAntennaRig(sideSign) {
                    const basePivot = new THREE.Group();
                    basePivot.position.set(sideSign * 0.21, 0.42, 0.04);
                    basePivot.rotation.z = -sideSign * 0.24;

                    const stalkMesh = new THREE.Mesh(createSmoothCapsule(0.028, 0.16, 8, 12), beeCocoaMat);
                    stalkMesh.position.set(0, 0.09, 0);
                    addInkOutline(stalkMesh, 1.18, 1.06, 1.18);
                    basePivot.add(stalkMesh);

                    const tipPivot = new THREE.Group();
                    tipPivot.position.set(0, 0.18, 0);
                    tipPivot.rotation.x = 0.34;
                    basePivot.add(tipPivot);

                    const tipStalk = new THREE.Mesh(createSmoothCapsule(0.024, 0.13, 8, 12), beeCocoaMat);
                    tipStalk.position.set(0, 0.07, 0);
                    addInkOutline(tipStalk, 1.18, 1.06, 1.18);
                    tipPivot.add(tipStalk);

                    const bobbleMesh = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), beeCocoaMat);
                    bobbleMesh.position.set(0, 0.16, 0);
                    addInkOutline(bobbleMesh, 1.12, 1.12, 1.12);
                    tipPivot.add(bobbleMesh);

                    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.019, 8, 8), whiteBasicMat);
                    glint.position.set(-0.022, 0.184, 0.052);
                    tipPivot.add(glint);

                    return { base: basePivot, tip: tipPivot };
                }

                const leftAntennaRig = createBeeAntennaRig(-1);
                const rightAntennaRig = createBeeAntennaRig(1);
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

                // 100% Unobstructed Front-Mounted 3D Glossy Anime Bee Eyes & Eyebrows
                function createBeeEyeRig(sideSign) {
                    const socket = new THREE.Group();
                    socket.position.set(sideSign * 0.195, 0.02, 0.470);
                    socket.rotation.y = sideSign * 0.24;

                    const browPivot = new THREE.Group();
                    browPivot.position.set(0, 0.136, 0.004);
                    const browArc = createArcMesh([
                        new THREE.Vector3(-0.044, -0.006, 0.002),
                        new THREE.Vector3( 0.000,  0.011, 0.008),
                        new THREE.Vector3( 0.044, -0.006, 0.002)
                    ], 0.015);
                    browPivot.add(browArc);
                    socket.add(browPivot);

                    // A) OPEN GLOSSY ANIME EYE ('idle', 'excited', 'surprised')
                    const openGroup = new THREE.Group();
                    socket.add(openGroup);

                    const pupilAssembly = new THREE.Group();
                    openGroup.add(pupilAssembly);

                    const irisGeo = new THREE.SphereGeometry(0.090, 26, 20);
                    irisGeo.scale(0.95, 1.14, 0.22);
                    const irisMesh = new THREE.Mesh(irisGeo, eyeBlackNavyMat);
                    pupilAssembly.add(irisMesh);

                    // Warm honey-amber lower iris crescent
                    const glowGeo = new THREE.SphereGeometry(0.050, 18, 12);
                    glowGeo.scale(1.16, 0.62, 0.22);
                    const glowMesh = new THREE.Mesh(glowGeo, honeyIrisMat);
                    glowMesh.position.set(0, -0.044, 0.005);
                    pupilAssembly.add(glowMesh);

                    const coreGeo = new THREE.SphereGeometry(0.046, 18, 12);
                    coreGeo.scale(1.08, 0.70, 0.22);
                    const coreMesh = new THREE.Mesh(coreGeo, eyeBlackNavyMat);
                    coreMesh.position.set(0, -0.026, 0.008);
                    pupilAssembly.add(coreMesh);

                    // Dual white specular sparkles
                    const mainSparkleGeo = new THREE.SphereGeometry(0.028, 14, 10);
                    mainSparkleGeo.scale(0.95, 1.16, 0.24);
                    const mainSparkle = new THREE.Mesh(mainSparkleGeo, whiteBasicMat);
                    mainSparkle.position.set(-0.028, 0.036, 0.016);
                    pupilAssembly.add(mainSparkle);

                    const subSparkle = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), whiteBasicMat);
                    subSparkle.position.set(0.028, -0.028, 0.016);
                    pupilAssembly.add(subSparkle);

                    // 4-point star sparkle for EXCITED expression
                    const excitedStar = createFourPointStarMesh(0.028);
                    excitedStar.position.set(0.030, 0.030, 0.018);
                    excitedStar.visible = false;
                    pupilAssembly.add(excitedStar);

                    // B) HAPPY UPTURNED ARC (◠ ◠)
                    const happyGroup = new THREE.Group();
                    happyGroup.visible = false;
                    happyGroup.add(createArcMesh([
                        new THREE.Vector3(-0.082, -0.020, 0.006),
                        new THREE.Vector3(-0.032,  0.038, 0.016),
                        new THREE.Vector3( 0.032,  0.038, 0.016),
                        new THREE.Vector3( 0.082, -0.020, 0.006)
                    ], 0.022));
                    socket.add(happyGroup);

                    // C) BLINKING CLOSED ARC
                    const blinkGroup = new THREE.Group();
                    blinkGroup.visible = false;
                    blinkGroup.add(createArcMesh([
                        new THREE.Vector3(-0.078,  0.008, 0.006),
                        new THREE.Vector3( 0.000, -0.014, 0.016),
                        new THREE.Vector3( 0.078,  0.008, 0.006)
                    ], 0.020));
                    socket.add(blinkGroup);

                    // D) SLEEPING PEACEFUL ARC (︶ ︶)
                    const sleepGroup = new THREE.Group();
                    sleepGroup.visible = false;
                    sleepGroup.add(createArcMesh([
                        new THREE.Vector3(-0.078,  0.022, 0.006),
                        new THREE.Vector3(-0.030, -0.024, 0.016),
                        new THREE.Vector3( 0.030, -0.024, 0.016),
                        new THREE.Vector3( 0.078,  0.022, 0.006)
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

                const leftEyeRig = createBeeEyeRig(-1);
                const rightEyeRig = createBeeEyeRig(1);
                headGroup.add(leftEyeRig.socket);
                headGroup.add(rightEyeRig.socket);

                // Rosy oval cheek blushes (#FFA8B8)
                [-1, 1].forEach((sideSign) => {
                    const blushGeo = new THREE.SphereGeometry(0.092, 20, 14);
                    blushGeo.scale(1.22, 0.62, 0.22);
                    const blush = new THREE.Mesh(blushGeo, blushMat);
                    blush.position.set(sideSign * 0.30, -0.068, 0.432);
                    blush.rotation.y = sideSign * 0.36;
                    headGroup.add(blush);
                });

                // 3 Expressive 3D Mouths (:3/'w' smile, open joyful smile with bobbing tongue, surprised 'o')
                const mouthGroup = new THREE.Group();
                mouthGroup.position.set(0, -0.075, 0.478);
                headGroup.add(mouthGroup);

                const smileWMouth = new THREE.Group();
                smileWMouth.add(createArcMesh([
                    new THREE.Vector3(-0.068,  0.012, -0.005),
                    new THREE.Vector3(-0.034, -0.018,  0.006),
                    new THREE.Vector3( 0.000,  0.012,  0.009)
                ], 0.015));
                smileWMouth.add(createArcMesh([
                    new THREE.Vector3( 0.000,  0.012,  0.009),
                    new THREE.Vector3( 0.034, -0.018,  0.006),
                    new THREE.Vector3( 0.068,  0.012, -0.005)
                ], 0.015));
                mouthGroup.add(smileWMouth);

                const openLaughMouth = new THREE.Group();
                openLaughMouth.visible = false;
                const dShape = new THREE.Shape();
                dShape.moveTo(-0.078, 0.016);
                dShape.lineTo(0.078, 0.016);
                dShape.absarc(0, 0.016, 0.078, 0, -Math.PI, true);
                dShape.closePath();

                const dRim = new THREE.Mesh(new THREE.ShapeGeometry(dShape), inkBasicMat);
                openLaughMouth.add(dRim);

                const tonguePivot = new THREE.Group();
                tonguePivot.position.set(0, -0.022, 0.006);
                const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), tonguePinkMat);
                tongue.scale.set(1.08, 1.06, 0.28);
                tongue.position.set(0, -0.012, 0);
                tonguePivot.add(tongue);
                openLaughMouth.add(tonguePivot);
                mouthGroup.add(openLaughMouth);

                const surprisedMouth = new THREE.Group();
                surprisedMouth.visible = false;
                const oRim = new THREE.Mesh(new THREE.SphereGeometry(0.034, 16, 12), inkBasicMat);
                oRim.scale.set(0.88, 1.15, 0.25);
                surprisedMouth.add(oRim);
                const oInner = new THREE.Mesh(new THREE.SphereGeometry(0.020, 14, 10), blushMat);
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
                let beeBaseScale = 0.44;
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
                    beeBaseScale = THREE.MathUtils.clamp(worldW * 0.112 * densityFactor, 0.34, 0.49);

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
                        curPos.set(tabAnchors[activeTabIdx].x, tabAnchors[activeTabIdx].topY + 0.64 * beeBaseScale, 0.12);
                    }
                }

                // ---------------------------------------------------------------------
                // FINITE STATE MACHINE FOR BUZZY THE HONEYBEE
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
                let microLoopCooldown = 3.8;
                let zzzTimer = 0;
                let antennaTwitchTimer = 0;
                let flightTrailCooldown = 0;

                const pointerNDC = { x: 0, y: 0 };
                window.addEventListener('pointermove', (e) => {
                    pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
                    pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;

                    if (state === 'SLEEPING' && antennaTwitchTimer <= 0) {
                        const beeScreen = worldToScreen(new THREE.Vector3(curPos.x, curPos.y + 0.85 * beeBaseScale, curPos.z));
                        if (Math.hypot(e.clientX - beeScreen.x, e.clientY - beeScreen.y) < 105) {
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

                        const browY = (expr === 'surprised' || expr === 'happy' || expr === 'excited') ? 0.158 : (isSleep ? 0.118 : 0.136);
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
                    audio.playBeeBuzzZip();
                    setStatus(`Buzzy is zipping over to ${targetLabel}… 🐝✨`, '#FFD452');

                    const fromAnchor = tabAnchors[activeTabIdx];
                    const toAnchor = tabAnchors[nextIdx];
                    if (fromAnchor && toAnchor) {
                        const dirSign = toAnchor.x >= fromAnchor.x ? 1 : -1;
                        spawnAlertWedges(fromAnchor.screenX, fromAnchor.screenTopY, dirSign);
                    }

                    if (prefersReducedMotion) {
                        setActiveButtonUI(nextIdx, true);
                        const dest = tabAnchors[nextIdx];
                        curPos.set(dest.x, dest.topY + 0.64 * beeBaseScale, 0.12);
                        spawnHoneySakugaBurst(dest.screenX, dest.screenTopY + 6, false);
                        audio.playHoneyChime();
                        setStatus(`Buzzy perched over ${targetLabel}! 🐝🍯`, '#FFD452');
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
                    audio.playBeeCelebrateChirp();
                    setStatus(`Buzzy is doing a 360° Waggle-Dance Spin over ${label}! 🐝💛`, '#FFA8B8');

                    const anchor = tabAnchors[activeTabIdx];
                    if (anchor) {
                        spawnHoneySakugaBurst(anchor.screenX, anchor.screenTopY + 4, true);
                    }
                    if (!prefersReducedMotion) {
                        enterState('CELEBRATE');
                    }
                }

                beeController = {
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
                    curPos.set(tabAnchors[0].x, tabAnchors[0].topY + 0.64 * beeBaseScale, 0.12);
                    beeRoot.position.copy(curPos);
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
                // MAIN 60FPS MULTI-JOINT SKELETAL & WING FLUTTER ANIMATION LOOP
                // ---------------------------------------------------------------------
                let lastTime = performance.now();

                function animate(now) {
                    requestAnimationFrame(animate);
                    const dt = Math.min((now - lastTime) * 0.001, 0.05);
                    lastTime = now;
                    stateTime += dt;
                    const tSec = now * 0.001;

                    // Default per-frame transform targets
                    let sx = 1.0, sy = 1.0, sz = 1.0;
                    let hoverRotX = 0, hoverRotY = 0, hoverRotZ = 0;
                    let wingFreq = 28.0;
                    let wingAmp = 0.55;
                    let wingBaseY = 0.22;

                    let neckRotX = 0, neckRotY = 0, neckRotZ = 0;
                    let lAntBaseX = 0.0, lAntBaseZ = 0.24, lAntTipX = 0.34, lAntTipZ = 0.06;
                    let rAntBaseX = 0.0, rAntBaseZ = -0.24, rAntTipX = 0.34, rAntTipZ = -0.06;

                    let lShRotX = -0.45, lShRotZ = 0.22, lElbRotX = -0.35;
                    let rShRotX = -0.45, rShRotZ = -0.22, rElbRotX = -0.35;
                    let lFootRotX = 0.18, rFootRotX = 0.18;

                    syncAnchors(false);
                    const safeActiveIdx = Math.min(activeTabIdx, Math.max(0, tabAnchors.length - 1));
                    const activeAnchor = tabAnchors[safeActiveIdx] || { x: 0, topY: 0, bottomY: -1, screenX: window.innerWidth * 0.5, screenTopY: window.innerHeight * 0.4 };
                    const baseHoverY = activeAnchor.topY + 0.68 * beeBaseScale;

                    if (state === 'IDLE') {
                        idleDuration += dt;
                        const bob = Math.sin(tSec * 3.1) * 0.12 * beeBaseScale;
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 10);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, baseHoverY + bob, dt * 10);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.12, dt * 10);

                        hoverRotZ = Math.sin(tSec * 2.0) * 0.06;
                        hoverRotX = Math.cos(tSec * 2.3) * 0.05;

                        const breath = Math.sin(tSec * 2.8);
                        sx = 1.0 + breath * 0.022;
                        sy = 1.0 - breath * 0.018;
                        neckRotZ = Math.sin(tSec * 1.5) * 0.06;

                        // Gentle mid-air dangling foot kick
                        lFootRotX = 0.18 + Math.sin(tSec * 3.6) * 0.16;
                        rFootRotX = 0.18 - Math.sin(tSec * 3.6) * 0.16;

                        // Soft antenna sway
                        const antSway = Math.sin(tSec * 3.0);
                        lAntBaseZ += antSway * 0.06;
                        lAntTipZ  += Math.sin(tSec * 3.0 - 0.55) * 0.10;
                        rAntBaseZ -= Math.sin(tSec * 3.0 + 0.4) * 0.06;
                        rAntTipZ  -= Math.sin(tSec * 3.0 - 0.15) * 0.10;

                        // Occasional playful mini loop-hop!
                        microLoopCooldown -= dt;
                        if (!prefersReducedMotion && microLoopCooldown <= 0 && microLoopCooldown > -0.38) {
                            const hp = -microLoopCooldown / 0.38;
                            const arc = Math.sin(hp * Math.PI);
                            curPos.y = baseHoverY + bob + arc * 0.28 * beeBaseScale;
                            curPos.x = activeAnchor.x + Math.sin(hp * Math.PI * 2) * 0.14 * beeBaseScale;
                            sy = 1.0 + arc * 0.10;
                            sx = 1.0 - arc * 0.06;
                            wingFreq = 44.0;
                            wingAmp = 0.72;
                            lAntBaseX = -0.26 * arc;
                            rAntBaseX = -0.26 * arc;
                        } else if (microLoopCooldown <= -0.38) {
                            microLoopCooldown = 3.8 + Math.random() * 2.6;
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

                        // Settle onto the button edge for a cozy nap after ~5.5s
                        if (idleDuration > 5.5) {
                            const btnLabel = window.NAV_ITEMS[safeActiveIdx]?.label || 'Home';
                            setStatus(`Buzzy is napping softly on ${btnLabel}… zZz`, '#F2C96B');
                            zzzTimer = 0.35;
                            enterState('SLEEPING');
                        }
                    } else if (state === 'SLEEPING') {
                        setExpression('sleeping');
                        // Settle right down onto the top edge of the active button
                        const perchY = activeAnchor.topY + 0.44 * beeBaseScale;
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 8);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, perchY, dt * 8);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.12, dt * 8);

                        // Wings fold softly and barely twitch
                        wingFreq = 2.0;
                        wingAmp = 0.05;
                        wingBaseY = 0.78;

                        const breath = Math.sin(tSec * 1.8);
                        sx = 1.03 + breath * 0.024;
                        sy = 0.94 - breath * 0.018;
                        neckRotX = 0.24 + breath * 0.03;
                        neckRotZ = Math.sin(tSec * 0.9) * 0.04;

                        // Antennae droop gently in sleep
                        lAntBaseZ = 0.56; lAntBaseX = 0.28; lAntTipX = 0.52;
                        rAntBaseZ = -0.56; rAntBaseX = 0.28; rAntTipX = 0.52;

                        // Tucked arms and feet
                        lShRotX = -0.78; lElbRotX = -0.48;
                        rShRotX = -0.78; rElbRotX = -0.48;
                        lFootRotX = 0.35; rFootRotX = 0.35;

                        zzzTimer += dt;
                        if (zzzTimer > 1.45) {
                            zzzTimer = 0;
                            const scr = worldToScreen(new THREE.Vector3(
                                curPos.x + 0.42 * beeBaseScale,
                                curPos.y + 1.12 * beeBaseScale,
                                curPos.z
                            ));
                            spawnZzz(scr.x, scr.y);
                        }
                    } else if (state === 'ANTICIPATION') {
                        // Quick eager crouch/dip & rapid wing rev-up before blasting off
                        const dur = 0.16;
                        const p = Math.min(stateTime / dur, 1);
                        const dip = Math.sin(p * Math.PI * 0.72);
                        const dest = tabAnchors[targetTabIdx] || activeAnchor;
                        const dirSign = dest.x >= activeAnchor.x ? 1 : -1;

                        setExpression(p < 0.55 ? 'surprised' : 'excited');
                        curPos.x = activeAnchor.x - dirSign * dip * 0.10 * beeBaseScale;
                        curPos.y = baseHoverY - dip * 0.20 * beeBaseScale;
                        curPos.z = 0.12;

                        sy = 1.0 - dip * 0.22;
                        sx = 1.0 + dip * 0.18;
                        sz = 1.0 + dip * 0.14;
                        hoverRotZ = dirSign * dip * 0.22;
                        hoverRotX = -0.14 * dip;

                        wingFreq = 52.0;
                        wingAmp = 0.78;

                        lAntBaseX = -0.28 * dip; lAntBaseZ = 0.18;
                        rAntBaseX = -0.28 * dip; rAntBaseZ = -0.18;

                        if (p >= 1) {
                            flightStartPos.copy(curPos);
                            flightTrailCooldown = 0;
                            spawnTakeoffPollenPuffs(activeAnchor.screenX, activeAnchor.screenTopY, dirSign);
                            enterState('FLYING');
                        }
                    } else if (state === 'FLYING') {
                        // Zippy curved parabolic flight arc + banking into turn + depth-occluded swoop on long jumps
                        const dest = tabAnchors[targetTabIdx] || activeAnchor;
                        const dx = dest.x - flightStartPos.x;
                        const dist = Math.abs(dx);
                        const isLongJump = dist > 2.2;
                        const dur = THREE.MathUtils.clamp(0.44 + dist * 0.045, 0.44, 0.68);
                        const p = Math.min(stateTime / dur, 1);
                        const horizEase = easeInOutQuad(p);
                        const dirSign = dx >= 0 ? 1 : -1;

                        setExpression(p > 0.16 && p < 0.86 ? 'happy' : 'excited');

                        const destHoverY = dest.topY + 0.68 * beeBaseScale;
                        const arcHeight = THREE.MathUtils.clamp(0.95 + dist * 0.22, 0.95, 1.55) * beeBaseScale;
                        const arc = Math.sin(p * Math.PI);

                        curPos.x = THREE.MathUtils.lerp(flightStartPos.x, dest.x, horizEase);
                        curPos.y = THREE.MathUtils.lerp(flightStartPos.y, destHoverY, horizEase) + arc * arcHeight;
                        // Graceful depth-occluded swoop behind the bar on long jumps, or forward pop on short hops
                        curPos.z = isLongJump ? (0.12 - Math.sin(p * Math.PI) * 0.42) : (0.12 + arc * 0.22);

                        sy = 1.0 + arc * 0.12;
                        sx = 1.0 - arc * 0.08;
                        hoverRotZ = -dirSign * arc * 0.36;
                        hoverRotX = 0.22 * arc;
                        hoverRotY = dirSign * arc * 0.28;

                        wingFreq = 58.0;
                        wingAmp = 0.82;

                        // Antennae stream dynamically backward in flight
                        lAntBaseX = -0.58 * arc; lAntTipX = -0.25 * arc; lAntBaseZ = 0.24 + dirSign * 0.22 * arc;
                        rAntBaseX = -0.58 * arc; rAntTipX = -0.25 * arc; rAntBaseZ = -0.24 + dirSign * 0.22 * arc;

                        // Tucked arms & trailing feet in flight
                        lShRotX = -0.82; lElbRotX = -0.52;
                        rShRotX = -0.82; rElbRotX = -0.52;
                        lFootRotX = -0.42 * arc;
                        rFootRotX = -0.42 * arc;

                        // Dashed golden dotted bee-flight trail
                        flightTrailCooldown -= dt;
                        if (flightTrailCooldown <= 0 && p > 0.08 && p < 0.92) {
                            flightTrailCooldown = 0.050;
                            const scr = worldToScreen(new THREE.Vector3(curPos.x, curPos.y - 0.08 * beeBaseScale, curPos.z));
                            const slopeAng = Math.atan2(-Math.cos(p * Math.PI) * 0.9, dirSign * 1.0) * (180 / Math.PI);
                            spawnFlightTrailDot(scr.x, scr.y, slopeAng);
                        }

                        if (p >= 1) {
                            setActiveButtonUI(targetTabIdx, true);
                            audio.playHoneyChime();

                            const landedItem = window.NAV_ITEMS[targetTabIdx];
                            setStatus(`Buzzy buzzed over to ${landedItem ? landedItem.label : 'Tab'}! 🐝🍯`, '#FFD452');

                            const updatedAnchor = tabAnchors[targetTabIdx] || dest;
                            spawnHoneySakugaBurst(updatedAnchor.screenX, updatedAnchor.screenTopY + 5, false);
                            enterState('LANDING');
                        }
                    } else if (state === 'LANDING') {
                        // Bouncy hover-brake tap onto the target button + spring settle
                        const dur = 0.36;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;
                        const destHoverY = dest.topY + 0.68 * beeBaseScale;

                        setExpression(p < 0.75 ? 'happy' : 'idle');

                        curPos.x = dest.x;
                        curPos.z = 0.12;
                        wingFreq = 38.0;
                        wingAmp = 0.66;

                        if (p < 0.48) {
                            const k = p / 0.48;
                            const dip = Math.sin(k * Math.PI);
                            curPos.y = destHoverY - dip * 0.24 * beeBaseScale;
                            sy = 1.0 - dip * 0.18;
                            sx = 1.0 + dip * 0.16;

                            lAntBaseX = 0.38 * dip; lAntTipX = 0.56 * dip;
                            rAntBaseX = 0.38 * dip; rAntTipX = 0.56 * dip;
                        } else {
                            const k = (p - 0.48) / 0.52;
                            const rebound = Math.sin(k * Math.PI);
                            curPos.y = destHoverY + rebound * 0.14 * beeBaseScale;
                            sy = 1.0 + rebound * 0.08;
                            sx = 1.0 - rebound * 0.05;
                            lAntBaseX = -0.14 * rebound;
                            rAntBaseX = -0.14 * rebound;
                        }

                        if (p >= 1) {
                            enterState('IDLE');
                        }
                    } else if (state === 'CELEBRATE') {
                        // Clicking active tab: joyful 360° mid-air Honeybee Waggle-Dance Spin!
                        const dur = 0.88;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;
                        const destHoverY = dest.topY + 0.68 * beeBaseScale;

                        setExpression('happy');
                        curPos.x = dest.x;
                        curPos.z = 0.12;

                        if (p < 0.74) {
                            const k = p / 0.74;
                            const arc = Math.sin(k * Math.PI);
                            curPos.y = destHoverY + arc * 0.58 * beeBaseScale;
                            hoverRotY = easeInOutQuad(k) * Math.PI * 2;
                            hoverRotZ = Math.sin(k * Math.PI * 4) * 0.18;
                            sy = 1.0 + arc * 0.14;
                            sx = 1.0 - arc * 0.08;

                            wingFreq = 60.0;
                            wingAmp = 0.85;

                            // Antennae boing playfully
                            lAntBaseZ = 0.44 + Math.sin(tSec * 26) * 0.24;
                            lAntTipZ  = 0.22 + Math.cos(tSec * 26) * 0.24;
                            rAntBaseZ = -0.44 - Math.sin(tSec * 26) * 0.24;
                            rAntTipZ  = -0.22 - Math.cos(tSec * 26) * 0.24;

                            // Waving arms & happy kicking feet!
                            lShRotX = -2.20;
                            lShRotZ =  0.44 - Math.sin(tSec * 26) * 0.28;
                            lElbRotX = -0.28 + Math.cos(tSec * 26) * 0.22;
                            rShRotX = -2.20;
                            rShRotZ = -0.44 + Math.sin(tSec * 26) * 0.28;
                            rElbRotX = -0.28 + Math.cos(tSec * 26) * 0.22;

                            lFootRotX = Math.sin(tSec * 28) * 0.45;
                            rFootRotX = -Math.sin(tSec * 28) * 0.45;
                        } else {
                            const landK = (p - 0.74) / 0.26;
                            const sq = Math.sin(landK * Math.PI);
                            curPos.y = destHoverY - sq * 0.10 * beeBaseScale;
                            sy = 1.0 - sq * 0.14;
                            sx = 1.0 + sq * 0.12;
                            lAntBaseX = 0.30 * sq;
                            rAntBaseX = 0.30 * sq;
                        }

                        if (p >= 1) {
                            const btnLabel = window.NAV_ITEMS[activeTabIdx]?.label || 'Home';
                            setStatus(`Buzzy is hovering happily over ${btnLabel}… 🐝🍯`, '#FFD452');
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

                    // Cute antenna micro-twitch when cursor hovers nearby while napping
                    let antTwitch = 0;
                    if (antennaTwitchTimer > 0) {
                        antennaTwitchTimer -= dt;
                        antTwitch = Math.sin(antennaTwitchTimer * 36) * 0.30;
                    }

                    // Rapid translucent wing flutter
                    const flutter = Math.sin(tSec * wingFreq) * wingAmp;
                    leftWingPivot.rotation.y = THREE.MathUtils.lerp(leftWingPivot.rotation.y, wingBaseY + flutter, dt * 26);
                    rightWingPivot.rotation.y = THREE.MathUtils.lerp(rightWingPivot.rotation.y, -(wingBaseY + flutter), dt * 26);
                    leftWingPivot.rotation.z = flutter * 0.18;
                    rightWingPivot.rotation.z = -flutter * 0.18;

                    // Update grounded warm-honey contact shadow on the active button surface
                    const heightAboveButton = Math.max(0, curPos.y - activeAnchor.topY);
                    const shadowScale = Math.max(0.42, 1.08 - heightAboveButton * 0.48) * beeBaseScale;
                    contactShadowMesh.position.set(curPos.x, activeAnchor.topY + 0.008, Math.max(0.02, curPos.z));
                    contactShadowMesh.scale.set(shadowScale * sx, shadowScale * sz, 1.0);
                    contactShadowMat.opacity = Math.max(0.18, 0.90 - heightAboveButton * 0.65);

                    // Apply hierarchical skeletal transforms smoothly
                    beeRoot.position.copy(curPos);
                    hoverGroup.scale.set(beeBaseScale * sx, beeBaseScale * sy, beeBaseScale * sz);
                    hoverGroup.rotation.x = THREE.MathUtils.lerp(hoverGroup.rotation.x, hoverRotX, dt * 12);
                    hoverGroup.rotation.y = THREE.MathUtils.lerp(hoverGroup.rotation.y, hoverRotY, dt * 12);
                    hoverGroup.rotation.z = THREE.MathUtils.lerp(hoverGroup.rotation.z, hoverRotZ, dt * 12);

                    neckPivot.rotation.x = THREE.MathUtils.lerp(neckPivot.rotation.x, neckRotX, dt * 14);
                    neckPivot.rotation.y = THREE.MathUtils.lerp(neckPivot.rotation.y, neckRotY, dt * 14);
                    neckPivot.rotation.z = THREE.MathUtils.lerp(neckPivot.rotation.z, neckRotZ, dt * 14);

                    // 2-Bone Curled Bee Antennae with smooth secondary lag
                    leftAntennaRig.base.rotation.x = THREE.MathUtils.lerp(leftAntennaRig.base.rotation.x, lAntBaseX, dt * 13);
                    leftAntennaRig.base.rotation.z = THREE.MathUtils.lerp(leftAntennaRig.base.rotation.z, lAntBaseZ - antTwitch, dt * 13);
                    leftAntennaRig.tip.rotation.x = THREE.MathUtils.lerp(leftAntennaRig.tip.rotation.x, lAntTipX, dt * 9);
                    leftAntennaRig.tip.rotation.z = THREE.MathUtils.lerp(leftAntennaRig.tip.rotation.z, lAntTipZ - antTwitch * 0.7, dt * 9);

                    rightAntennaRig.base.rotation.x = THREE.MathUtils.lerp(rightAntennaRig.base.rotation.x, rAntBaseX, dt * 13);
                    rightAntennaRig.base.rotation.z = THREE.MathUtils.lerp(rightAntennaRig.base.rotation.z, rAntBaseZ + antTwitch * 0.5, dt * 13);
                    rightAntennaRig.tip.rotation.x = THREE.MathUtils.lerp(rightAntennaRig.tip.rotation.x, rAntTipX, dt * 9);
                    rightAntennaRig.tip.rotation.z = THREE.MathUtils.lerp(rightAntennaRig.tip.rotation.z, rAntTipZ + antTwitch * 0.4, dt * 9);

                    // Articulated bee arms & dangling hind feet
                    leftArmRig.shoulder.rotation.x = THREE.MathUtils.lerp(leftArmRig.shoulder.rotation.x, lShRotX, dt * 16);
                    leftArmRig.shoulder.rotation.z = THREE.MathUtils.lerp(leftArmRig.shoulder.rotation.z, lShRotZ, dt * 16);
                    leftArmRig.elbow.rotation.x = THREE.MathUtils.lerp(leftArmRig.elbow.rotation.x, lElbRotX, dt * 16);

                    rightArmRig.shoulder.rotation.x = THREE.MathUtils.lerp(rightArmRig.shoulder.rotation.x, rShRotX, dt * 16);
                    rightArmRig.shoulder.rotation.z = THREE.MathUtils.lerp(rightArmRig.shoulder.rotation.z, rShRotZ, dt * 16);
                    rightArmRig.elbow.rotation.x = THREE.MathUtils.lerp(rightArmRig.elbow.rotation.x, rElbRotX, dt * 16);

                    leftFootPivot.rotation.x = THREE.MathUtils.lerp(leftFootPivot.rotation.x, lFootRotX, dt * 14);
                    rightFootPivot.rotation.x = THREE.MathUtils.lerp(rightFootPivot.rotation.x, rFootRotX, dt * 14);

                    renderer.render(scene, camera);
                }

                requestAnimationFrame(animate);
            }

            // =========================================================================
            // 6. COZY HONEYBEE BUTTON STUDIO (NAVIGATION BUTTON BUILDER)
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
                    fieldTarget.placeholder = 'clover-meadow or honeycomb-hive';
                } else if (t === 'callback') {
                    fieldTargetLabel.textContent = 'Registered Callback Name';
                    fieldTarget.placeholder = 'honeyParty, scrollTop, or toggleStudio';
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
                    fieldIcon.value = '🐝';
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
                    flashStudioNotice(`Added "${label}"! Click it in the bar to watch Buzzy zip over.`);
                }

                closeEditorForm();
                syncAllUI(prevActiveId);
                audio.playBeeCelebrateChirp();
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
                        target: `${icon} ${label} — Added via Cozy Honeybee Button Studio!`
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
                    audio.playBeeCelebrateChirp();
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
                a.download = 'buzzy-honeybee-nav-config.json';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                flashStudioNotice('Downloaded buzzy-honeybee-nav-config.json!');
                audio.playButtonPop(620);
            });

            copyJsonBtn.addEventListener('click', () => {
                const jsonStr = JSON.stringify(window.NAV_ITEMS, null, 2);
                copyTextSafely(jsonStr);
                const prev = copyJsonLabel.textContent;
                copyJsonLabel.textContent = 'Copied! ✓';
                flashStudioNotice('Copied NAV_ITEMS JSON to clipboard!');
                audio.playBeeCelebrateChirp();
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
                        <span class="w-7 h-7 rounded-lg bg-[#FFF7DB] border-2 border-[#231F42] flex items-center justify-center text-sm shrink-0">${item.icon || '🐝'}</span>
                        <div class="min-w-0">
                            <div class="flex items-center gap-1.5">
                                <span class="text-sm font-bold text-[#231F42] truncate">${escapeHtml(item.label)}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFF7DB] border border-[#231F42]/30 text-[#231F42]">${actionLabels[item.actionType] || 'Panel'}</span>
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
                    isDanger ? 'bg-[#FFA8B8]/65 hover:bg-[#FFA8B8]' : 'bg-white hover:bg-[#FFF7DB]'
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
                css: `/* Buzzy's Interactive Pill Button Elevation & Landing Keyframes */
.pill-segment.is-active {
  background: linear-gradient(180deg, #FFFFFF 0%, #FFF7DB 100%);
  transform: translateY(-9px);
  border: 3.5px solid #231F42;
  border-radius: 20px;
  box-shadow: 0 9px 0 -2px #F2C96B, 0 9px 0 1px #231F42;
}

.pill-segment.is-pressed {
  animation: beeButtonPress 0.42s cubic-bezier(0.22, 1.45, 0.36, 1);
}

@keyframes beeButtonPress {
  0%   { transform: translateY(-6px) scale(1, 1); }
  26%  { transform: translateY(7px) scale(1.045, 0.87); }
  58%  { transform: translateY(-13px) scale(0.97, 1.055); }
  82%  { transform: translateY(-7.5px) scale(1.015, 0.985); }
  100% { transform: translateY(-9px) scale(1, 1); }
}`,

                svg: `<!-- Sakuga Golden Honey Droplet & Mini Daisy Blossom SVG -->
<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
  <path d="M12 3 C12 3 6 10.5 6 14.5 C6 17.8 8.7 20.5 12 20.5 C15.3 20.5 18 17.8 18 14.5 C18 10.5 12 3 12 3 Z"
        fill="#FFD452" stroke="#231F42" stroke-width="2" stroke-linejoin="round"/>
</svg>

<svg width="20" height="20" viewBox="0 0 28 28" fill="none">
  <circle cx="14" cy="7" r="4" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
  <circle cx="21" cy="14" r="4" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
  <circle cx="14" cy="21" r="4" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
  <circle cx="7" cy="14" r="4" fill="#FFFFFF" stroke="#231F42" stroke-width="1.8"/>
  <circle cx="14" cy="14" r="4.2" fill="#FFD452" stroke="#231F42" stroke-width="1.8"/>
</svg>`,

                three: `// Buzzy the Cozy Honeybee — Multi-Joint 3D Rig & Flight FSM
// Hierarchy: beeRoot -> hoverGroup -> thoraxGroup
//   ├── stripedBeeBody (CanvasTexture stripes) + rounded stinger + multi-puff cream ruff
//   ├── leftWingPivot / rightWingPivot (translucent forewing + hindwing with ink rim)
//   ├── leftArmRig / rightArmRig (shoulder -> elbow) + dangling hind feet
//   └── neckPivot -> headGroup
//         ├── 2-Bone Curled Bee Antennae (base -> tip + dark cocoa bobbles)
//         └── 4-State Unobstructed 3D Eyes + Eyebrows + Blush + 3 Mouths
// States: 'IDLE' | 'SLEEPING' | 'ANTICIPATION' | 'FLYING' | 'LANDING' | 'CELEBRATE'
// 1. Flight Physics: Parabolic arc with banking tilt, high-speed wing buzz,
//    depth-occluded swoop on long jumps, streaming antennae & dashed golden trail.
// 2. Waggle-Dance Celebrate: 360° mid-air spin, waving arms, kicking feet & heart/honey burst!`,

                integration: `// Standalone Integration Using window.NAV_ITEMS (No Builder Required)
// 1. Hide or remove #studioShell if you don't want the live editor UI.
// 2. Register safe JS callbacks on window.BUZZY_NAV_CALLBACKS:
window.BUZZY_NAV_CALLBACKS.honeyParty = (item) => {
  console.log('Honey party triggered from:', item.label);
};

// 3. Configure window.NAV_ITEMS with routes, section IDs, or callbacks:
window.NAV_ITEMS = [
  { id: 'home',   label: 'Home',   icon: '🏠', actionType: 'scroll',   target: 'clover-meadow' },
  { id: 'hive',   label: 'Hive',   icon: '🍯', actionType: 'scroll',   target: 'honeycomb-hive' },
  { id: 'about',  label: 'About',  icon: '🐝', actionType: 'url',      target: '/about' },
  { id: 'party',  label: 'Party',  icon: '✨', actionType: 'callback', target: 'honeyParty' }
];
// Buzzy automatically locks to every button's getBoundingClientRect() via ResizeObserver!`,

                prompt: `Create a complete, self-contained single-file interactive 3D web application titled "Buzzy — The Cozy Honeybee Sakuga Navigation Playground" using HTML, CSS, vanilla JavaScript, Tailwind CSS (CDN), Google Fonts (Fredoka, Nunito, JetBrains Mono), and Three.js r128:
- Palette: #FAF9F5 dotted cream paper with golden-honey polka dots, #231F42 bold ink outlines, #F2C96B extruded 3D pill shadow, #FFF7DB butter-cream active tab gradient, #F5D77F sparkles/wedges, #FFA8B8 rosy blush, #FFD452 honey-yellow bee body, #3A261E cocoa stripes & stinger, #FFF3C4 fuzzy collar ruff, and #EAF7FF translucent wings.
- Multi-Joint 3D Rig ("Buzzy"): 4-step MeshToonMaterial + #231F42 BackSide outlines, striped body CanvasTexture, rounded stinger, multi-puff cream collar ruff, translucent 4-wing flutter rig, articulated arms & dangling hind feet, 2-bone curled bee antennae with dark bobbles, 100% unobstructed 4-state 3D eyes with cursor tracking, blush cheeks, and 3 mouths.
- Finite State Machine: IDLE (buoyant hover bob + mini loop-hop), SLEEPING (perched on button edge + folded wings + drooping antennae + zZz + hover twitch), ANTICIPATION (crouch/dip + wing rev + alert wedges + pollen puffs), FLYING (parabolic arc + banking tilt + depth-occluded long swoop + dashed golden trail), LANDING (bouncy hover-brake tap + honey/daisy/star burst), and CELEBRATE (360° Waggle-Dance Spin + waving arms + hearts). Include Cozy Honeybee Button Studio (1–8 buttons), BuzzyAudio Web Audio SFX, and 5-tab SAKUGA-VFX DOCS drawer.`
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
                audio.playBeeCelebrateChirp();
                setTimeout(() => {
                    copyBtnLabel.textContent = prev;
                }, 1600);
            });

            // =========================================================================
            // 8. INITIALIZE UI & THREE.JS SCENE
            // =========================================================================
            syncAllUI('home');

            if (document.readyState === 'complete') {
                initThreeBuzzyScene();
            } else {
                window.addEventListener('load', initThreeBuzzyScene);
            }
        })();