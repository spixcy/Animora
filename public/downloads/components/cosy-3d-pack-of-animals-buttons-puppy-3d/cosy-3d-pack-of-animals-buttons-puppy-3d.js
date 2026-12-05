// =========================================================================
        // 1. MOTION-VFX DOCS DATA & INTERACTION
        // =========================================================================
        const DOC_SNIPPETS = {
            css: {
                label: 'CSS Keyframes (Squash, Stretch, Jump Arc & Sleep)',
                btnLabel: 'Copy CSS',
                code: `/* Anticipation Crouch -> Stretch Launch -> Parabolic Arc -> Cozy Nap */
@keyframes puppyJumpArc {
  0%   { transform: translate(0, 0) scale(1.24, 0.76); } /* Anticipation Squash */
  24%  { transform: translate(48px, -138px) scale(0.82, 1.24) rotate(-12deg); } /* Launch Stretch */
  55%  { transform: translate(118px, -168px) scale(1.06, 0.94) rotate(4deg); } /* Apex Hangtime */
  84%  { transform: translate(178px, -24px) scale(0.84, 1.20) rotate(12deg); } /* Descent Stretch */
  93%  { transform: translate(188px, 0) scale(1.30, 0.72); } /* Landing Squash */
  100% { transform: translate(188px, 0) scale(1.07, 0.91); } /* Curled Nap Pose */
}

@keyframes puppySleepBreath {
  0%, 100% { transform: scale(1.07, 0.91) translateY(5px); }
  50%      { transform: scale(1.11, 0.88) translateY(7px); }
}`
            },
            svg: {
                label: 'SVG Structure (Blue-Grey Puppy Rig Hierarchy)',
                btnLabel: 'Copy SVG',
                code: `<svg viewBox="0 0 220 240" class="puppy-sticker-rig">
  <!-- Palette: Slate #7A99B5 | Navy #2C323D | Cream #F4EFE6 | Coral #E86B44 | Gold #F4C44E -->
  <g id="rigRoot" transform="translate(110, 204)">
    <g id="rigTail"><!-- Wagging slate-blue curved tail (#7A99B5) --></g>
    <g id="rigBody">
      <!-- Plump slate torso + warm cream chest (#F4EFE6) + 4 cream-tipped paws -->
      <path d="M84 128 Q110 142 136 128" stroke="#E86B44" stroke-width="11" stroke-linecap="round"/>
      <circle cx="110" cy="144" r="8" fill="#F4C44E" stroke="#2C323D" stroke-width="2.5"/>
    </g>
    <g id="rigHead" transform="translate(0, -76)">
      <!-- Floppy charcoal-navy ears (#2C323D) + glossy dot eyes + oval nose -->
      <path d="M98 112 Q104 119 110 112 Q116 119 122 112" stroke="#2C323D" stroke-width="3.2" fill="none"/>
      <ellipse cx="110" cy="117" rx="4.5" ry="5.5" fill="#EC7B70"/> <!-- Tiny Pink Tongue -->
    </g>
  </g>
</svg>`
            },
            prompt: {
                label: 'Agent Prompt (Recreate 3D Interactive Puppy Button)',
                btnLabel: 'Copy Prompt',
                code: `Build a single-file interactive 3D Three.js web application featuring a cel-shaded blue-grey puppy sticker (#7A99B5 slate-blue fur, #2C323D dark charcoal-navy floppy ears and crisp outlines, #F4EFE6 warm cream belly/chest and paw tips, #E86B44 coral-orange collar with a swinging #F4C44E golden round tag, glossy eyes with highlights, dark oval nose, happy smile with a tiny #EC7B70 pink-coral tongue, and a wagging tail). Place a chunky tactile 3D 'Puppy Here' button beside the puppy on a warm cream paper-dot stage (#F4EFE6). Make the puppy follow the mouse cursor in 3D space while idling. On first click, animate a squash anticipation crouch, a 3D parabolic jump with flapping ears and expanding impact rings, and a springy landing on top of the button where it curls up to nap with floating Zzz particles. On every subsequent click, keep the puppy permanently on top of the button while performing joyful 3D hops (alternating a 360-degree spin hop, a side-to-side ear-flapping wiggle jump, and an excited double-bounce with heart bursts) before returning to sleep, paired with procedural Web Audio sound effects and an expandable Motion-VFX Docs drawer.`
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
                btn.classList.toggle('bg-[#2C323D]', active);
                btn.classList.toggle('text-[#F4EFE6]', active);
                btn.classList.toggle('text-[#2C323D]', !active);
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

        // Initialize Docs drawer with Agent Prompt tab selected
        renderDocTab('prompt');

        // =========================================================================
        // 2. PROCEDURAL WEB AUDIO SYNTHESIZER (Yip, Boing, Thud & Sleep Chime)
        // =========================================================================
        class PuppyAudio {
            constructor() {
                this.ctx = null;
                this.muted = false;
            }
            init() {
                try {
                    if (!this.ctx) {
                        const AudioCtx = window.AudioContext || window.webkitAudioContext;
                        this.ctx = new AudioCtx();
                    }
                    if (this.ctx.state === 'suspended') {
                        this.ctx.resume();
                    }
                } catch (e) {
                    // Gracefully ignore audio initialization errors
                }
            }
            playJump(pitch = 1.0) {
                if (this.muted) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(220 * pitch, now);
                osc.frequency.exponentialRampToValueAtTime(590 * pitch, now + 0.16);
                osc.frequency.exponentialRampToValueAtTime(440 * pitch, now + 0.27);
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.15, now + 0.035);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.29);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.3);
            }
            playLand(volume = 0.17) {
                if (this.muted) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(170, now);
                osc.frequency.exponentialRampToValueAtTime(78, now + 0.12);
                gain.gain.setValueAtTime(volume, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.14);
            }
            playYip(doubleYip = false) {
                if (this.muted) return;
                this.init();
                if (!this.ctx) return;
                const triggerSingleYip = (offset, baseFreq) => {
                    const now = this.ctx.currentTime + offset;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(baseFreq, now);
                    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.65, now + 0.06);
                    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.92, now + 0.14);
                    gain.gain.setValueAtTime(0.005, now);
                    gain.gain.linearRampToValueAtTime(0.14, now + 0.025);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.17);
                };
                triggerSingleYip(0, 420);
                if (doubleYip) {
                    triggerSingleYip(0.16, 480);
                }
            }
            playSleepChime() {
                if (this.muted) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                [493.88, 659.25, 783.99].forEach((freq, i) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    const start = now + i * 0.085;
                    osc.frequency.setValueAtTime(freq, start);
                    gain.gain.setValueAtTime(0.001, start);
                    gain.gain.linearRampToValueAtTime(0.075, start + 0.03);
                    gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.48);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(start);
                    osc.stop(start + 0.5);
                });
            }
        }
        const audio = new PuppyAudio();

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
        // 3. THREE.JS 3D CEL-SHADED PUPPY & IMPACT VFX ENGINE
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

        // Perspective camera tuned for clean 3D plush proportions
        const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 1.35, 11.5);
        camera.lookAt(0, 0.35, 0);

        // Warm Studio Lighting + Soft Blue Rim Light
        const ambientLight = new THREE.AmbientLight(0xFFFDF8, 0.74);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xFFF7EB, 0.78);
        keyLight.position.set(4, 8, 7);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xB5CCE0, 0.38);
        fillLight.position.set(-6, 3, 5);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xFFFFFF, 0.45);
        rimLight.position.set(0, 5, -6);
        scene.add(rimLight);

        // 3-Tone Cel/Toon Gradient Map for crisp plush-sticker shading
        function createToonGradient() {
            const data = new Uint8Array([
                198, 200, 208, 255, // Soft cool shadow
                238, 240, 244, 255, // Midtone
                255, 255, 255, 255  // Highlight
            ]);
            const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
            tex.minFilter = THREE.NearestFilter;
            tex.magFilter = THREE.NearestFilter;
            tex.needsUpdate = true;
            return tex;
        }
        const toonGradient = createToonGradient();

        // Puppy Palette Materials
        const matSlate = new THREE.MeshToonMaterial({ color: 0x7A99B5, gradientMap: toonGradient });
        const matNavy = new THREE.MeshToonMaterial({ color: 0x2C323D, gradientMap: toonGradient });
        const matCream = new THREE.MeshToonMaterial({ color: 0xF4EFE6, gradientMap: toonGradient });
        const matCoral = new THREE.MeshToonMaterial({ color: 0xE86B44, gradientMap: toonGradient });
        const matGold = new THREE.MeshToonMaterial({ color: 0xF4C44E, gradientMap: toonGradient });
        const matTongue = new THREE.MeshToonMaterial({ color: 0xEC7B70, gradientMap: toonGradient });
        const matWhite = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
        const matOutline = new THREE.MeshBasicMaterial({ color: 0x2C323D, side: THREE.BackSide });

        // Helper: Sculpted mesh with inverted-hull dark charcoal outline
        function createStickerMesh(geometry, material, outlineThickness = 0.032) {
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
        // 4. BUILD THE 3D BLUE-GREY PUPPY RIG
        // =========================================================================
        const puppyRoot = new THREE.Group(); // Pivot at paws (0, 0, 0)
        scene.add(puppyRoot);

        // Soft 3D Ground Contact Shadow Disc
        const shadowGeo = new THREE.CircleGeometry(0.95, 32);
        const shadowMat = new THREE.MeshBasicMaterial({
            color: 0x2C323D,
            transparent: true,
            opacity: 0.22,
            depthWrite: false
        });
        const puppyShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        puppyShadowMesh.rotation.x = -Math.PI / 2;
        scene.add(puppyShadowMesh);

        // --- A. 3D BODY, CHEST & PAWS ---
        const bodyGroup = new THREE.Group();
        puppyRoot.add(bodyGroup);

        // Plump Slate-Blue Torso
        const torsoGeo = new THREE.SphereGeometry(0.67, 32, 24);
        torsoGeo.scale(0.92, 1.06, 0.90);
        const torso = createStickerMesh(torsoGeo, matSlate, 0.035);
        torso.position.set(0, 0.68, 0);
        bodyGroup.add(torso);

        // Warm Cream Belly & Chest Patch
        const bellyGeo = new THREE.SphereGeometry(0.50, 28, 22);
        bellyGeo.scale(0.86, 1.08, 0.62);
        const bellyPatch = new THREE.Mesh(bellyGeo, matCream);
        bellyPatch.position.set(0, 0.64, 0.34);
        bodyGroup.add(bellyPatch);

        // Front Stubby Legs (Slate-Blue) + Cream Paw Tips
        const frontLegGeo = new THREE.CylinderGeometry(0.17, 0.19, 0.56, 20);

        const leftFrontLeg = createStickerMesh(frontLegGeo, matSlate, 0.042);
        leftFrontLeg.position.set(-0.27, 0.33, 0.22);
        leftFrontLeg.rotation.z = 0.06;
        bodyGroup.add(leftFrontLeg);

        const leftFrontPaw = createStickerMesh(new THREE.SphereGeometry(0.19, 20, 16), matCream, 0.042);
        leftFrontPaw.scale.set(1.0, 0.74, 1.18);
        leftFrontPaw.position.set(-0.29, 0.13, 0.27);
        bodyGroup.add(leftFrontPaw);

        const rightFrontLeg = createStickerMesh(frontLegGeo, matSlate, 0.042);
        rightFrontLeg.position.set(0.27, 0.33, 0.22);
        rightFrontLeg.rotation.z = -0.06;
        bodyGroup.add(rightFrontLeg);

        const rightFrontPaw = createStickerMesh(new THREE.SphereGeometry(0.19, 20, 16), matCream, 0.042);
        rightFrontPaw.scale.set(1.0, 0.74, 1.18);
        rightFrontPaw.position.set(0.29, 0.13, 0.27);
        bodyGroup.add(rightFrontPaw);

        // Tucked Hind Legs (Plump Slate Haunches + Cream Hind Paw Tips)
        const haunchGeo = new THREE.SphereGeometry(0.30, 22, 18);
        haunchGeo.scale(0.88, 0.95, 1.12);

        const leftHaunch = createStickerMesh(haunchGeo, matSlate, 0.04);
        leftHaunch.position.set(-0.46, 0.33, -0.14);
        bodyGroup.add(leftHaunch);

        const leftHindPaw = createStickerMesh(new THREE.SphereGeometry(0.16, 18, 14), matCream, 0.042);
        leftHindPaw.scale.set(1.0, 0.72, 1.2);
        leftHindPaw.position.set(-0.50, 0.12, 0.04);
        bodyGroup.add(leftHindPaw);

        const rightHaunch = createStickerMesh(haunchGeo, matSlate, 0.04);
        rightHaunch.position.set(0.46, 0.33, -0.14);
        bodyGroup.add(rightHaunch);

        const rightHindPaw = createStickerMesh(new THREE.SphereGeometry(0.16, 18, 14), matCream, 0.042);
        rightHindPaw.scale.set(1.0, 0.72, 1.2);
        rightHindPaw.position.set(0.50, 0.12, 0.04);
        bodyGroup.add(rightHindPaw);

        // --- B. CORAL-ORANGE COLLAR & SWINGING GOLDEN TAG ---
        const collarGeo = new THREE.TorusGeometry(0.48, 0.095, 16, 36);
        const collarMesh = createStickerMesh(collarGeo, matCoral, 0.04);
        collarMesh.position.set(0, 1.12, 0.06);
        collarMesh.rotation.x = Math.PI / 2 + 0.14;
        bodyGroup.add(collarMesh);

        // Swinging Golden Round Tag Pivot
        const tagPivot = new THREE.Group();
        tagPivot.position.set(0, 1.04, 0.54);
        bodyGroup.add(tagPivot);

        const tagLoop = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.015, 10, 18), matGold);
        tagLoop.position.set(0, -0.02, 0.01);
        tagLoop.rotation.y = Math.PI / 2;
        tagPivot.add(tagLoop);

        const tagDiscGeo = new THREE.CylinderGeometry(0.145, 0.145, 0.045, 24);
        tagDiscGeo.rotateX(Math.PI / 2);
        const tagDisc = createStickerMesh(tagDiscGeo, matGold, 0.065);
        tagDisc.position.set(0, -0.16, 0.02);
        tagPivot.add(tagDisc);

        // --- C. WAGGING SLATE-BLUE TAIL (Pivoted at lower back) ---
        const tailPivot = new THREE.Group();
        tailPivot.position.set(0, 0.48, -0.56);
        bodyGroup.add(tailPivot);

        const tailCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.0, 0.0, 0.0),
            new THREE.Vector3(0.0, 0.24, -0.32),
            new THREE.Vector3(0.0, 0.62, -0.38),
            new THREE.Vector3(0.0, 0.88, -0.22)
        ]);
        const tailGeo = new THREE.TubeGeometry(tailCurve, 24, 0.145, 14, false);
        const tailMesh = createStickerMesh(tailGeo, matSlate, 0.048);
        tailPivot.add(tailMesh);

        const tailTip = createStickerMesh(new THREE.SphereGeometry(0.145, 16, 14), matSlate, 0.048);
        tailTip.position.set(0, 0.88, -0.22);
        tailPivot.add(tailTip);

        // --- D. ROUND PUPPY HEAD & FLOPPY DARK-NAVY EARS ---
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 1.48, 0.08);
        bodyGroup.add(headPivot);

        // Plush Round Head
        const headGeo = new THREE.SphereGeometry(0.80, 36, 28);
        headGeo.scale(1.12, 0.94, 0.96);
        const headMesh = createStickerMesh(headGeo, matSlate, 0.028);
        headPivot.add(headMesh);

        // Soft Cream Muzzle Mound for charming puppy expression
        const muzzleGeo = new THREE.SphereGeometry(0.32, 24, 18);
        muzzleGeo.scale(1.22, 0.82, 0.65);
        const muzzleMesh = new THREE.Mesh(muzzleGeo, matCream);
        muzzleMesh.position.set(0, -0.14, 0.64);
        headPivot.add(muzzleMesh);

        // Left Floppy Ear (Dark Charcoal-Navy, pivoted near upper side of head)
        const leftEarPivot = new THREE.Group();
        leftEarPivot.position.set(-0.68, 0.34, 0.02);
        headPivot.add(leftEarPivot);

        const earShapeGeo = new THREE.SphereGeometry(0.28, 24, 20);
        earShapeGeo.scale(0.72, 1.72, 0.56);
        const leftEarMesh = createStickerMesh(earShapeGeo, matNavy, 0.04);
        leftEarMesh.position.set(-0.10, -0.38, 0.04);
        leftEarMesh.rotation.set(0.08, 0.12, -0.18);
        leftEarPivot.add(leftEarMesh);

        // Right Floppy Ear (Dark Charcoal-Navy, pivoted near upper side of head)
        const rightEarPivot = new THREE.Group();
        rightEarPivot.position.set(0.68, 0.34, 0.02);
        headPivot.add(rightEarPivot);

        const rightEarMesh = createStickerMesh(earShapeGeo, matNavy, 0.04);
        rightEarMesh.position.set(0.10, -0.38, 0.04);
        rightEarMesh.rotation.set(0.08, -0.12, 0.18);
        rightEarPivot.add(rightEarMesh);

        // --- E. FACIAL FEATURES (Glossy Eyes, Sleeping Arcs, Nose, Smile & Tongue) ---
        const faceFront = new THREE.Group();
        faceFront.position.set(0, -0.02, 0.74);
        headPivot.add(faceFront);

        // Awake Glossy Dark Eyes with Subtle White Highlights
        const eyesAwakeGroup = new THREE.Group();
        faceFront.add(eyesAwakeGroup);

        const eyeGeo = new THREE.SphereGeometry(0.095, 18, 16);
        const eyeHighlightGeo = new THREE.SphereGeometry(0.028, 12, 12);

        const leftEye = new THREE.Mesh(eyeGeo, matNavy);
        leftEye.position.set(-0.34, 0.08, 0.01);
        eyesAwakeGroup.add(leftEye);

        const leftEyeHighlight = new THREE.Mesh(eyeHighlightGeo, matWhite);
        leftEyeHighlight.position.set(-0.37, 0.115, 0.092);
        eyesAwakeGroup.add(leftEyeHighlight);

        const rightEye = new THREE.Mesh(eyeGeo, matNavy);
        rightEye.position.set(0.34, 0.08, 0.01);
        eyesAwakeGroup.add(rightEye);

        const rightEyeHighlight = new THREE.Mesh(eyeHighlightGeo, matWhite);
        rightEyeHighlight.position.set(0.31, 0.115, 0.092);
        eyesAwakeGroup.add(rightEyeHighlight);

        // Sleeping Curved Happy Eyes
        const eyesSleepGroup = new THREE.Group();
        eyesSleepGroup.visible = false;
        faceFront.add(eyesSleepGroup);

        function createSleepEyeArc(x, y, z) {
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(-0.09, 0.02, 0),
                new THREE.Vector3(0, -0.045, 0.02),
                new THREE.Vector3(0.09, 0.02, 0)
            );
            const geo = new THREE.TubeGeometry(curve, 12, 0.024, 8, false);
            const mesh = new THREE.Mesh(geo, matNavy);
            mesh.position.set(x, y, z);
            return mesh;
        }
        eyesSleepGroup.add(createSleepEyeArc(-0.34, 0.06, 0.03));
        eyesSleepGroup.add(createSleepEyeArc(0.34, 0.06, 0.03));

        // Dark Oval Nose (#2C323D)
        const noseGeo = new THREE.SphereGeometry(0.095, 20, 16);
        noseGeo.scale(1.32, 0.88, 0.82);
        const noseMesh = new THREE.Mesh(noseGeo, matNavy);
        noseMesh.position.set(0, -0.05, 0.13);
        faceFront.add(noseMesh);

        // Subtle Nose Shine
        const noseShine = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), matWhite);
        noseShine.scale.set(1.4, 0.7, 0.7);
        noseShine.position.set(-0.03, -0.025, 0.205);
        faceFront.add(noseShine);

        // Happy Smile & Tiny Pink-Coral Tongue (#EC7B70)
        const mouthGroup = new THREE.Group();
        mouthGroup.position.set(0, -0.14, 0.10);
        faceFront.add(mouthGroup);

        const philtrum = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.07, 10), matNavy);
        philtrum.position.set(0, 0.038, 0.01);
        mouthGroup.add(philtrum);

        const leftSmileCurve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(-0.16, 0.015, -0.02),
            new THREE.Vector3(-0.08, -0.075, 0.015),
            new THREE.Vector3(0, 0.01, 0.015)
        );
        mouthGroup.add(new THREE.Mesh(new THREE.TubeGeometry(leftSmileCurve, 14, 0.022, 8, false), matNavy));

        const rightSmileCurve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(0, 0.01, 0.015),
            new THREE.Vector3(0.08, -0.075, 0.015),
            new THREE.Vector3(0.16, 0.015, -0.02)
        );
        mouthGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rightSmileCurve, 14, 0.022, 8, false), matNavy));

        // Tiny Pink-Coral Tongue peeking out of smile
        const tongueGeo = new THREE.SphereGeometry(0.072, 16, 14);
        tongueGeo.scale(0.92, 1.15, 0.55);
        const tongueMesh = createStickerMesh(tongueGeo, matTongue, 0.075);
        tongueMesh.position.set(0, -0.065, 0.015);
        tongueMesh.rotation.x = 0.22;
        mouthGroup.add(tongueMesh);

        // =========================================================================
        // 5. 3D EXPANDING IMPACT RING VFX
        // =========================================================================
        const impactRings = [];
        function spawn3DImpactRing(pos3D, colorHex = 0x7A99B5) {
            const ringGeo = new THREE.RingGeometry(0.24, 0.42, 32);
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
        // 6. DOM <-> 3D WORLD COORDINATE SYNC & INTERACTIVE STATE MACHINE
        // =========================================================================
        const actionBtn = document.getElementById('actionBtn');
        const btnSubtext = document.getElementById('btnSubtext');
        const btnBadge = document.getElementById('btnBadge');
        const statusCaption = document.getElementById('statusCaption');
        const homeAnchor = document.getElementById('homeAnchor');
        const particleLayer = document.getElementById('particleLayer');

        // Convert screen pixel coordinates to 3D world position on targetZ plane
        function screenToWorld3D(screenX, screenY, targetZ = 0) {
            const ndcX = (screenX / window.innerWidth) * 2 - 1;
            const ndcY = -(screenY / window.innerHeight) * 2 + 1;
            const vec = new THREE.Vector3(ndcX, ndcY, 0.5);
            vec.unproject(camera);
            const dir = vec.sub(camera.position).normalize();
            const distance = (targetZ - camera.position.z) / dir.z;
            return camera.position.clone().add(dir.multiplyScalar(distance));
        }

        // Convert 3D world position to screen pixel coordinates for DOM particles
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

        const puppy = {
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
            yaw: 0.22,
            pitch: 0,
            roll: 0,
            headYaw: 0,
            headPitch: 0,
            headRoll: 0,
            earFlapLeft: 0,
            earFlapRight: 0,
            tailWag: 0,
            tagSwing: 0,
            blinkTimer: 2.2,
            zzzTimer: 0,
            hopVariant: -1, // Cycles 0 -> 1 -> 2
            doubleBounceMidFired: false
        };

        // Cursor 3D Look-At Tracking
        const pointer = { x: 0, y: 0 };
        window.addEventListener('pointermove', (e) => {
            pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        function spawnZzzParticle() {
            const headWorld = puppy.pos.clone().add(new THREE.Vector3(0.45, 1.88, 0.2));
            const screen = world3DToScreen(headWorld);
            const el = document.createElement('div');
            el.className = 'zzz-particle font-display absolute font-bold text-[#2C323D]';
            el.style.left = `${screen.x}px`;
            el.style.top = `${screen.y}px`;
            el.style.fontSize = `${14 + Math.random() * 6}px`;
            el.textContent = Math.random() > 0.4 ? 'Zzz' : 'zZ';
            particleLayer.appendChild(el);
            setTimeout(() => el.remove(), 2300);
        }

        function spawnSparkles(worldPos, count = 6, hearts = false) {
            const screen = world3DToScreen(worldPos);
            const dotColors = ['#E86B44', '#F4C44E', '#7A99B5', '#EC7B70'];
            for (let i = 0; i < count; i++) {
                const el = document.createElement('div');
                el.className = 'sparkle-particle absolute';
                const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35);
                const dist = 34 + Math.random() * 28;
                el.style.left = `${screen.x}px`;
                el.style.top = `${screen.y}px`;
                el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
                el.style.setProperty('--ty', `${Math.sin(angle) * dist - 20}px`);

                if (hearts) {
                    const fill = i % 2 === 0 ? '#E86B44' : '#EC7B70';
                    el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="${fill}" stroke="#2C323D" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
                } else {
                    const bg = dotColors[i % dotColors.length];
                    el.innerHTML = `<div style="width:9px;height:9px;border-radius:9999px;background:${bg};border:2px solid #2C323D;"></div>`;
                }
                particleLayer.appendChild(el);
                setTimeout(() => el.remove(), 660);
            }
        }

        function setEyesSleeping(sleeping) {
            eyesAwakeGroup.visible = !sleeping;
            eyesSleepGroup.visible = sleeping;
            tongueMesh.visible = !sleeping;
        }

        // Click Handler:
        // - If idling at home -> leaps onto the button & curls up for a nap!
        // - Once on the button -> stays on top of the button permanently, performing joyful 3D hops!
        function handleButtonClick() {
            if (
                puppy.state === STATES.ANTICIPATION ||
                puppy.state === STATES.JUMPING_TO_BTN ||
                puppy.state === STATES.HOP_ON_BTN
            ) {
                return;
            }

            if (puppy.state === STATES.IDLE_HOME) {
                puppy.state = STATES.ANTICIPATION;
                puppy.stateTimer = 0;
                puppy.nextState = STATES.JUMPING_TO_BTN;
                setEyesSleeping(false);
                btnSubtext.textContent = 'Here he comes!';
            } else {
                // Already on the button: cycle through 3 playful on-button hop routines!
                puppy.state = STATES.ANTICIPATION;
                puppy.stateTimer = 0;
                puppy.nextState = STATES.HOP_ON_BTN;
                puppy.hopVariant = (puppy.hopVariant + 1) % 3;
                puppy.doubleBounceMidFired = false;
                setEyesSleeping(false);
                spawnSparkles(puppy.pos.clone().add(new THREE.Vector3(0, 1.35, 0)), 6, true);
            }
        }

        actionBtn.addEventListener('click', handleButtonClick);

        // Allow clicking directly on the 3D puppy as well
        window.addEventListener('pointerdown', (e) => {
            if (e.target.closest('#docsDrawer') || e.target.closest('header')) return;
            const screenPup = world3DToScreen(puppy.pos.clone().add(new THREE.Vector3(0, 1.0, 0)));
            const dist = Math.hypot(e.clientX - screenPup.x, e.clientY - screenPup.y);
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
            puppy.pos.copy(homeWorld);
        }

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);

            const { homeWorld, btnTopWorld } = getWorldTargets();
            if (puppy.state === STATES.IDLE_HOME) {
                puppy.pos.copy(homeWorld);
            } else if (puppy.state === STATES.SLEEPING_ON_BTN || puppy.state === STATES.SETTLING) {
                puppy.pos.copy(btnTopWorld);
            }
        });

        function animate(now) {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const timeSec = now / 1000;

            const { homeWorld, btnTopWorld } = getWorldTargets();
            puppy.stateTimer += dt;

            // -----------------------------------------------------------------
            // A. STATE MACHINE & 3D MOTION KINEMATICS
            // -----------------------------------------------------------------
            switch (puppy.state) {
                case STATES.IDLE_HOME: {
                    puppy.pos.lerp(homeWorld, 10 * dt);
                    const breath = Math.sin(timeSec * 3.2);
                    puppy.targetScaleX = 1 + breath * 0.024;
                    puppy.targetScaleY = 1 - breath * 0.024;

                    // Smooth 3D cursor tracking (body, head, and subtle ear sway)
                    puppy.yaw += ((0.22 + pointer.x * 0.26) - puppy.yaw) * 6 * dt;
                    puppy.pitch += (0 - puppy.pitch) * 8 * dt;
                    puppy.roll += (0 - puppy.roll) * 8 * dt;
                    puppy.headYaw += ((pointer.x * 0.36) - puppy.headYaw) * 8 * dt;
                    puppy.headPitch += ((-pointer.y * 0.22) - puppy.headPitch) * 8 * dt;
                    puppy.headRoll = Math.sin(timeSec * 1.9) * 0.06 - pointer.x * 0.08;

                    // Subtle bouncy ear response + happy steady tail wag
                    const earIdle = Math.sin(timeSec * 3.2) * 0.05;
                    puppy.earFlapLeft += ((earIdle + Math.max(0, -pointer.x) * 0.14) - puppy.earFlapLeft) * 10 * dt;
                    puppy.earFlapRight += ((earIdle + Math.max(0, pointer.x) * 0.14) - puppy.earFlapRight) * 10 * dt;
                    puppy.tailWag = Math.sin(timeSec * 6.5) * 0.38;
                    puppy.tagSwing = Math.sin(timeSec * 3.2) * 0.08;

                    // Periodic natural blink
                    puppy.blinkTimer -= dt;
                    if (puppy.blinkTimer <= 0) {
                        eyesAwakeGroup.visible = false;
                        eyesSleepGroup.visible = true;
                        setTimeout(() => {
                            if (puppy.state === STATES.IDLE_HOME) {
                                eyesAwakeGroup.visible = true;
                                eyesSleepGroup.visible = false;
                            }
                        }, 130);
                        puppy.blinkTimer = 2.2 + Math.random() * 2.4;
                    }
                    break;
                }

                case STATES.ANTICIPATION: {
                    const dur = 0.14;
                    const t = Math.min(puppy.stateTimer / dur, 1);
                    const ease = Math.sin(t * Math.PI * 0.5);

                    puppy.targetScaleX = 1 + 0.26 * ease;
                    puppy.targetScaleY = 1 - 0.26 * ease;
                    puppy.headPitch = 0.16 * ease;
                    // Ears perk outward slightly during crouch wind-up
                    puppy.earFlapLeft = 0.32 * ease;
                    puppy.earFlapRight = 0.32 * ease;
                    puppy.tailWag = Math.sin(timeSec * 18) * 0.45;
                    puppy.tagSwing = -0.35 * ease;

                    if (puppy.nextState === STATES.HOP_ON_BTN) {
                        btnSpring.vy += 115 * dt;
                    }

                    if (t >= 1) {
                        puppy.state = puppy.nextState;
                        puppy.stateTimer = 0;
                        puppy.startPos.copy(puppy.pos);

                        if (puppy.state === STATES.JUMPING_TO_BTN) {
                            puppy.targetPos.copy(btnTopWorld);
                            puppy.jumpDuration = 0.56;
                            puppy.jumpArcHeight = 2.35;
                            audio.playJump(1.0);
                            spawn3DImpactRing(puppy.startPos, 0x7A99B5);
                            spawnSparkles(puppy.startPos, 6, false);
                        } else if (puppy.state === STATES.HOP_ON_BTN) {
                            puppy.targetPos.copy(btnTopWorld);
                            if (puppy.hopVariant === 2) {
                                // Excited double-bounce with heart particles
                                puppy.jumpDuration = 0.72;
                                puppy.jumpArcHeight = 1.45;
                                audio.playYip(true);
                            } else {
                                puppy.jumpDuration = 0.52;
                                puppy.jumpArcHeight = 1.65;
                                audio.playYip(false);
                            }
                            btnSpring.vy = 220;
                            spawn3DImpactRing(puppy.startPos, 0xF4C44E);
                        }
                    }
                    break;
                }

                case STATES.JUMPING_TO_BTN: {
                    puppy.targetPos.copy(btnTopWorld);
                    const t = Math.min(puppy.stateTimer / puppy.jumpDuration, 1);

                    // Parabolic 3D arc onto the button
                    puppy.pos.lerpVectors(puppy.startPos, puppy.targetPos, t);
                    puppy.pos.y += 4 * puppy.jumpArcHeight * t * (1 - t);

                    // Velocity squash & stretch
                    const speedFactor = Math.abs(1 - 2 * t);
                    puppy.targetScaleX = 1 - 0.18 * speedFactor + 0.05 * (1 - speedFactor);
                    puppy.targetScaleY = 1 + 0.24 * speedFactor - 0.04 * (1 - speedFactor);

                    // Aerial pitch, turn toward viewer, flapping ears & wagging tail
                    puppy.pitch = (1 - 2 * t) * -0.32;
                    puppy.yaw = (1 - t) * 0.45 + t * -0.10;
                    puppy.headPitch = (1 - 2 * t) * 0.20;
                    const flap = Math.sin(t * Math.PI) * 0.85;
                    puppy.earFlapLeft = flap;
                    puppy.earFlapRight = flap;
                    puppy.tailWag = Math.sin(timeSec * 22) * 0.65;
                    puppy.tagSwing = (1 - 2 * t) * 0.65;

                    if (t >= 1) {
                        puppy.pos.copy(puppy.targetPos);
                        puppy.pitch = 0;
                        puppy.roll = 0;
                        puppy.scaleX = 1.32;
                        puppy.scaleY = 0.72;
                        btnSpring.vy = 295;
                        audio.playLand(0.18);
                        spawn3DImpactRing(puppy.pos, 0xE86B44);
                        spawnSparkles(puppy.pos, 7, false);

                        puppy.state = STATES.SETTLING;
                        puppy.stateTimer = 0;
                    }
                    break;
                }

                case STATES.HOP_ON_BTN: {
                    // Puppy NEVER leaves the button — alternates 3 joyful on-button routines!
                    puppy.targetPos.copy(btnTopWorld);
                    const t = Math.min(puppy.stateTimer / puppy.jumpDuration, 1);
                    puppy.pos.copy(btnTopWorld);

                    if (puppy.hopVariant === 0) {
                        // Variant 0: Celebratory 360-degree spin hop
                        puppy.pos.y += 4 * puppy.jumpArcHeight * t * (1 - t);
                        const speedFactor = Math.abs(1 - 2 * t);
                        puppy.targetScaleX = 1 - 0.16 * speedFactor;
                        puppy.targetScaleY = 1 + 0.22 * speedFactor;
                        puppy.yaw = -0.10 + t * Math.PI * 2;
                        puppy.roll = Math.sin(t * Math.PI) * 0.18;
                        const flap = Math.sin(t * Math.PI) * 0.95;
                        puppy.earFlapLeft = flap;
                        puppy.earFlapRight = flap;
                        puppy.tagSwing = Math.sin(t * Math.PI * 2) * 0.7;
                    } else if (puppy.hopVariant === 1) {
                        // Variant 1: Playful side-to-side ear-flapping wiggle jump
                        puppy.pos.y += 4 * puppy.jumpArcHeight * t * (1 - t);
                        const speedFactor = Math.abs(1 - 2 * t);
                        puppy.targetScaleX = 1 - 0.15 * speedFactor;
                        puppy.targetScaleY = 1 + 0.20 * speedFactor;
                        puppy.yaw = -0.10 + Math.sin(t * Math.PI * 2) * 0.48;
                        puppy.roll = Math.sin(t * Math.PI * 2) * 0.24;
                        puppy.earFlapLeft = 0.45 + Math.sin(t * Math.PI * 4) * 0.45;
                        puppy.earFlapRight = 0.45 - Math.sin(t * Math.PI * 4) * 0.45;
                        puppy.tagSwing = Math.sin(t * Math.PI * 4) * 0.6;
                    } else {
                        // Variant 2: Excited double-bounce with heart particles
                        if (t < 0.48) {
                            const u = t / 0.48;
                            puppy.pos.y += 4 * 1.15 * u * (1 - u);
                            const sf = Math.abs(1 - 2 * u);
                            puppy.targetScaleX = 1 - 0.14 * sf;
                            puppy.targetScaleY = 1 + 0.18 * sf;
                            puppy.earFlapLeft = Math.sin(u * Math.PI) * 0.75;
                            puppy.earFlapRight = Math.sin(u * Math.PI) * 0.75;
                            puppy.yaw = -0.10 + Math.sin(u * Math.PI) * 0.22;
                        } else {
                            if (!puppy.doubleBounceMidFired) {
                                puppy.doubleBounceMidFired = true;
                                btnSpring.vy = 200;
                                audio.playLand(0.12);
                                spawn3DImpactRing(btnTopWorld, 0xEC7B70);
                                spawnSparkles(btnTopWorld.clone().add(new THREE.Vector3(0, 1.1, 0)), 7, true);
                            }
                            const u = (t - 0.48) / 0.52;
                            puppy.pos.y += 4 * 1.65 * u * (1 - u);
                            const sf = Math.abs(1 - 2 * u);
                            puppy.targetScaleX = 1 - 0.18 * sf;
                            puppy.targetScaleY = 1 + 0.24 * sf;
                            puppy.earFlapLeft = Math.sin(u * Math.PI) * 0.98;
                            puppy.earFlapRight = Math.sin(u * Math.PI) * 0.98;
                            puppy.yaw = -0.10 - Math.sin(u * Math.PI) * 0.25;
                        }
                        puppy.tagSwing = Math.sin(t * Math.PI * 4) * 0.65;
                    }

                    puppy.tailWag = Math.sin(timeSec * 26) * 0.75;

                    if (t >= 1) {
                        puppy.pos.copy(btnTopWorld);
                        puppy.yaw = -0.10;
                        puppy.roll = 0;
                        puppy.pitch = 0;
                        puppy.scaleX = 1.28;
                        puppy.scaleY = 0.74;
                        btnSpring.vy = 265;
                        audio.playLand(0.17);
                        spawn3DImpactRing(puppy.pos, 0xF4C44E);
                        spawnSparkles(puppy.pos.clone().add(new THREE.Vector3(0, 0.4, 0)), 6, true);

                        puppy.state = STATES.SETTLING;
                        puppy.stateTimer = 0;
                    }
                    break;
                }

                case STATES.SETTLING: {
                    puppy.pos.copy(btnTopWorld);
                    const t = Math.min(puppy.stateTimer / 0.34, 1);
                    puppy.targetScaleX = 1.07;
                    puppy.targetScaleY = 0.90;
                    puppy.headPitch = 0.24 * t;
                    puppy.headRoll = -0.12 * t;
                    puppy.earFlapLeft += (0.04 - puppy.earFlapLeft) * 10 * dt;
                    puppy.earFlapRight += (0.04 - puppy.earFlapRight) * 10 * dt;
                    puppy.tailWag *= 0.9;
                    puppy.tagSwing *= 0.88;

                    if (t >= 1) {
                        puppy.state = STATES.SLEEPING_ON_BTN;
                        puppy.stateTimer = 0;
                        puppy.zzzTimer = 0.15;
                        setEyesSleeping(true);
                        audio.playSleepChime();

                        btnBadge.textContent = 'Napping...';
                        btnSubtext.textContent = 'Tap to hop on button!';
                        statusCaption.innerHTML = `He's curled up napping on top of the <span class="underline decoration-[#E86B44] decoration-2">Puppy Here</span> button! Tap again for joyful hops!`;
                    }
                    break;
                }

                case STATES.SLEEPING_ON_BTN: {
                    puppy.pos.copy(btnTopWorld);

                    // Rhythmic cozy breathing + gentle dreamy tail twitch
                    const breath = Math.sin(timeSec * 2.3);
                    puppy.targetScaleX = 1.08 + breath * 0.036;
                    puppy.targetScaleY = 0.89 - breath * 0.032;
                    puppy.headPitch = 0.25 + breath * 0.03;
                    puppy.headRoll = -0.13 + Math.sin(timeSec * 1.2) * 0.03;
                    puppy.headYaw += ((pointer.x * 0.12) - puppy.headYaw) * 4 * dt;
                    puppy.earFlapLeft = 0.04 + breath * 0.03;
                    puppy.earFlapRight = 0.04 + breath * 0.03;
                    // Occasional gentle tail twitch during nap
                    const dreamPulse = Math.pow(Math.max(0, Math.sin(timeSec * 0.9)), 6);
                    puppy.tailWag = Math.sin(timeSec * 9.0) * 0.18 * dreamPulse;
                    puppy.tagSwing = breath * 0.04;

                    puppy.zzzTimer -= dt;
                    if (puppy.zzzTimer <= 0) {
                        spawnZzzParticle();
                        puppy.zzzTimer = 1.3;
                    }
                    break;
                }
            }

            // -----------------------------------------------------------------
            // B. SPRING PHYSICS FOR SQUASH/STRETCH & TACTILE BUTTON
            // -----------------------------------------------------------------
            const stiffness = 240;
            const damping = 15;
            puppy.velScaleX = (puppy.velScaleX + (puppy.targetScaleX - puppy.scaleX) * stiffness * dt) * Math.exp(-damping * dt);
            puppy.velScaleY = (puppy.velScaleY + (puppy.targetScaleY - puppy.scaleY) * stiffness * dt) * Math.exp(-damping * dt);
            puppy.scaleX += puppy.velScaleX * dt;
            puppy.scaleY += puppy.velScaleY * dt;
            puppy.scaleZ = 1 + (puppy.scaleX - 1) * 0.65; // 3D volume preservation

            // Tactile button spring depression
            btnSpring.vy = (btnSpring.vy - btnSpring.y * 280 * dt) * Math.exp(-14 * dt);
            btnSpring.y += btnSpring.vy * dt;
            const btnSquash = Math.max(-0.07, Math.min(0.11, btnSpring.y * 0.0055));
            actionBtn.style.transform = `translateY(${btnSpring.y.toFixed(2)}px) scale(${(1 + btnSquash).toFixed(3)}, ${(1 - btnSquash).toFixed(3)})`;

            // -----------------------------------------------------------------
            // C. APPLY 3D TRANSFORMS TO PUPPY RIG & RENDER
            // -----------------------------------------------------------------
            puppyRoot.position.copy(puppy.pos);
            puppyRoot.rotation.set(puppy.pitch, puppy.yaw, puppy.roll);
            puppyRoot.scale.set(puppy.scaleX, puppy.scaleY, puppy.scaleZ);

            headPivot.rotation.set(puppy.headPitch, puppy.headYaw, puppy.headRoll);
            leftEarPivot.rotation.z = -puppy.earFlapLeft;
            rightEarPivot.rotation.z = puppy.earFlapRight;
            tailPivot.rotation.set(0.14, puppy.tailWag * 0.55, puppy.tailWag);
            tagPivot.rotation.set(puppy.tagSwing * 0.6, 0, -puppy.tagSwing * 0.45);

            // Ground / Button Contact Shadow
            const surfaceY = (
                puppy.state === STATES.IDLE_HOME ||
                (puppy.state === STATES.ANTICIPATION && puppy.nextState === STATES.JUMPING_TO_BTN)
            )
                ? homeWorld.y
                : btnTopWorld.y;
            const heightAbove = Math.max(0, puppy.pos.y - surfaceY);
            const shadowScale = Math.max(0.35, 1 - heightAbove / 3.2);
            puppyShadowMesh.position.set(puppy.pos.x, surfaceY + 0.02, puppy.pos.z);
            puppyShadowMesh.scale.setScalar(shadowScale);
            shadowMat.opacity = 0.24 * shadowScale;

            // Update 3D Expanding Impact Rings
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