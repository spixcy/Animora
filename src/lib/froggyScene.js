import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function mountFroggyScene(stage, callbacks = {}) {
    /* =========================================================================
       FROGGY PUDDLE STORE — INTERACTIVE 3D STORYBOOK DIORAMA
       -------------------------------------------------------------------------
       Scene Graph Hierarchy:
         Scene
         └── Diorama_Parallax_Group (smooth damped mouse tilt)
             └── Diorama_Float_Group (Store_Idle vertical float & micro-tilt)
                 ├── Diorama_Base (island mound, puddles, ripples, lily pads, stepping stones)
                 ├── Storefront_Group (deck, posts, walls, window, counter, shelves, roof)
                 │   ├── Awning_Group (9 individually pivoted scalloped slats)
                 │   └── Sign_Group (thick rounded signboard + storefront pennant strip)
                 ├── Merchandise_Group (jars, mini books, boxes, pots, scrolls, plushies, crate, cafe table)
                 ├── Decor_Group (pivoted lanterns, tote bag, bell, hanging ivy, potted plants, daisies, mushrooms)
                 ├── Frog_Reader_Rig (hierarchical skeletal armature + Prop_OpenBook)
                 └── Frog_Shopkeeper_Rig (hierarchical skeletal armature + Prop_MerchItem)
       ========================================================================= */

    // Cozy Color Palette Tokens
    const PALETTE = {
      sageDark: 0x4e8550,
      sageMid: 0x6fa86b,
      sageLight: 0x8ec47a,
      frogGreen: 0x8fc36a,
      frogGreenDark: 0x6ea252,
      creamLight: 0xfdf6e3,
      creamWarm: 0xf3e6c8,
      butterYellow: 0xf6d57a,
      butterLight: 0xfbe7a2,
      woodLight: 0xc79664,
      woodMid: 0xa67449,
      woodDark: 0x7d5232,
      outlineInk: 0x422c1d,
      puddleBlue: 0x8fd3e8,
      puddleDeep: 0x69bad4,
      blushPink: 0xf4978e,
      lotusPink: 0xf8c6c8,
      terracotta: 0xc87a56,
      honeyAmber: 0xe8a440,
      berryCoral: 0xd97468,
      skySlate: 0x7ca7b8
    };

    // Animation & Inspector State
    const appState = {
      clips: {
        Store_Idle: true,
        Frog_Reader_Idle: true,
        Frog_Shopkeeper_Idle: true
      },
      clipTime: {
        Store_Idle: 0,
        Frog_Reader_Idle: 0,
        Frog_Shopkeeper_Idle: 0
      },
      readerMode: 'read',       // 'read' | 'pageturn' | 'bounce'
      shopkeeperMode: 'tidy',   // 'tidy' | 'wave' | 'dance'
      showRigOverlay: false,
      bgMode: 'hero',
      mouseNDC: new THREE.Vector2(0, 0),
      smoothMouse: new THREE.Vector2(0, 0),
      cameraTransition: null
    };

    // Camera QA Preset Definitions (positions & look-at targets)
    const CAMERA_PRESETS = {
      hero: {
        pos: new THREE.Vector3(0.45, 2.35, 8.65),
        target: new THREE.Vector3(0.0, 1.28, 0.05)
      },
      front: {
        pos: new THREE.Vector3(0.0, 1.85, 7.85),
        target: new THREE.Vector3(0.0, 1.25, 0.0)
      },
      threeQuarter: {
        pos: new THREE.Vector3(4.95, 2.95, 6.25),
        target: new THREE.Vector3(0.0, 1.15, -0.1)
      },
      left: {
        pos: new THREE.Vector3(-6.9, 2.15, 1.85),
        target: new THREE.Vector3(-0.2, 1.15, -0.25)
      },
      right: {
        pos: new THREE.Vector3(6.9, 2.15, 1.85),
        target: new THREE.Vector3(0.2, 1.15, -0.25)
      },
      reader: {
        pos: new THREE.Vector3(-1.35, 1.28, 3.35),
        target: new THREE.Vector3(-0.82, 0.72, 0.92)
      },
      shopkeeper: {
        pos: new THREE.Vector3(1.55, 1.48, 3.25),
        target: new THREE.Vector3(0.98, 0.78, 0.62)
      }
    };

    // References populated during initialization
    let renderer, scene, camera, controls;
    let parallaxGroup, floatGroup;
    let readerRig, shopkeeperRig;
    let propOpenBook, propMerchItem;
    let shopkeeperShelfRestPos = new THREE.Vector3();
    let awningSlats = [];
    let swingingProps = [];
    let rustlingLeaves = [];
    let rippleRings = [];
    let lanternLights = [];
    let rigOverlays = [];

    // Shared toon gradient texture & outline material
    let toonGradientMap;
    let outlineMaterial;
    const materialCache = new Map();

    // =========================================================================
    // 1. STYLIZED STORYBOOK MATERIALS & PROCEDURAL CANVAS TEXTURES
    // =========================================================================

    /**
     * Builds a smooth-stepped 3-band storybook gradient DataTexture for MeshToonMaterial.
     * Gives soft illustrated cel-shading with warm shadowed tones instead of harsh plastic speculars.
     */
    function createStorybookGradientMap() {
      const width = 4;
      const data = new Uint8Array(width * 4);
      // 4 softly stepped luminance bands for warm illustrated feel
      const tones = [148, 198, 232, 255];
      for (let i = 0; i < width; i++) {
        const v = tones[i];
        data[i * 4 + 0] = v;
        data[i * 4 + 1] = v;
        data[i * 4 + 2] = v;
        data[i * 4 + 3] = 255;
      }
      const tex = new THREE.DataTexture(data, width, 1, THREE.RGBAFormat);
      tex.minFilter = THREE.NearestFilter;
      tex.magFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
      return tex;
    }

    /**
     * Returns a cached MeshToonMaterial with our storybook 3-band gradient map.
     */
    function getToonMat(hexColor, extra = {}) {
      const key = `${hexColor}_${JSON.stringify(extra)}`;
      if (materialCache.has(key)) return materialCache.get(key);
      const mat = new THREE.MeshToonMaterial({
        color: hexColor,
        gradientMap: toonGradientMap,
        ...extra
      });
      materialCache.set(key, mat);
      return mat;
    }

    /**
     * Adds a subtle warm dark-brown inverted-hull outline mesh to a target mesh.
     * Computes bounding-box-aware per-axis scaling so outline thickness stays even on non-cubic shapes.
     */
    function addOutline(mesh, thickness = 0.022) {
      if (!mesh || !mesh.geometry) return null;
      const geo = mesh.geometry;
      if (!geo.boundingBox) geo.computeBoundingBox();
      const size = new THREE.Vector3();
      geo.boundingBox.getSize(size);

      const sx = size.x > 0.001 ? 1 + (thickness * 2) / size.x : 1.05;
      const sy = size.y > 0.001 ? 1 + (thickness * 2) / size.y : 1.05;
      const sz = size.z > 0.001 ? 1 + (thickness * 2) / size.z : 1.05;

      const outlineMesh = new THREE.Mesh(geo, outlineMaterial);
      outlineMesh.name = `${mesh.name || 'Mesh'}_Outline`;
      outlineMesh.scale.set(
        Math.min(sx, 1.24),
        Math.min(sy, 1.24),
        Math.min(sz, 1.24)
      );
      outlineMesh.castShadow = false;
      outlineMesh.receiveShadow = false;
      mesh.add(outlineMesh);
      return outlineMesh;
    }

    /**
     * Creates a rounded rectangular Shape for ExtrudeGeometry (signs, shelves, slats, books).
     */
    function createRoundedRectShape(width, height, radius) {
      const s = new THREE.Shape();
      const x = -width / 2;
      const y = -height / 2;
      const r = Math.min(radius, width / 2, height / 2);
      s.moveTo(x + r, y);
      s.lineTo(x + width - r, y);
      s.quadraticCurveTo(x + width, y, x + width, y + r);
      s.lineTo(x + width, y + height - r);
      s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
      s.lineTo(x + r, y + height);
      s.quadraticCurveTo(x, y + height, x, y + height - r);
      s.lineTo(x, y + r);
      s.quadraticCurveTo(x, y, x + r, y);
      return s;
    }

    /**
     * Procedural high-res CanvasTexture for the main "Froggy Puddle Store" wooden signboard.
     */
    function createStoreSignTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 340;
      const ctx = canvas.getContext('2d');

      // Warm cream wooden plaque fill
      ctx.fillStyle = '#f8e6bd';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle warm wood grain lines
      ctx.strokeStyle = 'rgba(166, 116, 73, 0.14)';
      ctx.lineWidth = 4;
      for (let y = 26; y < canvas.height; y += 34) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(300, y + 6, 700, y - 6, canvas.width, y);
        ctx.stroke();
      }

      // Cozy double illustrated border
      const pad = 18;
      ctx.strokeStyle = '#4e8550';
      ctx.lineWidth = 10;
      roundRectPath(ctx, pad, pad, canvas.width - pad * 2, canvas.height - pad * 2, 36);
      ctx.stroke();

      ctx.strokeStyle = '#422c1d';
      ctx.lineWidth = 5;
      roundRectPath(ctx, pad + 12, pad + 12, canvas.width - (pad + 12) * 2, canvas.height - (pad + 12) * 2, 26);
      ctx.stroke();

      // Cute frog emblem on the left side of the sign
      drawCuteFrogBadge(ctx, 138, 170, 52);

      // Cute little golden stars & waterdrop accent on the right
      drawStar(ctx, 905, 125, 22, '#f6d57a', '#422c1d');
      drawStar(ctx, 868, 220, 14, '#8fd3e8', '#422c1d');
      drawStar(ctx, 922, 208, 13, '#f6d57a', '#422c1d');

      // Playful rounded title text: "Froggy Puddle Store"
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Line 1: "Froggy Puddle"
      ctx.font = '700 84px "Fredoka", "Nunito", sans-serif';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 15;
      ctx.strokeStyle = '#422c1d';
      ctx.strokeText('Froggy Puddle', 535, 128);
      ctx.fillStyle = '#fdf6e3';
      ctx.fillText('Froggy Puddle', 535, 128);

      // Line 2: "STORE" warm cream pill banner
      ctx.fillStyle = '#6fa86b';
      roundRectPath(ctx, 365, 200, 340, 74, 34);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#422c1d';
      ctx.stroke();

      ctx.font = '700 46px "Fredoka", "Nunito", sans-serif';
      ctx.fillStyle = '#fdf6e3';
      ctx.fillText('★  STORE  ★', 535, 238);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      return tex;
    }

    /**
     * Procedural CanvasTexture for the glowing paper lantern with a smiling frog face.
     */
    function createLanternTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');

      // Warm butter-yellow lantern glow gradient
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, '#f5c762');
      grad.addColorStop(0.5, '#fff3c4');
      grad.addColorStop(1, '#f4c059');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Horizontal paper ribs
      ctx.strokeStyle = 'rgba(125, 82, 50, 0.34)';
      ctx.lineWidth = 4;
      for (let y = 32; y < canvas.height; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Cute frog face centered on front and back of the lantern
      drawCuteFrogBadge(ctx, 128, 128, 46);
      drawCuteFrogBadge(ctx, 384, 128, 46);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    /**
     * Procedural CanvasTexture for the cozy "OPEN" A-frame chalkboard sign.
     */
    function createOpenSignTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 340;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#3d5a46';
      ctx.fillRect(0, 0, 256, 340);

      // Chalk border
      ctx.strokeStyle = 'rgba(253, 246, 227, 0.55)';
      ctx.lineWidth = 6;
      roundRectPath(ctx, 16, 16, 224, 308, 16);
      ctx.stroke();

      // "OPEN" text
      ctx.fillStyle = '#fdf6e3';
      ctx.font = '700 54px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('OPEN', 128, 92);

      // Little star
      drawStar(ctx, 128, 146, 16, '#f6d57a', '#fdf6e3');

      // Cute frog chalk doodle
      drawCuteFrogBadge(ctx, 128, 242, 42);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    /**
     * Procedural CanvasTexture for the open storybook pages & green cover frog emblem.
     */
    function createBookCoverTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 320;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#5f8b63';
      ctx.fillRect(0, 0, 256, 320);

      ctx.strokeStyle = '#f3e6c8';
      ctx.lineWidth = 8;
      roundRectPath(ctx, 20, 20, 216, 280, 14);
      ctx.stroke();

      drawCuteFrogBadge(ctx, 128, 155, 52);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function createBookPageTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 320;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#fdf6e3';
      ctx.fillRect(0, 0, 256, 320);

      // Soft illustrated storybook lines + tiny lily pad sketch
      ctx.strokeStyle = 'rgba(125, 82, 50, 0.35)';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      for (let i = 0; i < 8; i++) {
        const y = 52 + i * 28;
        const endX = i === 7 ? 168 : 212;
        ctx.beginPath();
        ctx.moveTo(38, y);
        ctx.lineTo(endX, y);
        ctx.stroke();
      }
      // Small green lily pad doodle at bottom right
      ctx.fillStyle = '#8ec47a';
      ctx.beginPath();
      ctx.arc(192, 266, 22, 0.3, Math.PI * 2 - 0.3);
      ctx.lineTo(192, 266);
      ctx.closePath();
      ctx.fill();

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    // Canvas 2D drawing helpers
    function roundRectPath(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function drawCuteFrogBadge(ctx, cx, cy, r) {
      ctx.save();
      ctx.translate(cx, cy);
      // Eye bumps
      ctx.fillStyle = '#8fc36a';
      ctx.strokeStyle = '#422c1d';
      ctx.lineWidth = r * 0.13;
      [-0.55, 0.55].forEach(side => {
        ctx.beginPath();
        ctx.arc(side * r, -r * 0.52, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      // Main head oval
      ctx.beginPath();
      ctx.ellipse(0, r * 0.08, r * 0.96, r * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eyes
      ctx.fillStyle = '#422c1d';
      [-0.52, 0.52].forEach(side => {
        ctx.beginPath();
        ctx.arc(side * r, -r * 0.45, r * 0.13, 0, Math.PI * 2);
        ctx.fill();
      });

      // Rosy blush cheeks
      ctx.fillStyle = '#f4978e';
      [-0.56, 0.56].forEach(side => {
        ctx.beginPath();
        ctx.ellipse(side * r, r * 0.12, r * 0.2, r * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      // Cute 'w' smile
      ctx.strokeStyle = '#422c1d';
      ctx.lineWidth = r * 0.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.24, r * 0.06);
      ctx.quadraticCurveTo(-r * 0.12, r * 0.24, 0, r * 0.1);
      ctx.quadraticCurveTo(r * 0.12, r * 0.24, r * 0.24, r * 0.06);
      ctx.stroke();
      ctx.restore();
    }

    function drawStar(ctx, cx, cy, r, fill, stroke) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        const rad = i % 2 === 0 ? r : r * 0.42;
        const x = Math.cos(angle) * rad;
        const y = Math.sin(angle) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      ctx.restore();
    }

    // =========================================================================
    // 2. DIORAMA BASE (FLOATING ISLAND, PUDDLES, LILY PADS, LOTUS, STONES)
    // =========================================================================

    function buildDioramaBase() {
      const baseGroup = new THREE.Group();
      baseGroup.name = 'Diorama_Base';

      // Sculpted rounded floating grassy island top (Lathe profile for smooth dome & beveled lip)
      const grassPoints = [
        new THREE.Vector2(0.0, 0.02),
        new THREE.Vector2(1.4, 0.01),
        new THREE.Vector2(2.45, -0.01),
        new THREE.Vector2(2.92, -0.05),
        new THREE.Vector2(3.12, -0.15),
        new THREE.Vector2(3.04, -0.32),
        new THREE.Vector2(2.72, -0.36)
      ];
      const grassGeo = new THREE.LatheGeometry(grassPoints, 48);
      const grassMesh = new THREE.Mesh(grassGeo, getToonMat(PALETTE.sageLight));
      grassMesh.name = 'Island_Grass_Top';
      grassMesh.scale.set(1.12, 1.0, 0.92);
      grassMesh.receiveShadow = true;
      grassMesh.castShadow = true;
      baseGroup.add(grassMesh);

      // Tapered mossy earth underside so it floats like a handcrafted collectible island
      const earthPoints = [
        new THREE.Vector2(2.95, -0.24),
        new THREE.Vector2(2.74, -0.52),
        new THREE.Vector2(2.12, -0.88),
        new THREE.Vector2(1.22, -1.16),
        new THREE.Vector2(0.42, -1.28),
        new THREE.Vector2(0.0, -1.30)
      ];
      const earthGeo = new THREE.LatheGeometry(earthPoints, 24);
      // Subtle organic wobble on underside vertices
      const ePos = earthGeo.attributes.position;
      for (let i = 0; i < ePos.count; i++) {
        const vx = ePos.getX(i);
        const vy = ePos.getY(i);
        const vz = ePos.getZ(i);
        if (vy < -0.32 && vy > -1.25) {
          const angle = Math.atan2(vz, vx);
          const wobble = 1 + 0.045 * Math.sin(angle * 5) + 0.03 * Math.cos(vy * 6);
          ePos.setX(i, vx * wobble);
          ePos.setZ(i, vz * wobble);
        }
      }
      earthGeo.computeVertexNormals();
      const earthMesh = new THREE.Mesh(earthGeo, getToonMat(PALETTE.woodMid));
      earthMesh.name = 'Island_Earth_Underside';
      earthMesh.scale.set(1.08, 1.0, 0.89);
      earthMesh.castShadow = true;
      earthMesh.receiveShadow = true;
      baseGroup.add(earthMesh);

      // Rounded mossy stones tucked into the floating earth underside
      const undersideRocks = [
        { pos: [-1.55, -0.56, 1.1], r: 0.34, col: 0x8f7d6a },
        { pos: [1.65, -0.52, 1.05], r: 0.30, col: 0x9c8b78 },
        { pos: [0.15, -0.94, 1.08], r: 0.36, col: 0x867462 },
        { pos: [-1.25, -0.78, -1.15], r: 0.38, col: 0x8f7d6a },
        { pos: [1.35, -0.72, -1.05], r: 0.33, col: 0x9c8b78 }
      ];
      undersideRocks.forEach((rk, i) => {
        const rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(rk.r, 1),
          getToonMat(rk.col)
        );
        rock.name = `Underside_Rock_${i + 1}`;
        rock.position.set(...rk.pos);
        rock.scale.set(1.15, 0.78, 1.0);
        rock.rotation.set(i * 0.4, i * 0.9, 0.2);
        baseGroup.add(rock);
      });

      // Soft mossy grass rim tufts around the island edge
      const rimPositions = [
        [-2.7, -0.05, 0.45], [-2.5, -0.04, 1.3], [2.75, -0.05, 0.4],
        [2.55, -0.04, 1.25], [-1.95, -0.03, -1.85], [1.9, -0.03, -1.85]
      ];
      rimPositions.forEach((p, idx) => {
        const tuft = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 12, 10),
          getToonMat(idx % 2 === 0 ? PALETTE.sageMid : PALETTE.sageLight)
        );
        tuft.name = `Island_Moss_Tuft_${idx + 1}`;
        tuft.position.set(p[0], p[1], p[2]);
        tuft.scale.set(1.25, 0.52, 1.1);
        tuft.receiveShadow = true;
        baseGroup.add(tuft);
      });

      // Glossy Translucent 3D Puddle Pools (front-left and front-right)
      const puddleMat = new THREE.MeshPhysicalMaterial({
        color: PALETTE.puddleBlue,
        roughness: 0.14,
        metalness: 0.05,
        transmission: 0.0,
        transparent: true,
        opacity: 0.84,
        clearcoat: 0.65,
        clearcoatRoughness: 0.18
      });

      const puddleDefs = [
        { name: 'Puddle_Pool_Left', x: -2.02, z: 1.48, sx: 1.02, sz: 0.68, rot: 0.18 },
        { name: 'Puddle_Pool_Right', x: 1.98, z: 1.42, sx: 1.12, sz: 0.70, rot: -0.22 }
      ];

      puddleDefs.forEach((pd, idx) => {
        const pGroup = new THREE.Group();
        pGroup.name = pd.name;
        pGroup.position.set(pd.x, 0.012, pd.z);
        pGroup.rotation.y = pd.rot;

        // Slightly darker shallow puddle bed underneath
        const bed = new THREE.Mesh(
          new THREE.CylinderGeometry(0.95, 0.92, 0.02, 28),
          getToonMat(PALETTE.puddleDeep)
        );
        bed.scale.set(pd.sx, 1, pd.sz);
        bed.position.y = -0.008;
        bed.receiveShadow = true;
        pGroup.add(bed);

        // Glossy translucent water surface
        const water = new THREE.Mesh(
          new THREE.CylinderGeometry(0.92, 0.92, 0.024, 32),
          puddleMat
        );
        water.scale.set(pd.sx, 1, pd.sz);
        water.position.y = 0.008;
        water.receiveShadow = true;
        pGroup.add(water);

        // Soft white ripple rings on water surface
        for (let r = 0; r < 2; r++) {
          const ringGeo = new THREE.RingGeometry(0.24 + r * 0.22, 0.28 + r * 0.22, 32);
          ringGeo.rotateX(-Math.PI / 2);
          const ringMat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.55 - r * 0.2,
            depthWrite: false
          });
          const ring = new THREE.Mesh(ringGeo, ringMat);
          ring.position.set(r === 0 ? -0.18 : 0.25, 0.025, r === 0 ? 0.08 : -0.1);
          ring.userData = { baseScale: 1, phase: idx * 2.1 + r * 1.4 };
          rippleRings.push(ring);
          pGroup.add(ring);
        }

        baseGroup.add(pGroup);
      });

      // 3D Notched Lily Pads resting on puddles + tiny lotus flowers
      const lilyPads = [
        { x: -2.42, y: 0.036, z: 1.56, r: 0.28, rot: 0.6, hasLotus: true },
        { x: -1.68, y: 0.036, z: 1.72, r: 0.19, rot: 2.3, hasLotus: false },
        { x: 2.36, y: 0.036, z: 1.54, r: 0.30, rot: -1.1, hasLotus: true },
        { x: 1.55, y: 0.036, z: 1.66, r: 0.21, rot: 1.4, hasLotus: false }
      ];
      lilyPads.forEach((lp, i) => {
        const pad = createLilyPad(lp.r, lp.hasLotus);
        pad.name = `LilyPad_${i + 1}`;
        pad.position.set(lp.x, lp.y, lp.z);
        pad.rotation.y = lp.rot;
        baseGroup.add(pad);
      });

      // Rounded Stepping Stones leading to the front of the shop
      const stones = [
        { pos: [-0.28, 0.022, 1.88], scale: [0.34, 0.06, 0.24], rot: 0.2 },
        { pos: [0.22, 0.022, 2.02], scale: [0.28, 0.055, 0.21], rot: -0.3 },
        { pos: [0.76, 0.022, 1.82], scale: [0.24, 0.05, 0.19], rot: 0.5 },
        { pos: [-1.05, 0.022, 1.92], scale: [0.22, 0.05, 0.18], rot: -0.15 }
      ];
      stones.forEach((st, i) => {
        const stone = new THREE.Mesh(
          new THREE.CylinderGeometry(1, 1.08, 1, 14),
          getToonMat(i % 2 === 0 ? 0xd9cdb8 : 0xcbc0ac)
        );
        stone.name = `Stepping_Stone_${i + 1}`;
        stone.position.set(...st.pos);
        stone.scale.set(...st.scale);
        stone.rotation.y = st.rot;
        stone.receiveShadow = true;
        stone.castShadow = true;
        baseGroup.add(stone);
      });

      // A soft earth path links the stepping stones to the front of the shop.
      const pathShape = new THREE.Shape();
      pathShape.moveTo(-0.24, -1.72);
      pathShape.quadraticCurveTo(-0.42, -0.65, -0.30, 0.18);
      pathShape.quadraticCurveTo(-0.22, 0.78, -0.42, 1.46);
      pathShape.lineTo(0.20, 1.50);
      pathShape.quadraticCurveTo(0.42, 0.72, 0.34, 0.12);
      pathShape.quadraticCurveTo(0.26, -0.72, 0.42, -1.70);
      pathShape.closePath();
      const path = new THREE.Mesh(
        new THREE.ShapeGeometry(pathShape, 20),
        getToonMat(0xb88c5e)
      );
      path.name = 'Meadow_Dirt_Path';
      path.rotation.x = -Math.PI / 2;
      path.position.set(0, 0.018, 0);
      path.receiveShadow = true;
      baseGroup.add(path);

      return baseGroup;
    }

    /**
     * Creates a notched 3D lily pad with optional tiny pink/cream lotus bloom.
     */
    function createLilyPad(radius = 0.26, withLotus = false) {
      const group = new THREE.Group();
      const shape = new THREE.Shape();
      const notchAngle = 0.34;
      shape.moveTo(0, 0);
      shape.absarc(0, 0, radius, notchAngle, Math.PI * 2 - notchAngle, false);
      shape.lineTo(0, 0);

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.026,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 3
      });
      geo.rotateX(-Math.PI / 2);

      const mesh = new THREE.Mesh(geo, getToonMat(PALETTE.sageMid));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      addOutline(mesh, 0.012);
      group.add(mesh);

      if (withLotus) {
        const lotus = createLotusFlower();
        lotus.position.set(-radius * 0.22, 0.045, 0.02);
        lotus.scale.setScalar(0.85);
        group.add(lotus);
      }
      return group;
    }

    function createLotusFlower() {
      const g = new THREE.Group();
      g.name = 'Lotus_Flower';
      const petalGeo = new THREE.SphereGeometry(0.055, 10, 8);
      petalGeo.scale(0.65, 1.25, 0.42);
      for (let ring = 0; ring < 2; ring++) {
        const count = ring === 0 ? 6 : 5;
        const mat = getToonMat(ring === 0 ? PALETTE.lotusPink : PALETTE.creamLight);
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2 + ring * 0.35;
          const p = new THREE.Mesh(petalGeo, mat);
          const dist = ring === 0 ? 0.06 : 0.036;
          p.position.set(Math.cos(a) * dist, ring === 0 ? 0.025 : 0.042, Math.sin(a) * dist);
          p.rotation.y = -a + Math.PI / 2;
          p.rotation.x = ring === 0 ? 0.65 : 0.32;
          p.castShadow = true;
          g.add(p);
        }
      }
      const center = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 10, 8),
        getToonMat(PALETTE.butterYellow)
      );
      center.position.y = 0.045;
      g.add(center);
      return g;
    }

    // =========================================================================
    // 3. STOREFRONT, SHINGLED + LEAFY ROOF, AWNING & WOODEN SIGNBOARD
    // =========================================================================

    function buildStorefrontGroup() {
      const storeGroup = new THREE.Group();
      storeGroup.name = 'Storefront_Group';

      // Wooden Floor Deck (y = 0.0 to 0.11)
      const deckShape = createRoundedRectShape(3.52, 2.02, 0.16);
      const deckGeo = new THREE.ExtrudeGeometry(deckShape, {
        depth: 0.11,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 3
      });
      deckGeo.rotateX(-Math.PI / 2);
      const deckMesh = new THREE.Mesh(deckGeo, getToonMat(PALETTE.woodMid));
      deckMesh.name = 'Wooden_Deck';
      deckMesh.position.set(0, 0.01, -0.62);
      deckMesh.receiveShadow = true;
      deckMesh.castShadow = true;
      storeGroup.add(deckMesh);

      // Thick Beveled Corner Timber Posts (4 corners)
      const postGeo = new THREE.CylinderGeometry(0.105, 0.115, 2.24, 12);
      const postPositions = [
        { name: 'Post_Front_Left', x: -1.58, z: 0.24 },
        { name: 'Post_Front_Right', x: 1.58, z: 0.24 },
        { name: 'Post_Back_Left', x: -1.58, z: -1.48 },
        { name: 'Post_Back_Right', x: 1.58, z: -1.48 }
      ];
      postPositions.forEach(p => {
        const post = new THREE.Mesh(postGeo, getToonMat(PALETTE.woodLight));
        post.name = p.name;
        post.position.set(p.x, 1.16, p.z);
        post.castShadow = true;
        post.receiveShadow = true;
        addOutline(post, 0.018);
        storeGroup.add(post);
      });

      // Upper Horizontal Timber Cross-Beams
      const frontBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.095, 4.32, 12),
        getToonMat(PALETTE.woodMid)
      );
      frontBeam.name = 'Front_Roof_Pole_Beam';
      frontBeam.rotation.z = Math.PI / 2;
      frontBeam.position.set(0, 2.22, 0.26);
      frontBeam.castShadow = true;
      addOutline(frontBeam, 0.016);
      storeGroup.add(frontBeam);

      // End caps on the extended hanging poles (left & right eaves)
      [-2.16, 2.16].forEach((xPos, i) => {
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(0.115, 12, 10),
          getToonMat(PALETTE.woodDark)
        );
        cap.name = `Roof_Pole_EndCap_${i === 0 ? 'L' : 'R'}`;
        cap.position.set(xPos, 2.22, 0.26);
        cap.castShadow = true;
        storeGroup.add(cap);
      });

      // Back Wall (warm cream plaster interior + warm wood exterior trim)
      const backWall = new THREE.Mesh(
        new THREE.BoxGeometry(3.16, 2.18, 0.16),
        getToonMat(PALETTE.creamWarm)
      );
      backWall.name = 'Store_Back_Wall';
      backWall.position.set(0, 1.15, -1.46);
      backWall.receiveShadow = true;
      backWall.castShadow = true;
      storeGroup.add(backWall);

      // Cozy vertical wood plank wainscot on lower back wall
      for (let i = -7; i <= 7; i++) {
        const plank = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.78, 0.04),
          getToonMat(i % 2 === 0 ? PALETTE.woodLight : 0xbd8b5b)
        );
        plank.position.set(i * 0.20, 0.48, -1.36);
        plank.receiveShadow = true;
        storeGroup.add(plank);
      }

      // Left & Right Side Walls (with cozy framed side windows + flower boxes!)
      [-1, 1].forEach(side => {
        const sideWallGroup = new THREE.Group();
        sideWallGroup.name = side < 0 ? 'Store_Side_Wall_Left' : 'Store_Side_Wall_Right';
        sideWallGroup.position.set(side * 1.56, 1.15, -0.62);

        const wallPanel = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 2.18, 1.68),
          getToonMat(PALETTE.creamWarm)
        );
        wallPanel.castShadow = true;
        wallPanel.receiveShadow = true;
        sideWallGroup.add(wallPanel);

        // Framed wooden window facing outward
        const winFrame = new THREE.Group();
        winFrame.name = side < 0 ? 'Side_Window_Left' : 'Side_Window_Right';
        winFrame.position.set(side * 0.08, 0.15, 0.0);

        const glass = new THREE.Mesh(
          new THREE.BoxGeometry(0.04, 0.72, 0.76),
          new THREE.MeshStandardMaterial({
            color: 0xfbe7a2,
            emissive: 0xf6c968,
            emissiveIntensity: 0.32,
            roughness: 0.35
          })
        );
        winFrame.add(glass);

        // Window frame mullions
        const frameMat = getToonMat(PALETTE.woodMid);
        [
          [0.08, 0.08, 0.86, 0, 0.38, 0],
          [0.08, 0.08, 0.86, 0, -0.38, 0],
          [0.08, 0.82, 0.08, 0, 0, 0.39],
          [0.08, 0.82, 0.08, 0, 0, -0.39],
          [0.06, 0.74, 0.05, 0, 0, 0],
          [0.06, 0.05, 0.76, 0, 0, 0]
        ].forEach(b => {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(b[0], b[1], b[2]), frameMat);
          bar.position.set(b[3], b[4], b[5]);
          bar.castShadow = true;
          winFrame.add(bar);
        });

        // Cozy Wooden Flower Box under side window
        const flowerBox = new THREE.Group();
        flowerBox.name = side < 0 ? 'Window_FlowerBox_Left' : 'Window_FlowerBox_Right';
        flowerBox.position.set(side * 0.14, -0.48, 0);

        const planter = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.18, 0.84),
          getToonMat(PALETTE.woodDark)
        );
        planter.castShadow = true;
        flowerBox.add(planter);

        // Mini bushes & daisy blooms in flower box
        for (let f = -1; f <= 1; f++) {
          const bush = new THREE.Mesh(
            new THREE.SphereGeometry(0.13, 10, 8),
            getToonMat(PALETTE.sageMid)
          );
          bush.position.set(0, 0.12, f * 0.23);
          bush.castShadow = true;
          flowerBox.add(bush);

          const daisy = createDaisy(0.055, f === 0 ? PALETTE.lotusPink : PALETTE.creamLight);
          daisy.position.set(side * 0.06, 0.22, f * 0.22);
          daisy.rotation.z = -side * 0.35;
          flowerBox.add(daisy);
        }

        winFrame.add(flowerBox);
        sideWallGroup.add(winFrame);
        storeGroup.add(sideWallGroup);
      });

      // Front Serving Counter (lower front wall + thick rounded wood counter slab)
      const counterBase = new THREE.Mesh(
        new THREE.BoxGeometry(3.04, 0.56, 0.26),
        getToonMat(PALETTE.woodLight)
      );
      counterBase.name = 'Front_Counter_Base';
      counterBase.position.set(0, 0.36, 0.12);
      counterBase.castShadow = true;
      counterBase.receiveShadow = true;
      storeGroup.add(counterBase);

      // Vertical front counter slats
      for (let i = -6; i <= 6; i++) {
        const slat = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 0.50, 0.05),
          getToonMat(i % 2 === 0 ? 0xd4a472 : PALETTE.woodLight)
        );
        slat.position.set(i * 0.22, 0.36, 0.25);
        slat.receiveShadow = true;
        storeGroup.add(slat);
      }

      const counterTopShape = createRoundedRectShape(3.24, 0.44, 0.08);
      const counterTopGeo = new THREE.ExtrudeGeometry(counterTopShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2
      });
      counterTopGeo.rotateX(-Math.PI / 2);
      const counterTop = new THREE.Mesh(counterTopGeo, getToonMat(PALETTE.woodMid));
      counterTop.name = 'Front_Counter_Top';
      counterTop.position.set(0, 0.64, 0.14);
      counterTop.castShadow = true;
      counterTop.receiveShadow = true;
      addOutline(counterTop, 0.014);
      storeGroup.add(counterTop);

      // Interior Wall Shelves (3 tiers along the back wall for merchandise)
      const shelfConfigs = [
        { name: 'Interior_Shelf_Upper_Left', x: -0.68, y: 1.46, w: 1.42 },
        { name: 'Interior_Shelf_Upper_Right', x: 0.72, y: 1.46, w: 1.32 },
        { name: 'Interior_Shelf_Lower', x: 0.0, y: 0.96, w: 2.86 }
      ];
      shelfConfigs.forEach(sc => {
        const shelf = new THREE.Mesh(
          new THREE.BoxGeometry(sc.w, 0.07, 0.34),
          getToonMat(PALETTE.woodMid)
        );
        shelf.name = sc.name;
        shelf.position.set(sc.x, sc.y, -1.20);
        shelf.castShadow = true;
        shelf.receiveShadow = true;
        storeGroup.add(shelf);
      });

      // Dedicated Front-Right Open Wooden Display Stand (for Frog 2 Shopkeeper to tidy Prop_MerchItem!)
      const shopkeeperStand = new THREE.Group();
      shopkeeperStand.name = 'Shopkeeper_Display_Shelf';
      shopkeeperStand.position.set(1.32, 0.0, 0.44);
      shopkeeperStand.rotation.y = -0.26;

      // Four rounded timber legs
      [[-0.22, -0.14], [0.22, -0.14], [-0.22, 0.14], [0.22, 0.14]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.036, 0.74, 8),
          getToonMat(PALETTE.woodDark)
        );
        leg.position.set(lx, 0.37, lz);
        leg.castShadow = true;
        shopkeeperStand.add(leg);
      });
      // Two rounded display shelf planks (lower at y=0.36, upper at y=0.72)
      [0.36, 0.72].forEach((sy, idx) => {
        const plank = new THREE.Mesh(
          new THREE.BoxGeometry(0.56, 0.055, 0.38),
          getToonMat(PALETTE.woodLight)
        );
        plank.name = `Shopkeeper_Shelf_Tier_${idx + 1}`;
        plank.position.set(0, sy, 0);
        plank.castShadow = true;
        plank.receiveShadow = true;
        addOutline(plank, 0.011);
        shopkeeperStand.add(plank);
      });
      storeGroup.add(shopkeeperStand);

      // Pitched Shingled Roof with Rounded Eaves + Lush Roof Moss & Lily Pads
      const roofGroup = buildStoreRoof();
      storeGroup.add(roofGroup);

      // Striped Scalloped Awning (individually pivoted slats for subtle flutter)
      const awningGroup = buildAwningGroup();
      storeGroup.add(awningGroup);

      // Thick Rounded Wooden Signboard + Under-Awning Pennant Banner
      const signGroup = buildSignGroup();
      storeGroup.add(signGroup);

      return storeGroup;
    }

    function buildStoreRoof() {
      const roofGroup = new THREE.Group();
      roofGroup.name = 'Roof_Group';

      // Gable prism core (pitched roof silhouette with warm depth)
      const roofShape = new THREE.Shape();
      roofShape.moveTo(-1.86, 0);
      roofShape.lineTo(1.86, 0);
      roofShape.lineTo(0, 1.08);
      roofShape.closePath();

      const gableGeo = new THREE.ExtrudeGeometry(roofShape, {
        depth: 2.02,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.06,
        bevelSegments: 2
      });
      gableGeo.translate(0, 0, -1.01);
      const gableMesh = new THREE.Mesh(gableGeo, getToonMat(PALETTE.woodLight));
      gableMesh.name = 'Roof_Gable_Core';
      gableMesh.position.set(0, 2.24, -0.62);
      gableMesh.castShadow = true;
      gableMesh.receiveShadow = true;
      roofGroup.add(gableMesh);

      // Pitched roof slopes (left & right timber planes with rounded eaves)
      const slopeAngle = Math.atan2(1.08, 1.86);
      const slopeLength = Math.hypot(1.86, 1.08) + 0.36;

      [-1, 1].forEach(side => {
        const slopeGroup = new THREE.Group();
        slopeGroup.name = side < 0 ? 'Roof_Slope_Left' : 'Roof_Slope_Right';
        slopeGroup.position.set(side * 0.96, 2.74, -0.62);
        slopeGroup.rotation.z = -side * slopeAngle;

        const panel = new THREE.Mesh(
          new THREE.BoxGeometry(slopeLength, 0.12, 2.34),
          getToonMat(PALETTE.woodDark)
        );
        panel.castShadow = true;
        panel.receiveShadow = true;
        addOutline(panel, 0.018);
        slopeGroup.add(panel);

        // Layered rounded roof shingles along the slope
        for (let row = 0; row < 4; row++) {
          const rx = -slopeLength * 0.36 + row * (slopeLength * 0.24);
          for (let col = 0; col < 6; col++) {
            const rz = -0.92 + col * 0.37 + (row % 2) * 0.12;
            const shingle = new THREE.Mesh(
              new THREE.BoxGeometry(0.42, 0.055, 0.32),
              getToonMat((row + col) % 2 === 0 ? PALETTE.woodMid : 0x8f613b)
            );
            shingle.position.set(rx, 0.085, rz);
            shingle.rotation.z = side * 0.06;
            shingle.castShadow = true;
            shingle.receiveShadow = true;
            slopeGroup.add(shingle);
          }
        }

        roofGroup.add(slopeGroup);
      });

      // Rounded wooden roof ridge cap beam
      const ridgeBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 2.42, 12),
        getToonMat(PALETTE.woodMid)
      );
      ridgeBeam.name = 'Roof_Ridge_Beam';
      ridgeBeam.rotation.x = Math.PI / 2;
      ridgeBeam.position.set(0, 3.36, -0.62);
      ridgeBeam.castShadow = true;
      addOutline(ridgeBeam, 0.016);
      roofGroup.add(ridgeBeam);

      // Lush illustrated mossy greenery, roof lily pads & tiny daisies crowning the roof
      const roofFoliage = new THREE.Group();
      roofFoliage.name = 'Roof_Moss_And_LilyPads';
      const mossClusters = [
        [-1.35, 2.66, 0.22, 0.38], [-0.85, 2.98, 0.16, 0.44], [-0.25, 3.32, 0.10, 0.48],
        [0.35, 3.28, 0.14, 0.46], [0.95, 2.94, 0.18, 0.42], [1.40, 2.62, 0.20, 0.36],
        [-0.70, 3.05, -0.75, 0.45], [0.55, 3.12, -0.80, 0.46], [0.0, 3.35, -1.25, 0.42]
      ];
      mossClusters.forEach(([mx, my, mz, r], idx) => {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(r, 14, 12),
          getToonMat(idx % 2 === 0 ? PALETTE.sageLight : PALETTE.sageMid)
        );
        puff.position.set(mx, my, mz);
        puff.scale.set(1.22, 0.72, 1.05);
        puff.castShadow = true;
        puff.receiveShadow = true;
        roofFoliage.add(puff);
      });

      // Iconic Roof Lily Pads nestled in the mossy greenery (echoing the illustration)
      const roofPad1 = createLilyPad(0.32, false);
      roofPad1.position.set(-0.98, 3.16, 0.24);
      roofPad1.rotation.set(0.38, 0.5, 0.42);
      roofFoliage.add(roofPad1);

      const roofPad2 = createLilyPad(0.34, false);
      roofPad2.position.set(0.95, 3.14, 0.22);
      roofPad2.rotation.set(0.35, -0.8, -0.38);
      roofFoliage.add(roofPad2);

      // Cute little white daisies dotted on the mossy roof
      [[-1.42, 2.84, 0.42], [0.05, 3.60, 0.24], [1.38, 2.82, 0.38]].forEach(([dx, dy, dz], i) => {
        const d = createDaisy(0.085, PALETTE.creamLight);
        d.position.set(dx, dy, dz);
        d.rotation.x = 0.42;
        d.rotation.z = (i - 1) * 0.25;
        roofFoliage.add(d);
      });

      roofGroup.add(roofFoliage);
      return roofGroup;
    }

    /**
     * Builds the striped sage-green & cream awning out of 9 individually pivoted 3D scalloped slats.
     */
    function buildAwningGroup() {
      const awningGroup = new THREE.Group();
      awningGroup.name = 'Awning_Group';
      awningGroup.position.set(0, 2.16, 0.28);

      const slatCount = 9;
      const totalWidth = 3.38;
      const slatWidth = totalWidth / slatCount;
      const slatDepth = 0.84;

      for (let i = 0; i < slatCount; i++) {
        const isGreen = i % 2 === 0;
        const slatPivot = new THREE.Group();
        slatPivot.name = `Awning_Slat_Pivot_${i + 1}`;
        const xPos = -totalWidth / 2 + slatWidth * (i + 0.5);
        slatPivot.position.set(xPos, 0, 0);
        slatPivot.rotation.x = 0.46; // gentle downward slope

        const slatMat = getToonMat(isGreen ? PALETTE.sageMid : PALETTE.creamLight);

        // Main gently rounded awning slat body
        const slatBody = new THREE.Mesh(
          new THREE.BoxGeometry(slatWidth - 0.012, 0.085, slatDepth),
          slatMat
        );
        slatBody.position.set(0, 0, slatDepth / 2);
        slatBody.castShadow = true;
        slatBody.receiveShadow = true;
        addOutline(slatBody, 0.012);
        slatPivot.add(slatBody);

        // Rounded scalloped front valance lip
        const scallop = new THREE.Mesh(
          new THREE.CylinderGeometry(slatWidth * 0.47, slatWidth * 0.47, 0.082, 16),
          getToonMat(isGreen ? PALETTE.sageDark : PALETTE.creamWarm)
        );
        scallop.rotation.x = Math.PI / 2;
        scallop.position.set(0, -0.055, slatDepth);
        scallop.castShadow = true;
        addOutline(scallop, 0.011);
        slatPivot.add(scallop);

        slatPivot.userData = { baseRotX: 0.46, phase: i * 0.55 };
        awningSlats.push(slatPivot);
        awningGroup.add(slatPivot);
      }

      return awningGroup;
    }

    /**
     * Builds the thick rounded wooden "Froggy Puddle Store" signboard and under-awning bunting.
     */
    function buildSignGroup() {
      const signGroup = new THREE.Group();
      signGroup.name = 'Sign_Group';

      // Main thick rounded wooden plaque above the awning
      const boardW = 2.48;
      const boardH = 0.82;
      const boardShape = createRoundedRectShape(boardW, boardH, 0.18);
      const boardGeo = new THREE.ExtrudeGeometry(boardShape, {
        depth: 0.12,
        bevelEnabled: true,
        bevelThickness: 0.032,
        bevelSize: 0.032,
        bevelSegments: 3
      });
      boardGeo.translate(0, 0, -0.06);

      const boardMesh = new THREE.Mesh(boardGeo, getToonMat(PALETTE.woodMid));
      boardMesh.name = 'Main_Wooden_Signboard';
      boardMesh.position.set(0, 2.66, 0.50);
      boardMesh.rotation.x = -0.06;
      boardMesh.castShadow = true;
      boardMesh.receiveShadow = true;
      addOutline(boardMesh, 0.022);
      signGroup.add(boardMesh);

      // Front procedural illustrated face ("Froggy Puddle Store")
      const signTex = createStoreSignTexture();
      const facePlane = new THREE.Mesh(
        new THREE.PlaneGeometry(boardW - 0.08, boardH - 0.08),
        new THREE.MeshBasicMaterial({ map: signTex })
      );
      facePlane.name = 'Signboard_Typography_Face';
      facePlane.position.set(0, 0, 0.095);
      boardMesh.add(facePlane);

      // Sturdy wooden mounting brackets connecting sign to roof eaves
      [-0.86, 0.86].forEach((bx, idx) => {
        const bracket = new THREE.Mesh(
          new THREE.BoxGeometry(0.11, 0.42, 0.36),
          getToonMat(PALETTE.woodDark)
        );
        bracket.name = `Sign_Bracket_${idx + 1}`;
        bracket.position.set(bx, 2.45, 0.32);
        bracket.castShadow = true;
        signGroup.add(bracket);
      });

      // Cute colorful pennant bunting draped cleanly below the awning front edge
      const buntingGroup = new THREE.Group();
      buntingGroup.name = 'Storefront_Bunting';
      buntingGroup.position.set(0, 1.72, 0.86);

      const pennantColors = [
        PALETTE.butterYellow, PALETTE.creamLight, PALETTE.sageLight,
        PALETTE.lotusPink, PALETTE.creamLight, PALETTE.puddleBlue,
        PALETTE.butterYellow, PALETTE.sageLight
      ];
      for (let i = 0; i < pennantColors.length; i++) {
        const t = i / (pennantColors.length - 1);
        const px = -1.32 + t * 2.64;
        const sag = -Math.sin(t * Math.PI) * 0.14;

        const flagPivot = new THREE.Group();
        flagPivot.name = `Pennant_Flag_${i + 1}`;
        flagPivot.position.set(px, sag, 0);

        const triShape = new THREE.Shape();
        triShape.moveTo(-0.12, 0);
        triShape.lineTo(0.12, 0);
        triShape.lineTo(0, -0.22);
        triShape.closePath();

        const triGeo = new THREE.ExtrudeGeometry(triShape, {
          depth: 0.018,
          bevelEnabled: false
        });
        const flagMesh = new THREE.Mesh(triGeo, getToonMat(pennantColors[i]));
        flagMesh.castShadow = true;
        addOutline(flagMesh, 0.008);
        flagPivot.add(flagMesh);

        flagPivot.userData = { axis: 'x', amp: 0.09, speed: 1.8, phase: i * 0.65, base: 0 };
        swingingProps.push(flagPivot);
        buntingGroup.add(flagPivot);
      }

      // Thin bunting string curve
      const cordCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.46, 0.04, 0),
        new THREE.Vector3(-0.7, -0.10, 0),
        new THREE.Vector3(0, -0.14, 0),
        new THREE.Vector3(0.7, -0.10, 0),
        new THREE.Vector3(1.46, 0.04, 0)
      ]);
      const cordMesh = new THREE.Mesh(
        new THREE.TubeGeometry(cordCurve, 24, 0.012, 6, false),
        getToonMat(PALETTE.woodDark)
      );
      buntingGroup.add(cordMesh);
      signGroup.add(buntingGroup);

      return signGroup;
    }

    // =========================================================================
    // 4. MERCHANDISE GROUP (JARS, BOOKS, BOXES, POTS, SCROLLS, CRATE, CAFE TABLE)
    // =========================================================================

    function buildMerchandiseGroup() {
      const merchGroup = new THREE.Group();
      merchGroup.name = 'Merchandise_Group';

      // --- A. Upper Left Shelf (-0.68, y=1.50, z=-1.18): Corked Honey/Potion Jars ---
      const jarSpecs = [
        { x: -1.16, col: PALETTE.honeyAmber, scale: 1.0 },
        { x: -0.90, col: PALETTE.sageLight, scale: 0.88 },
        { x: -0.66, col: PALETTE.berryCoral, scale: 0.95 },
        { x: -0.40, col: PALETTE.puddleBlue, scale: 0.85 }
      ];
      jarSpecs.forEach((js, i) => {
        const jar = createCorkedJar(js.col);
        jar.name = `Shelf_Potion_Jar_${i + 1}`;
        jar.position.set(js.x, 1.50, -1.18);
        jar.scale.setScalar(js.scale);
        merchGroup.add(jar);
      });

      // --- B. Upper Right Shelf (0.72, y=1.50, z=-1.18): Ceramic Pots & Cute Frog Trinkets ---
      const frogPlush = createMiniFrogTrinket();
      frogPlush.name = 'Shelf_Frog_Trinket_1';
      frogPlush.position.set(0.36, 1.50, -1.18);
      merchGroup.add(frogPlush);

      const pot1 = createCeramicPot(PALETTE.creamLight, PALETTE.sageMid);
      pot1.name = 'Shelf_Ceramic_Pot_1';
      pot1.position.set(0.78, 1.50, -1.18);
      merchGroup.add(pot1);

      const pot2 = createCeramicPot(PALETTE.butterYellow, PALETTE.terracotta);
      pot2.name = 'Shelf_Ceramic_Pot_2';
      pot2.position.set(1.12, 1.50, -1.18);
      pot2.scale.setScalar(0.84);
      merchGroup.add(pot2);

      // --- C. Lower Interior Shelf (y=1.00, z=-1.18): Stacked Books, Gift Boxes, Scrolls ---
      const bookStack = createMiniBookStack();
      bookStack.name = 'Shelf_Book_Stack';
      bookStack.position.set(-1.05, 1.00, -1.18);
      merchGroup.add(bookStack);

      const giftBox1 = createRibbonBox(0.28, 0.24, 0.24, PALETTE.butterYellow, PALETTE.sageDark);
      giftBox1.name = 'Shelf_Ribbon_Box_1';
      giftBox1.position.set(-0.46, 1.00, -1.18);
      giftBox1.rotation.y = 0.14;
      merchGroup.add(giftBox1);

      const giftBox2 = createRibbonBox(0.24, 0.20, 0.22, PALETTE.lotusPink, PALETTE.creamLight);
      giftBox2.name = 'Shelf_Ribbon_Box_2';
      giftBox2.position.set(-0.12, 1.00, -1.16);
      giftBox2.rotation.y = -0.18;
      merchGroup.add(giftBox2);

      const scrollBundle = createRolledScrolls();
      scrollBundle.name = 'Shelf_Rolled_Scrolls';
      scrollBundle.position.set(0.42, 1.00, -1.18);
      merchGroup.add(scrollBundle);

      const frogPlush2 = createMiniFrogTrinket();
      frogPlush2.name = 'Shelf_Frog_Trinket_2';
      frogPlush2.position.set(1.02, 1.00, -1.16);
      frogPlush2.scale.setScalar(0.88);
      frogPlush2.rotation.y = -0.22;
      merchGroup.add(frogPlush2);

      // --- D. Front Serving Counter Merchandise (y=0.72, z=0.14) ---
      const counterJar = createCorkedJar(PALETTE.honeyAmber);
      counterJar.name = 'Counter_Honey_Jar';
      counterJar.position.set(-0.42, 0.73, 0.12);
      counterJar.scale.setScalar(0.92);
      merchGroup.add(counterJar);

      const counterBox = createRibbonBox(0.26, 0.22, 0.22, PALETTE.puddleBlue, PALETTE.butterYellow);
      counterBox.name = 'Counter_Gift_Box';
      counterBox.position.set(0.08, 0.73, 0.14);
      counterBox.rotation.y = 0.12;
      merchGroup.add(counterBox);

      const counterBooks = createMiniBookStack();
      counterBooks.name = 'Counter_Mini_Books';
      counterBooks.position.set(0.56, 0.73, 0.12);
      counterBooks.scale.setScalar(0.82);
      counterBooks.rotation.y = -0.25;
      merchGroup.add(counterBooks);

      // --- E. Lower Tier of Shopkeeper's Side Display Shelf (x=1.32, y=0.39, z=0.44) ---
      const lowerShelfPot = createCeramicPot(PALETTE.terracotta, PALETTE.creamLight);
      lowerShelfPot.name = 'SideShelf_Lower_Pot';
      lowerShelfPot.position.set(1.36, 0.39, 0.44);
      lowerShelfPot.scale.setScalar(0.82);
      merchGroup.add(lowerShelfPot);

      // Companion jar sitting slightly back-right on the Shopkeeper's upper shelf
      const companionJar = createCorkedJar(PALETTE.sageLight);
      companionJar.name = 'SideShelf_Companion_Jar';
      companionJar.position.set(1.48, 0.75, 0.38);
      companionJar.scale.setScalar(0.84);
      merchGroup.add(companionJar);

      // --- F. Cozy Round Front Café Table with Teacup, Matcha Cake & Flower Vase ---
      const cafeTable = buildFrontCafeTable();
      cafeTable.position.set(-0.02, 0.0, 1.18);
      merchGroup.add(cafeTable);

      // --- G. Wooden Book Crate on Front-Right Porch ---
      const bookCrate = buildWoodenBookCrate();
      bookCrate.position.set(1.78, 0.0, 0.76);
      bookCrate.rotation.y = -0.22;
      merchGroup.add(bookCrate);

      // --- H. Wooden "OPEN" A-Frame Chalkboard Sign on Front-Left ---
      const openSign = buildOpenAFrameSign();
      openSign.position.set(-1.74, 0.0, 0.88);
      openSign.rotation.y = 0.32;
      merchGroup.add(openSign);

      return merchGroup;
    }

    function createCorkedJar(liquidColor) {
      const g = new THREE.Group();
      // Rounded glass jar belly
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.088, 0.095, 0.17, 16),
        new THREE.MeshStandardMaterial({
          color: liquidColor,
          roughness: 0.25,
          metalness: 0.05
        })
      );
      body.position.y = 0.09;
      body.castShadow = true;
      addOutline(body, 0.011);
      g.add(body);

      // Cream front paper label band
      const label = new THREE.Mesh(
        new THREE.CylinderGeometry(0.092, 0.094, 0.075, 16),
        getToonMat(PALETTE.creamLight)
      );
      label.position.y = 0.095;
      g.add(label);

      // Jar rim collar
      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.074, 0.036, 14),
        getToonMat(PALETTE.creamWarm)
      );
      neck.position.y = 0.185;
      g.add(neck);

      // Rounded wooden cork stopper
      const cork = new THREE.Mesh(
        new THREE.CylinderGeometry(0.058, 0.048, 0.055, 12),
        getToonMat(PALETTE.woodLight)
      );
      cork.position.y = 0.215;
      cork.castShadow = true;
      g.add(cork);
      return g;
    }

    function createMiniBookStack() {
      const g = new THREE.Group();
      const colors = [PALETTE.sageDark, PALETTE.berryCoral, PALETTE.butterYellow];
      colors.forEach((col, i) => {
        const bGroup = new THREE.Group();
        bGroup.position.y = 0.03 + i * 0.062;
        bGroup.rotation.y = (i - 1) * 0.14;

        const cover = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.056, 0.20),
          getToonMat(col)
        );
        cover.castShadow = true;
        bGroup.add(cover);

        const pages = new THREE.Mesh(
          new THREE.BoxGeometry(0.25, 0.042, 0.185),
          getToonMat(PALETTE.creamLight)
        );
        pages.position.x = 0.012;
        bGroup.add(pages);
        g.add(bGroup);
      });
      return g;
    }

    function createRibbonBox(w, h, d, boxColor, ribbonColor) {
      const g = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), getToonMat(boxColor));
      box.position.y = h / 2;
      box.castShadow = true;
      addOutline(box, 0.01);
      g.add(box);

      const lid = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.025, h * 0.26, d + 0.025),
        getToonMat(boxColor)
      );
      lid.position.y = h - h * 0.08;
      lid.castShadow = true;
      g.add(lid);

      const ribMat = getToonMat(ribbonColor);
      const r1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, h + 0.02, 0.038), ribMat);
      r1.position.y = h / 2 + 0.005;
      g.add(r1);
      const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.038, h + 0.02, d + 0.03), ribMat);
      r2.position.y = h / 2 + 0.005;
      g.add(r2);

      // Cute bow loops on top
      [-0.045, 0.045].forEach(bx => {
        const bow = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.012, 8, 12), ribMat);
        bow.position.set(bx, h + 0.04, 0);
        bow.rotation.y = bx > 0 ? 0.35 : -0.35;
        g.add(bow);
      });
      return g;
    }

    function createCeramicPot(potColor, stripeColor) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 14, 12),
        getToonMat(potColor)
      );
      body.scale.set(1, 0.92, 1);
      body.position.y = 0.095;
      body.castShadow = true;
      g.add(body);

      const stripe = new THREE.Mesh(
        new THREE.TorusGeometry(0.105, 0.014, 8, 16),
        getToonMat(stripeColor)
      );
      stripe.rotation.x = Math.PI / 2;
      stripe.position.y = 0.095;
      g.add(stripe);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.068, 0.018, 8, 14),
        getToonMat(potColor)
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.185;
      g.add(rim);
      return g;
    }

    function createRolledScrolls() {
      const g = new THREE.Group();
      const offsets = [
        [0, 0.035, 0], [-0.07, 0.035, 0.02], [0.07, 0.035, -0.01], [0, 0.095, 0.01]
      ];
      offsets.forEach(([x, y, z], i) => {
        const roll = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.032, 0.28, 10),
          getToonMat(PALETTE.creamLight)
        );
        roll.rotation.z = Math.PI / 2;
        roll.rotation.y = 0.25 + i * 0.05;
        roll.position.set(x, y, z);
        roll.castShadow = true;
        g.add(roll);

        const tie = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.035, 0.022, 10),
          getToonMat(PALETTE.berryCoral)
        );
        tie.rotation.copy(roll.rotation);
        tie.position.copy(roll.position);
        g.add(tie);
      });
      return g;
    }

    function createMiniFrogTrinket() {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.115, 14, 12),
        getToonMat(PALETTE.frogGreen)
      );
      body.scale.set(1.12, 0.92, 0.95);
      body.position.y = 0.105;
      body.castShadow = true;
      g.add(body);

      const belly = new THREE.Mesh(
        new THREE.SphereGeometry(0.078, 12, 10),
        getToonMat(PALETTE.creamLight)
      );
      belly.position.set(0, 0.088, 0.058);
      g.add(belly);

      [-0.068, 0.068].forEach(ex => {
        const bump = new THREE.Mesh(
          new THREE.SphereGeometry(0.045, 10, 8),
          getToonMat(PALETTE.frogGreen)
        );
        bump.position.set(ex, 0.195, 0.03);
        g.add(bump);

        const eye = new THREE.Mesh(
          new THREE.SphereGeometry(0.02, 8, 8),
          getToonMat(PALETTE.outlineInk)
        );
        eye.position.set(ex, 0.20, 0.066);
        g.add(eye);
      });
      return g;
    }

    function buildFrontCafeTable() {
      const g = new THREE.Group();
      g.name = 'Front_Cafe_Table';

      const foot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.18, 0.06, 16),
        getToonMat(PALETTE.woodMid)
      );
      foot.position.y = 0.03;
      foot.castShadow = true;
      g.add(foot);

      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.055, 0.34, 12),
        getToonMat(PALETTE.woodMid)
      );
      stem.position.y = 0.20;
      stem.castShadow = true;
      g.add(stem);

      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.34, 0.06, 24),
        getToonMat(PALETTE.woodLight)
      );
      top.position.y = 0.38;
      top.castShadow = true;
      top.receiveShadow = true;
      addOutline(top, 0.013);
      g.add(top);

      // Cute cream teacup & saucer
      const saucer = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.075, 0.018, 14),
        getToonMat(PALETTE.creamLight)
      );
      saucer.position.set(-0.15, 0.42, 0.04);
      g.add(saucer);

      const cup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.062, 0.045, 0.075, 14),
        getToonMat(PALETTE.creamLight)
      );
      cup.position.set(-0.15, 0.46, 0.04);
      cup.castShadow = true;
      g.add(cup);

      const tea = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.052, 0.01, 12),
        getToonMat(PALETTE.woodMid)
      );
      tea.position.set(-0.15, 0.495, 0.04);
      g.add(tea);

      // Plate with little green matcha bun
      const plate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.105, 0.088, 0.016, 16),
        getToonMat(PALETTE.creamLight)
      );
      plate.position.set(0.04, 0.418, 0.07);
      g.add(plate);

      const bun = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 12, 10),
        getToonMat(PALETTE.sageLight)
      );
      bun.scale.set(1.15, 0.65, 1.0);
      bun.position.set(0.04, 0.448, 0.07);
      bun.castShadow = true;
      g.add(bun);

      // Mini sky-blue bud vase with pink blossom
      const vase = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 12, 10),
        getToonMat(PALETTE.puddleBlue)
      );
      vase.scale.set(0.9, 1.25, 0.9);
      vase.position.set(0.17, 0.465, -0.08);
      vase.castShadow = true;
      g.add(vase);

      const flower = createDaisy(0.052, PALETTE.lotusPink);
      flower.position.set(0.17, 0.56, -0.08);
      flower.rotation.x = 0.25;
      g.add(flower);

      return g;
    }

    function buildWoodenBookCrate() {
      const g = new THREE.Group();
      g.name = 'Front_Book_Crate';

      const crateMat = getToonMat(PALETTE.woodLight);
      const bottom = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.04, 0.36), crateMat);
      bottom.position.y = 0.02;
      g.add(bottom);

      // Slatted crate walls
      [0.10, 0.24].forEach(y => {
        const fWall = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.035), crateMat);
        fWall.position.set(0, y, 0.17);
        fWall.castShadow = true;
        g.add(fWall);

        const bWall = fWall.clone();
        bWall.position.z = -0.17;
        g.add(bWall);

        const lWall = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.11, 0.34), crateMat);
        lWall.position.set(-0.265, y, 0);
        g.add(lWall);

        const rWall = lWall.clone();
        rWall.position.x = 0.265;
        g.add(rWall);
      });

      // Colorful upright books tucked inside the crate
      const crateBooks = [
        { x: -0.16, col: PALETTE.puddleBlue, h: 0.36, rz: 0.10 },
        { x: -0.05, col: PALETTE.berryCoral, h: 0.42, rz: 0.03 },
        { x: 0.07, col: PALETTE.sageMid, h: 0.38, rz: -0.04 },
        { x: 0.17, col: PALETTE.butterYellow, h: 0.34, rz: -0.09 }
      ];
      crateBooks.forEach(cb => {
        const bk = new THREE.Mesh(
          new THREE.BoxGeometry(0.085, cb.h, 0.26),
          getToonMat(cb.col)
        );
        bk.position.set(cb.x, 0.04 + cb.h / 2, 0);
        bk.rotation.z = cb.rz;
        bk.castShadow = true;
        addOutline(bk, 0.009);
        g.add(bk);
      });

      return g;
    }

    function buildOpenAFrameSign() {
      const g = new THREE.Group();
      g.name = 'Open_Chalkboard_Sign';

      const openTex = createOpenSignTexture();
      // Front tilted wooden frame
      const frontPanel = new THREE.Group();
      frontPanel.position.set(0, 0.42, 0.12);
      frontPanel.rotation.x = -0.24;

      const board = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.78, 0.055),
        getToonMat(PALETTE.woodMid)
      );
      board.castShadow = true;
      addOutline(board, 0.014);
      frontPanel.add(board);

      const chalk = new THREE.Mesh(
        new THREE.PlaneGeometry(0.46, 0.66),
        new THREE.MeshBasicMaterial({ map: openTex })
      );
      chalk.position.z = 0.03;
      frontPanel.add(chalk);
      g.add(frontPanel);

      // Rear tilted support frame
      const backPanel = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 0.78, 0.05),
        getToonMat(PALETTE.woodDark)
      );
      backPanel.position.set(0, 0.42, -0.10);
      backPanel.rotation.x = 0.24;
      backPanel.castShadow = true;
      g.add(backPanel);

      return g;
    }

    // =========================================================================
    // 5. DECOR GROUP (GLOWING LANTERNS, HANGING BAGS, PLANTS, MUSHROOMS, DAISIES)
    // =========================================================================

    function buildDecorGroup() {
      const decorGroup = new THREE.Group();
      decorGroup.name = 'Decor_Group';

      const lanternTex = createLanternTexture();

      // --- A. Warm Glowing Hanging Paper Lanterns (pivoted at top eave attachment) ---
      const leftLantern = createHangingLantern('Hanging_Lantern_Left', lanternTex, 0.30);
      leftLantern.position.set(-1.98, 2.22, 0.28);
      leftLantern.userData = { axis: 'z', amp: 0.065, speed: 1.35, phase: 0.0, base: 0 };
      swingingProps.push(leftLantern);
      decorGroup.add(leftLantern);

      const rightLantern = createHangingLantern('Hanging_Lantern_Right', lanternTex, 0.25);
      rightLantern.position.set(1.98, 2.22, 0.28);
      rightLantern.userData = { axis: 'z', amp: 0.058, speed: 1.48, phase: 1.9, base: 0 };
      swingingProps.push(rightLantern);
      decorGroup.add(rightLantern);

      // --- B. Hanging Canvas Tote Bag on Left Timber Post Hook ---
      const toteBag = createHangingToteBag();
      toteBag.name = 'Hanging_Tote_Bag';
      toteBag.position.set(-1.72, 1.46, 0.24);
      toteBag.userData = { axis: 'z', amp: 0.045, speed: 1.65, phase: 0.9, base: 0.04 };
      swingingProps.push(toteBag);
      decorGroup.add(toteBag);

      // --- C. Tiny Hanging Brass Shop Bell on Left Awning Corner ---
      const bellPivot = new THREE.Group();
      bellPivot.name = 'Hanging_Shop_Bell';
      bellPivot.position.set(-1.58, 1.78, 0.56);
      const bellCord = new THREE.Mesh(
        new THREE.CylinderGeometry(0.009, 0.009, 0.14, 6),
        getToonMat(PALETTE.woodDark)
      );
      bellCord.position.y = -0.07;
      bellPivot.add(bellCord);
      const bellCup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.068, 0.095, 14),
        getToonMat(PALETTE.butterYellow)
      );
      bellCup.position.y = -0.16;
      bellCup.castShadow = true;
      addOutline(bellCup, 0.008);
      bellPivot.add(bellCup);
      bellPivot.userData = { axis: 'z', amp: 0.08, speed: 2.1, phase: 2.4, base: 0 };
      swingingProps.push(bellPivot);
      decorGroup.add(bellPivot);

      // --- D. Hanging Potted Ivy Basket on Right Corner ---
      const hangingPlant = createHangingIvyPot();
      hangingPlant.name = 'Hanging_Ivy_Basket';
      hangingPlant.position.set(1.66, 1.76, 0.44);
      hangingPlant.userData = { axis: 'z', amp: 0.052, speed: 1.25, phase: 3.2, base: 0 };
      swingingProps.push(hangingPlant);
      decorGroup.add(hangingPlant);

      // --- E. Lush 3D Potted Plants, Broadleaf Clusters, Ferns, Mushrooms & Daisies ---
      const potRight = createPottedPlant(0.18, 0.22);
      potRight.name = 'Potted_Plant_FrontRight';
      potRight.position.set(2.26, 0.0, 0.64);
      decorGroup.add(potRight);

      const potBackLeft = createPottedPlant(0.16, 0.20);
      potBackLeft.name = 'Potted_Plant_SideLeft';
      potBackLeft.position.set(-2.16, 0.0, -0.58);
      decorGroup.add(potBackLeft);

      // Ground broadleaf clusters & ferns (each leaf pivoted at its base for wind rustle)
      const bushSpots = [
        { name: 'Broadleaf_Cluster_FL', x: -2.28, z: 0.72, scale: 1.05 },
        { name: 'Broadleaf_Cluster_BL', x: -2.18, z: -1.35, scale: 1.15 },
        { name: 'Broadleaf_Cluster_BR', x: 2.24, z: -1.25, scale: 1.1 },
        { name: 'Broadleaf_Cluster_FR', x: 2.44, z: 0.12, scale: 0.92 }
      ];
      bushSpots.forEach(bs => {
        const cluster = createBroadleafCluster(bs.name);
        cluster.position.set(bs.x, 0.0, bs.z);
        cluster.scale.setScalar(bs.scale);
        decorGroup.add(cluster);
      });

      // Tiny cute spotted mushrooms tucked around the grassy roots
      const mushSpots = [
        { x: -2.35, z: 0.22, s: 1.0, col: PALETTE.berryCoral },
        { x: -2.18, z: 0.34, s: 0.72, col: PALETTE.butterYellow },
        { x: 2.38, z: -0.46, s: 0.92, col: PALETTE.berryCoral },
        { x: 1.48, z: 1.12, s: 0.68, col: PALETTE.lotusPink }
      ];
      mushSpots.forEach((ms, i) => {
        const m = createSpottedMushroom(ms.col);
        m.name = `Spotted_Mushroom_${i + 1}`;
        m.position.set(ms.x, 0.0, ms.z);
        m.scale.setScalar(ms.s);
        m.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.09;
        decorGroup.add(m);
      });

      // Scattered cozy white & butter-yellow daisies on the grass
      const daisySpots = [
        [-2.06, 1.04, PALETTE.creamLight],
        [-1.36, 1.24, PALETTE.butterLight],
        [1.34, 1.24, PALETTE.creamLight],
        [2.04, 0.96, PALETTE.creamLight],
        [-1.96, -0.06, PALETTE.lotusPink]
      ];
      daisySpots.forEach(([dx, dz, col], i) => {
        const stemPivot = new THREE.Group();
        stemPivot.name = `Ground_Daisy_${i + 1}`;
        stemPivot.position.set(dx, 0.0, dz);

        const stem = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.014, 0.18, 6),
          getToonMat(PALETTE.sageDark)
        );
        stem.position.y = 0.09;
        stemPivot.add(stem);

        const head = createDaisy(0.068, col);
        head.position.y = 0.18;
        head.rotation.x = 0.35;
        stemPivot.add(head);

        stemPivot.userData = { baseRx: 0, baseRz: 0, phase: i * 1.3, amp: 0.07 };
        rustlingLeaves.push(stemPivot);
        decorGroup.add(stemPivot);
      });

      return decorGroup;
    }

    function createHangingLantern(name, tex, radius = 0.28) {
      const pivot = new THREE.Group();
      pivot.name = name;

      // Suspension cord from roof pole
      const cord = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.28, 6),
        getToonMat(PALETTE.woodDark)
      );
      cord.position.y = -0.14;
      pivot.add(cord);

      // Top & bottom dark timber caps
      const topCap = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.56, radius * 0.62, 0.07, 14),
        getToonMat(PALETTE.woodDark)
      );
      topCap.position.y = -0.30;
      pivot.add(topCap);

      // Warm glowing paper globe
      const globe = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 22, 16),
        new THREE.MeshStandardMaterial({
          map: tex,
          emissive: 0xffc862,
          emissiveMap: tex,
          emissiveIntensity: 0.52,
          roughness: 0.72
        })
      );
      globe.scale.set(1.0, 0.92, 1.0);
      globe.position.y = -0.30 - radius * 0.92;
      globe.castShadow = true;
      addOutline(globe, 0.016);
      pivot.add(globe);

      const botCap = topCap.clone();
      botCap.position.y = -0.30 - radius * 1.84;
      pivot.add(botCap);

      // Golden hanging tassel
      const tassel = new THREE.Mesh(
        new THREE.ConeGeometry(0.055, 0.18, 10),
        getToonMat(PALETTE.honeyAmber)
      );
      tassel.position.y = botCap.position.y - 0.13;
      pivot.add(tassel);

      // Warm soft PointLight nestled inside lantern
      const ptLight = new THREE.PointLight(0xffd27a, 1.35, 3.8, 1.6);
      ptLight.position.set(0, globe.position.y, 0.06);
      lanternLights.push(ptLight);
      pivot.add(ptLight);

      return pivot;
    }

    function createHangingToteBag() {
      const pivot = new THREE.Group();
      // Strap loop
      const strap = new THREE.Mesh(
        new THREE.TorusGeometry(0.085, 0.016, 8, 14, Math.PI),
        getToonMat(PALETTE.woodMid)
      );
      strap.position.y = -0.09;
      pivot.add(strap);

      // Soft rounded canvas bag body
      const bagShape = createRoundedRectShape(0.28, 0.30, 0.06);
      const bagGeo = new THREE.ExtrudeGeometry(bagShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2
      });
      bagGeo.translate(0, 0, -0.04);
      const bag = new THREE.Mesh(bagGeo, getToonMat(PALETTE.creamLight));
      bag.position.y = -0.25;
      bag.rotation.y = Math.PI / 2;
      bag.castShadow = true;
      addOutline(bag, 0.011);
      pivot.add(bag);

      // Cute sage green leaf patch on bag
      const patch = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 10, 8),
        getToonMat(PALETTE.sageMid)
      );
      patch.scale.set(0.3, 1.1, 0.85);
      patch.position.set(-0.062, -0.26, 0);
      pivot.add(patch);
      return pivot;
    }

    function createHangingIvyPot() {
      const pivot = new THREE.Group();
      // 3 hanging cords
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const cord = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, 0.34, 6),
          getToonMat(PALETTE.woodDark)
        );
        cord.position.set(Math.cos(a) * 0.065, -0.17, Math.sin(a) * 0.065);
        cord.rotation.z = Math.cos(a) * 0.35;
        cord.rotation.x = -Math.sin(a) * 0.35;
        pivot.add(cord);
      }

      const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.095, 0.16, 14),
        getToonMat(PALETTE.terracotta)
      );
      pot.position.y = -0.38;
      pot.castShadow = true;
      addOutline(pot, 0.01);
      pivot.add(pot);

      // Foliage mound + trailing ivy vines
      const mound = new THREE.Mesh(
        new THREE.SphereGeometry(0.145, 12, 10),
        getToonMat(PALETTE.sageMid)
      );
      mound.scale.set(1.1, 0.72, 1.1);
      mound.position.y = -0.28;
      pivot.add(mound);

      for (let v = 0; v < 5; v++) {
        const a = (v / 5) * Math.PI * 2 + 0.3;
        for (let k = 0; k < 4; k++) {
          const leaf = new THREE.Mesh(
            new THREE.SphereGeometry(0.045 - k * 0.004, 8, 6),
            getToonMat(k % 2 === 0 ? PALETTE.sageLight : PALETTE.sageDark)
          );
          leaf.scale.set(1.2, 0.45, 0.85);
          leaf.position.set(
            Math.cos(a) * (0.14 + k * 0.015),
            -0.31 - k * 0.085,
            Math.sin(a) * (0.14 + k * 0.015)
          );
          leaf.rotation.z = Math.cos(a) * 0.4;
          pivot.add(leaf);
        }
      }
      return pivot;
    }

    function createPottedPlant(potRadius = 0.16, potHeight = 0.22) {
      const g = new THREE.Group();
      const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(potRadius, potRadius * 0.72, potHeight, 16),
        getToonMat(PALETTE.terracotta)
      );
      pot.position.y = potHeight / 2;
      pot.castShadow = true;
      pot.receiveShadow = true;
      addOutline(pot, 0.012);
      g.add(pot);

      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(potRadius * 1.12, potRadius * 1.08, 0.045, 16),
        getToonMat(0xd58662)
      );
      rim.position.y = potHeight - 0.01;
      rim.castShadow = true;
      g.add(rim);

      const soil = new THREE.Mesh(
        new THREE.CylinderGeometry(potRadius * 0.94, potRadius * 0.94, 0.02, 12),
        getToonMat(PALETTE.woodDark)
      );
      soil.position.y = potHeight;
      g.add(soil);

      // 5 pivoted broadleaf stems rising from the soil
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        const leafPivot = new THREE.Group();
        leafPivot.position.set(0, potHeight, 0);
        leafPivot.rotation.y = a;

        const tiltX = 0.24 + (i % 2) * 0.22;
        leafPivot.rotation.x = tiltX;

        const stalk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.014, 0.018, 0.26, 6),
          getToonMat(PALETTE.sageDark)
        );
        stalk.position.y = 0.13;
        leafPivot.add(stalk);

        const blade = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 10, 8),
          getToonMat(i % 2 === 0 ? PALETTE.sageLight : PALETTE.sageMid)
        );
        blade.scale.set(0.85, 1.35, 0.28);
        blade.position.y = 0.29;
        blade.castShadow = true;
        addOutline(blade, 0.009);
        leafPivot.add(blade);

        leafPivot.userData = { baseRx: tiltX, baseRz: 0, phase: i * 1.15, amp: 0.055 };
        rustlingLeaves.push(leafPivot);
        g.add(leafPivot);
      }

      return g;
    }

    function createBroadleafCluster(name) {
      const g = new THREE.Group();
      g.name = name;

      const leafCount = 6;
      for (let i = 0; i < leafCount; i++) {
        const a = (i / leafCount) * Math.PI * 2 + 0.2;
        const leafPivot = new THREE.Group();
        leafPivot.name = `${name}_Leaf_${i + 1}`;
        leafPivot.position.set(Math.cos(a) * 0.06, 0.02, Math.sin(a) * 0.06);
        leafPivot.rotation.y = a;
        const baseRx = 0.35 + (i % 3) * 0.18;
        leafPivot.rotation.x = baseRx;

        const leaf = new THREE.Mesh(
          new THREE.SphereGeometry(0.145, 10, 8),
          getToonMat(i % 2 === 0 ? PALETTE.sageMid : PALETTE.sageLight)
        );
        leaf.scale.set(0.75, 1.65, 0.24);
        leaf.position.y = 0.20;
        leaf.castShadow = true;
        addOutline(leaf, 0.01);
        leafPivot.add(leaf);

        leafPivot.userData = { baseRx, baseRz: 0, phase: i * 0.95 + name.length, amp: 0.065 };
        rustlingLeaves.push(leafPivot);
        g.add(leafPivot);
      }
      return g;
    }

    function createSpottedMushroom(capColor) {
      const g = new THREE.Group();
      const stalk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.052, 0.14, 10),
        getToonMat(PALETTE.creamLight)
      );
      stalk.position.y = 0.07;
      stalk.castShadow = true;
      g.add(stalk);

      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
        getToonMat(capColor)
      );
      cap.position.y = 0.13;
      cap.castShadow = true;
      addOutline(cap, 0.009);
      g.add(cap);

      // Cute cream dots on cap
      [[0.045, 0.185, 0.04], [-0.05, 0.175, 0.035], [0.0, 0.205, -0.04]].forEach(([sx, sy, sz]) => {
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.019, 8, 6),
          getToonMat(PALETTE.creamLight)
        );
        dot.position.set(sx, sy, sz);
        g.add(dot);
      });
      return g;
    }

    function createDaisy(size = 0.07, petalColor = PALETTE.creamLight) {
      const g = new THREE.Group();
      const petalMat = getToonMat(petalColor);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.SphereGeometry(size * 0.48, 8, 6), petalMat);
        p.scale.set(1.25, 0.45, 0.72);
        p.position.set(Math.cos(a) * size * 0.72, 0, Math.sin(a) * size * 0.72);
        p.rotation.y = -a;
        g.add(p);
      }
      const center = new THREE.Mesh(
        new THREE.SphereGeometry(size * 0.42, 8, 6),
        getToonMat(PALETTE.butterYellow)
      );
      center.scale.set(1, 0.65, 1);
      g.add(center);
      return g;
    }

    // =========================================================================
    // 6. HIERARCHICALLY RIGGED 3D FROG CHARACTERS & SKELETAL VERIFICATION OVERLAY
    // =========================================================================

    /**
     * Builds a fully rigged 3D frog character with the exact requested hierarchical joint/bone tree:
     *   Root -> Pelvis -> Torso -> Neck -> Head [Eye_L, Eye_R, Eyelid_L, Eyelid_R, Blush_L, Blush_R, Smile]
     *                   ├── Shoulder_L -> UpperArm_L -> Forearm_L -> Hand_L
     *                   ├── Shoulder_R -> UpperArm_R -> Forearm_R -> Hand_R
     *          ├── Hip_L -> Thigh_L -> Foot_L
     *          └── Hip_R -> Thigh_R -> Foot_R
     *
     * Every joint uses overlapping spherical caps at exact bone endpoints so limbs NEVER separate
     * or clip awkwardly during animation.
     */
    function createRiggedFrog(options) {
      const { name, hasApron = false, hasHeadFlower = false } = options;

      const frogMat = getToonMat(PALETTE.frogGreen);
      const bellyMat = getToonMat(PALETTE.creamLight);
      const blushMat = getToonMat(PALETTE.blushPink);
      const darkInkMat = getToonMat(PALETTE.outlineInk);
      const eyeMat = new THREE.MeshStandardMaterial({
        color: 0x261810,
        roughness: 0.18,
        metalness: 0.05
      });

      const bones = {};

      // 1. Root
      const Root = new THREE.Group();
      Root.name = name;
      bones.Root = Root;

      // 2. Pelvis
      const Pelvis = new THREE.Group();
      Pelvis.name = 'Pelvis';
      Pelvis.position.set(0, 0.25, 0);
      Root.add(Pelvis);
      bones.Pelvis = Pelvis;

      const pelvisMesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), frogMat);
      pelvisMesh.name = 'Pelvis_Mesh';
      pelvisMesh.scale.set(1.14, 0.86, 1.02);
      pelvisMesh.castShadow = true;
      pelvisMesh.receiveShadow = true;
      addOutline(pelvisMesh, 0.018);
      Pelvis.add(pelvisMesh);

      // 3. Torso
      const Torso = new THREE.Group();
      Torso.name = 'Torso';
      Torso.position.set(0, 0.14, 0);
      Pelvis.add(Torso);
      bones.Torso = Torso;

      const torsoMesh = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 16), frogMat);
      torsoMesh.name = 'Torso_Mesh';
      torsoMesh.scale.set(1.06, 1.05, 0.96);
      torsoMesh.position.y = 0.14;
      torsoMesh.castShadow = true;
      torsoMesh.receiveShadow = true;
      addOutline(torsoMesh, 0.018);
      Torso.add(torsoMesh);

      // Soft Cream Belly Patch
      const bellyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.205, 16, 14), bellyMat);
      bellyMesh.name = 'Belly_Patch';
      bellyMesh.scale.set(0.95, 1.04, 0.65);
      bellyMesh.position.set(0, 0.11, 0.135);
      Torso.add(bellyMesh);

      // Optional Cozy Cream Shop Apron (for Frog 2 - Shopkeeper)
      if (hasApron) {
        const apronGroup = new THREE.Group();
        apronGroup.name = 'Shopkeeper_Apron';
        const apronMat = getToonMat(PALETTE.creamLight);

        // Wrap-around lower apron skirt
        const skirt = new THREE.Mesh(
          new THREE.CylinderGeometry(0.255, 0.305, 0.34, 20, 1, false),
          apronMat
        );
        skirt.position.set(0, -0.02, 0.025);
        skirt.castShadow = true;
        addOutline(skirt, 0.014);
        apronGroup.add(skirt);

        // Soft curved bib follows the frog's rounded torso.
        const bib = new THREE.Mesh(
          new THREE.SphereGeometry(1, 20, 16),
          apronMat
        );
        bib.scale.set(0.155, 0.145, 0.035);
        bib.position.set(0, 0.20, 0.235);
        bib.castShadow = true;
        apronGroup.add(bib);

        // Slim shoulder straps make the apron sit naturally without a blocky chest panel.
        [-1, 1].forEach(side => {
          const strapCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(side * 0.105, 0.28, 0.20),
            new THREE.Vector3(side * 0.12, 0.34, 0.17),
            new THREE.Vector3(side * 0.09, 0.32, 0.22),
            new THREE.Vector3(side * 0.085, 0.27, 0.245)
          ]);
          const strap = new THREE.Mesh(
            new THREE.TubeGeometry(strapCurve, 10, 0.018, 6, false),
            apronMat
          );
          apronGroup.add(strap);
          const button = new THREE.Mesh(
            new THREE.SphereGeometry(0.018, 8, 6),
            getToonMat(PALETTE.woodMid)
          );
          button.position.set(side * 0.085, 0.265, 0.26);
          apronGroup.add(button);
        });

        // Cute warm butter-tan front pocket
        const pocket = new THREE.Mesh(
          new THREE.SphereGeometry(1, 14, 10),
          getToonMat(PALETTE.butterYellow)
        );
        pocket.scale.set(0.075, 0.052, 0.018);
        pocket.position.set(0.05, 0.02, 0.295);
        apronGroup.add(pocket);

        // Cute little back apron bow tie
        const tieBow = new THREE.Mesh(
          new THREE.SphereGeometry(0.062, 10, 8),
          apronMat
        );
        tieBow.scale.set(1.4, 0.8, 0.7);
        tieBow.position.set(0, 0.05, -0.27);
        apronGroup.add(tieBow);

        Torso.add(apronGroup);
      }

      // 4. Neck (overlapping sphere connector)
      const Neck = new THREE.Group();
      Neck.name = 'Neck';
      Neck.position.set(0, 0.35, 0.01);
      Torso.add(Neck);
      bones.Neck = Neck;

      const neckJointMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), frogMat);
      neckJointMesh.name = 'Neck_Connector';
      Neck.add(neckJointMesh);

      // 5. Head
      const Head = new THREE.Group();
      Head.name = 'Head';
      Head.position.set(0, 0.14, 0.02);
      Neck.add(Head);
      bones.Head = Head;

      const headMain = new THREE.Mesh(new THREE.SphereGeometry(0.285, 22, 18), frogMat);
      headMain.name = 'Head_Mesh';
      headMain.scale.set(1.20, 0.86, 0.98);
      headMain.position.y = 0.07;
      headMain.castShadow = true;
      headMain.receiveShadow = true;
      addOutline(headMain, 0.019);
      Head.add(headMain);

      // Prominent Cute Top-Set Eye Mounds, Eyes, Eyelids, Rosy Blush Cheeks
      [-1, 1].forEach(side => {
        const tag = side > 0 ? 'L' : 'R'; // Character anatomical Left (+X) & Right (-X)

        // Green raised eye mound
        const mound = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 14), frogMat);
        mound.name = `EyeMound_${tag}`;
        mound.position.set(side * 0.175, 0.27, 0.06);
        mound.castShadow = true;
        addOutline(mound, 0.015);
        Head.add(mound);

        // Eye Group (centered at eyeball center)
        const Eye = new THREE.Group();
        Eye.name = `Eye_${tag}`;
        Eye.position.set(side * 0.175, 0.28, 0.148);
        Head.add(Eye);
        bones[`Eye_${tag}`] = Eye;

        const eyeball = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), eyeMat);
        Eye.add(eyeball);

        // Crisp white specular catchlights for lively storybook charm
        const shine1 = new THREE.Mesh(
          new THREE.SphereGeometry(0.017, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        shine1.position.set(side * 0.016, 0.02, 0.048);
        Eye.add(shine1);

        const shine2 = new THREE.Mesh(
          new THREE.SphereGeometry(0.0085, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        shine2.position.set(-side * 0.014, -0.016, 0.050);
        Eye.add(shine2);

        // Upper Eyelid pivoted at the EXACT eyeball center for clean zero-clip blinking
        const Eyelid = new THREE.Group();
        Eyelid.name = `Eyelid_${tag}`;
        Eyelid.position.copy(Eye.position);
        Eyelid.rotation.x = -1.48; // Open resting angle
        Head.add(Eyelid);
        bones[`Eyelid_${tag}`] = Eyelid;

        const lidShell = new THREE.Mesh(
          new THREE.SphereGeometry(0.064, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
          frogMat
        );
        Eyelid.add(lidShell);

        // Thin dark ink lid rim visible when eyes blink closed
        const lidRim = new THREE.Mesh(
          new THREE.TorusGeometry(0.062, 0.007, 6, 16),
          darkInkMat
        );
        lidRim.rotation.x = Math.PI / 2;
        lidRim.position.y = -0.005;
        Eyelid.add(lidRim);

        // Soft Rosy Cheek Blush
        const Blush = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), blushMat);
        Blush.name = `Blush_${tag}`;
        Blush.scale.set(1.18, 0.68, 0.32);
        Blush.position.set(side * 0.215, 0.075, 0.242);
        Blush.rotation.y = side * 0.42;
        Head.add(Blush);
        bones[`Blush_${tag}`] = Blush;
      });

      // Cute Illustrated 'w' Frog Smile
      const smileCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.088, 0.095, 0.278),
        new THREE.Vector3(-0.044, 0.062, 0.292),
        new THREE.Vector3(0.0, 0.086, 0.296),
        new THREE.Vector3(0.044, 0.062, 0.292),
        new THREE.Vector3(0.088, 0.095, 0.278)
      ]);
      const Smile = new THREE.Mesh(
        new THREE.TubeGeometry(smileCurve, 20, 0.012, 8, false),
        darkInkMat
      );
      Smile.name = 'Smile';
      Head.add(Smile);
      bones.Smile = Smile;

      // Optional cute pink flower tucked on top of Shopkeeper's head
      if (hasHeadFlower) {
        const headFlower = createDaisy(0.065, PALETTE.blushPink);
        headFlower.name = 'Head_Blossom';
        headFlower.position.set(0.0, 0.325, 0.09);
        headFlower.rotation.x = 0.45;
        Head.add(headFlower);
      }

      // 6. Both Arms: Shoulder -> UpperArm -> Forearm -> Hand
      const upperArmLen = 0.20;
      const forearmLen = 0.18;

      [-1, 1].forEach(side => {
        const tag = side > 0 ? 'L' : 'R';

        const Shoulder = new THREE.Group();
        Shoulder.name = `Shoulder_${tag}`;
        Shoulder.position.set(side * 0.225, 0.24, 0.04);
        Torso.add(Shoulder);
        bones[`Shoulder_${tag}`] = Shoulder;

        // Overlapping Shoulder Joint Sphere
        const shSphere = new THREE.Mesh(new THREE.SphereGeometry(0.074, 12, 10), frogMat);
        shSphere.castShadow = true;
        Shoulder.add(shSphere);

        // UpperArm (pivoted at Shoulder origin, extends cleanly along -Y)
        const UpperArm = new THREE.Group();
        UpperArm.name = `UpperArm_${tag}`;
        Shoulder.add(UpperArm);
        bones[`UpperArm_${tag}`] = UpperArm;

        const uaMesh = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.062, upperArmLen - 0.04, 8, 12),
          frogMat
        );
        uaMesh.position.y = -upperArmLen / 2;
        uaMesh.castShadow = true;
        addOutline(uaMesh, 0.013);
        UpperArm.add(uaMesh);

        // Overlapping Elbow Joint Sphere at exact end of UpperArm
        const elbowSphere = new THREE.Mesh(new THREE.SphereGeometry(0.064, 12, 10), frogMat);
        elbowSphere.position.y = -upperArmLen;
        UpperArm.add(elbowSphere);

        // Forearm (pivoted at exact Elbow point)
        const Forearm = new THREE.Group();
        Forearm.name = `Forearm_${tag}`;
        Forearm.position.set(0, -upperArmLen, 0);
        UpperArm.add(Forearm);
        bones[`Forearm_${tag}`] = Forearm;

        const faMesh = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.056, forearmLen - 0.04, 8, 12),
          frogMat
        );
        faMesh.position.y = -forearmLen / 2;
        faMesh.castShadow = true;
        addOutline(faMesh, 0.012);
        Forearm.add(faMesh);

        // Overlapping Wrist Joint Sphere
        const wristSphere = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), frogMat);
        wristSphere.position.y = -forearmLen;
        Forearm.add(wristSphere);

        // Hand (pivoted at exact Wrist point, with cute webbed frog fingers)
        const Hand = new THREE.Group();
        Hand.name = `Hand_${tag}`;
        Hand.position.set(0, -forearmLen, 0);
        Forearm.add(Hand);
        bones[`Hand_${tag}`] = Hand;

        const palm = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), frogMat);
        palm.scale.set(1.12, 0.85, 0.72);
        palm.position.y = -0.025;
        palm.castShadow = true;
        Hand.add(palm);

        // 3 adorable rounded frog fingers
        [-0.036, 0, 0.036].forEach((fx, fi) => {
          const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.019, 0.035, 6, 8), frogMat);
          finger.position.set(fx, -0.065 - (fi === 1 ? 0.01 : 0), 0.012);
          finger.rotation.z = fx * 5.2;
          Hand.add(finger);
        });
      });

      // 7. Both Legs: Hip -> Thigh -> Foot
      const thighLen = 0.21;

      [-1, 1].forEach(side => {
        const tag = side > 0 ? 'L' : 'R';

        const Hip = new THREE.Group();
        Hip.name = `Hip_${tag}`;
        Hip.position.set(side * 0.165, -0.05, 0.03);
        Pelvis.add(Hip);
        bones[`Hip_${tag}`] = Hip;

        // Overlapping Hip Joint Sphere
        const hipSphere = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), frogMat);
        Hip.add(hipSphere);

        // Thigh
        const Thigh = new THREE.Group();
        Thigh.name = `Thigh_${tag}`;
        Hip.add(Thigh);
        bones[`Thigh_${tag}`] = Thigh;

        const thighMesh = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.076, thighLen - 0.04, 8, 12),
          frogMat
        );
        thighMesh.position.y = -thighLen / 2;
        thighMesh.castShadow = true;
        addOutline(thighMesh, 0.014);
        Thigh.add(thighMesh);

        // Overlapping Ankle/Knee Sphere
        const ankleSphere = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 8), frogMat);
        ankleSphere.position.y = -thighLen;
        Thigh.add(ankleSphere);

        // Foot (cute wide webbed frog foot)
        const Foot = new THREE.Group();
        Foot.name = `Foot_${tag}`;
        Foot.position.set(0, -thighLen, 0);
        Thigh.add(Foot);
        bones[`Foot_${tag}`] = Foot;

        const footPad = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), frogMat);
        footPad.scale.set(1.18, 0.52, 1.48);
        footPad.position.set(0, -0.015, 0.058);
        footPad.castShadow = true;
        addOutline(footPad, 0.012);
        Foot.add(footPad);

        // 3 webbed frog toes
        [-0.056, 0, 0.056].forEach((tx, ti) => {
          const toe = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), frogMat);
          toe.scale.set(0.85, 0.6, 1.35);
          toe.position.set(tx, -0.022, 0.145 + (ti === 1 ? 0.015 : 0));
          Foot.add(toe);
        });
      });

      // Build Real-Time Skeletal Rig Visualization Overlay for QA Verification
      const boneLinks = [
        ['Root', 'Pelvis'],
        ['Pelvis', 'Torso'],
        ['Torso', 'Neck'],
        ['Neck', 'Head'],
        ['Head', 'Eye_L'],
        ['Head', 'Eye_R'],
        ['Torso', 'Shoulder_L'],
        ['Shoulder_L', 'UpperArm_L'],
        ['UpperArm_L', 'Forearm_L'],
        ['Forearm_L', 'Hand_L'],
        ['Torso', 'Shoulder_R'],
        ['Shoulder_R', 'UpperArm_R'],
        ['UpperArm_R', 'Forearm_R'],
        ['Forearm_R', 'Hand_R'],
        ['Pelvis', 'Hip_L'],
        ['Hip_L', 'Thigh_L'],
        ['Thigh_L', 'Foot_L'],
        ['Pelvis', 'Hip_R'],
        ['Hip_R', 'Thigh_R'],
        ['Thigh_R', 'Foot_R']
      ];

      const overlay = createRigDebugOverlay(bones, boneLinks);
      rigOverlays.push(overlay);

      return { root: Root, bones, overlay };
    }

    /**
     * Creates a live-updating glowing joint-sphere & bone-line overlay attached directly to the rig.
     */
    function createRigDebugOverlay(bones, boneLinks) {
      const jointSphereGeo = new THREE.SphereGeometry(0.026, 10, 8);
      const jointMatMajor = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        depthTest: false,
        transparent: true,
        opacity: 0.95
      });
      const jointMatEnd = new THREE.MeshBasicMaterial({
        color: 0xffd54f,
        depthTest: false,
        transparent: true,
        opacity: 0.95
      });

      const jointSpheres = [];
      Object.entries(bones).forEach(([key, obj]) => {
        if (key.startsWith('Blush') || key === 'Smile' || key.startsWith('Eyelid')) return;
        const isEnd = key.startsWith('Hand') || key.startsWith('Foot') || key.startsWith('Eye');
        const sphere = new THREE.Mesh(jointSphereGeo, isEnd ? jointMatEnd : jointMatMajor);
        sphere.renderOrder = 999;
        sphere.visible = false;
        obj.add(sphere);
        jointSpheres.push(sphere);
      });

      // Dynamic LineSegments connecting every parent joint to its child joint in world space
      const positions = new Float32Array(boneLinks.length * 2 * 3);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        depthTest: false,
        transparent: true,
        opacity: 0.95
      });
      const boneLines = new THREE.LineSegments(lineGeo, lineMat);
      boneLines.name = 'Rig_Bone_Lines';
      boneLines.frustumCulled = false;
      boneLines.renderOrder = 998;
      boneLines.visible = false;

      const vA = new THREE.Vector3();
      const vB = new THREE.Vector3();

      return {
        boneLines,
        setVisible(flag) {
          boneLines.visible = flag;
          jointSpheres.forEach(s => { s.visible = flag; });
        },
        update() {
          if (!boneLines.visible) return;
          const attr = lineGeo.attributes.position;
          for (let i = 0; i < boneLinks.length; i++) {
            const [aKey, bKey] = boneLinks[i];
            const bA = bones[aKey];
            const bB = bones[bKey];
            if (!bA || !bB) continue;
            bA.getWorldPosition(vA);
            bB.getWorldPosition(vB);
            attr.setXYZ(i * 2, vA.x, vA.y, vA.z);
            attr.setXYZ(i * 2 + 1, vB.x, vB.y, vB.z);
          }
          attr.needsUpdate = true;
        }
      };
    }

    /**
     * Builds the cozy wooden stump stool, butter-cream cushion, woven rug, and separate 3D Open Hardcover Book
     * for Frog 1 (Reader).
     */
    function buildReaderSeatAndBook() {
      const seatGroup = new THREE.Group();
      seatGroup.name = 'Reader_Seat_Group';

      // Cozy woven cream mat on the grass
      const rug = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.024, 0.72),
        getToonMat(PALETTE.creamLight)
      );
      rug.name = 'Reader_Woven_Mat';
      rug.position.y = 0.012;
      rug.receiveShadow = true;
      seatGroup.add(rug);

      // Cute fringe tabs along left & right edges of the woven mat
      for (let i = -3; i <= 3; i++) {
        [-0.48, 0.48].forEach(fx => {
          const fringe = new THREE.Mesh(
            new THREE.BoxGeometry(0.055, 0.012, 0.032),
            getToonMat(PALETTE.creamWarm)
          );
          fringe.position.set(fx, 0.008, i * 0.095);
          seatGroup.add(fringe);
        });
      }

      // Rounded wooden stump stool
      const stump = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.32, 0.22, 16),
        getToonMat(PALETTE.woodMid)
      );
      stump.name = 'Reader_Wooden_Stump';
      stump.position.y = 0.12;
      stump.castShadow = true;
      stump.receiveShadow = true;
      addOutline(stump, 0.014);
      seatGroup.add(stump);

      // Plump butter-yellow seat cushion
      const cushion = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 16, 12),
        getToonMat(PALETTE.butterYellow)
      );
      cushion.name = 'Reader_Cushion';
      cushion.scale.set(1.06, 0.36, 1.06);
      cushion.position.y = 0.255;
      cushion.castShadow = true;
      cushion.receiveShadow = true;
      addOutline(cushion, 0.012);
      seatGroup.add(cushion);

      // Separate 3D Open Hardcover Book with layered cream pages & illustrated cover
      const book = new THREE.Group();
      book.name = 'Prop_OpenBook';
      book.rotation.order = 'YXZ';

      const coverTex = createBookCoverTexture();
      const pageTex = createBookPageTexture();

      // Book spine
      const spine = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.36, 10),
        getToonMat(PALETTE.sageDark)
      );
      spine.castShadow = true;
      book.add(spine);

      // Left & right open covers + layered cream page blocks
      [-1, 1].forEach(side => {
        const wing = new THREE.Group();
        wing.rotation.y = side * -0.44; // Open V-cradle faces the reader

        const cover = new THREE.Mesh(
          new THREE.BoxGeometry(0.25, 0.34, 0.022),
          side < 0
            ? new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.85 })
            : getToonMat(PALETTE.sageDark)
        );
        cover.position.set(side * 0.13, 0, -0.012);
        cover.castShadow = true;
        addOutline(cover, 0.010);
        wing.add(cover);

        // Layered cream page block
        const pageBlock = new THREE.Mesh(
          new THREE.BoxGeometry(0.235, 0.318, 0.034),
          getToonMat(PALETTE.creamWarm)
        );
        pageBlock.position.set(side * 0.124, 0, 0.015);
        wing.add(pageBlock);

        // Top illustrated page face
        const topPage = new THREE.Mesh(
          new THREE.PlaneGeometry(0.225, 0.308),
          new THREE.MeshBasicMaterial({ map: pageTex })
        );
        topPage.position.set(side * 0.124, 0, 0.034);
        wing.add(topPage);

        book.add(wing);
      });

      return { seatGroup, book };
    }

    // =========================================================================
    // 7. SCENE ASSEMBLY, LIGHTING & RENDERER INITIALIZATION
    // =========================================================================

    function initScene() {
      if (!stage) return;

      // 1. Renderer with alpha: true (transparent background support) & capped DPR <= 2
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(stage.clientWidth, stage.clientHeight);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.setClearColor(0x000000, 0);
      stage.appendChild(renderer.domElement);

      // 2. Scene & Shared Stylized Materials
      scene = new THREE.Scene();
      toonGradientMap = createStorybookGradientMap();
      outlineMaterial = new THREE.MeshBasicMaterial({
        color: PALETTE.outlineInk,
        side: THREE.BackSide
      });

      // 3. Camera & OrbitControls
      camera = new THREE.PerspectiveCamera(
        36,
        stage.clientWidth / Math.max(stage.clientHeight, 1),
        0.1,
        80
      );
      camera.position.copy(CAMERA_PRESETS.hero.pos);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.target.copy(CAMERA_PRESETS.hero.target);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.minDistance = 2.6;
      controls.maxDistance = 12.5;
      controls.minPolarAngle = 0.35;
      controls.maxPolarAngle = Math.PI * 0.52;
      controls.update();

      // Cancel active camera preset tween if user starts dragging manually
      controls.addEventListener('start', () => {
        appState.cameraTransition = null;
      });

      // 4. Soft Storybook Studio Lighting
      const hemiLight = new THREE.HemisphereLight(0xfff9ea, 0x8bb07c, 1.18);
      hemiLight.position.set(0, 10, 0);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.48);
      keyLight.position.set(5.2, 8.6, 6.2);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      const d = 5.2;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.025;
      scene.add(keyLight);

      // Gentle cool-warm fill light from opposite side for soft ambient occlusion depth
      const fillLight = new THREE.DirectionalLight(0xd9eef8, 0.45);
      fillLight.position.set(-5.8, 3.8, 3.5);
      scene.add(fillLight);

      // Subtle warm rim backlight so the floating silhouette pops cleanly against any website background
      const rimLight = new THREE.DirectionalLight(0xfbe7a2, 0.42);
      rimLight.position.set(0.5, 4.5, -6.5);
      scene.add(rimLight);

      // 5. Build Root Motion Groups
      parallaxGroup = new THREE.Group();
      parallaxGroup.name = 'Diorama_Parallax_Group';
      scene.add(parallaxGroup);

      floatGroup = new THREE.Group();
      floatGroup.name = 'Diorama_Float_Group';
      parallaxGroup.add(floatGroup);

      // 6. Populate Clean Named Scene Graph
      floatGroup.add(buildDioramaBase());
      floatGroup.add(buildStorefrontGroup());
      floatGroup.add(buildMerchandiseGroup());
      floatGroup.add(buildDecorGroup());

      // 7. Build Frog 1 — Reader Rig + Seat + Separate Prop_OpenBook
      const { seatGroup, book } = buildReaderSeatAndBook();
      seatGroup.position.set(-0.84, 0.0, 0.96);
      floatGroup.add(seatGroup);

      readerRig = createRiggedFrog({
        name: 'Frog_Reader_Rig',
        hasApron: false,
        hasHeadFlower: false
      });
      // Seated comfortably right on top of the cushion (y = 0.34)
      readerRig.root.position.set(-0.84, 0.28, 0.94);
      readerRig.root.rotation.y = 0.24;
      floatGroup.add(readerRig.root);

      // Separate Open Book Prop placed cleanly in front of Frog 1's hands
      propOpenBook = book;
      propOpenBook.position.set(-0.75, 0.74, 1.32);
      propOpenBook.rotation.set(-0.60, Math.PI + 0.24, 0.0);
      floatGroup.add(propOpenBook);

      // 8. Build Frog 2 — Shopkeeper Rig + Separate Prop_MerchItem on Side Display Shelf
      shopkeeperRig = createRiggedFrog({
        name: 'Frog_Shopkeeper_Rig',
        hasApron: true,
        hasHeadFlower: true
      });
      shopkeeperRig.root.position.set(0.76, 0.02, 0.78);
      shopkeeperRig.root.rotation.y = 0.28;
      floatGroup.add(shopkeeperRig.root);

      // Separate 3D Merchandise Item (Honey Jar) on Shopkeeper's upper display shelf
      propMerchItem = createCorkedJar(PALETTE.honeyAmber);
      propMerchItem.name = 'Prop_MerchItem';
      shopkeeperShelfRestPos.set(1.22, 0.75, 0.50);
      propMerchItem.position.copy(shopkeeperShelfRestPos);
      propMerchItem.scale.setScalar(1.06);
      floatGroup.add(propMerchItem);

      // Attach rig verification bone-line geometries to scene root (since they use world-space coordinates)
      rigOverlays.forEach(ov => scene.add(ov.boneLines));

      // Apply initial resting poses cleanly before first frame
      updateReaderFrogAnimation(0);
      updateShopkeeperFrogAnimation(0);

      renderer.render(scene, camera);
      const initialTris = renderer.info.render.triangles;
      callbacks.onReady?.({ tris: initialTris });
    }

    // =========================================================================
    // 8. INDEPENDENT ANIMATION CLIPS (Store_Idle, Frog_Reader_Idle, Frog_Shopkeeper_Idle)
    // =========================================================================

    /**
     * Smooth periodic eyelid blink envelope returning [0 = open, 1 = closed].
     */
    function computeBlinkFactor(t, period = 4.2, offset = 0.0) {
      const cycle = (t + offset) % period;
      const blinkDur = 0.22;
      if (cycle < blinkDur) {
        return Math.sin((cycle / blinkDur) * Math.PI);
      }
      // Occasional natural double-blink on every 3rd cycle
      const doubleCycle = (t + offset) % (period * 3);
      if (doubleCycle > blinkDur + 0.14 && doubleCycle < blinkDur * 2 + 0.14) {
        return Math.sin(((doubleCycle - (blinkDur + 0.14)) / blinkDur) * Math.PI);
      }
      return 0;
    }

    /**
     * Clip 1: Store_Idle
     * Gentle floating/bobbing diorama motion, pendulum sway for lanterns/tote/bunting,
     * leaf rustle, ripple shimmer, and subtle awning flutter.
     */
    function updateStoreIdleAnimation(t) {
      // Gentle hero-section floating bob & micro-tilt
      floatGroup.position.y = Math.sin(t * 1.15) * 0.11;
      floatGroup.rotation.z = Math.sin(t * 0.72) * 0.018;
      floatGroup.rotation.x = Math.cos(t * 0.85) * 0.014;

      // Subtle ripple wave across the individual 3D awning slats
      for (let i = 0; i < awningSlats.length; i++) {
        const slat = awningSlats[i];
        slat.rotation.x = slat.userData.baseRotX + Math.sin(t * 2.1 + slat.userData.phase) * 0.022;
      }

      // Pendulum sway on hanging lanterns, tote bag, bell, ivy pot & bunting flags
      for (let i = 0; i < swingingProps.length; i++) {
        const sp = swingingProps[i];
        const { axis, amp, speed, phase, base } = sp.userData;
        const swing = base + Math.sin(t * speed + phase) * amp;
        if (axis === 'z') sp.rotation.z = swing;
        else sp.rotation.x = swing;
      }

      // Gentle breeze rustling in plant leaves & ground daisies
      for (let i = 0; i < rustlingLeaves.length; i++) {
        const lf = rustlingLeaves[i];
        const { baseRx, baseRz, phase, amp } = lf.userData;
        lf.rotation.x = baseRx + Math.sin(t * 1.9 + phase) * amp;
        lf.rotation.z = baseRz + Math.cos(t * 1.5 + phase) * (amp * 0.7);
      }

      // Subtle puddle water ripple expansion & fade
      for (let i = 0; i < rippleRings.length; i++) {
        const ring = rippleRings[i];
        const wave = ((t * 0.42 + ring.userData.phase) % 1);
        const s = 0.82 + wave * 0.42;
        ring.scale.set(s, s, 1);
        ring.material.opacity = (1 - wave) * 0.48;
      }

      // Soft cozy lantern candle-like glow pulse
      for (let i = 0; i < lanternLights.length; i++) {
        lanternLights[i].intensity = 1.32 + Math.sin(t * 3.1 + i * 2.0) * 0.14;
      }
    }

    function dampEuler(bone, tx, ty, tz, alpha) {
      bone.rotation.x = THREE.MathUtils.lerp(bone.rotation.x, tx, alpha);
      bone.rotation.y = THREE.MathUtils.lerp(bone.rotation.y, ty, alpha);
      bone.rotation.z = THREE.MathUtils.lerp(bone.rotation.z, tz, alpha);
    }

    /**
     * Reader Frog Animations:
     *   - 'read'     : Cozy seated reading with left-to-right page scan & breathing
     *   - 'pageturn' : Reaches right hand up to turn a page with a delighted nod
     *   - 'bounce'   : Joyful seated ribbit bounce on the cushion
     */
    function updateReaderFrogAnimation(t, alpha = 0.18) {
      const b = readerRig.bones;
      const mode = appState.readerMode;

      // Seated leg posture
      dampEuler(b.Hip_L, -1.26, 0.36, 0.24, alpha);
      dampEuler(b.Thigh_L, 0.0, 0.0, 0.0, alpha);
      dampEuler(b.Foot_L, 1.12, 0.12, 0.0, alpha);

      dampEuler(b.Hip_R, -1.26, -0.36, -0.24, alpha);
      dampEuler(b.Thigh_R, 0.0, 0.0, 0.0, alpha);
      dampEuler(b.Foot_R, 1.12, -0.12, 0.0, alpha);

      const breath = Math.sin(t * 1.85);
      const blink = computeBlinkFactor(t, 4.3, 0.6);

      if (mode === 'pageturn') {
        const p = (t % 3.2) / 3.2;
        const turnArc = Math.sin(p * Math.PI);
        const sweepAcross = Math.cos(p * Math.PI);

        readerRig.root.position.y = THREE.MathUtils.lerp(readerRig.root.position.y, 0.28 + turnArc * 0.025, alpha);
        b.Torso.position.y = 0.14 + breath * 0.008 + turnArc * 0.012;
        b.Torso.scale.set(1 + breath * 0.022, 1 + breath * 0.018, 1 + breath * 0.024);
        dampEuler(b.Torso, 0.06 - turnArc * 0.05, -sweepAcross * 0.06, 0.0, alpha);

        dampEuler(b.Neck, 0.10, 0.0, 0.0, alpha);
        dampEuler(b.Head, 0.20 + Math.sin(p * Math.PI * 2) * 0.08, -sweepAcross * 0.16, turnArc * 0.07, alpha);

        const lidAngle = THREE.MathUtils.lerp(-1.48, -0.35, Math.max(blink, turnArc * 0.65));
        b.Eyelid_L.rotation.x = lidAngle;
        b.Eyelid_R.rotation.x = lidAngle;

        dampEuler(b.Shoulder_L, -0.92, 0.08, -0.24, alpha);
        dampEuler(b.Forearm_L, -0.62, 0.0, -0.26, alpha);
        dampEuler(b.Hand_L, 0.18, 0.2, 0.0, alpha);

        dampEuler(b.Shoulder_R, -0.92 - turnArc * 0.42, -0.08 - sweepAcross * 0.28, 0.24 - turnArc * 0.18, alpha);
        dampEuler(b.Forearm_R, -0.62 - turnArc * 0.28, 0.0, 0.26 + sweepAcross * 0.22, alpha);
        dampEuler(b.Hand_R, 0.18 - turnArc * 0.25, -0.2 + sweepAcross * 0.3, 0.0, alpha);

        if (propOpenBook) {
          propOpenBook.position.set(-0.75, 0.74 + turnArc * 0.02, 1.32);
          propOpenBook.rotation.set(-0.60 + turnArc * 0.05, Math.PI + 0.24, -sweepAcross * 0.05);
        }
      } else if (mode === 'bounce') {
        const hopPhase = Math.abs(Math.sin(t * 4.2));
        const sway = Math.sin(t * 2.1);

        readerRig.root.position.y = THREE.MathUtils.lerp(readerRig.root.position.y, 0.28 + hopPhase * 0.065, alpha);
        b.Torso.position.y = 0.14 + hopPhase * 0.015;
        b.Torso.scale.set(1.03 - hopPhase * 0.03, 0.97 + hopPhase * 0.05, 1.03 - hopPhase * 0.03);
        dampEuler(b.Torso, 0.02 - hopPhase * 0.08, sway * 0.08, sway * 0.06, alpha);

        dampEuler(b.Neck, 0.05, 0.0, 0.0, alpha);
        dampEuler(b.Head, 0.12 - hopPhase * 0.16, sway * 0.14, sway * 0.09, alpha);

        const lidAngle = THREE.MathUtils.lerp(-1.48, -0.25, Math.max(blink, 0.55));
        b.Eyelid_L.rotation.x = lidAngle;
        b.Eyelid_R.rotation.x = lidAngle;

        dampEuler(b.Shoulder_L, -0.88 - hopPhase * 0.15, 0.12, -0.32 - hopPhase * 0.12, alpha);
        dampEuler(b.Forearm_L, -0.58, 0.0, -0.26, alpha);
        dampEuler(b.Hand_L, 0.18, 0.2, 0.0, alpha);

        dampEuler(b.Shoulder_R, -0.88 - hopPhase * 0.15, -0.12, 0.32 + hopPhase * 0.12, alpha);
        dampEuler(b.Forearm_R, -0.58, 0.0, 0.26, alpha);
        dampEuler(b.Hand_R, 0.18, -0.2, 0.0, alpha);

        if (propOpenBook) {
          propOpenBook.position.set(-0.75, 0.74 + hopPhase * 0.055, 1.32);
          propOpenBook.rotation.set(-0.60 - hopPhase * 0.06, Math.PI + 0.24 + sway * 0.06, sway * 0.05);
        }
      } else {
        const scan = Math.sin(t * 0.85);
        readerRig.root.position.y = THREE.MathUtils.lerp(readerRig.root.position.y, 0.28, alpha);
        b.Torso.position.y = 0.14 + breath * 0.008;
        b.Torso.scale.set(1 + breath * 0.022, 1 + breath * 0.018, 1 + breath * 0.024);
        dampEuler(b.Torso, 0.08 + Math.sin(t * 0.9) * 0.02, 0.0, 0.0, alpha);

        dampEuler(b.Neck, 0.12, 0.0, 0.0, alpha);
        dampEuler(b.Head, 0.24 + Math.sin(t * 1.7) * 0.035, scan * 0.15, Math.cos(t * 0.85) * 0.05, alpha);

        const lidAngle = THREE.MathUtils.lerp(-1.48, 0.14, blink);
        b.Eyelid_L.rotation.x = lidAngle;
        b.Eyelid_R.rotation.x = lidAngle;

        const bookSwayY = Math.sin(t * 1.35) * 0.014 + breath * 0.005;
        const bookTiltZ = Math.sin(t * 0.85) * 0.03;

        dampEuler(b.Shoulder_L, -0.92 + bookSwayY * 2.2, 0.08, -0.24, alpha);
        dampEuler(b.UpperArm_L, 0, 0, 0, alpha);
        dampEuler(b.Forearm_L, -0.62, 0.0, -0.26, alpha);
        dampEuler(b.Hand_L, 0.18, 0.2, 0.0, alpha);

        dampEuler(b.Shoulder_R, -0.92 + bookSwayY * 2.2, -0.08, 0.24, alpha);
        dampEuler(b.UpperArm_R, 0, 0, 0, alpha);
        dampEuler(b.Forearm_R, -0.62, 0.0, 0.26, alpha);
        dampEuler(b.Hand_R, 0.18, -0.2, 0.0, alpha);

        if (propOpenBook) {
          propOpenBook.position.set(-0.75, 0.74 + bookSwayY, 1.32);
          propOpenBook.rotation.set(-0.60 + Math.sin(t * 1.35) * 0.025, Math.PI + 0.24 + scan * 0.04, bookTiltZ);
        }
      }
    }

    /**
     * Shopkeeper Frog Animations:
     *   - 'tidy'  : Reaches to shelf, lifts & straightens honey jar, admires it
     *   - 'wave'  : Enthusiastic friendly wave toward visitors with warm head tilt
     *   - 'dance' : Joyful little shopkeeper hop-sway & happy clap
     */
    function updateShopkeeperFrogAnimation(t, alpha = 0.18) {
      const b = shopkeeperRig.bones;
      const mode = appState.shopkeeperMode;
      const breath = Math.sin(t * 2.0 + 1.1);
      const blink = computeBlinkFactor(t, 3.9, 2.2);

      if (mode === 'wave') {
        const wave = Math.sin(t * 6.5);
        const bounce = Math.abs(Math.sin(t * 3.25));

        shopkeeperRig.root.position.y = THREE.MathUtils.lerp(shopkeeperRig.root.position.y, 0.02 + bounce * 0.025, alpha);
        dampEuler(b.Hip_L, -bounce * 0.06, 0.14, 0.05, alpha);
        dampEuler(b.Hip_R, -bounce * 0.06, -0.14, -0.05, alpha);
        dampEuler(b.Foot_L, bounce * 0.06, 0, 0, alpha);
        dampEuler(b.Foot_R, bounce * 0.06, 0, 0, alpha);

        b.Torso.position.y = 0.14 + breath * 0.008;
        b.Torso.scale.set(1 + breath * 0.022, 1 + breath * 0.018, 1 + breath * 0.022);
        dampEuler(b.Torso, -0.04, -0.12, 0.06 + wave * 0.03, alpha);

        dampEuler(b.Neck, 0.0, -0.08, 0.0, alpha);
        dampEuler(b.Head, -0.06, -0.16, 0.10 + wave * 0.05, alpha);

        const lidAngle = THREE.MathUtils.lerp(-1.48, -0.32, Math.max(blink, 0.45));
        b.Eyelid_L.rotation.x = lidAngle;
        b.Eyelid_R.rotation.x = lidAngle;

        dampEuler(b.Shoulder_R, -0.32, 0.15, -2.15 + wave * 0.34, alpha);
        dampEuler(b.Forearm_R, -0.25, 0.0, -0.35 + wave * 0.25, alpha);
        dampEuler(b.Hand_R, 0.0, 0.0, wave * 0.22, alpha);

        dampEuler(b.Shoulder_L, -0.18, 0.10, 0.36, alpha);
        dampEuler(b.Forearm_L, -0.52, 0.0, -0.18, alpha);
        dampEuler(b.Hand_L, 0.0, 0.0, 0.0, alpha);

        if (propMerchItem) {
          propMerchItem.position.lerp(shopkeeperShelfRestPos, alpha);
          dampEuler(propMerchItem, 0, 0, 0, alpha);
        }
      } else if (mode === 'dance') {
        const beat = t * 4.4;
        const hop = Math.abs(Math.sin(beat));
        const sideSway = Math.sin(beat * 0.5);
        const clap = (Math.sin(beat * 2.0) + 1) * 0.5;

        shopkeeperRig.root.position.y = THREE.MathUtils.lerp(shopkeeperRig.root.position.y, 0.02 + hop * 0.055, alpha);
        dampEuler(b.Hip_L, -hop * 0.10, 0.16, 0.06, alpha);
        dampEuler(b.Hip_R, -hop * 0.10, -0.16, -0.06, alpha);
        dampEuler(b.Foot_L, hop * 0.10, 0, 0, alpha);
        dampEuler(b.Foot_R, hop * 0.10, 0, 0, alpha);

        b.Torso.position.y = 0.14 + hop * 0.012;
        b.Torso.scale.set(1.02 - hop * 0.02, 0.98 + hop * 0.04, 1.02 - hop * 0.02);
        dampEuler(b.Torso, -0.05, sideSway * 0.22, sideSway * 0.12, alpha);

        dampEuler(b.Neck, 0.0, sideSway * 0.10, 0.0, alpha);
        dampEuler(b.Head, -0.08 - hop * 0.08, sideSway * 0.18, -sideSway * 0.12, alpha);

        const lidAngle = THREE.MathUtils.lerp(-1.48, -0.28, Math.max(blink, 0.55));
        b.Eyelid_L.rotation.x = lidAngle;
        b.Eyelid_R.rotation.x = lidAngle;

        dampEuler(b.Shoulder_L, -0.78, 0.25 + clap * 0.28, 0.42 - clap * 0.25, alpha);
        dampEuler(b.Forearm_L, -0.68, 0.0, -0.35 - clap * 0.22, alpha);
        dampEuler(b.Hand_L, 0.1, 0.2, 0.0, alpha);

        dampEuler(b.Shoulder_R, -0.78, -0.25 - clap * 0.28, -0.42 + clap * 0.25, alpha);
        dampEuler(b.Forearm_R, -0.68, 0.0, 0.35 + clap * 0.22, alpha);
        dampEuler(b.Hand_R, 0.1, -0.2, 0.0, alpha);

        if (propMerchItem) {
          propMerchItem.position.lerp(shopkeeperShelfRestPos, alpha);
          dampEuler(propMerchItem, 0, 0, 0, alpha);
        }
      } else {
        shopkeeperRig.root.position.y = THREE.MathUtils.lerp(shopkeeperRig.root.position.y, 0.02, alpha);
        dampEuler(b.Hip_L, 0.0, 0.14, 0.05, alpha);
        dampEuler(b.Thigh_L, 0.0, 0.0, 0.0, alpha);
        dampEuler(b.Foot_L, 0.0, 0.0, 0.0, alpha);

        dampEuler(b.Hip_R, 0.0, -0.14, -0.05, alpha);
        dampEuler(b.Thigh_R, 0.0, 0.0, 0.0, alpha);
        dampEuler(b.Foot_R, 0.0, 0.0, 0.0, alpha);

        const cycleDur = 5.2;
        const p = (t % cycleDur) / cycleDur;
        const smooth = (x) => x * x * (3 - 2 * x);

        let reach = 0;
        let lift = 0;
        let tidyTwist = 0;

        if (p < 0.22) {
          reach = smooth(p / 0.22);
        } else if (p < 0.68) {
          reach = 1.0;
          const mid = (p - 0.22) / 0.46;
          lift = Math.sin(mid * Math.PI);
          tidyTwist = Math.sin(mid * Math.PI * 2) * 0.22;
        } else if (p < 0.86) {
          reach = 1.0 - smooth((p - 0.68) / 0.18);
        } else {
          reach = 0;
        }

        b.Torso.position.y = 0.14 + breath * 0.008;
        b.Torso.scale.set(1 + breath * 0.022, 1 + breath * 0.018, 1 + breath * 0.022);
        dampEuler(b.Torso, 0.0, reach * 0.12, -0.04 - reach * 0.05 + Math.sin(t * 1.1) * 0.025, alpha);

        const admireNod = p > 0.72 ? Math.sin(((p - 0.72) / 0.28) * Math.PI) * 0.14 : 0;
        dampEuler(b.Neck, 0.0, reach * 0.12, 0.0, alpha);
        dampEuler(b.Head, -0.04 + admireNod - lift * 0.06, 0.14 + reach * 0.22, Math.sin(t * 1.2) * 0.045, alpha);

        const lidAngle = THREE.MathUtils.lerp(-1.48, 0.14, blink);
        b.Eyelid_L.rotation.x = lidAngle;
        b.Eyelid_R.rotation.x = lidAngle;

        dampEuler(
          b.Shoulder_L,
          -0.38 - reach * 0.22 - lift * 0.14,
          0.18,
          1.15 + reach * 0.34 + lift * 0.18,
          alpha
        );
        dampEuler(b.UpperArm_L, 0, 0, 0, alpha);
        dampEuler(b.Forearm_L, -0.36 - reach * 0.18, 0.0, 0.24 + lift * 0.12, alpha);
        dampEuler(b.Hand_L, 0.15, tidyTwist * 0.5, 0.0, alpha);

        dampEuler(b.Shoulder_R, -0.22 + Math.sin(t * 1.4) * 0.06, 0.0, -0.34 - reach * 0.08, alpha);
        dampEuler(b.UpperArm_R, 0, 0, 0, alpha);
        dampEuler(b.Forearm_R, -0.48 - Math.sin(t * 1.4) * 0.08, 0.0, 0.18, alpha);
        dampEuler(b.Hand_R, 0.0, 0.0, 0.0, alpha);

        if (propMerchItem) {
          propMerchItem.position.set(
            shopkeeperShelfRestPos.x - lift * 0.025,
            shopkeeperShelfRestPos.y + lift * 0.075,
            shopkeeperShelfRestPos.z + lift * 0.018
          );
          propMerchItem.rotation.set(
            lift * 0.06,
            tidyTwist,
            -lift * 0.07
          );
        }
      }
    }


  let rafId = 0;
  let disposed = false;
  const reduceMotionQuery = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function transitionCameraTo(presetKey) {
    const preset = CAMERA_PRESETS[presetKey];
    if (!preset || !camera || !controls) return;
    if (reduceMotionQuery?.matches) {
      camera.position.copy(preset.pos);
      controls.target.copy(preset.target);
      controls.update();
      appState.cameraTransition = null;
      return;
    }
    appState.cameraTransition = {
      startPos: camera.position.clone(),
      endPos: preset.pos.clone(),
      startTarget: controls.target.clone(),
      endTarget: preset.target.clone(),
      progress: 0,
    };
  }

  function setClipEnabled(clipName, enabled) {
    if (clipName in appState.clips) {
      appState.clips[clipName] = Boolean(enabled);
    }
  }

  function setRigOverlay(enabled) {
    appState.showRigOverlay = Boolean(enabled);
    rigOverlays.forEach((ov) => ov.setVisible(appState.showRigOverlay));
  }

  function handleResize() {
    if (!renderer || !camera || !stage) return;
    const w = Math.max(stage.clientWidth, 1);
    const h = Math.max(stage.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function onPointerMove(e) {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    appState.mouseNDC.set(nx, ny);
  }

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(handleResize);
    ro.observe(stage);
  }
  window.addEventListener('resize', handleResize);
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const clock = new THREE.Clock();
  let fpsFrames = 0;
  let fpsAccum = 0;

  function animate() {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);

    const dt = Math.min(clock.getDelta(), 0.05);
    const blendAlpha = 1 - Math.exp(-dt * 10.0);
    const reduced = Boolean(reduceMotionQuery?.matches);

    if (!reduced) {
      if (appState.clips.Store_Idle) {
        appState.clipTime.Store_Idle += dt;
        updateStoreIdleAnimation(appState.clipTime.Store_Idle);
      }
      if (appState.clips.Frog_Reader_Idle) {
        appState.clipTime.Frog_Reader_Idle += dt;
        const readerModes = ['read', 'pageturn', 'bounce'];
        appState.readerMode = readerModes[Math.floor(appState.clipTime.Frog_Reader_Idle / 4.5) % readerModes.length];
        updateReaderFrogAnimation(appState.clipTime.Frog_Reader_Idle, blendAlpha);
      }
      if (appState.clips.Frog_Shopkeeper_Idle) {
        appState.clipTime.Frog_Shopkeeper_Idle += dt;
        const shopModes = ['tidy', 'wave', 'dance'];
        appState.shopkeeperMode = shopModes[Math.floor(appState.clipTime.Frog_Shopkeeper_Idle / 4.5) % shopModes.length];
        updateShopkeeperFrogAnimation(appState.clipTime.Frog_Shopkeeper_Idle, blendAlpha);
      }

      appState.smoothMouse.lerp(appState.mouseNDC, 1 - Math.exp(-dt * 4.5));
      parallaxGroup.rotation.y = appState.smoothMouse.x * 0.14;
      parallaxGroup.rotation.x = appState.smoothMouse.y * 0.065;
    }

    if (appState.cameraTransition) {
      const tr = appState.cameraTransition;
      tr.progress = Math.min(tr.progress + dt * 1.9, 1);
      const ease = 1 - Math.pow(1 - tr.progress, 3);
      camera.position.lerpVectors(tr.startPos, tr.endPos, ease);
      controls.target.lerpVectors(tr.startTarget, tr.endTarget, ease);
      if (tr.progress >= 1) {
        appState.cameraTransition = null;
      }
    }

    controls.update();

    if (appState.showRigOverlay) {
      scene.updateMatrixWorld(true);
      for (let i = 0; i < rigOverlays.length; i++) {
        rigOverlays[i].update();
      }
    }

    renderer.render(scene, camera);

    fpsFrames++;
    fpsAccum += dt;
    if (fpsAccum >= 0.5) {
      const fps = Math.round(fpsFrames / fpsAccum);
      const tris = renderer.info.render.triangles;
      callbacks.onStats?.({ fps, tris });
      fpsFrames = 0;
      fpsAccum = 0;
    }
  }

  try {
    initScene();
    animate();
  } catch (err) {
    callbacks.onError?.(err);
  }

  return {
    transitionCameraTo,
    setClipEnabled,
    setRigOverlay,
    resize: handleResize,
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      controls?.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === stage) {
        stage.removeChild(renderer.domElement);
      }
    },
  };
}
