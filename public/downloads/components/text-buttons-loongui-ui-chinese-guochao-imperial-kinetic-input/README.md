# LoongUI (龙韵UI) — Chinese Guochao & Imperial Kinetic Input

LoongUI transforms standard text inputs into living Chinese ink-and-lantern canvases. Every keystroke tracks your exact blinking caret to launch glowing Kongming sky lanterns,…

Dependencies: Standalone (zero external packages), HTML5 Canvas 2D, Web Audio API
Framework compatibility: Vanilla HTML/CSS/JS

## Files
- `text-buttons-loongui-ui-chinese-guochao-imperial-kinetic-input.html`
- `text-buttons-loongui-ui-chinese-guochao-imperial-kinetic-input.css`
- `text-buttons-loongui-ui-chinese-guochao-imperial-kinetic-input.js`
- `index.html`

## Installation
1. original-source.html preserves the complete original page for reference.
2. This source includes document-wide CSS or full-page effects. Keep it isolated: place index.html at components/<component-id>/index.html and mount that page in an iframe so its styles and scripts cannot alter the host app.
3. This source is verified for Vanilla HTML/CSS/JS. Keep its original markup and script model; do not convert it to an unsupported framework.
4. Preserve its interactions: input (spawns caret-tracked canvas particles); keydown (mode & burst physics); resize / devicePixelRatio canvas scaling.
5. Customization tokens: --font-sans, --font-display, --font-calligraphy, --font-mono, --bg, --bg-elev, --bg-card, --bg-stage.
6. This source references these external URLs; keep them intact and confirm they remain reachable: https://fonts.googleapis.com, https://fonts.gstatic.com, https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Ma+Shan+Zheng&display=swap.
7. Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.

Source: https://animora-psi-neon.vercel.app (Animora component marketplace)
Customization: --font-sans, --font-display, --font-calligraphy, --font-mono, --bg, --bg-elev, --bg-card, --bg-stage
