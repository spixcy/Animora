(function () {
            'use strict';

            // =========================================================================
            // 0. CLEAN DEVELOPER CONFIGURATION & SAFE CALLBACK REGISTRY
            // =========================================================================
            const STORAGE_KEY = 'pip_frog_nav_items_v1';
            const MIN_NAV_ITEMS = 1;
            const MAX_NAV_ITEMS = 8;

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
                    icon: '🐸',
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
                home: 'Welcome to Pip\'s lily-pad playground! Click any tab to watch Pip leap across the bar.',
                profile: 'Pip the Chibi Frog • Rank: Sakuga Pond Hopper • Favorite Snack: Starlight Dewdrops ✨',
                settings: 'Customize buttons in Froggy Button Studio below, or toggle procedural pond SFX in the top-right!'
            };

            // Safe developer-registered JS callbacks (zero eval or arbitrary code execution)
            window.PIP_NAV_CALLBACKS = {
                pondParty: (item) => {
                    showDemoPanel(item.icon || '🎉', `${item.label} — Pond Party!`, 'Registered callback "pondParty" triggered a celebratory splash burst!');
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
            // 1. AMBIENT BACKGROUND DECORATION (STARS, BUBBLES & LILY PADS)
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

            const bubblePositions = [
                { x: '12%', y: '34%', size: 16, dur: '6.8s', delay: '0.2s', dx: '9px' },
                { x: '19%', y: '56%', size: 11, dur: '5.9s', delay: '1.3s', dx: '-7px' },
                { x: '84%', y: '36%', size: 15, dur: '7.2s', delay: '0.7s', dx: '-10px' },
                { x: '79%', y: '54%', size: 10, dur: '6.1s', delay: '1.8s', dx: '8px' },
                { x: '31%', y: '14%', size: 12, dur: '6.5s', delay: '0.9s', dx: '6px' },
                { x: '69%', y: '15%', size: 13, dur: '7.0s', delay: '1.5s', dx: '-6px' }
            ];

            bubblePositions.forEach((b) => {
                const el = document.createElement('div');
                el.className = 'ambient-bubble';
                el.style.left = b.x;
                el.style.top = b.y;
                el.style.width = `${b.size}px`;
                el.style.height = `${b.size}px`;
                el.style.setProperty('--dur', b.dur);
                el.style.setProperty('--delay', b.delay);
                el.style.setProperty('--dx', b.dx);
                ambientDecor.appendChild(el);
            });

            const lilyPositions = [
                { x: '9%',  y: '62%', size: 38, rot: '-12deg', dur: '7.6s', delay: '0.4s' },
                { x: '88%', y: '48%', size: 34, rot: '16deg',  dur: '8.2s', delay: '1.2s' }
            ];

            lilyPositions.forEach((lp) => {
                const el = document.createElement('div');
                el.className = 'ambient-lilypad';
                el.style.left = lp.x;
                el.style.top = lp.y;
                el.style.setProperty('--rot', lp.rot);
                el.style.setProperty('--dur', lp.dur);
                el.style.setProperty('--delay', lp.delay);
                el.innerHTML = `
                    <svg width="${lp.size}" height="${Math.round(lp.size * 0.72)}" viewBox="0 0 44 32" fill="none">
                        <path d="M22 4 C33 4, 41 10, 41 17 C41 24, 33 29, 22 29 C11 29, 3 24, 3 17 C3 11, 9 6, 18 4.4 L22 15 L22 4 Z"
                              fill="#9BD69B" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
                        <path d="M22 15 C16 14, 11 16, 8 19" stroke="#231F42" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>
                    </svg>
                `;
                ambientDecor.appendChild(el);
            });

            // =========================================================================
            // 2. PROCEDURAL WEB AUDIO API SOUND ENGINE (FROG & POND SFX)
            // =========================================================================
            class FrogAudio {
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
                playFrogJump() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(240, now);
                    osc.frequency.exponentialRampToValueAtTime(640, now + 0.14);
                    osc.frequency.exponentialRampToValueAtTime(510, now + 0.21);

                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.23);
                }
                playLandingSplash() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;

                    // Gentle landing pop
                    const pop = ctx.createOscillator();
                    const pGain = ctx.createGain();
                    pop.type = 'triangle';
                    pop.frequency.setValueAtTime(310, now);
                    pop.frequency.exponentialRampToValueAtTime(125, now + 0.09);
                    pGain.gain.setValueAtTime(0.13, now);
                    pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
                    pop.connect(pGain);
                    pGain.connect(ctx.destination);
                    pop.start(now);
                    pop.stop(now + 0.11);

                    // Tiny sparkling water droplets
                    [0.02, 0.065].forEach((offset, i) => {
                        const drop = ctx.createOscillator();
                        const dGain = ctx.createGain();
                        drop.type = 'sine';
                        const f0 = i === 0 ? 740 : 980;
                        drop.frequency.setValueAtTime(f0, now + offset);
                        drop.frequency.exponentialRampToValueAtTime(f0 * 1.48, now + offset + 0.065);
                        dGain.gain.setValueAtTime(0.001, now + offset);
                        dGain.gain.linearRampToValueAtTime(0.065, now + offset + 0.012);
                        dGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.075);
                        drop.connect(dGain);
                        dGain.connect(ctx.destination);
                        drop.start(now + offset);
                        drop.stop(now + offset + 0.08);
                    });
                }
                playFrogChirp() {
                    const ctx = this.ensure();
                    if (!ctx) return;
                    const now = ctx.currentTime;
                    const notes = [
                        { start: 0.00, f1: 520, f2: 780, dur: 0.08 },
                        { start: 0.09, f1: 680, f2: 1060, dur: 0.11 }
                    ];
                    notes.forEach((n) => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(n.f1, now + n.start);
                        osc.frequency.exponentialRampToValueAtTime(n.f2, now + n.start + n.dur);
                        gain.gain.setValueAtTime(0.001, now + n.start);
                        gain.gain.linearRampToValueAtTime(0.09, now + n.start + 0.018);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur + 0.02);
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(now + n.start);
                        osc.stop(now + n.start + n.dur + 0.03);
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
                    osc.frequency.exponentialRampToValueAtTime(pitch * 1.45, now + 0.075);
                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.085, now + 0.012);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.10);
                }
            }

            const audio = new FrogAudio();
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
            // 3. 2D SAKUGA FROG VFX PARTICLE SPAWNERS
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

            function spawnTakeoffEffect(screenX, screenY, dirSign = 1) {
                if (prefersReducedMotion) return;
                for (let i = 0; i < 3; i++) {
                    const drop = document.createElement('div');
                    drop.className = 'vfx-droplet';
                    const tx = -dirSign * (18 + i * 12) + (Math.random() * 10 - 5);
                    const ty = -10 - Math.random() * 16;
                    drop.style.left = `${screenX}px`;
                    drop.style.top = `${screenY}px`;
                    drop.style.setProperty('--tx', `${tx.toFixed(1)}px`);
                    drop.style.setProperty('--ty', `${ty.toFixed(1)}px`);
                    drop.style.setProperty('--dur', '0.45s');
                    drop.innerHTML = `
                        <svg width="12" height="14" viewBox="0 0 16 20" fill="none">
                            <path d="M8 2 C8 2, 14 9.5, 14 13.5 C14 16.8, 11.3 19, 8 19 C4.7 19, 2 16.8, 2 13.5 C2 9.5, 8 2, 8 2 Z"
                                  fill="#BCEEFF" stroke="#231F42" stroke-width="2"/>
                        </svg>
                    `;
                    vfxLayer.appendChild(drop);
                    setTimeout(() => drop.remove(), 480);
                }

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

            function spawnSplashAndStars(screenX, screenY, includeHearts = false) {
                const ring = document.createElement('div');
                ring.className = 'splash-ring';
                ring.style.left = `${screenX}px`;
                ring.style.top = `${screenY + 3}px`;
                vfxLayer.appendChild(ring);
                setTimeout(() => ring.remove(), 500);

                if (prefersReducedMotion) return;

                const count = includeHearts ? 10 : 8;
                for (let i = 0; i < count; i++) {
                    const el = document.createElement('div');
                    const isDroplet = !includeHearts && i % 2 === 0;
                    el.className = isDroplet ? 'vfx-droplet' : 'vfx-burst';

                    const spread = -Math.PI * 0.12 - (Math.PI * 0.76 * i) / Math.max(1, count - 1);
                    const dist = 36 + Math.random() * 44;
                    const tx = Math.cos(spread) * dist;
                    const ty = Math.sin(spread) * dist - 6;
                    const rot = `${Math.round(Math.random() * 140 - 70)}deg`;

                    el.style.left = `${screenX}px`;
                    el.style.top = `${screenY}px`;
                    el.style.setProperty('--tx', `${tx.toFixed(1)}px`);
                    el.style.setProperty('--ty', `${ty.toFixed(1)}px`);
                    el.style.setProperty('--rot', rot);
                    el.style.setProperty('--dur', `${(0.50 + Math.random() * 0.22).toFixed(2)}s`);

                    if (includeHearts && i % 2 === 0) {
                        el.innerHTML = `
                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                                <path d="M12 21s-7.5-4.8-9.2-9.2C1.6 8.6 3.7 5.5 6.8 5.5c1.9 0 3.6 1 5.2 2.8 1.6-1.8 3.3-2.8 5.2-2.8 3.1 0 5.2 3.1 4 6.3C19.5 16.2 12 21 12 21z"
                                      fill="#FFB5C2" stroke="#231F42" stroke-width="2" stroke-linejoin="round"/>
                            </svg>
                        `;
                    } else if (isDroplet) {
                        el.innerHTML = `
                            <svg width="14" height="17" viewBox="0 0 16 20" fill="none">
                                <path d="M8 2 C8 2, 14 9.5, 14 13.5 C14 16.8, 11.3 19, 8 19 C4.7 19, 2 16.8, 2 13.5 C2 9.5, 8 2, 8 2 Z"
                                      fill="#BCEEFF" stroke="#231F42" stroke-width="2"/>
                            </svg>
                        `;
                    } else {
                        const starColor = i % 3 === 0 ? '#9BD69B' : '#F5D77F';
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
                demoPanelIcon.textContent = icon || '🐸';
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
                    const registry = window.PIP_NAV_CALLBACKS || {};
                    const fn = registry[target];
                    if (typeof fn === 'function') {
                        fn(item);
                    } else {
                        const available = Object.keys(registry).join(', ');
                        showDemoPanel(item.icon || '⚡', item.label, `Callback "${target || 'none'}" not registered. Try: ${available}`, 'JS Callback');
                    }
                } else {
                    const msg = DEMO_PANEL_CONTENT[target] || target || `Viewing the ${item.label} section inside Pip's navigation playground.`;
                    showDemoPanel(item.icon || '🐸', item.label, msg, 'Internal Panel');
                }
            }

            // =========================================================================
            // 5. THREE.JS r128 PROCEDURAL CHIBI FROG "PIP" & JUMP STATE MACHINE
            // =========================================================================
            const pillNavWrapper = document.getElementById('pillNavWrapper');
            const pillNav = document.getElementById('pillNav');
            const statusText = document.getElementById('statusText');
            const statusDot = document.getElementById('statusDot');

            let activeTabIdx = 0;
            let segmentEls = [];
            let frogController = null;

            function setStatus(text, dotColor = '#9BD69B') {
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
                            if (frogController) {
                                frogController.celebrateOnActive(item.label);
                            }
                        } else {
                            btn.classList.remove('is-tap-press');
                            void btn.offsetWidth;
                            btn.classList.add('is-tap-press');
                            if (frogController) {
                                frogController.jumpToTab(idx);
                            } else {
                                setActiveButtonUI(idx, true);
                            }
                        }
                    });

                    return btn;
                });

                segmentEls.forEach((el) => pillNav.appendChild(el));

                if (frogController) {
                    frogController.syncAnchors(true);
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
                if (frogController) {
                    frogController.syncAnchors(false);
                }
            }

            function initThreeFrogScene() {
                if (typeof THREE === 'undefined') {
                    setStatus('Pip is ready (2D fallback mode)!', '#9BD69B');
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

                // Soft studio cel-shading lights calibrated so mint-green never washes out to white
                const hemiLight = new THREE.HemisphereLight(0xFFFDF8, 0xC9E8C8, 0.78);
                scene.add(hemiLight);

                const keyLight = new THREE.DirectionalLight(0xFFFDF5, 0.36);
                keyLight.position.set(3.2, 5.8, 7.5);
                scene.add(keyLight);

                const rimLight = new THREE.DirectionalLight(0xE8F6E8, 0.20);
                rimLight.position.set(-4.5, 4.0, -5.0);
                scene.add(rimLight);

                // 3-Step Anime Cel-Shading Gradient Map (balanced luminance so green stays rich)
                const gradData = new Uint8Array([
                    196, 214, 196, 255,
                    226, 238, 226, 255,
                    246, 252, 246, 255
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
                // PROCEDURAL sRGB CANVAS TEXTURES FOR PIP THE CHIBI FROG
                // ---------------------------------------------------------------------
                function buildFrogBodyTexture() {
                    const c = document.createElement('canvas');
                    c.width = 512;
                    c.height = 512;
                    const ctx = c.getContext('2d');

                    // Rich mint-green base (#8FD08F -> #9BD69B) with soft sage underside shading (#72B674)
                    const bodyGrad = ctx.createLinearGradient(0, 0, 0, 512);
                    bodyGrad.addColorStop(0.0, '#9BD69B');
                    bodyGrad.addColorStop(0.62, '#8FD08F');
                    bodyGrad.addColorStop(1.0, '#72B674');
                    ctx.fillStyle = bodyGrad;
                    ctx.fillRect(0, 0, 512, 512);

                    // Pale cream-mint belly patch (#E3F5E1) centered on front (+Z -> u = 0.5 -> x = 256)
                    ctx.save();
                    ctx.fillStyle = '#E3F5E1';
                    ctx.beginPath();
                    ctx.ellipse(256, 305, 118, 138, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // Soft subtle belly outline curve
                    ctx.strokeStyle = 'rgba(35, 31, 66, 0.24)';
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.ellipse(256, 305, 118, 138, 0, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.restore();

                    const tex = new THREE.CanvasTexture(c);
                    return applyColorSpace(tex);
                }

                function buildFrogHeadTexture() {
                    const c = document.createElement('canvas');
                    c.width = 512;
                    c.height = 512;
                    const ctx = c.getContext('2d');

                    // Rich mint-green base with soft cel-shaded sage chin tone
                    const headGrad = ctx.createLinearGradient(0, 0, 0, 512);
                    headGrad.addColorStop(0.0, '#9BD69B');
                    headGrad.addColorStop(0.68, '#8FD08F');
                    headGrad.addColorStop(1.0, '#72B674');
                    ctx.fillStyle = headGrad;
                    ctx.fillRect(0, 0, 512, 512);

                    // Subtle pale mint chin highlight centered on front (+Z -> x = 256)
                    ctx.fillStyle = 'rgba(227, 245, 225, 0.62)';
                    ctx.beginPath();
                    ctx.ellipse(256, 355, 86, 40, 0, 0, Math.PI * 2);
                    ctx.fill();

                    const tex = new THREE.CanvasTexture(c);
                    return applyColorSpace(tex);
                }

                // ---------------------------------------------------------------------
                // BUILD COHESIVE HIERARCHICAL 3D CHIBI FROG RIG ("PIP")
                // 100% Unobstructed Front-Mounted 3D Eyes & 6 Facial Expressions
                // ---------------------------------------------------------------------
                const frogRoot = new THREE.Group();
                scene.add(frogRoot);

                // Pivot at bottom of Pip's belly/feet (y = 0 rests flush on top of button)
                const bodyGroup = new THREE.Group();
                frogRoot.add(bodyGroup);

                const mintMat = createToonMat({ color: 0x8FD08F });
                const footMintMat = createToonMat({ color: 0x84C884 });
                const inkBasicMat = createBasicMat(0x231F42);
                const eyeBlackNavyMat = createBasicMat(0x18152E);
                const whiteBasicMat = createBasicMat(0xFFFFFF);
                const aquaGlowMat = createBasicMat(0x7EE0BE);
                const starSparkleMat = createBasicMat(0xFFF6C2);
                const blushMat = createBasicMat(0xFFB5C2);
                const tonguePinkMat = createBasicMat(0xFF9EB3);

                // 1. Chubby Rounded Frog Torso (LatheGeometry with pale belly texture)
                const torsoProfile = [
                    new THREE.Vector2(0.001, 0.00),
                    new THREE.Vector2(0.26,  0.02),
                    new THREE.Vector2(0.45,  0.10),
                    new THREE.Vector2(0.55,  0.24),
                    new THREE.Vector2(0.54,  0.42),
                    new THREE.Vector2(0.46,  0.58),
                    new THREE.Vector2(0.35,  0.70),
                    new THREE.Vector2(0.001, 0.74)
                ];
                const bodyGeo = new THREE.LatheGeometry(torsoProfile, 40);
                // Rotate so UV u=0.5 (pale belly) faces +Z
                bodyGeo.rotateY(-Math.PI / 2);
                bodyGeo.scale(1.06, 1.0, 0.94);

                const bodyMat = createToonMat({ map: buildFrogBodyTexture() });
                const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
                addInkOutline(bodyMesh, 1.045, 1.045, 1.045);
                bodyGroup.add(bodyMesh);

                // 2. Wide Rounded Chibi Frog Head (embedded cleanly into top of torso)
                const headGroup = new THREE.Group();
                headGroup.position.set(0, 0.82, 0.04);
                bodyGroup.add(headGroup);

                const headGeo = new THREE.SphereGeometry(0.57, 48, 36);
                headGeo.rotateY(-Math.PI / 2);

                // Sculpt soft wide frog cheeks and slightly flattened crown
                const posAttr = headGeo.attributes.position;
                for (let i = 0; i < posAttr.count; i++) {
                    let x = posAttr.getX(i);
                    let y = posAttr.getY(i);
                    let z = posAttr.getZ(i);

                    const cheekBoost = y < 0.08 ? 1.0 + 0.11 * Math.max(0, 1.0 - Math.abs(y + 0.12) * 2.2) : 1.0;
                    x *= 1.24 * cheekBoost;
                    y *= 0.86;
                    z *= 0.94;
                    posAttr.setXYZ(i, x, y, z);
                }
                headGeo.computeVertexNormals();

                const headMat = createToonMat({ map: buildFrogHeadTexture() });
                const headMesh = new THREE.Mesh(headGeo, headMat);
                addInkOutline(headMesh, 1.042, 1.045, 1.045);
                headGroup.add(headMesh);

                // Helper: crisp 4-point star sparkle mesh for EXCITED expression
                function createFourPointStarMesh(size = 0.036) {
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

                // Helper: crisp dark-navy curved tube arc for BLINKING, HAPPY & SLEEPING eyes
                function createEyeArcMesh(curvePts, radius = 0.025) {
                    const curve = new THREE.CatmullRomCurve3(curvePts);
                    const geo = new THREE.TubeGeometry(curve, 18, radius, 10, false);
                    return new THREE.Mesh(geo, inkBasicMat);
                }

                // 3. Big Glossy Black-Navy Protruding Eyes (100% Unobstructed in Front of Eye Domes)
                // Dome radius = 0.225 -> front surface is at Z = +0.225; all eye parts sit at Z = 0.224..0.244
                function createProtrudingFrogEye(sideSign) {
                    const eyeSocket = new THREE.Group();
                    eyeSocket.position.set(sideSign * 0.34, 0.43, 0.14);

                    // Protruding mint-green eye dome merged into crown
                    const domeMesh = new THREE.Mesh(new THREE.SphereGeometry(0.225, 30, 24), mintMat);
                    addInkOutline(domeMesh, 1.06, 1.06, 1.06);
                    eyeSocket.add(domeMesh);

                    // --- A) OPEN EYE GROUP (used for 'idle', 'excited', 'surprised') ---
                    const openEyeGroup = new THREE.Group();
                    openEyeGroup.position.set(sideSign * 0.01, 0.005, 0.224);
                    eyeSocket.add(openEyeGroup);

                    // Crisp dark-navy outer ink rim
                    const rimGeo = new THREE.SphereGeometry(0.152, 28, 20);
                    rimGeo.scale(1.0, 1.08, 0.16);
                    const rimMesh = new THREE.Mesh(rimGeo, inkBasicMat);
                    openEyeGroup.add(rimMesh);

                    // Subtle crisp white sclera crescent around edges
                    const scleraGeo = new THREE.SphereGeometry(0.136, 26, 18);
                    scleraGeo.scale(1.0, 1.08, 0.16);
                    const scleraMesh = new THREE.Mesh(scleraGeo, whiteBasicMat);
                    scleraMesh.position.z = 0.004;
                    openEyeGroup.add(scleraMesh);

                    // Pupil/Iris assembly (tracks pointer subtly & scales on 'surprised')
                    const pupilAssembly = new THREE.Group();
                    pupilAssembly.position.z = 0.008;
                    openEyeGroup.add(pupilAssembly);

                    // Big glossy black-navy (#18152E) oval eyeball
                    const irisGeo = new THREE.SphereGeometry(0.126, 26, 18);
                    irisGeo.scale(0.98, 1.08, 0.16);
                    const irisMesh = new THREE.Mesh(irisGeo, eyeBlackNavyMat);
                    pupilAssembly.add(irisMesh);

                    // Mint-aqua (#7EE0BE) lower iris glow crescent
                    const aquaGeo = new THREE.SphereGeometry(0.072, 20, 14);
                    aquaGeo.scale(1.18, 0.64, 0.16);
                    const aquaMesh = new THREE.Mesh(aquaGeo, aquaGlowMat);
                    aquaMesh.position.set(0, -0.052, 0.004);
                    pupilAssembly.add(aquaMesh);

                    // Re-mask center pupil so mint-aqua glow forms a clean crescent
                    const coreGeo = new THREE.SphereGeometry(0.068, 20, 14);
                    coreGeo.scale(1.10, 0.72, 0.16);
                    const coreMesh = new THREE.Mesh(coreGeo, eyeBlackNavyMat);
                    coreMesh.position.set(0, -0.032, 0.006);
                    pupilAssembly.add(coreMesh);

                    // Large primary upper-left white specular highlight
                    const mainSparkleGeo = new THREE.SphereGeometry(0.038, 16, 12);
                    mainSparkleGeo.scale(0.95, 1.15, 0.18);
                    const mainSparkle = new THREE.Mesh(mainSparkleGeo, whiteBasicMat);
                    mainSparkle.position.set(-0.042, 0.046, 0.010);
                    pupilAssembly.add(mainSparkle);

                    // Secondary lower-right white sparkle
                    const subSparkleGeo = new THREE.SphereGeometry(0.018, 12, 10);
                    subSparkleGeo.scale(1.0, 1.0, 0.18);
                    const subSparkle = new THREE.Mesh(subSparkleGeo, whiteBasicMat);
                    subSparkle.position.set(0.044, -0.036, 0.010);
                    pupilAssembly.add(subSparkle);

                    // Golden-white 4-point star sparkle for EXCITED expression
                    const excitedStar = createFourPointStarMesh(0.038);
                    excitedStar.position.set(0.044, 0.042, 0.012);
                    excitedStar.visible = false;
                    pupilAssembly.add(excitedStar);

                    // --- B) BLINKING EYE GROUP (closed eyelid arc ︶) ---
                    const blinkEyeGroup = new THREE.Group();
                    blinkEyeGroup.position.set(sideSign * 0.01, 0.0, 0.228);
                    blinkEyeGroup.visible = false;
                    const blinkArc = createEyeArcMesh([
                        new THREE.Vector3(-0.115,  0.018, 0.00),
                        new THREE.Vector3(-0.045, -0.018, 0.012),
                        new THREE.Vector3( 0.045, -0.018, 0.012),
                        new THREE.Vector3( 0.115,  0.018, 0.00)
                    ], 0.024);
                    blinkEyeGroup.add(blinkArc);
                    eyeSocket.add(blinkEyeGroup);

                    // --- C) HAPPY EYE GROUP (joyful upturned arc ◠) ---
                    const happyEyeGroup = new THREE.Group();
                    happyEyeGroup.position.set(sideSign * 0.01, -0.01, 0.228);
                    happyEyeGroup.visible = false;
                    const happyArc = createEyeArcMesh([
                        new THREE.Vector3(-0.112, -0.025, 0.00),
                        new THREE.Vector3(-0.045,  0.038, 0.012),
                        new THREE.Vector3( 0.045,  0.038, 0.012),
                        new THREE.Vector3( 0.112, -0.025, 0.00)
                    ], 0.025);
                    happyEyeGroup.add(happyArc);
                    eyeSocket.add(happyEyeGroup);

                    // --- D) SLEEPING EYE GROUP (peaceful thick closed arc ︶) ---
                    const sleepEyeGroup = new THREE.Group();
                    sleepEyeGroup.position.set(sideSign * 0.01, -0.005, 0.228);
                    sleepEyeGroup.visible = false;
                    const sleepArc = createEyeArcMesh([
                        new THREE.Vector3(-0.118,  0.026, 0.00),
                        new THREE.Vector3(-0.045, -0.028, 0.012),
                        new THREE.Vector3( 0.045, -0.028, 0.012),
                        new THREE.Vector3( 0.118,  0.026, 0.00)
                    ], 0.026);
                    sleepEyeGroup.add(sleepArc);
                    eyeSocket.add(sleepEyeGroup);

                    return {
                        socket: eyeSocket,
                        openGroup: openEyeGroup,
                        pupilAssembly,
                        excitedStar,
                        blinkGroup: blinkEyeGroup,
                        happyGroup: happyEyeGroup,
                        sleepGroup: sleepEyeGroup
                    };
                }

                const leftEyeRig = createProtrudingFrogEye(-1);
                const rightEyeRig = createProtrudingFrogEye(1);
                headGroup.add(leftEyeRig.socket);
                headGroup.add(rightEyeRig.socket);

                // 4. Crisp 3D Nostrils, Rosy Blush Cheeks & 3 Expressive Mouth Variants
                // Head front surface at face center is Z ~ +0.545
                [-1, 1].forEach((sideSign) => {
                    // Tiny dark-navy nostrils
                    const nostrilGeo = new THREE.SphereGeometry(0.017, 12, 10);
                    nostrilGeo.scale(0.9, 1.2, 0.45);
                    const nostril = new THREE.Mesh(nostrilGeo, inkBasicMat);
                    nostril.position.set(sideSign * 0.068, 0.075, 0.542);
                    headGroup.add(nostril);

                    // Oval blush pink cheeks (#FFB5C2) with cute white shine dashes
                    const blushGeo = new THREE.SphereGeometry(0.115, 20, 14);
                    blushGeo.scale(1.15, 0.62, 0.18);
                    const blush = new THREE.Mesh(blushGeo, blushMat);
                    blush.position.set(sideSign * 0.37, -0.055, 0.492);
                    blush.rotation.y = sideSign * 0.34;
                    blush.rotation.z = -sideSign * 0.08;
                    headGroup.add(blush);

                    // Two tiny white shine dashes inside each blush cheek
                    [-0.024, 0.024].forEach((dx) => {
                        const dashGeo = new THREE.SphereGeometry(0.013, 10, 8);
                        dashGeo.scale(0.65, 1.65, 0.25);
                        const dash = new THREE.Mesh(dashGeo, whiteBasicMat);
                        dash.position.set(dx, 0.0, 0.022);
                        dash.rotation.z = -0.32;
                        blush.add(dash);
                    });
                });

                // Mouth Group mounted cleanly at front of face
                const mouthGroup = new THREE.Group();
                mouthGroup.position.set(0, -0.035, 0.544);
                headGroup.add(mouthGroup);

                // Mouth A: Classic cute curved smile (for idle, blinking, sleeping)
                const smileMouth = createEyeArcMesh([
                    new THREE.Vector3(-0.125,  0.025, -0.014),
                    new THREE.Vector3(-0.055, -0.025,  0.004),
                    new THREE.Vector3( 0.055, -0.025,  0.004),
                    new THREE.Vector3( 0.125,  0.025, -0.014)
                ], 0.018);
                mouthGroup.add(smileMouth);

                // Mouth B: Wide joyful open 'D' smile with pink tongue (for excited & happy)
                const openHappyMouth = new THREE.Group();
                openHappyMouth.visible = false;
                const dShape = new THREE.Shape();
                dShape.moveTo(-0.12, 0.02);
                dShape.lineTo(0.12, 0.02);
                dShape.absarc(0, 0.02, 0.12, 0, -Math.PI, true);
                dShape.closePath();

                const dRimMesh = new THREE.Mesh(new THREE.ShapeGeometry(dShape), inkBasicMat);
                dRimMesh.scale.set(1.16, 1.16, 1);
                openHappyMouth.add(dRimMesh);

                const tongueGeo = new THREE.SphereGeometry(0.068, 16, 12);
                tongueGeo.scale(1.15, 0.72, 0.22);
                const tongueMesh = new THREE.Mesh(tongueGeo, blushMat);
                tongueMesh.position.set(0, -0.042, 0.004);
                openHappyMouth.add(tongueMesh);
                mouthGroup.add(openHappyMouth);

                // Mouth C: Cute small oval 'o' mouth (for surprised expression)
                const surprisedMouth = new THREE.Group();
                surprisedMouth.visible = false;

                const oRimGeo = new THREE.SphereGeometry(0.044, 18, 14);
                oRimGeo.scale(0.88, 1.15, 0.22);
                const oRimMesh = new THREE.Mesh(oRimGeo, inkBasicMat);
                surprisedMouth.add(oRimMesh);

                const oInnerGeo = new THREE.SphereGeometry(0.027, 16, 12);
                oInnerGeo.scale(0.85, 1.10, 0.22);
                const oInnerMesh = new THREE.Mesh(oInnerGeo, tonguePinkMat);
                oInnerMesh.position.z = 0.005;
                surprisedMouth.add(oInnerMesh);
                mouthGroup.add(surprisedMouth);

                // 5. Articulated Frog Arms with Rounded Shoulder Pivots (Left & Right)
                const armGeo = createSmoothCapsule(0.09, 0.21, 10, 18);
                const shoulderJointGeo = new THREE.SphereGeometry(0.105, 14, 12);

                function createFrogArm(sideSign) {
                    const pivot = new THREE.Group();
                    pivot.position.set(sideSign * 0.43, 0.43, 0.22);

                    // Rounded shoulder joint cap so waving & jumping never expose a seam
                    const shoulderCap = new THREE.Mesh(shoulderJointGeo, footMintMat);
                    addInkOutline(shoulderCap, 1.09, 1.09, 1.09);
                    pivot.add(shoulderCap);

                    const armMesh = new THREE.Mesh(armGeo, footMintMat);
                    armMesh.position.set(sideSign * 0.03, -0.12, 0.04);
                    armMesh.rotation.z = -sideSign * 0.22;
                    addInkOutline(armMesh, 1.10, 1.08, 1.10);
                    pivot.add(armMesh);

                    // Three tiny rounded frog fingertips
                    [-0.042, 0, 0.042].forEach((fx, i) => {
                        const finger = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), footMintMat);
                        finger.position.set(sideSign * 0.048 + fx, -0.24 - (i === 1 ? 0.014 : 0), 0.068);
                        addInkOutline(finger, 1.14, 1.14, 1.14);
                        pivot.add(finger);
                    });

                    return pivot;
                }

                const leftArm = createFrogArm(-1);
                const rightArm = createFrogArm(1);
                bodyGroup.add(leftArm);
                bodyGroup.add(rightArm);

                // 6. Articulated Frog Legs + Hip/Ankle Joints + Short Webbed Feet (Left & Right)
                const thighGeo = createSmoothCapsule(0.128, 0.19, 10, 20);
                const hipJointGeo = new THREE.SphereGeometry(0.135, 16, 14);
                const ankleJointGeo = new THREE.SphereGeometry(0.075, 12, 10);

                function createWebbedFoot() {
                    const footGroup = new THREE.Group();

                    // Flat rounded webbed paddle shape anchored at ankle origin (0, 0, 0)
                    const shape = new THREE.Shape();
                    shape.moveTo(0, -0.03);
                    shape.quadraticCurveTo(-0.14, 0.04, -0.16, 0.18);
                    shape.quadraticCurveTo(-0.10, 0.23, -0.065, 0.17);
                    shape.quadraticCurveTo(-0.028, 0.25, 0.0, 0.25);
                    shape.quadraticCurveTo(0.028, 0.25, 0.065, 0.17);
                    shape.quadraticCurveTo(0.10, 0.23, 0.16, 0.18);
                    shape.quadraticCurveTo(0.14, 0.04, 0, -0.03);

                    const footGeo = new THREE.ExtrudeGeometry(shape, {
                        depth: 0.038,
                        bevelEnabled: true,
                        bevelSegments: 3,
                        steps: 1,
                        bevelSize: 0.02,
                        bevelThickness: 0.02
                    });
                    footGeo.rotateX(Math.PI / 2);

                    const footMesh = new THREE.Mesh(footGeo, footMintMat);
                    addInkOutline(footMesh, 1.09, 1.15, 1.09);
                    footGroup.add(footMesh);
                    return footGroup;
                }

                function createFrogLeg(sideSign) {
                    const hipPivot = new THREE.Group();
                    hipPivot.position.set(sideSign * 0.40, 0.18, 0.04);

                    // Rounded hip joint ball so leg trails & presses stay seamlessly attached
                    const hipBall = new THREE.Mesh(hipJointGeo, footMintMat);
                    addInkOutline(hipBall, 1.08, 1.08, 1.08);
                    hipPivot.add(hipBall);

                    const thighMesh = new THREE.Mesh(thighGeo, footMintMat);
                    thighMesh.position.set(sideSign * 0.035, -0.06, 0.04);
                    thighMesh.rotation.set(0.55, 0, -sideSign * 0.26);
                    addInkOutline(thighMesh, 1.08, 1.07, 1.08);
                    hipPivot.add(thighMesh);

                    const footPivot = new THREE.Group();
                    footPivot.position.set(sideSign * 0.055, -0.15, 0.11);
                    footPivot.rotation.y = sideSign * 0.22;

                    const ankleBall = new THREE.Mesh(ankleJointGeo, footMintMat);
                    ankleBall.position.set(0, 0.015, 0.01);
                    addInkOutline(ankleBall, 1.12, 1.12, 1.12);
                    footPivot.add(ankleBall);

                    const webbedFoot = createWebbedFoot();
                    footPivot.add(webbedFoot);
                    hipPivot.add(footPivot);

                    return { hip: hipPivot, foot: footPivot };
                }

                const leftLegRig = createFrogLeg(-1);
                const rightLegRig = createFrogLeg(1);
                bodyGroup.add(leftLegRig.hip);
                bodyGroup.add(rightLegRig.hip);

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
                // SCREEN-TO-WORLD PROJECTION & DYNAMIC DOM ANCHOR SYNC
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
                let frogBaseScale = 0.44;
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
                    // Compact pocket-sized chibi frog scale (roughly ~30% smaller & cleanly proportioned)
                    frogBaseScale = THREE.MathUtils.clamp(worldW * 0.112 * densityFactor, 0.34, 0.52);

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
                // CLEAN FINITE STATE MACHINE FOR PIP THE FROG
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
                let jumpImpactTriggered = false;

                let idleDuration = 0;
                let blinkTimer = 2.6;
                let microHopCooldown = 3.2;
                let zzzTimer = 0;

                const pointerNDC = { x: 0, y: 0 };
                window.addEventListener('pointermove', (e) => {
                    pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
                    pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
                });

                function setExpression(expr) {
                    if (currentExpression === expr) return;
                    currentExpression = expr;

                    const isOpen = (expr === 'idle' || expr === 'excited' || expr === 'surprised');
                    const isBlink = (expr === 'blinking');
                    const isHappy = (expr === 'happy');
                    const isSleep = (expr === 'sleeping');

                    [leftEyeRig, rightEyeRig].forEach((rig) => {
                        rig.openGroup.visible = isOpen;
                        rig.blinkGroup.visible = isBlink;
                        rig.happyGroup.visible = isHappy;
                        rig.sleepGroup.visible = isSleep;
                        rig.excitedStar.visible = (expr === 'excited');

                        // Focused pupil scale on surprised takeoff
                        const pScale = expr === 'surprised' ? 0.84 : (expr === 'excited' ? 1.06 : 1.0);
                        rig.pupilAssembly.scale.set(pScale, pScale, 1.0);
                    });

                    smileMouth.visible = (expr === 'idle' || expr === 'blinking' || expr === 'sleeping');
                    openHappyMouth.visible = (expr === 'excited' || expr === 'happy');
                    surprisedMouth.visible = (expr === 'surprised');
                }

                // Initialize default wide-awake 'idle' expression immediately so Pip greets the user
                setExpression('idle');

                function enterState(nextState) {
                    state = nextState;
                    stateTime = 0;
                    startPos.copy(curPos);
                    jumpImpactTriggered = false;
                }

                function jumpToTab(nextIdx) {
                    if (nextIdx < 0 || nextIdx >= tabAnchors.length) return;
                    targetTabIdx = nextIdx;
                    idleDuration = 0;

                    const targetLabel = window.NAV_ITEMS[nextIdx]?.label || 'Tab';
                    setExpression('surprised');
                    audio.playFrogJump();
                    setStatus(`Pip spotted ${targetLabel} and is leaping over! 🐸`, '#9BD69B');

                    if (prefersReducedMotion) {
                        setActiveButtonUI(nextIdx, true);
                        const dest = tabAnchors[nextIdx];
                        curPos.set(dest.x, dest.topY - 0.02, 0.10);
                        spawnSplashAndStars(dest.screenX, dest.screenTopY + 6, false);
                        audio.playLandingSplash();
                        setStatus(`Pip hopped to ${targetLabel}!`, '#9BD69B');
                        enterState('IDLE');
                        return;
                    }

                    if (state === 'JUMPING' || state === 'ANTICIPATION') {
                        jumpStartPos.copy(curPos);
                        jumpDipBehind = Math.abs(tabAnchors[nextIdx].x - curPos.x) > 1.35;
                        setExpression('excited');
                        enterState('JUMPING');
                    } else {
                        enterState('ANTICIPATION');
                    }
                }

                function celebrateOnActive(label) {
                    idleDuration = 0;
                    setExpression('happy');
                    audio.playFrogChirp();
                    setStatus(`Pip is cheering on ${label}! Ribbit! ✨`, '#FFB5C2');

                    const anchor = tabAnchors[activeTabIdx];
                    if (anchor) {
                        spawnSplashAndStars(anchor.screenX, anchor.screenTopY + 4, true);
                    }
                    if (!prefersReducedMotion) {
                        enterState('CELEBRATE');
                    }
                }

                frogController = {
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
                    frogRoot.position.copy(curPos);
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
                // MAIN 60FPS ANIMATION LOOP
                // ---------------------------------------------------------------------
                let lastTime = performance.now();

                function animate(now) {
                    requestAnimationFrame(animate);
                    const dt = Math.min((now - lastTime) * 0.001, 0.05);
                    lastTime = now;
                    stateTime += dt;
                    const tSec = now * 0.001;

                    // Default per-frame scale and joint rotation targets
                    let sx = 1.0, sy = 1.0, sz = 1.0;
                    let bodyRotX = 0, bodyRotY = 0, bodyRotZ = 0;
                    let headRotX = 0, headRotY = 0, headRotZ = 0;
                    let lArmRotX = 0, lArmRotZ = 0, rArmRotX = 0, rArmRotZ = 0;
                    let lHipRotX = 0, rHipRotX = 0, lFootRotX = 0, rFootRotX = 0;

                    // Sync live DOM button rects every frame so scrolling never detaches Pip
                    syncAnchors(false);
                    const safeActiveIdx = Math.min(activeTabIdx, Math.max(0, tabAnchors.length - 1));
                    const activeAnchor = tabAnchors[safeActiveIdx] || { x: 0, topY: 0, bottomY: -1, screenX: window.innerWidth * 0.5, screenTopY: window.innerHeight * 0.4 };
                    const perchY = activeAnchor.topY - 0.03;

                    if (state === 'IDLE') {
                        idleDuration += dt;
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 12);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, perchY, dt * 12);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.08, dt * 12);

                        // Gentle frog breathing & belly pulse
                        const breath = Math.sin(tSec * 2.6);
                        sx = 1.02 + breath * 0.028;
                        sy = 0.98 - breath * 0.024;
                        sz = 1.02 + breath * 0.02;

                        // Subtle head tilt & dangling feet rhythm
                        headRotZ = Math.sin(tSec * 1.4) * 0.04;
                        lFootRotX = Math.sin(tSec * 3.1) * 0.12;
                        rFootRotX = Math.sin(tSec * 3.1 + 1.1) * 0.12;

                        // Occasional tiny happy micro-bounce while sitting
                        microHopCooldown -= dt;
                        if (!prefersReducedMotion && microHopCooldown <= 0 && microHopCooldown > -0.32) {
                            const hp = -microHopCooldown / 0.32;
                            const hopArc = Math.sin(hp * Math.PI);
                            curPos.y = perchY + hopArc * 0.16 * frogBaseScale;
                            sy = 1.0 + hopArc * 0.10;
                            sx = 1.0 - hopArc * 0.06;
                        } else if (microHopCooldown <= -0.32) {
                            microHopCooldown = 3.6 + Math.random() * 2.4;
                        }

                        // Natural blinking every few seconds
                        blinkTimer -= dt;
                        if (blinkTimer <= 0) {
                            setExpression('blinking');
                            if (blinkTimer <= -0.14) {
                                setExpression('idle');
                                blinkTimer = 2.6 + Math.random() * 2.2;
                            }
                        } else {
                            setExpression('idle');
                        }

                        // Drift into a cozy nap after ~4.5 seconds of peaceful resting on the active tab
                        if (idleDuration > 4.5) {
                            const btnLabel = window.NAV_ITEMS[safeActiveIdx]?.label || 'Home';
                            setStatus(`Pip is napping peacefully on ${btnLabel}… zZz`, '#87C7C5');
                            zzzTimer = 0.35;
                            enterState('SLEEPING');
                        }
                    } else if (state === 'SLEEPING') {
                        setExpression('sleeping');
                        curPos.x = THREE.MathUtils.lerp(curPos.x, activeAnchor.x, dt * 10);
                        curPos.y = THREE.MathUtils.lerp(curPos.y, perchY, dt * 10);
                        curPos.z = THREE.MathUtils.lerp(curPos.z, 0.08, dt * 10);

                        const breath = Math.sin(tSec * 1.9);
                        sx = 1.05 + breath * 0.032;
                        sy = 0.93 - breath * 0.028;
                        headRotX = 0.12 + breath * 0.025;
                        headRotZ = Math.sin(tSec * 1.0) * 0.04;

                        zzzTimer += dt;
                        if (zzzTimer > 1.45) {
                            zzzTimer = 0;
                            const scr = worldToScreen(new THREE.Vector3(
                                curPos.x + 0.42 * frogBaseScale,
                                curPos.y + 1.18 * frogBaseScale,
                                curPos.z
                            ));
                            spawnZzz(scr.x, scr.y);
                        }
                    } else if (state === 'ANTICIPATION') {
                        // 1-4: Pip notices click, eyes widen/excite, crouches & compresses body
                        const dur = 0.16;
                        const p = Math.min(stateTime / dur, 1);
                        const crouch = Math.sin(p * Math.PI * 0.72);

                        setExpression(p < 0.45 ? 'surprised' : 'excited');
                        curPos.x = activeAnchor.x;
                        curPos.y = perchY - crouch * 0.09 * frogBaseScale;
                        curPos.z = 0.08;

                        // Squash down to coil spring energy
                        sy = 1.0 - crouch * 0.26;
                        sx = 1.0 + crouch * 0.22;
                        sz = 1.0 + crouch * 0.18;
                        bodyRotX = 0.16 * crouch;
                        lArmRotX = -0.35 * crouch;
                        rArmRotX = -0.35 * crouch;

                        if (p >= 1) {
                            jumpStartPos.copy(curPos);
                            const dest = tabAnchors[targetTabIdx] || activeAnchor;
                            // Dip behind bar on longer hops for authentic depth-occlusion playfulness
                            jumpDipBehind = Math.abs(dest.x - jumpStartPos.x) > 1.25;
                            const dirSign = dest.x >= jumpStartPos.x ? 1 : -1;
                            spawnTakeoffEffect(activeAnchor.screenX, activeAnchor.screenTopY + 4, dirSign);
                            enterState('JUMPING');
                        }
                    } else if (state === 'JUMPING') {
                        // 5-8: Parabolic 3D jump arc with stretched hind legs & depth occlusion
                        const dest = tabAnchors[targetTabIdx] || activeAnchor;
                        const dx = dest.x - jumpStartPos.x;
                        const dist = Math.abs(dx);
                        const dur = THREE.MathUtils.clamp(0.42 + dist * 0.045, 0.42, 0.62);
                        const p = Math.min(stateTime / dur, 1);
                        const horizEase = easeInOutQuad(p);

                        setExpression('excited');

                        curPos.x = THREE.MathUtils.lerp(jumpStartPos.x, dest.x, horizEase);

                        // Parabolic vertical arc
                        const arcHeight = THREE.MathUtils.clamp(0.95 + dist * 0.22, 0.95, 1.55) * frogBaseScale;
                        const baseLineY = THREE.MathUtils.lerp(jumpStartPos.y, dest.topY - 0.03, horizEase);
                        const arc = Math.sin(p * Math.PI);

                        if (jumpDipBehind) {
                            // Arc cleanly behind the depth-occluded pill bar at apex & re-emerge over target!
                            const zDip = Math.sin(p * Math.PI);
                            curPos.z = 0.08 - zDip * 0.96;
                            curPos.y = baseLineY + arc * (arcHeight * 0.68) - Math.sin(p * Math.PI) * 0.24 * frogBaseScale;
                        } else {
                            curPos.z = 0.08 + arc * 0.14;
                            curPos.y = baseLineY + arc * arcHeight;
                        }

                        // Mid-air stretch & forward pitch
                        const dirSign = dx >= 0 ? 1 : -1;
                        sy = 1.0 + arc * 0.26;
                        sx = 1.0 - arc * 0.15;
                        sz = 1.0 - arc * 0.12;
                        bodyRotX = (0.45 - p) * 0.55;
                        bodyRotZ = -dirSign * arc * 0.16;
                        bodyRotY = dirSign * arc * 0.24;

                        // Arms reach forward; legs trail behind in classic frog leap pose!
                        lArmRotX = -1.15 * arc;
                        rArmRotX = -1.15 * arc;
                        lHipRotX = 0.85 * arc;
                        rHipRotX = 0.85 * arc;
                        lFootRotX = 0.65 * arc;
                        rFootRotX = 0.65 * arc;

                        if (p >= 1) {
                            // 9-10: Impact on target button!
                            setActiveButtonUI(targetTabIdx, true);
                            audio.playLandingSplash();

                            const landedItem = window.NAV_ITEMS[targetTabIdx];
                            setStatus(`Pip landed on ${landedItem ? landedItem.label : 'Tab'}! Splash! 💧`, '#9BD69B');

                            const updatedAnchor = tabAnchors[targetTabIdx] || dest;
                            spawnSplashAndStars(updatedAnchor.screenX, updatedAnchor.screenTopY + 5, false);
                            enterState('LANDING');
                        }
                    } else if (state === 'LANDING') {
                        // Satisfying squash-and-stretch landing + one little webbed foot presses button!
                        const dur = 0.34;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;

                        setExpression(p < 0.68 ? 'happy' : 'idle');

                        curPos.x = dest.x;
                        curPos.z = 0.08;

                        if (p < 0.48) {
                            // Primary impact squash & foot press
                            const k = p / 0.48;
                            const sq = Math.sin(k * Math.PI);
                            curPos.y = (dest.topY - 0.03) - sq * 0.08 * frogBaseScale;
                            sy = 1.0 - sq * 0.28;
                            sx = 1.0 + sq * 0.25;
                            sz = 1.0 + sq * 0.20;
                            // Right webbed foot presses downward onto the button!
                            rHipRotX = -0.35 * sq;
                            rFootRotX = -0.45 * sq;
                        } else {
                            // Tiny recovery bounce
                            const k = (p - 0.48) / 0.52;
                            const bounce = Math.sin(k * Math.PI);
                            curPos.y = (dest.topY - 0.03) + bounce * 0.14 * frogBaseScale;
                            sy = 1.0 + bounce * 0.10;
                            sx = 1.0 - bounce * 0.07;
                        }

                        if (p >= 1) {
                            enterState('IDLE');
                        }
                    } else if (state === 'CELEBRATE') {
                        // Clicking active button: celebratory hop, one-arm wave & happy blink!
                        const dur = 0.78;
                        const p = Math.min(stateTime / dur, 1);
                        const dest = tabAnchors[activeTabIdx] || activeAnchor;

                        setExpression('happy');

                        curPos.x = dest.x;
                        curPos.z = 0.08;

                        if (p < 0.72) {
                            const k = p / 0.72;
                            const arc = Math.sin(k * Math.PI);
                            curPos.y = (dest.topY - 0.03) + arc * 0.62 * frogBaseScale;
                            sy = 1.0 + arc * 0.18;
                            sx = 1.0 - arc * 0.11;
                            bodyRotZ = Math.sin(k * Math.PI * 2) * 0.12;

                            // Enthusiastic right-arm wave!
                            rArmRotX = -2.1 + Math.sin(tSec * 28) * 0.35;
                            rArmRotZ = -0.32;
                            lArmRotX = -0.45;
                            lHipRotX = 0.35 * arc;
                            rHipRotX = 0.35 * arc;
                        } else {
                            const landK = (p - 0.72) / 0.28;
                            const sq = Math.sin(landK * Math.PI);
                            curPos.y = dest.topY - 0.03;
                            sy = 1.0 - sq * 0.20;
                            sx = 1.0 + sq * 0.17;
                        }

                        if (p >= 1) {
                            const btnLabel = window.NAV_ITEMS[activeTabIdx]?.label || 'Home';
                            setStatus(`Pip is chilling on ${btnLabel}… ribbit!`, '#9BD69B');
                            enterState('IDLE');
                        }
                    }

                    // Gentle cursor look-at when awake (both head and pupils track smoothly)
                    const lookX = state !== 'SLEEPING' ? THREE.MathUtils.clamp(pointerNDC.x * 0.38, -0.42, 0.42) : 0;
                    const lookY = state !== 'SLEEPING' ? THREE.MathUtils.clamp(-pointerNDC.y * 0.22, -0.22, 0.22) : 0;
                    headRotY += lookX;
                    headRotX += lookY;

                    const pupilOffsetX = THREE.MathUtils.clamp(pointerNDC.x * 0.016, -0.018, 0.018);
                    const pupilOffsetY = THREE.MathUtils.clamp(pointerNDC.y * 0.014, -0.016, 0.016);
                    leftEyeRig.pupilAssembly.position.x = THREE.MathUtils.lerp(leftEyeRig.pupilAssembly.position.x, pupilOffsetX, dt * 16);
                    leftEyeRig.pupilAssembly.position.y = THREE.MathUtils.lerp(leftEyeRig.pupilAssembly.position.y, pupilOffsetY, dt * 16);
                    rightEyeRig.pupilAssembly.position.x = THREE.MathUtils.lerp(rightEyeRig.pupilAssembly.position.x, pupilOffsetX, dt * 16);
                    rightEyeRig.pupilAssembly.position.y = THREE.MathUtils.lerp(rightEyeRig.pupilAssembly.position.y, pupilOffsetY, dt * 16);

                    // Apply hierarchical transforms cleanly
                    frogRoot.position.copy(curPos);
                    frogRoot.scale.set(frogBaseScale * sx, frogBaseScale * sy, frogBaseScale * sz);

                    bodyGroup.rotation.set(bodyRotX, bodyRotY, bodyRotZ);
                    headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, headRotX, dt * 15);
                    headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, headRotY, dt * 15);
                    headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, headRotZ, dt * 15);

                    leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, lArmRotX, dt * 18);
                    leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, lArmRotZ, dt * 18);
                    rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, rArmRotX, dt * 18);
                    rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, rArmRotZ, dt * 18);

                    leftLegRig.hip.rotation.x = THREE.MathUtils.lerp(leftLegRig.hip.rotation.x, lHipRotX, dt * 16);
                    rightLegRig.hip.rotation.x = THREE.MathUtils.lerp(rightLegRig.hip.rotation.x, rHipRotX, dt * 16);
                    leftLegRig.foot.rotation.x = THREE.MathUtils.lerp(leftLegRig.foot.rotation.x, lFootRotX, dt * 16);
                    rightLegRig.foot.rotation.x = THREE.MathUtils.lerp(rightLegRig.foot.rotation.x, rFootRotX, dt * 16);

                    renderer.render(scene, camera);
                }

                requestAnimationFrame(animate);
            }

            // =========================================================================
            // 6. FROGGY BUTTON STUDIO (NAVIGATION BUTTON BUILDER)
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
                    fieldTarget.placeholder = 'pond-overview or lily-pad-footer';
                } else if (t === 'callback') {
                    fieldTargetLabel.textContent = 'Registered Callback Name';
                    fieldTarget.placeholder = 'pondParty, scrollTop, or toggleStudio';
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
                    fieldIcon.value = '🐸';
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
                    flashStudioNotice(`Added "${label}"! Click it in the bar to make Pip jump there.`);
                }

                closeEditorForm();
                syncAllUI(prevActiveId);
                audio.playFrogChirp();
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
                        target: `${icon} ${label} — Added via Froggy Button Studio!`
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
                    audio.playFrogChirp();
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
                a.download = 'pip-nav-config.json';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                flashStudioNotice('Downloaded pip-nav-config.json!');
                audio.playButtonPop(620);
            });

            copyJsonBtn.addEventListener('click', () => {
                const jsonStr = JSON.stringify(window.NAV_ITEMS, null, 2);
                copyTextSafely(jsonStr);
                const prev = copyJsonLabel.textContent;
                copyJsonLabel.textContent = 'Copied! ✓';
                flashStudioNotice('Copied NAV_ITEMS JSON to clipboard!');
                audio.playFrogChirp();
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
                        <span class="w-7 h-7 rounded-lg bg-[#ECEBFA] border-2 border-[#231F42] flex items-center justify-center text-sm shrink-0">${item.icon || '🐸'}</span>
                        <div class="min-w-0">
                            <div class="flex items-center gap-1.5">
                                <span class="text-sm font-bold text-[#231F42] truncate">${escapeHtml(item.label)}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#DFF2DC] border border-[#231F42]/30 text-[#231F42]">${actionLabels[item.actionType] || 'Panel'}</span>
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
                css: `/* Pip's Interactive Pill Button Elevation & Frog-Foot Press Keyframes */
.pill-segment.is-active {
  background: linear-gradient(180deg, #FFFFFF 0%, #ECEBFA 100%);
  transform: translateY(-9px);
  border: 3.5px solid #231F42;
  border-radius: 20px;
  box-shadow: 0 9px 0 -2px #B8B5E8, 0 9px 0 1px #231F42;
}

.pill-segment.is-pressed {
  animation: frogButtonPress 0.42s cubic-bezier(0.22, 1.45, 0.36, 1);
}

@keyframes frogButtonPress {
  0%   { transform: translateY(-6px) scale(1, 1); }
  26%  { transform: translateY(7px) scale(1.045, 0.87); }
  58%  { transform: translateY(-13px) scale(0.97, 1.055); }
  82%  { transform: translateY(-7.5px) scale(1.015, 0.985); }
  100% { transform: translateY(-9px) scale(1, 1); }
}`,

                svg: `<!-- Sakuga Pond Splash Droplet, Lily Pad & 4-Point Sparkle SVG -->
<svg width="16" height="20" viewBox="0 0 16 20" fill="none">
  <path d="M8 2 C8 2, 14 9.5, 14 13.5 C14 16.8, 11.3 19, 8 19
           C4.7 19, 2 16.8, 2 13.5 C2 9.5, 8 2, 8 2 Z"
        fill="#BCEEFF" stroke="#231F42" stroke-width="2"/>
</svg>

<svg width="44" height="32" viewBox="0 0 44 32" fill="none">
  <path d="M22 4 C33 4, 41 10, 41 17 C41 24, 33 29, 22 29
           C11 29, 3 24, 3 17 C3 11, 9 6, 18 4.4 L22 15 L22 4 Z"
        fill="#9BD69B" stroke="#231F42" stroke-width="2.2" stroke-linejoin="round"/>
</svg>`,

                three: `// Pip the Chibi Frog — State Machine & Parabolic Jump Choreography
// States: 'IDLE' | 'SLEEPING' | 'ANTICIPATE' | 'JUMP_ARC' | 'LAND_IMPACT' | 'CELEBRATE'
// 1. ANTICIPATE: Pip widens eyes ('surprised' -> 'excited') and crouches down.
// 2. JUMP_ARC: Parabolic 3D arc to dynamic DOM rect center; long jumps dip behind
//    the invisible depth-occluding box (colorWrite: false, depthWrite: true).
// 3. LAND_IMPACT: Squash-and-stretch impact + webbed foot presses active button down,
//    spawning mint splash ring, water droplets, 4-point stars, and Web Audio pop.`,

                integration: `// Standalone Integration Using window.NAV_ITEMS (No Builder Required)
// 1. Hide or remove #studioShell if you don't want the live editor UI.
// 2. Register safe JS callbacks on window.PIP_NAV_CALLBACKS:
window.PIP_NAV_CALLBACKS.openCart = (item) => {
  console.log('Opening cart from:', item.label);
};

// 3. Configure window.NAV_ITEMS with routes, section IDs, or callbacks:
window.NAV_ITEMS = [
  { id: 'home',     label: 'Home',     icon: '🏠', actionType: 'scroll',   target: 'hero' },
  { id: 'projects', label: 'Projects', icon: '🪷', actionType: 'scroll',   target: 'work' },
  { id: 'about',    label: 'About',    icon: '🐸', actionType: 'url',      target: '/about' },
  { id: 'cart',     label: 'Cart',     icon: '🛍️', actionType: 'callback', target: 'openCart' }
];
// Pip automatically reads every button's getBoundingClientRect() via ResizeObserver!`,

                prompt: `Create a complete, self-contained single-file interactive web application titled "Pip — The Frog Sakuga Navigation Playground" using HTML, CSS, vanilla JavaScript, Tailwind CSS (CDN), Google Fonts (Fredoka, Nunito, JetBrains Mono), and Three.js r128:
- Palette: #FAF9F5 dotted cream paper, #231F42 bold ink outlines, #B8B5E8 extruded shadows, #ECEBFA soft periwinkle, #9BD69B mint green, #DFF2DC pale belly green, #F5D77F pastel yellow, #FFB5C2 blush pink.
- Procedural 3D Chibi Frog ("Pip"): Cel-shaded 3-step MeshToonMaterial with direct r128 hex colors (no convertSRGBToLinear) + #231F42 BackSide inverted-hull outlines, rounded mint torso with pale green belly, protruding eye domes with 3 mutually exclusive 3D eye groups (glossy open eyes with aqua crescent & dual white sparkles, "^ ^" blink/happy eyes, and "u u" sleep eyes), nostrils, blush cheeks, 3 mouth variants, arms, legs, and 3-toed webbed feet.
- Dynamic DOM Anchors & Depth Occlusion: Sync an invisible depthWrite:true / colorWrite:false box to #pillNav and calculate landing centers dynamically for 1–8 buttons. Include the collapsible Froggy Button Studio backed by window.NAV_ITEMS and window.PIP_NAV_CALLBACKS, procedural Web Audio pond SFX, and the 5-tab SAKUGA-VFX DOCS drawer.`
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
                audio.playFrogChirp();
                setTimeout(() => {
                    copyBtnLabel.textContent = prev;
                }, 1600);
            });

            // =========================================================================
            // 8. INITIALIZE UI & THREE.JS SCENE
            // =========================================================================
            syncAllUI('home');

            if (document.readyState === 'complete') {
                initThreeFrogScene();
            } else {
                window.addEventListener('load', initThreeFrogScene);
            }
        })();