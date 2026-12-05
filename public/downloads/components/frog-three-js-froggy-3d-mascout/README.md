# Froggy Puddle Store — 3D Interactive Diorama

Step into a floating rainy-day nook filled with warm lantern glow, hand-bound storybooks, honey jars, and two busy little frogs.

Dependencies: Three.js r160 (ES Module), Tailwind CSS (Play CDN), HTML5 Canvas 2D
Framework compatibility: Vanilla HTML/CSS/JS

## Files
- `frog-three-js-froggy-3d-mascout.html`
- `frog-three-js-froggy-3d-mascout.css`
- `frog-three-js-froggy-3d-mascout.js`
- `index.html`

## Installation
1. original-source.html preserves the complete original page for reference.
2. This source includes document-wide CSS or full-page effects. Keep it isolated: place index.html at components/<component-id>/index.html and mount that page in an iframe so its styles and scripts cannot alter the host app.
3. This source is verified for Vanilla HTML/CSS/JS. Keep its original markup and script model; do not convert it to an unsupported framework.
4. Load these verified runtime scripts before the component script, once per application: <script src="https://cdn.tailwindcss.com"></script> <script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
      "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
    }
  }
</script>
5. Preserve its interactions: pointermove (damped diorama parallax); OrbitControls drag & scroll; camera preset transitions.
6. Customization tokens: --sage-dark, --sage-mid, --sage-light, --cream-bg, --cream-warm, --butter, --wood-dark, --wood-mid.
7. The isolated page owns its Three.js renderer and animation loop; do not start a second loop in the host. Removing the iframe tears down that document.
8. This source references these external URLs; keep them intact and confirm they remain reachable: https://fonts.googleapis.com, https://fonts.gstatic.com, https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;600;700;800&display=swap, https://cdn.tailwindcss.com.
9. Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.

Source: https://animora-psi-neon.vercel.app (Animora component marketplace)
Customization: --sage-dark, --sage-mid, --sage-light, --cream-bg, --cream-warm, --butter, --wood-dark, --wood-mid
