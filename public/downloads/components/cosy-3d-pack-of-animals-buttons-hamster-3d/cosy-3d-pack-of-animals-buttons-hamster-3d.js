// =========================================================================
        // 1. CARTOON-VFX DOCS DATA & CLIPBOARD INTERACTION
        // =========================================================================
        const DOC_SNIPPETS = {
            css: {
                label: 'CSS Keyframes (Squash, Stretch, Popcorn Hop & Sleep)',
                btnLabel: 'Copy CSS Keyframes',
                code: `/* Cartoon Spring Physics: Anticipation -> Launch -> Popcorn Hop -> Cozy Nap */
@keyframes guineaPigJumpArc {
  0%   { transform: translate(0, 0) scale(1.24, 0.76); } /* Anticipation Squash */
  25%  { transform: translate(45px, -135px) scale(0.84, 1.24) rotate(-14deg); } /* Launch Stretch */
  55%  { transform: translate(115px, -165px) scale(1.06, 0.94) rotate(5deg); } /* Apex Hangtime */
  85%  { transform: translate(175px, -25px) scale(0.85, 1.21) rotate(12deg); } /* Descent Stretch */
  94%  { transform: translate(185px, 0) scale(1.30, 0.72); } /* Button Impact Squash */
  100% { transform: translate(185px, 0) scale(1.07, 0.91); } /* Curled Nap Pose */
}

@keyframes popcornHop {
  0%, 100% { transform: translateY(0) scale(1.08, 0.90) rotate(0deg); }
  20%      { transform: translateY(4px) scale(1.24, 0.76) rotate(-4deg); }
  50%      { transform: translateY(-76px) scale(0.88, 1.18) rotate(16deg); }
  72%      { transform: translateY(-48px) scale(1.05, 0.96) rotate(-14deg); }
}

@keyframes cozySleepBreath {
  0%, 100% { transform: scale(1.07, 0.91) translateY(5px); }
  50%      { transform: scale(1.11, 0.88) translateY(7px); }
}`
            },
            svg: {
                label: 'SVG Structure (Fluffy Guinea Pig Sticker Rig Hierarchy)',
                btnLabel: 'Copy SVG Structure',
                code: `<svg viewBox="0 0 240 200" class="guinea-pig-rig">
  <!-- Palette: Cream #FAF9E6 | Caramel #DFA058 | Teal #87C7C5 | Outline #634427 -->
  <g id="rigRoot" transform="translate(120, 166)">
    <g id="rigPaws"><!-- Four stubby cream-pink paws resting at y=0 --></g>
    <g id="rigBody"><!-- Plump loaf torso + #DFA058 back-left caramel saddle patch --></g>
    <g id="rigHead" transform="translate(-26, -52)">
      <!-- Chubby cheeks + right-eye #DFA058 patch + rosy #F5B7B1 blush -->
      <!-- Drooping #B8743B floppy ears with #E7B59B inner pads -->
      <!-- 3-flower crown (#F2A134 peach, #87C7C5 teal, #FAF9E6 cream) & #63A8A6 leaves -->
      <ellipse cx="92" cy="96" rx="5.0" ry="3.4" fill="#E89588"/> <!-- Pink-Peach Nose -->
      <path d="M80 103 C82 110, 90 110, 92 103 C94 110, 102 110, 104 103"
            stroke="#634427" stroke-width="3.0" fill="none"/> <!-- :3 Smile -->
    </g>
  </g>
</svg>`
            },
            prompt: {
                label: 'Agent Prompt (Recreate 3D Guinea Pig Button)',
                btnLabel: 'Copy Prompt for Agent',
                code: `Build a single-file interactive 3D Three.js (r128) web component featuring a sculpted, toon-shaded fluffy guinea pig mascot using smooth vertex-colored meshes and normal-extruded #634427 dark brown cartoon outlines (zero spiky cones). Sculpt a plump cream ivory (#FAF9E6) loaf torso with a golden-caramel (#DFA058) back-left flank patch, a snugly anchored chubby-cheeked head with a right-eye caramel patch and rosy (#F5B7B1) cheek blush, smooth drooping caramel-brown (#B8743B) floppy ears with soft pink-tan (#E7B59B) inner pads, a 3-flower crown (peach #F2A134, teal #87C7C5, cream #FAF9E6) with sage-teal (#63A8A6) leaves, glossy espresso (#3B2414) eyes with specular highlights, pink-peach (#E89588) nose, dark brown :3 smile, curved cheek whiskers, and four stubby paws. Place a tactile 3D coffee-brown 'GUINEA PIG' button beside a pastel teal (#87C7C5) backdrop disc on a #F3EFE0 dotted cream background. Smoothly track the mouse cursor in 3D space with gentle breathing, ear twitches, and blinking. On first click, synthesize a cute two-syllable 'wheek-wheek!' sound via Web Audio API and animate an anticipation crouch, parabolic 3D jump arc with squash-and-stretch, ear flap, and paw kicks onto the top of the button, compressing the button with spring physics and spawning a 3D teal impact ring and sparkles before curling up to nap with floating Zzz particles. On subsequent clicks, keep the guinea pig perched on the button permanently and cycle through celebratory 360-degree spin-hops, popcorning wiggle-kick jumps, and bouncy double-hops with heart bursts before returning to sleep.`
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

        function copyTextWithFallback(text, feedbackEl, originalLabel) {
            const onSuccess = () => {
                feedbackEl.textContent = 'Copied!';
                setTimeout(() => {
                    feedbackEl.textContent = originalLabel;
                }, 1600);
            };

            const fallbackCopy = () => {
                const textarea = document.createElement('textarea');
                textarea.value = text;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                try {
                    document.execCommand('copy');
                    onSuccess();
                } catch (err) {
                    feedbackEl.textContent = 'Press Ctrl+C';
                }
                document.body.removeChild(textarea);
            };

            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                navigator.clipboard.writeText(text).then(onSuccess).catch(fallbackCopy);
            } else {
                fallbackCopy();
            }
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
            copyTextWithFallback(data.code, copyBtnText, data.btnLabel);
        });

        directPromptCopyBtn.addEventListener('click', () => {
            copyTextWithFallback(DOC_SNIPPETS.prompt.code, directPromptCopyBtn, 'Copy Prompt for Agent');
        });

        // Initialize Docs with Agent Prompt ready
        renderDocTab('prompt');

        // =========================================================================
        // 2. WEB AUDIO SYNTHESIZER (Cute Guinea Pig 'Wheek-Wheek!', Land & Chime)
        // =========================================================================
        class GuineaPigAudio {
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
            playWheek(pitch = 1.0) {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;

                // Two-syllable guinea pig "wheek-wheek!"
                [0, 0.14].forEach((offset, idx) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    const start = now + offset;
                    const baseFreq = (idx === 0 ? 640 : 740) * pitch;
                    const peakFreq = (idx === 0 ? 1160 : 1360) * pitch;

                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(baseFreq, start);
                    osc.frequency.exponentialRampToValueAtTime(peakFreq, start + 0.065);
                    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.12, start + 0.12);

                    gain.gain.setValueAtTime(0.001, start);
                    gain.gain.linearRampToValueAtTime(0.11, start + 0.025);
                    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.125);

                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(start);
                    osc.stop(start + 0.13);
                });
            }
            playLand() {
                if (this.muted) return;
                this.init();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(175, now);
                osc.frequency.exponentialRampToValueAtTime(84, now + 0.12);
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
        const audio = new GuineaPigAudio();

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
        // 3. THREE.JS r128 SCENE, BALANCED LIGHTING & TOON SHADING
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

        // Balanced Warm Studio Lighting so cream & caramel stay rich and never blow out
        const ambientLight = new THREE.AmbientLight(0xFFFDF5, 0.68);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xFFF6E5, 0.55);
        keyLight.position.set(4, 8, 7);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0x87C7C5, 0.25);
        fillLight.position.set(-6, 3, 5);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xFFFFFF, 0.30);
        rimLight.position.set(0, 5, -6);
        scene.add(rimLight);

        // 3-Step Toon Gradient Map [198, 236, 255]
        function createToonGradient() {
            const data = new Uint8Array([
                198, 194, 188, 255, // Soft warm shadow
                236, 234, 230, 255, // Clean midtone
                255, 255, 255, 255  // Crisp highlight
            ]);
            const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
            tex.minFilter = THREE.NearestFilter;
            tex.magFilter = THREE.NearestFilter;
            tex.needsUpdate = true;
            return tex;
        }
        const toonGradient = createToonGradient();

        // Shared Materials
        const matOutline = new THREE.MeshBasicMaterial({ color: 0x634427, side: THREE.BackSide });
        const matDarkBrown = new THREE.MeshToonMaterial({ color: 0x634427, gradientMap: toonGradient });
        const matEspresso = new THREE.MeshToonMaterial({ color: 0x3B2414, gradientMap: toonGradient });
        const matWhiteHighlight = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
        const matNosePink = new THREE.MeshToonMaterial({ color: 0xE89588, gradientMap: toonGradient });
        const matPawCreamPink = new THREE.MeshToonMaterial({ color: 0xF5E3D3, gradientMap: toonGradient });
        const matFlowerPeach = new THREE.MeshToonMaterial({ color: 0xF2A134, gradientMap: toonGradient });
        const matFlowerTeal = new THREE.MeshToonMaterial({ color: 0x87C7C5, gradientMap: toonGradient });
        const matFlowerCream = new THREE.MeshToonMaterial({ color: 0xFAF9E6, gradientMap: toonGradient });
        const matFlowerCenter = new THREE.MeshToonMaterial({ color: 0xDFA058, gradientMap: toonGradient });
        const matLeafSage = new THREE.MeshToonMaterial({ color: 0x63A8A6, gradientMap: toonGradient });

        // Smoothstep helper for clean vertex color blending
        function smoothstep(edge0, edge1, x) {
            const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
            return t * t * (3 - 2 * t);
        }

        // Helper: Build a clean normal-extruded inverted-hull outline geometry (zero dark seams!)
        function createNormalExtrudedOutlineGeometry(sourceGeo, outlineThickness) {
            const outGeo = sourceGeo.clone();
            if (outGeo.attributes.color) {
                outGeo.deleteAttribute('color');
            }
            outGeo.computeVertexNormals();
            const pos = outGeo.attributes.position;
            const norm = outGeo.attributes.normal;
            for (let i = 0; i < pos.count; i++) {
                pos.setXYZ(
                    i,
                    pos.getX(i) + norm.getX(i) * outlineThickness,
                    pos.getY(i) + norm.getY(i) * outlineThickness,
                    pos.getZ(i) + norm.getZ(i) * outlineThickness
                );
            }
            pos.needsUpdate = true;
            return outGeo;
        }

        // Helper: Unified vertex-colored toon mesh with smooth normal-extruded cartoon outline
        function createDeformedToonMesh(geometry, outlineThickness = 0.032) {
            geometry.computeVertexNormals();
            const group = new THREE.Group();
            const mainMat = new THREE.MeshToonMaterial({
                vertexColors: true,
                gradientMap: toonGradient
            });
            group.add(new THREE.Mesh(geometry, mainMat));

            if (outlineThickness > 0) {
                const outlineGeo = createNormalExtrudedOutlineGeometry(geometry, outlineThickness);
                group.add(new THREE.Mesh(outlineGeo, matOutline));
            }
            return group;
        }

        // Helper: Solid-colored toon mesh with smooth normal-extruded cartoon outline
        function createSolidToonMesh(geometry, material, outlineThickness = 0.024) {
            geometry.computeVertexNormals();
            const group = new THREE.Group();
            group.add(new THREE.Mesh(geometry, material));

            if (outlineThickness > 0) {
                const outlineGeo = createNormalExtrudedOutlineGeometry(geometry, outlineThickness);
                group.add(new THREE.Mesh(outlineGeo, matOutline));
            }
            return group;
        }

        // =========================================================================
        // 4. BUILD THE UNIFIED SCULPTED 3D GUINEA PIG RIG
        // =========================================================================
        const pigRoot = new THREE.Group(); // Pivot flush on ground at (0, 0, 0)
        scene.add(pigRoot);

        // Soft 3D Ground / Button Contact Shadow Disc
        const shadowGeo = new THREE.CircleGeometry(1.08, 32);
        const shadowMat = new THREE.MeshBasicMaterial({
            color: 0x634427,
            transparent: true,
            opacity: 0.22,
            depthWrite: false
        });
        const pigShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        pigShadowMesh.rotation.x = -Math.PI / 2;
        scene.add(pigShadowMesh);

        const bodyGroup = new THREE.Group();
        pigRoot.add(bodyGroup);

        // Color instances for vertex painting (converted to linear space for accurate sRGB output)
        const cCream = new THREE.Color(0xFAF9E6);
        const cBellyShade = new THREE.Color(0xECE6CE);
        const cCaramel = new THREE.Color(0xDFA058);
        const cBlush = new THREE.Color(0xF5B7B1);
        const cEarOuter = new THREE.Color(0xB8743B);
        const cEarInner = new THREE.Color(0xE7B59B);

        // --- A. SCULPTED PLUMP LOAF TORSO WITH VERTEX COLORS ---
        function buildTorsoMesh() {
            const geo = new THREE.SphereGeometry(0.82, 48, 36);
            const pos = geo.attributes.position;
            const colors = new Float32Array(pos.count * 3);
            const tmpColor = new THREE.Color();

            for (let i = 0; i < pos.count; i++) {
                let x = pos.getX(i);
                let y = pos.getY(i);
                let z = pos.getZ(i);

                // Normalize sphere direction for clean pear/loaf sculpting
                const nx = x / 0.82;
                const ny = y / 0.82;
                const nz = z / 0.82;

                // Pear-loaf proportions: wider rounded rump toward -Z, gently tapered shoulders toward +Z
                const rumpBulge = 1.0 + Math.max(0, -nz) * 0.20 - Math.max(0, nz) * 0.14;
                x *= 1.05 * rumpBulge;
                z *= 1.24;

                // Soft rounded back & gently flattened cozy belly
                if (ny < -0.15) {
                    const flatT = smoothstep(-0.15, -1.0, ny);
                    y = y * (0.86 - flatT * 0.18);
                } else {
                    y *= 0.88 + Math.max(0, -nz) * 0.07;
                }

                pos.setXYZ(i, x, y, z);

                // Vertex Painting: Cream base + Golden-Caramel back-left saddle/rump patch + subtle belly shade
                tmpColor.copy(cCream);

                // Subtle warm cream shading underneath
                const bellyBlend = smoothstep(-0.25, -0.88, ny);
                tmpColor.lerp(cBellyShade, bellyBlend * 0.55);

                // Golden-caramel saddle & rump patch on back-left flank (x < 0.25, z < -0.12)
                const patchField = (-nz * 0.92) + (-nx * 0.58) + (ny * 0.22);
                const patchBlend = smoothstep(0.32, 0.44, patchField);
                tmpColor.lerp(cCaramel, patchBlend);

                colors[i * 3] = tmpColor.r;
                colors[i * 3 + 1] = tmpColor.g;
                colors[i * 3 + 2] = tmpColor.b;
            }

            geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
            const mesh = createDeformedToonMesh(geo, 0.032);
            mesh.position.set(0, 0.68, -0.16);
            return mesh;
        }
        const torsoMesh = buildTorsoMesh();
        bodyGroup.add(torsoMesh);

        // --- B. SCULPTED CHUBBY-CHEEKED HEAD WITH VERTEX COLORS ---
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 0.72, 0.56); // Snugly anchored inside upper-front torso (no neck gap)
        bodyGroup.add(headPivot);

        // Deterministic head deformation function so facial features sit flush on the surface
        function deformHeadVertex(vx, vy, vz) {
            const nx = vx / 0.68;
            const ny = vy / 0.68;
            const nz = vz / 0.68;

            let x = vx * 1.04;
            let y = vy * 0.94;
            let z = vz * 1.00;

            // Wider chubby cheeks at lower sides
            const lowerCheekMask = smoothstep(0.25, -0.45, ny) * smoothstep(0.15, 0.85, Math.abs(nx)) * smoothstep(-0.4, 0.75, nz);
            x += Math.sign(nx) * lowerCheekMask * 0.14;
            y -= lowerCheekMask * 0.03;

            // Gentle rounded snout protruding slightly at +Z
            const snoutMask = smoothstep(0.35, 0.98, nz) * (1.0 - smoothstep(0.18, 0.75, Math.hypot(nx, ny + 0.14)));
            z += snoutMask * 0.13;

            // Softly rounded forehead
            if (ny > 0.25 && nz > 0) {
                z -= smoothstep(0.25, 0.9, ny) * nz * 0.04;
            }

            return new THREE.Vector3(x, y, z);
        }

        function buildHeadMesh() {
            const geo = new THREE.SphereGeometry(0.68, 48, 36);
            const pos = geo.attributes.position;
            const colors = new Float32Array(pos.count * 3);
            const tmpColor = new THREE.Color();

            for (let i = 0; i < pos.count; i++) {
                const vx = pos.getX(i);
                const vy = pos.getY(i);
                const vz = pos.getZ(i);

                const nx = vx / 0.68;
                const ny = vy / 0.68;
                const nz = vz / 0.68;

                const d = deformHeadVertex(vx, vy, vz);
                pos.setXYZ(i, d.x, d.y, d.z);

                // Base cream fur
                tmpColor.copy(cCream);

                // Asymmetric golden-caramel patch wrapping cleanly over right eye, cheek & forehead
                const rightPatchDist = Math.hypot((nx - 0.56) * 0.92, (ny - 0.18) * 0.88, (nz - 0.34) * 0.85);
                const rightPatchMask = 1.0 - smoothstep(0.60, 0.72, rightPatchDist);
                tmpColor.lerp(cCaramel, rightPatchMask);

                // Soft rosy-peach cheek blush spots on both lower cheeks
                const leftBlushDist = Math.hypot(nx + 0.58, ny + 0.24, nz - 0.68);
                const rightBlushDist = Math.hypot(nx - 0.58, ny + 0.24, nz - 0.68);
                const blushMask = Math.max(
                    1.0 - smoothstep(0.16, 0.32, leftBlushDist),
                    1.0 - smoothstep(0.16, 0.32, rightBlushDist)
                );
                tmpColor.lerp(cBlush, blushMask * 0.52);

                colors[i * 3] = tmpColor.r;
                colors[i * 3 + 1] = tmpColor.g;
                colors[i * 3 + 2] = tmpColor.b;
            }

            geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
            return createDeformedToonMesh(geo, 0.030);
        }
        const headMesh = buildHeadMesh();
        headPivot.add(headMesh);

        // Helper to sample exact head surface point along any direction vector
        function headSurfacePoint(dirX, dirY, dirZ, extraOffset = 0) {
            const v = new THREE.Vector3(dirX, dirY, dirZ).normalize().multiplyScalar(0.68);
            const pt = deformHeadVertex(v.x, v.y, v.z);
            if (extraOffset !== 0) {
                pt.add(v.normalize().multiplyScalar(extraOffset));
            }
            return pt;
        }

        // --- C. SMOOTH ROUNDED FLOPPY EARS (NO CONES!) ---
        function buildFloppyEar(side) {
            const pivot = new THREE.Group();
            pivot.position.set(side * 0.54, 0.35, 0.05);

            const geo = new THREE.SphereGeometry(0.24, 24, 18);
            const pos = geo.attributes.position;
            const colors = new Float32Array(pos.count * 3);
            const tmpColor = new THREE.Color();

            for (let i = 0; i < pos.count; i++) {
                const vx = pos.getX(i);
                const vy = pos.getY(i);
                const vz = pos.getZ(i);

                const nx = vx / 0.24;
                const ny = vy / 0.24;
                const nz = vz / 0.24;

                // Flattened ovoid ear cup curving gently downward
                const x = vx * 1.15;
                const y = vy * 0.44 - Math.pow(Math.max(0, side * nx + 0.3), 1.6) * 0.11;
                const z = vz * 0.95 + Math.max(0, -ny) * 0.03;

                pos.setXYZ(i, x, y, z);

                // Warm caramel-brown outer ear with soft pink-tan inner ear pad
                tmpColor.copy(cEarOuter);
                const innerMask = smoothstep(-0.1, -0.55, ny) * (1.0 - smoothstep(0.45, 0.85, Math.hypot(nx, nz)));
                tmpColor.lerp(cEarInner, innerMask);

                colors[i * 3] = tmpColor.r;
                colors[i * 3 + 1] = tmpColor.g;
                colors[i * 3 + 2] = tmpColor.b;
            }

            geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
            const earMesh = createDeformedToonMesh(geo, 0.022);
            earMesh.position.set(side * 0.15, -0.05, 0.05);
            earMesh.rotation.set(0.26, -side * 0.18, -side * 0.48);
            pivot.add(earMesh);

            return pivot;
        }
        const leftEarPivot = buildFloppyEar(-1);
        const rightEarPivot = buildFloppyEar(1);
        headPivot.add(leftEarPivot);
        headPivot.add(rightEarPivot);

        // --- D. FACE GROUP (FLUSH ON SCULPTED HEAD SURFACE) ---
        const faceGroup = new THREE.Group();
        headPivot.add(faceGroup);

        // Awake Glossy Dark Espresso Eyes (#3B2414) + White Specular Highlights
        const eyesAwakeGroup = new THREE.Group();
        faceGroup.add(eyesAwakeGroup);

        function createGlossyEye(side) {
            const p = headSurfacePoint(side * 0.42, 0.11, 0.90, 0.012);
            const container = new THREE.Group();
            container.position.copy(p);
            container.rotation.y = side * 0.28;

            const eyeBall = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 16), matEspresso);
            eyeBall.scale.set(0.95, 1.10, 0.62);
            container.add(eyeBall);

            const shineLarge = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), matWhiteHighlight);
            shineLarge.position.set(-0.024, 0.032, 0.044);
            container.add(shineLarge);

            const shineSmall = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), matWhiteHighlight);
            shineSmall.position.set(0.022, -0.024, 0.045);
            container.add(shineSmall);

            return container;
        }
        eyesAwakeGroup.add(createGlossyEye(-1));
        eyesAwakeGroup.add(createGlossyEye(1));

        // Sleeping Curved Happy Closed-Eye Arcs
        const eyesSleepGroup = new THREE.Group();
        eyesSleepGroup.visible = false;
        faceGroup.add(eyesSleepGroup);

        function createSleepEyeArc(side) {
            const p = headSurfacePoint(side * 0.42, 0.10, 0.90, 0.018);
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(-0.085, 0.02, -0.01),
                new THREE.Vector3(0, -0.042, 0.015),
                new THREE.Vector3(0.085, 0.02, -0.01)
            );
            const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.022, 8, false), matDarkBrown);
            mesh.position.copy(p);
            mesh.rotation.y = side * 0.28;
            return mesh;
        }
        eyesSleepGroup.add(createSleepEyeArc(-1));
        eyesSleepGroup.add(createSleepEyeArc(1));

        // Cute Rounded Pink-Peach Nose (#E89588) at Snout Tip
        const nosePos = headSurfacePoint(0, -0.08, 1.0, 0.015);
        const noseGeo = new THREE.SphereGeometry(0.072, 20, 16);
        noseGeo.scale(1.22, 0.84, 0.72);
        const noseMesh = new THREE.Mesh(noseGeo, matNosePink);
        noseMesh.position.copy(nosePos);
        faceGroup.add(noseMesh);

        // Expressive Dark-Brown ':3' W-Shaped Smile directly beneath the nose
        const mouthAnchor = headSurfacePoint(0, -0.20, 0.98, 0.012);
        const mouthGroup = new THREE.Group();
        mouthGroup.position.copy(mouthAnchor);
        faceGroup.add(mouthGroup);

        const philtrum = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.065, 10), matDarkBrown);
        philtrum.position.set(0, 0.036, 0);
        mouthGroup.add(philtrum);

        const leftSmileCurve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(-0.135, 0.012, -0.025),
            new THREE.Vector3(-0.068, -0.068, 0.008),
            new THREE.Vector3(0, 0.008, 0.006)
        );
        mouthGroup.add(new THREE.Mesh(new THREE.TubeGeometry(leftSmileCurve, 14, 0.020, 8, false), matDarkBrown));

        const rightSmileCurve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(0, 0.008, 0.006),
            new THREE.Vector3(0.068, -0.068, 0.008),
            new THREE.Vector3(0.135, 0.012, -0.025)
        );
        mouthGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rightSmileCurve, 14, 0.020, 8, false), matDarkBrown));

        // 3 Delicate Curved Dark-Brown Whiskers on Each Cheek
        [-1, 1].forEach(side => {
            const basePos = headSurfacePoint(side * 0.66, -0.20, 0.68, 0.005);
            [-0.045, 0, 0.045].forEach((yOff, idx) => {
                const spreadY = (idx - 1) * 0.055;
                const wCurve = new THREE.QuadraticBezierCurve3(
                    new THREE.Vector3(0, yOff, 0),
                    new THREE.Vector3(side * 0.14, yOff + spreadY * 0.45, 0.015),
                    new THREE.Vector3(side * 0.27, yOff + spreadY - 0.025, -0.03)
                );
                const wMesh = new THREE.Mesh(new THREE.TubeGeometry(wCurve, 10, 0.010, 6, false), matDarkBrown);
                wMesh.position.copy(basePos);
                faceGroup.add(wMesh);
            });
        });

        // --- E. FLOWER CROWN SEATED SNUGLY ON TOP OF HEAD BETWEEN EARS ---
        const flowerCrownGroup = new THREE.Group();
        flowerCrownGroup.position.set(0, 0.61, 0.14);
        flowerCrownGroup.rotation.x = 0.24;
        headPivot.add(flowerCrownGroup);

        function createSculptedFlower(petalMat, centerMat, scale = 1.0) {
            const flower = new THREE.Group();
            const petalGeo = new THREE.SphereGeometry(0.072 * scale, 14, 12);
            petalGeo.scale(0.86, 1.24, 0.46);

            for (let i = 0; i < 5; i++) {
                const angle = (i * Math.PI * 2) / 5;
                const petal = createSolidToonMesh(petalGeo, petalMat, 0.013);
                petal.position.set(Math.cos(angle) * 0.082 * scale, Math.sin(angle) * 0.082 * scale, 0);
                petal.rotation.z = angle - Math.PI / 2;
                flower.add(petal);
            }

            const centerGeo = new THREE.SphereGeometry(0.054 * scale, 14, 12);
            centerGeo.scale(1, 1, 0.62);
            const center = createSolidToonMesh(centerGeo, centerMat, 0.012);
            center.position.z = 0.024 * scale;
            flower.add(center);

            return flower;
        }

        // 3 Cute 3D Flowers (Center Peach, Left Teal, Right Cream)
        const centerFlower = createSculptedFlower(matFlowerPeach, matFlowerCream, 1.08);
        centerFlower.position.set(0, 0.04, 0.03);
        centerFlower.rotation.x = -0.15;
        flowerCrownGroup.add(centerFlower);

        const leftFlower = createSculptedFlower(matFlowerTeal, matFlowerPeach, 0.88);
        leftFlower.position.set(-0.23, -0.02, -0.01);
        leftFlower.rotation.set(-0.10, -0.28, 0.25);
        flowerCrownGroup.add(leftFlower);

        const rightFlower = createSculptedFlower(matFlowerCream, matFlowerCenter, 0.84);
        rightFlower.position.set(0.23, -0.02, -0.01);
        rightFlower.rotation.set(-0.10, 0.28, -0.25);
        flowerCrownGroup.add(rightFlower);

        // Small Teal-Sage Leaves framing the crown
        const leafSpecs = [
            { pos: [-0.36, -0.06, -0.05], rot: [0.1, -0.4, 0.55] },
            { pos: [-0.12, 0.08, -0.04], rot: [0.1, -0.1, 0.35] },
            { pos: [0.12, 0.08, -0.04], rot: [0.1, 0.1, -0.35] },
            { pos: [0.36, -0.06, -0.05], rot: [0.1, 0.4, -0.55] }
        ];
        const leafGeo = new THREE.SphereGeometry(0.068, 12, 10);
        leafGeo.scale(1.42, 0.56, 0.36);
        leafSpecs.forEach(spec => {
            const leaf = createSolidToonMesh(leafGeo, matLeafSage, 0.012);
            leaf.position.set(...spec.pos);
            leaf.rotation.set(...spec.rot);
            flowerCrownGroup.add(leaf);
        });

        // --- F. FOUR CUTE STUBBY PAWS TUCKED NEATLY UNDERNEATH AT Y = 0.12 ---
        function createStubbyPaw(x, z, rotY) {
            const pawGeo = new THREE.SphereGeometry(0.17, 20, 16);
            pawGeo.scale(1.04, 0.68, 1.32);
            const paw = createSolidToonMesh(pawGeo, matPawCreamPink, 0.022);
            paw.position.set(x, 0.12, z);
            paw.rotation.y = rotY;
            bodyGroup.add(paw);
            return paw;
        }
        const frontLeftPaw = createStubbyPaw(-0.40, 0.48, 0.18);
        const frontRightPaw = createStubbyPaw(0.40, 0.48, -0.18);
        const backLeftPaw = createStubbyPaw(-0.46, -0.46, 0.14);
        const backRightPaw = createStubbyPaw(0.46, -0.46, -0.14);
        const allPaws = [frontLeftPaw, frontRightPaw, backLeftPaw, backRightPaw];

        // =========================================================================
        // 5. 3D SPRING IMPACT RING VFX
        // =========================================================================
        const impactRings = [];
        function spawn3DImpactRing(pos3D, colorHex = 0x87C7C5) {
            const ringGeo = new THREE.RingGeometry(0.28, 0.45, 32);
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

        const pig = {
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
            yaw: 0.26,
            pitch: 0,
            roll: 0,
            headYaw: 0,
            headPitch: 0,
            headRoll: 0,
            earFlap: 0,
            blinkTimer: 2.1,
            zzzTimer: 0,
            hopVariant: 0 // 0: 360 spin-hop, 1: popcorning wiggle-kick, 2: bouncy double-hop
        };

        // Cursor 3D Look-At Tracking
        const pointer = { x: 0, y: 0 };
        window.addEventListener('pointermove', (e) => {
            pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        function spawnZzzParticle() {
            const headWorld = pig.pos.clone().add(new THREE.Vector3(0.45, 1.38, 0.3));
            const screen = world3DToScreen(headWorld);
            const el = document.createElement('div');
            el.className = 'zzz-particle absolute font-black text-[#634427]';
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

        // Click Handler
        function handleButtonClick() {
            if (pig.state === STATES.ANTICIPATION || pig.state === STATES.JUMPING_TO_BTN || pig.state === STATES.HOP_ON_BTN) {
                return;
            }

            if (pig.state === STATES.IDLE_HOME) {
                pig.state = STATES.ANTICIPATION;
                pig.stateTimer = 0;
                pig.nextState = STATES.JUMPING_TO_BTN;
                setEyesSleeping(false);
                btnSubtext.textContent = 'Wheek! Here I come!';
            } else {
                // Permanently perched on button: wake up with hearts and cycle through 3 joyful tricks
                pig.state = STATES.ANTICIPATION;
                pig.stateTimer = 0;
                pig.nextState = STATES.HOP_ON_BTN;
                setEyesSleeping(false);
                spawnSparkles(pig.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), 6, true);
            }
        }

        actionBtn.addEventListener('click', handleButtonClick);
        window.addEventListener('pointerdown', (e) => {
            // Allow clicking directly on the 3D guinea pig mesh too
            const screenPig = world3DToScreen(pig.pos.clone().add(new THREE.Vector3(0, 0.85, 0)));
            const dist = Math.hypot(e.clientX - screenPig.x, e.clientY - screenPig.y);
            if (dist < 88 && e.target !== actionBtn && !actionBtn.contains(e.target) && !document.getElementById('docsDrawer').contains(e.target)) {
                handleButtonClick();
            }
        });

        // =========================================================================
        // 7. MAIN 60FPS 3D ANIMATION LOOP
        // =========================================================================
        let lastTime = performance.now();
        let doubleHopMidTriggered = false;

        function initScenePositions() {
            const { homeWorld } = getWorldTargets();
            pig.pos.copy(homeWorld);
        }

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);

            const { homeWorld, btnTopWorld } = getWorldTargets();
            if (pig.state === STATES.IDLE_HOME) {
                pig.pos.copy(homeWorld);
            } else if (pig.state === STATES.SLEEPING_ON_BTN || pig.state === STATES.SETTLING) {
                pig.pos.copy(btnTopWorld);
            }
        });

        function animate(now) {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const timeSec = now / 1000;

            const { homeWorld, btnTopWorld } = getWorldTargets();
            pig.stateTimer += dt;

            // -----------------------------------------------------------------
            // A. STATE MACHINE & 3D SPRING KINEMATICS
            // -----------------------------------------------------------------
            switch (pig.state) {
                case STATES.IDLE_HOME: {
                    pig.pos.lerp(homeWorld, 10 * dt);
                    const breath = Math.sin(timeSec * 3.2);
                    pig.targetScaleX = 1 + breath * 0.025;
                    pig.targetScaleY = 1 - breath * 0.025;

                    // Smooth 3D head & body cursor tracking + ear twitch
                    pig.yaw += ((0.26 + pointer.x * 0.25) - pig.yaw) * 6 * dt;
                    pig.pitch += (0 - pig.pitch) * 8 * dt;
                    pig.roll += (0 - pig.roll) * 8 * dt;
                    pig.headYaw += ((pointer.x * 0.36) - pig.headYaw) * 8 * dt;
                    pig.headPitch += ((-pointer.y * 0.22) - pig.headPitch) * 8 * dt;
                    pig.headRoll = Math.sin(timeSec * 1.9) * 0.055;
                    pig.earFlap = Math.sin(timeSec * 4.2) * 0.08 + Math.pow(Math.max(0, Math.sin(timeSec * 1.7)), 12) * 0.16;

                    // Automatic blinking
                    pig.blinkTimer -= dt;
                    if (pig.blinkTimer <= 0) {
                        setEyesSleeping(true);
                        setTimeout(() => {
                            if (pig.state === STATES.IDLE_HOME) setEyesSleeping(false);
                        }, 130);
                        pig.blinkTimer = 2.2 + Math.random() * 2.4;
                    }
                    break;
                }

                case STATES.ANTICIPATION: {
                    const dur = 0.14;
                    const t = Math.min(pig.stateTimer / dur, 1);
                    const ease = Math.sin(t * Math.PI * 0.5);

                    pig.targetScaleX = 1 + 0.25 * ease;
                    pig.targetScaleY = 1 - 0.25 * ease;
                    pig.headPitch = 0.16 * ease;
                    pig.earFlap = -0.24 * ease;

                    if (pig.nextState === STATES.HOP_ON_BTN) {
                        btnSpring.vy += 110 * dt;
                    }

                    if (t >= 1) {
                        pig.state = pig.nextState;
                        pig.stateTimer = 0;
                        pig.startPos.copy(pig.pos);
                        doubleHopMidTriggered = false;

                        if (pig.state === STATES.JUMPING_TO_BTN) {
                            pig.targetPos.copy(btnTopWorld);
                            pig.jumpDuration = 0.58;
                            pig.jumpArcHeight = 2.35;
                            audio.playWheek(1.0);
                            spawn3DImpactRing(pig.startPos, 0x87C7C5);
                            spawnSparkles(pig.startPos, 5, false);
                        } else if (pig.state === STATES.HOP_ON_BTN) {
                            pig.targetPos.copy(btnTopWorld);
                            pig.jumpDuration = pig.hopVariant === 2 ? 0.66 : 0.54;
                            pig.jumpArcHeight = pig.hopVariant === 2 ? 1.35 : 1.70;
                            btnSpring.vy = 210;
                            audio.playWheek(1.08 + pig.hopVariant * 0.06);
                            spawn3DImpactRing(pig.startPos, 0xF2A134);
                        }
                    }
                    break;
                }

                case STATES.JUMPING_TO_BTN: {
                    pig.targetPos.copy(btnTopWorld);
                    const t = Math.min(pig.stateTimer / pig.jumpDuration, 1);

                    // Parabolic 3D trajectory onto button
                    pig.pos.lerpVectors(pig.startPos, pig.targetPos, t);
                    pig.pos.y += 4 * pig.jumpArcHeight * t * (1 - t);

                    // Velocity squash & stretch
                    const speedFactor = Math.abs(1 - 2 * t);
                    pig.targetScaleX = 1 - 0.17 * speedFactor + 0.05 * (1 - speedFactor);
                    pig.targetScaleY = 1 + 0.23 * speedFactor - 0.04 * (1 - speedFactor);

                    // Dynamic aerial pitch, turn toward camera, ear flap & paw kicks
                    pig.pitch = (1 - 2 * t) * -0.32;
                    pig.yaw = (1 - t) * 0.48 + t * -0.14;
                    pig.headPitch = (1 - 2 * t) * 0.20;
                    pig.earFlap = Math.sin(t * Math.PI * 3) * 0.36;

                    allPaws.forEach((paw, i) => {
                        paw.rotation.x = Math.sin(t * Math.PI * 5 + i * 1.4) * 0.48;
                    });

                    if (t >= 1) {
                        pig.pos.copy(pig.targetPos);
                        pig.pitch = 0;
                        pig.roll = 0;
                        pig.scaleX = 1.32;
                        pig.scaleY = 0.72;
                        allPaws.forEach(paw => { paw.rotation.x = 0; });

                        btnSpring.vy = 295; // Spring button compression!
                        audio.playLand();
                        spawn3DImpactRing(pig.pos, 0x87C7C5);
                        spawnSparkles(pig.pos, 7, false);

                        pig.state = STATES.SETTLING;
                        pig.stateTimer = 0;
                    }
                    break;
                }

                case STATES.HOP_ON_BTN: {
                    // Permanently perched on button: 3 alternating joyful tricks
                    pig.targetPos.copy(btnTopWorld);
                    const t = Math.min(pig.stateTimer / pig.jumpDuration, 1);

                    pig.pos.copy(btnTopWorld);

                    if (pig.hopVariant === 0) {
                        // Trick 1: Celebratory 360-degree spin-hop
                        pig.pos.y += 4 * pig.jumpArcHeight * t * (1 - t);
                        const speedFactor = Math.abs(1 - 2 * t);
                        pig.targetScaleX = 1 - 0.16 * speedFactor;
                        pig.targetScaleY = 1 + 0.22 * speedFactor;
                        pig.yaw = -0.14 + t * Math.PI * 2;
                        pig.roll = Math.sin(t * Math.PI) * 0.18;
                        pig.earFlap = Math.sin(t * Math.PI * 3) * 0.34;
                    } else if (pig.hopVariant === 1) {
                        // Trick 2: Classic guinea pig "popcorning" wiggle-kick jump
                        pig.pos.y += 4 * (pig.jumpArcHeight * 1.05) * t * (1 - t);
                        const speedFactor = Math.abs(1 - 2 * t);
                        pig.targetScaleX = 1 - 0.15 * speedFactor;
                        pig.targetScaleY = 1 + 0.20 * speedFactor;
                        pig.yaw = -0.14 + Math.sin(t * Math.PI * 3) * 0.42;
                        pig.roll = Math.sin(t * Math.PI * 3) * 0.32;
                        pig.pitch = Math.sin(t * Math.PI * 2) * -0.24;
                        pig.earFlap = Math.sin(t * Math.PI * 5) * 0.42;
                    } else {
                        // Trick 3: Bouncy double-hop right on top of the button
                        const subT = (t * 2) % 1;
                        const hopHeight = t < 0.5 ? 1.15 : 1.55;
                        pig.pos.y += 4 * hopHeight * subT * (1 - subT);
                        const speedFactor = Math.abs(1 - 2 * subT);
                        pig.targetScaleX = 1 - 0.15 * speedFactor;
                        pig.targetScaleY = 1 + 0.20 * speedFactor;
                        pig.yaw = -0.14 + Math.sin(t * Math.PI * 2) * 0.26;
                        pig.roll = Math.sin(t * Math.PI * 2) * 0.16;
                        pig.earFlap = Math.sin(subT * Math.PI * 2) * 0.36;

                        if (t >= 0.5 && !doubleHopMidTriggered) {
                            doubleHopMidTriggered = true;
                            btnSpring.vy = 200;
                            audio.playLand();
                            spawn3DImpactRing(btnTopWorld, 0x87C7C5);
                        }
                    }

                    allPaws.forEach((paw, i) => {
                        paw.rotation.x = Math.sin(t * Math.PI * 6 + i * 1.5) * 0.52;
                    });

                    if (t >= 1) {
                        pig.pos.copy(btnTopWorld);
                        pig.yaw = -0.14;
                        pig.roll = 0;
                        pig.pitch = 0;
                        pig.scaleX = 1.28;
                        pig.scaleY = 0.74;
                        allPaws.forEach(paw => { paw.rotation.x = 0; });

                        // Cycle to next trick for subsequent clicks
                        pig.hopVariant = (pig.hopVariant + 1) % 3;

                        btnSpring.vy = 265;
                        audio.playLand();
                        spawn3DImpactRing(pig.pos, 0xF2A134);
                        spawnSparkles(pig.pos, 6, true);

                        pig.state = STATES.SETTLING;
                        pig.stateTimer = 0;
                    }
                    break;
                }

                case STATES.SETTLING: {
                    pig.pos.copy(btnTopWorld);
                    const t = Math.min(pig.stateTimer / 0.34, 1);
                    pig.targetScaleX = 1.07;
                    pig.targetScaleY = 0.91;
                    pig.headPitch = 0.20 * t;
                    pig.headRoll = -0.10 * t;
                    pig.earFlap = 0.08 * t;

                    if (t >= 1) {
                        pig.state = STATES.SLEEPING_ON_BTN;
                        pig.stateTimer = 0;
                        pig.zzzTimer = 0.15;
                        setEyesSleeping(true);
                        audio.playSleepChime();

                        btnBadge.textContent = 'COZY NAP...';
                        btnSubtext.textContent = 'Tap for a popcorn hop!';
                        statusCaption.innerHTML = `Curled up napping on top of the <span class="underline decoration-[#87C7C5] decoration-2">GUINEA PIG</span> button! Click again for a joyful hop!`;
                    }
                    break;
                }

                case STATES.SLEEPING_ON_BTN: {
                    pig.pos.copy(btnTopWorld);

                    // Cozy deep nap breathing + subtle cursor awareness
                    const breath = Math.sin(timeSec * 2.4);
                    pig.targetScaleX = 1.08 + breath * 0.035;
                    pig.targetScaleY = 0.90 - breath * 0.030;
                    pig.headPitch = 0.22 + breath * 0.03;
                    pig.headRoll = -0.11 + Math.sin(timeSec * 1.2) * 0.03;
                    pig.headYaw += ((pointer.x * 0.12) - pig.headYaw) * 4 * dt;
                    pig.earFlap = Math.sin(timeSec * 1.8) * 0.05;

                    pig.zzzTimer -= dt;
                    if (pig.zzzTimer <= 0) {
                        spawnZzzParticle();
                        pig.zzzTimer = 1.3;
                    }
                    break;
                }
            }

            // -----------------------------------------------------------------
            // B. SPRING PHYSICS FOR SQUASH/STRETCH & TACTILE BUTTON
            // -----------------------------------------------------------------
            const stiffness = 240;
            const damping = 15;
            pig.velScaleX = (pig.velScaleX + (pig.targetScaleX - pig.scaleX) * stiffness * dt) * Math.exp(-damping * dt);
            pig.velScaleY = (pig.velScaleY + (pig.targetScaleY - pig.scaleY) * stiffness * dt) * Math.exp(-damping * dt);
            pig.scaleX += pig.velScaleX * dt;
            pig.scaleY += pig.velScaleY * dt;
            pig.scaleZ = 1 + (pig.scaleX - 1) * 0.65;

            btnSpring.vy = (btnSpring.vy - btnSpring.y * 280 * dt) * Math.exp(-14 * dt);
            btnSpring.y += btnSpring.vy * dt;
            const btnSquash = Math.max(-0.07, Math.min(0.11, btnSpring.y * 0.0055));
            actionBtn.style.transform = `translateY(${btnSpring.y.toFixed(2)}px) scale(${(1 + btnSquash).toFixed(3)}, ${(1 - btnSquash).toFixed(3)})`;

            // -----------------------------------------------------------------
            // C. APPLY 3D TRANSFORMS TO RIG & RENDER
            // -----------------------------------------------------------------
            pigRoot.position.copy(pig.pos);
            pigRoot.rotation.set(pig.pitch, pig.yaw, pig.roll);
            pigRoot.scale.set(pig.scaleX, pig.scaleY, pig.scaleZ);

            headPivot.rotation.set(pig.headPitch, pig.headYaw, pig.headRoll);
            leftEarPivot.rotation.z = pig.earFlap;
            rightEarPivot.rotation.z = -pig.earFlap;
            flowerCrownGroup.rotation.z = pig.earFlap * 0.25;

            // Ground / Button Surface Shadow
            const surfaceY = (pig.state === STATES.IDLE_HOME || (pig.state === STATES.ANTICIPATION && pig.nextState === STATES.JUMPING_TO_BTN))
                ? homeWorld.y
                : btnTopWorld.y;
            const heightAbove = Math.max(0, pig.pos.y - surfaceY);
            const shadowScale = Math.max(0.35, 1 - heightAbove / 3.2);
            pigShadowMesh.position.set(pig.pos.x, surfaceY + 0.02, pig.pos.z);
            pigShadowMesh.scale.setScalar(shadowScale);
            shadowMat.opacity = 0.24 * shadowScale;

            // Update 3D Spring Impact Rings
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

        function startApp() {
            initScenePositions();
            lastTime = performance.now();
            requestAnimationFrame(animate);
        }

        if (document.readyState === 'complete') {
            startApp();
        } else {
            window.addEventListener('load', startApp);
        }