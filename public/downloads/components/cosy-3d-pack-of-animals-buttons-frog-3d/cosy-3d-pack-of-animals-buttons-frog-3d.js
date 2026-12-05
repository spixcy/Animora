// =========================================================================
        // 1. FROG VFX DOCS DATA & INTERACTION
        // =========================================================================
        const DOC_SNIPPETS = {
            css: {
                label: 'CSS Keyframes (Frog Anticipation, Leap & Nap)',
                btnLabel: 'Copy CSS',
                code: `/* Pond Anticipation Crouch -> Stretched Leap -> Splash Impact -> Nap */
@keyframes frogLeapArc {
  0%   { transform: translate(0, 0) scale(1.26, 0.72); } /* Deep Crouch */
  25%  { transform: translate(48px, -145px) scale(0.80, 1.28) rotate(-14deg); } /* Launch Stretch */
  55%  { transform: translate(118px, -175px) scale(1.06, 0.94) rotate(4deg); } /* Mid-Air Apex */
  85%  { transform: translate(178px, -22px) scale(0.84, 1.22) rotate(14deg); } /* Splash Descent */
  94%  { transform: translate(188px, 0) scale(1.32, 0.70); } /* Landing Squash */
  100% { transform: translate(188px, 0) scale(1.07, 0.91); } /* Cozy Button Nap */
}

@keyframes frogNapBreath {
  0%, 100% { transform: scale(1.07, 0.91) translateY(4px); }
  50%      { transform: scale(1.11, 0.88) translateY(6px); }
}`
            },
            rig: {
                label: '3D Rig Hierarchy (Frog, Lily Pad & Water Splashes)',
                btnLabel: 'Copy Rig Code',
                code: `// Palette: Green #8EC641 | Belly #EBF4D3 | Blush #F29B9B | Ink #4E3422 | Water #9ED9E6
const frogRoot = new THREE.Group();       // Pivot at webbed feet (y = 0)
const bodyGroup = new THREE.Group();      // Plump torso, #EBF4D3 belly, front 3-toed arms
const leftHindLeg = new THREE.Group();    // Tucked thigh/calf + 3-toed webbed foot (kicks on leap)
const rightHindLeg = new THREE.Group();   // Mirrored hind leg pivot
const headPivot = new THREE.Group();      // Tracks cursor in 3D + eye domes, smile, nostrils, throat sac
// - Top-head 5-petal yellow sprout flower + cute rosy cheek blushes
// - lilyPadGroup: Extruded #6BA84F V-notch lily pad + pink #F4A9B8 lotus floating at home spot
// - waterDroplets[] & waterRipples[]: 3D gravity splash droplets + concentric RingGeometry ripples`
            },
            prompt: {
                label: 'Agent Prompt (Recreate 3D Pond Frog & Splashes)',
                btnLabel: 'Copy Prompt',
                code: `Build a complete, self-contained single-file HTML/CSS/JS interactive 3D web application using Tailwind CSS and Three.js (r128) featuring a cute chubby 3D green frog sitting on a floating lily pad with dynamic 3D water splashes and a tactile 3D 'FROG IS HERE' button. Use a warm dotted cream paper aesthetic (#F3EFE0 background, #8EC641 frog green, #EBF4D3 cream-yellow belly, #F29B9B cheek blush, #4E3422 dark brown cel-shaded inverted-hull outlines, #6BA84F lily pad, #F4A9B8 pink lotus, #F9DC6B yellow blossom, #9ED9E6 and #D4F1F8 water splashes). Include:
1. Proper 3D frog rig with wide plump torso, proud belly patch, seamless cursor-tracking head with two rounded top eye domes, glossy dark brown eyes with white highlights (switching to curved sleeping arcs), rosy cheek blushes, sculpted non-clipping curved smile with rounded end-caps, tiny nostrils, inflatable ribbit throat sac, 3-toed front arms, and pivoted hind legs with webbed feet that kick backward during leaps.
2. 3D floating V-notch lily pad with subtle veins and a mini pink lotus flower at the home spot.
3. Dynamic 3D physics water splash droplets bursting in parabolic arcs with gravity, plus concentric expanding 3D water ripple rings and DOM water-drop/Zzz overlays.
4. Tactile 3D button with spring depression, parabolic frog leap onto the button, cozy napping, 3 varied on-button hops (360-degree ribbit spin, double-bounce pond hop, mid-air kick wiggle), synthesized Web Audio ribbit/splash/chime sounds, and a collapsible VFX docs drawer.`
            }
        };

        let currentDocTab = 'prompt';
        const docsToggleBtn = document.getElementById('docsToggleBtn');
        const docsBody = document.getElementById('docsBody');
        const docsChevron = document.getElementById('docsChevron');
        const docsExpandHint = document.getElementById('docsExpandHint');
        const snippetLabel = document.getElementById('snippetLabel');
        const snippetCode = document.getElementById('snippetCode');
        const copySnippetBtn = document.getElementById('copySnippetBtn');
        const copyBtnText = document.getElementById('copyBtnText');
        const directPromptCopyBtn = document.getElementById('directPromptCopyBtn');
        const docTabs = document.querySelectorAll('.docs-tab');

        function renderDocTab(tabKey) {
            currentDocTab = tabKey;
            const data = DOC_SNIPPETS[tabKey];
            snippetLabel.textContent = data.label;
            snippetCode.textContent = data.code;
            copyBtnText.textContent = data.btnLabel;

            docTabs.forEach(btn => {
                const active = btn.dataset.tab === tabKey;
                btn.classList.toggle('bg-[#4E3422]', active);
                btn.classList.toggle('text-[#FAF9E6]', active);
                btn.classList.toggle('text-[#4E3422]', !active);
            });
        }

        function copyTextFallback(text, feedbackEl, originalLabel) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                feedbackEl.textContent = 'Copied!';
                setTimeout(() => {
                    feedbackEl.textContent = originalLabel;
                }, 1600);
            } catch (err) {
                feedbackEl.textContent = 'Press Ctrl+C';
            }
            document.body.removeChild(textarea);
        }

        docsToggleBtn.addEventListener('click', () => {
            const isHidden = docsBody.classList.contains('hidden');
            docsBody.classList.toggle('hidden', !isHidden);
            docsChevron.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
            docsExpandHint.textContent = isHidden ? 'Click to collapse docs' : 'Click to expand snippet & agent prompt';
        });

        docTabs.forEach(tab => {
            tab.addEventListener('click', () => renderDocTab(tab.dataset.tab));
        });

        copySnippetBtn.addEventListener('click', () => {
            const data = DOC_SNIPPETS[currentDocTab];
            copyTextFallback(data.code, copyBtnText, data.btnLabel);
        });

        directPromptCopyBtn.addEventListener('click', () => {
            copyTextFallback(DOC_SNIPPETS.prompt.code, directPromptCopyBtn, 'Copy Prompt for Agent');
        });

        renderDocTab('prompt');

        // =========================================================================
        // 2. WEB AUDIO SYNTHESIZER (Ribbit, Water Splash, Boing, Plop & Pond Chime)
        // =========================================================================
        class PondAudio {
            constructor() {
                this.ctx = null;
                this.muted = false;
                this.noiseBuffer = null;
            }
            init() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    this.ctx = new AudioCtx();
                    // Pre-generate short white noise buffer for realistic water splash synthesis
                    const sampleRate = this.ctx.sampleRate;
                    const length = Math.floor(sampleRate * 0.4);
                    this.noiseBuffer = this.ctx.createBuffer(1, length, sampleRate);
                    const data = this.noiseBuffer.getChannelData(0);
                    for (let i = 0; i < length; i++) {
                        data[i] = Math.random() * 2 - 1;
                    }
                }
                if (this.ctx.state === 'suspended') this.ctx.resume();
            }
            playRibbit(pitch = 1.0) {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                // Two-pulse playful frequency-modulated frog croak
                [0, 0.11].forEach((offset, idx) => {
                    const start = now + offset;
                    const dur = idx === 0 ? 0.085 : 0.11;
                    const carrier = this.ctx.createOscillator();
                    const mod = this.ctx.createOscillator();
                    const modGain = this.ctx.createGain();
                    const gain = this.ctx.createGain();

                    carrier.type = 'triangle';
                    const baseFreq = (idx === 0 ? 190 : 230) * pitch;
                    carrier.frequency.setValueAtTime(baseFreq, start);
                    carrier.frequency.exponentialRampToValueAtTime(baseFreq * 1.95, start + dur);

                    mod.type = 'sine';
                    mod.frequency.setValueAtTime(34, start);
                    modGain.gain.setValueAtTime(42, start);

                    gain.gain.setValueAtTime(0.001, start);
                    gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

                    mod.connect(modGain);
                    modGain.connect(carrier.frequency);
                    carrier.connect(gain);
                    gain.connect(this.ctx.destination);

                    carrier.start(start);
                    mod.start(start);
                    carrier.stop(start + dur + 0.02);
                    mod.stop(start + dur + 0.02);
                });
            }
            playWaterSplash(intensity = 1.0) {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                // Filtered noise splash burst
                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(1400, now);
                filter.frequency.exponentialRampToValueAtTime(420, now + 0.28);
                filter.Q.value = 1.2;

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.16 * intensity, now + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.30);

                noise.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                noise.start(now);
                noise.stop(now + 0.32);

                // Bubbly water plop droplets
                [0.02, 0.08, 0.14].forEach((offset, idx) => {
                    const start = now + offset;
                    const osc = this.ctx.createOscillator();
                    const bGain = this.ctx.createGain();
                    osc.type = 'sine';
                    const f0 = 360 + idx * 140 + Math.random() * 80;
                    osc.frequency.setValueAtTime(f0, start);
                    osc.frequency.exponentialRampToValueAtTime(f0 * 2.1, start + 0.07);
                    bGain.gain.setValueAtTime(0.001, start);
                    bGain.gain.linearRampToValueAtTime(0.075 * intensity, start + 0.015);
                    bGain.gain.exponentialRampToValueAtTime(0.001, start + 0.08);
                    osc.connect(bGain);
                    bGain.connect(this.ctx.destination);
                    osc.start(start);
                    osc.stop(start + 0.09);
                });
            }
            playJumpBoing(pitch = 1.0) {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(220 * pitch, now);
                osc.frequency.exponentialRampToValueAtTime(610 * pitch, now + 0.16);
                osc.frequency.exponentialRampToValueAtTime(480 * pitch, now + 0.26);
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.13, now + 0.03);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.28);
            }
            playLandPlop() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(200, now);
                osc.frequency.exponentialRampToValueAtTime(86, now + 0.12);
                gain.gain.setValueAtTime(0.16, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.14);
            }
            playSleepChime() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                [523.25, 659.25, 783.99].forEach((freq, i) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    const start = now + i * 0.085;
                    osc.frequency.setValueAtTime(freq, start);
                    gain.gain.setValueAtTime(0.001, start);
                    gain.gain.linearRampToValueAtTime(0.065, start + 0.03);
                    gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.5);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(start);
                    osc.stop(start + 0.52);
                });
            }
        }
        const audio = new PondAudio();

        const muteBtn = document.getElementById('muteBtn');
        const soundOnIcon = document.getElementById('soundOnIcon');
        const soundOffIcon = document.getElementById('soundOffIcon');
        muteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            audio.muted = !audio.muted;
            soundOnIcon.classList.toggle('hidden', audio.muted);
            soundOffIcon.classList.toggle('hidden', !audio.muted);
        });

        // =========================================================================
        // 3. THREE.JS 3D SCENE, LIGHTING & CEL-SHADED STICKER MATERIALS
        // =========================================================================
        const canvas = document.getElementById('webglCanvas');
        const renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance'
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.outputEncoding = THREE.sRGBEncoding;

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 1.38, 11.5);
        camera.lookAt(0, 0.35, 0);

        // Cozy Pond Studio Lighting
        const ambientLight = new THREE.AmbientLight(0xFFFDF5, 0.74);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xFFF6E5, 0.76);
        keyLight.position.set(4, 8, 7);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0x9ED9E6, 0.42);
        fillLight.position.set(-6, 3, 5);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xFFFFFF, 0.44);
        rimLight.position.set(0, 5, -6);
        scene.add(rimLight);

        // 3-Tone Cel/Toon Gradient Map for Sculptural Sticker Shading
        function createToonGradient() {
            const data = new Uint8Array([
                204, 200, 192, 255, // Soft warm shadow
                242, 240, 235, 255, // Midtone
                255, 255, 255, 255  // Highlight
            ]);
            const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
            tex.minFilter = THREE.NearestFilter;
            tex.magFilter = THREE.NearestFilter;
            tex.needsUpdate = true;
            return tex;
        }
        const toonGradient = createToonGradient();

        // Exact Frog & Pond Materials
        const matFrogGreen = new THREE.MeshToonMaterial({ color: 0x8EC641, gradientMap: toonGradient });
        const matBelly = new THREE.MeshToonMaterial({ color: 0xEBF4D3, gradientMap: toonGradient });
        const matBlush = new THREE.MeshToonMaterial({ color: 0xF29B9B, gradientMap: toonGradient });
        const matBrown = new THREE.MeshToonMaterial({ color: 0x4E3422, gradientMap: toonGradient });
        const matWhite = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
        const matLilyPad = new THREE.MeshToonMaterial({ color: 0x6BA84F, gradientMap: toonGradient });
        const matLilyVein = new THREE.MeshBasicMaterial({ color: 0x548C3C });
        const matLotusPink = new THREE.MeshToonMaterial({ color: 0xF4A9B8, gradientMap: toonGradient });
        const matFlowerYellow = new THREE.MeshToonMaterial({ color: 0xF9DC6B, gradientMap: toonGradient });
        const matFlowerCenter = new THREE.MeshToonMaterial({ color: 0xE39D3B, gradientMap: toonGradient });
        const matWaterMain = new THREE.MeshToonMaterial({ color: 0x9ED9E6, gradientMap: toonGradient });
        const matWaterLight = new THREE.MeshToonMaterial({ color: 0xD4F1F8, gradientMap: toonGradient });
        const matOutline = new THREE.MeshBasicMaterial({ color: 0x4E3422, side: THREE.BackSide });

        // Helper: Create sculptural mesh with inverted-hull dark brown ink outline
        function createOutlinedMesh(geometry, material, outlineThickness = 0.032) {
            const group = new THREE.Group();
            const mainMesh = new THREE.Mesh(geometry, material);
            group.add(mainMesh);

            if (outlineThickness > 0) {
                const outlineMesh = new THREE.Mesh(geometry, matOutline);
                outlineMesh.scale.setScalar(1 + outlineThickness);
                group.add(outlineMesh);
            }
            return group;
        }

        // =========================================================================
        // 4. BUILD THE 3D LILY PAD & MINI LOTUS FLOWER AT HOME SPOT
        // =========================================================================
        const lilyPadGroup = new THREE.Group();
        scene.add(lilyPadGroup);

        // Classic Circular V-Notch Lily Pad Shape
        const padShape = new THREE.Shape();
        const padRadius = 1.28;
        const notchAngle = 0.24; // V-notch cut facing front-right
        const startAng = -Math.PI * 0.38 + notchAngle;
        const endAng = -Math.PI * 0.38 + Math.PI * 2 - notchAngle;
        padShape.moveTo(0, 0);
        padShape.absarc(0, 0, padRadius, startAng, endAng, false);
        padShape.lineTo(0, 0);

        const padExtrudeGeo = new THREE.ExtrudeGeometry(padShape, {
            depth: 0.075,
            bevelEnabled: true,
            bevelThickness: 0.025,
            bevelSize: 0.028,
            bevelSegments: 4,
            curveSegments: 36
        });
        padExtrudeGeo.rotateX(Math.PI / 2);
        padExtrudeGeo.translate(0, 0.04, 0);

        const lilyPadMesh = createOutlinedMesh(padExtrudeGeo, matLilyPad, 0.026);
        lilyPadGroup.add(lilyPadMesh);

        // Subtle Darker Green Radial Vein Lines on Lily Pad Surface
        for (let i = 0; i < 6; i++) {
            const a = startAng + 0.35 + i * ((endAng - startAng - 0.7) / 5);
            const veinCurve = new THREE.LineCurve3(
                new THREE.Vector3(Math.cos(a) * 0.14, 0.072, Math.sin(a) * 0.14),
                new THREE.Vector3(Math.cos(a) * (padRadius - 0.16), 0.072, Math.sin(a) * (padRadius - 0.16))
            );
            const veinGeo = new THREE.TubeGeometry(veinCurve, 4, 0.013, 6, false);
            lilyPadGroup.add(new THREE.Mesh(veinGeo, matLilyVein));
        }

        // Cute Mini Pink Lotus Flower Perched on the Back-Left Edge of Lily Pad
        const lotusGroup = new THREE.Group();
        lotusGroup.position.set(-0.78, 0.10, -0.52);
        lotusGroup.rotation.y = 0.35;
        lilyPadGroup.add(lotusGroup);

        const lotusPetalGeo = new THREE.SphereGeometry(0.14, 16, 14);
        lotusPetalGeo.scale(0.75, 1.35, 0.45);
        for (let i = 0; i < 7; i++) {
            const angle = (i * Math.PI * 2) / 7;
            const petal = createOutlinedMesh(lotusPetalGeo, matLotusPink, 0.055);
            petal.position.set(Math.cos(angle) * 0.14, 0.06, Math.sin(angle) * 0.14);
            petal.rotation.y = -angle + Math.PI / 2;
            petal.rotation.x = 0.68;
            lotusGroup.add(petal);
        }
        const lotusCenter = createOutlinedMesh(new THREE.SphereGeometry(0.10, 14, 12), matFlowerYellow, 0.05);
        lotusCenter.scale.set(1, 0.75, 1);
        lotusCenter.position.set(0, 0.09, 0);
        lotusGroup.add(lotusCenter);

        // =========================================================================
        // 5. BUILD THE PROPER 3D CHUBBY FROG RIG (Zero Clipping!)
        // =========================================================================
        const frogRoot = new THREE.Group(); // Pivot at feet (y = 0)
        scene.add(frogRoot);

        // Soft Contact Shadow Disc under Frog
        const shadowGeo = new THREE.CircleGeometry(0.92, 32);
        const shadowMat = new THREE.MeshBasicMaterial({
            color: 0x4E3422,
            transparent: true,
            opacity: 0.22,
            depthWrite: false
        });
        const frogShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        frogShadowMesh.rotation.x = -Math.PI / 2;
        scene.add(frogShadowMesh);

        // --- A. WIDE PLUMP BODY & CREAM-YELLOW BELLY ---
        const bodyGroup = new THREE.Group();
        frogRoot.add(bodyGroup);

        // Squat, Plump Rounded Frog Torso
        const torsoGeo = new THREE.SphereGeometry(0.68, 34, 26);
        torsoGeo.scale(1.18, 0.85, 1.02);
        const torso = createOutlinedMesh(torsoGeo, matFrogGreen, 0.032);
        torso.position.set(0, 0.56, -0.02);
        bodyGroup.add(torso);

        // Soft Cream-Yellow Oval Belly Patch (cleanly proud on front lower torso)
        const bellyGeo = new THREE.SphereGeometry(0.55, 28, 22);
        bellyGeo.scale(1.04, 0.76, 0.68);
        const bellyMesh = new THREE.Mesh(bellyGeo, matBelly);
        bellyMesh.position.set(0, 0.48, 0.34);
        bodyGroup.add(bellyMesh);

        // --- B. FRONT ARMS & 3-TOED WEBBED HANDS ---
        function createFrontArm(sideSign) {
            const armPivot = new THREE.Group();
            armPivot.position.set(sideSign * 0.44, 0.54, 0.36);

            // Plump little upper/forearm cylinder
            const armGeo = new THREE.CylinderGeometry(0.11, 0.125, 0.46, 16);
            const armMesh = createOutlinedMesh(armGeo, matFrogGreen, 0.045);
            armMesh.position.set(sideSign * 0.04, -0.22, 0.08);
            armMesh.rotation.z = sideSign * 0.16;
            armMesh.rotation.x = -0.22;
            armPivot.add(armMesh);

            // Cute 3-toed webbed frog hand planted on the surface
            const handGroup = new THREE.Group();
            handGroup.position.set(sideSign * 0.08, -0.46, 0.18);
            armPivot.add(handGroup);

            const palmGeo = new THREE.SphereGeometry(0.11, 14, 12);
            palmGeo.scale(1.25, 0.55, 1.15);
            handGroup.add(createOutlinedMesh(palmGeo, matFrogGreen, 0.05));

            const toeGeo = new THREE.SphereGeometry(0.052, 12, 10);
            toeGeo.scale(0.85, 0.65, 1.45);
            [-0.45, 0, 0.45].forEach((ang) => {
                const toe = createOutlinedMesh(toeGeo, matFrogGreen, 0.06);
                toe.position.set(Math.sin(ang) * 0.11, -0.01, Math.cos(ang) * 0.11);
                toe.rotation.y = ang;
                handGroup.add(toe);
            });

            return armPivot;
        }

        const leftFrontArm = createFrontArm(-1);
        const rightFrontArm = createFrontArm(1);
        bodyGroup.add(leftFrontArm, rightFrontArm);

        // --- C. TUCKED HIND LEGS & WEBBED FEET (Pivoted to kick during leaps!) ---
        function createHindLeg(sideSign) {
            const legPivot = new THREE.Group();
            legPivot.position.set(sideSign * 0.68, 0.36, -0.04);

            // Rounded tucked frog thigh hugging the side of the body
            const thighGeo = new THREE.SphereGeometry(0.32, 22, 18);
            thighGeo.scale(0.66, 0.92, 1.18);
            const thigh = createOutlinedMesh(thighGeo, matFrogGreen, 0.038);
            thigh.position.set(sideSign * 0.08, 0.02, 0.02);
            thigh.rotation.z = sideSign * -0.18;
            legPivot.add(thigh);

            // Lower calf tucked underneath
            const calfGeo = new THREE.SphereGeometry(0.20, 18, 14);
            calfGeo.scale(0.78, 0.56, 1.25);
            const calf = createOutlinedMesh(calfGeo, matFrogGreen, 0.042);
            calf.position.set(sideSign * 0.12, -0.22, 0.10);
            legPivot.add(calf);

            // Flat 3-toed webbed hind foot
            const footGroup = new THREE.Group();
            footGroup.position.set(sideSign * 0.18, -0.30, 0.28);
            footGroup.rotation.y = sideSign * -0.28;
            legPivot.add(footGroup);

            const footBaseGeo = new THREE.SphereGeometry(0.14, 16, 12);
            footBaseGeo.scale(1.25, 0.42, 1.25);
            footGroup.add(createOutlinedMesh(footBaseGeo, matFrogGreen, 0.048));

            const hindToeGeo = new THREE.SphereGeometry(0.058, 12, 10);
            hindToeGeo.scale(0.85, 0.55, 1.55);
            [-0.48, 0, 0.48].forEach((ang) => {
                const toe = createOutlinedMesh(hindToeGeo, matFrogGreen, 0.06);
                toe.position.set(Math.sin(ang) * 0.14, 0, Math.cos(ang) * 0.15);
                toe.rotation.y = ang;
                footGroup.add(toe);
            });

            return legPivot;
        }

        const leftHindLeg = createHindLeg(-1);
        const rightHindLeg = createHindLeg(1);
        bodyGroup.add(leftHindLeg, rightHindLeg);

        // --- D. SEAMLESS WIDE CHUBBY HEAD, EYE DOMES & CRISP NON-CLIPPING FACE ---
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 1.00, 0.08);
        bodyGroup.add(headPivot);

        // Wide Chubby Frog Head Sphere
        // Half-extents: X = 0.802, Y = 0.517, Z = 0.639 (outline Z = 0.658)
        const headGeo = new THREE.SphereGeometry(0.68, 34, 26);
        headGeo.scale(1.18, 0.76, 0.94);
        const headMesh = createOutlinedMesh(headGeo, matFrogGreen, 0.03);
        headPivot.add(headMesh);

        // Two Prominent Rounded Eye-Socket Domes Sitting on Top-Left & Top-Right
        const eyeDomeGeo = new THREE.SphereGeometry(0.28, 24, 20);
        const leftEyeDome = createOutlinedMesh(eyeDomeGeo, matFrogGreen, 0.038);
        leftEyeDome.position.set(-0.46, 0.44, 0.14);
        headPivot.add(leftEyeDome);

        const rightEyeDome = createOutlinedMesh(eyeDomeGeo, matFrogGreen, 0.038);
        rightEyeDome.position.set(0.46, 0.44, 0.14);
        headPivot.add(rightEyeDome);

        // Cute Yellow 5-Petal Sprout Flower on Top of Head (between eye domes)
        const headFlowerGroup = new THREE.Group();
        headFlowerGroup.position.set(0, 0.50, 0.06);
        headPivot.add(headFlowerGroup);

        const stemCurve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(0.02, 0.16, 0.02),
            new THREE.Vector3(0, 0.30, 0.03)
        );
        const stemMesh = new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 10, 0.024, 8, false), matBrown);
        headFlowerGroup.add(stemMesh);

        // Two Tiny Sprout Leaves at Base of Stem
        const leafGeo = new THREE.SphereGeometry(0.11, 14, 12);
        leafGeo.scale(1.35, 0.42, 0.65);
        const leftLeaf = createOutlinedMesh(leafGeo, matFrogGreen, 0.06);
        leftLeaf.position.set(-0.12, 0.07, 0.04);
        leftLeaf.rotation.z = 0.45;
        headFlowerGroup.add(leftLeaf);

        const rightLeaf = createOutlinedMesh(leafGeo, matFrogGreen, 0.06);
        rightLeaf.position.set(0.12, 0.07, 0.04);
        rightLeaf.rotation.z = -0.45;
        headFlowerGroup.add(rightLeaf);

        // 5-Petal Yellow Blossom Topper
        const blossomPivot = new THREE.Group();
        blossomPivot.position.set(0, 0.34, 0.05);
        blossomPivot.rotation.x = -0.18;
        headFlowerGroup.add(blossomPivot);

        const hPetalGeo = new THREE.SphereGeometry(0.095, 14, 12);
        hPetalGeo.scale(1.0, 1.25, 0.48);
        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5 + Math.PI / 10;
            const petal = createOutlinedMesh(hPetalGeo, matFlowerYellow, 0.065);
            petal.position.set(Math.cos(angle) * 0.11, Math.sin(angle) * 0.11, 0);
            petal.rotation.z = angle - Math.PI / 2;
            blossomPivot.add(petal);
        }
        const hFlowerCenter = createOutlinedMesh(new THREE.SphereGeometry(0.068, 12, 10), matFlowerCenter, 0.06);
        hFlowerCenter.scale.set(1, 1, 0.65);
        hFlowerCenter.position.set(0, 0, 0.03);
        blossomPivot.add(hFlowerCenter);

        // Inflatable Pale Throat Sac Under Chin (puffs when ribbiting!)
        const throatSacGeo = new THREE.SphereGeometry(0.28, 22, 16);
        throatSacGeo.scale(1.12, 0.65, 0.88);
        const throatSac = new THREE.Mesh(throatSacGeo, matBelly);
        throatSac.position.set(0, -0.24, 0.42);
        headPivot.add(throatSac);

        // --- CRISP, NON-CLIPPING FACIAL FEATURES ---
        const faceFront = new THREE.Group();
        headPivot.add(faceFront);

        // 1. Awake Glossy Dark-Brown Eyes + Bright White Highlights (cleanly proud on eye domes!)
        const eyesAwakeGroup = new THREE.Group();
        faceFront.add(eyesAwakeGroup);

        const eyeBallGeo = new THREE.SphereGeometry(0.135, 18, 16);
        eyeBallGeo.scale(1.0, 1.06, 0.65);
        const eyeHighlightGeo = new THREE.SphereGeometry(0.036, 12, 12);

        const leftEyeGroup = new THREE.Group();
        leftEyeGroup.position.set(-0.46, 0.45, 0.375);
        leftEyeGroup.add(new THREE.Mesh(eyeBallGeo, matBrown));
        const leftHighlight = new THREE.Mesh(eyeHighlightGeo, matWhite);
        leftHighlight.position.set(-0.042, 0.046, 0.078);
        leftEyeGroup.add(leftHighlight);
        eyesAwakeGroup.add(leftEyeGroup);

        const rightEyeGroup = new THREE.Group();
        rightEyeGroup.position.set(0.46, 0.45, 0.375);
        rightEyeGroup.add(new THREE.Mesh(eyeBallGeo, matBrown));
        const rightHighlight = new THREE.Mesh(eyeHighlightGeo, matWhite);
        rightHighlight.position.set(-0.042, 0.046, 0.078);
        rightEyeGroup.add(rightHighlight);
        eyesAwakeGroup.add(rightEyeGroup);

        // 2. Sleeping Curved Happy Eye Arcs (toggled during blinks & naps)
        const eyesSleepGroup = new THREE.Group();
        eyesSleepGroup.visible = false;
        faceFront.add(eyesSleepGroup);

        function createSleepEyeArc(x, y, z) {
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(-0.10, 0.02, -0.015),
                new THREE.Vector3(0, -0.055, 0.022),
                new THREE.Vector3(0.10, 0.02, -0.015)
            );
            const geo = new THREE.TubeGeometry(curve, 14, 0.025, 8, false);
            const mesh = new THREE.Mesh(geo, matBrown);
            mesh.position.set(x, y, z);
            return mesh;
        }
        eyesSleepGroup.add(createSleepEyeArc(-0.46, 0.44, 0.425));
        eyesSleepGroup.add(createSleepEyeArc(0.46, 0.44, 0.425));

        // 3. Soft Rosy-Pink Cheek Blushes (angled to hug cheeks cleanly in front of head surface)
        const blushGeo = new THREE.SphereGeometry(0.13, 18, 14);
        blushGeo.scale(1.15, 0.62, 0.38);

        const leftBlush = new THREE.Mesh(blushGeo, matBlush);
        leftBlush.position.set(-0.50, 0.06, 0.55);
        leftBlush.rotation.y = -0.58;
        faceFront.add(leftBlush);

        const rightBlush = new THREE.Mesh(blushGeo, matBlush);
        rightBlush.position.set(0.50, 0.06, 0.55);
        rightBlush.rotation.y = 0.58;
        faceFront.add(rightBlush);

        // 4. Sculpted Wide Cute Curved Smile (safely proud of head Z = 0.658, zero clipping!)
        const smileGroup = new THREE.Group();
        faceFront.add(smileGroup);

        const smileCurve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(-0.17, 0.12, 0.665),
            new THREE.Vector3(0, 0.02, 0.708),
            new THREE.Vector3(0.17, 0.12, 0.665)
        );
        const smileGeo = new THREE.TubeGeometry(smileCurve, 18, 0.026, 10, false);
        smileGroup.add(new THREE.Mesh(smileGeo, matBrown));

        // Rounded End-Caps on Smile
        const smileCapGeo = new THREE.SphereGeometry(0.026, 10, 10);
        const smileLeftCap = new THREE.Mesh(smileCapGeo, matBrown);
        smileLeftCap.position.set(-0.17, 0.12, 0.665);
        const smileRightCap = new THREE.Mesh(smileCapGeo, matBrown);
        smileRightCap.position.set(0.17, 0.12, 0.665);
        smileGroup.add(smileLeftCap, smileRightCap);

        // 5. Two Tiny Centered Nostrils Above the Smile
        const nostrilGeo = new THREE.SphereGeometry(0.022, 10, 10);
        const leftNostril = new THREE.Mesh(nostrilGeo, matBrown);
        leftNostril.position.set(-0.075, 0.22, 0.662);
        const rightNostril = new THREE.Mesh(nostrilGeo, matBrown);
        rightNostril.position.set(0.075, 0.22, 0.662);
        faceFront.add(leftNostril, rightNostril);

        // =========================================================================
        // 6. 3D WATER SPLASH DROPLETS & CONCENTRIC RIPPLE RINGS VFX
        // =========================================================================
        const waterDroplets = [];
        const waterRipples = [];

        const dropletGeo = new THREE.SphereGeometry(0.095, 14, 12);
        dropletGeo.scale(0.85, 1.48, 0.85); // Sculptural teardrop shape

        function spawn3DWaterSplash(origin3D, count = 18, power = 1.0) {
            for (let i = 0; i < count; i++) {
                const isLight = i % 3 === 0;
                const dropGroup = createOutlinedMesh(
                    dropletGeo,
                    isLight ? matWaterLight : matWaterMain,
                    0.06
                );

                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
                const horizSpeed = (1.5 + Math.random() * 2.4) * power;
                const vertSpeed = (3.4 + Math.random() * 3.1) * power;
                const baseScale = 0.58 + Math.random() * 0.72;

                dropGroup.position.copy(origin3D);
                dropGroup.position.y += 0.12;
                dropGroup.scale.setScalar(baseScale);
                scene.add(dropGroup);

                waterDroplets.push({
                    mesh: dropGroup,
                    vel: new THREE.Vector3(
                        Math.cos(angle) * horizSpeed,
                        vertSpeed,
                        Math.sin(angle) * horizSpeed * 0.7
                    ),
                    age: 0,
                    maxAge: 0.55 + Math.random() * 0.35,
                    baseScale
                });
            }
        }

        function spawn3DWaterRipples(origin3D, ringCount = 2) {
            for (let i = 0; i < ringCount; i++) {
                const isWhite = i % 2 === 1;
                const ringGeo = new THREE.RingGeometry(0.28, 0.40, 36);
                const ringMat = new THREE.MeshBasicMaterial({
                    color: isWhite ? 0xFFFFFF : 0x8CCDD9,
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: isWhite ? 0.85 : 0.92,
                    depthWrite: false
                });
                const ring = new THREE.Mesh(ringGeo, ringMat);
                ring.position.copy(origin3D);
                ring.position.y += 0.03 + i * 0.01;
                ring.rotation.x = -Math.PI / 2;
                ring.scale.setScalar(0.75);
                scene.add(ring);

                waterRipples.push({
                    mesh: ring,
                    age: -i * 0.11, // Staggered concentric expansion
                    maxAge: 0.62 + i * 0.12,
                    maxScale: 3.6 + i * 0.7
                });
            }
        }

        // =========================================================================
        // 7. DOM <-> 3D WORLD COORDINATE SYNC & STATE MACHINE
        // =========================================================================
        const actionBtn = document.getElementById('actionBtn');
        const btnSubtext = document.getElementById('btnSubtext');
        const btnBadge = document.getElementById('btnBadge');
        const statusCaption = document.getElementById('statusCaption');
        const homeAnchor = document.getElementById('homeAnchor');
        const particleLayer = document.getElementById('particleLayer');

        function screenToWorld3D(screenX, screenY, targetZ = 0) {
            const ndcX = (screenX / window.innerWidth) * 2 - 1;
            const ndcY = -(screenY / window.innerHeight) * 2 + 1;
            const vec = new THREE.Vector3(ndcX, ndcY, 0.5);
            vec.unproject(camera);
            const dir = vec.sub(camera.position).normalize();
            const distance = (targetZ - camera.position.z) / dir.z;
            return camera.position.clone().add(dir.multiplyScalar(distance));
        }

        function world3DToScreen(pos3D) {
            const projected = pos3D.clone().project(camera);
            return {
                x: (projected.x * 0.5 + 0.5) * window.innerWidth,
                y: (-projected.y * 0.5 + 0.5) * window.innerHeight
            };
        }

        const btnSpring = { y: 0, vy: 0 };

        function getWorldTargets() {
            const homeRect = homeAnchor.getBoundingClientRect();
            const btnRect = actionBtn.getBoundingClientRect();

            const homeWorld = screenToWorld3D(
                homeRect.left + homeRect.width * 0.5,
                homeRect.top + homeRect.height * 0.55,
                0
            );

            const btnTopWorld = screenToWorld3D(
                btnRect.left + btnRect.width * 0.5,
                (btnRect.top - btnSpring.y) + 6,
                0.2
            );

            return { homeWorld, btnTopWorld };
        }

        const STATES = {
            IDLE_HOME: 'IDLE_HOME',
            ANTICIPATION: 'ANTICIPATION',
            JUMPING_TO_BTN: 'JUMPING_TO_BTN',
            SETTLING: 'SETTLING',
            SLEEPING_ON_BTN: 'SLEEPING_ON_BTN',
            HOP_ON_BTN: 'HOP_ON_BTN'
        };

        const frog = {
            state: STATES.IDLE_HOME,
            stateTimer: 0,
            pos: new THREE.Vector3(-2.5, -1.2, 0),
            startPos: new THREE.Vector3(),
            targetPos: new THREE.Vector3(),
            jumpDuration: 0.58,
            jumpArcHeight: 2.55,
            nextState: STATES.JUMPING_TO_BTN,
            // Spring squash & stretch
            scaleX: 1,
            scaleY: 1,
            scaleZ: 1,
            velScaleX: 0,
            velScaleY: 0,
            targetScaleX: 1,
            targetScaleY: 1,
            // 3D rotations & articulation
            yaw: 0.24,
            pitch: 0,
            roll: 0,
            headYaw: 0,
            headPitch: 0,
            headRoll: 0,
            legKick: 0,
            throatPuff: 0,
            blinkTimer: 2.1,
            zzzTimer: 0,
            ambientRippleTimer: 1.4,
            hopVariant: 0,
            doubleBounceMidTriggered: false
        };

        // Cursor 3D Look-At Tracking
        const pointer = { x: 0, y: 0 };
        window.addEventListener('pointermove', (e) => {
            pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        function spawnZzzParticle() {
            const headWorld = frog.pos.clone().add(new THREE.Vector3(0.42, 1.72, 0.2));
            const screen = world3DToScreen(headWorld);
            const el = document.createElement('div');
            el.className = 'zzz-particle absolute font-black text-[#4E3422]';
            el.style.left = `${screen.x}px`;
            el.style.top = `${screen.y}px`;
            el.style.fontSize = `${14 + Math.random() * 6}px`;
            el.textContent = Math.random() > 0.4 ? 'Zzz' : 'zZ';
            particleLayer.appendChild(el);
            setTimeout(() => el.remove(), 2300);
        }

        function spawnDomSplashBurst(worldPos, count = 8) {
            const screen = world3DToScreen(worldPos);
            for (let i = 0; i < count; i++) {
                const el = document.createElement('div');
                el.className = 'splash-particle absolute';
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
                const dist = 36 + Math.random() * 34;
                const rotDeg = Math.round((Math.random() - 0.5) * 140);
                el.style.left = `${screen.x}px`;
                el.style.top = `${screen.y}px`;
                el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
                el.style.setProperty('--ty', `${Math.sin(angle) * dist - 24}px`);
                el.style.setProperty('--rot', `${rotDeg}deg`);

                if (i % 3 !== 0) {
                    // Crisp hand-drawn SVG water droplet
                    el.innerHTML = `<svg width="16" height="20" viewBox="0 0 18 22" fill="#9ED9E6" stroke="#4E3422" stroke-width="2.2"><path d="M9 2 C9 2 16 10.5 16 14.5 C16 18.2 12.9 20.5 9 20.5 C5.1 20.5 2 18.2 2 14.5 C2 10.5 9 2 9 2 Z"/><circle cx="6.8" cy="13.8" r="1.7" fill="#FFFFFF" stroke="none"/></svg>`;
                } else {
                    // Bubble sparkle dot
                    el.innerHTML = `<div style="width:10px;height:10px;border-radius:9999px;background:#D4F1F8;border:2px solid #4E3422;"></div>`;
                }
                particleLayer.appendChild(el);
                setTimeout(() => el.remove(), 700);
            }
        }

        function setEyesSleeping(sleeping) {
            eyesAwakeGroup.visible = !sleeping;
            eyesSleepGroup.visible = sleeping;
        }

        function triggerThroatPuff() {
            frog.throatPuff = 1.0;
        }

        function handleButtonClick() {
            if (frog.state === STATES.ANTICIPATION || frog.state === STATES.JUMPING_TO_BTN || frog.state === STATES.HOP_ON_BTN) {
                return;
            }

            if (frog.state === STATES.IDLE_HOME) {
                frog.state = STATES.ANTICIPATION;
                frog.stateTimer = 0;
                frog.nextState = STATES.JUMPING_TO_BTN;
                setEyesSleeping(false);
                triggerThroatPuff();
                btnSubtext.textContent = 'Here comes a splash!';
            } else {
                // Permanently stays on the button; cycles through 3 joyful on-button animations!
                frog.state = STATES.ANTICIPATION;
                frog.stateTimer = 0;
                frog.nextState = STATES.HOP_ON_BTN;
                frog.hopVariant = (frog.hopVariant + 1) % 3;
                frog.doubleBounceMidTriggered = false;
                setEyesSleeping(false);
                triggerThroatPuff();
                spawnDomSplashBurst(frog.pos.clone().add(new THREE.Vector3(0, 0.85, 0)), 7);
            }
        }

        actionBtn.addEventListener('click', handleButtonClick);
        window.addEventListener('pointerdown', (e) => {
            const screenFrog = world3DToScreen(frog.pos.clone().add(new THREE.Vector3(0, 0.85, 0)));
            const dist = Math.hypot(e.clientX - screenFrog.x, e.clientY - screenFrog.y);
            if (dist < 88 && e.target !== actionBtn && !actionBtn.contains(e.target)) {
                handleButtonClick();
            }
        });

        // =========================================================================
        // 8. MAIN 60FPS 3D ANIMATION LOOP
        // =========================================================================
        let lastTime = performance.now();

        function initScenePositions() {
            const { homeWorld } = getWorldTargets();
            frog.pos.copy(homeWorld);
            frog.pos.y += 0.08;
            lilyPadGroup.position.copy(homeWorld);
        }

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);

            const { homeWorld, btnTopWorld } = getWorldTargets();
            lilyPadGroup.position.copy(homeWorld);
            if (frog.state === STATES.IDLE_HOME) {
                frog.pos.copy(homeWorld);
                frog.pos.y += 0.08;
            } else if (frog.state === STATES.SLEEPING_ON_BTN || frog.state === STATES.SETTLING) {
                frog.pos.copy(btnTopWorld);
            }
        });

        function animate(now) {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const timeSec = now / 1000;

            const { homeWorld, btnTopWorld } = getWorldTargets();
            frog.stateTimer += dt;

            // Gentle Floating Pond Bob for the 3D Lily Pad at Home Spot
            const pondBob = Math.sin(timeSec * 2.1) * 0.045;
            lilyPadGroup.position.set(homeWorld.x, homeWorld.y + pondBob, homeWorld.z);
            lilyPadGroup.rotation.z = Math.sin(timeSec * 1.6) * 0.035;
            lilyPadGroup.rotation.x = Math.cos(timeSec * 1.3) * 0.025;

            // Subtle Ambient Water Ripple around the Lily Pad
            frog.ambientRippleTimer -= dt;
            if (frog.ambientRippleTimer <= 0) {
                spawn3DWaterRipples(homeWorld, 1);
                frog.ambientRippleTimer = 2.6 + Math.random() * 1.4;
            }

            // Decay inflatable throat sac puff smoothly
            if (frog.throatPuff > 0) {
                frog.throatPuff = Math.max(0, frog.throatPuff - dt * 2.6);
            }

            // -----------------------------------------------------------------
            // A. STATE MACHINE & 3D FROG KINEMATICS
            // -----------------------------------------------------------------
            switch (frog.state) {
                case STATES.IDLE_HOME: {
                    const padSurface = homeWorld.clone();
                    padSurface.y += 0.08 + pondBob;
                    frog.pos.lerp(padSurface, 10 * dt);

                    const breath = Math.sin(timeSec * 3.0);
                    frog.targetScaleX = 1 + breath * 0.028;
                    frog.targetScaleY = 1 - breath * 0.024;
                    frog.legKick += (0 - frog.legKick) * 10 * dt;

                    // Smooth 3D Cursor Tracking (body, head & subtle eye focus)
                    frog.yaw += ((0.24 + pointer.x * 0.25) - frog.yaw) * 6 * dt;
                    frog.pitch += (0 - frog.pitch) * 8 * dt;
                    frog.roll += (0 - frog.roll) * 8 * dt;
                    frog.headYaw += ((pointer.x * 0.34) - frog.headYaw) * 8 * dt;
                    frog.headPitch += ((-pointer.y * 0.20) - frog.headPitch) * 8 * dt;
                    frog.headRoll = Math.sin(timeSec * 1.7) * 0.045;

                    // Natural Blinking
                    frog.blinkTimer -= dt;
                    if (frog.blinkTimer <= 0) {
                        setEyesSleeping(true);
                        setTimeout(() => {
                            if (frog.state === STATES.IDLE_HOME) setEyesSleeping(false);
                        }, 135);
                        frog.blinkTimer = 2.4 + Math.random() * 2.5;
                    }
                    break;
                }

                case STATES.ANTICIPATION: {
                    const dur = 0.15;
                    const t = Math.min(frog.stateTimer / dur, 1);
                    const ease = Math.sin(t * Math.PI * 0.5);

                    frog.targetScaleX = 1 + 0.28 * ease;
                    frog.targetScaleY = 1 - 0.28 * ease;
                    frog.headPitch = 0.16 * ease;
                    frog.legKick = -0.25 * ease;

                    if (frog.nextState === STATES.HOP_ON_BTN) {
                        btnSpring.vy += 115 * dt;
                    }

                    if (t >= 1) {
                        frog.state = frog.nextState;
                        frog.stateTimer = 0;
                        frog.startPos.copy(frog.pos);

                        if (frog.state === STATES.JUMPING_TO_BTN) {
                            frog.targetPos.copy(btnTopWorld);
                            frog.jumpDuration = 0.58;
                            frog.jumpArcHeight = 2.55;
                            triggerThroatPuff();
                            audio.playRibbit(1.0);
                            audio.playWaterSplash(1.1);
                            audio.playJumpBoing(1.0);
                            spawn3DWaterSplash(frog.startPos, 20, 1.15);
                            spawn3DWaterRipples(homeWorld, 3);
                            spawnDomSplashBurst(frog.startPos, 9);
                        } else if (frog.state === STATES.HOP_ON_BTN) {
                            frog.targetPos.copy(btnTopWorld);
                            frog.jumpDuration = frog.hopVariant === 1 ? 0.66 : 0.54;
                            frog.jumpArcHeight = frog.hopVariant === 1 ? 1.45 : 1.85;
                            btnSpring.vy = 225;
                            triggerThroatPuff();
                            audio.playRibbit(frog.hopVariant === 0 ? 1.12 : 0.96);
                            audio.playWaterSplash(0.9);
                            spawn3DWaterSplash(frog.startPos, 16, 0.95);
                            spawn3DWaterRipples(btnTopWorld, 2);
                        }
                    }
                    break;
                }

                case STATES.JUMPING_TO_BTN: {
                    frog.targetPos.copy(btnTopWorld);
                    const t = Math.min(frog.stateTimer / frog.jumpDuration, 1);

                    // Parabolic 3D Leap onto Button
                    frog.pos.lerpVectors(frog.startPos, frog.targetPos, t);
                    frog.pos.y += 4 * frog.jumpArcHeight * t * (1 - t);

                    // Velocity Stretch & Squash
                    const speedFactor = Math.abs(1 - 2 * t);
                    frog.targetScaleX = 1 - 0.20 * speedFactor + 0.05 * (1 - speedFactor);
                    frog.targetScaleY = 1 + 0.26 * speedFactor - 0.04 * (1 - speedFactor);

                    // Aerial Pitch, Smooth Turn & Hind Legs Kicking Backward!
                    frog.pitch = (1 - 2 * t) * -0.34;
                    frog.yaw = (1 - t) * 0.45 + t * -0.08;
                    frog.headPitch = (1 - 2 * t) * 0.18;
                    frog.legKick = Math.sin(t * Math.PI) * 1.15;

                    if (t >= 1) {
                        frog.pos.copy(frog.targetPos);
                        frog.pitch = 0;
                        frog.roll = 0;
                        frog.legKick = 0;
                        frog.scaleX = 1.34;
                        frog.scaleY = 0.68;
                        btnSpring.vy = 300;
                        audio.playLandPlop();
                        audio.playWaterSplash(1.0);
                        spawn3DWaterSplash(frog.pos, 18, 1.0);
                        spawn3DWaterRipples(frog.pos, 3);
                        spawnDomSplashBurst(frog.pos, 10);

                        frog.state = STATES.SETTLING;
                        frog.stateTimer = 0;
                    }
                    break;
                }

                case STATES.HOP_ON_BTN: {
                    frog.targetPos.copy(btnTopWorld);
                    const t = Math.min(frog.stateTimer / frog.jumpDuration, 1);

                    frog.pos.copy(btnTopWorld);

                    if (frog.hopVariant === 0) {
                        // Animation 0: 360-Degree Ribbit Spin Leap
                        frog.pos.y += 4 * frog.jumpArcHeight * t * (1 - t);
                        frog.yaw = -0.08 + t * Math.PI * 2;
                        frog.roll = Math.sin(t * Math.PI) * 0.18;
                        frog.legKick = Math.sin(t * Math.PI) * 1.1;
                    } else if (frog.hopVariant === 1) {
                        // Animation 1: Double-Bounce Pond Hop
                        const bouncePhase = (t * 2) % 1;
                        const amp = t < 0.5 ? frog.jumpArcHeight : frog.jumpArcHeight * 0.72;
                        frog.pos.y += 4 * amp * bouncePhase * (1 - bouncePhase);
                        frog.yaw = -0.08 + Math.sin(t * Math.PI) * 0.25;
                        frog.roll = Math.cos(t * Math.PI * 2) * 0.12;
                        frog.legKick = Math.sin(bouncePhase * Math.PI) * 0.95;

                        if (t >= 0.5 && !frog.doubleBounceMidTriggered) {
                            frog.doubleBounceMidTriggered = true;
                            btnSpring.vy = 210;
                            triggerThroatPuff();
                            audio.playRibbit(1.18);
                            spawn3DWaterSplash(btnTopWorld, 12, 0.8);
                            spawn3DWaterRipples(btnTopWorld, 2);
                        }
                    } else {
                        // Animation 2: Mid-Air Kick & Wiggle Leap
                        frog.pos.y += 4 * frog.jumpArcHeight * t * (1 - t);
                        frog.yaw = -0.08 + Math.sin(t * Math.PI * 2) * 0.52;
                        frog.roll = Math.sin(t * Math.PI * 2) * 0.24;
                        frog.legKick = 0.65 + Math.sin(t * Math.PI * 4) * 0.55;
                    }

                    const speedFactor = Math.abs(1 - 2 * t);
                    frog.targetScaleX = 1 - 0.16 * speedFactor;
                    frog.targetScaleY = 1 + 0.22 * speedFactor;

                    if (t >= 1) {
                        frog.pos.copy(btnTopWorld);
                        frog.yaw = -0.08;
                        frog.roll = 0;
                        frog.pitch = 0;
                        frog.legKick = 0;
                        frog.scaleX = 1.30;
                        frog.scaleY = 0.72;
                        btnSpring.vy = 265;
                        audio.playLandPlop();
                        audio.playWaterSplash(0.85);
                        spawn3DWaterSplash(frog.pos, 16, 0.92);
                        spawn3DWaterRipples(frog.pos, 2);
                        spawnDomSplashBurst(frog.pos, 8);

                        frog.state = STATES.SETTLING;
                        frog.stateTimer = 0;
                    }
                    break;
                }

                case STATES.SETTLING: {
                    frog.pos.copy(btnTopWorld);
                    const t = Math.min(frog.stateTimer / 0.34, 1);
                    frog.targetScaleX = 1.08;
                    frog.targetScaleY = 0.90;
                    frog.headPitch = 0.18 * t;
                    frog.headRoll = -0.10 * t;
                    frog.legKick += (0 - frog.legKick) * 12 * dt;

                    if (t >= 1) {
                        frog.state = STATES.SLEEPING_ON_BTN;
                        frog.stateTimer = 0;
                        frog.zzzTimer = 0.15;
                        setEyesSleeping(true);
                        audio.playSleepChime();

                        btnBadge.textContent = 'Napping...';
                        btnSubtext.textContent = 'Tap to hop on button!';
                        statusCaption.innerHTML = `Our tiny frog is napping on top of the <span class="underline decoration-[#8CCDD9] decoration-2">“FROG”</span> button! Click again to make it leap &amp; splash!`;
                    }
                    break;
                }

                case STATES.SLEEPING_ON_BTN: {
                    frog.pos.copy(btnTopWorld);

                    // Cozy Pond Nap Breathing
                    const napBreath = Math.sin(timeSec * 2.3);
                    frog.targetScaleX = 1.09 + napBreath * 0.036;
                    frog.targetScaleY = 0.89 - napBreath * 0.03;
                    frog.headPitch = 0.20 + napBreath * 0.025;
                    frog.headRoll = -0.11 + Math.sin(timeSec * 1.2) * 0.03;
                    frog.headYaw += ((pointer.x * 0.12) - frog.headYaw) * 4 * dt;

                    frog.zzzTimer -= dt;
                    if (frog.zzzTimer <= 0) {
                        spawnZzzParticle();
                        frog.zzzTimer = 1.3;
                    }
                    break;
                }
            }

            // -----------------------------------------------------------------
            // B. SPRING PHYSICS FOR SQUASH/STRETCH & BUTTON DEPRESSION
            // -----------------------------------------------------------------
            const stiffness = 240;
            const damping = 15;
            frog.velScaleX = (frog.velScaleX + (frog.targetScaleX - frog.scaleX) * stiffness * dt) * Math.exp(-damping * dt);
            frog.velScaleY = (frog.velScaleY + (frog.targetScaleY - frog.scaleY) * stiffness * dt) * Math.exp(-damping * dt);
            frog.scaleX += frog.velScaleX * dt;
            frog.scaleY += frog.velScaleY * dt;
            frog.scaleZ = 1 + (frog.scaleX - 1) * 0.65;

            btnSpring.vy = (btnSpring.vy - btnSpring.y * 280 * dt) * Math.exp(-14 * dt);
            btnSpring.y += btnSpring.vy * dt;
            const btnSquash = Math.max(-0.07, Math.min(0.11, btnSpring.y * 0.0055));
            actionBtn.style.transform = `translateY(${btnSpring.y.toFixed(2)}px) scale(${(1 + btnSquash).toFixed(3)}, ${(1 - btnSquash).toFixed(3)})`;

            // -----------------------------------------------------------------
            // C. APPLY 3D TRANSFORMS TO FROG RIG
            // -----------------------------------------------------------------
            frogRoot.position.copy(frog.pos);
            frogRoot.rotation.set(frog.pitch, frog.yaw, frog.roll);
            frogRoot.scale.set(frog.scaleX, frog.scaleY, frog.scaleZ);

            headPivot.rotation.set(frog.headPitch, frog.headYaw, frog.headRoll);

            // Subtle playful sway for the head sprout flower
            headFlowerGroup.rotation.z = Math.sin(timeSec * 2.8) * 0.08 - frog.headRoll * 0.6;
            headFlowerGroup.rotation.x = Math.cos(timeSec * 2.2) * 0.05;

            // Subtle eye pupil focus shift toward cursor while awake
            const eyeShiftX = pointer.x * 0.025;
            const eyeShiftY = pointer.y * 0.02;
            leftEyeGroup.position.set(-0.46 + eyeShiftX, 0.45 + eyeShiftY, 0.375);
            rightEyeGroup.position.set(0.46 + eyeShiftX, 0.45 + eyeShiftY, 0.375);

            // Inflatable throat sac animation (gentle breathing + big ribbit puff!)
            const throatPulse = 1 + Math.sin(timeSec * 4.5) * 0.06 + frog.throatPuff * 0.58;
            throatSac.scale.set(throatPulse, throatPulse, throatPulse * 1.05);

            // Hind legs kick back during leaps, front arms tuck slightly
            leftHindLeg.rotation.x = frog.legKick * 0.95;
            rightHindLeg.rotation.x = frog.legKick * 0.95;
            leftHindLeg.rotation.z = -frog.legKick * 0.16;
            rightHindLeg.rotation.z = frog.legKick * 0.16;
            leftFrontArm.rotation.x = -frog.legKick * 0.35;
            rightFrontArm.rotation.x = -frog.legKick * 0.35;

            // Ground / Button Surface Shadow
            const isAtHome = frog.state === STATES.IDLE_HOME ||
                (frog.state === STATES.ANTICIPATION && frog.nextState === STATES.JUMPING_TO_BTN);
            const surfaceY = isAtHome ? (homeWorld.y + 0.08 + pondBob) : btnTopWorld.y;
            const heightAbove = Math.max(0, frog.pos.y - surfaceY);
            const shadowScale = Math.max(0.32, 1 - heightAbove / 3.4);
            frogShadowMesh.position.set(frog.pos.x, surfaceY + 0.015, frog.pos.z);
            frogShadowMesh.scale.setScalar(shadowScale);
            shadowMat.opacity = 0.24 * shadowScale;

            // -----------------------------------------------------------------
            // D. UPDATE 3D WATER SPLASH DROPLETS & CONCENTRIC RIPPLES
            // -----------------------------------------------------------------
            for (let i = waterDroplets.length - 1; i >= 0; i--) {
                const d = waterDroplets[i];
                d.age += dt;
                const p = d.age / d.maxAge;
                if (p >= 1) {
                    scene.remove(d.mesh);
                    waterDroplets.splice(i, 1);
                } else {
                    d.vel.y -= 11.8 * dt; // Crisp gravity arc
                    d.mesh.position.addScaledVector(d.vel, dt);

                    // Orient droplet along its flight direction
                    const speed = d.vel.length();
                    if (speed > 0.05) {
                        const dir = d.vel.clone().normalize();
                        d.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
                    }

                    const fadeScale = d.baseScale * (1 - p * 0.78);
                    d.mesh.scale.setScalar(Math.max(0.05, fadeScale));
                }
            }

            for (let i = waterRipples.length - 1; i >= 0; i--) {
                const r = waterRipples[i];
                r.age += dt;
                if (r.age < 0) {
                    r.mesh.visible = false;
                    continue;
                }
                r.mesh.visible = true;
                const p = r.age / r.maxAge;
                if (p >= 1) {
                    scene.remove(r.mesh);
                    r.mesh.geometry.dispose();
                    r.mesh.material.dispose();
                    waterRipples.splice(i, 1);
                } else {
                    const easeOut = 1 - Math.pow(1 - p, 2);
                    const s = 0.75 + easeOut * r.maxScale;
                    r.mesh.scale.set(s, s, 1);
                    r.mesh.material.opacity = (1 - p) * 0.85;
                }
            }

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        }

        window.addEventListener('load', () => {
            initScenePositions();
            requestAnimationFrame(animate);
        });