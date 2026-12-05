# Celestial Seasons Input

A high-DPI, caret-tracking interactive text input that erupts with vector-drawn ringed planets, moons, cherry blossoms, solar flares, autumn maple leaves, and geometric snowfl…

Dependencies: Tailwind CSS (Play CDN), HTML5 Canvas 2D, Web Audio API
Framework compatibility: Vanilla HTML/CSS/JS

## Files
- `text-buttons-solsticeui-celestial-seasons-input.html`
- `text-buttons-solsticeui-celestial-seasons-input.css`
- `text-buttons-solsticeui-celestial-seasons-input.js`
- `index.html`

## Installation
1. original-source.html preserves the complete original page for reference.
2. This source includes document-wide CSS or full-page effects. Keep it isolated: place index.html at components/<component-id>/index.html and mount that page in an iframe so its styles and scripts cannot alter the host app.
3. This source is verified for Vanilla HTML/CSS/JS. Keep its original markup and script model; do not convert it to an unsupported framework.
4. Load these verified runtime scripts before the component script, once per application: <script src="https://cdn.tailwindcss.com"></script>
5. Preserve its interactions: input (spawns caret-tracked canvas particles); keydown (mode & burst physics); resize / devicePixelRatio canvas scaling.
6. Customization tokens: --bg-page, --text-primary, --dot-color, --glow-a, --glow-b.
7. This source references these external URLs; keep them intact and confirm they remain reachable: https://cdn.tailwindcss.com, https://fonts.googleapis.com, https://fonts.gstatic.com, https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap.
8. Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.

Source: https://animora-psi-neon.vercel.app (Animora component marketplace)
Customization: --bg-page, --text-primary, --dot-color, --glow-a, --glow-b
