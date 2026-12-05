(function () {
            'use strict';

            // =========================================================================
            // 0. CLEAN DEVELOPER CONFIGURATION & SAFE CALLBACK REGISTRY
            // =========================================================================
            const STORAGE_KEY = 'mochi_cat_nav_items_v1';
            const MIN_NAV_ITEMS = 1;
            const MAX_NAV_ITEMS = 8;

            // Fixed Calico Coat Palette — Mochi ALWAYS keeps these signature colors across every button!
            const FIXED_CALICO_COAT = Object.freeze({
                creamHex: 0xFFF8EC,
                orangeHex: 0xF4A246,
                brownHex: 0x6B4423,
                blushHex: 0xFFB5C2,
                noseHex: 0x87C7C5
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
                    icon: '🐱',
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
                home: 'Welcome to Mochi\'s cozy navigation bar! Click any button to watch her bound across the tabs.',
                profile: 'Mochi the Cozy Calico • Rank: Sakuga Toe-Bean Hopper • Favorite Treat: Honey Star Biscuits ✨',
                settings: 'Add up to 8 buttons in the Cozy Cat Button Studio below—Mochi keeps her classic Calico fur on every tab!'
            };

            // Safe developer-registered JS callbacks (zero eval or arbitrary code execution)
            window.MOCHI_NAV_CALLBACKS = {
                catnipParty: (item) => {
                    showDemoPanel(item.icon || '🎉', `${item.label} — Catnip Party!`, 'Registered callback "catnipParty" triggered a paw-bean celebration!');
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
            // 1. AMBIENT BACKGROUND DECORATION (STARS, TOE-BEAN PAWS & TULIP BLOOMS)
            // =========================================================================
            const ambientDecor = document.getElementById('ambientDecor');

            const starPositions = [
                { x: '7%',  y: '17%', size: 22, color: '#F5D77F', dur: '4.2s', delay: '0s' },
                { x: '15%', y: '73%', size: 25, color: '#B8B5E8', dur: '5.1s', delay: '0.6s' },
                { x: '87%', y: '19%', size: 24, color: '#F5D77F', dur: '4.7s', delay: '0.3s' },
                { x: '91%', y: '63%', size: 20, color: '#B8B5E8', dur: '5.4s', delay: '1.1s' },
                { x: '23%', y: '25%', size: 15, color: '#B8B5E8', dur: '3.9s', delay: '0.8s' },
                { x: '77%', y: '75%', size: 18, color: '#F5D77F', dur: '4.6s', delay: '1.4s' }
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

            const pawPositions = [
                { x: '12%', y: '34%', size: 20, rot: '-16deg', dur: '6.8s', delay: '0.2s', dx: '8px' },
                { x: '85%', y: '36%', size: 19, rot: '18deg',  dur: '7.2s', delay: '0.7s', dx: '-9px' },
                { x: '29%', y: '14%', size: 16, rot: '-10deg', dur: '6.4s', delay: '1.1s', dx: '6px' },
                { x: '71%', y: '15%', size: 17, rot: '14deg',  dur: '6.9s', delay: '1.5s', dx: '-6px' }
            ];

            pawPositions.forEach((p) => {
                const el = document.createElement('div');
                el.className = 'ambient-paw';
                el.style.left = p.x;
                el.style.top = p.y;
                el.style.setProperty('--rot', p.rot);
                el.style.setProperty('--dur', p.dur);
                el.style.setProperty('--delay', p.delay);
                el.style.setProperty('--dx', p.dx);
                el.innerHTML = `
                    <svg width="${p.size}" height="${p.size}" viewBox="0 0 24 24" fill="none">
                        <ellipse cx="12" cy="15.5" rx="4.5" ry="3.6" fill="#FFB5C2" stroke="#231F42" stroke-width="1.8"/>
                        <circle cx="6.8" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.6"/>
                        <circle cx="12" cy="8.2" r="2.2" fill="#FFB5C2" stroke="#231F42" stroke-width="1.6"/>
                        <circle cx="17.2" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.6"/>
                    </svg>
                `;
                ambientDecor.appendChild(el);
            });

            // Cozy Lavender & Coral Tulip Blooms inspired by the Cozy Cat Mood Lineup
            const tulipPositions = [
                { x: '8%',  y: '60%', color: '#A999D4', rot: '-8deg', dur: '7.6s', delay: '0.4s' },
                { x: '88%', y: '48%', color: '#EE8662', rot: '10deg', dur: '8.2s', delay: '1.2s' }
            ];

            tulipPositions.forEach((tp) => {
                const el = document.createElement('div');
                el.className = 'ambient-tulip';
                el.style.left = tp.x;
                el.style.top = tp.y;
                el.style.setProperty('--rot', tp.rot);
                el.style.setProperty('--dur', tp.dur);
                el.style.setProperty('--delay', tp.delay);
                el.innerHTML = `
                    <svg width="36" height="44" viewBox="0 0 42 50" fill="none">
                        <path d="M 21 46 C 20 34, 21 24, 21 18" stroke="#231F42" stroke-width="2.4" stroke-linecap="round"/>
                        <path d="M 20 38 C 10 36, 5 28, 8 24 C 13 23, 19 31, 20 38 Z" fill="#B4C98C" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
                        <path d="M 22 36 C 31 32, 37 25, 34 21 C 29 20, 23 29, 22 36 Z" fill="#B4C98C" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
                        <path d="M 12 15 C 10 8, 15 3, 19 6 C 21 3, 27 4, 26 10 C 30 13, 26 20, 19 19 C 16 20, 13 18, 12 15 Z"
                              fill="${tp.color}" stroke="#231F42" stroke-width="2.3" stroke-linejoin="round"/>
                    </svg>
                `;
                ambientDecor.appendChild(el);
            });

            // =========================================================================
            // 2. PROCEDURAL WEB AUDIO API SOUND ENGINE (CAT CHIRPS, POPS & WHOOSH)
            // =========================================================================
            class MochiAudio {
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
                playCatHop() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(340, now);
                    osc.frequency.exponentialRampToValueAtTime(720, now + 0.12);
                    osc.frequency.exponentialRampToValueAtTime(580, now + 0.19);

                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.10, now + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.20);

                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.21);
                }
                playPawPressLanding() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Soft tactile button thump
                    const thump = ctx.createOscillator();
                    const tGain = ctx.createGain();
                    thump.type = 'triangle';
                    thump.frequency.setValueAtTime(240, now);
                    thump.frequency.exponentialRampToValueAtTime(105, now + 0.085);
                    tGain.gain.setValueAtTime(0.13, now);
                    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
                    thump.connect(tGain);
                    tGain.connect(ctx.destination);
                    thump.start(now);
                    thump.stop(now + 0.10);

                    // Cute high sparkle chime
                    const chime = ctx.createOscillator();
                    const cGain = ctx.createGain();
                    chime.type = 'sine';
                    chime.frequency.setValueAtTime(840, now + 0.02);
                    chime.frequency.exponentialRampToValueAtTime(1180, now + 0.09);
                    cGain.gain.setValueAtTime(0.001, now + 0.02);
                    cGain.gain.linearRampToValueAtTime(0.07, now + 0.032);
                    cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
                    chime.connect(cGain);
                    cGain.connect(ctx.destination);
                    chime.start(now + 0.02);
                    chime.stop(now + 0.11);
                }
                playMewChirp() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;
                    const notes = [
                        { start: 0.00, f1: 620, f2: 920, dur: 0.085 },
                        { start: 0.09, f1: 860, f2: 1140, dur: 0.11 }
                    ];
                    notes.forEach((n) => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(n.f1, now + n.start);
                        osc.frequency.exponentialRampToValueAtTime(n.f2, now + n.start + n.dur);
                        gain.gain.setValueAtTime(0.001, now + n.start);
                        gain.gain.linearRampToValueAtTime(0.085, now + n.start + 0.018);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur + 0.02);
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(now + n.start);
                        osc.stop(now + n.start + n.dur + 0.03);
                    });
                }
                playButtonPop(pitch = 580) {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(pitch, now);
                    osc.frequency.exponentialRampToValueAtTime(pitch * 1.42, now + 0.075);
                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.085, now + 0.012);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.10);
                }
            }

            const audio = new MochiAudio();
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
            // 3. 2D SAKUGA CAT VFX PARTICLE SPAWNERS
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

            function spawnWhoosh(screenX, screenY) {
                if (prefersReducedMotion) return;
                const el = document.createElement('div');
                el.className = 'whoosh-pill';
                el.textContent = 'nyoom!';
                el.style.left = `${screenX}px`;
                el.style.top = `${screenY - 12}px`;
                vfxLayer.appendChild(el);
                setTimeout(() => el.remove(), 650);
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

            function spawnTakeoffLines(screenX, screenY, dirSign = 1) {
                if (prefersReducedMotion) return;
                for (let j = 0; j < 2; j++) {
                    const line = document.createElement('div');
                    line.className = 'vfx-motion-line';
                    line.style.width = `${22 + j * 8}px`;
                    line.style.left = `${screenX - dirSign * (10 + j * 8)}px`;
                    line.style.top = `${screenY - 8 - j * 10}px`;
                    line.style.setProperty('--ang', `${dirSign > 0 ? -55 : -125}deg`);
                    line.style.setProperty('--dx', `${dirSign * 14}px`);
                    line.style.setProperty('--dy', '-18px');
                    vfxLayer.appendChild(line);
                    setTimeout(() => line.remove(), 360);
                }
            }

            function spawnPawAndSakugaBurst(screenX, screenY, includeHearts = false) {
                if (prefersReducedMotion) return;

                const count = includeHearts ? 10 : 8;
                for (let i = 0; i < count; i++) {
                    const el = document.createElement('div');
                    el.className = 'vfx-burst';

                    const spread = -Math.PI * 0.10 - (Math.PI * 0.80 * i) / Math.max(1, count - 1);
                    const dist = 36 + Math.random() * 44;
                    const tx = Math.cos(spread) * dist;
                    const ty = Math.sin(spread) * dist - 6;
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
                                      fill="#E27D78" stroke="#231F42" stroke-width="2" stroke-linejoin="round"/>
                            </svg>
                        `;
                    } else if (i % 3 === 1) {
                        // Cute pink toe-bean paw print
                        el.innerHTML = `
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <ellipse cx="12" cy="15.5" rx="4.5" ry="3.6" fill="#FFB5C2" stroke="#231F42" stroke-width="1.9"/>
                                <circle cx="6.8" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.7"/>
                                <circle cx="12" cy="8.2" r="2.2" fill="#FFB5C2" stroke="#231F42" stroke-width="1.7"/>
                                <circle cx="17.2" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.7"/>
                            </svg>
                        `;
                    } else {
                        // 4-point sparkle star in gold or periwinkle
                        const starColor = i % 2 === 0 ? '#F5D77F' : '#B8B5E8';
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
                demoPanelIcon.textContent = icon || '🐱';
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
                    const registry = window.MOCHI_NAV_CALLBACKS || {};
                    const fn = registry[target];
                    if (typeof fn === 'function') {
                        fn(item);
                    } else {
                        const available = Object.keys(registry).join(', ');
                        showDemoPanel(item.icon || '⚡', item.label, `Callback "${target || 'none'}" not registered. Try: ${available}`, 'JS Callback');
                    }
                } else {
                    const msg = DEMO_PANEL_CONTENT[target] || target || `Viewing the ${item.label} section inside Mochi's cozy navigation playground.`;
                    showDemoPanel(item.icon || '🐱', item.label, msg, 'Internal Panel');
                }
            }

            // =========================================================================
            // 5. THREE.JS r128 PROCEDURAL CHIBI CAT "MOCHI" & JUMP STATE MACHINE
            // =========================================================================
            const pillNavWrapper = document.getElementById('pillNavWrapper');
            const pillNav = document.getElementById('pillNav');
            const statusText = document.getElementById('statusText');
            const statusDot = document.getElementById('statusDot');

            let activeTabIdx = 0;
            let segmentEls = [];
            let catController = null;

            function setStatus(text, dotColor = '#F4A246') {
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
                    btn.style.setProperty('--seg-accent', '#F4A246');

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
                            if (catController) {
                                catController.celebrateOnActive(item.label);
                            }
                        } else {
                            btn.classList.remove('is-tap-press');
                            void btn.offsetWidth;
                            btn.classList.add('is-tap-press');
                            if (catController) {
                                catController.jumpToTab(idx);
                            } else {
                                setActiveButtonUI(idx, true);
                            }
                        }
                    });

                    return btn;
                });

                segmentEls.forEach((el) => pillNav.appendChild(el));

                if (catController) {
                    catController.syncAnchors(true);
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
                if (catController) {
                    catController.syncAnchors(false);
                }
            }

            function initThreeCatScene() {
                if (typeof THREE === 'undefined') {
                    setStatus('Mochi is ready (2D fallback mode)!', '#F4A246');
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
                // Soft studio cel-shading lights calibrated so warm cream, calico, and mood coats stay rich & vibrant
                const hemiLight = new THREE.HemisphereLight(0xFFFDF8, 0xD4CCE8, 0.82);
                scene.add(hemiLight);

                const keyLight = new THREE.DirectionalLight(0xFFFDF5, 0.44);
                keyLight.position.set(3.2, 6.0, 7.5);
                scene.add(keyLight);

                const rimLight = new THREE.DirectionalLight(0xEAE6FF, 0.28);
                rimLight.position.set(-4.5, 4.2, -5.0);
                scene.add(rimLight);

                // 4-Step Anime Cel-Shading Gradient Map for richer 3D volume without washing out pastels
                const gradData = new Uint8Array([
                    178, 174, 194, 255,
                    208, 205, 222, 255,
                    234, 232, 244, 255,
                    250, 249, 254, 255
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

                function addInkOutline(mesh, sx = 1.048, sy = 1.048, sz = 1.048) {
                    const hull = new THREE.Mesh(mesh.geometry, outlineMat);
                    hull.scale.set(sx, sy, sz);
                    mesh.add(hull);
                    return hull;
                }

                function createSmoothCapsule(radius, cylinderLength, capSegs = 10, radialSegs = 22) {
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
                // PROCEDURAL sRGB CANVAS TEXTURES FOR CALICO & COZY MOOD COATS
                // ---------------------------------------------------------------------
                function buildCalicoBodyTexture() {
                    const c = document.createElement('canvas');
                    c.width = 512;
                    c.height = 512;
                    const ctx = c.getContext('2d');
                    ctx.fillStyle = '#FFF8EC';
                    ctx.fillRect(0, 0, 512, 512);

                    // Calico orange patches on right & left flanks (leaving front chest u=0.5 creamy!)
                    ctx.fillStyle = '#F4A246';
                    ctx.beginPath();
                    ctx.ellipse(385, 255, 110, 125, 0.2, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.beginPath();
                    ctx.ellipse(105, 290, 82, 92, -0.2, 0, Math.PI * 2);
                    ctx.fill();

                    // Warm brown calico spot nestled inside the orange patch
                    ctx.fillStyle = '#6B4423';
                    ctx.beginPath();
                    ctx.ellipse(410, 225, 52, 48, -0.15, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.beginPath();
                    ctx.ellipse(88, 315, 38, 42, 0.1, 0, Math.PI * 2);
                    ctx.fill();

                    const tex = new THREE.CanvasTexture(c);
                    return applyColorSpace(tex);
                }

                function buildCalicoHeadTexture() {
                    const c = document.createElement('canvas');
                    c.width = 512;
                    c.height = 512;
                    const ctx = c.getContext('2d');
                    ctx.fillStyle = '#FFF8EC';
                    ctx.fillRect(0, 0, 512, 512);

                    // Calico orange patch over right forehead/temple (centered face is at x=256)
                    ctx.fillStyle = '#F4A246';
                    ctx.beginPath();
                    ctx.ellipse(340, 145, 110, 85, 0.22, 0, Math.PI * 2);
                    ctx.fill();

                    // Warm brown patch on upper-right crown & left ear base
                    ctx.fillStyle = '#6B4423';
                    ctx.beginPath();
                    ctx.ellipse(355, 110, 62, 48, 0.18, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.beginPath();
                    ctx.ellipse(165, 125, 48, 38, -0.25, 0, Math.PI * 2);
                    ctx.fill();

                    const tex = new THREE.CanvasTexture(c);
                    return applyColorSpace(tex);
                }

                // Soft radial contact shadow texture to ground Mochi on top of buttons
                function buildContactShadowTexture() {
                    const c = document.createElement('canvas');
                    c.width = 128;
                    c.height = 128;
                    const ctx = c.getContext('2d');
                    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
                    grad.addColorStop(0.0, 'rgba(35, 31, 66, 0.34)');
                    grad.addColorStop(0.55, 'rgba(35, 31, 66, 0.14)');
                    grad.addColorStop(1.0, 'rgba(35, 31, 66, 0.0)');
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, 128, 128);
                    const tex = new THREE.CanvasTexture(c);
                    return applyColorSpace(tex);
                }

                const calicoBodyTex = buildCalicoBodyTexture();
                const calicoHeadTex = buildCalicoHeadTexture();

                // ---------------------------------------------------------------------
                // BUILD MULTI-JOINT HIERARCHICAL 3D CHIBI CAT RIG ("MOCHI")
                // Skeleton: catRoot -> pelvisGroup -> spineGroup -> neckPivot -> headGroup
                //           + collar/bell pendulum + shoulder/elbow paws + hip/knee hind legs
                //           + 3-bone articulated S-curve tail + grounded contact shadow
                // ---------------------------------------------------------------------
                const catRoot = new THREE.Group();
                scene.add(catRoot);

                // Grounded contact shadow disc projected onto the active button surface
                const contactShadowMat = new THREE.MeshBasicMaterial({
                    map: buildContactShadowTexture(),
                    transparent: true,
                    depthWrite: false
                });
                const contactShadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.96), contactShadowMat);
                contactShadowMesh.rotation.x = -Math.PI / 2;
                contactShadowMesh.renderOrder = -2;
                scene.add(contactShadowMesh);

                // Root pelvis pivot at y = 0 (bottom of Mochi's sitting belly & paws)
                const pelvisGroup = new THREE.Group();
                catRoot.add(pelvisGroup);

                // Spine pivot at lower torso center for natural squash, stretch & forward leap lean
                const spineGroup = new THREE.Group();
                spineGroup.position.set(0, 0.24, 0);
                pelvisGroup.add(spineGroup);

                const bodyMat = createToonMat({ map: calicoBodyTex });
                const headMat = createToonMat({ map: calicoHeadTex });
                const creamMat = createToonMat({ color: FIXED_CALICO_COAT.creamHex });
                const calicoOrangeMat = createToonMat({ color: FIXED_CALICO_COAT.orangeHex });
                const calicoBrownMat = createToonMat({ color: FIXED_CALICO_COAT.brownHex });
                const innerEarMat = createToonMat({ color: FIXED_CALICO_COAT.blushHex });
                const collarBandMat = createToonMat({ color: 0xE27D78 });
                const goldenBellMat = createToonMat({ color: 0xF5D77F });

                const inkBasicMat = createBasicMat(0x231F42);
                const eyeBlackNavyMat = createBasicMat(0x18152E);
                const whiteBasicMat = createBasicMat(0xFFFFFF);
                const amberGlowMat = createBasicMat(0xF4B95F);
                const starSparkleMat = createBasicMat(0xFFF6C2);
                const blushMat = createBasicMat(0xFFB5C2);
                const noseCoralMat = createBasicMat(0xF29AA8);
                const tonguePinkMat = createBasicMat(0xE27D78);
                const angerRedMat = createBasicMat(0xD95C5C);

                // 1. Sculpted Pear-Shaped Chibi Cat Torso (local y = -0.24..0.52 relative to spineGroup)
                const torsoProfile = [
                    new THREE.Vector2(0.001, -0.24),
                    new THREE.Vector2(0.28,  -0.22),
                    new THREE.Vector2(0.47,  -0.13),
                    new THREE.Vector2(0.55,   0.02),
                    new THREE.Vector2(0.53,   0.20),
                    new THREE.Vector2(0.45,   0.36),
                    new THREE.Vector2(0.34,   0.48),
                    new THREE.Vector2(0.001,  0.52)
                ];
                const bodyGeo = new THREE.LatheGeometry(torsoProfile, 44);
                bodyGeo.rotateY(-Math.PI / 2);
                bodyGeo.scale(1.05, 1.0, 0.96);

                const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
                addInkOutline(bodyMesh, 1.044, 1.044, 1.044);
                spineGroup.add(bodyMesh);

                // 2. Cozy Ribbon Collar & Pendulum 3D Golden Bell at Neckline
                const collarGroup = new THREE.Group();
                collarGroup.position.set(0, 0.46, 0.03);
                collarGroup.rotation.x = 0.14;
                spineGroup.add(collarGroup);

                const collarTorus = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.044, 14, 32), collarBandMat);
                collarTorus.rotation.x = Math.PI / 2;
                collarTorus.scale.set(1.05, 0.96, 1.0);
                addInkOutline(collarTorus, 1.08, 1.08, 1.14);
                collarGroup.add(collarTorus);

                const bellPivot = new THREE.Group();
                bellPivot.position.set(0, -0.02, 0.34);
                collarGroup.add(bellPivot);

                const bellRing = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.010, 8, 16), goldenBellMat);
                bellPivot.add(bellRing);

                const bellSphere = new THREE.Mesh(new THREE.SphereGeometry(0.088, 22, 18), goldenBellMat);
                bellSphere.position.set(0, -0.075, 0.012);
                addInkOutline(bellSphere, 1.11, 1.11, 1.11);
                bellPivot.add(bellSphere);

                const bellSlit = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.018, 0.024), inkBasicMat);
                bellSlit.position.set(0, -0.095, 0.088);
                bellPivot.add(bellSlit);

                const bellShine = new THREE.Mesh(new THREE.SphereGeometry(0.020, 10, 8), whiteBasicMat);
                bellShine.position.set(-0.028, -0.048, 0.086);
                bellPivot.add(bellShine);

                // 3. Neck Pivot & Sculpted Chibi Cat Head with Cheek Fur Tufts
                const neckPivot = new THREE.Group();
                neckPivot.position.set(0, 0.48, 0.03);
                spineGroup.add(neckPivot);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 0.28, 0.01);
                neckPivot.add(headGroup);

                const headGeo = new THREE.SphereGeometry(0.58, 48, 36);
                headGeo.rotateY(-Math.PI / 2);

                const posAttr = headGeo.attributes.position;
                for (let i = 0; i < posAttr.count; i++) {
                    let x = posAttr.getX(i);
                    let y = posAttr.getY(i);
                    let z = posAttr.getZ(i);

                    const cheekBoost = y < 0.06 ? 1.0 + 0.11 * Math.max(0, 1.0 - Math.abs(y + 0.14) * 2.1) : 1.0;
                    x *= 1.17 * cheekBoost;
                    y *= 0.90;
                    z *= 0.95;
                    posAttr.setXYZ(i, x, y, z);
                }
                headGeo.computeVertexNormals();

                const headMesh = new THREE.Mesh(headGeo, headMat);
                addInkOutline(headMesh, 1.042, 1.044, 1.044);
                headGroup.add(headMesh);

                // Layered 3D Cheek Fur Tufts on both sides for authentic anime cat silhouette
                function createCheekFurTufts(sideSign, mat) {
                    const tuftGroup = new THREE.Group();
                    tuftGroup.position.set(sideSign * 0.58, -0.10, 0.04);

                    const tuftGeo = new THREE.ConeGeometry(0.075, 0.19, 14);
                    const topTuft = new THREE.Mesh(tuftGeo, mat);
                    topTuft.position.set(sideSign * 0.03, 0.03, 0.01);
                    topTuft.rotation.z = -sideSign * 1.32;
                    topTuft.scale.set(1.0, 1.0, 0.65);
                    addInkOutline(topTuft, 1.14, 1.09, 1.18);
                    tuftGroup.add(topTuft);

                    const lowTuft = new THREE.Mesh(tuftGeo, mat);
                    lowTuft.position.set(sideSign * 0.01, -0.055, -0.01);
                    lowTuft.rotation.z = -sideSign * 1.58;
                    lowTuft.scale.set(0.85, 0.85, 0.62);
                    addInkOutline(lowTuft, 1.15, 1.10, 1.18);
                    tuftGroup.add(lowTuft);

                    return tuftGroup;
                }

                headGroup.add(createCheekFurTufts(-1, creamMat));
                headGroup.add(createCheekFurTufts(1, calicoOrangeMat));

                // 4. Sculpted 3D Beveled Cat Ears with Independent Pivots
                function createBeveledCatEar(outerMat) {
                    const earPivot = new THREE.Group();

                    const shape = new THREE.Shape();
                    shape.moveTo(-0.21, -0.05);
                    shape.quadraticCurveTo(-0.17, 0.24, -0.03, 0.37);
                    shape.quadraticCurveTo(0.0, 0.41, 0.03, 0.37);
                    shape.quadraticCurveTo(0.17, 0.24, 0.21, -0.05);
                    shape.quadraticCurveTo(0.0, -0.09, -0.21, -0.05);

                    const earGeo = new THREE.ExtrudeGeometry(shape, {
                        depth: 0.085,
                        bevelEnabled: true,
                        bevelSegments: 5,
                        steps: 1,
                        bevelSize: 0.054,
                        bevelThickness: 0.054
                    });
                    earGeo.translate(0, 0.14, -0.042);

                    const earMesh = new THREE.Mesh(earGeo, outerMat);
                    addInkOutline(earMesh, 1.09, 1.07, 1.12);
                    earPivot.add(earMesh);

                    const innerShape = new THREE.Shape();
                    innerShape.moveTo(-0.105, 0.08);
                    innerShape.quadraticCurveTo(-0.075, 0.24, 0.0, 0.32);
                    innerShape.quadraticCurveTo(0.075, 0.24, 0.105, 0.08);
                    innerShape.closePath();

                    const innerMesh = new THREE.Mesh(new THREE.ShapeGeometry(innerShape, 14), innerEarMat);
                    innerMesh.position.set(0, 0.02, 0.098);
                    earPivot.add(innerMesh);

                    // Cute white inner-ear fur puff at base
                    const earFluff = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), creamMat);
                    earFluff.scale.set(1.25, 0.72, 0.45);
                    earFluff.position.set(0, 0.07, 0.096);
                    earPivot.add(earFluff);

                    return earPivot;
                }

                const leftEar = createBeveledCatEar(calicoBrownMat);
                leftEar.position.set(-0.35, 0.32, 0.02);
                leftEar.rotation.set(0.08, -0.14, 0.42);
                headGroup.add(leftEar);

                const rightEar = createBeveledCatEar(calicoOrangeMat);
                rightEar.position.set(0.35, 0.32, 0.02);
                rightEar.rotation.set(0.08, 0.14, -0.42);
                headGroup.add(rightEar);

                // Helper: crisp curved tube arc for eyes & mouths
                function createArcMesh(curvePts, radius = 0.022, mat = inkBasicMat) {
                    const curve = new THREE.CatmullRomCurve3(curvePts);
                    const geo = new THREE.TubeGeometry(curve, 18, radius, 10, false);
                    return new THREE.Mesh(geo, mat);
                }

                function createFourPointStarMesh(size = 0.032) {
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

                // 5. 100% Unobstructed Front-Mounted 3D Cat Eyes (Left & Right)
                function createCatEyeRig(sideSign) {
                    const socket = new THREE.Group();
                    socket.position.set(sideSign * 0.215, 0.035, 0.530);
                    socket.rotation.y = sideSign * 0.26;

                    // A) OPEN ANIME CAT EYE (for 'idle', 'excited', 'surprised')
                    const openGroup = new THREE.Group();
                    socket.add(openGroup);

                    const pupilAssembly = new THREE.Group();
                    openGroup.add(pupilAssembly);

                    // Glossy dark-navy oval cat eye
                    const irisGeo = new THREE.SphereGeometry(0.090, 26, 20);
                    irisGeo.scale(0.92, 1.14, 0.22);
                    const irisMesh = new THREE.Mesh(irisGeo, eyeBlackNavyMat);
                    pupilAssembly.add(irisMesh);

                    // Warm honey-amber lower iris glow crescent
                    const amberGeo = new THREE.SphereGeometry(0.050, 18, 12);
                    amberGeo.scale(1.15, 0.62, 0.22);
                    const amberMesh = new THREE.Mesh(amberGeo, amberGlowMat);
                    amberMesh.position.set(0, -0.044, 0.005);
                    pupilAssembly.add(amberMesh);

                    const coreGeo = new THREE.SphereGeometry(0.047, 18, 12);
                    coreGeo.scale(1.08, 0.70, 0.22);
                    const coreMesh = new THREE.Mesh(coreGeo, eyeBlackNavyMat);
                    coreMesh.position.set(0, -0.027, 0.008);
                    pupilAssembly.add(coreMesh);

                    // Primary upper-left white sparkle
                    const mainSparkleGeo = new THREE.SphereGeometry(0.028, 14, 10);
                    mainSparkleGeo.scale(0.95, 1.15, 0.24);
                    const mainSparkle = new THREE.Mesh(mainSparkleGeo, whiteBasicMat);
                    mainSparkle.position.set(-0.029, 0.036, 0.014);
                    pupilAssembly.add(mainSparkle);

                    // Secondary lower-right white sparkle
                    const subSparkle = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), whiteBasicMat);
                    subSparkle.position.set(0.031, -0.029, 0.014);
                    pupilAssembly.add(subSparkle);

                    // 4-point star sparkle for EXCITED expression
                    const excitedStar = createFourPointStarMesh(0.029);
                    excitedStar.position.set(0.033, 0.031, 0.016);
                    excitedStar.visible = false;
                    pupilAssembly.add(excitedStar);

                    // B) HAPPY / BLINK UPTURNED ARC (◠)
                    const happyGroup = new THREE.Group();
                    happyGroup.visible = false;
                    happyGroup.add(createArcMesh([
                        new THREE.Vector3(-0.084, -0.018, 0.005),
                        new THREE.Vector3(-0.032,  0.035, 0.015),
                        new THREE.Vector3( 0.032,  0.035, 0.015),
                        new THREE.Vector3( 0.084, -0.018, 0.005)
                    ], 0.021));
                    socket.add(happyGroup);

                    // C) SLEEPING CLOSED ARC (︶)
                    const sleepGroup = new THREE.Group();
                    sleepGroup.visible = false;
                    sleepGroup.add(createArcMesh([
                        new THREE.Vector3(-0.084,  0.022, 0.005),
                        new THREE.Vector3(-0.032, -0.025, 0.015),
                        new THREE.Vector3( 0.032, -0.025, 0.015),
                        new THREE.Vector3( 0.084,  0.022, 0.005)
                    ], 0.021));
                    socket.add(sleepGroup);

                    // D) SO-SO CHILL HORIZONTAL LINE (- -) + RELAXED BROW
                    const sosoGroup = new THREE.Group();
                    sosoGroup.visible = false;
                    sosoGroup.add(createArcMesh([
                        new THREE.Vector3(-0.075, 0.0, 0.012),
                        new THREE.Vector3( 0.075, 0.0, 0.012)
                    ], 0.020));
                    sosoGroup.add(createArcMesh([
                        new THREE.Vector3(-0.065, 0.055, 0.010),
                        new THREE.Vector3( 0.065, 0.055, 0.010)
                    ], 0.014));
                    socket.add(sosoGroup);

                    // E) SAD WORRIED EYE + SLANTED BROW
                    const sadGroup = new THREE.Group();
                    sadGroup.visible = false;
                    const sadDot = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 12), eyeBlackNavyMat);
                    sadDot.scale.set(1, 1, 0.35);
                    sadDot.position.z = 0.012;
                    sadGroup.add(sadDot);
                    sadGroup.add(createArcMesh([
                        new THREE.Vector3(-0.075, 0.075 - sideSign * 0.022, 0.012),
                        new THREE.Vector3( 0.075, 0.075 + sideSign * 0.022, 0.012)
                    ], 0.017));
                    socket.add(sadGroup);

                    // F) ANGRY V-FURROWED EYE
                    const angryGroup = new THREE.Group();
                    angryGroup.visible = false;
                    const angryDot = new THREE.Mesh(new THREE.SphereGeometry(0.050, 16, 12), eyeBlackNavyMat);
                    angryDot.scale.set(1, 1, 0.35);
                    angryDot.position.z = 0.012;
                    angryGroup.add(angryDot);
                    angryGroup.add(createArcMesh([
                        new THREE.Vector3(-0.085, 0.065 + sideSign * 0.036, 0.014),
                        new THREE.Vector3( 0.085, 0.065 - sideSign * 0.036, 0.014)
                    ], 0.021));
                    socket.add(angryGroup);

                    return {
                        socket,
                        openGroup,
                        pupilAssembly,
                        excitedStar,
                        happyGroup,
                        sleepGroup,
                        sosoGroup,
                        sadGroup,
                        angryGroup
                    };
                }

                const leftEyeRig = createCatEyeRig(-1);
                const rightEyeRig = createCatEyeRig(1);
                headGroup.add(leftEyeRig.socket);
                headGroup.add(rightEyeRig.socket);

                // 6. 3D Sculpted ':3' Muzzle Pouches, Cute Nose with Shine, Blush & Whiskers
                const muzzleGroup = new THREE.Group();
                muzzleGroup.position.set(0, -0.078, 0.535);
                headGroup.add(muzzleGroup);

                [-1, 1].forEach((sideSign) => {
                    // Plump 3D whisker-pad puff on each side of the snout
                    const padGeo = new THREE.SphereGeometry(0.066, 18, 14);
                    padGeo.scale(1.16, 0.86, 0.56);
                    const muzzlePad = new THREE.Mesh(padGeo, creamMat);
                    muzzlePad.position.set(sideSign * 0.052, -0.008, 0.008);
                    muzzleGroup.add(muzzlePad);
                });

                // Cute sculpted 3D cat nose with white highlight
                const noseGeo = new THREE.SphereGeometry(0.031, 16, 12);
                noseGeo.scale(1.22, 0.82, 0.55);
                const noseMesh = new THREE.Mesh(noseGeo, noseCoralMat);
                noseMesh.position.set(0, 0.034, 0.034);
                muzzleGroup.add(noseMesh);

                const noseHighlight = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 8), whiteBasicMat);
                noseHighlight.position.set(-0.010, 0.041, 0.050);
                muzzleGroup.add(noseHighlight);

                const blushMeshes = [];
                [-1, 1].forEach((sideSign) => {
                    // Soft pink cheek blush
                    const blushGeo = new THREE.SphereGeometry(0.098, 18, 12);
                    blushGeo.scale(1.16, 0.62, 0.22);
                    const blush = new THREE.Mesh(blushGeo, blushMat);
                    blush.position.set(sideSign * 0.35, -0.075, 0.495);
                    blush.rotation.y = sideSign * 0.36;
                    headGroup.add(blush);
                    blushMeshes.push(blush);

                    // Three crisp 3D whiskers on each cheek
                    const whiskerSpecs = [
                        { y: -0.035, angle: -0.14 },
                        { y: -0.078, angle:  0.02 },
                        { y: -0.120, angle:  0.16 }
                    ];
                    whiskerSpecs.forEach((ws) => {
                        const wMesh = createArcMesh([
                            new THREE.Vector3(sideSign * 0.36, ws.y, 0.46),
                            new THREE.Vector3(sideSign * 0.58, ws.y - Math.sin(ws.angle) * 0.14, 0.40)
                        ], 0.011, inkBasicMat);
                        headGroup.add(wMesh);
                    });
                });

                // Mouth Group mounted cleanly over front of 3D muzzle
                const mouthGroup = new THREE.Group();
                mouthGroup.position.set(0, -0.018, 0.044);
                muzzleGroup.add(mouthGroup);

                // Mouth A: Classic ':3' / 'w' cat mouth (for idle, blinking, sleeping, soso)
                const catWMouth = new THREE.Group();
                catWMouth.add(createArcMesh([
                    new THREE.Vector3(-0.082,  0.016, -0.008),
                    new THREE.Vector3(-0.042, -0.020,  0.006),
                    new THREE.Vector3( 0.000,  0.015,  0.009)
                ], 0.016));
                catWMouth.add(createArcMesh([
                    new THREE.Vector3( 0.000,  0.015,  0.009),
                    new THREE.Vector3( 0.042, -0.020,  0.006),
                    new THREE.Vector3( 0.082,  0.016, -0.008)
                ], 0.016));
                mouthGroup.add(catWMouth);

                // Mouth B: Wide happy/excited open laugh mouth with pink tongue
                const openLaughMouth = new THREE.Group();
                openLaughMouth.visible = false;
                const dShape = new THREE.Shape();
                dShape.moveTo(-0.095, 0.018);
                dShape.lineTo(0.095, 0.018);
                dShape.absarc(0, 0.018, 0.095, 0, -Math.PI, true);
                dShape.closePath();

                const dRim = new THREE.Mesh(new THREE.ShapeGeometry(dShape), inkBasicMat);
                openLaughMouth.add(dRim);

                const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), tonguePinkMat);
                tongue.scale.set(1.15, 0.72, 0.25);
                tongue.position.set(0, -0.032, 0.004);
                openLaughMouth.add(tongue);
                mouthGroup.add(openLaughMouth);

                // Mouth C: Cute small 'o' mouth for SURPRISED takeoff
                const surprisedMouth = new THREE.Group();
                surprisedMouth.visible = false;
                const oRim = new THREE.Mesh(new THREE.SphereGeometry(0.038, 16, 12), inkBasicMat);
                oRim.scale.set(0.88, 1.15, 0.25);
                surprisedMouth.add(oRim);
                const oInner = new THREE.Mesh(new THREE.SphereGeometry(0.023, 14, 10), blushMat);
                oInner.scale.set(0.85, 1.10, 0.25);
                oInner.position.z = 0.005;
                surprisedMouth.add(oInner);
                mouthGroup.add(surprisedMouth);

                // Mouth D: Downturned sad/depressed frown
                const frownMouth = createArcMesh([
                    new THREE.Vector3(-0.072, -0.018, -0.005),
                    new THREE.Vector3( 0.000,  0.022,  0.008),
                    new THREE.Vector3( 0.072, -0.018, -0.005)
                ], 0.016);
                frownMouth.visible = false;
                mouthGroup.add(frownMouth);

                // Mouth E: Growly angry zig-zag mouth
                const angryMouth = createArcMesh([
                    new THREE.Vector3(-0.085, -0.010, -0.005),
                    new THREE.Vector3(-0.042,  0.016,  0.005),
                    new THREE.Vector3( 0.000, -0.010,  0.008),
                    new THREE.Vector3( 0.042,  0.016,  0.005),
                    new THREE.Vector3( 0.085, -0.010, -0.005)
                ], 0.017);
                angryMouth.visible = false;
                mouthGroup.add(angryMouth);

                // Cute anime cross-vein anger mark above head for 'angry' mood
                const angerMarkGroup = new THREE.Group();
                angerMarkGroup.position.set(0.36, 0.44, 0.34);
                angerMarkGroup.visible = false;
                angerMarkGroup.add(createArcMesh([
                    new THREE.Vector3(-0.06, 0.02, 0),
                    new THREE.Vector3(-0.02, 0.02, 0),
                    new THREE.Vector3(-0.02, 0.06, 0)
                ], 0.015, angerRedMat));
                angerMarkGroup.add(createArcMesh([
                    new THREE.Vector3(0.06, 0.02, 0),
                    new THREE.Vector3(0.02, 0.02, 0),
                    new THREE.Vector3(0.02, 0.06, 0)
                ], 0.015, angerRedMat));
                angerMarkGroup.add(createArcMesh([
                    new THREE.Vector3(-0.06, -0.02, 0),
                    new THREE.Vector3(-0.02, -0.02, 0),
                    new THREE.Vector3(-0.02, -0.06, 0)
                ], 0.015, angerRedMat));
                angerMarkGroup.add(createArcMesh([
                    new THREE.Vector3(0.06, -0.02, 0),
                    new THREE.Vector3(0.02, -0.02, 0),
                    new THREE.Vector3(0.02, -0.06, 0)
                ], 0.015, angerRedMat));
                headGroup.add(angerMarkGroup);

                // 7. Multi-Joint Articulated Front Arms & 3D Sculpted Toe-Bean Paws
                // Rig: shoulderPivot -> upperArmMesh + elbowPivot -> forearmMesh + 3D toes + pink pads
                const upperArmGeo = createSmoothCapsule(0.095, 0.12, 10, 18);
                const forearmGeo = createSmoothCapsule(0.105, 0.12, 10, 18);
                const jointSphereGeo = new THREE.SphereGeometry(0.102, 14, 12);

                function createArticulatedFrontArm(sideSign, armMat) {
                    const shoulderPivot = new THREE.Group();
                    shoulderPivot.position.set(sideSign * 0.28, 0.18, 0.32);

                    const shoulderBall = new THREE.Mesh(jointSphereGeo, armMat);
                    addInkOutline(shoulderBall, 1.08, 1.08, 1.08);
                    shoulderPivot.add(shoulderBall);

                    const upperMesh = new THREE.Mesh(upperArmGeo, armMat);
                    upperMesh.position.set(0, -0.065, 0);
                    addInkOutline(upperMesh, 1.09, 1.07, 1.09);
                    shoulderPivot.add(upperMesh);

                    const elbowPivot = new THREE.Group();
                    elbowPivot.position.set(0, -0.13, 0);
                    shoulderPivot.add(elbowPivot);

                    const forearmMesh = new THREE.Mesh(forearmGeo, creamMat);
                    forearmMesh.position.set(0, -0.06, 0.01);
                    addInkOutline(forearmMesh, 1.09, 1.07, 1.09);
                    elbowPivot.add(forearmMesh);

                    // 3 sculpted 3D rounded cat toes at paw tip
                    [-0.046, 0, 0.046].forEach((tx, idx) => {
                        const toe = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), creamMat);
                        toe.scale.set(0.95, 0.90, 1.15);
                        toe.position.set(tx, -0.135, 0.055 + (idx === 1 ? 0.014 : 0));
                        addInkOutline(toe, 1.12, 1.12, 1.12);
                        elbowPivot.add(toe);
                    });

                    // Raised pink toe-bean pads on the front/underside of the paw
                    const padGroup = new THREE.Group();
                    padGroup.position.set(0, -0.115, 0.095);
                    padGroup.rotation.x = 0.38;

                    const mainPad = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), blushMat);
                    mainPad.scale.set(1.18, 0.86, 0.35);
                    padGroup.add(mainPad);

                    [
                        [-0.044, 0.046],
                        [0.0,    0.060],
                        [0.044,  0.046]
                    ].forEach(([bx, by]) => {
                        const bean = new THREE.Mesh(new THREE.SphereGeometry(0.021, 10, 8), blushMat);
                        bean.scale.set(1.0, 1.12, 0.4);
                        bean.position.set(bx, by, 0.008);
                        padGroup.add(bean);
                    });
                    elbowPivot.add(padGroup);

                    return { shoulder: shoulderPivot, elbow: elbowPivot };
                }

                const leftArmRig = createArticulatedFrontArm(-1, creamMat);
                spineGroup.add(leftArmRig.shoulder);

                const rightArmRig = createArticulatedFrontArm(1, calicoOrangeMat);
                spineGroup.add(rightArmRig.shoulder);

                // 8. Multi-Joint Articulated Hind Legs & Paws (Hip -> Knee -> Hind Paw)
                const thighGeo = createSmoothCapsule(0.135, 0.14, 10, 18);
                const hindFootGeo = createSmoothCapsule(0.105, 0.14, 10, 18);
                const hipJointGeo = new THREE.SphereGeometry(0.14, 14, 12);

                function createArticulatedHindLeg(sideSign, thighMat) {
                    const hipPivot = new THREE.Group();
                    hipPivot.position.set(sideSign * 0.39, -0.08, -0.02);

                    const hipBall = new THREE.Mesh(hipJointGeo, thighMat);
                    addInkOutline(hipBall, 1.08, 1.08, 1.08);
                    hipPivot.add(hipBall);

                    const thighMesh = new THREE.Mesh(thighGeo, thighMat);
                    thighMesh.position.set(sideSign * 0.02, -0.06, 0.04);
                    thighMesh.rotation.set(0.45, 0, -sideSign * 0.18);
                    addInkOutline(thighMesh, 1.08, 1.07, 1.08);
                    hipPivot.add(thighMesh);

                    const kneePivot = new THREE.Group();
                    kneePivot.position.set(sideSign * 0.03, -0.11, 0.09);
                    hipPivot.add(kneePivot);

                    const footMesh = new THREE.Mesh(hindFootGeo, creamMat);
                    footMesh.rotation.x = Math.PI / 2;
                    footMesh.position.set(0, -0.02, 0.08);
                    addInkOutline(footMesh, 1.10, 1.08, 1.10);
                    kneePivot.add(footMesh);

                    // 3 cute hind toes
                    [-0.038, 0, 0.038].forEach((tx, idx) => {
                        const toe = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), creamMat);
                        toe.position.set(tx, -0.025, 0.165 + (idx === 1 ? 0.01 : 0));
                        addInkOutline(toe, 1.13, 1.13, 1.13);
                        kneePivot.add(toe);
                    });

                    return { hip: hipPivot, knee: kneePivot };
                }

                const leftHindRig = createArticulatedHindLeg(-1, creamMat);
                spineGroup.add(leftHindRig.hip);

                const rightHindRig = createArticulatedHindLeg(1, calicoOrangeMat);
                spineGroup.add(rightHindRig.hip);

                // 9. 3-Bone Articulated S-Curve Cat Tail (Base -> Mid -> Tip)
                const tailSegGeo = createSmoothCapsule(0.078, 0.24, 10, 18);
                const tailJointGeo = new THREE.SphereGeometry(0.080, 14, 12);

                const tailBasePivot = new THREE.Group();
                tailBasePivot.position.set(0, -0.06, -0.44);
                spineGroup.add(tailBasePivot);

                const tailSeg1 = new THREE.Mesh(tailSegGeo, calicoOrangeMat);
                tailSeg1.position.set(0, 0.09, -0.10);
                tailSeg1.rotation.x = -0.85;
                addInkOutline(tailSeg1, 1.10, 1.06, 1.10);
                tailBasePivot.add(tailSeg1);

                const tailMidPivot = new THREE.Group();
                tailMidPivot.position.set(0, 0.19, -0.22);
                tailBasePivot.add(tailMidPivot);

                const tailMidJoint = new THREE.Mesh(tailJointGeo, calicoOrangeMat);
                addInkOutline(tailMidJoint, 1.10, 1.10, 1.10);
                tailMidPivot.add(tailMidJoint);

                const tailSeg2 = new THREE.Mesh(tailSegGeo, creamMat);
                tailSeg2.position.set(0, 0.14, -0.05);
                tailSeg2.rotation.x = -0.32;
                addInkOutline(tailSeg2, 1.10, 1.06, 1.10);
                tailMidPivot.add(tailSeg2);

                const tailTipPivot = new THREE.Group();
                tailTipPivot.position.set(0, 0.29, -0.10);
                tailMidPivot.add(tailTipPivot);

                const tailTipJoint = new THREE.Mesh(tailJointGeo, calicoBrownMat);
                addInkOutline(tailTipJoint, 1.10, 1.10, 1.10);
                tailTipPivot.add(tailTipJoint);

                const tailSeg3 = new THREE.Mesh(tailSegGeo, calicoBrownMat);
                tailSeg3.scale.set(1.06, 0.85, 1.06);
                tailSeg3.position.set(0, 0.10, 0.04);
                tailSeg3.rotation.x = 0.35;
                addInkOutline(tailSeg3, 1.10, 1.07, 1.10);
                tailTipPivot.add(tailSeg3);

                const tailPlumpTip = new THREE.Mesh(new THREE.SphereGeometry(0.088, 16, 14), calicoBrownMat);
                tailPlumpTip.position.set(0, 0.21, 0.08);
                addInkOutline(tailPlumpTip, 1.11, 1.11, 1.11);
                tailTipPivot.add(tailPlumpTip);

                // Permanently lock Mochi's classic Calico coat colors so they never change on hop/click
                function lockFixedCalicoCoat() {
                    bodyMat.map = calicoBodyTex;
                    bodyMat.color.setHex(0xFFFFFF);
                    headMat.map = calicoHeadTex;
                    headMat.color.setHex(0xFFFFFF);
                    creamMat.color.setHex(FIXED_CALICO_COAT.creamHex);
                    calicoOrangeMat.color.setHex(FIXED_CALICO_COAT.orangeHex);
                    calicoBrownMat.color.setHex(FIXED_CALICO_COAT.brownHex);
                    innerEarMat.color.setHex(FIXED_CALICO_COAT.blushHex);
                    bodyMat.needsUpdate = true;
                    headMat.needsUpdate = true;
                }
                lockFixedCalicoCoat();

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
                let catBaseScale = 0.44;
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

                    // Keep resting and mid-jump coordinates anchored to the pill bar when scrolling
                    if (lastBarCenterX !== null && lastBarTopY !== null) {
                        const dx = centerX - lastBarCenterX;
                        const dy = topLeft.y - lastBarTopY;
                        if (dx !== 0 || dy !== 0) {
                            curPos.x += dx;
                            curPos.y += dy;
                            startPos.x += dx;
                            startPos.y += dy;
                            jumpStartPos.x += dx;
                            jumpStartPos.y += dy;
                        }
                    }
                    lastBarCenterX = centerX;
                    lastBarTopY = topLeft.y;

                    occluderMesh.position.set(centerX, centerY - 0.04, 0.0);
                    occluderMesh.scale.set(worldW + 0.14, worldH + 0.12, 1.0);

                    const count = Math.max(1, segmentEls.length);
                    const densityFactor = count > 5 ? 0.86 : count > 3 ? 0.93 : 1.0;
                    // Compact pocket-figurine chibi cat scale so Mochi sits cleanly on buttons
                    catBaseScale = THREE.MathUtils.clamp(worldW * 0.112 * densityFactor, 0.34, 0.52);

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
                        curPos.set(tabAnchors[activeTabIdx].x, tabAnchors[activeTabIdx].topY - 0.03, 0.08);
                    }
                }

                // ---------------------------------------------------------------------
                // CLEAN FINITE STATE MACHINE FOR MOCHI THE CAT
                // States: 'IDLE' | 'SLEEPING' | 'ANTICIPATION' | 'JUMPING' | 'LANDING' | 'CELEBRATE'
                // ---------------------------------------------------------------------
                let state = 'IDLE';
                let stateTime = 0;
                let targetTabIdx = 0;
                let currentExpression = '';

                const startPos = new THREE.Vector3();
                const curPos = new THREE.Vector3();
                let jumpStartPos = new THREE.Vector3();
                let jumpDipBehind = false;

                let idleDuration = 0;
                let blinkTimer = 2.6;
                let microHopCooldown = 3.4;
                let zzzTimer = 0;
                let earTwitchTimer = 0;

                const pointerNDC = { x: 0, y: 0 };
                window.addEventListener('pointermove', (e) => {
                    pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
                    pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;

                    if (state === 'SLEEPING' && earTwitchTimer <= 0) {
                        const catScreen = worldToScreen(new THREE.Vector3(curPos.x, curPos.y + 0.7 * catBaseScale, curPos.z));
                        if (Math.hypot(e.clientX - catScreen.x, e.clientY - catScreen.y) < 95) {
                            earTwitchTimer = 0.42;
                        }
                    }
                });

                function setExpression(expr) {
                    if (currentExpression === expr) return;
                    currentExpression = expr;

                    const isOpen = (expr === 'idle' || expr === 'excited' || expr === 'surprised');
                    const isHappy = (expr === 'happy' || expr === 'blinking');
                    const isSleep = (expr === 'sleeping' || expr === 'depressed');
                    const isSoso = (expr === 'soso');
                    const isSad = (expr === 'sad');
                    const isAngry = (expr === 'angry');

                    [leftEyeRig, rightEyeRig].forEach((rig) => {
                        rig.openGroup.visible = isOpen;
                        rig.happyGroup.visible = isHappy;
                        rig.sleepGroup.visible = isSleep;
                        rig.sosoGroup.visible = isSoso;
                        rig.sadGroup.visible = isSad;
                        rig.angryGroup.visible = isAngry;
                        rig.excitedStar.visible = (expr === 'excited');

                        const pScale = expr === 'surprised' ? 0.84 : (expr === 'excited' ? 1.08 : 1.0);
                        rig.pupilAssembly.scale.set(pScale, pScale, 1.0);
                    });

                    catWMouth.visible = (expr === 'idle' || expr === 'blinking' || expr === 'sleeping' || expr === 'soso');
                    openLaughMouth.visible = (expr === 'excited' || expr === 'happy');
                    surprisedMouth.visible = (expr === 'surprised');
                    frownMouth.visible = (expr === 'sad' || expr === 'depressed');
                    angryMouth.visible = isAngry;
                    angerMarkGroup.visible = isAngry;

                    blushMeshes.forEach((b) => { b.visible = !isAngry; });
                }

                // Start wide-awake in 'idle' expression on Home
                setExpression('idle');

                function enterState(nextState) {
                    state = nextState;
                    stateTime = 0;
                    startPos.copy(curPos);
                }

                function jumpToTab(nextIdx) {
                    if (nextIdx < 0 || nextIdx >= tabAnchors.length) return;
                    targetTabIdx = nextIdx;
                    idleDuration = 0;

                    const nextItem = window.NAV_ITEMS[nextIdx];
                    const targetLabel = nextItem?.label || 'Tab';
                    setExpression('surprised');
                    audio.playCatHop();
                    setStatus(`Mochi spotted ${targetLabel} and is leaping over! 🐱`, '#F4A246');

                    if (prefersReducedMotion) {
                        setActiveButtonUI(nextIdx, true);
                        const dest = tabAnchors[nextIdx];
                        curPos.set(dest.x, dest.topY - 0.03, 0.08);
                        spawnPawAndSakugaBurst(dest.screenX, dest.screenTopY + 6, false);
                        audio.playPawPressLanding();
                        setStatus(`Mochi hopped to ${targetLabel}!`, '#F4A246');
                        enterState('IDLE');
                        return;
                    }

                    if (state === 'JUMPING' || state === 'ANTICIPATION') {
                        jumpStartPos.copy(curPos);
                        jumpDipBehind = Math.abs(tabAnchors[nextIdx].x - curPos.x) > 1.25;
                        setExpression('excited');
                        enterState('JUMPING');
                    } else {
                        enterState('ANTICIPATION');
                    }
                }

                function celebrateOnActive(label) {
                    idleDuration = 0;
                    setExpression('happy');
                    audio.playMewChirp();
                    setStatus(`Mochi is purring & waving on ${label}! ✨`, '#FFB5C2');

                    const anchor = tabAnchors[activeTabIdx];
                    if (anchor) {
                        spawnPawAndSakugaBurst(anchor.screenX, anchor.screenTopY + 4, true);
                    }
                    if (!prefersReducedMotion) {
                        enterState('CELEBRATE');
                    }
                }

                catController = {
                    syncAnchors,
                    jumpToTab,
                    celebrateOnActive
                };

                function easeInOutQuad(t) {
                    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
                }

                // Initial placement perched on Home
                updateRendererViewport();
                syncAnchors(true);
                if (tabAnchors[0]) {
                    curPos.set(tabAnchors[0].x, tabAnchors[0].topY - 0.03, 0.08);
                    catRoot.position.copy(curPos);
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
                // MAIN 60FPS SKELETAL ANIMATION LOOP
                // ---------------------------------------------------------------------
                let lastTime = performance.now();

                function animate(now) {
                    requestAnimationFrame(animate);
                    const dt = Math.min((now - lastTime) * 0.001, 0.05);
                    lastTime = now;
                    stateTime += dt;
                    const tSec = now * 0.001;

                    // Default per-frame scale and multi-joint skeletal rotation targets
                    let sx = 1.0, sy = 1.0, sz = 1.0;
                    let spineRotX = 0, spineRotY = 0, spineRotZ = 0;
                    let neckRotX = 0, neckRotY = 0, neckRotZ = 0;
                    let lShRotX = 0.18, lShRotZ = 0.10, lElbRotX = -0.22;
                    let rShRotX = 0.18, rShRotZ = -0.10, rElbRotX = -0.22;
                    let lHipRotX = 0.0, lKneeRotX = 0.0;
                    let rHipRotX = 0.0, rKneeRotX = 0.0;
                    let bellRotX = Math.sin(tSec * 2.4) * 0.05;
                    let bellRotZ = Math.sin(tSec * 1.9) * 0.04;
                    let tailWaveAmp = 1.0;
                    let tailWaveSpeed = 2.6;

                    // Sync live DOM button rects every frame so scrolling never detaches Mochi
                    syncAnchors(false);
                    const safeActiveIdx = Math.min(activeTabIdx, Math.max(0, tabAnchors.length - 1));
                    const activeAnchor = tabAnchors[safeActiveIdx] || { x: 0, topY: 0, bottomY: -1, screenX: window.innerWidth * 0.5, screenTopY: window.innerHeight * 0.4 };
                    const perchY = activeAnchor.topY - 0.03;

                    if (state === 'IDLE') {
                        idleDuration += dt;
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 12);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, perchY, dt * 12);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.08, dt * 12);

                        // Cozy loaf breathing squash-and-stretch
                        const breath = Math.sin(tSec * 2.4);
                        sx = 1.03 + breath * 0.026;
                        sy = 0.97 - breath * 0.022;
                        sz = 1.02 + breath * 0.018;
                        neckRotZ = Math.sin(tSec * 1.3) * 0.045;

                        // Occasional tiny happy micro-bounce while sitting
                        microHopCooldown -= dt;
                        if (!prefersReducedMotion && microHopCooldown <= 0 && microHopCooldown > -0.32) {
                            const hp = -microHopCooldown / 0.32;
                            const hopArc = Math.sin(hp * Math.PI);
                            curPos.y = perchY + hopArc * 0.15 * catBaseScale;
                            sy = 1.0 + hopArc * 0.10;
                            sx = 1.0 - hopArc * 0.06;
                            bellRotX = Math.sin(hp * Math.PI * 3) * 0.32;
                        } else if (microHopCooldown <= -0.32) {
                            microHopCooldown = 3.8 + Math.random() * 2.4;
                        }

                        // Natural micro-blinking when resting in 'idle' expression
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

                        // Drift into a peaceful catnap after ~5.5s of resting
                        if (idleDuration > 5.5) {
                            const btnLabel = window.NAV_ITEMS[safeActiveIdx]?.label || 'Home';
                            setStatus(`Mochi is napping peacefully on ${btnLabel}… zZz`, '#87C7C5');
                            zzzTimer = 0.35;
                            enterState('SLEEPING');
                        }
                    } else if (state === 'SLEEPING') {
                        setExpression('sleeping');
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 10);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, perchY, dt * 10);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.08, dt * 10);

                        const breath = Math.sin(tSec * 1.9);
                        sx = 1.06 + breath * 0.030;
                        sy = 0.91 - breath * 0.025;
                        neckRotX = 0.15 + breath * 0.025;
                        neckRotZ = Math.sin(tSec * 1.0) * 0.04;

                        // Paws tucked cozily underneath
                        lShRotX = -0.65; lShRotZ = -0.24; lElbRotX = -0.45;
                        rShRotX = -0.65; rShRotZ = 0.24; rElbRotX = -0.45;
                        tailWaveAmp = 0.45;
                        tailWaveSpeed = 1.4;

                        zzzTimer += dt;
                        if (zzzTimer > 1.45) {
                            zzzTimer = 0;
                            const scr = worldToScreen(new THREE.Vector3(
                                curPos.x + 0.42 * catBaseScale,
                                curPos.y + 1.18 * catBaseScale,
                                curPos.z
                            ));
                            spawnZzz(scr.x, scr.y);
                        }
                    } else if (state === 'ANTICIPATION') {
                        const dur = 0.16;
                        const p = Math.min(stateTime / dur, 1);
                        const crouch = Math.sin(p * Math.PI * 0.72);

                        setExpression(p < 0.45 ? 'surprised' : 'excited');
                        curPos.x = activeAnchor.x;
                        curPos.y = perchY - crouch * 0.09 * catBaseScale;
                        curPos.z = 0.08;

                        sy = 1.0 - crouch * 0.25;
                        sx = 1.0 + crouch * 0.21;
                        sz = 1.0 + crouch * 0.17;
                        spineRotX = 0.16 * crouch;
                        lShRotX = -0.35 * crouch;
                        rShRotX = -0.35 * crouch;
                        bellRotX = 0.28 * crouch;

                        if (p >= 1) {
                            jumpStartPos.copy(curPos);
                            const dest = tabAnchors[targetTabIdx] || activeAnchor;
                            jumpDipBehind = Math.abs(dest.x - jumpStartPos.x) > 1.25;
                            const dirSign = dest.x >= jumpStartPos.x ? 1 : -1;
                            spawnTakeoffLines(activeAnchor.screenX, activeAnchor.screenTopY + 4, dirSign);
                            if (jumpDipBehind) {
                                spawnWhoosh(activeAnchor.screenX + dirSign * 22, activeAnchor.screenTopY);
                            }
                            enterState('JUMPING');
                        }
                    } else if (state === 'JUMPING') {
                        const dest = tabAnchors[targetTabIdx] || activeAnchor;
                        const dx = dest.x - jumpStartPos.x;
                        const dist = Math.abs(dx);
                        const dur = THREE.MathUtils.clamp(0.42 + dist * 0.045, 0.42, 0.62);
                        const p = Math.min(stateTime / dur, 1);
                        const horizEase = easeInOutQuad(p);

                        setExpression('excited');

                        curPos.x = THREE.MathUtils.lerp(jumpStartPos.x, dest.x, horizEase);

                        const arcHeight = THREE.MathUtils.clamp(0.95 + dist * 0.22, 0.95, 1.55) * catBaseScale;
                        const baseLineY = THREE.MathUtils.lerp(jumpStartPos.y, dest.topY - 0.03, horizEase);
                        const arc = Math.sin(p * Math.PI);

                        if (jumpDipBehind) {
                            // Arc cleanly behind the depth-occluded pill bar & re-emerge over target!
                            curPos.z = 0.08 - arc * 0.96;
                            curPos.y = baseLineY + arc * (arcHeight * 0.68) - arc * 0.24 * catBaseScale;
                        } else {
                            curPos.z = 0.08 + arc * 0.14;
                            curPos.y = baseLineY + arc * arcHeight;
                        }

                        const dirSign = dx >= 0 ? 1 : -1;
                        sy = 1.0 + arc * 0.25;
                        sx = 1.0 - arc * 0.14;
                        sz = 1.0 - arc * 0.11;
                        spineRotX = (0.45 - p) * 0.52;
                        spineRotZ = -dirSign * arc * 0.16;
                        spineRotY = dirSign * arc * 0.24;

                        // Articulated front arms reach forward; hind legs & knees extend behind!
                        lShRotX = -1.05 * arc; lElbRotX = -0.35 * arc;
                        rShRotX = -1.05 * arc; rElbRotX = -0.35 * arc;
                        lHipRotX = 0.78 * arc; lKneeRotX = 0.45 * arc;
                        rHipRotX = 0.78 * arc; rKneeRotX = 0.45 * arc;
                        bellRotX = -0.45 * arc;
                        bellRotZ = -dirSign * 0.35 * arc;
                        tailWaveAmp = 1.65;
                        tailWaveSpeed = 14.0;

                        if (p >= 1) {
                            setActiveButtonUI(targetTabIdx, true);
                            audio.playPawPressLanding();

                            const landedItem = window.NAV_ITEMS[targetTabIdx];
                            setStatus(`Mochi pressed ${landedItem ? landedItem.label : 'Tab'}! ✨`, '#F4A246');

                            const updatedAnchor = tabAnchors[targetTabIdx] || dest;
                            spawnPawAndSakugaBurst(updatedAnchor.screenX, updatedAnchor.screenTopY + 5, false);
                            enterState('LANDING');
                        }
                    } else if (state === 'LANDING') {
                        const dur = 0.34;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;

                        setExpression(p < 0.72 ? 'happy' : 'idle');

                        curPos.x = dest.x;
                        curPos.z = 0.08;

                        if (p < 0.48) {
                            const k = p / 0.48;
                            const sq = Math.sin(k * Math.PI);
                            curPos.y = (dest.topY - 0.03) - sq * 0.08 * catBaseScale;
                            sy = 1.0 - sq * 0.26;
                            sx = 1.0 + sq * 0.23;
                            sz = 1.0 + sq * 0.18;
                            // Right front paw presses downward onto the button!
                            rShRotX = -0.58 * sq;
                            rElbRotX = -0.10;
                            bellRotX = Math.sin(k * Math.PI * 2.5) * 0.42;
                        } else {
                            const k = (p - 0.48) / 0.52;
                            const bounce = Math.sin(k * Math.PI);
                            curPos.y = (dest.topY - 0.03) + bounce * 0.14 * catBaseScale;
                            sy = 1.0 + bounce * 0.10;
                            sx = 1.0 - bounce * 0.07;
                            bellRotX = Math.sin(k * Math.PI * 2) * 0.22;
                        }

                        if (p >= 1) {
                            enterState('IDLE');
                        }
                    } else if (state === 'CELEBRATE') {
                        // Clicking active button: joyful 360° hop & articulated paw wave showing pink toe beans!
                        const dur = 0.80;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;

                        setExpression('happy');

                        curPos.x = dest.x;
                        curPos.z = 0.08;

                        if (p < 0.72) {
                            const k = p / 0.72;
                            const arc = Math.sin(k * Math.PI);
                            curPos.y = (dest.topY - 0.03) + arc * 0.68 * catBaseScale;
                            spineRotY = easeInOutQuad(k) * Math.PI * 2;
                            sy = 1.0 + arc * 0.18;
                            sx = 1.0 - arc * 0.11;

                            // Enthusiastic right-paw wave using both shoulder and elbow!
                            rShRotX = -2.05;
                            rShRotZ = -0.35 + Math.sin(tSec * 28) * 0.28;
                            rElbRotX = -0.35 + Math.cos(tSec * 28) * 0.25;
                            lShRotX = -0.45;
                            bellRotZ = Math.sin(tSec * 24) * 0.45;
                            tailWaveAmp = 1.85;
                            tailWaveSpeed = 16.0;
                        } else {
                            const landK = (p - 0.72) / 0.28;
                            const sq = Math.sin(landK * Math.PI);
                            curPos.y = dest.topY - 0.03;
                            sy = 1.0 - sq * 0.20;
                            sx = 1.0 + sq * 0.17;
                        }

                        if (p >= 1) {
                            const btnLabel = window.NAV_ITEMS[activeTabIdx]?.label || 'Home';
                            setStatus(`Mochi is purring on ${btnLabel}… ✨`, '#F4A246');
                            enterState('IDLE');
                        }
                    }

                    // Gentle cursor look-at when awake
                    const lookX = state !== 'SLEEPING' ? THREE.MathUtils.clamp(pointerNDC.x * 0.38, -0.42, 0.42) : 0;
                    const lookY = state !== 'SLEEPING' ? THREE.MathUtils.clamp(-pointerNDC.y * 0.22, -0.22, 0.22) : 0;
                    neckRotY += lookX;
                    neckRotX += lookY;

                    const pupilOffsetX = THREE.MathUtils.clamp(pointerNDC.x * 0.012, -0.014, 0.014);
                    const pupilOffsetY = THREE.MathUtils.clamp(pointerNDC.y * 0.010, -0.012, 0.012);
                    leftEyeRig.pupilAssembly.position.x = THREE.MathUtils.lerp(leftEyeRig.pupilAssembly.position.x, pupilOffsetX, dt * 16);
                    leftEyeRig.pupilAssembly.position.y = THREE.MathUtils.lerp(leftEyeRig.pupilAssembly.position.y, pupilOffsetY, dt * 16);
                    rightEyeRig.pupilAssembly.position.x = THREE.MathUtils.lerp(rightEyeRig.pupilAssembly.position.x, pupilOffsetX, dt * 16);
                    rightEyeRig.pupilAssembly.position.y = THREE.MathUtils.lerp(rightEyeRig.pupilAssembly.position.y, pupilOffsetY, dt * 16);

                    // Cute ear micro-twitch when hovered while napping
                    let earTwitch = 0;
                    if (earTwitchTimer > 0) {
                        earTwitchTimer -= dt;
                        earTwitch = Math.sin(earTwitchTimer * 36) * 0.24;
                    }

                    // Update grounded contact shadow on the button surface directly beneath Mochi
                    const heightAboveButton = Math.max(0, curPos.y - perchY);
                    const shadowScale = Math.max(0.45, 1.0 - heightAboveButton * 0.75) * catBaseScale;
                    contactShadowMesh.position.set(curPos.x, perchY + 0.008, Math.max(0.02, curPos.z));
                    contactShadowMesh.scale.set(shadowScale * sx, shadowScale * sz, 1.0);
                    contactShadowMat.opacity = Math.max(0.18, 0.85 - heightAboveButton * 1.1);

                    // Apply hierarchical skeletal transforms cleanly
                    catRoot.position.copy(curPos);
                    pelvisGroup.scale.set(catBaseScale * sx, catBaseScale * sy, catBaseScale * sz);

                    spineGroup.rotation.set(spineRotX, spineRotY, spineRotZ);
                    neckPivot.rotation.x = THREE.MathUtils.lerp(neckPivot.rotation.x, neckRotX, dt * 15);
                    neckPivot.rotation.y = THREE.MathUtils.lerp(neckPivot.rotation.y, neckRotY, dt * 15);
                    neckPivot.rotation.z = THREE.MathUtils.lerp(neckPivot.rotation.z, neckRotZ, dt * 15);

                    bellPivot.rotation.x = THREE.MathUtils.lerp(bellPivot.rotation.x, bellRotX, dt * 18);
                    bellPivot.rotation.z = THREE.MathUtils.lerp(bellPivot.rotation.z, bellRotZ, dt * 18);

                    const earFold = state === 'JUMPING' ? 0.16 : (state === 'ANTICIPATION' ? -0.14 : 0);
                    leftEar.rotation.z = 0.42 + earTwitch + earFold;
                    rightEar.rotation.z = -0.42 - earTwitch * 0.6 - earFold;

                    leftArmRig.shoulder.rotation.x = THREE.MathUtils.lerp(leftArmRig.shoulder.rotation.x, lShRotX, dt * 18);
                    leftArmRig.shoulder.rotation.z = THREE.MathUtils.lerp(leftArmRig.shoulder.rotation.z, lShRotZ, dt * 18);
                    leftArmRig.elbow.rotation.x = THREE.MathUtils.lerp(leftArmRig.elbow.rotation.x, lElbRotX, dt * 18);

                    rightArmRig.shoulder.rotation.x = THREE.MathUtils.lerp(rightArmRig.shoulder.rotation.x, rShRotX, dt * 18);
                    rightArmRig.shoulder.rotation.z = THREE.MathUtils.lerp(rightArmRig.shoulder.rotation.z, rShRotZ, dt * 18);
                    rightArmRig.elbow.rotation.x = THREE.MathUtils.lerp(rightArmRig.elbow.rotation.x, rElbRotX, dt * 18);

                    leftHindRig.hip.rotation.x = THREE.MathUtils.lerp(leftHindRig.hip.rotation.x, lHipRotX, dt * 16);
                    leftHindRig.knee.rotation.x = THREE.MathUtils.lerp(leftHindRig.knee.rotation.x, lKneeRotX, dt * 16);
                    rightHindRig.hip.rotation.x = THREE.MathUtils.lerp(rightHindRig.hip.rotation.x, rHipRotX, dt * 16);
                    rightHindRig.knee.rotation.x = THREE.MathUtils.lerp(rightHindRig.knee.rotation.x, rKneeRotX, dt * 16);

                    // 3-Bone traveling S-wave tail animation
                    const w1 = Math.sin(tSec * tailWaveSpeed) * 0.22 * tailWaveAmp;
                    const w2 = Math.sin(tSec * tailWaveSpeed - 0.75) * 0.26 * tailWaveAmp;
                    const w3 = Math.sin(tSec * tailWaveSpeed - 1.50) * 0.30 * tailWaveAmp;
                    tailBasePivot.rotation.y = w1;
                    tailMidPivot.rotation.y = w2;
                    tailMidPivot.rotation.z = w2 * 0.35;
                    tailTipPivot.rotation.y = w3;
                    tailTipPivot.rotation.z = w3 * 0.45;

                    renderer.render(scene, camera);
                }

                requestAnimationFrame(animate);
            }

            // =========================================================================
            // 6. COZY CAT BUTTON STUDIO (NAVIGATION BUTTON BUILDER & MOOD SWITCHER)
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
                    fieldTarget.placeholder = 'cat-nap-corner or yarn-basket-footer';
                } else if (t === 'callback') {
                    fieldTargetLabel.textContent = 'Registered Callback Name';
                    fieldTarget.placeholder = 'catnipParty, scrollTop, or toggleStudio';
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
                    fieldIcon.value = '🐱';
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
                    flashStudioNotice(`Added "${label}"! Click it in the bar to make Mochi jump there.`);
                }

                closeEditorForm();
                syncAllUI(prevActiveId);
                audio.playMewChirp();
            });

            // Quick-add preset chips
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
                        target: `${icon} ${label} — Added via Cozy Cat Button Studio!`
                    });
                    syncAllUI(prevActiveId);
                    flashStudioNotice(`Added "${label}" to the navigation bar!`);
                    audio.playButtonPop(640);
                });
            });

            // Persistence & JSON Export Bar
            saveLocalBtn.addEventListener('click', () => {
                try {
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(window.NAV_ITEMS));
                    flashStudioNotice('Saved configuration to browser localStorage! ✓');
                    audio.playMewChirp();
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
                a.download = 'mochi-cat-nav-config.json';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                flashStudioNotice('Downloaded mochi-cat-nav-config.json!');
                audio.playButtonPop(620);
            });

            copyJsonBtn.addEventListener('click', () => {
                const jsonStr = JSON.stringify(window.NAV_ITEMS, null, 2);
                copyTextSafely(jsonStr);
                const prev = copyJsonLabel.textContent;
                copyJsonLabel.textContent = 'Copied! ✓';
                flashStudioNotice('Copied NAV_ITEMS JSON to clipboard!');
                audio.playMewChirp();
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
                        <span class="w-7 h-7 rounded-lg bg-[#ECEBFA] border-2 border-[#231F42] flex items-center justify-center text-sm shrink-0">${item.icon || '🐱'}</span>
                        <div class="min-w-0">
                            <div class="flex items-center gap-1.5">
                                <span class="text-sm font-bold text-[#231F42] truncate">${escapeHtml(item.label)}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFF3E2] border border-[#231F42]/30 text-[#231F42]">${actionLabels[item.actionType] || 'Panel'}</span>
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
                    isDanger ? 'bg-[#FFB5C2]/65 hover:bg-[#FFB5C2]' : 'bg-white hover:bg-[#ECEBFA]'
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
                css: `/* Mochi's Interactive Pill Button Elevation & Paw-Press Keyframes */
.pill-segment.is-active {
  background: linear-gradient(180deg, #FFFFFF 0%, #ECEBFA 100%);
  transform: translateY(-9px);
  border: 3.5px solid #231F42;
  border-radius: 20px;
  box-shadow: 0 9px 0 -2px #B8B5E8, 0 9px 0 1px #231F42;
}

.pill-segment.is-pressed {
  animation: catButtonPress 0.42s cubic-bezier(0.22, 1.45, 0.36, 1);
}

@keyframes catButtonPress {
  0%   { transform: translateY(-6px) scale(1, 1); }
  26%  { transform: translateY(7px) scale(1.045, 0.87); }
  58%  { transform: translateY(-13px) scale(0.97, 1.055); }
  82%  { transform: translateY(-7.5px) scale(1.015, 0.985); }
  100% { transform: translateY(-9px) scale(1, 1); }
}`,

                svg: `<!-- Sakuga Pink Toe-Bean Paw Print & 4-Point Sparkle Star SVG -->
<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
  <ellipse cx="12" cy="15.5" rx="4.5" ry="3.6" fill="#FFB5C2" stroke="#231F42" stroke-width="1.9"/>
  <circle cx="6.8" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.7"/>
  <circle cx="12" cy="8.2" r="2.2" fill="#FFB5C2" stroke="#231F42" stroke-width="1.7"/>
  <circle cx="17.2" cy="10.2" r="2.1" fill="#FFB5C2" stroke="#231F42" stroke-width="1.7"/>
</svg>

<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
  <path d="M14 2 C15 10, 18 13, 26 14 C18 15, 15 18, 14 26
           C13 18, 10 15, 2 14 C10 13, 13 10, 14 2 Z"
        fill="#F5D77F" stroke="#231F42" stroke-width="2.1" stroke-linejoin="round"/>
</svg>`,

                three: `// Mochi the Cozy Calico Cat — Multi-Joint 3D Rig & State Machine
// Skeleton: catRoot -> pelvisGroup -> spineGroup -> neckPivot -> headGroup
//           + ribbon collar & pendulum golden bell
//           + shoulder/elbow front paws with 3D toes & pink toe beans
//           + hip/knee articulated hind legs + 3-bone traveling S-wave tail
// States: 'IDLE' | 'SLEEPING' | 'ANTICIPATION' | 'JUMPING' | 'LANDING' | 'CELEBRATE'
// 1. Scroll-Locked DOM Sync & Grounded Contact Shadow: syncAnchors() tracks #pillNav's
//    getBoundingClientRect() every frame and projects a soft contact shadow onto the active tab.
// 2. Permanent Calico Coat: Mochi always retains her rich warm-cream (#FFF8EC),
//    calico-orange (#F4A246), chocolate-brown (#6B4423), and pink toe-bean (#FFB5C2)
//    palette across every button hop without changing colors.
// 3. Depth-Occluded Parabolic Leap: Longer jumps dip behind the invisible occluder box
//    (colorWrite: false, depthWrite: true) and land with a front-paw press & sparkle burst.`,

                integration: `// Standalone Integration Using window.NAV_ITEMS (No Builder Required)
// 1. Hide or remove #studioShell if you don't want the live editor UI.
// 2. Register safe JS callbacks on window.MOCHI_NAV_CALLBACKS:
window.MOCHI_NAV_CALLBACKS.openCart = (item) => {
  console.log('Opening cart from:', item.label);
};

// 3. Configure window.NAV_ITEMS with routes, section IDs, or callbacks:
window.NAV_ITEMS = [
  { id: 'home',     label: 'Home',     icon: '🏠', actionType: 'scroll',   target: 'hero' },
  { id: 'projects', label: 'Projects', icon: '🧶', actionType: 'scroll',   target: 'work' },
  { id: 'about',    label: 'About',    icon: '🐱', actionType: 'url',      target: '/about' },
  { id: 'cart',     label: 'Cart',     icon: '🛍️', actionType: 'callback', target: 'openCart' }
];
// Mochi automatically reads every button's getBoundingClientRect() via ResizeObserver!`,

                prompt: `Create a complete, self-contained single-file interactive web application titled "Mochi — The Cozy Cat Sakuga Navigation Playground" using HTML, CSS, vanilla JavaScript, Tailwind CSS (CDN), Google Fonts (Fredoka, Nunito, JetBrains Mono), and Three.js r128:
- Palette: #FAF9F5 dotted cream paper, #231F42 bold ink outlines, #B8B5E8 extruded shadows, #ECEBFA soft periwinkle, and Mochi's permanent Calico fur palette (#FFF8EC warm cream, #F4A246 calico orange patches, #6B4423 chocolate brown ear/patch accents, #FFB5C2 pink inner ears/blush/toe beans, #87C7C5 pastel teal nose).
- Fixed Cat Color: Mochi must NEVER change fur/coat colors when switching or jumping between navigation buttons—she stays permanently in her classic Calico coat across all states.
- Procedural 3D Chibi Cat ("Mochi"): Cel-shaded 3-step MeshToonMaterial with calibrated studio lighting + #231F42 BackSide inverted-hull outlines, beveled ears, 100% unobstructed front-mounted 3D eyes (awake with amber iris & dual sparkles, happy, sleepy, surprised), nose, blush cheeks, 3D whiskers, toe-bean paws, and curled tail.
- Scroll-Locked DOM Anchors & Depth Occlusion: Sync an invisible depthWrite:true / colorWrite:false box to #pillNav on scroll/resize/frame so Mochi stays glued to the buttons area. Include the collapsible Cozy Cat Button Studio (1–8 buttons) backed by window.NAV_ITEMS and window.MOCHI_NAV_CALLBACKS, procedural Web Audio cat SFX, and the 5-tab SAKUGA-VFX DOCS drawer.`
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
                audio.playMewChirp();
                setTimeout(() => {
                    copyBtnLabel.textContent = prev;
                }, 1600);
            });

            // =========================================================================
            // 8. INITIALIZE UI & THREE.JS SCENE
            // =========================================================================
            syncAllUI('home');

            if (document.readyState === 'complete') {
                initThreeCatScene();
            } else {
                window.addEventListener('load', initThreeCatScene);
            }
        })();