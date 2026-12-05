# Leafy Tabs

Soft rounded pill tabs with keyboard arrow support for browsing collections.

Dependencies: Standalone (zero external packages)
Framework compatibility: Vanilla HTML/CSS/JS

## Files
- `leaf-tabs.html`
- `leaf-tabs.css`
- `leaf-tabs.js`

## Installation
1. Load the stylesheet from your app entry point (Vite: import it from the entry file; plain HTML: link it in <head>; Next.js: import global CSS from the app root).
2. Load the JavaScript only after its markup exists. Plain HTML uses a defer script after the markup. Keep initialization single-instance and clean up listeners/animation loops if the source is mounted and removed repeatedly.
3. This source is verified for Vanilla HTML/CSS/JS. Keep its original markup and script model; do not convert it to an unsupported framework.
4. Preserve its interactions: click (switches active tab and updates aria-selected); ArrowLeft / ArrowRight keyboard navigation.
5. Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.

Source: https://animora-psi-neon.vercel.app (Animora component marketplace)
Customization: Edit the included stylesheet or component source.
