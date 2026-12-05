// =========================================================================
        // 1. BUNNY VFX DOCS DATA & INTERACTION
        // =========================================================================
        const DOC_SNIPPETS = {
            css: {
                label: 'CSS Keyframes (Squash, Parabolic Hop & Sleep)',
                btnLabel: 'Copy CSS',
                code: `/* Anticipation Crouch -> Squash & Stretch Hop -> Impact -> Nap */
@keyframes bunnyHopArc {
  0%   { transform: translate(0, 0) scale(1.24, 0.76); } /* Anticipation Squash */
  25%  { transform: translate(45px, -135px) scale(0.82, 1.26) rotate(-12deg); } /* Launch Stretch */
  55%  { transform: translate(115px, -165px) scale(1.06, 0.94) rotate(4deg); } /* Apex Float */
  85%  { transform: translate(175px, -25px) scale(0.84, 1.22) rotate(12deg); } /* Descent Stretch */
  94%  { transform: translate(185px, 0) scale(1.30, 0.72); } /* Landing Squash */
  100% { transform: translate(185px, 0) scale(1.06, 0.92); } /* Curled Nap Pose */
}

@keyframes bunnySleepBreath {
  0%, 100% { transform: scale(1.06, 0.92) translateY(5px); }
  50%      { transform: scale(1.10, 0.89) translateY(7px); }
}`
            },
            rig: {
                label: '3D Rig Hierarchy (Three.js Lop Bunny)',
                btnLabel: 'Copy Rig Code',
                code: `// Palette: Cream #FAF9E6 | Mocha #B3855E | Pink #F2B6B0 | Flower #F9DC6B | Ink #5C3E24
const bunnyRoot = new THREE.Group(); // Pivot at paws
const bodyGroup = new THREE.Group(); // Plump torso, paws, left-flank mocha spot, fluffy tail
const headPivot = new THREE.Group(); // Tracks cursor in 3D space
// - White center muzzle/forehead blaze + symmetric #B3855E cheek patches
// - leftEarPivot & rightEarPivot: floppy lop ears with #F2B6B0 inner pads
// - flowerGroup: 5-petal #F9DC6B blossom on top-right of head
// - eyesAwakeGroup (dot eyes) / eyesSleepGroup (curved arcs) + 'x' mouth`
            },
            prompt: {
                label: 'Agent Prompt (Recreate 3D Lop Bunny)',
                btnLabel: 'Copy Prompt',
                code: `Build a complete, self-contained single-file HTML/CSS/JS interactive 3D web application using Tailwind CSS and Three.js (r128) featuring a cute 3D lop-eared bunny sticker character and a tactile 3D 'BUNNY IS HERE' button, matching a cozy pastel sticker aesthetic (#FAF9E6 cream fur, #F3EFE0 dotted cream paper background, #B3855E mocha brown fur patches, #F2B6B0 soft pink inner ears, #F9DC6B yellow 5-petal head flower, #5C3E24 dark brown outlines and features, #B8D4CE soft sage green backdrop disc). Include:
1. 3D Sculpted Lop-Eared Bunny with 3-tone cel shading and #5C3E24 inverted-hull outlines, plump cream body with mocha flank spot and fluffy tail, chubby head with white center blaze and symmetric mocha cheek patches, swaying floppy lop ears with soft pink inner pads, 5-petal yellow head flower, blinking dot eyes that switch to sleeping arcs, and an 'x' mouth.
2. Smooth 3D cursor tracking for the bunny's head and ears.
3. Tactile 3D button that triggers an anticipation crouch, parabolic squash-and-stretch jump onto the button with spring depression, 3D impact rings, flower/sparkle bursts, and cozy napping with floating Zzz particles—plus varied joyful on-button hops (360-spin hop, mid-air wiggle, double bounce) on subsequent clicks, synthesized Web Audio sound effects, and a collapsible VFX docs drawer.`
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
                btn.classList.toggle('bg-[#5C3E24]', active);
                btn.classList.toggle('text-[#FAF9E6]', active);
                btn.classList.toggle('text-[#5C3E24]', !active);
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
            copyTextFallback(DOC_SNIPPETS.prompt.code, directPromptCopyBtn, 'Copy Agent Prompt');
        });

        renderDocTab('prompt');

        // =========================================================================
        // 2. WEB AUDIO SYNTHESIZER (Soft Hop Boings, Squeaks & Sleep Chimes)
        // =========================================================================
        class BunnyAudio {
            constructor() {
                this.ctx = null;
                this.muted = false;
            }
            init() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    this.ctx = new AudioCtx();
                }
                if (this.ctx.state === 'suspended') this.ctx.resume();
            }
            playJump(pitch = 1.0) {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(260 * pitch, now);
                osc.frequency.exponentialRampToValueAtTime(680 * pitch, now + 0.17);
                osc.frequency.exponentialRampToValueAtTime(520 * pitch, now + 0.27);
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.14, now + 0.04);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.29);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.3);
            }
            playLand() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(195, now);
                osc.frequency.exponentialRampToValueAtTime(92, now + 0.11);
                gain.gain.setValueAtTime(0.16, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.13);
            }
            playSqueak() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(540, now);
                osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
                osc.frequency.exponentialRampToValueAtTime(690, now + 0.21);
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.11, now + 0.04);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.24);
            }
            playSleepChime() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                [587.33, 739.99, 880.0].forEach((freq, i) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    const start = now + i * 0.08;
                    osc.frequency.setValueAtTime(freq, start);
                    gain.gain.setValueAtTime(0.001, start);
                    gain.gain.linearRampToValueAtTime(0.07, start + 0.03);
                    gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.48);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(start);
                    osc.stop(start + 0.5);
                });
            }
        }
        const audio = new BunnyAudio();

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
        // 3. THREE.JS 3D VOLUMETRIC LOP-EARED BUNNY & VFX ENGINE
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
        camera.position.set(0, 1.35, 11.5);
        camera.lookAt(0, 0.35, 0);

        // Warm Cozy Studio Lighting + Soft Sage Rim Light
        const ambientLight = new THREE.AmbientLight(0xFFFDF5, 0.74);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xFFF6E5, 0.74);
        keyLight.position.set(4, 8, 7);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xB8D4CE, 0.38);
        fillLight.position.set(-6, 3, 5);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xFFFFFF, 0.45);
        rimLight.position.set(0, 5, -6);
        scene.add(rimLight);

        // 3-Tone Cel Gradient Map for Soft Plush Sticker Shading
        function createToonGradient() {
            const data = new Uint8Array([
                206, 200, 192, 255,
                242, 240, 235, 255,
                255, 255, 255, 255
            ]);
            const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
            tex.minFilter = THREE.NearestFilter;
            tex.magFilter = THREE.NearestFilter;
            tex.needsUpdate = true;
            return tex;
        }
        const toonGradient = createToonGradient();

        // Exact Bunny Sticker Materials
        const matCream = new THREE.MeshToonMaterial({ color: 0xFAF9E6, gradientMap: toonGradient });
        const matMocha = new THREE.MeshToonMaterial({ color: 0xB3855E, gradientMap: toonGradient });
        const matPink = new THREE.MeshToonMaterial({ color: 0xF2B6B0, gradientMap: toonGradient });
        const matYellow = new THREE.MeshToonMaterial({ color: 0xF9DC6B, gradientMap: toonGradient });
        const matFlowerCenter = new THREE.MeshToonMaterial({ color: 0xD99B38, gradientMap: toonGradient });
        const matBrown = new THREE.MeshToonMaterial({ color: 0x5C3E24, gradientMap: toonGradient });
        const matOutline = new THREE.MeshBasicMaterial({ color: 0x5C3E24, side: THREE.BackSide });

        // Helper: Sculptural Mesh with Inverted-Hull Dark Brown Ink Outline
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
        // 4. BUILD THE 3D LOP-EARED BUNNY RIG
        // =========================================================================
        const bunnyRoot = new THREE.Group(); // Pivot at paws (0, 0, 0)
        scene.add(bunnyRoot);

        // Soft 3D Ground Contact Shadow Disc
        const shadowGeo = new THREE.CircleGeometry(0.96, 32);
        const shadowMat = new THREE.MeshBasicMaterial({
            color: 0x5C3E24,
            transparent: true,
            opacity: 0.22,
            depthWrite: false
        });
        const bunnyShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        bunnyShadowMesh.rotation.x = -Math.PI / 2;
        scene.add(bunnyShadowMesh);

        // --- A. PLUMP CREAM BODY, PAWS, HIP SPOT & FLUFFY TAIL ---
        const bodyGroup = new THREE.Group();
        bunnyRoot.add(bodyGroup);

        // Plump Pear-Shaped Cream Torso
        const torsoGeo = new THREE.SphereGeometry(0.72, 32, 24);
        torsoGeo.scale(0.96, 1.06, 0.94);
        const torso = createOutlinedMesh(torsoGeo, matCream, 0.034);
        torso.position.set(0, 0.68, -0.02);
        bodyGroup.add(torso);

        // Cute Cream Chin Ruff
        const chestFluffGeo = new THREE.SphereGeometry(0.42, 24, 18);
        chestFluffGeo.scale(1.18, 0.52, 0.85);
        const chestFluff = new THREE.Mesh(chestFluffGeo, matCream);
        chestFluff.position.set(0, 1.04, 0.34);
        bodyGroup.add(chestFluff);

        // Two Chubby Front Paws
        const pawGeo = new THREE.SphereGeometry(0.21, 20, 16);
        pawGeo.scale(0.95, 1.15, 1.12);

        const leftPaw = createOutlinedMesh(pawGeo, matCream, 0.042);
        leftPaw.position.set(-0.28, 0.22, 0.42);
        leftPaw.rotation.y = 0.14;
        bodyGroup.add(leftPaw);

        const rightPaw = createOutlinedMesh(pawGeo, matCream, 0.042);
        rightPaw.position.set(0.28, 0.22, 0.42);
        rightPaw.rotation.y = -0.14;
        bodyGroup.add(rightPaw);

        // Mocha Brown Hip Spot on Left Flank
        const hipSpotGeo = new THREE.SphereGeometry(0.22, 20, 16);
        hipSpotGeo.scale(0.65, 1.05, 1.02);
        const hipSpot = new THREE.Mesh(hipSpotGeo, matMocha);
        hipSpot.position.set(-0.62, 0.64, -0.14);
        hipSpot.rotation.y = -0.25;
        bodyGroup.add(hipSpot);

        const hipSpotSmall = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), matMocha);
        hipSpotSmall.scale.set(0.65, 1.0, 1.0);
        hipSpotSmall.position.set(-0.65, 0.88, -0.05);
        bodyGroup.add(hipSpotSmall);

        // Fluffy Round Cotton Tail in Back
        const tailPivot = new THREE.Group();
        tailPivot.position.set(0, 0.52, -0.68);
        bodyGroup.add(tailPivot);

        const tailGeo = new THREE.SphereGeometry(0.28, 22, 18);
        const tailMesh = createOutlinedMesh(tailGeo, matCream, 0.045);
        tailPivot.add(tailMesh);

        // --- B. CHUBBY HEAD WITH WHITE BLAZE & SYMMETRIC MOCHA CHEEK PATCHES ---
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 1.44, 0.12);
        bodyGroup.add(headPivot);

        // Main Chubby Cream Head Sphere
        const headGeo = new THREE.SphereGeometry(0.82, 36, 28);
        headGeo.scale(1.12, 0.94, 0.96);
        const headMesh = createOutlinedMesh(headGeo, matCream, 0.028);
        headPivot.add(headMesh);

        // Tiny Cream Forehead Tuft
        const tuftGeo = new THREE.ConeGeometry(0.14, 0.24, 16);
        const tuftLeft = createOutlinedMesh(tuftGeo, matCream, 0.05);
        tuftLeft.position.set(-0.07, 0.78, 0.06);
        tuftLeft.rotation.z = 0.28;
        headPivot.add(tuftLeft);

        const tuftRight = createOutlinedMesh(tuftGeo, matCream, 0.05);
        tuftRight.position.set(0.06, 0.76, 0.08);
        tuftRight.rotation.z = -0.22;
        headPivot.add(tuftRight);

        // Symmetric Mocha Brown Patches Wrapping Over Eyes & Cheeks
        // Leaves a clean cream center forehead & muzzle blaze in the middle
        const cheekPatchGeo = new THREE.SphereGeometry(0.56, 28, 22);
        cheekPatchGeo.scale(0.86, 0.92, 0.94);

        const leftHeadPatch = new THREE.Mesh(cheekPatchGeo, matMocha);
        leftHeadPatch.position.set(-0.48, 0.16, 0.16);
        leftHeadPatch.rotation.set(0.08, 0.24, 0.18);
        headPivot.add(leftHeadPatch);

        const rightHeadPatch = new THREE.Mesh(cheekPatchGeo, matMocha);
        rightHeadPatch.position.set(0.48, 0.16, 0.16);
        rightHeadPatch.rotation.set(0.08, -0.24, -0.18);
        headPivot.add(rightHeadPatch);

        // --- C. TWO LONG FLOPPY LOP EARS WITH SOFT PINK INNER PADS ---
        function createLopEar(sideSign) {
            // sideSign: -1 for left ear, +1 for right ear
            const earPivot = new THREE.Group();
            earPivot.position.set(sideSign * 0.68, 0.44, 0.02);

            // Outer Mocha Ear (elongated rounded teardrop hanging down)
            const outerEarGeo = new THREE.SphereGeometry(0.32, 24, 24);
            outerEarGeo.scale(0.62, 1.95, 0.88);
            const outerEar = createOutlinedMesh(outerEarGeo, matMocha, 0.042);
            outerEar.position.set(sideSign * 0.16, -0.52, 0.02);
            outerEar.rotation.z = sideSign * 0.22;
            earPivot.add(outerEar);

            // Soft Pink Inner Ear Pad (#F2B6B0)
            const innerPadGeo = new THREE.SphereGeometry(0.22, 20, 20);
            innerPadGeo.scale(0.48, 1.65, 0.72);
            const innerPad = new THREE.Mesh(innerPadGeo, matPink);
            innerPad.position.set(sideSign * 0.13, -0.56, 0.13);
            innerPad.rotation.z = sideSign * 0.22;
            earPivot.add(innerPad);

            return earPivot;
        }

        const leftEarPivot = createLopEar(-1);
        headPivot.add(leftEarPivot);

        const rightEarPivot = createLopEar(1);
        headPivot.add(rightEarPivot);

        // --- D. CUTE 5-PETAL YELLOW FLOWER ON TOP-RIGHT OF HEAD ---
        const flowerGroup = new THREE.Group();
        flowerGroup.position.set(0.36, 0.66, 0.34);
        flowerGroup.rotation.set(-0.28, 0.25, -0.24);
        headPivot.add(flowerGroup);

        const petalGeo = new THREE.SphereGeometry(0.135, 18, 16);
        petalGeo.scale(1.0, 1.25, 0.48);

        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5 + Math.PI / 10;
            const petal = createOutlinedMesh(petalGeo, matYellow, 0.06);
            petal.position.set(Math.cos(angle) * 0.15, Math.sin(angle) * 0.15, 0);
            petal.rotation.z = angle - Math.PI / 2;
            flowerGroup.add(petal);
        }

        const flowerCenterGeo = new THREE.SphereGeometry(0.095, 16, 14);
        flowerCenterGeo.scale(1, 1, 0.65);
        const flowerCenter = createOutlinedMesh(flowerCenterGeo, matFlowerCenter, 0.06);
        flowerCenter.position.set(0, 0, 0.04);
        flowerGroup.add(flowerCenter);

        // --- E. FACIAL FEATURES (Dot Eyes, Sleeping Arcs & 'x' Bunny Mouth) ---
        // Positioned forward of the head surface (max Z ~ 0.79) so features never clip
        const faceFront = new THREE.Group();
        faceFront.position.set(0, -0.03, 0.81);
        headPivot.add(faceFront);

        // Awake Dot Eyes (#5C3E24)
        const eyesAwakeGroup = new THREE.Group();
        faceFront.add(eyesAwakeGroup);

        const eyeGeo = new THREE.SphereGeometry(0.072, 16, 16);
        eyeGeo.scale(1.0, 1.05, 0.75);
        const leftEye = new THREE.Mesh(eyeGeo, matBrown);
        leftEye.position.set(-0.34, 0.03, -0.03);
        eyesAwakeGroup.add(leftEye);

        const rightEye = new THREE.Mesh(eyeGeo, matBrown);
        rightEye.position.set(0.34, 0.03, -0.03);
        eyesAwakeGroup.add(rightEye);

        // Sleeping Curved Happy Arcs
        const eyesSleepGroup = new THREE.Group();
        eyesSleepGroup.visible = false;
        faceFront.add(eyesSleepGroup);

        function createSleepEyeArc(x, y, z) {
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(-0.085, 0.02, 0),
                new THREE.Vector3(0, -0.048, 0.025),
                new THREE.Vector3(0.085, 0.02, 0)
            );
            const geo = new THREE.TubeGeometry(curve, 14, 0.024, 8, false);
            const mesh = new THREE.Mesh(geo, matBrown);
            mesh.position.set(x, y, z);
            return mesh;
        }
        eyesSleepGroup.add(createSleepEyeArc(-0.34, 0.02, -0.02));
        eyesSleepGroup.add(createSleepEyeArc(0.34, 0.02, -0.02));

        // Cute Small Bunny Nose + Signature Crossed 'x' Mouth on Center Cream Muzzle
        const mouthGroup = new THREE.Group();
        mouthGroup.position.set(0, -0.055, 0.035);
        faceFront.add(mouthGroup);

        // Tiny rounded dark-brown nose sitting right above the 'x' intersection
        const noseGeo = new THREE.SphereGeometry(0.046, 16, 14);
        noseGeo.scale(1.3, 0.85, 0.75);
        const noseMesh = new THREE.Mesh(noseGeo, matBrown);
        noseMesh.position.set(0, 0.042, 0.015);
        mouthGroup.add(noseMesh);

        // Sculpted 3D crossed 'x' strokes with rounded end-caps so it reads crisply from every angle
        function createMouthStroke(sign) {
            const strokeGroup = new THREE.Group();
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(-0.068 * sign, 0.055, -0.008),
                new THREE.Vector3(0, 0.0, 0.014),
                new THREE.Vector3(0.068 * sign, -0.055, -0.008)
            );
            const tubeGeo = new THREE.TubeGeometry(curve, 14, 0.022, 10, false);
            strokeGroup.add(new THREE.Mesh(tubeGeo, matBrown));

            // Rounded end caps for clean hand-drawn ink finish
            const capGeo = new THREE.SphereGeometry(0.022, 10, 10);
            const startCap = new THREE.Mesh(capGeo, matBrown);
            startCap.position.set(-0.068 * sign, 0.055, -0.008);
            const endCap = new THREE.Mesh(capGeo, matBrown);
            endCap.position.set(0.068 * sign, -0.055, -0.008);
            strokeGroup.add(startCap, endCap);

            return strokeGroup;
        }

        mouthGroup.add(createMouthStroke(1));
        mouthGroup.add(createMouthStroke(-1));

        // =========================================================================
        // 5. 3D IMPACT RING VFX
        // =========================================================================
        const impactRings = [];
        function spawn3DImpactRing(pos3D, colorHex = 0xB8D4CE) {
            const ringGeo = new THREE.RingGeometry(0.25, 0.42, 32);
            const ringMat = new THREE.MeshBasicMaterial({
                color: colorHex,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.9
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.position.copy(pos3D);
            ring.position.y += 0.04;
            ring.rotation.x = -Math.PI / 2;
            scene.add(ring);
            impactRings.push({ mesh: ring, age: 0, maxAge: 0.48 });
        }

        // =========================================================================
        // 6. DOM <-> 3D WORLD COORDINATE SYNC & STATE MACHINE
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

        const bunny = {
            state: STATES.IDLE_HOME,
            stateTimer: 0,
            pos: new THREE.Vector3(-2.5, -1.2, 0),
            startPos: new THREE.Vector3(),
            targetPos: new THREE.Vector3(),
            jumpDuration: 0.56,
            jumpArcHeight: 2.35,
            nextState: STATES.JUMPING_TO_BTN,
            // Spring squash & stretch
            scaleX: 1,
            scaleY: 1,
            scaleZ: 1,
            velScaleX: 0,
            velScaleY: 0,
            targetScaleX: 1,
            targetScaleY: 1,
            // 3D rotations & look-at
            yaw: 0.24,
            pitch: 0,
            roll: 0,
            headYaw: 0,
            headPitch: 0,
            headRoll: 0,
            earFlap: 0,
            tailWag: 0,
            blinkTimer: 2.0,
            zzzTimer: 0,
            hopVariant: 0
        };

        // Cursor 3D Look-At Tracking
        const pointer = { x: 0, y: 0 };
        window.addEventListener('pointermove', (e) => {
            pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        function spawnZzzParticle() {
            const headWorld = bunny.pos.clone().add(new THREE.Vector3(0.45, 1.85, 0.2));
            const screen = world3DToScreen(headWorld);
            const el = document.createElement('div');
            el.className = 'zzz-particle absolute font-black text-[#5C3E24]';
            el.style.left = `${screen.x}px`;
            el.style.top = `${screen.y}px`;
            el.style.fontSize = `${14 + Math.random() * 6}px`;
            el.textContent = Math.random() > 0.4 ? 'Zzz' : 'zZ';
            particleLayer.appendChild(el);
            setTimeout(() => el.remove(), 2300);
        }

        function spawnSparkles(worldPos, count = 6, flowers = false) {
            const screen = world3DToScreen(worldPos);
            for (let i = 0; i < count; i++) {
                const el = document.createElement('div');
                el.className = 'sparkle-particle absolute';
                const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.3);
                const dist = 34 + Math.random() * 28;
                el.style.left = `${screen.x}px`;
                el.style.top = `${screen.y}px`;
                el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
                el.style.setProperty('--ty', `${Math.sin(angle) * dist - 18}px`);

                if (flowers) {
                    el.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="#F9DC6B" stroke="#5C3E24" stroke-width="2"><circle cx="12" cy="5" r="3.2"/><circle cx="18.6" cy="9.8" r="3.2"/><circle cx="16.1" cy="17.6" r="3.2"/><circle cx="7.9" cy="17.6" r="3.2"/><circle cx="5.4" cy="9.8" r="3.2"/><circle cx="12" cy="12" r="2.6" fill="#D99B38"/></svg>`;
                } else {
                    const bg = i % 2 === 0 ? '#B8D4CE' : '#F9DC6B';
                    el.innerHTML = `<div style="width:9px;height:9px;border-radius:9999px;background:${bg};border:2px solid #5C3E24;"></div>`;
                }
                particleLayer.appendChild(el);
                setTimeout(() => el.remove(), 690);
            }
        }

        function setEyesSleeping(sleeping) {
            eyesAwakeGroup.visible = !sleeping;
            eyesSleepGroup.visible = sleeping;
        }

        function handleButtonClick() {
            if (bunny.state === STATES.ANTICIPATION || bunny.state === STATES.JUMPING_TO_BTN || bunny.state === STATES.HOP_ON_BTN) {
                return;
            }

            if (bunny.state === STATES.IDLE_HOME) {
                bunny.state = STATES.ANTICIPATION;
                bunny.stateTimer = 0;
                bunny.nextState = STATES.JUMPING_TO_BTN;
                setEyesSleeping(false);
                btnSubtext.textContent = 'Here she comes!';
            } else {
                // Already on the button: cycle through 3 playful on-button animations!
                bunny.state = STATES.ANTICIPATION;
                bunny.stateTimer = 0;
                bunny.nextState = STATES.HOP_ON_BTN;
                bunny.hopVariant = (bunny.hopVariant + 1) % 3;
                setEyesSleeping(false);
                spawnSparkles(bunny.pos.clone().add(new THREE.Vector3(0, 1.35, 0)), 6, true);
            }
        }

        actionBtn.addEventListener('click', handleButtonClick);
        window.addEventListener('pointerdown', (e) => {
            const screenBunny = world3DToScreen(bunny.pos.clone().add(new THREE.Vector3(0, 1.0, 0)));
            const dist = Math.hypot(e.clientX - screenBunny.x, e.clientY - screenBunny.y);
            if (dist < 88 && e.target !== actionBtn && !actionBtn.contains(e.target)) {
                handleButtonClick();
            }
        });

        // =========================================================================
        // 7. MAIN 60FPS 3D ANIMATION LOOP
        // =========================================================================
        let lastTime = performance.now();

        function initScenePositions() {
            const { homeWorld } = getWorldTargets();
            bunny.pos.copy(homeWorld);
        }

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);

            const { homeWorld, btnTopWorld } = getWorldTargets();
            if (bunny.state === STATES.IDLE_HOME) {
                bunny.pos.copy(homeWorld);
            } else if (bunny.state === STATES.SLEEPING_ON_BTN || bunny.state === STATES.SETTLING) {
                bunny.pos.copy(btnTopWorld);
            }
        });

        function animate(now) {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const timeSec = now / 1000;

            const { homeWorld, btnTopWorld } = getWorldTargets();
            bunny.stateTimer += dt;

            // -----------------------------------------------------------------
            // A. STATE MACHINE & 3D KINEMATICS
            // -----------------------------------------------------------------
            switch (bunny.state) {
                case STATES.IDLE_HOME: {
                    bunny.pos.lerp(homeWorld, 10 * dt);
                    const breath = Math.sin(timeSec * 3.1);
                    bunny.targetScaleX = 1 + breath * 0.025;
                    bunny.targetScaleY = 1 - breath * 0.025;

                    // Smooth 3D look-at toward cursor + button
                    bunny.yaw += ((0.24 + pointer.x * 0.24) - bunny.yaw) * 6 * dt;
                    bunny.pitch += (0 - bunny.pitch) * 8 * dt;
                    bunny.roll += (0 - bunny.roll) * 8 * dt;
                    bunny.headYaw += ((pointer.x * 0.36) - bunny.headYaw) * 8 * dt;
                    bunny.headPitch += ((-pointer.y * 0.22) - bunny.headPitch) * 8 * dt;
                    bunny.headRoll = Math.sin(timeSec * 1.8) * 0.055;
                    bunny.earFlap = Math.sin(timeSec * 2.4) * 0.05 + Math.abs(pointer.x) * 0.06;
                    bunny.tailWag = Math.sin(timeSec * 5.0) * 0.14;

                    // Blinking
                    bunny.blinkTimer -= dt;
                    if (bunny.blinkTimer <= 0) {
                        setEyesSleeping(true);
                        setTimeout(() => {
                            if (bunny.state === STATES.IDLE_HOME) setEyesSleeping(false);
                        }, 130);
                        bunny.blinkTimer = 2.2 + Math.random() * 2.4;
                    }
                    break;
                }

                case STATES.ANTICIPATION: {
                    const dur = 0.14;
                    const t = Math.min(bunny.stateTimer / dur, 1);
                    const ease = Math.sin(t * Math.PI * 0.5);

                    bunny.targetScaleX = 1 + 0.25 * ease;
                    bunny.targetScaleY = 1 - 0.25 * ease;
                    bunny.headPitch = 0.18 * ease;
                    bunny.earFlap = -0.14 * ease;

                    if (bunny.nextState === STATES.HOP_ON_BTN) {
                        btnSpring.vy += 110 * dt;
                    }

                    if (t >= 1) {
                        bunny.state = bunny.nextState;
                        bunny.stateTimer = 0;
                        bunny.startPos.copy(bunny.pos);

                        if (bunny.state === STATES.JUMPING_TO_BTN) {
                            bunny.targetPos.copy(btnTopWorld);
                            bunny.jumpDuration = 0.56;
                            bunny.jumpArcHeight = 2.35;
                            audio.playJump(1.0);
                            spawn3DImpactRing(bunny.startPos, 0xB8D4CE);
                            spawnSparkles(bunny.startPos, 5, false);
                        } else if (bunny.state === STATES.HOP_ON_BTN) {
                            bunny.targetPos.copy(btnTopWorld);
                            bunny.jumpDuration = bunny.hopVariant === 2 ? 0.62 : 0.50;
                            bunny.jumpArcHeight = bunny.hopVariant === 2 ? 1.35 : 1.70;
                            btnSpring.vy = 210;
                            audio.playSqueak();
                            spawn3DImpactRing(bunny.startPos, 0xF9DC6B);
                        }
                    }
                    break;
                }

                case STATES.JUMPING_TO_BTN: {
                    bunny.targetPos.copy(btnTopWorld);
                    const t = Math.min(bunny.stateTimer / bunny.jumpDuration, 1);

                    // Parabolic 3D leap onto button
                    bunny.pos.lerpVectors(bunny.startPos, bunny.targetPos, t);
                    bunny.pos.y += 4 * bunny.jumpArcHeight * t * (1 - t);

                    // Velocity squash & stretch
                    const speedFactor = Math.abs(1 - 2 * t);
                    bunny.targetScaleX = 1 - 0.18 * speedFactor + 0.05 * (1 - speedFactor);
                    bunny.targetScaleY = 1 + 0.24 * speedFactor - 0.04 * (1 - speedFactor);

                    // Aerial pitch, turn toward camera & floppy ear lift
                    bunny.pitch = (1 - 2 * t) * -0.30;
                    bunny.yaw = (1 - t) * 0.45 + t * -0.10;
                    bunny.headPitch = (1 - 2 * t) * 0.20;
                    bunny.earFlap = Math.sin(t * Math.PI) * 0.48;

                    if (t >= 1) {
                        bunny.pos.copy(bunny.targetPos);
                        bunny.pitch = 0;
                        bunny.roll = 0;
                        bunny.scaleX = 1.32;
                        bunny.scaleY = 0.72;
                        btnSpring.vy = 290;
                        audio.playLand();
                        spawn3DImpactRing(bunny.pos, 0xB8D4CE);
                        spawnSparkles(bunny.pos, 7, true);

                        bunny.state = STATES.SETTLING;
                        bunny.stateTimer = 0;
                    }
                    break;
                }

                case STATES.HOP_ON_BTN: {
                    bunny.targetPos.copy(btnTopWorld);
                    const t = Math.min(bunny.stateTimer / bunny.jumpDuration, 1);

                    bunny.pos.copy(btnTopWorld);

                    if (bunny.hopVariant === 0) {
                        // Animation 0: Joyful 360-degree spin hop
                        bunny.pos.y += 4 * bunny.jumpArcHeight * t * (1 - t);
                        bunny.yaw = -0.10 + t * Math.PI * 2;
                        bunny.roll = Math.sin(t * Math.PI) * 0.16;
                        bunny.earFlap = Math.sin(t * Math.PI) * 0.52;
                    } else if (bunny.hopVariant === 1) {
                        // Animation 1: Playful mid-air bunny wiggle
                        bunny.pos.y += 4 * bunny.jumpArcHeight * t * (1 - t);
                        bunny.yaw = -0.10 + Math.sin(t * Math.PI * 2) * 0.48;
                        bunny.roll = Math.sin(t * Math.PI * 2) * 0.22;
                        bunny.earFlap = Math.sin(t * Math.PI * 2) * 0.42;
                    } else {
                        // Animation 2: Excited double bounce
                        const bouncePhase = (t * 2) % 1;
                        const amp = t < 0.5 ? bunny.jumpArcHeight : bunny.jumpArcHeight * 0.68;
                        bunny.pos.y += 4 * amp * bouncePhase * (1 - bouncePhase);
                        bunny.yaw = -0.10 + Math.sin(t * Math.PI) * 0.22;
                        bunny.roll = Math.cos(t * Math.PI * 2) * 0.12;
                        bunny.earFlap = Math.sin(bouncePhase * Math.PI) * 0.45;
                    }

                    const speedFactor = Math.abs(1 - 2 * t);
                    bunny.targetScaleX = 1 - 0.16 * speedFactor;
                    bunny.targetScaleY = 1 + 0.22 * speedFactor;

                    if (t >= 1) {
                        bunny.pos.copy(btnTopWorld);
                        bunny.yaw = -0.10;
                        bunny.roll = 0;
                        bunny.pitch = 0;
                        bunny.scaleX = 1.28;
                        bunny.scaleY = 0.74;
                        btnSpring.vy = 260;
                        audio.playLand();
                        spawn3DImpactRing(bunny.pos, 0xF9DC6B);
                        spawnSparkles(bunny.pos, 6, true);

                        bunny.state = STATES.SETTLING;
                        bunny.stateTimer = 0;
                    }
                    break;
                }

                case STATES.SETTLING: {
                    bunny.pos.copy(btnTopWorld);
                    const t = Math.min(bunny.stateTimer / 0.34, 1);
                    bunny.targetScaleX = 1.07;
                    bunny.targetScaleY = 0.91;
                    bunny.headPitch = 0.20 * t;
                    bunny.headRoll = -0.11 * t;
                    bunny.earFlap = -0.05 * t;

                    if (t >= 1) {
                        bunny.state = STATES.SLEEPING_ON_BTN;
                        bunny.stateTimer = 0;
                        bunny.zzzTimer = 0.15;
                        setEyesSleeping(true);
                        audio.playSleepChime();

                        btnBadge.textContent = 'COZY NAP • ZZZ';
                        btnSubtext.textContent = 'Tap to hop on button!';
                        statusCaption.innerHTML = `She's curled up napping on top of the <span class="underline decoration-[#96BEB5] decoration-2">“BUNNY”</span> button! Click again to make her hop!`;
                    }
                    break;
                }

                case STATES.SLEEPING_ON_BTN: {
                    bunny.pos.copy(btnTopWorld);

                    const napBreath = Math.sin(timeSec * 2.4);
                    bunny.targetScaleX = 1.08 + napBreath * 0.035;
                    bunny.targetScaleY = 0.90 - napBreath * 0.03;
                    bunny.headPitch = 0.22 + napBreath * 0.03;
                    bunny.headRoll = -0.12 + Math.sin(timeSec * 1.2) * 0.03;
                    bunny.headYaw += ((pointer.x * 0.14) - bunny.headYaw) * 4 * dt;
                    bunny.earFlap = -0.04 + Math.sin(timeSec * 1.8) * 0.03;
                    bunny.tailWag = Math.sin(timeSec * 2.2) * 0.06;

                    bunny.zzzTimer -= dt;
                    if (bunny.zzzTimer <= 0) {
                        spawnZzzParticle();
                        bunny.zzzTimer = 1.3;
                    }
                    break;
                }
            }

            // -----------------------------------------------------------------
            // B. SPRING PHYSICS FOR SQUASH/STRETCH & BUTTON
            // -----------------------------------------------------------------
            const stiffness = 240;
            const damping = 15;
            bunny.velScaleX = (bunny.velScaleX + (bunny.targetScaleX - bunny.scaleX) * stiffness * dt) * Math.exp(-damping * dt);
            bunny.velScaleY = (bunny.velScaleY + (bunny.targetScaleY - bunny.scaleY) * stiffness * dt) * Math.exp(-damping * dt);
            bunny.scaleX += bunny.velScaleX * dt;
            bunny.scaleY += bunny.velScaleY * dt;
            bunny.scaleZ = 1 + (bunny.scaleX - 1) * 0.65;

            btnSpring.vy = (btnSpring.vy - btnSpring.y * 280 * dt) * Math.exp(-14 * dt);
            btnSpring.y += btnSpring.vy * dt;
            const btnSquash = Math.max(-0.07, Math.min(0.11, btnSpring.y * 0.0055));
            actionBtn.style.transform = `translateY(${btnSpring.y.toFixed(2)}px) scale(${(1 + btnSquash).toFixed(3)}, ${(1 - btnSquash).toFixed(3)})`;

            // -----------------------------------------------------------------
            // C. APPLY 3D TRANSFORMS TO RIG & RENDER
            // -----------------------------------------------------------------
            bunnyRoot.position.copy(bunny.pos);
            bunnyRoot.rotation.set(bunny.pitch, bunny.yaw, bunny.roll);
            bunnyRoot.scale.set(bunny.scaleX, bunny.scaleY, bunny.scaleZ);

            headPivot.rotation.set(bunny.headPitch, bunny.headYaw, bunny.headRoll);

            // Floppy lop ears sway outward during leaps & tilt subtly with head
            leftEarPivot.rotation.set(bunny.headPitch * 0.25, 0, -bunny.earFlap - bunny.headRoll * 0.35);
            rightEarPivot.rotation.set(bunny.headPitch * 0.25, 0, bunny.earFlap - bunny.headRoll * 0.35);

            // Cute cotton tail wiggle
            tailPivot.rotation.set(0, bunny.tailWag, bunny.tailWag * 0.5);

            // Ground / Button Surface Shadow
            const surfaceY = (bunny.state === STATES.IDLE_HOME || (bunny.state === STATES.ANTICIPATION && bunny.nextState === STATES.JUMPING_TO_BTN))
                ? homeWorld.y
                : btnTopWorld.y;
            const heightAbove = Math.max(0, bunny.pos.y - surfaceY);
            const shadowScale = Math.max(0.35, 1 - heightAbove / 3.2);
            bunnyShadowMesh.position.set(bunny.pos.x, surfaceY + 0.02, bunny.pos.z);
            bunnyShadowMesh.scale.setScalar(shadowScale);
            shadowMat.opacity = 0.24 * shadowScale;

            // Update 3D Impact Rings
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
                    const s = 1 + p * 3.4;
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