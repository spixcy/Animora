# Panda Loading — 3D Interactive Sticker & VFX Docs

Docs / Copy CSS, 3D Rig & Agent Prompt

Dependencies: Three.js r128, Tailwind CSS (Play CDN), Web Audio API
Framework compatibility: Vanilla HTML/CSS/JS

## Files
- `loaders-panda-3d-loading.html`
- `loaders-panda-3d-loading.css`
- `loaders-panda-3d-loading.js`
- `index.html`

## Installation
1. original-source.html preserves the complete original page for reference.
2. This source includes document-wide CSS or full-page effects. Keep it isolated: place index.html at components/<component-id>/index.html and mount that page in an iframe so its styles and scripts cannot alter the host app.
3. This source is verified for Vanilla HTML/CSS/JS. Keep its original markup and script model; do not convert it to an unsupported framework.
4. Load these verified runtime scripts before the component script, once per application: <script src="https://cdn.tailwindcss.com"></script> <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
5. Preserve its interactions: click (triggers 3D panda bounce & loading pulse); pointerenter / pointerleave (spring tilt & wake); resize (syncs Three.js WebGL renderer).
6. Customization tokens: --bg-cream, --fur-cream, --espresso-brown, --sage-disc, --bamboo-green, --bamboo-node, --leaf-deep, --blush-pink.
7. The isolated page owns its Three.js renderer and animation loop; do not start a second loop in the host. Removing the iframe tears down that document.
8. This source references these external URLs; keep them intact and confirm they remain reachable: https://cdn.tailwindcss.com, https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js, https://fonts.googleapis.com, https://fonts.gstatic.com, https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Nunito:wght@600;700;800;900&display=swap.
9. Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.

Source: https://animora-psi-neon.vercel.app (Animora component marketplace)
Customization: --bg-cream, --fur-cream, --espresso-brown, --sage-disc, --bamboo-green, --bamboo-node, --leaf-deep, --blush-pink
