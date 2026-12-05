// =========================================================================
        // 1. MOTION-VFX DOCS DATA & INTERACTION
        // =========================================================================
        const DOC_SNIPPETS = {
            css: {
                label: 'CSS Keyframes (Squash, Stretch & Sleep)',
                btnLabel: 'Copy CSS Keyframes',
                code: `/* Anticipation Crouch -> Stretch Launch -> Spring Impact -> Sleep */
@keyframes catJumpArc {
  0%   { transform: translate(0, 0) scale(1.24, 0.76); } /* Anticipation Squash */
  25%  { transform: translate(45px, -135px) scale(0.82, 1.26) rotate(-14deg); } /* Launch Stretch */
  55%  { transform: translate(115px, -165px) scale(1.06, 0.94) rotate(4deg); } /* Apex Hangtime */
  85%  { transform: translate(175px, -25px) scale(0.84, 1.22) rotate(14deg); } /* Descent Stretch */
  94%  { transform: translate(185px, 0) scale(1.30, 0.72); } /* Impact Squash */
  100% { transform: translate(185px, 0) scale(1.06, 0.92); } /* Curled Nap Pose */
}

@keyframes catSleepPurr {
  0%, 100% { transform: scale(1.06, 0.92) translateY(6px); }
  50%      { transform: scale(1.10, 0.89) translateY(8px); }
}`
            },
            svg: {
                label: 'SVG Structure (Calico Cat Sticker Hierarchy)',
                btnLabel: 'Copy SVG Structure',
                code: `<svg viewBox="0 0 220 240" class="calico-cat-rig">
  <!-- Palette: Cream #FAF9E6 | Teal #87C7C5 | Orange #F2A134 | Brown #634427 -->
  <g id="rigRoot" transform="translate(110, 204)">
    <g id="rigTail"><!-- Curved cream tail + #F2A134 orange & #634427 spot --></g>
    <g id="rigBody"><!-- Chubby body + front leg calico double-spot --></g>
    <g id="rigHead" transform="translate(0, -76)">
      <!-- Asymmetric chubby cheeks + right-eye #F2A134 patch & #634427 ear -->
      <ellipse cx="107" cy="105" rx="5.2" ry="3.8" fill="#87C7C5"/> <!-- Teal Nose -->
      <path d="M91 113 C92 121, 104 121, 107 112 C110 120, 122 119, 124 110"
            stroke="#634427" stroke-width="3.4" fill="none"/> <!-- :3 Mouth -->
    </g>
  </g>
</svg>`
            },
            prompt: {
                label: 'Agent Prompt (Recreate 3D Calico Cat Button)',
                btnLabel: 'Copy Prompt for Agent',
                code: `Build an interactive 3D Three.js web component featuring a cel-shaded calico cat sticker (#FAF9E6 cream fur, #F2A134 orange ear/tail/leg patches, #634427 dark brown ear tip, outlines, dot eyes, :3 mouth & 3 left whiskers, and #87C7C5 pastel teal nose) on a warm cream paper-dot background (#F3EFE0). Place a tactile 3D 'Cat Here' button beside her. Make her look toward the mouse cursor in 3D space while idling. On first click, animate an anticipation crouch, a 3D parabolic jump with squash-and-stretch, expanding impact rings, and a springy landing on top of the button where she curls up to nap with floating Zzz particles. Keep her permanently on top of the button on subsequent clicks, performing celebratory 3D spin hops and playful mid-air wiggle jumps before returning to sleep.`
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
                btn.classList.toggle('bg-[#634427]', active);
                btn.classList.toggle('text-[#FAF9E6]', active);
                btn.classList.toggle('text-[#634427]', !active);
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

        // Initialize Docs with Agent Prompt ready
        renderDocTab('prompt');

        // =========================================================================
        // 2. WEB AUDIO SYNTHESIZER (Soft Meow, Jump Boing, Land & Sleep Chimes)
        // =========================================================================
        class CatAudio {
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
                    if (this.ctx.state === 'suspended') this.ctx.resume();
                } catch (e) {
                    // Gracefully ignore audio context errors if blocked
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
                osc.frequency.setValueAtTime(240 * pitch, now);
                osc.frequency.exponentialRampToValueAtTime(640 * pitch, now + 0.18);
                osc.frequency.exponentialRampToValueAtTime(490 * pitch, now + 0.28);
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.15, now + 0.04);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.31);
            }
            playLand() {
                if (this.muted) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(185, now);
                osc.frequency.exponentialRampToValueAtTime(88, now + 0.12);
                gain.gain.setValueAtTime(0.18, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.14);
            }
            playMeow() {
                if (this.muted) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(430, now);
                osc.frequency.exponentialRampToValueAtTime(760, now + 0.11);
                osc.frequency.exponentialRampToValueAtTime(550, now + 0.25);
                gain.gain.setValueAtTime(0.01, now);
                gain.gain.linearRampToValueAtTime(0.13, now + 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.28);
            }
            playSleepChime() {
                if (this.muted) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                [523.25, 659.25, 783.99].forEach((freq, i) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    const start = now + i * 0.08;
                    osc.frequency.setValueAtTime(freq, start);
                    gain.gain.setValueAtTime(0.001, start);
                    gain.gain.linearRampToValueAtTime(0.075, start + 0.03);
                    gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.5);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(start);
                    osc.stop(start + 0.52);
                });
            }
        }
        const audio = new CatAudio();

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
        // 3. THREE.JS 3D VOLUMETRIC CALICO CAT & MOTION VFX ENGINE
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

        // Perspective Camera tuned for sculptural 3D depth with clean sticker proportions
        const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 1.35, 11.5);
        camera.lookAt(0, 0.35, 0);

        // Warm Studio Lighting + Soft Teal Rim Light
        const ambientLight = new THREE.AmbientLight(0xFFFDF5, 0.72);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xFFF6E5, 0.75);
        keyLight.position.set(4, 8, 7);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0x87C7C5, 0.35);
        fillLight.position.set(-6, 3, 5);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xFFFFFF, 0.45);
        rimLight.position.set(0, 5, -6);
        scene.add(rimLight);

        // 3-Tone Cel/Toon Gradient Map so 3D forms have crisp plush shading without losing flat sticker colors
        function createToonGradient() {
            const data = new Uint8Array([
                205, 200, 192, 255, // Soft warm shadow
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

        // Exact Calico Sticker Materials
        const matCream = new THREE.MeshToonMaterial({ color: 0xFAF9E6, gradientMap: toonGradient });
        const matOrange = new THREE.MeshToonMaterial({ color: 0xF2A134, gradientMap: toonGradient });
        const matBrown = new THREE.MeshToonMaterial({ color: 0x634427, gradientMap: toonGradient });
        const matTeal = new THREE.MeshToonMaterial({ color: 0x87C7C5, gradientMap: toonGradient });
        const matOutline = new THREE.MeshBasicMaterial({ color: 0x634427, side: THREE.BackSide });

        // Helper: Create sculptural mesh with inverted-hull ink outline for authentic illustrated look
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
        // 4. BUILD THE 3D CALICO CAT RIG
        // =========================================================================
        const catRoot = new THREE.Group(); // Pivot at paws (0, 0, 0)
        scene.add(catRoot);

        // Soft 3D Ground Contact Shadow Disc
        const shadowGeo = new THREE.CircleGeometry(0.95, 32);
        const shadowMat = new THREE.MeshBasicMaterial({
            color: 0x634427,
            transparent: true,
            opacity: 0.22,
            depthWrite: false
        });
        const catShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        catShadowMesh.rotation.x = -Math.PI / 2;
        scene.add(catShadowMesh);

        // --- A. 3D BODY & LEGS GROUP ---
        const bodyGroup = new THREE.Group();
        catRoot.add(bodyGroup);

        // Plump Cream Torso
        const torsoGeo = new THREE.SphereGeometry(0.68, 32, 24);
        torsoGeo.scale(0.92, 1.12, 0.85);
        const torso = createOutlinedMesh(torsoGeo, matCream, 0.035);
        torso.position.set(0, 0.72, 0);
        bodyGroup.add(torso);

        // Left Front Leg (with orange + dark brown double calico spot)
        const legGeo = new THREE.CylinderGeometry(0.18, 0.20, 0.62, 20);
        const leftLeg = createOutlinedMesh(legGeo, matCream, 0.04);
        leftLeg.position.set(-0.30, 0.34, 0.16);
        leftLeg.rotation.z = 0.06;
        bodyGroup.add(leftLeg);

        const leftPaw = createOutlinedMesh(new THREE.SphereGeometry(0.20, 20, 16), matCream, 0.04);
        leftPaw.scale.set(1.0, 0.75, 1.15);
        leftPaw.position.set(-0.32, 0.13, 0.20);
        bodyGroup.add(leftPaw);

        // Calico Orange Oval Patch on Left Front Leg
        const legOrangePatch = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), matOrange);
        legOrangePatch.scale.set(0.65, 1.25, 0.75);
        legOrangePatch.position.set(-0.41, 0.42, 0.23);
        legOrangePatch.rotation.z = 0.15;
        bodyGroup.add(legOrangePatch);

        // Inner Dark Brown Spot on Left Leg Patch
        const legBrownSpot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 12), matBrown);
        legBrownSpot.scale.set(0.55, 1.2, 0.7);
        legBrownSpot.position.set(-0.45, 0.44, 0.24);
        bodyGroup.add(legBrownSpot);

        // Right Front Leg
        const rightLeg = createOutlinedMesh(legGeo, matCream, 0.04);
        rightLeg.position.set(0.30, 0.34, 0.16);
        rightLeg.rotation.z = -0.06;
        bodyGroup.add(rightLeg);

        const rightPaw = createOutlinedMesh(new THREE.SphereGeometry(0.20, 20, 16), matCream, 0.04);
        rightPaw.scale.set(1.0, 0.75, 1.15);
        rightPaw.position.set(0.32, 0.13, 0.20);
        bodyGroup.add(rightPaw);

        // --- B. 3D CURVED CALICO TAIL (Pivots at lower back) ---
        const tailPivot = new THREE.Group();
        tailPivot.position.set(0.25, 0.45, -0.45);
        bodyGroup.add(tailPivot);

        // Sculpted 3D TubeGeometry arching upward & curling over
        const tailCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.0, 0.0, 0.0),
            new THREE.Vector3(0.45, 0.45, -0.12),
            new THREE.Vector3(0.52, 1.25, -0.15),
            new THREE.Vector3(0.05, 1.78, -0.05),
            new THREE.Vector3(-0.55, 1.65, 0.08),
            new THREE.Vector3(-0.72, 1.32, 0.15)
        ]);
        const tailGeo = new THREE.TubeGeometry(tailCurve, 32, 0.19, 16, false);
        const tailMesh = createOutlinedMesh(tailGeo, matCream, 0.04);
        tailPivot.add(tailMesh);

        // Rounded tip cap for tail
        const tailTip = createOutlinedMesh(new THREE.SphereGeometry(0.19, 16, 16), matCream, 0.04);
        tailTip.position.set(-0.72, 1.32, 0.15);
        tailPivot.add(tailTip);

        // Calico Orange & Brown Spot near upper tail curve
        const tailOrangeSpot = new THREE.Mesh(new THREE.SphereGeometry(0.205, 18, 16), matOrange);
        tailOrangeSpot.scale.set(1.35, 0.95, 1.02);
        tailOrangeSpot.position.set(-0.18, 1.75, 0.02);
        tailPivot.add(tailOrangeSpot);

        const tailBrownSpot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 14), matBrown);
        tailBrownSpot.scale.set(1.2, 0.85, 1.05);
        tailBrownSpot.position.set(-0.20, 1.71, 0.07);
        tailPivot.add(tailBrownSpot);

        // --- C. 3D CHUBBY HEAD GROUP (Pivots at neck for 3D cursor tracking & tilts) ---
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 1.48, 0.08);
        bodyGroup.add(headPivot);

        // Wide Chubby-Cheeked Head Sphere
        const headGeo = new THREE.SphereGeometry(0.84, 36, 28);
        headGeo.scale(1.16, 0.92, 0.92);
        const headMesh = createOutlinedMesh(headGeo, matCream, 0.028);
        headPivot.add(headMesh);

        // Left Ear (Cream Fur)
        const earGeo = new THREE.ConeGeometry(0.32, 0.56, 24);
        const leftEar = createOutlinedMesh(earGeo, matCream, 0.045);
        leftEar.position.set(-0.56, 0.72, 0.02);
        leftEar.rotation.set(0.08, 0, 0.42);
        headPivot.add(leftEar);

        // Right Ear (Orange Base + Dark Brown Tip)
        const rightEar = createOutlinedMesh(earGeo, matOrange, 0.045);
        rightEar.position.set(0.54, 0.76, 0.02);
        rightEar.rotation.set(0.08, 0, -0.38);
        headPivot.add(rightEar);

        // Dark Coffee Brown Patch covering Right Ear & Forehead
        const rightEarBrownCap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.38, 20), matBrown);
        rightEarBrownCap.position.set(0.58, 0.84, 0.04);
        rightEarBrownCap.rotation.set(0.08, 0, -0.38);
        headPivot.add(rightEarBrownCap);

        // Warm Orange Calico Patch wrapping over Right Eye & Cheek
        const faceOrangePatch = new THREE.Mesh(new THREE.SphereGeometry(0.56, 28, 22), matOrange);
        faceOrangePatch.scale.set(1.02, 0.96, 0.94);
        faceOrangePatch.position.set(0.46, 0.30, 0.16);
        headPivot.add(faceOrangePatch);

        // --- D. FACIAL FEATURES (3D sculpted so they rotate naturally in 3D space) ---
        const faceFront = new THREE.Group();
        faceFront.position.set(0, -0.02, 0.76);
        headPivot.add(faceFront);

        // Awake Dot Eyes (#634427)
        const eyesAwakeGroup = new THREE.Group();
        faceFront.add(eyesAwakeGroup);

        const eyeGeo = new THREE.SphereGeometry(0.068, 16, 16);
        const leftEye = new THREE.Mesh(eyeGeo, matBrown);
        leftEye.position.set(-0.38, 0.02, 0.02);
        eyesAwakeGroup.add(leftEye);

        const rightEye = new THREE.Mesh(eyeGeo, matBrown);
        rightEye.position.set(0.40, 0.10, 0.03); // Slightly higher on the orange patch
        eyesAwakeGroup.add(rightEye);

        // Sleeping Curved Happy Eyes (Arcs)
        const eyesSleepGroup = new THREE.Group();
        eyesSleepGroup.visible = false;
        faceFront.add(eyesSleepGroup);

        function createSleepEyeArc(x, y, z) {
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(-0.08, 0.02, 0),
                new THREE.Vector3(0, -0.04, 0.02),
                new THREE.Vector3(0.08, 0.02, 0)
            );
            const geo = new THREE.TubeGeometry(curve, 12, 0.022, 8, false);
            const mesh = new THREE.Mesh(geo, matBrown);
            mesh.position.set(x, y, z);
            return mesh;
        }
        eyesSleepGroup.add(createSleepEyeArc(-0.38, 0.01, 0.03));
        eyesSleepGroup.add(createSleepEyeArc(0.40, 0.09, 0.04));

        // Signature Pastel Teal Nose (#87C7C5)
        const noseGeo = new THREE.SphereGeometry(0.085, 20, 16);
        noseGeo.scale(1.25, 0.9, 0.85);
        const noseMesh = new THREE.Mesh(noseGeo, matTeal);
        noseMesh.position.set(0.01, -0.01, 0.09);
        noseMesh.rotation.z = 0.08;
        faceFront.add(noseMesh);

        // Signature ':3' W-Shaped Mouth (#634427)
        const mouthGroup = new THREE.Group();
        mouthGroup.position.set(0.01, -0.09, 0.07);
        faceFront.add(mouthGroup);

        const philtrum = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.07, 10), matBrown);
        philtrum.position.set(0, 0.035, 0);
        mouthGroup.add(philtrum);

        const leftSmileCurve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(-0.18, 0.01, -0.03),
            new THREE.Vector3(-0.09, -0.09, 0.01),
            new THREE.Vector3(0, 0.01, 0.01)
        );
        mouthGroup.add(new THREE.Mesh(new THREE.TubeGeometry(leftSmileCurve, 14, 0.024, 8, false), matBrown));

        const rightSmileCurve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(0, 0.01, 0.01),
            new THREE.Vector3(0.09, -0.08, 0.01),
            new THREE.Vector3(0.18, 0.03, -0.03)
        );
        mouthGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rightSmileCurve, 14, 0.024, 8, false), matBrown));

        // Three Left-Cheek Whiskers (3D Tapered Cylinders)
        const whiskerGroup = new THREE.Group();
        whiskerGroup.position.set(-0.68, -0.14, -0.06);
        faceFront.add(whiskerGroup);

        [-0.18, 0.05, 0.28].forEach((angleOffset, idx) => {
            const wGeo = new THREE.CylinderGeometry(0.012, 0.018, 0.34, 8);
            const wMesh = new THREE.Mesh(wGeo, matBrown);
            wMesh.position.set(-0.12, -idx * 0.07, -idx * 0.03);
            wMesh.rotation.z = Math.PI / 2 + 0.35 + angleOffset;
            wMesh.rotation.y = 0.25;
            whiskerGroup.add(wMesh);
        });

        // =========================================================================
        // 5. 3D IMPACT RING VFX
        // =========================================================================
        const impactRings = [];
        function spawn3DImpactRing(pos3D, colorHex = 0x87C7C5) {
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

        // Convert 3D world position to screen pixel coordinates for Zzz/Sparkle overlay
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

            // Top surface of the button in 3D space
            const btnTopWorld = screenToWorld3D(
                btnRect.left + btnRect.width * 0.5,
                (btnRect.top - btnSpring.y) + 6,
                0.2
            );

            return { homeWorld, btnTopWorld };
        }

        // States: Once she jumps onto the button, she stays on the button permanently!
        const STATES = {
            IDLE_HOME: 'IDLE_HOME',               // Initial spot beside the button
            ANTICIPATION: 'ANTICIPATION',         // Squash crouch wind-up
            JUMPING_TO_BTN: 'JUMPING_TO_BTN',     // Dramatic 3D parabolic arc onto the button
            SETTLING: 'SETTLING',                 // Impact squash & curling down on button
            SLEEPING_ON_BTN: 'SLEEPING_ON_BTN',   // Curled up sleeping on top of button + Zzz
            HOP_ON_BTN: 'HOP_ON_BTN'              // Joyful 3D hop/spin right on top of button!
        };

        const cat = {
            state: STATES.IDLE_HOME,
            stateTimer: 0,
            pos: new THREE.Vector3(-2.5, -1.2, 0),
            startPos: new THREE.Vector3(),
            targetPos: new THREE.Vector3(),
            jumpDuration: 0.58,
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
            tailAngle: 0,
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
            const headWorld = cat.pos.clone().add(new THREE.Vector3(0.45, 1.85, 0.2));
            const screen = world3DToScreen(headWorld);
            const el = document.createElement('div');
            el.className = 'zzz-particle absolute font-extrabold text-[#634427]';
            el.style.left = `${screen.x}px`;
            el.style.top = `${screen.y}px`;
            el.style.fontSize = `${14 + Math.random() * 6}px`;
            el.textContent = Math.random() > 0.4 ? 'Zzz' : 'zZ';
            particleLayer.appendChild(el);
            setTimeout(() => el.remove(), 2300);
        }

        function spawnSparkles(worldPos, count = 6, hearts = false) {
            const screen = world3DToScreen(worldPos);
            for (let i = 0; i < count; i++) {
                const el = document.createElement('div');
                el.className = 'sparkle-particle absolute';
                const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.3);
                const dist = 32 + Math.random() * 28;
                el.style.left = `${screen.x}px`;
                el.style.top = `${screen.y}px`;
                el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
                el.style.setProperty('--ty', `${Math.sin(angle) * dist - 18}px`);

                if (hearts) {
                    el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#F2A134" stroke="#634427" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
                } else {
                    const bg = i % 2 === 0 ? '#87C7C5' : '#F2A134';
                    el.innerHTML = `<div style="width:9px;height:9px;border-radius:9999px;background:${bg};border:2px solid #634427;"></div>`;
                }
                particleLayer.appendChild(el);
                setTimeout(() => el.remove(), 660);
            }
        }

        function setEyesSleeping(sleeping) {
            eyesAwakeGroup.visible = !sleeping;
            eyesSleepGroup.visible = sleeping;
        }

        // Click Handler:
        // - If on initial spot -> jumps onto button & sleeps there!
        // - If already on button -> stays on top; wakes up & does a joyful 3D hop on the button, then naps again!
        function handleButtonClick() {
            if (cat.state === STATES.ANTICIPATION || cat.state === STATES.JUMPING_TO_BTN || cat.state === STATES.HOP_ON_BTN) {
                return;
            }

            if (cat.state === STATES.IDLE_HOME) {
                cat.state = STATES.ANTICIPATION;
                cat.stateTimer = 0;
                cat.nextState = STATES.JUMPING_TO_BTN;
                setEyesSleeping(false);
                btnSubtext.textContent = 'Here she comes!';
            } else {
                // She is already on the button! Do an excited 3D hop right on top of the button
                cat.state = STATES.ANTICIPATION;
                cat.stateTimer = 0;
                cat.nextState = STATES.HOP_ON_BTN;
                cat.hopVariant = (cat.hopVariant + 1) % 2;
                setEyesSleeping(false);
                spawnSparkles(cat.pos.clone().add(new THREE.Vector3(0, 1.3, 0)), 6, true);
            }
        }

        actionBtn.addEventListener('click', handleButtonClick);
        window.addEventListener('pointerdown', (e) => {
            if (e.target.closest('#docsDrawer') || e.target.closest('header')) return;
            // Also allow clicking directly on the 3D cat mesh!
            const screenCat = world3DToScreen(cat.pos.clone().add(new THREE.Vector3(0, 1.0, 0)));
            const dist = Math.hypot(e.clientX - screenCat.x, e.clientY - screenCat.y);
            if (dist < 85 && e.target !== actionBtn && !actionBtn.contains(e.target)) {
                handleButtonClick();
            }
        });

        // =========================================================================
        // 7. MAIN 60FPS 3D ANIMATION LOOP
        // =========================================================================
        let lastTime = performance.now();

        function initScenePositions() {
            const { homeWorld } = getWorldTargets();
            cat.pos.copy(homeWorld);
        }

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);

            const { homeWorld, btnTopWorld } = getWorldTargets();
            if (cat.state === STATES.IDLE_HOME) {
                cat.pos.copy(homeWorld);
            } else if (cat.state === STATES.SLEEPING_ON_BTN || cat.state === STATES.SETTLING) {
                cat.pos.copy(btnTopWorld);
            }
        });

        function animate(now) {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const timeSec = now / 1000;

            const { homeWorld, btnTopWorld } = getWorldTargets();
            cat.stateTimer += dt;

            // -----------------------------------------------------------------
            // A. STATE MACHINE & 3D MOTION KINEMATICS
            // -----------------------------------------------------------------
            switch (cat.state) {
                case STATES.IDLE_HOME: {
                    cat.pos.lerp(homeWorld, 10 * dt);
                    const breath = Math.sin(timeSec * 3.1);
                    cat.targetScaleX = 1 + breath * 0.025;
                    cat.targetScaleY = 1 - breath * 0.025;

                    // Subtle 3D look-at toward cursor + button
                    cat.yaw += ((0.24 + pointer.x * 0.25) - cat.yaw) * 6 * dt;
                    cat.pitch += (0 - cat.pitch) * 8 * dt;
                    cat.roll += (0 - cat.roll) * 8 * dt;
                    cat.headYaw += ((pointer.x * 0.35) - cat.headYaw) * 8 * dt;
                    cat.headPitch += ((-pointer.y * 0.22) - cat.headPitch) * 8 * dt;
                    cat.headRoll = Math.sin(timeSec * 1.8) * 0.06;
                    cat.tailAngle = Math.sin(timeSec * 2.5) * 0.22;

                    // Natural blinking
                    cat.blinkTimer -= dt;
                    if (cat.blinkTimer <= 0) {
                        setEyesSleeping(true);
                        setTimeout(() => {
                            if (cat.state === STATES.IDLE_HOME) setEyesSleeping(false);
                        }, 130);
                        cat.blinkTimer = 2.2 + Math.random() * 2.4;
                    }
                    break;
                }

                case STATES.ANTICIPATION: {
                    const dur = 0.14;
                    const t = Math.min(cat.stateTimer / dur, 1);
                    const ease = Math.sin(t * Math.PI * 0.5);

                    cat.targetScaleX = 1 + 0.25 * ease;
                    cat.targetScaleY = 1 - 0.25 * ease;
                    cat.headPitch = 0.18 * ease;
                    cat.tailAngle = -0.35 * ease;

                    if (cat.nextState === STATES.HOP_ON_BTN) {
                        btnSpring.vy += 110 * dt;
                    }

                    if (t >= 1) {
                        cat.state = cat.nextState;
                        cat.stateTimer = 0;
                        cat.startPos.copy(cat.pos);

                        if (cat.state === STATES.JUMPING_TO_BTN) {
                            cat.targetPos.copy(btnTopWorld);
                            cat.jumpDuration = 0.56;
                            cat.jumpArcHeight = 2.35;
                            audio.playJump(1.0);
                            spawn3DImpactRing(cat.startPos, 0x87C7C5);
                            spawnSparkles(cat.startPos, 5, false);
                        } else if (cat.state === STATES.HOP_ON_BTN) {
                            cat.targetPos.copy(btnTopWorld);
                            cat.jumpDuration = 0.50;
                            cat.jumpArcHeight = 1.65;
                            btnSpring.vy = 210; // Button depresses from push-off
                            audio.playMeow();
                            spawn3DImpactRing(cat.startPos, 0xF2A134);
                        }
                    }
                    break;
                }

                case STATES.JUMPING_TO_BTN: {
                    cat.targetPos.copy(btnTopWorld);
                    const t = Math.min(cat.stateTimer / cat.jumpDuration, 1);

                    // Parabolic 3D trajectory onto button
                    cat.pos.lerpVectors(cat.startPos, cat.targetPos, t);
                    cat.pos.y += 4 * cat.jumpArcHeight * t * (1 - t);

                    // Dynamic velocity stretch & squash
                    const speedFactor = Math.abs(1 - 2 * t);
                    cat.targetScaleX = 1 - 0.18 * speedFactor + 0.05 * (1 - speedFactor);
                    cat.targetScaleY = 1 + 0.24 * speedFactor - 0.04 * (1 - speedFactor);

                    // 3D aerial pitch & dynamic turn toward camera on landing
                    cat.pitch = (1 - 2 * t) * -0.32;
                    cat.yaw = (1 - t) * 0.45 + t * -0.12;
                    cat.headPitch = (1 - 2 * t) * 0.22;
                    cat.tailAngle = (1 - 2 * t) * 0.48;

                    if (t >= 1) {
                        cat.pos.copy(cat.targetPos);
                        cat.pitch = 0;
                        cat.roll = 0;
                        cat.scaleX = 1.32;
                        cat.scaleY = 0.72;
                        btnSpring.vy = 290; // Spring button impact!
                        audio.playLand();
                        spawn3DImpactRing(cat.pos, 0x87C7C5);
                        spawnSparkles(cat.pos, 7, false);

                        cat.state = STATES.SETTLING;
                        cat.stateTimer = 0;
                    }
                    break;
                }

                case STATES.HOP_ON_BTN: {
                    // Stays on the button! Performs a joyful 3D hop/360-spin right on top of it
                    cat.targetPos.copy(btnTopWorld);
                    const t = Math.min(cat.stateTimer / cat.jumpDuration, 1);

                    cat.pos.copy(btnTopWorld);
                    cat.pos.y += 4 * cat.jumpArcHeight * t * (1 - t);

                    const speedFactor = Math.abs(1 - 2 * t);
                    cat.targetScaleX = 1 - 0.16 * speedFactor;
                    cat.targetScaleY = 1 + 0.22 * speedFactor;

                    if (cat.hopVariant === 0) {
                        // Cute 3D 360-degree celebratory spin hop!
                        cat.yaw = -0.12 + t * Math.PI * 2;
                        cat.roll = Math.sin(t * Math.PI) * 0.18;
                    } else {
                        // Playful side-to-side mid-air wiggle jump!
                        cat.yaw = -0.12 + Math.sin(t * Math.PI * 2) * 0.45;
                        cat.roll = Math.sin(t * Math.PI * 2) * 0.22;
                    }
                    cat.tailAngle = Math.sin(t * Math.PI) * 0.55;

                    if (t >= 1) {
                        cat.pos.copy(btnTopWorld);
                        cat.yaw = -0.12;
                        cat.roll = 0;
                        cat.pitch = 0;
                        cat.scaleX = 1.28;
                        cat.scaleY = 0.74;
                        btnSpring.vy = 260;
                        audio.playLand();
                        spawn3DImpactRing(cat.pos, 0xF2A134);
                        spawnSparkles(cat.pos, 6, true);

                        cat.state = STATES.SETTLING;
                        cat.stateTimer = 0;
                    }
                    break;
                }

                case STATES.SETTLING: {
                    cat.pos.copy(btnTopWorld);
                    const t = Math.min(cat.stateTimer / 0.34, 1);
                    cat.targetScaleX = 1.07;
                    cat.targetScaleY = 0.91;
                    cat.headPitch = 0.22 * t;
                    cat.headRoll = -0.12 * t;
                    cat.tailAngle = -0.35 * t;

                    if (t >= 1) {
                        cat.state = STATES.SLEEPING_ON_BTN;
                        cat.stateTimer = 0;
                        cat.zzzTimer = 0.15;
                        setEyesSleeping(true);
                        audio.playSleepChime();

                        btnBadge.textContent = 'Napping...';
                        btnSubtext.textContent = 'Tap to hop on button!';
                        statusCaption.innerHTML = `She's curled up sleeping on top of the <span class="underline decoration-[#87C7C5] decoration-2">Cat Here</span> button! Click again to make her jump!`;
                    }
                    break;
                }

                case STATES.SLEEPING_ON_BTN: {
                    cat.pos.copy(btnTopWorld);

                    // Cozy deep purring breath on top of the button
                    const purr = Math.sin(timeSec * 2.4);
                    cat.targetScaleX = 1.08 + purr * 0.035;
                    cat.targetScaleY = 0.90 - purr * 0.03;
                    cat.headPitch = 0.24 + purr * 0.03;
                    cat.headRoll = -0.13 + Math.sin(timeSec * 1.2) * 0.03;
                    cat.headYaw += ((pointer.x * 0.12) - cat.headYaw) * 4 * dt;
                    cat.tailAngle = -0.36 + Math.sin(timeSec * 1.8) * 0.08;

                    cat.zzzTimer -= dt;
                    if (cat.zzzTimer <= 0) {
                        spawnZzzParticle();
                        cat.zzzTimer = 1.3;
                    }
                    break;
                }
            }

            // -----------------------------------------------------------------
            // B. SPRING PHYSICS FOR SQUASH/STRETCH & BUTTON
            // -----------------------------------------------------------------
            const stiffness = 240;
            const damping = 15;
            cat.velScaleX = (cat.velScaleX + (cat.targetScaleX - cat.scaleX) * stiffness * dt) * Math.exp(-damping * dt);
            cat.velScaleY = (cat.velScaleY + (cat.targetScaleY - cat.scaleY) * stiffness * dt) * Math.exp(-damping * dt);
            cat.scaleX += cat.velScaleX * dt;
            cat.scaleY += cat.velScaleY * dt;
            cat.scaleZ = 1 + (cat.scaleX - 1) * 0.65; // Volume preservation in 3D

            // Button spring depression
            btnSpring.vy = (btnSpring.vy - btnSpring.y * 280 * dt) * Math.exp(-14 * dt);
            btnSpring.y += btnSpring.vy * dt;
            const btnSquash = Math.max(-0.07, Math.min(0.11, btnSpring.y * 0.0055));
            actionBtn.style.transform = `translateY(${btnSpring.y.toFixed(2)}px) scale(${(1 + btnSquash).toFixed(3)}, ${(1 - btnSquash).toFixed(3)})`;

            // -----------------------------------------------------------------
            // C. APPLY 3D TRANSFORMS TO RIG & RENDER
            // -----------------------------------------------------------------
            catRoot.position.copy(cat.pos);
            catRoot.rotation.set(cat.pitch, cat.yaw, cat.roll);
            catRoot.scale.set(cat.scaleX, cat.scaleY, cat.scaleZ);

            headPivot.rotation.set(cat.headPitch, cat.headYaw, cat.headRoll);
            tailPivot.rotation.set(0.12, cat.tailAngle * 0.4, cat.tailAngle);

            // Ground / Button Surface Shadow
            const surfaceY = (cat.state === STATES.IDLE_HOME || (cat.state === STATES.ANTICIPATION && cat.nextState === STATES.JUMPING_TO_BTN))
                ? homeWorld.y
                : btnTopWorld.y;
            const heightAbove = Math.max(0, cat.pos.y - surfaceY);
            const shadowScale = Math.max(0.35, 1 - heightAbove / 3.2);
            catShadowMesh.position.set(cat.pos.x, surfaceY + 0.02, cat.pos.z);
            catShadowMesh.scale.setScalar(shadowScale);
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