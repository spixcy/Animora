/* ==========================================================================
       1. PROCEDURAL WEB AUDIO API ENGINE (ZERO EXTERNAL FILES)
       ========================================================================== */
    class BunnyAudioEngine {
      constructor() {
        this.ctx = null;
        this.enabled = true;
      }

      init() {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      }

      playSwitchClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(210, now + 0.042);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.052);
      }

      /* Cozy springy boing on hop launch */
      playBoing(pitchBoost = 0) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220 + pitchBoost, now);
        osc.frequency.exponentialRampToValueAtTime(480 + pitchBoost * 1.4, now + 0.14);
        osc.frequency.exponentialRampToValueAtTime(340 + pitchBoost, now + 0.22);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      }

      /* Soft grassy paw thump on landing */
      playGrassThump() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.075);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.09);

        // Soft grass rustle
        const bufSize = Math.floor(this.ctx.sampleRate * 0.06);
        const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buf;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1400;
        filter.Q.value = 1.2;
        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.045, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.ctx.destination);
        noise.start(now);
      }

      /* Playful binky chirp */
      playBinkyChirp() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(560, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.07);
        osc.frequency.exponentialRampToValueAtTime(740, now + 0.14);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
      }

      /* Bright kalimba wake-up chime */
      playWakeChime() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.02;
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.065;
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.065, t + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.3);
        });
      }

      /* Warm music-box lullaby chord on sleep */
      playSleepLullaby() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + 0.03;
        const notes = [659.25, 587.33, 523.25, 392.0];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const t = now + i * 0.09;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.06, t + 0.018);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.45);
        });
      }
    }

    /* ==========================================================================
       2. MATH HELPERS & PROCEDURAL TEXTURE FOR SLEEP 'Z' SPRITES
       ========================================================================== */
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    function createZTexture(char) {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      ctx.font = '800 44px "SF Pro Rounded", Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#e0eeff';
      ctx.shadowColor = 'rgba(126, 168, 255, 0.8)';
      ctx.shadowBlur = 10;
      ctx.fillText(char, 32, 34);
      const tex = new THREE.CanvasTexture(c);
      tex.needsUpdate = true;
      return tex;
    }

    /* ==========================================================================
       3. MAIN APPLICATION INITIALIZATION ON WINDOW LOAD
       ========================================================================== */
    window.onload = function () {
      const heroCanvas = document.getElementById('heroWebGLCanvas');
      const compactCanvas = document.getElementById('compactMirrorCanvas');
      const compactCtx = compactCanvas.getContext('2d');
      const heroToggle = document.getElementById('heroBunnyToggle');
      const compactToggle = document.getElementById('compactBunnyToggle');
      const statusPill = document.getElementById('statusPill');
      const statusText = document.getElementById('statusText');
      const previewBadge = document.getElementById('previewBadge');
      const rootStyle = document.documentElement.style;

      const audio = new BunnyAudioEngine();
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Setup high-DPI dimensions for hero WebGL and compact mirror canvas
      const HERO_W = 340;
      const HERO_H = 132;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      compactCanvas.width = Math.round(124 * dpr);
      compactCanvas.height = Math.round(48 * dpr);

      // ----------------------------------------------------------------------
      // THREE.JS SCENE, CAMERA, RENDERER & LIGHTING
      // ----------------------------------------------------------------------
      const scene = new THREE.Scene();
      const daySkyColor = new THREE.Color('#8cd3f0');
      const nightSkyColor = new THREE.Color('#0c1733');
      scene.background = daySkyColor.clone();

      const camera = new THREE.PerspectiveCamera(32, HERO_W / HERO_H, 0.1, 60);
      const baseCamPos = new THREE.Vector3(0, 1.85, 8.6);
      camera.position.copy(baseCamPos);
      camera.lookAt(0, 0.45, 0);

      const renderer = new THREE.WebGLRenderer({
        canvas: heroCanvas,
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true // Allows clean 60fps mirroring to compact preview canvas
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(HERO_W, HERO_H, false);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      // Warm Hemisphere Fill + Directional Sun/Moon Shadow Light + Soft Rim Light
      const hemiLight = new THREE.HemisphereLight('#fff8eb', '#5fa85a', 0.92);
      scene.add(hemiLight);

      const mainLight = new THREE.DirectionalLight('#fff5dd', 1.15);
      mainLight.position.set(-4.5, 7.5, 5.0);
      mainLight.castShadow = true;
      mainLight.shadow.mapSize.width = 1024;
      mainLight.shadow.mapSize.height = 1024;
      mainLight.shadow.camera.near = 1;
      mainLight.shadow.camera.far = 22;
      mainLight.shadow.camera.left = -5.5;
      mainLight.shadow.camera.right = 5.5;
      mainLight.shadow.camera.top = 3.5;
      mainLight.shadow.camera.bottom = -3.5;
      mainLight.shadow.bias = -0.001;
      scene.add(mainLight);

      const rimLight = new THREE.DirectionalLight('#bfe2ff', 0.35);
      rimLight.position.set(3.5, 3.0, -4.5);
      scene.add(rimLight);

      // ----------------------------------------------------------------------
      // SCULPTED 3D MEADOW ENVIRONMENT
      // ----------------------------------------------------------------------
      function getMeadowHeight(x, z) {
        // Gentle sunlit hill on left (-2.6), meadow dip in center (0), moonlit knoll on right (+2.6)
        const leftHill = Math.exp(-Math.pow((x + 2.6) / 1.85, 2)) * 0.34;
        const rightHill = Math.exp(-Math.pow((x - 2.6) / 1.85, 2)) * 0.34;
        const backSlope = Math.max(0, -z) * 0.14;
        return -0.68 + leftHill + rightHill + backSlope;
      }

      const groundGeo = new THREE.PlaneGeometry(14, 7.5, 48, 24);
      groundGeo.rotateX(-Math.PI / 2);
      const posAttr = groundGeo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vz = posAttr.getZ(i);
        posAttr.setY(i, getMeadowHeight(vx, vz));
      }
      groundGeo.computeVertexNormals();

      const dayGrassCol = new THREE.Color('#78c264');
      const nightGrassCol = new THREE.Color('#1a3d4c');
      const groundMat = new THREE.MeshStandardMaterial({
        color: dayGrassCol.clone(),
        roughness: 0.88,
        metalness: 0.02
      });
      const groundMesh = new THREE.Mesh(groundGeo, groundMat);
      groundMesh.receiveShadow = true;
      scene.add(groundMesh);

      // Central Mossy Stepping Stone (target for Hop #1)
      const stoneGeo = new THREE.CylinderGeometry(0.62, 0.72, 0.18, 18);
      stoneGeo.scale(1.15, 1, 0.85);
      const stoneMat = new THREE.MeshStandardMaterial({ color: '#9ba89a', roughness: 0.9 });
      const steppingStone = new THREE.Mesh(stoneGeo, stoneMat);
      steppingStone.position.set(0, getMeadowHeight(0, 0) + 0.02, 0);
      steppingStone.receiveShadow = true;
      steppingStone.castShadow = true;
      scene.add(steppingStone);

      // Cute Miniature 3D Orange Carrot peeking out of the left sunlit hill
      const carrotGroup = new THREE.Group();
      const carrotGeo = new THREE.ConeGeometry(0.16, 0.52, 14);
      carrotGeo.rotateX(Math.PI);
      const carrotMat = new THREE.MeshStandardMaterial({ color: '#f2742c', roughness: 0.65 });
      const carrotBody = new THREE.Mesh(carrotGeo, carrotMat);
      carrotBody.position.y = 0.12;
      carrotBody.castShadow = true;
      carrotGroup.add(carrotBody);

      const leafMat = new THREE.MeshStandardMaterial({ color: '#479c44', roughness: 0.7 });
      for (let i = 0; i < 3; i++) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.34, 8), leafMat);
        leaf.position.set((i - 1) * 0.06, 0.44, (i === 1 ? 0.04 : -0.03));
        leaf.rotation.z = (i - 1) * 0.36;
        leaf.castShadow = true;
        carrotGroup.add(leaf);
      }
      carrotGroup.position.set(-3.65, getMeadowHeight(-3.65, 0.35), 0.35);
      carrotGroup.rotation.z = 0.22;
      scene.add(carrotGroup);

      // Tiny Blooming 3D Daisies
      function addDaisy(x, z, scale = 1) {
        const g = new THREE.Group();
        const stem = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.025, 0.28, 6),
          new THREE.MeshStandardMaterial({ color: '#4d9646', roughness: 0.8 })
        );
        stem.position.y = 0.14;
        g.add(stem);

        const center = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 10, 10),
          new THREE.MeshStandardMaterial({ color: '#ffd54f', roughness: 0.5 })
        );
        center.position.y = 0.28;
        g.add(center);

        const petalMat = new THREE.MeshStandardMaterial({ color: '#fffdf7', roughness: 0.6 });
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2;
          const petal = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), petalMat);
          petal.scale.set(1.2, 0.5, 0.7);
          petal.position.set(Math.cos(ang) * 0.09, 0.28, Math.sin(ang) * 0.09);
          petal.rotation.y = -ang;
          g.add(petal);
        }
        g.position.set(x, getMeadowHeight(x, z) - 0.02, z);
        g.scale.setScalar(scale);
        scene.add(g);
      }
      addDaisy(-1.55, 0.55, 1.0);
      addDaisy(-3.3, -0.55, 0.9);
      addDaisy(1.45, 0.62, 0.95);
      addDaisy(3.55, -0.35, 1.05);
      addDaisy(0.55, -0.75, 0.85);

      // Drifting 3D Puffed Clouds (Day)
      const cloudsGroup = new THREE.Group();
      const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, transparent: true, opacity: 0.95 });
      function makeCloud(x, y, z, s) {
        const c = new THREE.Group();
        const puffs = [
          [0, 0, 0, 0.42], [-0.36, -0.06, 0.05, 0.32], [0.38, -0.05, -0.04, 0.34], [0.12, 0.14, 0, 0.3]
        ];
        puffs.forEach(([px, py, pz, r]) => {
          const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), cloudMat);
          m.position.set(px, py, pz);
          c.add(m);
        });
        c.position.set(x, y, z);
        c.scale.setScalar(s);
        return c;
      }
      const cloud1 = makeCloud(-0.8, 1.78, -2.5, 0.95);
      const cloud2 = makeCloud(2.3, 1.55, -2.9, 0.78);
      cloudsGroup.add(cloud1, cloud2);
      scene.add(cloudsGroup);

      // Glowing 3D Golden Sun (Day, Left)
      const sunMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 20, 20),
        new THREE.MeshBasicMaterial({ color: '#ffe173' })
      );
      sunMesh.position.set(-2.9, 1.65, -2.8);
      scene.add(sunMesh);

      // Sculpted 3D Crescent Moon (Night, Right)
      const moonGroup = new THREE.Group();
      const moonShape = new THREE.Shape();
      moonShape.absarc(0, 0, 0.44, 0.35, Math.PI * 2 - 0.35, false);
      moonShape.absarc(0.18, 0.06, 0.36, Math.PI * 2 - 0.55, 0.55, true);
      const moonGeo = new THREE.ExtrudeGeometry(moonShape, {
        depth: 0.12,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 4
      });
      moonGeo.center();
      const moonMat = new THREE.MeshBasicMaterial({ color: '#fff3c4' });
      const moonMesh = new THREE.Mesh(moonGeo, moonMat);
      moonGroup.add(moonMesh);
      moonGroup.position.set(2.8, -1.6, -2.7);
      scene.add(moonGroup);

      // Twinkling 3D Stars & Floating Fireflies (Night)
      const starsGroup = new THREE.Group();
      const starMeshes = [];
      const starMat = new THREE.MeshBasicMaterial({ color: '#fff9d6', transparent: true, opacity: 0 });
      const starCoords = [
        [-2.8, 1.8, -3.2], [-1.5, 1.55, -3.0], [-0.2, 1.9, -3.1], [1.1, 1.65, -3.0], [3.6, 1.4, -3.2], [-3.7, 1.3, -3.1]
      ];
      starCoords.forEach(([sx, sy, sz], idx) => {
        const sm = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), starMat.clone());
        sm.position.set(sx, sy, sz);
        sm.userData.phase = idx * 1.1;
        starsGroup.add(sm);
        starMeshes.push(sm);
      });
      scene.add(starsGroup);

      const fireflies = [];
      const ffGeo = new THREE.SphereGeometry(0.045, 8, 8);
      for (let i = 0; i < 6; i++) {
        const ffMat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? '#fde047' : '#7dd3fc', transparent: true, opacity: 0 });
        const ff = new THREE.Mesh(ffGeo, ffMat);
        ff.userData = {
          baseX: lerp(-2.6, 2.8, i / 5),
          baseY: 0.15 + (i % 3) * 0.25,
          baseZ: -0.4 + (i % 2) * 0.8,
          phase: i * 1.4
        };
        scene.add(ff);
        fireflies.push(ff);
      }

      // ----------------------------------------------------------------------
      // SMOOTH, COHESIVE 3D CLAY-PLUSH BUNNY RIG (ZERO DISJOINTED PARTS!)
      // ----------------------------------------------------------------------
      const bunnyRoot = new THREE.Group();
      scene.add(bunnyRoot);

      // Shared Clay-Plush Materials
      const furMat = new THREE.MeshStandardMaterial({ color: '#fcf8f2', roughness: 0.72, metalness: 0.02 });
      const bellyMat = new THREE.MeshStandardMaterial({ color: '#fff5e4', roughness: 0.78, metalness: 0.01 });
      const pinkInnerMat = new THREE.MeshStandardMaterial({ color: '#ffb5c2', roughness: 0.65, metalness: 0.02 });
      const noseMat = new THREE.MeshStandardMaterial({ color: '#ff8ea3', roughness: 0.42, metalness: 0.05 });
      const eyeMat = new THREE.MeshStandardMaterial({ color: '#211714', roughness: 0.1, metalness: 0.1 });
      const catchlightMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });

      const bodyGroup = new THREE.Group();
      bunnyRoot.add(bodyGroup);

      // 1. Seamless Pear-Shaped Sculpted Torso (LatheGeometry)
      const torsoPts = [
        new THREE.Vector2(0.00, 0.00),
        new THREE.Vector2(0.32, 0.03),
        new THREE.Vector2(0.47, 0.18),
        new THREE.Vector2(0.49, 0.40),
        new THREE.Vector2(0.42, 0.64),
        new THREE.Vector2(0.32, 0.84),
        new THREE.Vector2(0.20, 0.96),
        new THREE.Vector2(0.00, 1.00)
      ];
      const torsoGeo = new THREE.LatheGeometry(torsoPts, 28);
      torsoGeo.scale(1.0, 1.0, 1.12);
      const torsoMesh = new THREE.Mesh(torsoGeo, furMat);
      torsoMesh.castShadow = true;
      torsoMesh.receiveShadow = true;
      bodyGroup.add(torsoMesh);

      // Soft Cream Belly Accent seamlessly nestled on front of torso
      const bellyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 18), bellyMat);
      bellyMesh.scale.set(0.86, 1.08, 0.62);
      bellyMesh.position.set(0, 0.44, 0.29);
      bodyGroup.add(bellyMesh);

      // 2. Fluffy Cotton Tail (Cluster of overlapping soft spheres)
      const tailGroup = new THREE.Group();
      tailGroup.position.set(0, 0.28, -0.46);
      bodyGroup.add(tailGroup);
      const tailPuffs = [
        [0, 0, 0, 0.21], [-0.08, 0.06, -0.04, 0.14], [0.08, 0.05, -0.04, 0.14], [0, -0.06, -0.06, 0.15]
      ];
      tailPuffs.forEach(([tx, ty, tz, tr]) => {
        const p = new THREE.Mesh(new THREE.SphereGeometry(tr, 14, 12), furMat);
        p.position.set(tx, ty, tz);
        p.castShadow = true;
        tailGroup.add(p);
      });

      // 3. Head Group (Seamlessly nestled into upper chest/shoulders)
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.92, 0.12);
      bodyGroup.add(headGroup);

      const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 20), furMat);
      cranium.scale.set(1.06, 0.96, 1.02);
      cranium.position.set(0, 0.14, 0);
      cranium.castShadow = true;
      cranium.receiveShadow = true;
      headGroup.add(cranium);

      // Chubby Cheeks & Soft Snout Contour
      [-1, 1].forEach((side) => {
        const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 14), furMat);
        cheek.scale.set(1.05, 0.85, 0.9);
        cheek.position.set(side * 0.21, 0.04, 0.18);
        headGroup.add(cheek);

        // Rosy Blush
        const blush = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), pinkInnerMat);
        blush.scale.set(1.15, 0.65, 0.35);
        blush.position.set(side * 0.26, 0.05, 0.28);
        headGroup.add(blush);
      });

      const snout = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 14), furMat);
      snout.scale.set(1.1, 0.82, 0.95);
      snout.position.set(0, 0.05, 0.29);
      headGroup.add(snout);

      // Cute Twitching Pink Nose
      const noseMesh = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), noseMat);
      noseMesh.scale.set(1.25, 0.85, 0.85);
      noseMesh.position.set(0, 0.09, 0.41);
      headGroup.add(noseMesh);

      // 4. Expressive 3D Eyes & Smooth 3D Eyelids
      function createEye(side) {
        const eyePivot = new THREE.Group();
        eyePivot.position.set(side * 0.175, 0.16, 0.30);

        const eyeball = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 14), eyeMat);
        eyePivot.add(eyeball);

        const catch1 = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), catchlightMat);
        catch1.position.set(-0.02, 0.024, 0.056);
        eyePivot.add(catch1);

        const catch2 = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), catchlightMat);
        catch2.position.set(0.022, -0.018, 0.058);
        eyePivot.add(catch2);

        // Smooth 3D Upper Eyelid Hemisphere (rotates down to blink/sleep)
        const lidGeo = new THREE.SphereGeometry(0.074, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56);
        const eyelid = new THREE.Mesh(lidGeo, furMat);
        eyelid.rotation.x = -Math.PI * 0.48; // Open by default
        eyePivot.add(eyelid);

        return { pivot: eyePivot, lid: eyelid };
      }
      const leftEye = createEye(-1);
      const rightEye = createEye(1);
      headGroup.add(leftEye.pivot, rightEye.pivot);

      // 5. 2-Segment Articulated Long Bunny Ears (with Spring-Damper Physics)
      function createEar(side) {
        const basePivot = new THREE.Group();
        basePivot.position.set(side * 0.16, 0.42, -0.02);

        // Lower ear segment (smooth tapered capsule/ellipsoid)
        const lowerOuter = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 14), furMat);
        lowerOuter.scale.set(0.82, 2.3, 0.55);
        lowerOuter.position.set(0, 0.22, 0);
        lowerOuter.castShadow = true;
        basePivot.add(lowerOuter);

        const lowerInner = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 12), pinkInnerMat);
        lowerInner.scale.set(0.68, 1.9, 0.3);
        lowerInner.position.set(0, 0.22, 0.044);
        basePivot.add(lowerInner);

        // Upper ear tip segment
        const tipPivot = new THREE.Group();
        tipPivot.position.set(0, 0.42, 0);
        basePivot.add(tipPivot);

        const upperOuter = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 14), furMat);
        upperOuter.scale.set(0.76, 2.1, 0.5);
        upperOuter.position.set(0, 0.18, 0);
        upperOuter.castShadow = true;
        tipPivot.add(upperOuter);

        const upperInner = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 12), pinkInnerMat);
        upperInner.scale.set(0.62, 1.75, 0.28);
        upperInner.position.set(0, 0.17, 0.038);
        tipPivot.add(upperInner);

        return {
          base: basePivot,
          tip: tipPivot,
          baseRotX: 0, baseVelX: 0,
          tipRotX: 0, tipVelX: 0
        };
      }
      const leftEar = createEar(-1);
      const rightEar = createEar(1);
      headGroup.add(leftEar.base, rightEar.base);

      // 6. Articulated 3D Hind Haunches + Long Bunny Feet & Soft Front Paws
      function createHindLeg(side) {
        const hipPivot = new THREE.Group();
        hipPivot.position.set(side * 0.27, 0.26, -0.08);

        // Plump rounded haunch anchored deeply into torso
        const haunch = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 16), furMat);
        haunch.scale.set(0.85, 1.05, 1.15);
        haunch.castShadow = true;
        hipPivot.add(haunch);

        // Long rounded bunny foot
        const foot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), furMat);
        foot.scale.set(0.88, 0.58, 1.85);
        foot.position.set(side * 0.03, -0.19, 0.14);
        foot.castShadow = true;
        hipPivot.add(foot);

        return hipPivot;
      }
      const leftHind = createHindLeg(-1);
      const rightHind = createHindLeg(1);
      bodyGroup.add(leftHind, rightHind);

      function createFrontPaw(side) {
        const shoulderPivot = new THREE.Group();
        shoulderPivot.position.set(side * 0.21, 0.54, 0.24);

        const arm = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), furMat);
        arm.scale.set(0.82, 1.45, 0.85);
        arm.position.set(0, -0.14, 0.06);
        arm.castShadow = true;
        shoulderPivot.add(arm);

        const paw = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), furMat);
        paw.scale.set(0.95, 0.65, 1.25);
        paw.position.set(0, -0.28, 0.11);
        shoulderPivot.add(paw);

        return shoulderPivot;
      }
      const leftFront = createFrontPaw(-1);
      const rightFront = createFrontPaw(1);
      bodyGroup.add(leftFront, rightFront);

      // ----------------------------------------------------------------------
      // 3D PARTICLE SYSTEM (DUST PUFFS, MEADOW PETALS & FLOATING SLEEP 'Z's)
      // ----------------------------------------------------------------------
      const particles = [];
      const dustGeo = new THREE.SphereGeometry(0.09, 10, 8);
      const petalGeo = new THREE.SphereGeometry(0.06, 8, 6);
      petalGeo.scale(1.4, 0.3, 0.9);
      const zTexBig = createZTexture('Z');
      const zTexSmall = createZTexture('z');

      function spawnHopParticles(x, y, dir, isNight) {
        for (let i = 0; i < 6; i++) {
          const isPetal = i >= 4;
          const mat = new THREE.MeshBasicMaterial({
            color: isPetal
              ? (i % 2 === 0 ? '#ffb5c2' : '#ffe173')
              : (isNight ? '#a5c4ff' : '#f5ebd6'),
            transparent: true,
            opacity: 0.88
          });
          const m = new THREE.Mesh(isPetal ? petalGeo : dustGeo, mat);
          m.position.set(x + (Math.random() - 0.5) * 0.35, y + 0.08, (Math.random() - 0.5) * 0.3);
          scene.add(m);
          particles.push({
            mesh: m,
            vx: -dir * (0.7 + Math.random() * 1.1) + (Math.random() - 0.5) * 0.5,
            vy: 0.7 + Math.random() * 1.1,
            vz: (Math.random() - 0.5) * 0.6,
            isPetal,
            life: 0,
            maxLife: 0.55 + Math.random() * 0.25
          });
        }
      }

      const sleepZs = [];
      let nextZTimer = 0.6;
      function spawnSleepZ(x, y) {
        const spMat = new THREE.SpriteMaterial({
          map: Math.random() > 0.45 ? zTexBig : zTexSmall,
          transparent: true,
          opacity: 0
        });
        const sp = new THREE.Sprite(spMat);
        sp.position.set(x + 0.15, y + 0.85, 0.35);
        sp.scale.set(0.32, 0.32, 1);
        scene.add(sp);
        sleepZs.push({ sprite: sp, life: 0, maxLife: 2.2 });
      }

      // ----------------------------------------------------------------------
      // MASTER SIMULATION STATE & INTERRUPTION-SAFE 2-HOP CHOREOGRAPHY
      // ----------------------------------------------------------------------
      const LEFT_X = -2.65;
      const RIGHT_X = 2.65;

      const sim = {
        targetNight: false,
        dayNightBlend: 0, // 0 = Day, 1 = Night
        mode: 'day',      // 'day' | 'hopping' | 'night'
        x: LEFT_X,
        y: getMeadowHeight(LEFT_X, 0),
        rotY: 0.32,       // Subtle facing toward viewer in Day Mode
        hopStartX: LEFT_X,
        hopEndX: RIGHT_X,
        hopDir: 1,
        hopProgress: 0,   // 0..1 across full 2-hop sequence
        hopDuration: 1.25,
        hop1Launched: false,
        hop1Landed: false,
        hop2Launched: false,
        hop2Landed: false,
        binkyProgress: 0,
        sleepPeek: 0,
        isHovered: false,
        isBlinking: false,
        speedMult: 1,
        tiltEnabled: true,
        soundOn: true,
        time: 0,
        pointerNDCX: 0,
        pointerNDCY: 0,
        prevY: 0,
        velY: 0,
        tailVel: 0,
        tailOffset: 0
      };

      function updateUIState() {
        document.body.classList.toggle('night', sim.targetNight);
        [heroToggle, compactToggle].forEach((btn) => {
          btn.classList.toggle('is-night', sim.targetNight);
          btn.setAttribute('aria-checked', String(sim.targetNight));
        });

        const isHopping = sim.mode === 'hopping';
        statusPill.classList.toggle('is-hopping', isHopping);
        if (isHopping) {
          statusText.textContent = sim.hopDir === 1 ? 'Hopping Right →' : 'Hopping Left ←';
        } else {
          statusText.textContent = sim.targetNight ? 'Sleeping · Night' : 'Awake · Day';
        }
        previewBadge.textContent = sim.targetNight ? 'Starlit Meadow' : 'Sunlit Meadow';
      }

      function toggleDayNight(nextNight) {
        if (sim.targetNight === nextNight && sim.mode !== 'hopping') return;
        sim.targetNight = nextNight;
        audio.playSwitchClick();

        if (prefersReducedMotion) {
          sim.mode = nextNight ? 'night' : 'day';
          sim.x = nextNight ? RIGHT_X : LEFT_X;
          sim.y = getMeadowHeight(sim.x, 0);
          sim.rotY = nextNight ? -0.35 : 0.32;
          sim.dayNightBlend = nextNight ? 1 : 0;
          updateUIState();
          if (nextNight) audio.playSleepLullaby();
          else audio.playWakeChime();
          return;
        }

        // Interruption-safe: seamlessly re-arc from live 3D position!
        sim.mode = 'hopping';
        sim.hopStartX = sim.x;
        sim.hopEndX = nextNight ? RIGHT_X : LEFT_X;
        sim.hopDir = sim.hopEndX >= sim.hopStartX ? 1 : -1;
        sim.hopProgress = 0;
        sim.hop1Launched = false;
        sim.hop1Landed = false;
        sim.hop2Launched = false;
        sim.hop2Landed = false;
        updateUIState();
      }

      function triggerBunnyHop() {
        if (sim.mode === 'hopping') return;
        if (sim.mode === 'day') {
          sim.binkyProgress = 0.001;
          audio.playBinkyChirp();
          audio.playBoing(45);
          spawnHopParticles(sim.x, sim.y, 0, false);
        } else {
          // Cute sleepy ear-wiggle & peek in Night Mode
          sim.sleepPeek = 1.0;
          audio.playBinkyChirp();
        }
      }

      // Bind Toggle, Hover & Pointer Events
      [heroToggle, compactToggle].forEach((btn) => {
        btn.addEventListener('click', () => toggleDayNight(!sim.targetNight));
        btn.addEventListener('pointerenter', () => {
          sim.isHovered = true;
          if (sim.mode === 'day' && sim.binkyProgress === 0) {
            sim.binkyProgress = 0.001;
            audio.playBinkyChirp();
          }
        });
        btn.addEventListener('pointerleave', () => {
          sim.isHovered = false;
        });
      });

      window.addEventListener('pointermove', (e) => {
        sim.pointerNDCX = (e.clientX / window.innerWidth) * 2 - 1;
        sim.pointerNDCY = -(e.clientY / window.innerHeight) * 2 + 1;
      }, { passive: true });

      // Natural randomized blinking in Day Mode
      function scheduleBlink() {
        setTimeout(() => {
          if (sim.mode === 'day') {
            sim.isBlinking = true;
            setTimeout(() => { sim.isBlinking = false; }, 130);
          }
          scheduleBlink();
        }, 2300 + Math.random() * 3200);
      }
      scheduleBlink();

      // ----------------------------------------------------------------------
      // SPRING-DAMPER EAR PHYSICS HELPER
      // ----------------------------------------------------------------------
      function stepEarSpring(ear, targetBaseX, targetTipX, dt) {
        const kBase = 95, dBase = 11.5;
        const kTip = 75, dTip = 9.5;
        const accBase = (targetBaseX - ear.baseRotX) * kBase - ear.baseVelX * dBase;
        ear.baseVelX += accBase * dt;
        ear.baseRotX += ear.baseVelX * dt;

        const accTip = (targetTipX - ear.tipRotX) * kTip - ear.tipVelX * dTip;
        ear.tipVelX += accTip * dt;
        ear.tipRotX += ear.tipVelX * dt;

        ear.base.rotation.x = ear.baseRotX;
        ear.tip.rotation.x = ear.tipRotX;
      }

      // ----------------------------------------------------------------------
      // 60FPS ANIMATION LOOP
      // ----------------------------------------------------------------------
      let lastTs = performance.now();
      function animate(now) {
        requestAnimationFrame(animate);
        const rawDt = Math.min((now - lastTs) / 1000, 0.045);
        lastTs = now;
        const dt = rawDt / sim.speedMult;
        sim.time += dt;

        // 1. Smooth Day <-> Night Environment Blend
        const targetBlend = sim.targetNight ? 1 : 0;
        sim.dayNightBlend += (targetBlend - sim.dayNightBlend) * Math.min(1, dt * 3.2);
        const b = sim.dayNightBlend;

        scene.background.lerpColors(daySkyColor, nightSkyColor, b);
        groundMat.color.lerpColors(dayGrassCol, nightGrassCol, b);
        hemiLight.intensity = lerp(0.95, 0.42, b);
        hemiLight.color.setHex(b > 0.5 ? 0x8bb8ff : 0xfff8eb);
        mainLight.intensity = lerp(1.18, 0.65, b);
        mainLight.position.set(lerp(-4.5, 4.2, b), lerp(7.5, 6.2, b), 5.0);

        // Sun sets, Moon rises, Clouds fade, Stars & Fireflies glow
        sunMesh.position.y = lerp(1.65, -1.6, b);
        moonGroup.position.y = lerp(-1.6, 1.55, b);
        moonGroup.rotation.z = lerp(-0.5, 0.12, b);
        cloudMat.opacity = (1 - b) * 0.92;
        cloud1.position.x = -0.8 + Math.sin(sim.time * 0.35) * 0.35;
        cloud2.position.x = 2.3 + Math.cos(sim.time * 0.28) * 0.35;

        starMeshes.forEach((sm) => {
          sm.material.opacity = b * (0.45 + 0.55 * Math.sin(sim.time * 2.6 + sm.userData.phase));
          sm.rotation.y += dt * 0.8;
        });
        fireflies.forEach((ff) => {
          const ud = ff.userData;
          ff.position.set(
            ud.baseX + Math.sin(sim.time * 1.1 + ud.phase) * 0.25,
            ud.baseY + Math.cos(sim.time * 1.4 + ud.phase) * 0.16,
            ud.baseZ
          );
          ff.material.opacity = b * (0.35 + 0.65 * Math.abs(Math.sin(sim.time * 2.2 + ud.phase)));
        });

        // 2. Interactive 3D Camera Parallax
        const targetCamX = sim.tiltEnabled ? sim.pointerNDCX * 0.72 : 0;
        const targetCamY = baseCamPos.y + (sim.tiltEnabled ? sim.pointerNDCY * 0.32 : 0);
        camera.position.x += (targetCamX - camera.position.x) * Math.min(1, rawDt * 6);
        camera.position.y += (targetCamY - camera.position.y) * Math.min(1, rawDt * 6);
        camera.lookAt(0, 0.42, 0);

        // 3. Bunny Pose & 2-Hop Choreography
        let sx = 1, sy = 1, sz = 1;
        let bodyPitch = 0;
        let hindKick = 0;
        let frontReach = 0;
        let loafAmt = 0;
        let targetEarBaseL = -0.1, targetEarTipL = 0.08;
        let targetEarBaseR = -0.1, targetEarTipR = 0.08;
        let targetHeadYaw = 0, targetHeadPitch = 0;

        if (sim.mode === 'hopping') {
          sim.hopProgress += dt / sim.hopDuration;
          const p = clamp(sim.hopProgress, 0, 1);
          const midX = (sim.hopStartX + sim.hopEndX) * 0.5;
          const travelYaw = sim.hopDir === 1 ? Math.PI * 0.5 : -Math.PI * 0.5;
          sim.rotY += (travelYaw - sim.rotY) * Math.min(1, dt * 14);

          if (p < 0.10) {
            // Elastic anticipation crouch
            const k = Math.sin((p / 0.10) * Math.PI * 0.5);
            sx = 1 + k * 0.14; sy = 1 - k * 0.22; sz = 1 + k * 0.14;
            bodyPitch = 0.16 * k;
            sim.y = getMeadowHeight(sim.x, 0);
          } else if (p < 0.46) {
            // Hop #1 arc to central stepping stone
            if (!sim.hop1Launched) {
              sim.hop1Launched = true;
              audio.playBoing(0);
              spawnHopParticles(sim.x, sim.y, sim.hopDir, sim.targetNight);
            }
            const t1 = (p - 0.10) / 0.36;
            sim.x = lerp(sim.hopStartX, midX, easeInOut(t1));
            const arc = Math.sin(t1 * Math.PI);
            sim.y = getMeadowHeight(sim.x, 0) + arc * 1.15;
            sy = 1 + arc * 0.16; sx = 1 - arc * 0.08; sz = 1 - arc * 0.08;
            bodyPitch = lerp(-0.32, 0.28, t1);
            hindKick = Math.sin(t1 * Math.PI) * 1.05;
            frontReach = Math.sin(t1 * Math.PI) * 0.85;
          } else if (p < 0.56) {
            // Quick elastic rebound crouch on stepping stone
            if (!sim.hop1Landed) {
              sim.hop1Landed = true;
              audio.playGrassThump();
              spawnHopParticles(sim.x, sim.y, sim.hopDir, sim.targetNight);
            }
            const k = Math.sin(((p - 0.46) / 0.10) * Math.PI);
            sim.x = midX;
            sim.y = getMeadowHeight(midX, 0);
            sx = 1 + k * 0.18; sy = 1 - k * 0.24; sz = 1 + k * 0.18;
            bodyPitch = 0.12 * k;
          } else if (p < 0.92) {
            // Hop #2 higher bounding arc to destination hill
            if (!sim.hop2Launched) {
              sim.hop2Launched = true;
              audio.playBoing(55);
              spawnHopParticles(sim.x, sim.y, sim.hopDir, sim.targetNight);
            }
            const t2 = (p - 0.56) / 0.36;
            sim.x = lerp(midX, sim.hopEndX, easeInOut(t2));
            const arc = Math.sin(t2 * Math.PI);
            sim.y = getMeadowHeight(sim.x, 0) + arc * 1.48;
            sy = 1 + arc * 0.2; sx = 1 - arc * 0.1; sz = 1 - arc * 0.1;
            bodyPitch = lerp(-0.38, 0.32, t2);
            hindKick = Math.sin(t2 * Math.PI) * 1.2;
            frontReach = Math.sin(t2 * Math.PI) * 0.95;
          } else {
            // Cushioned landing squash-and-stretch follow-through
            if (!sim.hop2Landed) {
              sim.hop2Landed = true;
              audio.playGrassThump();
              spawnHopParticles(sim.x, sim.y, sim.hopDir, sim.targetNight);
            }
            const k = Math.sin(((p - 0.92) / 0.08) * Math.PI);
            sim.x = sim.hopEndX;
            sim.y = getMeadowHeight(sim.x, 0);
            sx = 1 + k * 0.16; sy = 1 - k * 0.2; sz = 1 + k * 0.16;
          }

          if (sim.hopProgress >= 1) {
            sim.mode = sim.targetNight ? 'night' : 'day';
            sim.x = sim.targetNight ? RIGHT_X : LEFT_X;
            sim.y = getMeadowHeight(sim.x, 0);
            updateUIState();
            if (sim.targetNight) audio.playSleepLullaby();
            else audio.playWakeChime();
          }
        } else if (sim.mode === 'day') {
          // DAY MODE: Awake, alert, cursor tracking, nose twitch, mini-binky hop
          sim.x = LEFT_X;
          const groundY = getMeadowHeight(LEFT_X, 0);
          const breathe = Math.sin(sim.time * 2.6) * 0.025;
          sx = 1 + breathe * 0.5; sy = 1 - breathe; sz = 1 + breathe * 0.5;

          let binkyY = 0;
          if (sim.binkyProgress > 0) {
            sim.binkyProgress += dt / 0.46;
            if (sim.binkyProgress >= 1) {
              sim.binkyProgress = 0;
            } else {
              const arc = Math.sin(sim.binkyProgress * Math.PI);
              binkyY = arc * 0.72;
              sy = 1 + arc * 0.16;
              sx = 1 - arc * 0.08;
              hindKick = arc * 0.65;
              frontReach = arc * 0.55;
            }
          }
          sim.y = groundY + binkyY;
          sim.rotY += (0.35 - sim.rotY) * Math.min(1, dt * 8);

          // Live cursor head tracking
          targetHeadYaw = clamp(sim.pointerNDCX * 0.42, -0.45, 0.45);
          targetHeadPitch = clamp(-sim.pointerNDCY * 0.22, -0.25, 0.25);

          // Perky alert ears
          targetEarBaseL = -0.06 + Math.sin(sim.time * 2.1) * 0.04;
          targetEarBaseR = -0.10 + Math.cos(sim.time * 1.9) * 0.04;
          targetEarTipL = 0.08;
          targetEarTipR = 0.12;
        } else {
          // NIGHT MODE: Cozy sleeping bunny loaf + hover/boop peek
          sim.x = RIGHT_X;
          sim.y = getMeadowHeight(RIGHT_X, 0) - 0.05;
          sim.rotY += (-0.35 - sim.rotY) * Math.min(1, dt * 6);
          loafAmt = 1;

          const breathe = Math.sin(sim.time * 1.7) * 0.032;
          sx = 1.12 + breathe; sy = 0.84 - breathe; sz = 1.12 + breathe;

          const targetPeek = sim.isHovered ? 1 : 0;
          sim.sleepPeek += (targetPeek - sim.sleepPeek) * Math.min(1, dt * 6);
          if (!sim.isHovered && sim.sleepPeek > 0.01) {
            sim.sleepPeek = Math.max(0, sim.sleepPeek - dt * 0.9);
          }

          // Ears draped gently back, right ear perks curiously on peek!
          targetEarBaseL = -1.05;
          targetEarTipL = -0.25;
          targetEarBaseR = lerp(-1.02, -0.18, sim.sleepPeek);
          targetEarTipR = lerp(-0.22, 0.12, sim.sleepPeek);

          // Spawn floating sleep 'z Z'
          nextZTimer -= dt;
          if (nextZTimer <= 0 && sim.sleepPeek < 0.3) {
            nextZTimer = 1.1;
            spawnSleepZ(sim.x, sim.y);
          }
        }

        // Apply Bunny Root & Body Transforms
        bunnyRoot.position.set(sim.x, sim.y, 0);
        bunnyRoot.rotation.y = sim.rotY;
        bodyGroup.scale.set(sx, sy, sz);
        bodyGroup.rotation.x = bodyPitch;

        // Vertical velocity feeds into secondary ear & tail spring physics
        sim.velY = (sim.y - sim.prevY) / Math.max(dt, 0.001);
        sim.prevY = sim.y;
        const earDrag = clamp(-sim.velY * 0.14, -0.75, 0.75);

        stepEarSpring(leftEar, targetEarBaseL + earDrag, targetEarTipL + earDrag * 0.7, dt);
        stepEarSpring(rightEar, targetEarBaseR + earDrag, targetEarTipR + earDrag * 0.7, dt);
        leftEar.base.rotation.z = 0.18;
        rightEar.base.rotation.z = -0.18;

        // Secondary spring bounce on cotton tail
        const tailAcc = (-sim.velY * 0.04 - sim.tailOffset) * 120 - sim.tailVel * 12;
        sim.tailVel += tailAcc * dt;
        sim.tailOffset += sim.tailVel * dt;
        tailGroup.position.y = 0.28 + clamp(sim.tailOffset, -0.12, 0.12);

        // Smooth Head & Rapid Nose Micro-Twitch
        headGroup.rotation.y += (targetHeadYaw - headGroup.rotation.y) * Math.min(1, dt * 10);
        headGroup.rotation.x += (targetHeadPitch - headGroup.rotation.x) * Math.min(1, dt * 10);
        headGroup.position.y = lerp(0.92, 0.78, loafAmt);
        const noseTwitch = sim.mode === 'day' ? Math.sin(sim.time * 24) * 0.012 : 0;
        noseMesh.position.y = 0.09 + noseTwitch;

        // Smooth 3D Eyelids (Blink in Day, Closed in Night, Right Eye Peeks on Hover!)
        const lidOpen = -Math.PI * 0.48;
        const lidClosed = 0.06;
        const leftLidTarget = (sim.mode === 'night' || sim.isBlinking) ? lidClosed : lidOpen;
        const rightLidTarget = sim.mode === 'night'
          ? lerp(lidClosed, lidOpen, sim.sleepPeek)
          : (sim.isBlinking ? lidClosed : lidOpen);
        leftEye.lid.rotation.x += (leftLidTarget - leftEye.lid.rotation.x) * Math.min(1, dt * 18);
        rightEye.lid.rotation.x += (rightLidTarget - rightEye.lid.rotation.x) * Math.min(1, dt * 18);

        // Articulated Hind & Front Limbs
        leftHind.rotation.x = hindKick;
        rightHind.rotation.x = hindKick;
        leftFront.rotation.x = -frontReach + loafAmt * 0.35;
        rightFront.rotation.x = -frontReach + loafAmt * 0.35;

        // 4. Update 3D Dust / Petal Particles & Sleep Zs
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            scene.remove(p.mesh);
            p.mesh.material.dispose();
            particles.splice(i, 1);
            continue;
          }
          const t = p.life / p.maxLife;
          p.mesh.position.x += p.vx * dt;
          p.mesh.position.y += p.vy * dt;
          p.mesh.position.z += p.vz * dt;
          p.vy -= 2.4 * dt;
          if (p.isPetal) p.mesh.rotation.z += 6 * dt;
          p.mesh.material.opacity = (1 - t) * 0.85;
          p.mesh.scale.setScalar(1 - t * 0.4);
        }

        for (let i = sleepZs.length - 1; i >= 0; i--) {
          const z = sleepZs[i];
          z.life += dt;
          if (z.life >= z.maxLife || sim.mode !== 'night') {
            scene.remove(z.sprite);
            z.sprite.material.dispose();
            sleepZs.splice(i, 1);
            continue;
          }
          const t = z.life / z.maxLife;
          z.sprite.position.y += 0.42 * dt;
          z.sprite.position.x += Math.sin(t * Math.PI * 2) * 0.14 * dt;
          z.sprite.material.opacity = Math.sin(t * Math.PI) * 0.9;
        }

        // 5. Render Hero 3D Scene & Mirror Synchronously to Compact Preview Canvas
        renderer.render(scene, camera);
        compactCtx.clearRect(0, 0, compactCanvas.width, compactCanvas.height);
        compactCtx.drawImage(heroCanvas, 0, 0, compactCanvas.width, compactCanvas.height);
      }
      requestAnimationFrame(animate);

      // ----------------------------------------------------------------------
      // CONTROL BAR & MEADOW STUDIO SETTINGS INTERACTIONS
      // ----------------------------------------------------------------------
      const btnSound = document.getElementById('btnSound');
      const labelSound = document.getElementById('labelSound');
      const iconSound = document.getElementById('iconSound');
      const switchAudio = document.getElementById('switchAudio');
      const btnTilt = document.getElementById('btnTilt');
      const switchTilt = document.getElementById('switchTilt');

      function syncAudio(nextOn) {
        sim.soundOn = nextOn;
        audio.enabled = nextOn;
        btnSound.classList.toggle('is-active', nextOn);
        btnSound.setAttribute('aria-pressed', String(nextOn));
        switchAudio.setAttribute('aria-checked', String(nextOn));
        labelSound.textContent = nextOn ? 'Sound ON' : 'Sound OFF';
        iconSound.innerHTML = nextOn
          ? `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>`
          : `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
      }

      function syncTilt(nextOn) {
        sim.tiltEnabled = nextOn;
        btnTilt.classList.toggle('is-active', nextOn);
        btnTilt.setAttribute('aria-pressed', String(nextOn));
        btnTilt.textContent = nextOn ? '3D Tilt ON' : '3D Tilt OFF';
        switchTilt.setAttribute('aria-checked', String(nextOn));
      }

      btnSound.addEventListener('click', () => syncAudio(!sim.soundOn));
      switchAudio.addEventListener('click', () => syncAudio(!sim.soundOn));
      btnTilt.addEventListener('click', () => syncTilt(!sim.tiltEnabled));
      switchTilt.addEventListener('click', () => syncTilt(!sim.tiltEnabled));
      document.getElementById('btnBunnyHop').addEventListener('click', triggerBunnyHop);

      const speedBtns = document.querySelectorAll('[data-speed]');
      speedBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const mult = parseFloat(btn.dataset.speed);
          sim.speedMult = mult;
          rootStyle.setProperty('--dur-mult', mult);
          speedBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        });
      });

      const sizeBtns = document.querySelectorAll('[data-size]');
      sizeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const scale = parseFloat(btn.dataset.size);
          rootStyle.setProperty('--toggle-scale', scale);
          sizeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        });
      });
    };