// =========================================================================
        // 1. BIRD VFX DOCS DATA & INTERACTION
        // =========================================================================
        const DOC_SNIPPETS = {
            css: {
                label: 'Smooth Squash & Flight Keyframes',
                btnLabel: 'Copy CSS',
                code: `/* Takeoff Crouch -> Buoyant Flight Arc -> Landing Brake -> Singing Bob */
@keyframes birdFlightArc {
  0%   { transform: translate(0, 0) scale(1.22, 0.78); } /* Anticipation Crouch */
  25%  { transform: translate(50px, -135px) scale(0.86, 1.18) rotate(-12deg); } /* Lift Off */
  55%  { transform: translate(120px, -168px) scale(1.04, 0.96) rotate(4deg); } /* Soaring Crest */
  86%  { transform: translate(178px, -24px) scale(0.92, 1.12) rotate(10deg); } /* Wing Flare Brake */
  94%  { transform: translate(186px, 0) scale(1.26, 0.76); } /* Perch Impact */
  100% { transform: translate(186px, 0) scale(1.0, 1.0); } /* Perched & Singing */
}

@keyframes floatNote {
  0%   { opacity: 0; transform: translate(0, 0) scale(0.45) rotate(-14deg); }
  20%  { opacity: 1; }
  100% { opacity: 0; transform: translate(24px, -78px) scale(1.25) rotate(16deg); }
}`
            },
            rig: {
                label: '3D Rig Hierarchy (Sky-Blue Songbird)',
                btnLabel: 'Copy Rig Code',
                code: `// Palette: Sky #7CC4DE | Slate #589DB8 | Cream #FAF9E6 | Gold #F2A83B | Ink #5C3E24
const birdRoot = new THREE.Group();       // Pivot at feet (y = 0)
const legsGroup = new THREE.Group();      // Left/right pivoted golden legs + 3 front & 1 back toe
const bodyGroup = new THREE.Group();      // y = 0.32: plump torso + #FAF9E6 belly patch
const leftWingPivot = new THREE.Group();  // Mounted at (-0.60, 0.60, 0.02) for flapping
const rightWingPivot = new THREE.Group(); // Mounted at (+0.60, 0.60, 0.02) for flapping
const tailPivot = new THREE.Group();      // 3 fanned #589DB8 tail feathers at (0, 0.42, -0.58)
const headPivot = new THREE.Group();      // Tracks cursor + 2-feather head tuft
// faceFront (0, -0.02, 0.58): awake dot eyes, happy '^ ^' singing arcs, blink 'u u' arcs,
// rosy #F2B6B0 cheeks, and 2-part hinged golden beak (upperBeakPivot + lowerBeakPivot).`
            },
            prompt: {
                label: 'Agent Prompt (Recreate 3D Songbird)',
                btnLabel: 'Copy Prompt',
                code: `Build a single-file interactive 3D web application using HTML, Tailwind CSS, and Three.js (r128) featuring a chubby pastel sky-blue songbird and a tactile 3D 'BIRD IS HERE' sticker button on a warm cream paper-dot background (#F3EFE0). Use a cel-shaded 3-tone MeshToonMaterial palette (#7CC4DE sky blue feathers, #589DB8 slate blue wings and tail, #FAF9E6 cream belly, #F2A83B golden-orange articulated beak and feet, #F2B6B0 rosy cheeks, #5C3E24 dark brown inverted-hull outlines) with a soft sky-blue backdrop disc (#BCE4F2). Include:
1. Proper 3D bird rig with zero clipping: pivoted golden legs with 3 front toes and 1 back toe that tuck during flight, plump torso with cream belly, flapping slate-blue layered wings, 3-feather fanned tail, cursor-tracking head with 2-feather crest, glossy dot eyes + happy '^ ^' singing eyes + relaxed 'u u' blink eyes, rosy cheeks, and an articulated 2-part hinged beak with an inner rose mouth that opens in sync with birdsong.
2. Smooth 3D cursor tracking, buoyant soaring flight from the left perch onto the button with wing flapping, 3D wind rings, feather bursts, and spring button depression.
3. Periodic gentle humming on the button with floating musical notes (♪, ♫, ♬), plus 3 cycling animations on subsequent clicks (Hover Spin & Serenade, Concert Melody with 5-note synthesized birdsong and 3D sonic rings, Double Flutter Hop), Web Audio synthesis, and a collapsible 'BIRD VFX DOCS' drawer.`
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
            copyTextFallback(DOC_SNIPPETS.prompt.code, directPromptCopyBtn, 'Copy Prompt for Agent');
        });

        renderDocTab('prompt');

        // =========================================================================
        // 2. WEB AUDIO SYNTHESIZER (Chirps, Wing Flutter, Landing & Birdsong)
        // =========================================================================
        class BirdAudio {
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
            playChirp(baseFreq = 1150, duration = 0.12) {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(baseFreq, now);
                osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.48, now + duration * 0.45);
                osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.18, now + duration);

                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.10, now + 0.018);
                gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + duration + 0.02);
            }
            playWingFlutter(flaps = 3) {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                for (let i = 0; i < flaps; i++) {
                    const start = now + i * 0.085;
                    const src = this.ctx.createBufferSource();
                    src.buffer = this.noiseBuffer;

                    const filter = this.ctx.createBiquadFilter();
                    filter.type = 'bandpass';
                    filter.frequency.setValueAtTime(680, start);
                    filter.Q.value = 1.6;

                    const gain = this.ctx.createGain();
                    gain.gain.setValueAtTime(0.001, start);
                    gain.gain.linearRampToValueAtTime(0.085, start + 0.025);
                    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.075);

                    src.connect(filter);
                    filter.connect(gain);
                    gain.connect(this.ctx.destination);
                    src.start(start);
                    src.stop(start + 0.08);
                }
            }
            playLand() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(210, now);
                osc.frequency.exponentialRampToValueAtTime(98, now + 0.10);
                gain.gain.setValueAtTime(0.13, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.12);
            }
            playSongNote(freq, dur = 0.16) {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const vibrato = this.ctx.createOscillator();
                const vibGain = this.ctx.createGain();
                const gain = this.ctx.createGain();

                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq * 0.94, now);
                osc.frequency.exponentialRampToValueAtTime(freq, now + 0.035);
                osc.frequency.exponentialRampToValueAtTime(freq * 1.03, now + dur);

                vibrato.type = 'sine';
                vibrato.frequency.setValueAtTime(22, now);
                vibGain.gain.setValueAtTime(18, now);

                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.105, now + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

                vibrato.connect(vibGain);
                vibGain.connect(osc.frequency);
                osc.connect(gain);
                gain.connect(this.ctx.destination);

                osc.start(now);
                vibrato.start(now);
                osc.stop(now + dur + 0.02);
                vibrato.stop(now + dur + 0.02);
            }
        }
        const audio = new BirdAudio();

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
        // 3. THREE.JS 3D SCENE, STUDIO LIGHTING & CEL-SHADED MATERIALS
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

        // Warm Cozy Studio Lighting + Soft Sky Fill
        const ambientLight = new THREE.AmbientLight(0xFFFDF5, 0.74);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xFFF6E5, 0.76);
        keyLight.position.set(4, 8, 7);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xBCE4F2, 0.42);
        fillLight.position.set(-6, 3, 5);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xFFFFFF, 0.45);
        rimLight.position.set(0, 5, -6);
        scene.add(rimLight);

        // 3-Tone Cel Gradient Map
        function createToonGradient() {
            const data = new Uint8Array([
                205, 200, 194, 255, // Soft warm shadow
                242, 240, 236, 255, // Midtone
                255, 255, 255, 255  // Highlight
            ]);
            const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
            tex.minFilter = THREE.NearestFilter;
            tex.magFilter = THREE.NearestFilter;
            tex.needsUpdate = true;
            return tex;
        }
        const toonGradient = createToonGradient();

        // Exact Songbird Sticker Materials
        const matSkyBlue = new THREE.MeshToonMaterial({ color: 0x7CC4DE, gradientMap: toonGradient });
        const matSlateBlue = new THREE.MeshToonMaterial({ color: 0x589DB8, gradientMap: toonGradient });
        const matCream = new THREE.MeshToonMaterial({ color: 0xFAF9E6, gradientMap: toonGradient });
        const matBeakGold = new THREE.MeshToonMaterial({ color: 0xF2A83B, gradientMap: toonGradient });
        const matCheekPink = new THREE.MeshToonMaterial({ color: 0xF2B6B0, gradientMap: toonGradient });
        const matInnerMouth = new THREE.MeshBasicMaterial({ color: 0xC95A6B });
        const matBrown = new THREE.MeshToonMaterial({ color: 0x5C3E24, gradientMap: toonGradient });
        const matPerchWood = new THREE.MeshToonMaterial({ color: 0x9C6B43, gradientMap: toonGradient });
        const matWhite = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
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
        // 4. MINIATURE 3D WOODEN PERCH AT HOME SPOT
        // =========================================================================
        const perchGroup = new THREE.Group();
        scene.add(perchGroup);

        const perchBarGeo = new THREE.CylinderGeometry(0.085, 0.085, 1.45, 18);
        perchBarGeo.rotateZ(Math.PI / 2);
        const perchBar = createOutlinedMesh(perchBarGeo, matPerchWood, 0.045);
        perchBar.position.set(0, -0.04, 0);
        perchGroup.add(perchBar);

        const perchPostGeo = new THREE.CylinderGeometry(0.08, 0.095, 0.34, 16);
        const perchPost = createOutlinedMesh(perchPostGeo, matPerchWood, 0.045);
        perchPost.position.set(0, -0.22, 0);
        perchGroup.add(perchPost);

        // =========================================================================
        // 5. BUILD THE PROPER 3D SKY-BLUE SONGBIRD RIG (Zero Clipping Verified!)
        // =========================================================================
        const birdRoot = new THREE.Group(); // Pivot at feet y = 0
        scene.add(birdRoot);

        // Soft 3D Contact Shadow Disc
        const shadowGeo = new THREE.CircleGeometry(0.84, 32);
        const shadowMat = new THREE.MeshBasicMaterial({
            color: 0x5C3E24,
            transparent: true,
            opacity: 0.22,
            depthWrite: false
        });
        const birdShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        birdShadowMesh.rotation.x = -Math.PI / 2;
        scene.add(birdShadowMesh);

        // --- A. LEGS GROUP (Pivoted at top y = 0.38 so legs tuck cleanly backward in flight) ---
        const legsGroup = new THREE.Group();
        birdRoot.add(legsGroup);

        function createBirdLeg(xPos) {
            const legPivot = new THREE.Group();
            legPivot.position.set(xPos, 0.38, 0.0);

            // Slender golden-orange leg (y = 0.04 to 0.38 in birdRoot -> -0.34 to 0 locally)
            const shinGeo = new THREE.CylinderGeometry(0.036, 0.032, 0.34, 12);
            const shin = createOutlinedMesh(shinGeo, matBeakGold, 0.065);
            shin.position.set(0, -0.17, 0);
            legPivot.add(shin);

            // Foot joint at y = -0.34 (world y = 0.04)
            const footGroup = new THREE.Group();
            footGroup.position.set(0, -0.34, 0);
            legPivot.add(footGroup);

            const toeGeo = new THREE.CylinderGeometry(0.020, 0.026, 0.20, 10);
            toeGeo.rotateX(Math.PI / 2);

            // 3 Splayed Front Toes
            [-0.42, 0, 0.42].forEach((angle) => {
                const toe = createOutlinedMesh(toeGeo, matBeakGold, 0.07);
                toe.position.set(Math.sin(angle) * 0.095, 0, Math.cos(angle) * 0.095);
                toe.rotation.y = angle;
                footGroup.add(toe);
            });

            // 1 Back Toe for Perching
            const backToeGeo = new THREE.CylinderGeometry(0.020, 0.026, 0.15, 10);
            backToeGeo.rotateX(Math.PI / 2);
            const backToe = createOutlinedMesh(backToeGeo, matBeakGold, 0.07);
            backToe.position.set(0, 0, -0.075);
            footGroup.add(backToe);

            return legPivot;
        }

        const leftLegPivot = createBirdLeg(-0.22);
        const rightLegPivot = createBirdLeg(0.22);
        legsGroup.add(leftLegPivot, rightLegPivot);

        // --- B. BODY GROUP (child of birdRoot at y = 0.32) ---
        const bodyGroup = new THREE.Group();
        bodyGroup.position.set(0, 0.32, 0);
        birdRoot.add(bodyGroup);

        // Plump Round Sky-Blue Torso Sphere (radius 0.64, scaled 1.02, 0.96, 1.04) at y = 0.56
        const torsoGeo = new THREE.SphereGeometry(0.64, 34, 26);
        torsoGeo.scale(1.02, 0.96, 1.04);
        const torsoMesh = createOutlinedMesh(torsoGeo, matSkyBlue, 0.032);
        torsoMesh.position.set(0, 0.56, 0);
        bodyGroup.add(torsoMesh);

        // Cream Belly Patch Sphere cleanly proud on front-lower chest (zero z-fighting)
        const bellyGeo = new THREE.SphereGeometry(0.50, 28, 22);
        bellyGeo.scale(0.90, 0.86, 0.72);
        const bellyMesh = new THREE.Mesh(bellyGeo, matCream);
        bellyMesh.position.set(0, 0.44, 0.33);
        bodyGroup.add(bellyMesh);

        // --- C. LEFT & RIGHT SCULPTED LAYERED WINGS (Mounted at shoulders x = ±0.60, y = 0.60, z = 0.02) ---
        function createWing(sideSign) {
            // sideSign: -1 for left wing, +1 for right wing
            const wingPivot = new THREE.Group();
            wingPivot.position.set(sideSign * 0.60, 0.60, 0.02);

            // Primary sculpted teardrop/feather wing in Slate Blue (#589DB8)
            const primaryWingGeo = new THREE.SphereGeometry(0.42, 24, 20);
            primaryWingGeo.scale(0.36, 1.05, 0.76);
            const primaryWing = createOutlinedMesh(primaryWingGeo, matSlateBlue, 0.04);
            primaryWing.position.set(sideSign * 0.14, -0.22, -0.06);
            primaryWing.rotation.z = sideSign * 0.28;
            primaryWing.rotation.x = 0.26;
            wingPivot.add(primaryWing);

            // Secondary feather layer peeking underneath/behind for rich silhouette
            const secondaryFeatherGeo = new THREE.SphereGeometry(0.30, 18, 16);
            secondaryFeatherGeo.scale(0.28, 0.98, 0.60);
            const secondaryFeather = createOutlinedMesh(secondaryFeatherGeo, matSkyBlue, 0.048);
            secondaryFeather.position.set(sideSign * 0.11, -0.34, -0.22);
            secondaryFeather.rotation.z = sideSign * 0.22;
            secondaryFeather.rotation.x = 0.45;
            wingPivot.add(secondaryFeather);

            return wingPivot;
        }

        const leftWingPivot = createWing(-1);
        const rightWingPivot = createWing(1);
        bodyGroup.add(leftWingPivot, rightWingPivot);

        // --- D. FANNED 3-FEATHER TAIL (Mounted at lower back 0, 0.42, -0.58) ---
        const tailPivot = new THREE.Group();
        tailPivot.position.set(0, 0.42, -0.58);
        bodyGroup.add(tailPivot);

        const tailFeatherGeo = new THREE.SphereGeometry(0.18, 16, 14);
        tailFeatherGeo.scale(0.62, 0.28, 2.05);

        [-0.30, 0, 0.30].forEach((yawAngle, idx) => {
            const feather = createOutlinedMesh(tailFeatherGeo, matSlateBlue, 0.05);
            const spreadX = Math.sin(yawAngle) * 0.22;
            const lengthZ = idx === 1 ? -0.28 : -0.24;
            feather.position.set(spreadX, 0.03, lengthZ);
            feather.rotation.y = -yawAngle;
            feather.rotation.x = 0.24;
            tailPivot.add(feather);
        });

        // --- E. CHUBBY HEAD PIVOT (Mounted at neck 0, 1.06, 0.06) ---
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 1.06, 0.06);
        bodyGroup.add(headPivot);

        // Chubby Sky-Blue Head Sphere (radius 0.58, scaled 1.08, 0.96, 0.98)
        // Half-extents: rx = 0.626, ry = 0.557, rz = 0.568 (with 0.032 outline: rz_out = 0.586)
        const headGeo = new THREE.SphereGeometry(0.58, 34, 26);
        headGeo.scale(1.08, 0.96, 0.98);
        const headMesh = createOutlinedMesh(headGeo, matSkyBlue, 0.032);
        headPivot.add(headMesh);

        // Cute 2-Feather Head Tuft / Crest on Top of Head (y = 0.54, tilted slightly back)
        const crestGroup = new THREE.Group();
        crestGroup.position.set(0, 0.54, 0.02);
        headPivot.add(crestGroup);

        const crestMainGeo = new THREE.ConeGeometry(0.11, 0.28, 16);
        const crestMain = createOutlinedMesh(crestMainGeo, matSkyBlue, 0.055);
        crestMain.position.set(0.03, 0.08, -0.02);
        crestMain.rotation.set(-0.28, 0, -0.18);
        crestGroup.add(crestMain);

        const crestSubGeo = new THREE.ConeGeometry(0.085, 0.21, 14);
        const crestSub = createOutlinedMesh(crestSubGeo, matSlateBlue, 0.06);
        crestSub.position.set(-0.07, 0.05, -0.05);
        crestSub.rotation.set(-0.36, 0, 0.26);
        crestGroup.add(crestSub);

        // --- F. CRISP, NON-CLIPPING FACIAL FEATURES (faceFront at 0, -0.02, 0.58) ---
        const faceFront = new THREE.Group();
        faceFront.position.set(0, -0.02, 0.58);
        headPivot.add(faceFront);

        // 1. Awake Glossy Dark-Brown Dot Eyes + White Highlight Dots
        const eyesAwakeGroup = new THREE.Group();
        faceFront.add(eyesAwakeGroup);

        const eyeBallGeo = new THREE.SphereGeometry(0.078, 18, 16);
        eyeBallGeo.scale(1.0, 1.06, 0.65);
        const eyeHighlightGeo = new THREE.SphereGeometry(0.025, 12, 12);

        const leftEyeGroup = new THREE.Group();
        leftEyeGroup.position.set(-0.26, 0.08, -0.02); // Head Z = 0.56 (snug on head surface 0.513, front at 0.61)
        leftEyeGroup.add(new THREE.Mesh(eyeBallGeo, matBrown));
        const leftHi = new THREE.Mesh(eyeHighlightGeo, matWhite);
        leftHi.position.set(-0.024, 0.026, 0.044);
        leftEyeGroup.add(leftHi);
        eyesAwakeGroup.add(leftEyeGroup);

        const rightEyeGroup = new THREE.Group();
        rightEyeGroup.position.set(0.26, 0.08, -0.02);
        rightEyeGroup.add(new THREE.Mesh(eyeBallGeo, matBrown));
        const rightHi = new THREE.Mesh(eyeHighlightGeo, matWhite);
        rightHi.position.set(-0.024, 0.026, 0.044);
        rightEyeGroup.add(rightHi);
        eyesAwakeGroup.add(rightEyeGroup);

        // 2. Happy '^ ^' Singing Eyes (TubeGeometry arcs curved upward)
        const eyesHappyGroup = new THREE.Group();
        eyesHappyGroup.visible = false;
        faceFront.add(eyesHappyGroup);

        function createEyeArc(x, y, z, archUp) {
            const midY = archUp ? 0.048 : -0.045;
            const endY = archUp ? -0.015 : 0.018;
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(-0.072, endY, -0.012),
                new THREE.Vector3(0, midY, 0.018),
                new THREE.Vector3(0.072, endY, -0.012)
            );
            const geo = new THREE.TubeGeometry(curve, 14, 0.021, 8, false);
            const mesh = new THREE.Mesh(geo, matBrown);
            mesh.position.set(x, y, z);
            return mesh;
        }
        eyesHappyGroup.add(createEyeArc(-0.26, 0.08, 0.005, true));
        eyesHappyGroup.add(createEyeArc(0.26, 0.08, 0.005, true));

        // 3. Relaxed 'u u' Blink / Rest Eyes
        const eyesBlinkGroup = new THREE.Group();
        eyesBlinkGroup.visible = false;
        faceFront.add(eyesBlinkGroup);
        eyesBlinkGroup.add(createEyeArc(-0.26, 0.08, 0.005, false));
        eyesBlinkGroup.add(createEyeArc(0.26, 0.08, 0.005, false));

        // 4. Rosy Pink Blush Ovals (#F2B6B0) hugging cheeks cleanly in front of head surface
        const blushGeo = new THREE.SphereGeometry(0.095, 16, 14);
        blushGeo.scale(1.18, 0.64, 0.36);

        const leftBlush = new THREE.Mesh(blushGeo, matCheekPink);
        leftBlush.position.set(-0.35, -0.04, -0.07); // Head Z = 0.51 (cleanly ahead of cheek outline 0.482)
        leftBlush.rotation.y = -0.52;
        faceFront.add(leftBlush);

        const rightBlush = new THREE.Mesh(blushGeo, matCheekPink);
        rightBlush.position.set(0.35, -0.04, -0.07);
        rightBlush.rotation.y = 0.52;
        faceFront.add(rightBlush);

        // 5. Articulated 2-Part Golden-Orange Beak + Expressive Dark-Rose Inner Mouth
        const beakGroup = new THREE.Group();
        beakGroup.position.set(0, -0.02, 0.02); // Head Z = 0.60 (proud of head front 0.586)
        faceFront.add(beakGroup);

        // Upper Beak Pivot
        const upperBeakPivot = new THREE.Group();
        upperBeakPivot.position.set(0, 0.022, -0.01);
        beakGroup.add(upperBeakPivot);

        const upperBeakGeo = new THREE.ConeGeometry(0.11, 0.23, 18);
        upperBeakGeo.rotateX(Math.PI / 2); // Point forward along +Z
        upperBeakGeo.scale(1.18, 0.68, 1.0);
        const upperBeak = createOutlinedMesh(upperBeakGeo, matBeakGold, 0.055);
        upperBeak.position.set(0, 0.018, 0.095);
        upperBeakPivot.add(upperBeak);

        // Lower Beak Pivot (hinged at base so positive X rotation opens downward!)
        const lowerBeakPivot = new THREE.Group();
        lowerBeakPivot.position.set(0, -0.008, -0.01);
        beakGroup.add(lowerBeakPivot);

        const lowerBeakGeo = new THREE.ConeGeometry(0.088, 0.19, 16);
        lowerBeakGeo.rotateX(Math.PI / 2); // Point forward along +Z
        lowerBeakGeo.scale(1.12, 0.58, 1.0);
        const lowerBeak = createOutlinedMesh(lowerBeakGeo, matBeakGold, 0.055);
        lowerBeak.position.set(0, -0.018, 0.078);
        lowerBeakPivot.add(lowerBeak);

        // Tiny Dark-Rose Inner Mouth tucked inside beak (visible when beak opens!)
        const innerMouthGeo = new THREE.SphereGeometry(0.064, 14, 12);
        innerMouthGeo.scale(1.05, 0.72, 1.0);
        const innerMouth = new THREE.Mesh(innerMouthGeo, matInnerMouth);
        innerMouth.position.set(0, -0.005, 0.032);
        beakGroup.add(innerMouth);

        // =========================================================================
        // 6. 3D WIND / SONIC RING VFX
        // =========================================================================
        const ringVfxList = [];
        function spawn3DRing(pos3D, colorHex = 0xBCE4F2, isSonicVertical = false) {
            const ringGeo = new THREE.RingGeometry(0.22, 0.34, 36);
            const ringMat = new THREE.MeshBasicMaterial({
                color: colorHex,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.88,
                depthWrite: false
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.position.copy(pos3D);
            if (!isSonicVertical) {
                ring.position.y += 0.04;
                ring.rotation.x = -Math.PI / 2;
            }
            scene.add(ring);
            ringVfxList.push({
                mesh: ring,
                age: 0,
                maxAge: isSonicVertical ? 0.62 : 0.48,
                maxScale: isSonicVertical ? 3.8 : 3.2
            });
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
            FLYING_TO_BTN: 'FLYING_TO_BTN',
            LANDING_SETTLE: 'LANDING_SETTLE',
            PERCHED_ON_BTN: 'PERCHED_ON_BTN',
            HOVER_SPIN: 'HOVER_SPIN',
            CONCERT_MELODY: 'CONCERT_MELODY',
            DOUBLE_FLUTTER_HOP: 'DOUBLE_FLUTTER_HOP'
        };

        const CONCERT_NOTES = [
            { freq: 1046.5, time: 0.05 }, // C6
            { freq: 1318.5, time: 0.28 }, // E6
            { freq: 1568.0, time: 0.50 }, // G6
            { freq: 1318.5, time: 0.74 }, // E6
            { freq: 1760.0, time: 0.96 }  // A6
        ];

        const bird = {
            state: STATES.IDLE_HOME,
            stateTimer: 0,
            pos: new THREE.Vector3(-2.5, -1.2, 0),
            startPos: new THREE.Vector3(),
            targetPos: new THREE.Vector3(),
            flightDuration: 0.72,
            flightArcHeight: 2.45,
            nextState: STATES.FLYING_TO_BTN,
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
            wingFlap: 0,
            wingSpread: 0,
            legTuck: 0,
            tailBob: 0,
            beakOpen: 0,
            blinkTimer: 2.2,
            humTimer: 1.9,
            humActiveTimer: 0,
            featherSpawnTimer: 0,
            actionCycle: 0,
            concertNoteIdx: 0,
            doubleHopMidDone: false
        };

        // Cursor 3D Look-At Tracking
        const pointer = { x: 0, y: 0 };
        window.addEventListener('pointermove', (e) => {
            pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        function setEyeMode(mode) {
            // mode: 'awake' | 'happy' | 'blink'
            eyesAwakeGroup.visible = mode === 'awake';
            eyesHappyGroup.visible = mode === 'happy';
            eyesBlinkGroup.visible = mode === 'blink';
        }

        function spawnMusicalNote(offsetX = 0) {
            const beakWorld = bird.pos.clone().add(new THREE.Vector3(0.28 + offsetX, 1.55, 0.35));
            const screen = world3DToScreen(beakWorld);
            const el = document.createElement('div');
            const symbols = ['♪', '♫', '♬'];
            const colors = ['#5C3E24', '#589DB8', '#F2A83B', '#E57F84'];
            el.className = 'note-particle absolute font-black drop-shadow-sm';
            el.style.left = `${screen.x}px`;
            el.style.top = `${screen.y}px`;
            el.style.color = colors[Math.floor(Math.random() * colors.length)];
            el.style.fontSize = `${18 + Math.random() * 8}px`;
            el.style.setProperty('--nx', `${(Math.random() - 0.3) * 58}px`);
            el.style.setProperty('--nrot', `${Math.round((Math.random() - 0.5) * 38)}deg`);
            el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            particleLayer.appendChild(el);
            setTimeout(() => el.remove(), 1900);
        }

        function spawnFeatherBurst(worldPos, count = 6, includeSparkles = true) {
            const screen = world3DToScreen(worldPos);
            for (let i = 0; i < count; i++) {
                const el = document.createElement('div');
                el.className = 'feather-particle absolute';
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
                const dist = 34 + Math.random() * 32;
                const rotDeg = Math.round((Math.random() - 0.5) * 180);
                el.style.left = `${screen.x}px`;
                el.style.top = `${screen.y}px`;
                el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
                el.style.setProperty('--ty', `${Math.sin(angle) * dist - 20}px`);
                el.style.setProperty('--rot', `${rotDeg}deg`);

                if (!includeSparkles || i % 2 === 0) {
                    const fill = i % 3 === 0 ? '#589DB8' : '#7CC4DE';
                    el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="${fill}" stroke="#5C3E24" stroke-width="2"><path d="M20 4C12 4 6 10 4 20c10-2 16-8 16-16z"/><line x1="6" y1="18" x2="15" y2="9" stroke="#5C3E24" stroke-width="1.8"/></svg>`;
                } else {
                    const bg = i % 3 === 1 ? '#F9DC6B' : '#BCE4F2';
                    el.innerHTML = `<div style="width:9px;height:9px;border-radius:9999px;background:${bg};border:2px solid #5C3E24;"></div>`;
                }
                particleLayer.appendChild(el);
                setTimeout(() => el.remove(), 800);
            }
        }

        function handleButtonClick() {
            const busy =
                bird.state === STATES.ANTICIPATION ||
                bird.state === STATES.FLYING_TO_BTN ||
                bird.state === STATES.HOVER_SPIN ||
                bird.state === STATES.CONCERT_MELODY ||
                bird.state === STATES.DOUBLE_FLUTTER_HOP;
            if (busy) return;

            if (bird.state === STATES.IDLE_HOME) {
                bird.state = STATES.ANTICIPATION;
                bird.stateTimer = 0;
                bird.nextState = STATES.FLYING_TO_BTN;
                setEyeMode('awake');
                btnSubtext.textContent = 'Taking flight!';
            } else {
                // Permanently stays on the button; cycles through 3 musical & flight animations!
                const nextActions = [
                    STATES.HOVER_SPIN,
                    STATES.CONCERT_MELODY,
                    STATES.DOUBLE_FLUTTER_HOP
                ];
                const chosen = nextActions[bird.actionCycle % 3];
                bird.actionCycle++;

                if (chosen === STATES.CONCERT_MELODY) {
                    bird.state = STATES.CONCERT_MELODY;
                    bird.stateTimer = 0;
                    bird.concertNoteIdx = 0;
                    setEyeMode('happy');
                    btnBadge.textContent = 'SINGING ♪';
                    btnSubtext.textContent = 'Enjoy the melody!';
                } else {
                    bird.state = STATES.ANTICIPATION;
                    bird.stateTimer = 0;
                    bird.nextState = chosen;
                    bird.doubleHopMidDone = false;
                    setEyeMode('awake');
                }
            }
        }

        actionBtn.addEventListener('click', handleButtonClick);
        window.addEventListener('pointerdown', (e) => {
            const screenBird = world3DToScreen(bird.pos.clone().add(new THREE.Vector3(0, 0.95, 0)));
            const dist = Math.hypot(e.clientX - screenBird.x, e.clientY - screenBird.y);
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
            bird.pos.copy(homeWorld);
            perchGroup.position.copy(homeWorld);
        }

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);

            const { homeWorld, btnTopWorld } = getWorldTargets();
            perchGroup.position.copy(homeWorld);
            if (bird.state === STATES.IDLE_HOME) {
                bird.pos.copy(homeWorld);
            } else if (bird.state === STATES.PERCHED_ON_BTN || bird.state === STATES.LANDING_SETTLE || bird.state === STATES.CONCERT_MELODY) {
                bird.pos.copy(btnTopWorld);
            }
        });

        function animate(now) {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const timeSec = now / 1000;

            const { homeWorld, btnTopWorld } = getWorldTargets();
            perchGroup.position.copy(homeWorld);
            bird.stateTimer += dt;

            // -----------------------------------------------------------------
            // A. STATE MACHINE & 3D SONGBIRD KINEMATICS
            // -----------------------------------------------------------------
            switch (bird.state) {
                case STATES.IDLE_HOME: {
                    bird.pos.lerp(homeWorld, 10 * dt);
                    const breath = Math.sin(timeSec * 3.4);
                    bird.targetScaleX = 1 + breath * 0.022;
                    bird.targetScaleY = 1 - breath * 0.022;

                    // Smooth 3D Cursor Look-At Tracking
                    bird.yaw += ((0.24 + pointer.x * 0.24) - bird.yaw) * 6 * dt;
                    bird.pitch += (0 - bird.pitch) * 8 * dt;
                    bird.roll += (0 - bird.roll) * 8 * dt;
                    bird.headYaw += ((pointer.x * 0.36) - bird.headYaw) * 8 * dt;
                    bird.headPitch += ((-pointer.y * 0.22) - bird.headPitch) * 8 * dt;
                    bird.headRoll = Math.sin(timeSec * 1.9) * 0.06;

                    bird.wingSpread += (0 - bird.wingSpread) * 10 * dt;
                    bird.wingFlap = Math.sin(timeSec * 2.2) * 0.03;
                    bird.legTuck += (0 - bird.legTuck) * 10 * dt;
                    bird.tailBob = Math.sin(timeSec * 3.2) * 0.12;
                    bird.beakOpen += (0 - bird.beakOpen) * 12 * dt;

                    // Natural Blinking
                    bird.blinkTimer -= dt;
                    if (bird.blinkTimer <= 0) {
                        setEyeMode('blink');
                        setTimeout(() => {
                            if (bird.state === STATES.IDLE_HOME) setEyeMode('awake');
                        }, 130);
                        bird.blinkTimer = 2.3 + Math.random() * 2.4;
                    }
                    break;
                }

                case STATES.ANTICIPATION: {
                    const dur = 0.14;
                    const t = Math.min(bird.stateTimer / dur, 1);
                    const ease = Math.sin(t * Math.PI * 0.5);

                    bird.targetScaleX = 1 + 0.22 * ease;
                    bird.targetScaleY = 1 - 0.22 * ease;
                    bird.headPitch = 0.16 * ease;
                    bird.wingSpread = 0.72 * ease; // Spread wings ready for takeoff!
                    bird.wingFlap = 0.15 * ease;

                    if (bird.nextState !== STATES.FLYING_TO_BTN) {
                        btnSpring.vy += 110 * dt;
                    }

                    if (t >= 1) {
                        bird.state = bird.nextState;
                        bird.stateTimer = 0;
                        bird.startPos.copy(bird.pos);
                        bird.featherSpawnTimer = 0.05;

                        if (bird.state === STATES.FLYING_TO_BTN) {
                            bird.targetPos.copy(btnTopWorld);
                            bird.flightDuration = 0.72;
                            bird.flightArcHeight = 2.45;
                            audio.playWingFlutter(4);
                            audio.playChirp(1180, 0.11);
                            spawn3DRing(bird.startPos, 0xBCE4F2, false);
                            spawnFeatherBurst(bird.startPos.clone().add(new THREE.Vector3(0, 0.7, 0)), 7, true);
                        } else if (bird.state === STATES.HOVER_SPIN) {
                            bird.targetPos.copy(btnTopWorld);
                            bird.flightDuration = 0.76;
                            bird.flightArcHeight = 1.95;
                            btnSpring.vy = 210;
                            audio.playWingFlutter(4);
                            audio.playChirp(1320, 0.13);
                            spawn3DRing(bird.startPos, 0xF9DC6B, false);
                            spawnFeatherBurst(bird.startPos.clone().add(new THREE.Vector3(0, 0.8, 0)), 8, true);
                            btnBadge.textContent = 'HOVER SPIN';
                        } else if (bird.state === STATES.DOUBLE_FLUTTER_HOP) {
                            bird.targetPos.copy(btnTopWorld);
                            bird.flightDuration = 0.68;
                            bird.flightArcHeight = 1.38;
                            btnSpring.vy = 200;
                            audio.playWingFlutter(3);
                            audio.playChirp(1240, 0.10);
                            spawn3DRing(bird.startPos, 0xBCE4F2, false);
                            btnBadge.textContent = 'FLUTTER HOP';
                        }
                    }
                    break;
                }

                case STATES.FLYING_TO_BTN: {
                    bird.targetPos.copy(btnTopWorld);
                    const t = Math.min(bird.stateTimer / bird.flightDuration, 1);

                    // Buoyant curved soaring arc onto the button
                    const smoothT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
                    bird.pos.lerpVectors(bird.startPos, bird.targetPos, smoothT);
                    bird.pos.y += 4 * bird.flightArcHeight * t * (1 - t) + Math.sin(t * Math.PI * 5) * 0.08;

                    // Rapid smooth wing flapping & tucked legs in flight
                    bird.wingSpread = 0.88;
                    bird.wingFlap = Math.sin(timeSec * 34) * 0.85;
                    bird.legTuck = t < 0.82 ? 1.0 : (1 - (t - 0.82) / 0.18); // Untuck legs right before landing

                    // Gentle aerial banking & pitch
                    bird.pitch = (1 - 2 * t) * -0.26;
                    bird.yaw = (1 - t) * 0.55 + t * -0.10;
                    bird.roll = Math.sin(t * Math.PI) * -0.22;
                    bird.headPitch = (1 - 2 * t) * 0.16;
                    bird.tailBob = Math.sin(timeSec * 22) * 0.25;

                    const speedFactor = Math.abs(1 - 2 * t);
                    bird.targetScaleX = 1 - 0.12 * speedFactor;
                    bird.targetScaleY = 1 + 0.15 * speedFactor;

                    // Trailing flutter feather particles mid-flight
                    bird.featherSpawnTimer -= dt;
                    if (bird.featherSpawnTimer <= 0 && t < 0.85) {
                        spawnFeatherBurst(bird.pos.clone().add(new THREE.Vector3(0, 0.6, 0)), 2, false);
                        bird.featherSpawnTimer = 0.18;
                    }

                    if (t >= 1) {
                        bird.pos.copy(bird.targetPos);
                        bird.pitch = 0;
                        bird.roll = 0;
                        bird.legTuck = 0;
                        bird.scaleX = 1.26;
                        bird.scaleY = 0.76;
                        btnSpring.vy = 270;
                        audio.playLand();
                        spawn3DRing(bird.pos, 0xBCE4F2, false);
                        spawnFeatherBurst(bird.pos.clone().add(new THREE.Vector3(0, 0.5, 0)), 7, true);

                        // Burst into welcoming song immediately on landing!
                        bird.state = STATES.LANDING_SETTLE;
                        bird.stateTimer = 0;
                        setEyeMode('happy');
                        audio.playSongNote(1174.66, 0.16);
                        setTimeout(() => audio.playSongNote(1567.98, 0.22), 130);
                        spawnMusicalNote(-0.1);
                        spawnMusicalNote(0.2);
                    }
                    break;
                }

                case STATES.LANDING_SETTLE: {
                    bird.pos.copy(btnTopWorld);
                    const t = Math.min(bird.stateTimer / 0.42, 1);

                    // Wings flare gently to settle, beak chirps happily
                    bird.wingSpread = (1 - t) * 0.55;
                    bird.wingFlap = Math.sin(t * Math.PI * 4) * 0.28 * (1 - t);
                    bird.beakOpen = Math.sin(t * Math.PI * 3) * 0.55 * (1 - t * 0.3);
                    bird.targetScaleX = 1.02;
                    bird.targetScaleY = 0.98;
                    bird.headRoll = Math.sin(t * Math.PI * 2) * 0.14;
                    bird.tailBob = Math.sin(t * Math.PI * 4) * 0.22;

                    if (t >= 1) {
                        bird.state = STATES.PERCHED_ON_BTN;
                        bird.stateTimer = 0;
                        bird.humTimer = 1.6;
                        bird.humActiveTimer = 0;
                        bird.beakOpen = 0;
                        setEyeMode('awake');

                        btnBadge.textContent = 'PERCHED ♪';
                        btnSubtext.textContent = 'Click to sing & spin!';
                        statusCaption.innerHTML = `Our little bird is perched on the <span class="underline decoration-[#7CC4DE] decoration-2">“BIRD”</span> button! Click again for spins, melodies &amp; hops!`;
                    }
                    break;
                }

                case STATES.PERCHED_ON_BTN: {
                    bird.pos.copy(btnTopWorld);

                    const breath = Math.sin(timeSec * 3.2);
                    bird.targetScaleX = 1 + breath * 0.025;
                    bird.targetScaleY = 1 - breath * 0.025;

                    // Cursor look-at tracking while perched
                    bird.yaw += ((-0.08 + pointer.x * 0.24) - bird.yaw) * 6 * dt;
                    bird.pitch += (0 - bird.pitch) * 8 * dt;
                    bird.roll += (0 - bird.roll) * 8 * dt;
                    bird.headYaw += ((pointer.x * 0.34) - bird.headYaw) * 8 * dt;
                    bird.headPitch += ((-pointer.y * 0.20) - bird.headPitch) * 8 * dt;
                    bird.headRoll = Math.sin(timeSec * 1.8) * 0.07;
                    bird.legTuck += (0 - bird.legTuck) * 10 * dt;
                    bird.tailBob = Math.sin(timeSec * 3.4) * 0.14;

                    // Periodic gentle humming & chirping with floating musical notes
                    bird.humTimer -= dt;
                    if (bird.humTimer <= 0) {
                        bird.humActiveTimer = 0.42;
                        bird.humTimer = 2.6 + Math.random() * 1.8;
                        const humNotes = [1046.5, 1174.66, 1318.5, 1567.98];
                        audio.playChirp(humNotes[Math.floor(Math.random() * humNotes.length)], 0.14);
                        spawnMusicalNote(0.05);
                        setEyeMode('happy');
                    }

                    if (bird.humActiveTimer > 0) {
                        bird.humActiveTimer -= dt;
                        const hp = Math.max(0, bird.humActiveTimer / 0.42);
                        bird.beakOpen = Math.sin(hp * Math.PI * 2) * 0.42;
                        bird.wingSpread = 0.16 * hp;
                        bird.wingFlap = Math.sin(timeSec * 24) * 0.14 * hp;
                        if (bird.humActiveTimer <= 0) {
                            bird.beakOpen = 0;
                            setEyeMode('awake');
                        }
                    } else {
                        bird.wingSpread += (0 - bird.wingSpread) * 10 * dt;
                        bird.wingFlap = Math.sin(timeSec * 2.2) * 0.03;
                        bird.beakOpen += (0 - bird.beakOpen) * 12 * dt;

                        // Natural blinking when not humming
                        bird.blinkTimer -= dt;
                        if (bird.blinkTimer <= 0) {
                            setEyeMode('blink');
                            setTimeout(() => {
                                if (bird.state === STATES.PERCHED_ON_BTN && bird.humActiveTimer <= 0) {
                                    setEyeMode('awake');
                                }
                            }, 130);
                            bird.blinkTimer = 2.4 + Math.random() * 2.2;
                        }
                    }
                    break;
                }

                case STATES.HOVER_SPIN: {
                    // Animation 1: Joyful 360-degree hovering spin above the button, then serenade!
                    bird.targetPos.copy(btnTopWorld);
                    const t = Math.min(bird.stateTimer / bird.flightDuration, 1);

                    bird.pos.copy(btnTopWorld);
                    bird.pos.y += 4 * bird.flightArcHeight * t * (1 - t);

                    bird.yaw = -0.08 + t * Math.PI * 2;
                    bird.roll = Math.sin(t * Math.PI) * 0.22;
                    bird.wingSpread = 0.92;
                    bird.wingFlap = Math.sin(timeSec * 38) * 0.88;
                    bird.legTuck = Math.sin(t * Math.PI);
                    bird.beakOpen = Math.sin(t * Math.PI * 3) * 0.35;
                    bird.tailBob = Math.sin(timeSec * 24) * 0.28;

                    const speedFactor = Math.abs(1 - 2 * t);
                    bird.targetScaleX = 1 - 0.12 * speedFactor;
                    bird.targetScaleY = 1 + 0.16 * speedFactor;

                    if (t >= 1) {
                        bird.pos.copy(btnTopWorld);
                        bird.yaw = -0.08;
                        bird.roll = 0;
                        bird.pitch = 0;
                        bird.legTuck = 0;
                        bird.scaleX = 1.25;
                        bird.scaleY = 0.77;
                        btnSpring.vy = 250;
                        audio.playLand();
                        audio.playSongNote(1318.5, 0.16);
                        setTimeout(() => audio.playSongNote(1568.0, 0.20), 120);
                        spawn3DRing(bird.pos, 0xF9DC6B, false);
                        spawnFeatherBurst(bird.pos.clone().add(new THREE.Vector3(0, 0.7, 0)), 7, true);
                        spawnMusicalNote(-0.15);
                        spawnMusicalNote(0.18);

                        bird.state = STATES.LANDING_SETTLE;
                        bird.stateTimer = 0;
                        setEyeMode('happy');
                    }
                    break;
                }

                case STATES.CONCERT_MELODY: {
                    // Animation 2: Perched 5-note birdsong concert with chest puff, head tilts & sonic rings!
                    bird.pos.copy(btnTopWorld);
                    const totalDur = 1.32;
                    const t = Math.min(bird.stateTimer / totalDur, 1);

                    // Trigger each of the 5 musical notes in sync with beak & particles
                    while (
                        bird.concertNoteIdx < CONCERT_NOTES.length &&
                        bird.stateTimer >= CONCERT_NOTES[bird.concertNoteIdx].time
                    ) {
                        const note = CONCERT_NOTES[bird.concertNoteIdx];
                        audio.playSongNote(note.freq, 0.20);
                        spawnMusicalNote((bird.concertNoteIdx % 2 === 0 ? -0.15 : 0.18));
                        spawn3DRing(bird.pos.clone().add(new THREE.Vector3(0, 1.15, 0.35)), 0x7CC4DE, true);
                        bird.scaleX = 1.14;
                        bird.scaleY = 0.90;
                        bird.concertNoteIdx++;
                    }

                    // Expressive singing posture: puffed chest, side-to-side head tilt, wing flutters & beak sync
                    bird.targetScaleX = 1.08 + Math.sin(timeSec * 14) * 0.04;
                    bird.targetScaleY = 0.96 - Math.sin(timeSec * 14) * 0.03;
                    bird.headRoll = Math.sin(t * Math.PI * 5) * 0.24;
                    bird.headPitch = -0.14 + Math.sin(t * Math.PI * 10) * 0.08;
                    bird.headYaw = Math.sin(t * Math.PI * 3) * 0.22;
                    bird.wingSpread = 0.42;
                    bird.wingFlap = Math.sin(timeSec * 28) * 0.36;
                    bird.tailBob = Math.sin(timeSec * 18) * 0.28;
                    bird.beakOpen = 0.22 + Math.abs(Math.sin(t * Math.PI * 5)) * 0.62;

                    if (t >= 1) {
                        bird.state = STATES.PERCHED_ON_BTN;
                        bird.stateTimer = 0;
                        bird.beakOpen = 0;
                        bird.humTimer = 2.2;
                        setEyeMode('awake');
                        btnBadge.textContent = 'PERCHED ♪';
                        btnSubtext.textContent = 'Click to sing & spin!';
                    }
                    break;
                }

                case STATES.DOUBLE_FLUTTER_HOP: {
                    // Animation 3: Playful bouncy double-hop above the button with banking wing flaps!
                    bird.targetPos.copy(btnTopWorld);
                    const t = Math.min(bird.stateTimer / bird.flightDuration, 1);

                    bird.pos.copy(btnTopWorld);
                    const bouncePhase = (t * 2) % 1;
                    const amp = t < 0.5 ? bird.flightArcHeight : bird.flightArcHeight * 0.72;
                    bird.pos.y += 4 * amp * bouncePhase * (1 - bouncePhase);

                    bird.yaw = -0.08 + Math.sin(t * Math.PI * 2) * 0.38;
                    bird.roll = Math.cos(t * Math.PI * 2) * 0.22;
                    bird.wingSpread = 0.80;
                    bird.wingFlap = Math.sin(timeSec * 36) * 0.76;
                    bird.legTuck = Math.sin(bouncePhase * Math.PI) * 0.85;
                    bird.beakOpen = Math.sin(bouncePhase * Math.PI) * 0.35;

                    if (t >= 0.5 && !bird.doubleHopMidDone) {
                        bird.doubleHopMidDone = true;
                        btnSpring.vy = 205;
                        audio.playChirp(1480, 0.11);
                        audio.playWingFlutter(2);
                        spawn3DRing(btnTopWorld, 0xBCE4F2, false);
                        spawnMusicalNote(0.12);
                    }

                    const speedFactor = Math.abs(1 - 2 * bouncePhase);
                    bird.targetScaleX = 1 - 0.12 * speedFactor;
                    bird.targetScaleY = 1 + 0.16 * speedFactor;

                    if (t >= 1) {
                        bird.pos.copy(btnTopWorld);
                        bird.yaw = -0.08;
                        bird.roll = 0;
                        bird.pitch = 0;
                        bird.legTuck = 0;
                        bird.scaleX = 1.24;
                        bird.scaleY = 0.78;
                        btnSpring.vy = 240;
                        audio.playLand();
                        spawn3DRing(bird.pos, 0xBCE4F2, false);
                        spawnFeatherBurst(bird.pos.clone().add(new THREE.Vector3(0, 0.6, 0)), 5, true);

                        bird.state = STATES.LANDING_SETTLE;
                        bird.stateTimer = 0;
                        setEyeMode('happy');
                    }
                    break;
                }
            }

            // -----------------------------------------------------------------
            // B. SPRING PHYSICS FOR SQUASH/STRETCH & BUTTON DEPRESSION
            // -----------------------------------------------------------------
            const stiffness = 240;
            const damping = 15;
            bird.velScaleX = (bird.velScaleX + (bird.targetScaleX - bird.scaleX) * stiffness * dt) * Math.exp(-damping * dt);
            bird.velScaleY = (bird.velScaleY + (bird.targetScaleY - bird.scaleY) * stiffness * dt) * Math.exp(-damping * dt);
            bird.scaleX += bird.velScaleX * dt;
            bird.scaleY += bird.velScaleY * dt;
            bird.scaleZ = 1 + (bird.scaleX - 1) * 0.65;

            btnSpring.vy = (btnSpring.vy - btnSpring.y * 280 * dt) * Math.exp(-14 * dt);
            btnSpring.y += btnSpring.vy * dt;
            const btnSquash = Math.max(-0.07, Math.min(0.11, btnSpring.y * 0.0055));
            actionBtn.style.transform = `translateY(${btnSpring.y.toFixed(2)}px) scale(${(1 + btnSquash).toFixed(3)}, ${(1 - btnSquash).toFixed(3)})`;

            // -----------------------------------------------------------------
            // C. APPLY 3D TRANSFORMS TO SONGBIRD RIG
            // -----------------------------------------------------------------
            birdRoot.position.copy(bird.pos);
            birdRoot.rotation.set(bird.pitch, bird.yaw, bird.roll);
            birdRoot.scale.set(bird.scaleX, bird.scaleY, bird.scaleZ);

            headPivot.rotation.set(bird.headPitch, bird.headYaw, bird.headRoll);

            // Wing spread & rapid flapping articulation
            leftWingPivot.rotation.set(bird.wingSpread * 0.22, 0, -(bird.wingSpread * 0.65 + bird.wingFlap));
            rightWingPivot.rotation.set(bird.wingSpread * 0.22, 0, (bird.wingSpread * 0.65 + bird.wingFlap));

            // Legs smoothly tuck backward during flight
            leftLegPivot.rotation.x = bird.legTuck * 1.15;
            rightLegPivot.rotation.x = bird.legTuck * 1.15;

            // Fanned tail bob
            tailPivot.rotation.x = bird.tailBob;

            // Articulated 2-part beak opening & closing for singing/chirping
            upperBeakPivot.rotation.x = -bird.beakOpen * 0.24;
            lowerBeakPivot.rotation.x = bird.beakOpen * 0.52;
            innerMouth.visible = bird.beakOpen > 0.08;

            // Ground / Button Surface Shadow
            const isAtHome =
                bird.state === STATES.IDLE_HOME ||
                (bird.state === STATES.ANTICIPATION && bird.nextState === STATES.FLYING_TO_BTN);
            const surfaceY = isAtHome ? homeWorld.y : btnTopWorld.y;
            const heightAbove = Math.max(0, bird.pos.y - surfaceY);
            const shadowScale = Math.max(0.30, 1 - heightAbove / 3.4);
            birdShadowMesh.position.set(bird.pos.x, surfaceY + 0.02, bird.pos.z);
            birdShadowMesh.scale.setScalar(shadowScale);
            shadowMat.opacity = 0.24 * shadowScale;

            // -----------------------------------------------------------------
            // D. UPDATE 3D WIND & SONIC RING VFX
            // -----------------------------------------------------------------
            for (let i = ringVfxList.length - 1; i >= 0; i--) {
                const r = ringVfxList[i];
                r.age += dt;
                const p = r.age / r.maxAge;
                if (p >= 1) {
                    scene.remove(r.mesh);
                    r.mesh.geometry.dispose();
                    r.mesh.material.dispose();
                    ringVfxList.splice(i, 1);
                } else {
                    const s = 1 + p * r.maxScale;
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