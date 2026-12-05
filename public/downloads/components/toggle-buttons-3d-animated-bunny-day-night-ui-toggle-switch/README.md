# 3D Animated Bunny Day/Night Toggle

Move cursor for 3D parallax & eye tracking · Hover while sleeping for a peek · Try 0.4x Slow-Mo or Bunny Hop!

Dependencies: Three.js r128, HTML5 Canvas 2D, Web Audio API
Framework compatibility: Vanilla HTML/CSS/JS

## Files
- `toggle-buttons-3d-animated-bunny-day-night-ui-toggle-switch.html`
- `toggle-buttons-3d-animated-bunny-day-night-ui-toggle-switch.css`
- `toggle-buttons-3d-animated-bunny-day-night-ui-toggle-switch.js`
- `index.html`

## Installation
1. original-source.html preserves the complete original page for reference.
2. This source includes document-wide CSS or full-page effects. Keep it isolated: place index.html at components/<component-id>/index.html and mount that page in an iframe so its styles and scripts cannot alter the host app.
3. This source is verified for Vanilla HTML/CSS/JS. Keep its original markup and script model; do not convert it to an unsupported framework.
4. Load these verified runtime scripts before the component script, once per application: <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
5. Preserve its interactions: click (toggles day/night state); keydown (Space / Enter keyboard toggle); pointermove (cursor eye-tracking / 3D parallax).
6. Customization tokens: --dur-mult, --toggle-scale, --bg-top, --bg-bottom, --grid-line, --text-primary, --text-secondary, --surface-bg.
7. The isolated page owns its Three.js renderer and animation loop; do not start a second loop in the host. Removing the iframe tears down that document.
8. This source references these external URLs; keep them intact and confirm they remain reachable: https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js.
9. Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.

Source: https://animora-psi-neon.vercel.app (Animora component marketplace)
Customization: --dur-mult, --toggle-scale, --bg-top, --bg-bottom, --grid-line, --text-primary, --text-secondary, --surface-bg
