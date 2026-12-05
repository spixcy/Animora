(function () {
            'use strict';

            // =========================================================================
            // 0. CLEAN DEVELOPER CONFIGURATION & SAFE CALLBACK REGISTRY
            // =========================================================================
            const STORAGE_KEY = 'sunny_puppy_nav_items_v1';
            const MIN_NAV_ITEMS = 1;
            const MAX_NAV_ITEMS = 8;

            // Permanent Golden-Honey Puppy Palette — Sunny NEVER changes coat colors!
            const FIXED_PUPPY_PALETTE = Object.freeze({
                furGoldHex: 0xE8AF52,
                furEarShadowHex: 0xD4943A,
                furCreamHex: 0xFFF7E8,
                blushHex: 0xFFA8B8,
                noseHex: 0x231F42,
                tongueHex: 0xF4859E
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
                    icon: '🐶',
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
                home: 'Welcome to Sunny\'s cozy puppy navigation bar! Click any tab to watch him bound across with floppy ears and a wagging tail.',
                profile: 'Sunny the Golden Puppy • Rank: Sakuga Floppy-Ear Jumper • Favorite Treat: Honey Peanut Biscuits ✨',
                settings: 'Customize up to 8 buttons in the Cozy Puppy Button Studio below—Sunny keeps his warm golden-honey coat on every tab!'
            };

            // Safe developer-registered JS callbacks (zero eval or arbitrary code execution)
            window.SUNNY_NAV_CALLBACKS = {
                treatParty: (item) => {
                    showDemoPanel(item.icon || '🦴', `${item.label} — Treat Party!`, 'Registered callback "treatParty" triggered a floppy-ear tail-wag celebration!');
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
            // 1. AMBIENT BACKGROUND DECORATION (STARS & LAVENDER PUPPY PAWS)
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

            // Soft lavender paw prints matching the reference illustration
            const pawPositions = [
                { x: '5%',  y: '46%', size: 22, rot: '-16deg', dur: '6.8s', delay: '0.2s', dx: '8px' },
                { x: '87%', y: '39%', size: 21, rot: '18deg',  dur: '7.2s', delay: '0.7s', dx: '-9px' },
                { x: '89%', y: '82%', size: 22, rot: '-12deg', dur: '6.4s', delay: '1.1s', dx: '6px' },
                { x: '73%', y: '15%', size: 17, rot: '14deg',  dur: '6.9s', delay: '1.5s', dx: '-6px' }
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
                        <ellipse cx="12" cy="15.5" rx="4.5" ry="3.6" fill="#C4B8EE"/>
                        <circle cx="6.8" cy="10.2" r="2.2" fill="#C4B8EE"/>
                        <circle cx="12" cy="8.2" r="2.3" fill="#C4B8EE"/>
                        <circle cx="17.2" cy="10.2" r="2.2" fill="#C4B8EE"/>
                    </svg>
                `;
                ambientDecor.appendChild(el);
            });

            // =========================================================================
            // 2. PROCEDURAL WEB AUDIO API SOUND ENGINE (PUPPY BOING, YIP & LANDING)
            // =========================================================================
            class SunnyAudio {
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
                playPuppyBoing() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Playful springy leap bounce
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(290, now);
                    osc.frequency.exponentialRampToValueAtTime(680, now + 0.11);
                    osc.frequency.exponentialRampToValueAtTime(520, now + 0.19);

                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.11, now + 0.018);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.20);

                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.21);
                }
                playSoftLanding() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Soft plush paw thump
                    const thump = ctx.createOscillator();
                    const tGain = ctx.createGain();
                    thump.type = 'triangle';
                    thump.frequency.setValueAtTime(220, now);
                    thump.frequency.exponentialRampToValueAtTime(98, now + 0.085);
                    tGain.gain.setValueAtTime(0.13, now);
                    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
                    thump.connect(tGain);
                    tGain.connect(ctx.destination);
                    thump.start(now);
                    thump.stop(now + 0.10);

                    // Bright golden sparkle chime
                    const chime = ctx.createOscillator();
                    const cGain = ctx.createGain();
                    chime.type = 'sine';
                    chime.frequency.setValueAtTime(820, now + 0.02);
                    chime.frequency.exponentialRampToValueAtTime(1180, now + 0.095);
                    cGain.gain.setValueAtTime(0.001, now + 0.02);
                    cGain.gain.linearRampToValueAtTime(0.075, now + 0.032);
                    cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.105);
                    chime.connect(cGain);
                    cGain.connect(ctx.destination);
                    chime.start(now + 0.02);
                    chime.stop(now + 0.11);
                }
                playHappyBark() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;
                    // Cute double puppy yip ("arf-arf!")
                    const yips = [
                        { start: 0.00, f1: 440, f2: 740, f3: 520, dur: 0.085 },
                        { start: 0.105, f1: 520, f2: 860, f3: 620, dur: 0.095 }
                    ];
                    yips.forEach((n) => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = 'triangle';
                        osc.frequency.setValueAtTime(n.f1, now + n.start);
                        osc.frequency.exponentialRampToValueAtTime(n.f2, now + n.start + n.dur * 0.45);
                        osc.frequency.exponentialRampToValueAtTime(n.f3, now + n.start + n.dur);
                        gain.gain.setValueAtTime(0.001, now + n.start);
                        gain.gain.linearRampToValueAtTime(0.095, now + n.start + 0.015);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur + 0.015);
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(now + n.start);
                        osc.stop(now + n.start + n.dur + 0.025);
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
                    gain.gain.linearRampToValueAtTime(0.085, now + 0.012);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.10);
                }
            }

            const audio = new SunnyAudio();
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
            // 3. 2D SAKUGA PUPPY VFX PARTICLE SPAWNERS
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

            // Yellow anime surprise/exclamation wedges matching the leaping puppy illustration
            function spawnAlertWedges(screenX, screenY, dirSign = 1) {
                if (prefersReducedMotion) return;
                const el = document.createElement('div');
                el.className = 'alert-wedges';
                el.style.left = `${screenX - dirSign * 44}px`;
                el.style.top = `${screenY - 54}px`;
                el.innerHTML = `
                    <svg width="34" height="30" viewBox="0 0 36 32" fill="none" style="transform: scaleX(${dirSign > 0 ? 1 : -1});">
                        <path d="M6 12 L22 4 L25 11 L9 17 Z" fill="#F5D77F" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
                        <path d="M9 21 L26 17 L27 24 L10 26 Z" fill="#F5D77F" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
                    </svg>
                `;
                vfxLayer.appendChild(el);
                setTimeout(() => el.remove(), 460);
            }

            // Dashed lavender hop arc trail dot along Sunny's parabolic leap trajectory
            function spawnHopTrailDot(screenX, screenY, angleDeg = 0) {
                if (prefersReducedMotion) return;
                const dot = document.createElement('div');
                dot.className = 'hop-trail-dot';
                dot.style.left = `${screenX}px`;
                dot.style.top = `${screenY}px`;
                dot.style.setProperty('--ang', `${angleDeg.toFixed(1)}deg`);
                vfxLayer.appendChild(dot);
                setTimeout(() => dot.remove(), 570);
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

            // Lavender takeoff splashes matching the reference illustration
            function spawnTakeoffPuffs(screenX, screenY, dirSign = 1) {
                if (prefersReducedMotion) return;
                for (let i = 0; i < 3; i++) {
                    const el = document.createElement('div');
                    el.className = 'vfx-burst';
                    const tx = -dirSign * (18 + i * 11);
                    const ty = -10 - i * 8;
                    el.style.left = `${screenX}px`;
                    el.style.top = `${screenY}px`;
                    el.style.setProperty('--tx', `${tx}px`);
                    el.style.setProperty('--ty', `${ty}px`);
                    el.style.setProperty('--rot', `${-dirSign * (24 + i * 12)}deg`);
                    el.style.setProperty('--dur', '0.42s');
                    el.innerHTML = `
                        <svg width="14" height="20" viewBox="0 0 14 20" fill="none">
                            <path d="M7 2 C10 8, 12 13, 10 17 C8.5 19, 5.5 19, 4 17 C2 13, 4 8, 7 2 Z"
                                  fill="#B8B5E8" stroke="#231F42" stroke-width="1.6"/>
                        </svg>
                    `;
                    vfxLayer.appendChild(el);
                    setTimeout(() => el.remove(), 450);
                }
            }

            function spawnPuppySakugaBurst(screenX, screenY, includeHearts = false) {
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
                                      fill="#FFA8B8" stroke="#231F42" stroke-width="2" stroke-linejoin="round"/>
                            </svg>
                        `;
                    } else if (i % 3 === 1) {
                        // Cute lavender puppy paw print
                        el.innerHTML = `
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <ellipse cx="12" cy="15.5" rx="4.5" ry="3.6" fill="#C4B8EE" stroke="#231F42" stroke-width="1.8"/>
                                <circle cx="6.8" cy="10.2" r="2.1" fill="#C4B8EE" stroke="#231F42" stroke-width="1.6"/>
                                <circle cx="12" cy="8.2" r="2.2" fill="#C4B8EE" stroke="#231F42" stroke-width="1.6"/>
                                <circle cx="17.2" cy="10.2" r="2.1" fill="#C4B8EE" stroke="#231F42" stroke-width="1.6"/>
                            </svg>
                        `;
                    } else {
                        // 4-point sparkle star in gold or soft pink
                        const starColor = i % 2 === 0 ? '#F5D77F' : '#FFA8B8';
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
                demoPanelIcon.textContent = icon || '🐶';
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
                    const registry = window.SUNNY_NAV_CALLBACKS || {};
                    const fn = registry[target];
                    if (typeof fn === 'function') {
                        fn(item);
                    } else {
                        const available = Object.keys(registry).join(', ');
                        showDemoPanel(item.icon || '⚡', item.label, `Callback "${target || 'none'}" not registered. Try: ${available}`, 'JS Callback');
                    }
                } else {
                    const msg = DEMO_PANEL_CONTENT[target] || target || `Viewing the ${item.label} section inside Sunny's puppy navigation playground.`;
                    showDemoPanel(item.icon || '🐶', item.label, msg, 'Internal Panel');
                }
            }

            // =========================================================================
            // 5. THREE.JS r128 PROCEDURAL CHIBI PUPPY "SUNNY" & MULTI-JOINT RIG
            // =========================================================================
            const pillNavWrapper = document.getElementById('pillNavWrapper');
            const pillNav = document.getElementById('pillNav');
            const statusText = document.getElementById('statusText');
            const statusDot = document.getElementById('statusDot');

            let activeTabIdx = 0;
            let segmentEls = [];
            let puppyController = null;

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
                            if (puppyController) {
                                puppyController.celebrateOnActive(item.label);
                            }
                        } else {
                            btn.classList.remove('is-tap-press');
                            void btn.offsetWidth;
                            btn.classList.add('is-tap-press');
                            if (puppyController) {
                                puppyController.jumpToTab(idx);
                            } else {
                                setActiveButtonUI(idx, true);
                            }
                        }
                    });

                    return btn;
                });

                segmentEls.forEach((el) => pillNav.appendChild(el));

                if (puppyController) {
                    puppyController.syncAnchors(true);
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
                if (puppyController) {
                    puppyController.syncAnchors(false);
                }
            }

            function initThreePuppyScene() {
                if (typeof THREE === 'undefined') {
                    setStatus('Sunny is ready (2D fallback mode)! 🐶', '#8CD49B');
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

                // Calibrated studio lighting so golden-honey fur glows warmly without washing out
                const hemiLight = new THREE.HemisphereLight(0xFFFDF8, 0xDFCBB8, 0.84);
                scene.add(hemiLight);

                const keyLight = new THREE.DirectionalLight(0xFFFDF5, 0.42);
                keyLight.position.set(3.2, 6.0, 7.5);
                scene.add(keyLight);

                const rimLight = new THREE.DirectionalLight(0xFFF2D6, 0.28);
                rimLight.position.set(-4.5, 4.2, -5.0);
                scene.add(rimLight);

                // 4-Step Soft Warm Cel-Shading Gradient Map
                const gradData = new Uint8Array([
                    192, 174, 156, 255,
                    218, 206, 194, 255,
                    240, 234, 226, 255,
                    255, 253, 248, 255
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

                // Golden-honey puppy torso texture with a soft creamy-white tummy patch on front (+Z)
                function buildPuppyBodyTexture() {
                    const c = document.createElement('canvas');
                    c.width = 512;
                    c.height = 512;
                    const ctx = c.getContext('2d');

                    const grad = ctx.createLinearGradient(0, 0, 0, 512);
                    grad.addColorStop(0.0, '#F0BC63');
                    grad.addColorStop(0.62, '#E6AA4B');
                    grad.addColorStop(1.0, '#D49238');
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, 512, 512);

                    // Soft warm cream chest/belly oval centered on front (+Z -> u = 0.5 -> x = 256)
                    ctx.fillStyle = '#FFF7E8';
                    ctx.beginPath();
                    ctx.ellipse(256, 295, 118, 138, 0, 0, Math.PI * 2);
                    ctx.fill();

                    return applyColorSpace(new THREE.CanvasTexture(c));
                }

                // Golden-honey head texture with warm cream lower cheeks/muzzle blend
                function buildPuppyHeadTexture() {
                    const c = document.createElement('canvas');
                    c.width = 512;
                    c.height = 512;
                    const ctx = c.getContext('2d');

                    const grad = ctx.createLinearGradient(0, 0, 0, 512);
                    grad.addColorStop(0.0, '#F1BF68');
                    grad.addColorStop(0.65, '#E8AF52');
                    grad.addColorStop(1.0, '#D7983E');
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, 512, 512);

                    // Soft cream muzzle/chin highlight centered on front (+Z -> x = 256)
                    ctx.fillStyle = '#FFF7E8';
                    ctx.beginPath();
                    ctx.ellipse(256, 336, 98, 62, 0, 0, Math.PI * 2);
                    ctx.fill();

                    return applyColorSpace(new THREE.CanvasTexture(c));
                }

                // Soft lavender-tinted grounded contact shadow texture (matching reference artwork!)
                function buildContactShadowTexture() {
                    const c = document.createElement('canvas');
                    c.width = 128;
                    c.height = 128;
                    const ctx = c.getContext('2d');
                    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
                    grad.addColorStop(0.0, 'rgba(130, 122, 198, 0.42)');
                    grad.addColorStop(0.55, 'rgba(184, 181, 232, 0.22)');
                    grad.addColorStop(1.0, 'rgba(184, 181, 232, 0.0)');
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, 128, 128);
                    return applyColorSpace(new THREE.CanvasTexture(c));
                }

                // ---------------------------------------------------------------------
                // BUILD MULTI-JOINT HIERARCHICAL 3D CHIBI PUPPY RIG ("SUNNY")
                // Skeleton: puppyRoot -> pelvisGroup -> spineGroup -> neckPivot -> headGroup
                //           + 2-Bone Side-Mounted Floppy Puppy Ears (basePivot -> midPivot)
                //           + Unobstructed 3D Eyes + Expressive Eyebrows + Cream Snout & Nose
                //           + Shoulder/Elbow Front Paws + Hip/Knee Hind Legs
                //           + 2-Bone Wagging Curled Puppy Tail + Grounded Contact Shadow
                // ---------------------------------------------------------------------
                const puppyRoot = new THREE.Group();
                scene.add(puppyRoot);

                // Grounded contact shadow disc projected onto the active button surface
                const contactShadowMat = new THREE.MeshBasicMaterial({
                    map: buildContactShadowTexture(),
                    transparent: true,
                    depthWrite: false
                });
                const contactShadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.96), contactShadowMat);
                contactShadowMesh.rotation.x = -Math.PI / 2;
                contactShadowMesh.renderOrder = -2;
                scene.add(contactShadowMesh);

                // Root pelvis pivot at y = 0 (bottom of Sunny's sitting belly & paws)
                const pelvisGroup = new THREE.Group();
                puppyRoot.add(pelvisGroup);

                // Spine pivot at lower torso center for natural squash, stretch & leap pitch
                const spineGroup = new THREE.Group();
                spineGroup.position.set(0, 0.25, 0);
                pelvisGroup.add(spineGroup);

                const bodyMat = createToonMat({ map: buildPuppyBodyTexture() });
                const headMat = createToonMat({ map: buildPuppyHeadTexture() });
                const furGoldMat = createToonMat({ color: FIXED_PUPPY_PALETTE.furGoldHex });
                const furEarInnerMat = createToonMat({ color: FIXED_PUPPY_PALETTE.furEarShadowHex });
                const furCreamMat = createToonMat({ color: FIXED_PUPPY_PALETTE.furCreamHex });

                const inkBasicMat = createBasicMat(0x231F42);
                const eyeBlackNavyMat = createBasicMat(0x18152E);
                const whiteBasicMat = createBasicMat(0xFFFFFF);
                const amberIrisMat = createBasicMat(0xE8A84C);
                const starSparkleMat = createBasicMat(0xFFF6C2);
                const blushMat = createBasicMat(FIXED_PUPPY_PALETTE.blushHex);
                const noseDarkMat = createBasicMat(FIXED_PUPPY_PALETTE.noseHex);
                const tonguePinkMat = createBasicMat(FIXED_PUPPY_PALETTE.tongueHex);

                // 1. Plump Cuddly Chibi Puppy Torso (local y = -0.25..0.46 relative to spineGroup)
                const torsoProfile = [
                    new THREE.Vector2(0.001, -0.25),
                    new THREE.Vector2(0.30,  -0.23),
                    new THREE.Vector2(0.50,  -0.13),
                    new THREE.Vector2(0.57,   0.02),
                    new THREE.Vector2(0.54,   0.18),
                    new THREE.Vector2(0.45,   0.33),
                    new THREE.Vector2(0.35,   0.43),
                    new THREE.Vector2(0.001,  0.46)
                ];
                const bodyGeo = new THREE.LatheGeometry(torsoProfile, 44);
                bodyGeo.rotateY(-Math.PI / 2);
                bodyGeo.scale(1.06, 0.98, 1.02);

                const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
                addInkOutline(bodyMesh, 1.044, 1.044, 1.044);
                spineGroup.add(bodyMesh);

                // Soft fluffy cream chest tuft right below chin
                const chestFluff = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), furCreamMat);
                chestFluff.scale.set(1.25, 0.78, 0.65);
                chestFluff.position.set(0, 0.30, 0.41);
                spineGroup.add(chestFluff);

                // 2. Neck Pivot & Plump Wide-Cheeked Chibi Puppy Head
                const neckPivot = new THREE.Group();
                neckPivot.position.set(0, 0.42, 0.04);
                spineGroup.add(neckPivot);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 0.30, 0.02);
                neckPivot.add(headGroup);

                const headGeo = new THREE.SphereGeometry(0.60, 48, 36);
                headGeo.rotateY(-Math.PI / 2);

                const posAttr = headGeo.attributes.position;
                for (let i = 0; i < posAttr.count; i++) {
                    let x = posAttr.getX(i);
                    let y = posAttr.getY(i);
                    let z = posAttr.getZ(i);

                    // Plump soft golden puppy cheeks wider near lower face
                    const cheekBoost = y < 0.06 ? 1.0 + 0.14 * Math.max(0, 1.0 - Math.abs(y + 0.14) * 2.0) : 1.0;
                    x *= 1.18 * cheekBoost;
                    y *= 0.91;
                    z *= 0.97;
                    posAttr.setXYZ(i, x, y, z);
                }
                headGeo.computeVertexNormals();

                const headMesh = new THREE.Mesh(headGeo, headMat);
                addInkOutline(headMesh, 1.042, 1.044, 1.044);
                headGroup.add(headMesh);

                // Cute tiny golden fur tuft on crown of puppy head
                const crownTuft = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.15, 14), furGoldMat);
                crownTuft.position.set(0.02, 0.53, 0.14);
                crownTuft.rotation.set(0.24, 0, -0.22);
                crownTuft.scale.set(1.0, 1.0, 0.65);
                addInkOutline(crownTuft, 1.15, 1.10, 1.18);
                headGroup.add(crownTuft);

                // 3. 2-BONE ARTICULATED FLOPPY PUPPY EARS (Side-Mounted Droopy Ear Paddles!)
                // Attach at sides of crown and droop softly downward; fly outward/upward mid-leap!
                function createTwoBonePuppyEar(sideSign) {
                    const basePivot = new THREE.Group();
                    basePivot.position.set(sideSign * 0.50, 0.25, -0.02);

                    // Smooth root cap blending cleanly into side of head
                    const rootBall = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), furGoldMat);
                    rootBall.scale.set(0.95, 1.0, 0.72);
                    addInkOutline(rootBall, 1.08, 1.08, 1.10);
                    basePivot.add(rootBall);

                    // Upper ear segment hanging outward & downward
                    const upperSegGeo = createSmoothCapsule(0.145, 0.22, 10, 22);
                    upperSegGeo.scale(1.05, 1.0, 0.52);
                    const upperSegMesh = new THREE.Mesh(upperSegGeo, furGoldMat);
                    upperSegMesh.position.set(sideSign * 0.06, -0.15, 0);
                    upperSegMesh.rotation.z = sideSign * 0.28;
                    addInkOutline(upperSegMesh, 1.09, 1.06, 1.15);
                    basePivot.add(upperSegMesh);

                    // Mid-ear bend pivot for bouncy floppy follow-through!
                    const midPivot = new THREE.Group();
                    midPivot.position.set(sideSign * 0.11, -0.28, 0);
                    basePivot.add(midPivot);

                    // Plump rounded floppy puppy ear tip paddle
                    const tipGeo = createSmoothCapsule(0.165, 0.26, 12, 24);
                    tipGeo.scale(1.12, 1.0, 0.48);
                    const tipMesh = new THREE.Mesh(tipGeo, furGoldMat);
                    tipMesh.position.set(sideSign * 0.04, -0.16, 0.01);
                    tipMesh.rotation.z = sideSign * 0.14;
                    addInkOutline(tipMesh, 1.085, 1.06, 1.15);
                    midPivot.add(tipMesh);

                    // Subtle darker honey-caramel inner ear pad on underside (visible when ears fly up!)
                    const innerGeo = createSmoothCapsule(0.105, 0.20, 8, 16);
                    innerGeo.scale(1.05, 1.0, 0.24);
                    const innerMesh = new THREE.Mesh(innerGeo, furEarInnerMat);
                    innerMesh.position.set(sideSign * 0.03, -0.16, 0.062);
                    innerMesh.rotation.z = sideSign * 0.14;
                    midPivot.add(innerMesh);

                    return { base: basePivot, mid: midPivot };
                }

                const leftEarRig = createTwoBonePuppyEar(-1);
                const rightEarRig = createTwoBonePuppyEar(1);
                headGroup.add(leftEarRig.base);
                headGroup.add(rightEarRig.base);

                // Helper: crisp curved tube arc for eyes, eyebrows & mouths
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

                // 4. 100% Unobstructed Front-Mounted 3D Puppy Eyes & Expressive Eyebrows
                function createPuppyEyeRig(sideSign) {
                    const socket = new THREE.Group();
                    socket.position.set(sideSign * 0.225, 0.045, 0.564);
                    socket.rotation.y = sideSign * 0.25;

                    // Cute dark-navy rounded puppy eyebrow right above each eye (just like the reference!)
                    const browPivot = new THREE.Group();
                    browPivot.position.set(0, 0.145, 0.004);
                    const browArc = createArcMesh([
                        new THREE.Vector3(-0.052, -0.008, 0.002),
                        new THREE.Vector3( 0.000,  0.012, 0.008),
                        new THREE.Vector3( 0.052, -0.008, 0.002)
                    ], 0.018);
                    browPivot.add(browArc);
                    socket.add(browPivot);

                    // A) OPEN GLOSSY ANIME PUPPY EYE ('idle', 'excited', 'surprised')
                    const openGroup = new THREE.Group();
                    socket.add(openGroup);

                    const pupilAssembly = new THREE.Group();
                    openGroup.add(pupilAssembly);

                    // Big glossy dark-navy oval eye
                    const irisGeo = new THREE.SphereGeometry(0.094, 26, 20);
                    irisGeo.scale(0.94, 1.12, 0.22);
                    const irisMesh = new THREE.Mesh(irisGeo, eyeBlackNavyMat);
                    pupilAssembly.add(irisMesh);

                    // Warm golden-amber lower iris glow crescent
                    const glowGeo = new THREE.SphereGeometry(0.052, 18, 12);
                    glowGeo.scale(1.16, 0.62, 0.22);
                    const glowMesh = new THREE.Mesh(glowGeo, amberIrisMat);
                    glowMesh.position.set(0, -0.046, 0.005);
                    pupilAssembly.add(glowMesh);

                    const coreGeo = new THREE.SphereGeometry(0.049, 18, 12);
                    coreGeo.scale(1.08, 0.70, 0.22);
                    const coreMesh = new THREE.Mesh(coreGeo, eyeBlackNavyMat);
                    coreMesh.position.set(0, -0.028, 0.008);
                    pupilAssembly.add(coreMesh);

                    // Primary upper-left white sparkle
                    const mainSparkleGeo = new THREE.SphereGeometry(0.030, 14, 10);
                    mainSparkleGeo.scale(0.95, 1.16, 0.24);
                    const mainSparkle = new THREE.Mesh(mainSparkleGeo, whiteBasicMat);
                    mainSparkle.position.set(-0.030, 0.038, 0.015);
                    pupilAssembly.add(mainSparkle);

                    // Secondary lower-right white sparkle
                    const subSparkle = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 8), whiteBasicMat);
                    subSparkle.position.set(0.032, -0.030, 0.015);
                    pupilAssembly.add(subSparkle);

                    // 4-point star sparkle for EXCITED expression
                    const excitedStar = createFourPointStarMesh(0.030);
                    excitedStar.position.set(0.034, 0.032, 0.017);
                    excitedStar.visible = false;
                    pupilAssembly.add(excitedStar);

                    // B) HAPPY UPTURNED ARC (◠ ◠) — matches the joyful jumping puppy in the reference!
                    const happyGroup = new THREE.Group();
                    happyGroup.visible = false;
                    happyGroup.add(createArcMesh([
                        new THREE.Vector3(-0.092, -0.022, 0.006),
                        new THREE.Vector3(-0.036,  0.042, 0.016),
                        new THREE.Vector3( 0.036,  0.042, 0.016),
                        new THREE.Vector3( 0.092, -0.022, 0.006)
                    ], 0.024));
                    socket.add(happyGroup);

                    // C) BLINKING CLOSED ARC
                    const blinkGroup = new THREE.Group();
                    blinkGroup.visible = false;
                    blinkGroup.add(createArcMesh([
                        new THREE.Vector3(-0.088,  0.008, 0.006),
                        new THREE.Vector3( 0.000, -0.016, 0.016),
                        new THREE.Vector3( 0.088,  0.008, 0.006)
                    ], 0.022));
                    socket.add(blinkGroup);

                    // D) SLEEPING PEACEFUL ARC (︶ ︶)
                    const sleepGroup = new THREE.Group();
                    sleepGroup.visible = false;
                    sleepGroup.add(createArcMesh([
                        new THREE.Vector3(-0.088,  0.024, 0.006),
                        new THREE.Vector3(-0.034, -0.026, 0.016),
                        new THREE.Vector3( 0.034, -0.026, 0.016),
                        new THREE.Vector3( 0.088,  0.024, 0.006)
                    ], 0.023));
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

                const leftEyeRig = createPuppyEyeRig(-1);
                const rightEyeRig = createPuppyEyeRig(1);
                headGroup.add(leftEyeRig.socket);
                headGroup.add(rightEyeRig.socket);

                // 5. Sculpted 3D Cream Puppy Snout, Glossy Button Nose, Blush Cheeks & 3 Mouths
                const muzzleGroup = new THREE.Group();
                muzzleGroup.position.set(0, -0.072, 0.564);
                headGroup.add(muzzleGroup);

                // Soft plump cream puppy muzzle cushion
                const snoutBaseGeo = new THREE.SphereGeometry(0.115, 20, 14);
                snoutBaseGeo.scale(1.26, 0.82, 0.58);
                const snoutBase = new THREE.Mesh(snoutBaseGeo, furCreamMat);
                snoutBase.position.set(0, -0.010, 0.004);
                muzzleGroup.add(snoutBase);

                // Glossy dark button puppy nose with white shine dot
                const nosePivot = new THREE.Group();
                nosePivot.position.set(0, 0.034, 0.058);
                muzzleGroup.add(nosePivot);

                const noseGeo = new THREE.SphereGeometry(0.038, 16, 12);
                noseGeo.scale(1.25, 0.84, 0.62);
                const noseMesh = new THREE.Mesh(noseGeo, noseDarkMat);
                nosePivot.add(noseMesh);

                const noseShine = new THREE.Mesh(new THREE.SphereGeometry(0.010, 8, 8), whiteBasicMat);
                noseShine.position.set(-0.012, 0.010, 0.020);
                nosePivot.add(noseShine);

                // Rosy oval cheek blushes (#FFA8B8)
                [-1, 1].forEach((sideSign) => {
                    const blushGeo = new THREE.SphereGeometry(0.106, 20, 14);
                    blushGeo.scale(1.22, 0.62, 0.22);
                    const blush = new THREE.Mesh(blushGeo, blushMat);
                    blush.position.set(sideSign * 0.37, -0.068, 0.515);
                    blush.rotation.y = sideSign * 0.36;
                    headGroup.add(blush);
                });

                // Mouth Group mounted cleanly over front of cream muzzle
                const mouthGroup = new THREE.Group();
                mouthGroup.position.set(0, -0.022, 0.064);
                muzzleGroup.add(mouthGroup);

                // Mouth A: Classic cute ':3' / 'w' puppy mouth (for idle, blinking, sleeping)
                const puppyWMouth = new THREE.Group();
                puppyWMouth.add(createArcMesh([
                    new THREE.Vector3(-0.082,  0.014, -0.006),
                    new THREE.Vector3(-0.040, -0.022,  0.006),
                    new THREE.Vector3( 0.000,  0.014,  0.009)
                ], 0.017));
                puppyWMouth.add(createArcMesh([
                    new THREE.Vector3( 0.000,  0.014,  0.009),
                    new THREE.Vector3( 0.040, -0.022,  0.006),
                    new THREE.Vector3( 0.082,  0.014, -0.006)
                ], 0.017));
                mouthGroup.add(puppyWMouth);

                // Mouth B: Joyful open laughing puppy mouth with bobbing pink tongue!
                const openLaughMouth = new THREE.Group();
                openLaughMouth.visible = false;
                const dShape = new THREE.Shape();
                dShape.moveTo(-0.094, 0.018);
                dShape.lineTo(0.094, 0.018);
                dShape.absarc(0, 0.018, 0.094, 0, -Math.PI, true);
                dShape.closePath();

                const dRim = new THREE.Mesh(new THREE.ShapeGeometry(dShape), inkBasicMat);
                openLaughMouth.add(dRim);

                const tonguePivot = new THREE.Group();
                tonguePivot.position.set(0, -0.028, 0.006);
                const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.054, 14, 10), tonguePinkMat);
                tongue.scale.set(1.08, 1.10, 0.28);
                tongue.position.set(0, -0.018, 0);
                tonguePivot.add(tongue);
                openLaughMouth.add(tonguePivot);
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

                // 6. Articulated Front Puppy Arms & Cream-Tipped Paws (Shoulder -> Elbow -> Toes + Pink Pad)
                const upperArmGeo = createSmoothCapsule(0.096, 0.11, 10, 18);
                const forearmGeo = createSmoothCapsule(0.106, 0.11, 10, 18);
                const jointSphereGeo = new THREE.SphereGeometry(0.102, 14, 12);

                function createArticulatedFrontArm(sideSign) {
                    const shoulderPivot = new THREE.Group();
                    shoulderPivot.position.set(sideSign * 0.30, 0.14, 0.35);

                    const shoulderBall = new THREE.Mesh(jointSphereGeo, furGoldMat);
                    addInkOutline(shoulderBall, 1.08, 1.08, 1.08);
                    shoulderPivot.add(shoulderBall);

                    const upperMesh = new THREE.Mesh(upperArmGeo, furGoldMat);
                    upperMesh.position.set(0, -0.055, 0.01);
                    addInkOutline(upperMesh, 1.09, 1.07, 1.09);
                    shoulderPivot.add(upperMesh);

                    const elbowPivot = new THREE.Group();
                    elbowPivot.position.set(0, -0.11, 0.02);
                    shoulderPivot.add(elbowPivot);

                    const forearmMesh = new THREE.Mesh(forearmGeo, furCreamMat);
                    forearmMesh.position.set(0, -0.05, 0.02);
                    addInkOutline(forearmMesh, 1.09, 1.07, 1.09);
                    elbowPivot.add(forearmMesh);

                    // 3 cute rounded puppy toes
                    [-0.044, 0, 0.044].forEach((tx, idx) => {
                        const toe = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), furCreamMat);
                        toe.scale.set(0.95, 0.90, 1.16);
                        toe.position.set(tx, -0.115, 0.068 + (idx === 1 ? 0.014 : 0));
                        addInkOutline(toe, 1.12, 1.12, 1.12);
                        elbowPivot.add(toe);
                    });

                    // Soft pink paw pad visible when waving or mid-hop
                    const pad = new THREE.Mesh(new THREE.SphereGeometry(0.044, 12, 10), blushMat);
                    pad.scale.set(1.15, 0.88, 0.35);
                    pad.position.set(0, -0.105, 0.105);
                    pad.rotation.x = 0.35;
                    elbowPivot.add(pad);

                    return { shoulder: shoulderPivot, elbow: elbowPivot };
                }

                const leftArmRig = createArticulatedFrontArm(-1);
                const rightArmRig = createArticulatedFrontArm(1);
                spineGroup.add(leftArmRig.shoulder);
                spineGroup.add(rightArmRig.shoulder);

                // 7. Articulated Hind Puppy Legs (Hip -> Plump Thigh -> Knee -> Cream-Tipped Foot + Pink Sole)
                const thighGeo = createSmoothCapsule(0.145, 0.14, 10, 18);
                const hindFootGeo = createSmoothCapsule(0.110, 0.16, 10, 18);
                const hipJointGeo = new THREE.SphereGeometry(0.148, 14, 12);

                function createArticulatedHindLeg(sideSign) {
                    const hipPivot = new THREE.Group();
                    hipPivot.position.set(sideSign * 0.40, -0.09, -0.02);

                    const hipBall = new THREE.Mesh(hipJointGeo, furGoldMat);
                    addInkOutline(hipBall, 1.08, 1.08, 1.08);
                    hipPivot.add(hipBall);

                    const thighMesh = new THREE.Mesh(thighGeo, furGoldMat);
                    thighMesh.position.set(sideSign * 0.02, -0.05, 0.04);
                    thighMesh.rotation.set(0.45, 0, -sideSign * 0.18);
                    addInkOutline(thighMesh, 1.08, 1.07, 1.08);
                    hipPivot.add(thighMesh);

                    const kneePivot = new THREE.Group();
                    kneePivot.position.set(sideSign * 0.03, -0.10, 0.09);
                    hipPivot.add(kneePivot);

                    const footMesh = new THREE.Mesh(hindFootGeo, furCreamMat);
                    footMesh.rotation.x = Math.PI / 2;
                    footMesh.position.set(0, -0.02, 0.09);
                    addInkOutline(footMesh, 1.10, 1.08, 1.10);
                    kneePivot.add(footMesh);

                    // 3 cute rounded hind toes
                    [-0.042, 0, 0.042].forEach((tx, idx) => {
                        const toe = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), furCreamMat);
                        toe.position.set(tx, -0.025, 0.185 + (idx === 1 ? 0.012 : 0));
                        addInkOutline(toe, 1.13, 1.13, 1.13);
                        kneePivot.add(toe);
                    });

                    // Cute pink paw pad underneath
                    const solePad = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), blushMat);
                    solePad.scale.set(1.0, 0.28, 1.32);
                    solePad.position.set(0, -0.112, 0.10);
                    kneePivot.add(solePad);

                    return { hip: hipPivot, knee: kneePivot };
                }

                const leftHindRig = createArticulatedHindLeg(-1);
                const rightHindRig = createArticulatedHindLeg(1);
                spineGroup.add(leftHindRig.hip);
                spineGroup.add(rightHindRig.hip);

                // 8. 2-Bone Articulated Wagging Puppy Tail (Golden Base -> Plump Cream Tip!)
                const tailBasePivot = new THREE.Group();
                tailBasePivot.position.set(0, -0.03, -0.50);
                spineGroup.add(tailBasePivot);

                const tailBaseGeo = createSmoothCapsule(0.095, 0.18, 10, 18);
                const tailBaseMesh = new THREE.Mesh(tailBaseGeo, furGoldMat);
                tailBaseMesh.position.set(0, 0.09, -0.08);
                tailBaseMesh.rotation.x = -0.68;
                addInkOutline(tailBaseMesh, 1.10, 1.07, 1.10);
                tailBasePivot.add(tailBaseMesh);

                const tailTipPivot = new THREE.Group();
                tailTipPivot.position.set(0, 0.18, -0.16);
                tailBasePivot.add(tailTipPivot);

                const tailTipGeo = createSmoothCapsule(0.105, 0.16, 10, 18);
                const tailTipMesh = new THREE.Mesh(tailTipGeo, furCreamMat);
                tailTipMesh.position.set(0, 0.10, -0.02);
                tailTipMesh.rotation.x = -0.22;
                addInkOutline(tailTipMesh, 1.10, 1.07, 1.10);
                tailTipPivot.add(tailTipMesh);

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
                let puppyBaseScale = 0.44;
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

                    // Keep resting and mid-hop coordinates locked to the pill bar when scrolling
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
                    // Compact pocket-figurine puppy scale so Sunny sits cleanly on buttons
                    puppyBaseScale = THREE.MathUtils.clamp(worldW * 0.112 * densityFactor, 0.34, 0.51);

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
                // CLEAN FINITE STATE MACHINE FOR SUNNY THE PUPPY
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
                let microHopCooldown = 3.2;
                let zzzTimer = 0;
                let earTwitchTimer = 0;
                let hopTrailCooldown = 0;

                const pointerNDC = { x: 0, y: 0 };
                window.addEventListener('pointermove', (e) => {
                    pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
                    pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;

                    if (state === 'SLEEPING' && earTwitchTimer <= 0) {
                        const pupScreen = worldToScreen(new THREE.Vector3(curPos.x, curPos.y + 0.72 * puppyBaseScale, curPos.z));
                        if (Math.hypot(e.clientX - pupScreen.x, e.clientY - pupScreen.y) < 100) {
                            earTwitchTimer = 0.45;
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

                        // Raise eyebrows happily when surprised/excited/happy; lower slightly when sleeping
                        const browY = (expr === 'surprised' || expr === 'happy' || expr === 'excited') ? 0.168 : (isSleep ? 0.128 : 0.145);
                        rig.browPivot.position.y = browY;
                    });

                    puppyWMouth.visible = (expr === 'idle' || expr === 'blinking' || expr === 'sleeping');
                    openLaughMouth.visible = (expr === 'happy' || expr === 'excited');
                    surprisedMouth.visible = (expr === 'surprised');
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
                    audio.playPuppyBoing();
                    setStatus(`Dog is jumping to ${targetLabel}… ♫`, '#8CD49B');

                    const fromAnchor = tabAnchors[activeTabIdx];
                    const toAnchor = tabAnchors[nextIdx];
                    if (fromAnchor && toAnchor) {
                        const dirSign = toAnchor.x >= fromAnchor.x ? 1 : -1;
                        spawnAlertWedges(fromAnchor.screenX, fromAnchor.screenTopY, dirSign);
                    }

                    if (prefersReducedMotion) {
                        setActiveButtonUI(nextIdx, true);
                        const dest = tabAnchors[nextIdx];
                        curPos.set(dest.x, dest.topY - 0.03, 0.08);
                        spawnPuppySakugaBurst(dest.screenX, dest.screenTopY + 6, false);
                        audio.playSoftLanding();
                        setStatus(`Sunny bounded to ${targetLabel}! 🐶`, '#8CD49B');
                        enterState('IDLE');
                        return;
                    }

                    if (state === 'JUMPING' || state === 'ANTICIPATION') {
                        jumpStartPos.copy(curPos);
                        jumpDipBehind = Math.abs(tabAnchors[nextIdx].x - curPos.x) > 1.35;
                        hopTrailCooldown = 0;
                        setExpression('happy');
                        enterState('JUMPING');
                    } else {
                        enterState('ANTICIPATION');
                    }
                }

                function celebrateOnActive(label) {
                    idleDuration = 0;
                    setExpression('happy');
                    audio.playHappyBark();
                    setStatus(`Sunny is doing a happy spin on ${label}! Woof! ✨`, '#FFA8B8');

                    const anchor = tabAnchors[activeTabIdx];
                    if (anchor) {
                        spawnPuppySakugaBurst(anchor.screenX, anchor.screenTopY + 4, true);
                    }
                    if (!prefersReducedMotion) {
                        enterState('CELEBRATE');
                    }
                }

                puppyController = {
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
                    puppyRoot.position.copy(curPos);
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
                // MAIN 60FPS MULTI-JOINT SKELETAL ANIMATION LOOP
                // ---------------------------------------------------------------------
                let lastTime = performance.now();

                function animate(now) {
                    requestAnimationFrame(animate);
                    const dt = Math.min((now - lastTime) * 0.001, 0.05);
                    lastTime = now;
                    stateTime += dt;
                    const tSec = now * 0.001;

                    // Default per-frame scale & multi-joint rotation targets
                    let sx = 1.0, sy = 1.0, sz = 1.0;
                    let spineRotX = 0, spineRotY = 0, spineRotZ = 0;
                    let neckRotX = 0, neckRotY = 0, neckRotZ = 0;

                    // Default adorable droopy side-mounted puppy ear pose (matching left panel of reference!)
                    let lEarBaseX = 0.04, lEarBaseZ = -0.14, lEarMidX = 0.08, lEarMidZ = -0.06;
                    let rEarBaseX = 0.04, rEarBaseZ =  0.14, rEarMidX = 0.08, rEarMidZ =  0.06;

                    // Front paws perched forward over button edge
                    let lShRotX = 0.20, lShRotZ = 0.12, lElbRotX = -0.26;
                    let rShRotX = 0.20, rShRotZ = -0.12, rElbRotX = -0.26;

                    // Hind legs tucked neatly under golden belly
                    let lHipRotX = 0.0, lKneeRotX = 0.0;
                    let rHipRotX = 0.0, rKneeRotX = 0.0;

                    // Joyful wagging tail parameters
                    let tailWagSpeed = 7.8;
                    let tailWagAmp = 0.30;

                    // Sync live DOM button rects every frame so scrolling never detaches Sunny
                    syncAnchors(false);
                    const safeActiveIdx = Math.min(activeTabIdx, Math.max(0, tabAnchors.length - 1));
                    const activeAnchor = tabAnchors[safeActiveIdx] || { x: 0, topY: 0, bottomY: -1, screenX: window.innerWidth * 0.5, screenTopY: window.innerHeight * 0.4 };
                    const perchY = activeAnchor.topY - 0.03;

                    if (state === 'IDLE') {
                        idleDuration += dt;
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 12);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, perchY, dt * 12);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.08, dt * 12);

                        // Soft cuddly puppy breathing
                        const breath = Math.sin(tSec * 2.5);
                        sx = 1.03 + breath * 0.026;
                        sy = 0.97 - breath * 0.022;
                        sz = 1.02 + breath * 0.018;
                        // Curious slight puppy head tilt
                        neckRotZ = Math.sin(tSec * 1.35) * 0.065;

                        // Gentle floppy ear sway with mid-ear follow-through
                        const earSway = Math.sin(tSec * 2.2);
                        lEarBaseZ -= earSway * 0.05;
                        lEarMidZ -= Math.sin(tSec * 2.2 - 0.55) * 0.07;
                        rEarBaseZ += Math.sin(tSec * 2.2 + 0.4) * 0.05;
                        rEarMidZ += Math.sin(tSec * 2.2 - 0.15) * 0.07;

                        // Adorable occasional excited puppy mini-hop on the spot!
                        microHopCooldown -= dt;
                        if (!prefersReducedMotion && microHopCooldown <= 0 && microHopCooldown > -0.34) {
                            const hp = -microHopCooldown / 0.34;
                            const hopArc = Math.sin(hp * Math.PI);
                            curPos.y = perchY + hopArc * 0.20 * puppyBaseScale;
                            sy = 1.0 + hopArc * 0.12;
                            sx = 1.0 - hopArc * 0.07;
                            // Floppy ears lift outward on mini-hop!
                            lEarBaseZ = -0.58 * hopArc;
                            rEarBaseZ =  0.58 * hopArc;
                            lEarMidZ = -0.32 * hopArc;
                            rEarMidZ =  0.32 * hopArc;
                            tailWagSpeed = 16.0;
                            tailWagAmp = 0.45;
                        } else if (microHopCooldown <= -0.34) {
                            microHopCooldown = 3.6 + Math.random() * 2.4;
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

                        // Drift into a peaceful puppy nap after ~5.5s of resting
                        if (idleDuration > 5.5) {
                            const btnLabel = window.NAV_ITEMS[safeActiveIdx]?.label || 'Home';
                            setStatus(`Sunny is napping cozily on ${btnLabel}… zZz`, '#B8B5E8');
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
                        sy = 0.90 - breath * 0.025;
                        neckRotX = 0.16 + breath * 0.025;
                        neckRotZ = Math.sin(tSec * 1.0) * 0.04;

                        // Floppy puppy ears drape softly down along cheeks while napping
                        lEarBaseX = 0.16; lEarBaseZ =  0.04; lEarMidX = 0.18; lEarMidZ =  0.05;
                        rEarBaseX = 0.16; rEarBaseZ = -0.04; rEarMidX = 0.18; rEarMidZ = -0.05;

                        // Paws tucked cozily underneath
                        lShRotX = -0.60; lShRotZ = -0.22; lElbRotX = -0.45;
                        rShRotX = -0.60; rShRotZ = 0.22; rElbRotX = -0.45;
                        tailWagSpeed = 2.2;
                        tailWagAmp = 0.10;

                        zzzTimer += dt;
                        if (zzzTimer > 1.45) {
                            zzzTimer = 0;
                            const scr = worldToScreen(new THREE.Vector3(
                                curPos.x + 0.42 * puppyBaseScale,
                                curPos.y + 1.22 * puppyBaseScale,
                                curPos.z
                            ));
                            spawnZzz(scr.x, scr.y);
                        }
                    } else if (state === 'ANTICIPATION') {
                        // Springy puppy crouch! Ears lift outward eagerly, hind legs coil!
                        const dur = 0.16;
                        const p = Math.min(stateTime / dur, 1);
                        const crouch = Math.sin(p * Math.PI * 0.72);

                        setExpression(p < 0.55 ? 'surprised' : 'happy');
                        curPos.x = activeAnchor.x;
                        curPos.y = perchY - crouch * 0.10 * puppyBaseScale;
                        curPos.z = 0.08;

                        sy = 1.0 - crouch * 0.27;
                        sx = 1.0 + crouch * 0.22;
                        sz = 1.0 + crouch * 0.18;
                        spineRotX = 0.18 * crouch;

                        // Floppy ears flare eagerly outward before launching!
                        lEarBaseZ = -0.14 - 0.55 * crouch; lEarMidZ = -0.22 * crouch;
                        rEarBaseZ =  0.14 + 0.55 * crouch; rEarMidZ =  0.22 * crouch;

                        lShRotX = -0.35 * crouch;
                        rShRotX = -0.35 * crouch;
                        tailWagSpeed = 18.0;
                        tailWagAmp = 0.42;

                        if (p >= 1) {
                            jumpStartPos.copy(curPos);
                            const dest = tabAnchors[targetTabIdx] || activeAnchor;
                            jumpDipBehind = Math.abs(dest.x - jumpStartPos.x) > 1.35;
                            hopTrailCooldown = 0;
                            const dirSign = dest.x >= jumpStartPos.x ? 1 : -1;
                            spawnTakeoffPuffs(activeAnchor.screenX, activeAnchor.screenTopY + 4, dirSign);
                            enterState('JUMPING');
                        }
                    } else if (state === 'JUMPING') {
                        // Parabolic joyful puppy leap! Floppy ears fly upward & back, front paws reach, dashed lavender arc!
                        const dest = tabAnchors[targetTabIdx] || activeAnchor;
                        const dx = dest.x - jumpStartPos.x;
                        const dist = Math.abs(dx);
                        const dur = THREE.MathUtils.clamp(0.44 + dist * 0.045, 0.44, 0.64);
                        const p = Math.min(stateTime / dur, 1);
                        const horizEase = easeInOutQuad(p);

                        // Joyful happy arc eyes + open puppy laugh matching the leaping dog in the illustration!
                        setExpression(p > 0.18 && p < 0.86 ? 'happy' : 'excited');

                        curPos.x = THREE.MathUtils.lerp(jumpStartPos.x, dest.x, horizEase);

                        const arcHeight = THREE.MathUtils.clamp(1.12 + dist * 0.24, 1.12, 1.72) * puppyBaseScale;
                        const baseLineY = THREE.MathUtils.lerp(jumpStartPos.y, dest.topY - 0.03, horizEase);
                        const arc = Math.sin(p * Math.PI);

                        if (jumpDipBehind) {
                            // Arc cleanly behind the depth-occluded pill bar & re-emerge over target!
                            curPos.z = 0.08 - arc * 0.96;
                            curPos.y = baseLineY + arc * (arcHeight * 0.72) - arc * 0.20 * puppyBaseScale;
                        } else {
                            curPos.z = 0.08 + arc * 0.16;
                            curPos.y = baseLineY + arc * arcHeight;
                        }

                        const dirSign = dx >= 0 ? 1 : -1;
                        sy = 1.0 + arc * 0.26;
                        sx = 1.0 - arc * 0.14;
                        sz = 1.0 - arc * 0.10;
                        spineRotX = (0.48 - p) * 0.56;
                        spineRotZ = -dirSign * arc * 0.18;
                        spineRotY = dirSign * arc * 0.32;

                        // Iconic floppy puppy ears flying outward/upward and streaming behind in flight!
                        lEarBaseZ = -1.25 * arc; lEarBaseX = -0.35 * arc;
                        lEarMidZ  = -0.45 * arc; lEarMidX  = -0.25 * arc;
                        rEarBaseZ =  1.25 * arc; rEarBaseX = -0.35 * arc;
                        rEarMidZ  =  0.45 * arc; rEarMidX  = -0.25 * arc;

                        // Front paws reach eagerly forward; hind legs kick backward!
                        lShRotX = -1.18 * arc; lElbRotX = -0.25 * arc;
                        rShRotX = -1.18 * arc; rElbRotX = -0.25 * arc;
                        lHipRotX = 0.96 * arc; lKneeRotX = 0.52 * arc;
                        rHipRotX = 0.96 * arc; rKneeRotX = 0.52 * arc;

                        tailWagSpeed = 22.0;
                        tailWagAmp = 0.52;

                        // Spawn dashed lavender hop arc dots along Sunny's flight path
                        hopTrailCooldown -= dt;
                        if (hopTrailCooldown <= 0 && p > 0.08 && p < 0.92) {
                            hopTrailCooldown = 0.055;
                            const scr = worldToScreen(new THREE.Vector3(curPos.x, curPos.y + 0.32 * puppyBaseScale, curPos.z));
                            const slopeAng = Math.atan2(-Math.cos(p * Math.PI) * 1.2, dirSign * 1.0) * (180 / Math.PI);
                            spawnHopTrailDot(scr.x, scr.y, slopeAng);
                        }

                        if (p >= 1) {
                            setActiveButtonUI(targetTabIdx, true);
                            audio.playSoftLanding();

                            const landedItem = window.NAV_ITEMS[targetTabIdx];
                            setStatus(`Sunny landed on ${landedItem ? landedItem.label : 'Tab'}! ✨`, '#8CD49B');

                            const updatedAnchor = tabAnchors[targetTabIdx] || dest;
                            spawnPuppySakugaBurst(updatedAnchor.screenX, updatedAnchor.screenTopY + 5, false);
                            enterState('LANDING');
                        }
                    } else if (state === 'LANDING') {
                        // Plush squash-and-stretch impact + floppy puppy ear bounce follow-through!
                        const dur = 0.36;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;

                        setExpression(p < 0.72 ? 'happy' : 'idle');

                        curPos.x = dest.x;
                        curPos.z = 0.08;
                        tailWagSpeed = 18.0;
                        tailWagAmp = 0.48;

                        if (p < 0.48) {
                            const k = p / 0.48;
                            const sq = Math.sin(k * Math.PI);
                            curPos.y = (dest.topY - 0.03) - sq * 0.09 * puppyBaseScale;
                            sy = 1.0 - sq * 0.26;
                            sx = 1.0 + sq * 0.23;
                            sz = 1.0 + sq * 0.18;

                            // Floppy ears bounce outward on landing squash!
                            lEarBaseZ = -0.14 - 0.50 * sq; lEarMidZ = -0.35 * sq;
                            rEarBaseZ =  0.14 + 0.50 * sq; rEarMidZ =  0.35 * sq;

                            // Right front paw presses the button down!
                            rShRotX = -0.58 * sq;
                            rElbRotX = -0.10;
                        } else {
                            const k = (p - 0.48) / 0.52;
                            const bounce = Math.sin(k * Math.PI);
                            curPos.y = (dest.topY - 0.03) + bounce * 0.15 * puppyBaseScale;
                            sy = 1.0 + bounce * 0.10;
                            sx = 1.0 - bounce * 0.07;

                            // Ears settle softly back down
                            lEarBaseZ = -0.14 + 0.18 * bounce; lEarMidZ = 0.14 * bounce;
                            rEarBaseZ =  0.14 - 0.18 * bounce; rEarMidZ = -0.14 * bounce;
                        }

                        if (p >= 1) {
                            enterState('IDLE');
                        }
                    } else if (state === 'CELEBRATE') {
                        // Clicking active tab: joyful puppy 360° zoomie spin + flapping ears & turbo tail wag!
                        const dur = 0.82;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;

                        setExpression('happy');

                        curPos.x = dest.x;
                        curPos.z = 0.08;

                        if (p < 0.72) {
                            const k = p / 0.72;
                            const arc = Math.sin(k * Math.PI);
                            curPos.y = (dest.topY - 0.03) + arc * 0.76 * puppyBaseScale;
                            spineRotY = easeInOutQuad(k) * Math.PI * 2;
                            spineRotZ = Math.sin(k * Math.PI * 2) * 0.14;
                            sy = 1.0 + arc * 0.20;
                            sx = 1.0 - arc * 0.12;

                            // Floppy ears flap joyfully during the spin!
                            lEarBaseZ = -0.95 - Math.sin(tSec * 24) * 0.24;
                            lEarMidZ  = -0.35 - Math.cos(tSec * 24) * 0.22;
                            rEarBaseZ =  0.95 + Math.sin(tSec * 24) * 0.24;
                            rEarMidZ  =  0.35 + Math.cos(tSec * 24) * 0.22;

                            // Enthusiastic paw wave!
                            rShRotX = -2.05;
                            rShRotZ = -0.35 + Math.sin(tSec * 28) * 0.28;
                            rElbRotX = -0.35 + Math.cos(tSec * 28) * 0.25;
                            lShRotX = -0.85 * arc;
                            lHipRotX = 0.55 * arc;
                            rHipRotX = 0.55 * arc;
                            tailWagSpeed = 26.0;
                            tailWagAmp = 0.58;
                        } else {
                            const landK = (p - 0.72) / 0.28;
                            const sq = Math.sin(landK * Math.PI);
                            curPos.y = dest.topY - 0.03;
                            sy = 1.0 - sq * 0.22;
                            sx = 1.0 + sq * 0.18;
                            lEarBaseZ = -0.14 - 0.35 * sq; lEarMidZ = -0.25 * sq;
                            rEarBaseZ =  0.14 + 0.35 * sq; rEarMidZ =  0.25 * sq;
                        }

                        if (p >= 1) {
                            const btnLabel = window.NAV_ITEMS[activeTabIdx]?.label || 'Home';
                            setStatus(`Sunny is wagging his tail on ${btnLabel}… ✨`, '#8CD49B');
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

                    // Cute happy puppy panting tongue bob when laughing
                    if (openLaughMouth.visible) {
                        tonguePivot.scale.y = 1.0 + Math.sin(tSec * 18) * 0.12;
                    }

                    // Cute ear micro-twitch when hovered while napping
                    let earTwitch = 0;
                    if (earTwitchTimer > 0) {
                        earTwitchTimer -= dt;
                        earTwitch = Math.sin(earTwitchTimer * 36) * 0.26;
                    }

                    // Update grounded lavender contact shadow on the button surface directly beneath Sunny
                    const heightAboveButton = Math.max(0, curPos.y - perchY);
                    const shadowScale = Math.max(0.42, 1.0 - heightAboveButton * 0.70) * puppyBaseScale;
                    contactShadowMesh.position.set(curPos.x, perchY + 0.008, Math.max(0.02, curPos.z));
                    contactShadowMesh.scale.set(shadowScale * sx, shadowScale * sz, 1.0);
                    contactShadowMat.opacity = Math.max(0.18, 0.88 - heightAboveButton * 1.05);

                    // Apply hierarchical skeletal transforms smoothly
                    puppyRoot.position.copy(curPos);
                    pelvisGroup.scale.set(puppyBaseScale * sx, puppyBaseScale * sy, puppyBaseScale * sz);

                    spineGroup.rotation.set(spineRotX, spineRotY, spineRotZ);
                    neckPivot.rotation.x = THREE.MathUtils.lerp(neckPivot.rotation.x, neckRotX, dt * 15);
                    neckPivot.rotation.y = THREE.MathUtils.lerp(neckPivot.rotation.y, neckRotY, dt * 15);
                    neckPivot.rotation.z = THREE.MathUtils.lerp(neckPivot.rotation.z, neckRotZ, dt * 15);

                    // 2-Bone Articulated Floppy Puppy Ears with smooth follow-through interpolation
                    leftEarRig.base.rotation.x = THREE.MathUtils.lerp(leftEarRig.base.rotation.x, lEarBaseX, dt * 15);
                    leftEarRig.base.rotation.z = THREE.MathUtils.lerp(leftEarRig.base.rotation.z, lEarBaseZ - earTwitch, dt * 15);
                    leftEarRig.mid.rotation.x = THREE.MathUtils.lerp(leftEarRig.mid.rotation.x, lEarMidX, dt * 12);
                    leftEarRig.mid.rotation.z = THREE.MathUtils.lerp(leftEarRig.mid.rotation.z, lEarMidZ - earTwitch * 0.6, dt * 12);

                    rightEarRig.base.rotation.x = THREE.MathUtils.lerp(rightEarRig.base.rotation.x, rEarBaseX, dt * 15);
                    rightEarRig.base.rotation.z = THREE.MathUtils.lerp(rightEarRig.base.rotation.z, rEarBaseZ + earTwitch * 0.5, dt * 15);
                    rightEarRig.mid.rotation.x = THREE.MathUtils.lerp(rightEarRig.mid.rotation.x, rEarMidX, dt * 12);
                    rightEarRig.mid.rotation.z = THREE.MathUtils.lerp(rightEarRig.mid.rotation.z, rEarMidZ + earTwitch * 0.3, dt * 12);

                    // Articulated front paws
                    leftArmRig.shoulder.rotation.x = THREE.MathUtils.lerp(leftArmRig.shoulder.rotation.x, lShRotX, dt * 18);
                    leftArmRig.shoulder.rotation.z = THREE.MathUtils.lerp(leftArmRig.shoulder.rotation.z, lShRotZ, dt * 18);
                    leftArmRig.elbow.rotation.x = THREE.MathUtils.lerp(leftArmRig.elbow.rotation.x, lElbRotX, dt * 18);

                    rightArmRig.shoulder.rotation.x = THREE.MathUtils.lerp(rightArmRig.shoulder.rotation.x, rShRotX, dt * 18);
                    rightArmRig.shoulder.rotation.z = THREE.MathUtils.lerp(rightArmRig.shoulder.rotation.z, rShRotZ, dt * 18);
                    rightArmRig.elbow.rotation.x = THREE.MathUtils.lerp(rightArmRig.elbow.rotation.x, rElbRotX, dt * 18);

                    // Articulated hind legs
                    leftHindRig.hip.rotation.x = THREE.MathUtils.lerp(leftHindRig.hip.rotation.x, lHipRotX, dt * 16);
                    leftHindRig.knee.rotation.x = THREE.MathUtils.lerp(leftHindRig.knee.rotation.x, lKneeRotX, dt * 16);
                    rightHindRig.hip.rotation.x = THREE.MathUtils.lerp(rightHindRig.hip.rotation.x, rHipRotX, dt * 16);
                    rightHindRig.knee.rotation.x = THREE.MathUtils.lerp(rightHindRig.knee.rotation.x, rKneeRotX, dt * 16);

                    // 2-Bone Joyful Wagging Puppy Tail with phase-lag whip!
                    const w1 = Math.sin(tSec * tailWagSpeed) * tailWagAmp;
                    const w2 = Math.sin(tSec * tailWagSpeed - 0.72) * (tailWagAmp * 1.25);
                    tailBasePivot.rotation.z = w1;
                    tailBasePivot.rotation.y = w1 * 0.55;
                    tailTipPivot.rotation.z = w2;
                    tailTipPivot.rotation.y = w2 * 0.45;

                    renderer.render(scene, camera);
                }

                requestAnimationFrame(animate);
            }

            // =========================================================================
            // 6. COZY PUPPY BUTTON STUDIO (NAVIGATION BUTTON BUILDER)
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
                    fieldTarget.placeholder = 'sunny-park or puppy-bed-footer';
                } else if (t === 'callback') {
                    fieldTargetLabel.textContent = 'Registered Callback Name';
                    fieldTarget.placeholder = 'treatParty, scrollTop, or toggleStudio';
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
                    fieldIcon.value = '🐶';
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
                    flashStudioNotice(`Added "${label}"! Click it in the bar to watch Sunny bound over.`);
                }

                closeEditorForm();
                syncAllUI(prevActiveId);
                audio.playHappyBark();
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
                        target: `${icon} ${label} — Added via Cozy Puppy Button Studio!`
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
                    audio.playHappyBark();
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
                a.download = 'sunny-puppy-nav-config.json';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                flashStudioNotice('Downloaded sunny-puppy-nav-config.json!');
                audio.playButtonPop(620);
            });

            copyJsonBtn.addEventListener('click', () => {
                const jsonStr = JSON.stringify(window.NAV_ITEMS, null, 2);
                copyTextSafely(jsonStr);
                const prev = copyJsonLabel.textContent;
                copyJsonLabel.textContent = 'Copied! ✓';
                flashStudioNotice('Copied NAV_ITEMS JSON to clipboard!');
                audio.playHappyBark();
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
                        <span class="w-7 h-7 rounded-lg bg-[#ECEBFA] border-2 border-[#231F42] flex items-center justify-center text-sm shrink-0">${item.icon || '🐶'}</span>
                        <div class="min-w-0">
                            <div class="flex items-center gap-1.5">
                                <span class="text-sm font-bold text-[#231F42] truncate">${escapeHtml(item.label)}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFF2D6] border border-[#231F42]/30 text-[#231F42]">${actionLabels[item.actionType] || 'Panel'}</span>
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
                css: `/* Sunny's Interactive Pill Button Elevation & Puppy-Paw Press Keyframes */
.pill-segment.is-active {
  background: linear-gradient(180deg, #FFFFFF 0%, #ECEBFA 100%);
  transform: translateY(-9px);
  border: 3.5px solid #231F42;
  border-radius: 20px;
  box-shadow: 0 9px 0 -2px #B8B5E8, 0 9px 0 1px #231F42;
}

.pill-segment.is-pressed {
  animation: puppyButtonPress 0.42s cubic-bezier(0.22, 1.45, 0.36, 1);
}

@keyframes puppyButtonPress {
  0%   { transform: translateY(-6px) scale(1, 1); }
  26%  { transform: translateY(7px) scale(1.045, 0.87); }
  58%  { transform: translateY(-13px) scale(0.97, 1.055); }
  82%  { transform: translateY(-7.5px) scale(1.015, 0.985); }
  100% { transform: translateY(-9px) scale(1, 1); }
}`,

                svg: `<!-- Sakuga Lavender Puppy Paw Print & Yellow Alert Wedges SVG -->
<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
  <ellipse cx="12" cy="15.5" rx="4.5" ry="3.6" fill="#C4B8EE" stroke="#231F42" stroke-width="1.8"/>
  <circle cx="6.8" cy="10.2" r="2.1" fill="#C4B8EE" stroke="#231F42" stroke-width="1.6"/>
  <circle cx="12" cy="8.2" r="2.2" fill="#C4B8EE" stroke="#231F42" stroke-width="1.6"/>
  <circle cx="17.2" cy="10.2" r="2.1" fill="#C4B8EE" stroke="#231F42" stroke-width="1.6"/>
</svg>

<svg width="36" height="32" viewBox="0 0 36 32" fill="none">
  <path d="M6 12 L22 4 L25 11 L9 17 Z" fill="#F5D77F" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M9 21 L26 17 L27 24 L10 26 Z" fill="#F5D77F" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
</svg>`,

                three: `// Sunny the Cozy Golden Puppy — Multi-Joint 3D Rig & Parabolic Leap State Machine
// Skeleton: puppyRoot -> pelvisGroup -> spineGroup -> neckPivot -> headGroup
//           + 2-Bone Side-Mounted Floppy Puppy Ears (basePivot -> midPivot)
//           + Unobstructed 3D Eyes + Expressive Eyebrows + Cream Snout & Glossy Nose
//           + Shoulder/Elbow Front Paws + Hip/Knee Hind Legs + 2-Bone Wagging Tail
// States: 'IDLE' | 'SLEEPING' | 'ANTICIPATION' | 'JUMPING' | 'LANDING' | 'CELEBRATE'
// 1. Scroll-Locked DOM Sync & Contact Shadow: syncAnchors() tracks #pillNav every frame
//    and projects a soft lavender contact shadow disc onto the active tab.
// 2. Permanent Golden Coat: Sunny always keeps his warm golden-honey (#E8AF52) coat,
//    creamy-white (#FFF7E8) tummy/muzzle/paws, rosy blush (#FFA8B8), and #231F42 outlines.
// 3. Parabolic Leap & Dashed Trail: Sunny crouches, launches with yellow exclamation wedges,
//    flaps his ears outward in flight while leaving a dashed lavender hop trail, and lands
//    with ear bounce follow-through + paw/sparkle burst.`,

                integration: `// Standalone Integration Using window.NAV_ITEMS (No Builder Required)
// 1. Hide or remove #studioShell if you don't want the live editor UI.
// 2. Register safe JS callbacks on window.SUNNY_NAV_CALLBACKS:
window.SUNNY_NAV_CALLBACKS.openCart = (item) => {
  console.log('Opening cart from:', item.label);
};

// 3. Configure window.NAV_ITEMS with routes, section IDs, or callbacks:
window.NAV_ITEMS = [
  { id: 'home',     label: 'Home',     icon: '🏠', actionType: 'scroll',   target: 'hero' },
  { id: 'projects', label: 'Projects', icon: '🦴', actionType: 'scroll',   target: 'work' },
  { id: 'about',    label: 'About',    icon: '🐶', actionType: 'url',      target: '/about' },
  { id: 'cart',     label: 'Cart',     icon: '🛍️', actionType: 'callback', target: 'openCart' }
];
// Sunny automatically reads every button's getBoundingClientRect() via ResizeObserver!`,

                prompt: `Create a complete, self-contained single-file interactive web application titled "Sunny — The Cozy Puppy Sakuga Navigation Playground" using HTML, CSS, vanilla JavaScript, Tailwind CSS (CDN), Google Fonts (Fredoka, Nunito, JetBrains Mono), and Three.js r128:
- Palette: #FAF9F5 dotted cream paper, #231F42 bold ink outlines, #B8B5E8 extruded shadows, #ECEBFA soft periwinkle, #F5D77F pastel yellow sparkles & alert wedges, and Sunny's permanent golden puppy palette (#E8AF52 golden-honey fur, #FFF7E8 creamy tummy/muzzle/paws, #FFA8B8 rosy cheek blushes, #F4859E happy tongue).
- Fixed Puppy Colors: Sunny must NEVER change coat colors when jumping between tabs.
- Multi-Joint 3D Chibi Puppy Rig ("Sunny"): 4-step MeshToonMaterial + #231F42 BackSide inverted-hull outlines, plump pear torso with cream chest tuft, wide-cheeked head, 2-bone side-mounted floppy ears (drooping at rest, flying outward/upward during leaps, bouncing on landing), unobstructed front-mounted 3D eyes with expressive eyebrows (glossy awake with warm amber glow, joyful upturned happy arcs, blinking, sleepy arcs), cream snout & button nose, 3 mouths with bobbing pink tongue, shoulder/elbow front paws, hip/knee hind legs, and a 2-bone wagging tail.
- Scroll-Locked DOM Anchors, Dashed Lavender Hop Trails & Depth Occlusion: Sync an invisible depthWrite:true / colorWrite:false box to #pillNav and project a grounded lavender contact shadow. Include the collapsible Cozy Puppy Button Studio (1–8 buttons) backed by window.NAV_ITEMS and window.SUNNY_NAV_CALLBACKS, procedural Web Audio puppy boing/yip SFX, and the 5-tab SAKUGA-VFX DOCS drawer.`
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
                audio.playHappyBark();
                setTimeout(() => {
                    copyBtnLabel.textContent = prev;
                }, 1600);
            });

            // =========================================================================
            // 8. INITIALIZE UI & THREE.JS SCENE
            // =========================================================================
            syncAllUI('home');

            if (document.readyState === 'complete') {
                initThreePuppyScene();
            } else {
                window.addEventListener('load', initThreePuppyScene);
            }
        })();