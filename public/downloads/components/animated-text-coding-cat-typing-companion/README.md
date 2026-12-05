# Coding Cat Typing Companion

A cozy 2D animated cat perched on your text input—types away on its laptop while you write, and naps softly when idle.

Dependencies: Standalone (zero external packages)
Framework compatibility: Vanilla HTML/CSS/JS, React (JSX / TSX)

## Files
- `animated-text-coding-cat-typing-companion.html`
- `animated-text-coding-cat-typing-companion.css`
- `animated-text-coding-cat-typing-companion.js`
- `CodingCatTypingCompanion.jsx`

## Installation
1. original-source.html preserves the complete original page for reference.
2. Load the stylesheet from your app entry point (Vite: import it from the entry file; plain HTML: link it in <head>; Next.js: import global CSS from the app root).
3. Load the JavaScript only after its markup exists. Plain HTML uses a defer script after the markup. Keep initialization single-instance and clean up listeners/animation loops if the source is mounted and removed repeatedly.
4. For React, use the supplied JSX/TSX source and its usage snippet. In Next.js, place browser-dependent usage behind a client boundary and load global CSS from the app root.
5. Preserve its interactions: input / keyup (triggers active typing companion animation); focus / blur (wakes companion or transitions to sleep); prefers-reduced-motion media query.
6. This source references these external URLs; keep them intact and confirm they remain reachable: https://cdn.tailwindcss.com, https://fonts.googleapis.com, https://fonts.gstatic.com, https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap.
7. Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.

Source: https://animora-psi-neon.vercel.app (Animora component marketplace)
Customization: Edit the included stylesheet or component source.
