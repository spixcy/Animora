# Mochi — The Cozy Cat Sakuga Navigation Playground (Calibrated Cel Variant)

Interactive 3D character pill navigation bar powered by Three.js with spring hover, click sakuga squash-and-stretch, and VFX bursts.

Dependencies: Three.js r128, Tailwind CSS (Play CDN), HTML5 Canvas 2D, Web Audio API
Framework compatibility: Vanilla HTML/CSS/JS

## Files
- `3d-buttons-mochi-the-cozy-cat-sakuga-navigation-playground-1.html`
- `3d-buttons-mochi-the-cozy-cat-sakuga-navigation-playground-1.css`
- `3d-buttons-mochi-the-cozy-cat-sakuga-navigation-playground-1.js`
- `index.html`

## Installation
1. original-source.html preserves the complete original page for reference.
2. This source includes document-wide CSS or full-page effects. Keep it isolated: place index.html at components/<component-id>/index.html and mount that page in an iframe so its styles and scripts cannot alter the host app.
3. This source is verified for Vanilla HTML/CSS/JS. Keep its original markup and script model; do not convert it to an unsupported framework.
4. Load these verified runtime scripts before the component script, once per application: <script src="https://cdn.tailwindcss.com"></script> <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
5. Preserve its interactions: click (activates nav pill & triggers 3D sakuga animation); pointerenter / pointerleave (hover preview & sparkles); resize (syncs Three.js WebGL camera & viewport).
6. Customization tokens: --bg-cream, --ink-navy, --periwinkle, --periwinkle-soft, --calico-cream, --calico-orange, --calico-brown, --star-gold.
7. The isolated page owns its Three.js renderer and animation loop; do not start a second loop in the host. Removing the iframe tears down that document.
8. This source references these external URLs; keep them intact and confirm they remain reachable: https://cdn.tailwindcss.com, https://fonts.googleapis.com, https://fonts.gstatic.com, https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Nunito:wght@600;700;800&display=swap, https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js, https://unpkg.com/three@0.128.0/build/three.min.js.
9. Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.

Source: https://animora-psi-neon.vercel.app (Animora component marketplace)
Customization: --bg-cream, --ink-navy, --periwinkle, --periwinkle-soft, --calico-cream, --calico-orange, --calico-brown, --star-gold
