# Warm Design Tokens

The core Animora color, border, radius, and hard-offset shadow CSS custom properties.

Dependencies: Standalone (zero external packages)
Framework compatibility: Vanilla HTML/CSS/JS

## Files
- `warm-design-tokens.html`
- `warm-design-tokens.css`
- `index.html`

## Installation
1. This source includes document-wide CSS or full-page effects. Keep it isolated: place index.html at components/<component-id>/index.html and mount that page in an iframe so its styles and scripts cannot alter the host app.
2. This source is verified for Vanilla HTML/CSS/JS. Keep its original markup and script model; do not convert it to an unsupported framework.
3. Preserve its interactions: CSS hover/focus transitions.
4. Customization tokens: --bg-page, --bg-cream, --sage-dark, --accent-butter, --accent-matcha, --accent-blush, --shadow-card.
5. Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.

Source: https://animora-psi-neon.vercel.app (Animora component marketplace)
Customization: --bg-page, --bg-cream, --sage-dark, --accent-butter, --accent-matcha, --accent-blush, --shadow-card
