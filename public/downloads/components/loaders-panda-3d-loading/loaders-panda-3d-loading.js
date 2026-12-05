// =========================================================================
        // 1. PANDA VFX DOCS DATA & INTERACTION
        // =========================================================================
        const DOC_SNIPPETS = {
            css: {
                label: 'Segmented Bamboo Fill & Sprout Keyframes',
                btnLabel: 'Copy CSS',
                code: `/* Segmented Bamboo Progress Fill with Pale Node Joints */
.bamboo-fill {
  background:
    repeating-linear-gradient(90deg, transparent 0 42px,
      rgba(212, 233, 184, 0.92) 42px 46px, rgba(63, 45, 36, 0.35) 46px 48px),
    linear-gradient(180deg, #95CC78 0%, #7BB661 52%, #5B9446 100%);
  transition: width 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes sproutBob {
  0%, 100% { transform: translateY(-50%) rotate(-8deg) scale(1); }
  50%      { transform: translateY(calc(-50% - 3px)) rotate(10deg) scale(1.08); }
}`
            },
            rig: {
                label: '3D Rig Hierarchy (Panda, Bamboo & Crumbs)',
                btnLabel: 'Copy Rig Code',
                code: `// Palette: Cream #FAF9E6 | Espresso #3F2D24 | Bamboo #7BB661 | Blush #F4A9A0
const pandaRoot = new THREE.Group();       // Pivot at ground y = 0 (squash/bounce)
const bodyGroup = new THREE.Group();       // Torso, shoulder torus saddle, splayed legs + paw pads
const leftArmPivot = new THREE.Group();    // (-0.62, 1.02, 0.14) clasps bamboo at (-0.17, 0.82, 0.76)
const rightArmPivot = new THREE.Group();   // (+0.62, 1.02, 0.14) clasps bamboo at (+0.17, 0.82, 0.76)
const heldBambooGroup = new THREE.Group(); // 4 stacked segments + node rings + leaves at (0, 0.78, 0.80)
const headPivot = new THREE.Group();       // (0, 1.50, 0.06) cursor tracking + wiggling ears
// faceFront: tilted dark eye patches, glossy awake eyes, light '^ ^' happy chewing arcs,
// rosy cheeks, cream muzzle puff, nose, ':3' upper smile & hinged pink chewing jaw.`
            },
            prompt: {
                label: 'Agent Prompt (Recreate 3D Panda Loader)',
                btnLabel: 'Copy Prompt',
                code: `Build a complete, self-contained single-file HTML/CSS/JS interactive 3D Loading Screen web app using Three.js (r128) and Tailwind CSS with a warm dotted cream paper cel-shaded 3D sticker aesthetic (#F3EFE0 background, #FAF9E6 cream fur, #3F2D24 espresso outlines/patches, #C8E0C8 sage backdrop disc, #7BB661 bamboo green, #D4E9B8 bamboo nodes, #5B9446 deep leaf green, #F4A9A0 blush, #E88989 pink inner mouth). Include:
1. Verified non-clipping 3D panda rig: plump cream torso, horizontal dark-brown shoulder saddle torus, forward-splayed dark-brown legs with cream/blush paw pads, articulated arms clasping a 4-segment 3D bamboo stalk, cursor-tracking head with wiggling ears, tilted oval eye patches, glossy awake eyes + light cream '^ ^' chewing arcs + 'u u' blink arcs, rosy cheeks, muzzle puff, nose, and articulated ':3' chewing mouth with pink interior.
2. Eating & falling bamboo animations: each bite shrinks the top bamboo segment with 3D crumbs, DOM leaf/Munch! bursts, and synthesized Web Audio woody crunch; finishing a stalk or clicking Drop Bamboo drops a fresh 3D segmented bamboo stalk from above with wind streaks, open-arm catch recoil, and impact ring; plus 10 ambient drifting 3D bamboo leaves.
3. Tactile segmented bamboo progress bar (0% to 100%) with bobbing leaf sprout, dynamic loading text, Drop Bamboo / Replay Loading / Auto Loop controls, 100% double-bounce celebration chime, and a collapsible 'PANDA VFX DOCS' drawer.`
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
                btn.classList.toggle('bg-[#3F2D24]', active);
                btn.classList.toggle('text-[#FAF9E6]', active);
                btn.classList.toggle('text-[#3F2D24]', !active);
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
        // 2. WEB AUDIO SYNTHESIZER (Woody Bamboo Crunch, Whoosh, Catch Pop & Chime)
        // =========================================================================
        class PandaAudio {
            constructor() {
                this.ctx = null;
                this.muted = false;
                this.noiseBuffer = null;
            }
            init() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    this.ctx = new AudioCtx();
                    const sr = this.ctx.sampleRate;
                    const len = Math.floor(sr * 0.35);
                    this.noiseBuffer = this.ctx.createBuffer(1, len, sr);
                    const data = this.noiseBuffer.getChannelData(0);
                    for (let i = 0; i < len; i++) {
                        data[i] = Math.random() * 2 - 1;
                    }
                }
                if (this.ctx.state === 'suspended') this.ctx.resume();
            }
            playCrunch() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                // Two crisp woody snap-crunch pulses
                [0, 0.055].forEach((offset, i) => {
                    const start = now + offset;
                    const src = this.ctx.createBufferSource();
                    src.buffer = this.noiseBuffer;

                    const filter = this.ctx.createBiquadFilter();
                    filter.type = 'bandpass';
                    filter.frequency.setValueAtTime(i === 0 ? 1550 : 1200, start);
                    filter.Q.value = 2.4;

                    const gain = this.ctx.createGain();
                    gain.gain.setValueAtTime(0.001, start);
                    gain.gain.linearRampToValueAtTime(i === 0 ? 0.16 : 0.11, start + 0.008);
                    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.065);

                    src.connect(filter);
                    filter.connect(gain);
                    gain.connect(this.ctx.destination);
                    src.start(start);
                    src.stop(start + 0.075);

                    // Subtle hollow woody knock tone
                    const osc = this.ctx.createOscillator();
                    const oGain = this.ctx.createGain();
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(i === 0 ? 480 : 390, start);
                    osc.frequency.exponentialRampToValueAtTime(220, start + 0.045);
                    oGain.gain.setValueAtTime(0.07, start);
                    oGain.gain.exponentialRampToValueAtTime(0.001, start + 0.05);
                    osc.connect(oGain);
                    oGain.connect(this.ctx.destination);
                    osc.start(start);
                    osc.stop(start + 0.055);
                });
            }
            playWhoosh() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const src = this.ctx.createBufferSource();
                src.buffer = this.noiseBuffer;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(1100, now);
                filter.frequency.exponentialRampToValueAtTime(360, now + 0.28);
                filter.Q.value = 1.4;

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.09, now + 0.06);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.30);

                src.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                src.start(now);
                src.stop(now + 0.32);
            }
            playCatchPop() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(240, now);
                osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
                osc.frequency.exponentialRampToValueAtTime(360, now + 0.16);
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.18);
            }
            playCompleteChime() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
                    const start = now + idx * 0.085;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, start);
                    gain.gain.setValueAtTime(0.001, start);
                    gain.gain.linearRampToValueAtTime(0.095, start + 0.025);
                    gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.45);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(start);
                    osc.stop(start + 0.48);
                });
            }
        }
        const audio = new PandaAudio();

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

        const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 1.45, 10.6);
        camera.lookAt(0, 0.45, 0);

        // Warm Cozy Studio Lighting + Soft Sage Fill
        const ambientLight = new THREE.AmbientLight(0xFFFDF5, 0.74);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xFFF6E5, 0.76);
        keyLight.position.set(4, 8, 7);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xC8E0C8, 0.40);
        fillLight.position.set(-6, 3, 5);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xFFFFFF, 0.44);
        rimLight.position.set(0, 5, -6);
        scene.add(rimLight);

        // 3-Tone Cel Gradient Map
        function createToonGradient() {
            const data = new Uint8Array([
                205, 200, 194, 255,
                242, 240, 236, 255,
                255, 255, 255, 255
            ]);
            const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
            tex.minFilter = THREE.NearestFilter;
            tex.magFilter = THREE.NearestFilter;
            tex.needsUpdate = true;
            return tex;
        }
        const toonGradient = createToonGradient();

        // Exact Panda & Bamboo Materials
        const matCream = new THREE.MeshToonMaterial({ color: 0xFAF9E6, gradientMap: toonGradient });
        const matEspresso = new THREE.MeshToonMaterial({ color: 0x3F2D24, gradientMap: toonGradient });
        const matEyeDark = new THREE.MeshBasicMaterial({ color: 0x1D1410 });
        const matBlush = new THREE.MeshToonMaterial({ color: 0xF4A9A0, gradientMap: toonGradient });
        const matMouthPink = new THREE.MeshBasicMaterial({ color: 0xE88989 });
        const matBamboo = new THREE.MeshToonMaterial({ color: 0x7BB661, gradientMap: toonGradient });
        const matBambooNode = new THREE.MeshToonMaterial({ color: 0xD4E9B8, gradientMap: toonGradient });
        const matLeafDeep = new THREE.MeshToonMaterial({ color: 0x5B9446, gradientMap: toonGradient });
        const matWhite = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
        const matOutline = new THREE.MeshBasicMaterial({ color: 0x3F2D24, side: THREE.BackSide });

        // Helper: Sculptural Mesh with Inverted-Hull Espresso Outline
        function createOutlinedMesh(geometry, material, outlineThickness = 0.030) {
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
        // 4. BUILD THE VERIFIED 3D PANDA RIG (Zero Clipping / Zero Z-Fighting!)
        // =========================================================================
        const pandaRoot = new THREE.Group(); // Pivot at ground y = 0
        scene.add(pandaRoot);

        // Soft Contact Shadow Disc under Panda
        const shadowGeo = new THREE.CircleGeometry(0.95, 32);
        const shadowMat = new THREE.MeshBasicMaterial({
            color: 0x3F2D24,
            transparent: true,
            opacity: 0.20,
            depthWrite: false
        });
        const pandaShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        pandaShadowMesh.rotation.x = -Math.PI / 2;
        scene.add(pandaShadowMesh);

        // --- A. BODY GROUP ---
        const bodyGroup = new THREE.Group();
        pandaRoot.add(bodyGroup);

        // Plump Rounded Cream Torso (SphereGeometry(0.76) scaled (1.04, 0.96, 0.90) at (0, 0.74, 0))
        const torsoGeo = new THREE.SphereGeometry(0.76, 36, 28);
        torsoGeo.scale(1.04, 0.96, 0.90);
        const torsoMesh = createOutlinedMesh(torsoGeo, matCream, 0.030);
        torsoMesh.position.set(0, 0.74, 0);
        bodyGroup.add(torsoMesh);

        // Dark-Brown Upper Shoulder Saddle / Band seamlessly connecting torso to arms
        const saddleGeo = new THREE.TorusGeometry(0.56, 0.21, 16, 32);
        saddleGeo.rotateX(Math.PI / 2); // Wrap horizontally around upper chest & back
        saddleGeo.scale(1.05, 0.95, 0.86);
        const saddleMesh = createOutlinedMesh(saddleGeo, matEspresso, 0.024);
        saddleMesh.position.set(0, 1.05, 0);
        bodyGroup.add(saddleMesh);

        // Sitting Forward-Splayed Chubby Dark-Brown Legs with Cute Cream/Blush Paw Pads
        function createSittingLeg(sideSign) {
            const legGroup = new THREE.Group();
            legGroup.position.set(sideSign * 0.46, 0.25, 0.44);
            legGroup.rotation.y = sideSign * 0.26;

            const legGeo = new THREE.SphereGeometry(0.29, 22, 18);
            legGeo.scale(0.95, 0.88, 1.12);
            legGroup.add(createOutlinedMesh(legGeo, matEspresso, 0.036));

            // Main Cream-Blush Paw Pad cleanly proud of front sole (z = +0.325)
            const mainPadGeo = new THREE.SphereGeometry(0.125, 16, 14);
            mainPadGeo.scale(1.05, 0.86, 0.32);
            const mainPad = new THREE.Mesh(mainPadGeo, matCream);
            mainPad.position.set(0, -0.04, 0.318);
            legGroup.add(mainPad);

            const innerBlushPad = new THREE.Mesh(mainPadGeo, matBlush);
            innerBlushPad.scale.set(0.72, 0.72, 0.72);
            innerBlushPad.position.set(0, -0.04, 0.335);
            legGroup.add(innerBlushPad);

            // 3 Cute Toe Beans Above Main Pad
            const toeGeo = new THREE.SphereGeometry(0.046, 12, 10);
            toeGeo.scale(1.0, 1.0, 0.45);
            [
                [-0.095, 0.095, 0.30],
                [0.0, 0.125, 0.312],
                [0.095, 0.095, 0.30]
            ].forEach(([tx, ty, tz]) => {
                const bean = new THREE.Mesh(toeGeo, matCream);
                bean.position.set(tx, ty, tz);
                legGroup.add(bean);
            });

            return legGroup;
        }

        const leftLeg = createSittingLeg(-1);
        const rightLeg = createSittingLeg(1);
        bodyGroup.add(leftLeg, rightLeg);

        // Small Round Cream Tail in Back
        const tailGeo = new THREE.SphereGeometry(0.18, 18, 14);
        const tailMesh = createOutlinedMesh(tailGeo, matCream, 0.045);
        tailMesh.position.set(0, 0.34, -0.68);
        bodyGroup.add(tailMesh);

        // --- B. ARTICULATED FRONT ARMS CLASPING THE BAMBOO STALK ---
        function createFrontArm(sideSign) {
            // Pivot at shoulder (±0.62, 1.02, 0.14)
            const armPivot = new THREE.Group();
            armPivot.position.set(sideSign * 0.62, 1.02, 0.14);

            // Target paw position in bodyGroup space: (±0.17, 0.82, 0.76)
            // Local vector from pivot to paw: (-sideSign * 0.45, -0.20, +0.62)
            const pawLocal = new THREE.Vector3(-sideSign * 0.45, -0.20, 0.62);
            const armLen = pawLocal.length();

            // Shoulder Cap
            const shoulderGeo = new THREE.SphereGeometry(0.22, 18, 16);
            armPivot.add(createOutlinedMesh(shoulderGeo, matEspresso, 0.036));

            // Sculpted Arm Cylinder oriented directly from shoulder to paw
            const armCylGeo = new THREE.CylinderGeometry(0.185, 0.175, armLen * 0.86, 18);
            const armCyl = createOutlinedMesh(armCylGeo, matEspresso, 0.038);
            const midPt = pawLocal.clone().multiplyScalar(0.48);
            armCyl.position.copy(midPt);
            armCyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pawLocal.clone().normalize());
            armPivot.add(armCyl);

            // Rounded Front Paw Sphere clasping bamboo
            const pawGeo = new THREE.SphereGeometry(0.185, 18, 16);
            pawGeo.scale(1.02, 0.92, 1.06);
            const pawMesh = createOutlinedMesh(pawGeo, matEspresso, 0.038);
            pawMesh.position.copy(pawLocal);
            armPivot.add(pawMesh);

            return armPivot;
        }

        const leftArmPivot = createFrontArm(-1);
        const rightArmPivot = createFrontArm(1);
        bodyGroup.add(leftArmPivot, rightArmPivot);

        // --- C. HEAD PIVOT (Cursor Tracking + Chewing Bob + Wiggling Ears) ---
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 1.50, 0.06);
        bodyGroup.add(headPivot);

        // Wide Chubby Cream Head Sphere (radius 0.84, scaled (1.14, 0.95, 0.94))
        const headGeo = new THREE.SphereGeometry(0.84, 36, 28);
        headGeo.scale(1.14, 0.95, 0.94);
        const headMesh = createOutlinedMesh(headGeo, matCream, 0.028);
        headPivot.add(headMesh);

        // Individual Wiggling Dark-Brown Panda Ears
        function createPandaEar(sideSign) {
            const earPivot = new THREE.Group();
            earPivot.position.set(sideSign * 0.66, 0.68, -0.02);

            const earGeo = new THREE.SphereGeometry(0.27, 22, 18);
            earGeo.scale(1.05, 0.96, 0.62);
            const earMesh = createOutlinedMesh(earGeo, matEspresso, 0.036);
            earMesh.position.set(0, 0.03, 0);
            earPivot.add(earMesh);

            return earPivot;
        }

        const leftEarPivot = createPandaEar(-1);
        const rightEarPivot = createPandaEar(1);
        headPivot.add(leftEarPivot, rightEarPivot);

        // --- D. CRISP NON-CLIPPING FACIAL FEATURES ---
        const faceFront = new THREE.Group();
        headPivot.add(faceFront);

        // 1. Dark-Brown Tilted Oval Eye Patches hugging head curvature cleanly
        const eyePatchGeo = new THREE.SphereGeometry(0.23, 22, 18);
        eyePatchGeo.scale(0.82, 1.06, 0.34);

        const leftEyePatch = new THREE.Mesh(eyePatchGeo, matEspresso);
        leftEyePatch.position.set(-0.34, 0.06, 0.725);
        leftEyePatch.rotation.set(-0.06, -0.32, -0.22);
        faceFront.add(leftEyePatch);

        const rightEyePatch = new THREE.Mesh(eyePatchGeo, matEspresso);
        rightEyePatch.position.set(0.34, 0.06, 0.725);
        rightEyePatch.rotation.set(-0.06, 0.32, 0.22);
        faceFront.add(rightEyePatch);

        // 2. Awake Glossy Eyes + Crisp White Highlights (proud of patches)
        const eyesAwakeGroup = new THREE.Group();
        faceFront.add(eyesAwakeGroup);

        const eyeBallGeo = new THREE.SphereGeometry(0.088, 18, 16);
        eyeBallGeo.scale(1.0, 1.05, 0.58);
        const hiMainGeo = new THREE.SphereGeometry(0.028, 12, 12);
        const hiSubGeo = new THREE.SphereGeometry(0.014, 10, 10);

        function createAwakeEye(xPos) {
            const g = new THREE.Group();
            g.position.set(xPos, 0.07, 0.785);
            g.add(new THREE.Mesh(eyeBallGeo, matEyeDark));
            const h1 = new THREE.Mesh(hiMainGeo, matWhite);
            h1.position.set(-0.026, 0.030, 0.048);
            const h2 = new THREE.Mesh(hiSubGeo, matWhite);
            h2.position.set(0.022, -0.022, 0.046);
            g.add(h1, h2);
            return g;
        }
        const leftAwakeEye = createAwakeEye(-0.32);
        const rightAwakeEye = createAwakeEye(0.32);
        eyesAwakeGroup.add(leftAwakeEye, rightAwakeEye);

        // 3. Happy '^ ^' Upward Chewing Arcs (Light Cream so they pop clearly on dark eye patches!)
        const eyesHappyGroup = new THREE.Group();
        eyesHappyGroup.visible = false;
        faceFront.add(eyesHappyGroup);

        function createPandaEyeArc(xPos, archUp) {
            const midY = archUp ? 0.052 : -0.048;
            const endY = archUp ? -0.015 : 0.018;
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(-0.078, endY, -0.015),
                new THREE.Vector3(0, midY, 0.022),
                new THREE.Vector3(0.078, endY, -0.015)
            );
            const tubeGeo = new THREE.TubeGeometry(curve, 14, 0.022, 8, false);
            const mesh = new THREE.Mesh(tubeGeo, matCream);
            mesh.position.set(xPos, 0.07, 0.802);
            return mesh;
        }
        eyesHappyGroup.add(createPandaEyeArc(-0.32, true));
        eyesHappyGroup.add(createPandaEyeArc(0.32, true));

        // 4. Soft 'u u' Blink Arcs
        const eyesBlinkGroup = new THREE.Group();
        eyesBlinkGroup.visible = false;
        faceFront.add(eyesBlinkGroup);
        eyesBlinkGroup.add(createPandaEyeArc(-0.32, false));
        eyesBlinkGroup.add(createPandaEyeArc(0.32, false));

        // 5. Rosy Pink Oval Blush Cheeks (#F4A9A0)
        const blushGeo = new THREE.SphereGeometry(0.14, 18, 14);
        blushGeo.scale(1.18, 0.66, 0.34);

        const leftBlush = new THREE.Mesh(blushGeo, matBlush);
        leftBlush.position.set(-0.54, -0.14, 0.66);
        leftBlush.rotation.y = -0.52;
        faceFront.add(leftBlush);

        const rightBlush = new THREE.Mesh(blushGeo, matBlush);
        rightBlush.position.set(0.54, -0.14, 0.66);
        rightBlush.rotation.y = 0.52;
        faceFront.add(rightBlush);

        // 6. Cream Muzzle Puff & Dark-Brown Rounded Nose
        const muzzleGeo = new THREE.SphereGeometry(0.22, 22, 16);
        muzzleGeo.scale(1.22, 0.78, 0.44);
        const muzzleMesh = new THREE.Mesh(muzzleGeo, matCream);
        muzzleMesh.position.set(0, -0.11, 0.745);
        faceFront.add(muzzleMesh);

        const noseGeo = new THREE.SphereGeometry(0.082, 18, 14);
        noseGeo.scale(1.28, 0.82, 0.72);
        const noseMesh = new THREE.Mesh(noseGeo, matEspresso);
        noseMesh.position.set(0, -0.03, 0.855);
        faceFront.add(noseMesh);

        // 7. Articulated Chewing ':3' Mouth with Hinged Pink Inner Mouth
        const mouthGroup = new THREE.Group();
        mouthGroup.position.set(0, -0.14, 0.842);
        faceFront.add(mouthGroup);

        // Tiny vertical philtrum
        const philtrum = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.065, 10), matEspresso);
        philtrum.position.set(0, 0.045, 0.008);
        mouthGroup.add(philtrum);

        // Upper ':3' Smile Curves with Rounded End-Caps
        function createSmileHalf(sign) {
            const g = new THREE.Group();
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(0, 0.02, 0.012),
                new THREE.Vector3(sign * 0.065, -0.045, 0.012),
                new THREE.Vector3(sign * 0.13, 0.012, -0.012)
            );
            g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.020, 8, false), matEspresso));
            const cap = new THREE.Mesh(new THREE.SphereGeometry(0.020, 10, 10), matEspresso);
            cap.position.set(sign * 0.13, 0.012, -0.012);
            g.add(cap);
            return g;
        }
        mouthGroup.add(createSmileHalf(-1), createSmileHalf(1));

        // Articulated Lower Chewing Jaw (opens rhythmically on every bite!)
        const jawPivot = new THREE.Group();
        jawPivot.position.set(0, -0.015, 0.0);
        mouthGroup.add(jawPivot);

        // Warm Pink Inner Mouth Cavity + Dark-Brown Rim
        const innerMouthGeo = new THREE.SphereGeometry(0.088, 16, 14);
        innerMouthGeo.scale(1.12, 0.92, 0.45);
        const innerMouthRim = new THREE.Mesh(innerMouthGeo, matEspresso);
        innerMouthRim.scale.set(1.16, 1.16, 0.92);
        innerMouthRim.position.set(0, -0.045, -0.002);
        jawPivot.add(innerMouthRim);

        const innerMouthPink = new THREE.Mesh(innerMouthGeo, matMouthPink);
        innerMouthPink.position.set(0, -0.048, 0.012);
        jawPivot.add(innerMouthPink);

        // =========================================================================
        // 5. HELD & FALLING 3D BAMBOO STALKS + AMBIENT LEAVES & 3D CRUMBS
        // =========================================================================
        function createBambooLeafMesh() {
            const leafGeo = new THREE.SphereGeometry(0.14, 14, 12);
            leafGeo.scale(1.75, 0.42, 0.22);
            return createOutlinedMesh(leafGeo, matLeafDeep, 0.055);
        }

        // Reusable builder for a 4-segment 3D Bamboo Stalk
        function buildBambooStalk() {
            const stalkGroup = new THREE.Group();
            const segments = [];
            const segH = 0.31;
            const segR = 0.105;

            for (let i = 0; i < 4; i++) {
                const segGroup = new THREE.Group();
                segGroup.position.set(0, (i - 1.2) * segH, 0);

                // Green bamboo cylinder segment
                const cylGeo = new THREE.CylinderGeometry(segR * 0.96, segR, segH * 0.94, 16);
                const cyl = createOutlinedMesh(cylGeo, matBamboo, 0.05);
                segGroup.add(cyl);

                // Pale vertical node joint ring at top of segment
                const nodeGeo = new THREE.TorusGeometry(segR * 1.02, 0.022, 10, 18);
                nodeGeo.rotateX(Math.PI / 2);
                const nodeRing = new THREE.Mesh(nodeGeo, matBambooNode);
                nodeRing.position.set(0, segH * 0.47, 0);
                segGroup.add(nodeRing);

                // Cute side bamboo leaves on upper segments
                if (i >= 1) {
                    const side = i % 2 === 0 ? 1 : -1;
                    const leaf = createBambooLeafMesh();
                    leaf.position.set(side * 0.20, segH * 0.34, 0.02);
                    leaf.rotation.set(0.15, side * -0.25, side * 0.42);
                    segGroup.add(leaf);

                    if (i === 3) {
                        const leaf2 = createBambooLeafMesh();
                        leaf2.scale.setScalar(0.82);
                        leaf2.position.set(-side * 0.18, segH * 0.42, -0.02);
                        leaf2.rotation.set(-0.1, side * 0.2, -side * 0.52);
                        segGroup.add(leaf2);
                    }
                }

                stalkGroup.add(segGroup);
                segments.push(segGroup);
            }
            return { group: stalkGroup, segments };
        }

        // Held Bamboo Stalk positioned cleanly between both front paws
        const heldBambooAnchor = new THREE.Group();
        heldBambooAnchor.position.set(0, 0.78, 0.80);
        heldBambooAnchor.rotation.set(-0.14, 0, 0.24);
        bodyGroup.add(heldBambooAnchor);

        const heldBamboo = buildBambooStalk();
        heldBambooAnchor.add(heldBamboo.group);

        // Falling Bamboo Stalk (drops from y = 6.5 into the panda's paws!)
        const fallingBamboo = buildBambooStalk();
        const fallingBambooGroup = new THREE.Group();
        fallingBambooGroup.add(fallingBamboo.group);
        fallingBambooGroup.visible = false;
        scene.add(fallingBambooGroup);

        // Vertical Wind Streak Lines attached to Falling Bamboo
        const windMat = new THREE.MeshBasicMaterial({
            color: 0xFAF9E6,
            transparent: true,
            opacity: 0.78
        });
        [[-0.28, 0.55, 0], [0.26, 0.72, 0.05], [0.02, 0.95, -0.08]].forEach(([wx, wy, wz]) => {
            const streak = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.85, 8), windMat);
            streak.position.set(wx, wy, wz);
            fallingBambooGroup.add(streak);
        });

        // 10 Ambient Drifting 3D Bamboo Leaves
        const ambientLeaves = [];
        for (let i = 0; i < 10; i++) {
            const leaf = createBambooLeafMesh();
            const s = 0.52 + Math.random() * 0.42;
            leaf.scale.setScalar(s);
            leaf.position.set(
                (Math.random() - 0.5) * 9.5,
                -2.2 + Math.random() * 8.0,
                -1.8 - Math.random() * 2.5
            );
            scene.add(leaf);
            ambientLeaves.push({
                mesh: leaf,
                baseX: leaf.position.x,
                speedY: 0.38 + Math.random() * 0.35,
                swaySpeed: 1.1 + Math.random() * 1.1,
                swayAmp: 0.35 + Math.random() * 0.45,
                phase: Math.random() * Math.PI * 2,
                rotSpeedX: (Math.random() - 0.5) * 1.8,
                rotSpeedZ: (Math.random() - 0.5) * 1.6
            });
        }

        // 3D Bamboo Crumbs & Catch Impact Rings
        const crumbs3D = [];
        const impactRings = [];
        const crumbGeo = new THREE.DodecahedronGeometry(0.058, 0);

        function spawn3DCrumbs(origin3D, count = 8) {
            for (let i = 0; i < count; i++) {
                const mat = i % 3 === 0 ? matBambooNode : (i % 3 === 1 ? matBamboo : matLeafDeep);
                const crumb = createOutlinedMesh(crumbGeo, mat, 0.08);
                crumb.position.copy(origin3D);
                const scale = 0.55 + Math.random() * 0.65;
                crumb.scale.setScalar(scale);
                scene.add(crumb);

                const angle = Math.random() * Math.PI * 2;
                const speed = 1.2 + Math.random() * 1.8;
                crumbs3D.push({
                    mesh: crumb,
                    vel: new THREE.Vector3(
                        Math.cos(angle) * speed,
                        1.8 + Math.random() * 2.2,
                        0.6 + Math.random() * 1.4
                    ),
                    rotVel: new THREE.Vector3(Math.random() * 7, Math.random() * 7, Math.random() * 7),
                    age: 0,
                    maxAge: 0.55 + Math.random() * 0.25,
                    baseScale: scale
                });
            }
        }

        function spawn3DImpactRing(pos3D, colorHex = 0x7BB661) {
            const ringGeo = new THREE.RingGeometry(0.24, 0.40, 32);
            const ringMat = new THREE.MeshBasicMaterial({
                color: colorHex,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.88,
                depthWrite: false
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.position.copy(pos3D);
            ring.position.y += 0.04;
            ring.rotation.x = -Math.PI / 2;
            scene.add(ring);
            impactRings.push({ mesh: ring, age: 0, maxAge: 0.48 });
        }

        // =========================================================================
        // 6. DOM SYNC, PARTICLES & LOADING SCREEN STATE MACHINE
        // =========================================================================
        const pandaAnchorEl = document.getElementById('pandaAnchor');
        const particleLayer = document.getElementById('particleLayer');
        const loadingHeading = document.getElementById('loadingHeading');
        const percentText = document.getElementById('percentText');
        const bambooFill = document.getElementById('bambooFill');
        const sproutAnchor = document.getElementById('sproutAnchor');
        const statusCaption = document.getElementById('statusCaption');
        const dropBambooBtn = document.getElementById('dropBambooBtn');
        const replayBtn = document.getElementById('replayBtn');
        const autoLoopBtn = document.getElementById('autoLoopBtn');
        const autoLoopDot = document.getElementById('autoLoopDot');
        const autoLoopText = document.getElementById('autoLoopText');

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

        function getPandaFloorWorld() {
            const rect = pandaAnchorEl.getBoundingClientRect();
            return screenToWorld3D(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, 0);
        }

        function spawnTextPop(worldPos, text, color = '#3F2D24') {
            const screen = world3DToScreen(worldPos);
            const el = document.createElement('div');
            el.className = 'munch-text-particle absolute font-black text-sm sm:text-base drop-shadow-sm whitespace-nowrap';
            el.style.left = `${screen.x}px`;
            el.style.top = `${screen.y}px`;
            el.style.color = color;
            el.style.setProperty('--px', `${(Math.random() - 0.5) * 44}px`);
            el.style.setProperty('--prot', `${Math.round((Math.random() - 0.5) * 24)}deg`);
            el.textContent = text;
            particleLayer.appendChild(el);
            setTimeout(() => el.remove(), 1260);
        }

        function spawnDomBurst(worldPos, count = 7, mode = 'leaves') {
            const screen = world3DToScreen(worldPos);
            for (let i = 0; i < count; i++) {
                const el = document.createElement('div');
                el.className = 'crumb-particle absolute';
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
                const dist = 34 + Math.random() * 34;
                const rot = Math.round((Math.random() - 0.5) * 180);
                el.style.left = `${screen.x}px`;
                el.style.top = `${screen.y}px`;
                el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
                el.style.setProperty('--ty', `${Math.sin(angle) * dist - 22}px`);
                el.style.setProperty('--rot', `${rot}deg`);

                if (mode === 'celebrate') {
                    if (i % 2 === 0) {
                        el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#F4A9A0" stroke="#3F2D24" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
                    } else {
                        el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#F9DC6B" stroke="#3F2D24" stroke-width="2"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"/></svg>`;
                    }
                } else {
                    if (i % 2 === 0) {
                        const fill = i % 4 === 0 ? '#7BB661' : '#5B9446';
                        el.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="${fill}" stroke="#3F2D24" stroke-width="2.2"><path d="M20 4C11 4 6 9 4 20c11-2 16-7 16-16z"/></svg>`;
                    } else {
                        el.innerHTML = `<div style="width:8px;height:8px;border-radius:3px;background:#D4E9B8;border:2px solid #3F2D24;"></div>`;
                    }
                }
                particleLayer.appendChild(el);
                setTimeout(() => el.remove(), 740);
            }
        }

        function setEyeMode(mode) {
            eyesAwakeGroup.visible = mode === 'awake';
            eyesHappyGroup.visible = mode === 'happy';
            eyesBlinkGroup.visible = mode === 'blink';
        }

        // Loading & Animation State
        const STATES = {
            FALLING_BAMBOO: 'FALLING_BAMBOO',
            CATCH_BOUNCE: 'CATCH_BOUNCE',
            MUNCHING: 'MUNCHING',
            CELEBRATE: 'CELEBRATE',
            FULL_IDLE: 'FULL_IDLE'
        };

        const loader = {
            progress: 0,
            targetProgress: 0,
            autoLoop: true,
            state: STATES.FALLING_BAMBOO,
            stateTimer: 0,
            segmentsLeft: 4,
            bitePhaseTimer: 0,
            biteTriggered: false,
            celebrateBounced: false,
            // 3D Physics & Transforms
            pos: new THREE.Vector3(0, -0.5, 0),
            scaleX: 1,
            scaleY: 1,
            scaleZ: 1,
            velScaleX: 0,
            velScaleY: 0,
            targetScaleX: 1,
            targetScaleY: 1,
            headYaw: 0,
            headPitch: 0,
            headRoll: 0,
            earWiggle: 0,
            armOpen: 0,
            armLift: 0,
            jawOpen: 0,
            blinkTimer: 2.2
        };

        // Cursor 3D Look-At Tracking
        const pointer = { x: 0, y: 0 };
        window.addEventListener('pointermove', (e) => {
            pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        function syncHeldBambooVisuals() {
            heldBamboo.segments.forEach((seg, idx) => {
                if (idx < loader.segmentsLeft) {
                    seg.visible = true;
                    seg.scale.set(1, 1, 1);
                } else {
                    seg.visible = false;
                }
            });
            heldBambooAnchor.visible = loader.segmentsLeft > 0 && loader.state !== STATES.FALLING_BAMBOO;
        }

        function updateLoadingUI() {
            const pct = Math.min(100, Math.max(0, Math.round(loader.progress)));
            percentText.textContent = `${pct}%`;
            bambooFill.style.width = `${loader.progress.toFixed(1)}%`;

            // Keep sprout neatly inside track bounds
            const clampedLeft = Math.max(4, Math.min(96, loader.progress));
            sproutAnchor.style.left = `${clampedLeft}%`;

            if (pct >= 100) {
                loadingHeading.textContent = 'LOADED!';
                statusCaption.textContent = 'All loaded! Happy Panda!';
            } else if (pct >= 75) {
                loadingHeading.textContent = 'LOADING...';
                statusCaption.textContent = 'Almost full... saving the best stalks!';
            } else if (pct >= 30) {
                loadingHeading.textContent = 'LOADING...';
                statusCaption.textContent = 'Munching crispy bamboo stalks...';
            } else {
                loadingHeading.textContent = 'LOADING...';
                statusCaption.textContent = 'Gathering fresh bamboo...';
            }
        }

        function triggerBambooDrop(boostProgress = false) {
            if (loader.state === STATES.FALLING_BAMBOO) return;

            // If already at 100%, clicking Drop Bamboo starts a fresh run!
            if (loader.progress >= 99.5) {
                loader.progress = 0;
                loader.targetProgress = 8;
            } else if (boostProgress) {
                loader.targetProgress = Math.min(100, loader.targetProgress + 12);
            }

            loader.state = STATES.FALLING_BAMBOO;
            loader.stateTimer = 0;
            loader.segmentsLeft = 4;
            heldBambooAnchor.visible = false;
            fallingBambooGroup.visible = true;
            setEyeMode('awake');
            audio.playWhoosh();
        }

        function replayLoading() {
            loader.progress = 0;
            loader.targetProgress = 0;
            loader.segmentsLeft = 4;
            loader.bitePhaseTimer = 0;
            loader.biteTriggered = false;
            loader.celebrateBounced = false;
            updateLoadingUI();
            triggerBambooDrop(false);
        }

        // Control Listeners
        dropBambooBtn.addEventListener('click', () => triggerBambooDrop(true));
        replayBtn.addEventListener('click', replayLoading);

        autoLoopBtn.addEventListener('click', () => {
            loader.autoLoop = !loader.autoLoop;
            autoLoopText.textContent = `Auto Loop: ${loader.autoLoop ? 'ON' : 'OFF'}`;
            autoLoopDot.classList.toggle('bg-[#7BB661]', loader.autoLoop);
            autoLoopDot.classList.toggle('bg-[#F4A9A0]', !loader.autoLoop);
            if (loader.autoLoop && loader.state === STATES.FULL_IDLE) {
                replayLoading();
            }
        });

        // Clicking directly on the 3D Panda drops fresh bamboo (or replays if full)!
        window.addEventListener('pointerdown', (e) => {
            const pandaCenter = world3DToScreen(loader.pos.clone().add(new THREE.Vector3(0, 1.15, 0)));
            const dist = Math.hypot(e.clientX - pandaCenter.x, e.clientY - pandaCenter.y);
            if (dist < 105 && !e.target.closest('button') && !e.target.closest('#docsDrawer')) {
                triggerBambooDrop(true);
            }
        });

        // =========================================================================
        // 7. MAIN 60FPS 3D ANIMATION LOOP
        // =========================================================================
        let lastTime = performance.now();

        function initScene() {
            loader.pos.copy(getPandaFloorWorld());
            updateLoadingUI();
            triggerBambooDrop(false);
        }

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            loader.pos.copy(getPandaFloorWorld());
        });

        function animate(now) {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const timeSec = now / 1000;

            const floorPos = getPandaFloorWorld();
            loader.pos.lerp(floorPos, 10 * dt);
            loader.stateTimer += dt;

            // Smoothly interpolate displayed loading progress toward targetProgress
            if (loader.progress < loader.targetProgress) {
                loader.progress = Math.min(loader.targetProgress, loader.progress + 34 * dt);
                updateLoadingUI();
            }

            // -----------------------------------------------------------------
            // A. STATE MACHINE (FALLING BAMBOO -> CATCH -> MUNCH -> CELEBRATE)
            // -----------------------------------------------------------------
            let jumpOffsetY = 0;

            switch (loader.state) {
                case STATES.FALLING_BAMBOO: {
                    const dropDur = 0.56;
                    const t = Math.min(loader.stateTimer / dropDur, 1);
                    const easeIn = t * t * (2.2 - 1.2 * t);

                    // Target catch point in world space (front of panda chest)
                    const catchWorld = loader.pos.clone().add(new THREE.Vector3(0, 0.80, 0.80));
                    const startY = catchWorld.y + 5.6;

                    fallingBambooGroup.visible = true;
                    fallingBambooGroup.position.set(
                        catchWorld.x,
                        startY + (catchWorld.y - startY) * easeIn,
                        catchWorld.z
                    );
                    fallingBambooGroup.rotation.set(
                        -0.14,
                        (1 - t) * Math.PI * 1.6,
                        0.24 + (1 - t) * 0.45
                    );

                    // Panda looks up excitedly & opens arms wide to catch!
                    loader.headPitch += (-0.34 - loader.headPitch) * 10 * dt;
                    loader.headYaw += ((pointer.x * 0.20) - loader.headYaw) * 6 * dt;
                    loader.headRoll = Math.sin(timeSec * 8) * 0.05;
                    loader.armOpen += (0.58 - loader.armOpen) * 12 * dt;
                    loader.armLift += (0.28 - loader.armLift) * 10 * dt;
                    loader.jawOpen += (0.18 - loader.jawOpen) * 10 * dt;
                    loader.earWiggle = Math.sin(timeSec * 14) * 0.14;
                    loader.targetScaleX = 0.96;
                    loader.targetScaleY = 1.05;

                    if (t >= 1) {
                        fallingBambooGroup.visible = false;
                        loader.segmentsLeft = 4;
                        syncHeldBambooVisuals();

                        // Lively catch recoil + leaf burst + ring
                        loader.scaleX = 1.24;
                        loader.scaleY = 0.78;
                        audio.playCatchPop();
                        spawn3DImpactRing(loader.pos, 0x7BB661);
                        spawnDomBurst(catchWorld, 7, 'leaves');
                        spawnTextPop(loader.pos.clone().add(new THREE.Vector3(0.55, 2.05, 0.2)), 'Got it!', '#5B9446');

                        loader.state = STATES.CATCH_BOUNCE;
                        loader.stateTimer = 0;
                    }
                    break;
                }

                case STATES.CATCH_BOUNCE: {
                    const dur = 0.24;
                    const t = Math.min(loader.stateTimer / dur, 1);

                    loader.targetScaleX = 1.0;
                    loader.targetScaleY = 1.0;
                    loader.armOpen += (0 - loader.armOpen) * 16 * dt;
                    loader.armLift += (0.08 - loader.armLift) * 12 * dt;
                    loader.headPitch += (0.04 - loader.headPitch) * 12 * dt;
                    loader.jawOpen += (0 - loader.jawOpen) * 14 * dt;

                    if (t >= 1) {
                        loader.state = STATES.MUNCHING;
                        loader.stateTimer = 0;
                        loader.bitePhaseTimer = 0;
                        loader.biteTriggered = false;
                    }
                    break;
                }

                case STATES.MUNCHING: {
                    const biteCycleDur = 0.72;
                    loader.bitePhaseTimer += dt;
                    const p = Math.min(loader.bitePhaseTimer / biteCycleDur, 1);

                    // Lift bamboo to mouth during first half, chomp at p = 0.42!
                    const liftCurve = Math.sin(p * Math.PI);
                    loader.armLift = liftCurve * 0.34;
                    loader.armOpen += (0 - loader.armOpen) * 12 * dt;

                    // Expressive chewing jaw & happy '^ ^' squint during chomp
                    if (p < 0.38) {
                        loader.jawOpen = (p / 0.38) * 0.95;
                        setEyeMode('awake');
                    } else if (p < 0.68) {
                        // Crisp rhythmic chomp-chomp!
                        loader.jawOpen = Math.abs(Math.sin((p - 0.38) * 26)) * 0.55;
                        setEyeMode('happy');
                    } else {
                        loader.jawOpen += (0 - loader.jawOpen) * 14 * dt;
                        setEyeMode('awake');
                    }

                    // Trigger bite effect right at chomp apex
                    if (p >= 0.42 && !loader.biteTriggered) {
                        loader.biteTriggered = true;
                        loader.scaleX = 1.12;
                        loader.scaleY = 0.90;
                        audio.playCrunch();

                        const mouthWorld = loader.pos.clone().add(new THREE.Vector3(0, 1.32, 0.92));
                        spawn3DCrumbs(mouthWorld, 8);
                        spawnDomBurst(mouthWorld, 6, 'leaves');

                        const words = ['Munch!', 'Crunch!', 'Nom!', 'Yum!'];
                        spawnTextPop(
                            loader.pos.clone().add(new THREE.Vector3((Math.random() > 0.5 ? 0.65 : -0.65), 1.95, 0.25)),
                            words[Math.floor(Math.random() * words.length)],
                            '#3F2D24'
                        );

                        // Advance loading progress with every bite (10% - 14% per bite -> ~2 stalks to reach 100%)
                        loader.targetProgress = Math.min(100, loader.targetProgress + 12.5);
                        loader.segmentsLeft = Math.max(0, loader.segmentsLeft - 1);
                    }

                    // Shrink the bitten top segment smoothly right after chomp
                    if (p >= 0.42 && loader.segmentsLeft < 4) {
                        const eatenSeg = heldBamboo.segments[loader.segmentsLeft];
                        if (eatenSeg) {
                            const shrink = Math.max(0.01, 1 - (p - 0.42) / 0.22);
                            eatenSeg.scale.setScalar(shrink);
                            if (shrink <= 0.05) eatenSeg.visible = false;
                        }
                    }

                    // Head bob + cursor look-at + ear wiggle while munching
                    loader.headYaw += ((pointer.x * 0.32) - loader.headYaw) * 7 * dt;
                    loader.headPitch += ((0.10 + liftCurve * 0.12 - pointer.y * 0.14) - loader.headPitch) * 9 * dt;
                    loader.headRoll = Math.sin(p * Math.PI * 2) * 0.10;
                    loader.earWiggle = Math.sin(p * Math.PI * 4) * 0.16;
                    loader.targetScaleX = 1 + Math.sin(p * Math.PI) * 0.04;
                    loader.targetScaleY = 1 - Math.sin(p * Math.PI) * 0.03;

                    // End of bite cycle: decide next action
                    if (p >= 1) {
                        loader.bitePhaseTimer = 0;
                        loader.biteTriggered = false;
                        syncHeldBambooVisuals();

                        if (loader.targetProgress >= 100) {
                            loader.progress = 100;
                            loader.segmentsLeft = 0;
                            syncHeldBambooVisuals();
                            updateLoadingUI();

                            loader.state = STATES.CELEBRATE;
                            loader.stateTimer = 0;
                            loader.celebrateBounced = false;
                            setEyeMode('happy');
                            audio.playCompleteChime();
                            spawn3DImpactRing(loader.pos, 0xF9DC6B);
                            spawnDomBurst(loader.pos.clone().add(new THREE.Vector3(0, 1.5, 0.3)), 10, 'celebrate');
                            spawnTextPop(loader.pos.clone().add(new THREE.Vector3(0.62, 2.15, 0.2)), 'Nom nom!', '#5B9446');
                        } else if (loader.segmentsLeft <= 0) {
                            // Finished this bamboo stalk — drop a fresh one from above!
                            triggerBambooDrop(false);
                        }
                    }
                    break;
                }

                case STATES.CELEBRATE: {
                    const dur = 1.25;
                    const t = Math.min(loader.stateTimer / dur, 1);

                    // Joyful double bounce!
                    const bouncePhase = (t * 2) % 1;
                    const amp = t < 0.5 ? 0.58 : 0.40;
                    jumpOffsetY = 4 * amp * bouncePhase * (1 - bouncePhase);

                    if (t >= 0.5 && !loader.celebrateBounced) {
                        loader.celebrateBounced = true;
                        loader.scaleX = 1.22;
                        loader.scaleY = 0.80;
                        spawn3DImpactRing(loader.pos, 0xC8E0C8);
                        spawnDomBurst(loader.pos.clone().add(new THREE.Vector3(0, 1.5, 0.3)), 8, 'celebrate');
                        spawnTextPop(loader.pos.clone().add(new THREE.Vector3(-0.62, 2.10, 0.2)), 'Yum!', '#E88989');
                    }

                    loader.armOpen = 0.55 + Math.sin(t * Math.PI * 4) * 0.15;
                    loader.armLift = 0.45;
                    loader.jawOpen = 0.35 * Math.sin(t * Math.PI * 2);
                    loader.headRoll = Math.sin(t * Math.PI * 4) * 0.18;
                    loader.headPitch = -0.08;
                    loader.headYaw = Math.sin(t * Math.PI * 2) * 0.22;
                    loader.earWiggle = Math.sin(t * Math.PI * 8) * 0.24;
                    loader.targetScaleX = 1 - Math.sin(bouncePhase * Math.PI) * 0.10;
                    loader.targetScaleY = 1 + Math.sin(bouncePhase * Math.PI) * 0.12;

                    if (t >= 1) {
                        loader.state = STATES.FULL_IDLE;
                        loader.stateTimer = 0;
                        loader.scaleX = 1.18;
                        loader.scaleY = 0.84;
                    }
                    break;
                }

                case STATES.FULL_IDLE: {
                    // Cozy satisfied full-belly idle at 100%
                    const breath = Math.sin(timeSec * 2.8);
                    loader.targetScaleX = 1.05 + breath * 0.032;
                    loader.targetScaleY = 0.95 - breath * 0.028;

                    loader.armOpen += (0.06 - loader.armOpen) * 8 * dt;
                    loader.armLift += (-0.08 + Math.sin(timeSec * 3.0) * 0.05 - loader.armLift) * 8 * dt;
                    loader.jawOpen += (0 - loader.jawOpen) * 12 * dt;
                    loader.headYaw += ((pointer.x * 0.34) - loader.headYaw) * 7 * dt;
                    loader.headPitch += ((-pointer.y * 0.18) - loader.headPitch) * 7 * dt;
                    loader.headRoll = Math.sin(timeSec * 1.6) * 0.08;
                    loader.earWiggle = Math.sin(timeSec * 2.2) * 0.06;
                    setEyeMode('happy');

                    // If Auto Loop is ON, restart smoothly after celebrating!
                    if (loader.autoLoop && loader.stateTimer >= 2.6) {
                        replayLoading();
                    }
                    break;
                }
            }

            // -----------------------------------------------------------------
            // B. SPRING PHYSICS FOR SQUASH & STRETCH
            // -----------------------------------------------------------------
            const stiffness = 240;
            const damping = 15;
            loader.velScaleX = (loader.velScaleX + (loader.targetScaleX - loader.scaleX) * stiffness * dt) * Math.exp(-damping * dt);
            loader.velScaleY = (loader.velScaleY + (loader.targetScaleY - loader.scaleY) * stiffness * dt) * Math.exp(-damping * dt);
            loader.scaleX += loader.velScaleX * dt;
            loader.scaleY += loader.velScaleY * dt;
            loader.scaleZ = 1 + (loader.scaleX - 1) * 0.65;

            // -----------------------------------------------------------------
            // C. APPLY 3D TRANSFORMS TO PANDA RIG
            // -----------------------------------------------------------------
            pandaRoot.position.set(loader.pos.x, loader.pos.y + jumpOffsetY, loader.pos.z);
            pandaRoot.scale.set(loader.scaleX, loader.scaleY, loader.scaleZ);

            headPivot.rotation.set(loader.headPitch, loader.headYaw, loader.headRoll);
            leftEarPivot.rotation.z = loader.earWiggle;
            rightEarPivot.rotation.z = -loader.earWiggle;

            // Articulated front arms (open for catching, lift for biting)
            leftArmPivot.rotation.set(-loader.armLift, -loader.armOpen, -loader.armOpen * 0.25);
            rightArmPivot.rotation.set(-loader.armLift, loader.armOpen, loader.armOpen * 0.25);

            // Held bamboo lifts smoothly in sync with the arms
            heldBambooAnchor.position.set(0, 0.78 + loader.armLift * 0.42, 0.80 - loader.armLift * 0.06);
            heldBambooAnchor.rotation.set(-0.14 - loader.armLift * 0.25, 0, 0.24);

            // Articulated chewing jaw
            jawPivot.visible = loader.jawOpen > 0.05;
            jawPivot.scale.set(1, Math.max(0.15, loader.jawOpen), 1);

            // Floor contact shadow
            const shadowScale = Math.max(0.45, 1 - jumpOffsetY * 0.45);
            pandaShadowMesh.position.set(loader.pos.x, loader.pos.y + 0.015, loader.pos.z);
            pandaShadowMesh.scale.setScalar(shadowScale);
            shadowMat.opacity = 0.22 * shadowScale;

            // -----------------------------------------------------------------
            // D. UPDATE AMBIENT DRIFTING LEAVES, 3D CRUMBS & IMPACT RINGS
            // -----------------------------------------------------------------
            for (let i = 0; i < ambientLeaves.length; i++) {
                const l = ambientLeaves[i];
                l.mesh.position.y -= l.speedY * dt;
                l.mesh.position.x = l.baseX + Math.sin(timeSec * l.swaySpeed + l.phase) * l.swayAmp;
                l.mesh.rotation.x += l.rotSpeedX * dt;
                l.mesh.rotation.z += l.rotSpeedZ * dt;

                if (l.mesh.position.y < -3.0) {
                    l.mesh.position.y = 5.2 + Math.random() * 1.5;
                    l.baseX = (Math.random() - 0.5) * 9.5;
                }
            }

            for (let i = crumbs3D.length - 1; i >= 0; i--) {
                const c = crumbs3D[i];
                c.age += dt;
                const p = c.age / c.maxAge;
                if (p >= 1) {
                    scene.remove(c.mesh);
                    crumbs3D.splice(i, 1);
                } else {
                    c.vel.y -= 10.5 * dt;
                    c.mesh.position.addScaledVector(c.vel, dt);
                    c.mesh.rotation.x += c.rotVel.x * dt;
                    c.mesh.rotation.y += c.rotVel.y * dt;
                    c.mesh.scale.setScalar(Math.max(0.05, c.baseScale * (1 - p * 0.85)));
                }
            }

            for (let i = impactRings.length - 1; i >= 0; i--) {
                const r = impactRings[i];
                r.age += dt;
                const p = r.age / r.maxAge;
                if (p >= 1) {
                    scene.remove(r.mesh);
                    r.mesh.geometry.dispose();
                    r.mesh.material.dispose();
                    impactRings.splice(i, 1);
                } else {
                    const s = 1 + p * 3.1;
                    r.mesh.scale.set(s, s, 1);
                    r.mesh.material.opacity = (1 - p) * 0.82;
                }
            }

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        }

        window.addEventListener('load', () => {
            initScene();
            requestAnimationFrame(animate);
        });