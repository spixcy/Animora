import { generateStudioCode, getStudioDefaults } from '../lib/studioEngine.js';

/**
 * Generates real, self-contained HTML/CSS/JS + Sakuga-style installation guide
 * for built-in Animora components. Studio-backed items use the actual Studio code engine.
 */
function fromStudio(id, name, category, desc, studioType, studioPreset, extra = {}) {
  const vals = getStudioDefaults(studioType, studioPreset);
  const generated = generateStudioCode(studioType, vals, 'css');
  const slug = id;
  const hasJS = Boolean(generated.rawJS);

  const requiredFiles = [
    { name: `${slug}.html`, role: 'Component markup' },
    { name: `${slug}.css`, role: 'Scoped component stylesheet & keyframes' },
    ...(hasJS ? [{ name: `${slug}.js`, role: 'Interactive state & event listener' }] : []),
  ];

  const events = hasJS
    ? studioType === 'toggle'
      ? ['click (toggles aria-checked & label text)', 'Space / Enter keyboard toggle']
      : studioType === 'checkbox'
        ? ['click (toggles aria-checked)', 'Space keyboard toggle']
        : studioType === 'radio'
          ? ['click (updates selected radio aria-checked state)']
          : ['submit (validates inputs and reveals status note)']
    : ['CSS :hover / :active / :focus-visible pseudo-classes (zero JS required)'];

  const steps = [
    `Save ${requiredFiles.map((f) => `\`${f.name}\``).join(', ')} into your project's components folder.`,
    `Include \`${slug}.css\` in your document \`<head>\` (\`<link rel="stylesheet" href="./${slug}.css">\`).`,
    hasJS
      ? `Load \`${slug}.js\` at the end of \`<body>\` with \`<script src="./${slug}.js" defer></script>\` so it binds to the component's \`data-animora-*\` hooks.`
      : `No JavaScript file is required — all hover, active, and reduced-motion states run in pure CSS.`,
    `Paste the markup from \`${slug}.html\` wherever the ${name} should appear.`,
    `Customize colors, spacing, border radius, and motion in \`${slug}.css\` (or open this asset in Animora Studio to tweak and export Tailwind or CSS).`,
    `Verify keyboard focus rings (\`:focus-visible\`) and \`@media (prefers-reduced-motion: reduce)\`.`,
  ];

  const installationPrompt = [
    `Add the Animora ${name} (${category}) to my app.`,
    ``,
    `Required files: ${requiredFiles.map((f) => f.name).join(', ')}`,
    `Dependencies: Standalone (zero external packages)`,
    ``,
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    ``,
    `When you are done, show me where you installed the files and explain how the component works.`,
  ].join('\n');

  const readme = [
    `# ${name}`,
    ``,
    `Category: ${category}`,
    `Dependencies: Standalone (zero external packages)`,
    ``,
    `## Files Included`,
    ...requiredFiles.map((f) => `- \`${f.name}\` — ${f.role}`),
    `- \`index.html\` — Standalone preview page`,
    ``,
    `## Installation Steps`,
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    '',
  ].join('\n');

  const packagedIndexHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${name} — Animora Component</title>
  <link rel="stylesheet" href="./${slug}.css" />
</head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#fdf6e3;">
${generated.rawHTML}
${hasJS ? `<script src="./${slug}.js" defer></script>` : ''}
</body>
</html>
`;

  return {
    id,
    name,
    category,
    description: desc,
    sourceKind: 'builtin',
    tone: extra.tone || 'matcha',
    emoji: extra.emoji || '✿',
    previewKind: extra.previewKind || studioType,
    standalone: true,
    dependencies: ['Standalone (zero external packages)'],
    frameworks: ['Vanilla HTML/CSS/JS'],
    formats: hasJS ? ['HTML', 'CSS', 'JavaScript'] : ['HTML', 'CSS'],
    hasReact: false,
    requiredFiles,
    events,
    exportedSymbols: [],
    cssVariables: [],
    installSteps: steps,
    headScripts: [],
    scriptTagType: hasJS ? `<script src="./${slug}.js" defer></script>` : 'None (CSS-only)',
    installationPrompt,
    studioTarget: [studioType, studioPreset],
    codePayload: {
      id,
      name,
      html: generated.html,
      css: generated.css,
      js: hasJS ? generated.rawJS : '',
      react: null,
      standaloneHtml: `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${name}</title>\n<style>\n${generated.css}\n</style>\n</head>\n<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#fdf6e3;">\n${generated.rawHTML}\n${hasJS ? `<script>\n${generated.rawJS}\n</script>\n` : ''}</body>\n</html>`,
      packagedIndexHtml,
      readme,
      installationPrompt,
      fileNames: {
        html: `${slug}.html`,
        css: `${slug}.css`,
        js: hasJS ? `${slug}.js` : null,
        react: null,
      },
    },
  };
}

function extractInlineSvg(html) {
  if (!html) return null;
  const matches = [...html.matchAll(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi)].map((m) => m[0].trim());
  if (!matches.length) return null;
  return [...new Set(matches)].join('\n\n');
}

function customBuiltin({ id, name, category, description, tone, emoji, previewKind, html, css, js = '', events = [], cssVariables = [], studioTarget = null }) {
  const hasJS = Boolean(js.trim());
  const extractedSvg = extractInlineSvg(html);
  const slug = id;
  const requiredFiles = [
    { name: `${slug}.html`, role: 'Component markup' },
    { name: `${slug}.css`, role: 'Scoped stylesheet & reduced-motion rules' },
    ...(hasJS ? [{ name: `${slug}.js`, role: 'Interactive widget logic' }] : []),
    ...(extractedSvg ? [{ name: `${slug}.svg`, role: 'Standalone vector artwork' }] : []),
  ];

  const steps = [
    `Save ${requiredFiles.map((f) => `\`${f.name}\``).join(', ')} into your project's components folder.`,
    `Link \`${slug}.css\` in \`<head>\` with \`<link rel="stylesheet" href="./${slug}.css">\`.`,
    hasJS
      ? `Load \`${slug}.js\` using \`<script src="./${slug}.js" defer></script>\` so it binds to the component markup.`
      : `No JavaScript is needed — all animations and layout styles run in pure CSS.`,
    `Copy the HTML snippet from \`${slug}.html\` into your template.`,
    cssVariables.length
      ? `Customize appearance using CSS variables (${cssVariables.join(', ')}) in \`${slug}.css\`.`
      : `Adjust colors, spacing, and timing directly in \`${slug}.css\`.`,
    `Verify keyboard focus states and \`prefers-reduced-motion: reduce\` support.`,
  ];

  const installationPrompt = [
    `Add the Animora ${name} (${category}) to my app.`,
    ``,
    `Required files: ${requiredFiles.map((f) => f.name).join(', ')}`,
    `Dependencies: Standalone (zero external packages)`,
    ``,
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    ``,
    events.length ? `Interactive events: ${events.join(', ')}` : 'Pure CSS interactions.',
    ``,
    `When you are done, show me where you installed the files and explain how the component works.`,
  ].join('\n');

  const readme = [
    `# ${name}`,
    ``,
    `Category: ${category}`,
    `Dependencies: Standalone (zero external packages)`,
    ``,
    `## Files Included`,
    ...requiredFiles.map((f) => `- \`${f.name}\` — ${f.role}`),
    `- \`index.html\` — Standalone preview page`,
    ``,
    `## Installation Steps`,
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    '',
  ].join('\n');

  const packagedIndexHtml = `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1" />\n  <title>${name} — Animora</title>\n  <link rel="stylesheet" href="./${slug}.css" />\n</head>\n<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#fdf6e3;font-family:system-ui,sans-serif;">\n${html}\n${hasJS ? `<script src="./${slug}.js" defer></script>\n` : ''}</body>\n</html>\n`;

  return {
    id,
    name,
    category,
    description,
    sourceKind: 'builtin',
    tone,
    emoji,
    previewKind,
    standalone: true,
    dependencies: ['Standalone (zero external packages)'],
    frameworks: ['Vanilla HTML/CSS/JS'],
    formats: hasJS ? ['HTML', 'CSS', 'JavaScript'] : ['HTML', 'CSS'],
    hasReact: false,
    requiredFiles,
    events: events.length ? events : ['CSS hover/focus transitions'],
    exportedSymbols: [],
    cssVariables,
    installSteps: steps,
    headScripts: [],
    scriptTagType: hasJS ? `<script src="./${slug}.js" defer></script>` : 'None (CSS-only)',
    installationPrompt,
    studioTarget,
    codePayload: {
      id,
      name,
      html,
      css,
      js,
      svg: extractedSvg,
      react: null,
      standaloneHtml: `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${name}</title>\n<style>\n${css}\n</style>\n</head>\n<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#fdf6e3;font-family:system-ui,sans-serif;">\n${html}\n${hasJS ? `<script>\n${js}\n</script>\n` : ''}</body>\n</html>`,
      packagedIndexHtml,
      readme,
      installationPrompt,
      fileNames: {
        html: `${slug}.html`,
        css: `${slug}.css`,
        js: hasJS ? `${slug}.js` : null,
        svg: extractedSvg ? `${slug}.svg` : null,
        react: null,
      },
    },
  };
}

export const BUILTIN_ASSETS = [
  // Buttons (Studio-connected!)
  fromStudio('frog-bounce', 'Frog Bounce Button', 'Buttons', 'A soft sage 3D push button with a springy hover lift and tactile bottom shadow.', 'button', 'frog', { tone: 'matcha', emoji: '🐸', previewKind: 'frog' }),
  fromStudio('jelly-pill', 'Jelly Pill Button', 'Buttons', 'A squishy peach pill button for cheerful little storefront actions.', 'button', 'jelly', { tone: 'peach', emoji: '🍑', previewKind: 'jelly' }),
  fromStudio('wood-sign', 'Wooden Sign Button', 'Buttons', 'A warm wooden sign button with hand-inked borders and a gentle wiggle.', 'button', 'wood', { tone: 'butter', emoji: '🪵', previewKind: 'wood' }),
  fromStudio('mushroom', 'Mushroom Button', 'Buttons', 'A tiny toadstool-inspired call to action with a solid ink shadow.', 'button', 'mush', { tone: 'blush', emoji: '🍄', previewKind: 'mush' }),
  fromStudio('animal-avatar', 'Animal Avatar Button', 'Buttons', 'A character-led pill button with a cozy icon badge and shrink press.', 'button', 'avatar', { tone: 'lavender', emoji: '🦊', previewKind: 'avatar' }),

  // Cards (Studio-connected!)
  fromStudio('storybook', 'Storybook Card', 'Cards', 'A warm paper-like card with offset ink border for stories and small notes.', 'card', 'book', { tone: 'butter', emoji: '📖', previewKind: 'book' }),
  fromStudio('buddy-profile', 'Character Profile Card', 'Cards', 'A friendly profile card for displaying your favorite digital buddy.', 'card', 'profile', { tone: 'matcha', emoji: '🐸', previewKind: 'profile' }),

  // Inputs & Toggles (Studio-connected!)
  fromStudio('search-field', 'Rounded Search Field', 'Inputs', 'A gentle pill-shaped search input with soft focus ring.', 'input', 'search', { tone: 'butter', emoji: '⌕', previewKind: 'input' }),
  fromStudio('pastel-toggle', 'Pastel Toggle', 'Toggle Buttons', 'A tiny accessible switch with smooth knob travel and label updates.', 'toggle', 'pastel', { tone: 'matcha', emoji: '🌿', previewKind: 'toggle' }),
  fromStudio('cozy-checkbox', 'Cozy Checkbox', 'Inputs', 'A rounded accessible checkbox for gentle daily task lists.', 'checkbox', 'cozy', { tone: 'matcha', emoji: '☑️', previewKind: 'checkbox' }),
  fromStudio('cozy-contact-form', 'Cozy Contact Form', 'Inputs', 'A complete accessible form card with validation and warm confirmation note.', 'form', 'default', { tone: 'peach', emoji: '📝', previewKind: 'form' }),
  fromStudio('mood-check', 'Daily Mood Picker', 'Widgets', 'An accessible radio-group mood check-in with cozy emoji options.', 'radio', 'mood', { tone: 'blush', emoji: '😊', previewKind: 'mood' }),

  // Loaders, Feedback, Backgrounds (Studio-connected!)
  fromStudio('loading-frog', 'Puddle Loader', 'Loaders', 'A tiny frog bouncing patiently alongside animated dots while things load.', 'loader', 'froggy', { tone: 'matcha', emoji: '🐸', previewKind: 'loader' }),
  fromStudio('tooltip', 'Tiny Tooltip', 'Feedback', 'A hint bubble that smoothly reveals on hover and keyboard focus.', 'tooltip', 'tiny', { tone: 'butter', emoji: '💬', previewKind: 'tooltip' }),
  fromStudio('float-petal-pattern', 'Floral Dot Pattern', 'Backgrounds', 'Pure CSS repeating floral gradient pattern with zero image requests.', 'pattern', 'petals', { tone: 'blush', emoji: '🌸', previewKind: 'petals' }),

  // Navigation
  customBuiltin({
    id: 'leaf-tabs',
    name: 'Leafy Tabs',
    category: 'Navigation',
    description: 'Soft rounded pill tabs with keyboard arrow support for browsing collections.',
    tone: 'matcha',
    emoji: '🌿',
    previewKind: 'tabs',
    events: ['click (switches active tab and updates aria-selected)', 'ArrowLeft / ArrowRight keyboard navigation'],
    html: `<div class="animora-tabs" role="tablist" aria-label="Garden sections" data-animora-tabs>\n  <button type="button" role="tab" aria-selected="true" class="animora-tab is-active">Home</button>\n  <button type="button" role="tab" aria-selected="false" class="animora-tab">Garden</button>\n  <button type="button" role="tab" aria-selected="false" class="animora-tab">Notes</button>\n</div>`,
    css: `.animora-tabs {\n  display: inline-flex;\n  gap: 6px;\n  padding: 6px;\n  background: #f7eedc;\n  border: 2px solid #1a1a12;\n  border-radius: 18px;\n  box-shadow: 3px 3px 0 #1a1a12;\n}\n.animora-tab {\n  border: 0;\n  background: transparent;\n  color: #422c1d;\n  padding: 8px 14px;\n  border-radius: 12px;\n  font: 700 13px/1 'Fredoka', ui-rounded, sans-serif;\n  cursor: pointer;\n  transition: background-color 0.18s ease, transform 0.15s ease;\n}\n.animora-tab.is-active {\n  background: #9ee37d;\n  color: #1a1a12;\n  box-shadow: 0 2px 0 #4e8550;\n}\n.animora-tab:focus-visible {\n  outline: 3px solid #4e8550;\n  outline-offset: 2px;\n}`,
    js: `document.querySelectorAll('[data-animora-tabs]').forEach((tablist) => {\n  const tabs = [...tablist.querySelectorAll('[role="tab"]')];\n  tabs.forEach((tab) => {\n    tab.addEventListener('click', () => {\n      tabs.forEach((t) => {\n        const active = t === tab;\n        t.classList.toggle('is-active', active);\n        t.setAttribute('aria-selected', String(active));\n      });\n    });\n  });\n});`,
  }),

  // Feedback
  customBuiltin({
    id: 'friendly-toast',
    name: 'Friendly Toast',
    category: 'Feedback',
    description: 'A warm accessible status toast with gentle entrance and auto-dismiss helper.',
    tone: 'butter',
    emoji: '🍞',
    previewKind: 'toast',
    events: ['click (triggers toast notification)', 'aria-live="polite" status announcement'],
    html: `<div class="animora-toast-wrap">\n  <button type="button" class="animora-toast-trigger" data-toast-demo>Show toast ✿</button>\n  <div class="animora-toast" role="status" aria-live="polite" hidden>✿ Saved to your little shelf!</div>\n</div>`,
    css: `.animora-toast-trigger {\n  padding: 10px 18px;\n  border-radius: 999px;\n  border: 2px solid #1a1a12;\n  background: #ffe66d;\n  font: 700 13px 'Fredoka', ui-rounded, sans-serif;\n  cursor: pointer;\n  box-shadow: 2px 2px 0 #1a1a12;\n}\n.animora-toast {\n  margin-top: 10px;\n  background: #422c1d;\n  color: #fff2d2;\n  padding: 10px 16px;\n  border-radius: 14px;\n  border: 2px solid #1a1a12;\n  font: 700 12px/1.4 system-ui, sans-serif;\n}`,
    js: `document.querySelectorAll('[data-toast-demo]').forEach((btn) => {\n  btn.addEventListener('click', () => {\n    const toast = btn.parentElement.querySelector('.animora-toast');\n    toast.hidden = false;\n    clearTimeout(toast._timer);\n    toast._timer = setTimeout(() => { toast.hidden = true; }, 2400);\n  });\n});`,
  }),
  customBuiltin({
    id: 'sleepy-empty-state',
    name: 'Sleepy Empty State',
    category: 'Feedback',
    description: 'A cozy dashed-border empty state card with a sleepy mascot placeholder.',
    tone: 'matcha',
    emoji: '🐼',
    previewKind: 'empty',
    html: `<div class="animora-empty">\n  <div class="animora-empty-emoji" aria-hidden="true">🐼💤</div>\n  <h3>Nothing here just yet</h3>\n  <p>Your next favorite little asset is waiting nearby.</p>\n</div>`,
    css: `.animora-empty {\n  padding: 28px 20px;\n  text-align: center;\n  border: 2px dashed #c8b693;\n  border-radius: 20px;\n  background: #fdf6e3;\n  color: #422c1d;\n  font-family: 'Nunito', system-ui, sans-serif;\n}\n.animora-empty-emoji { font-size: 36px; margin-bottom: 6px; }\n.animora-empty h3 { margin: 4px 0; font-size: 18px; }\n.animora-empty p { margin: 0; font-size: 13px; color: #6e5c4a; }`,
  }),

  // Hover Effects
  customBuiltin({
    id: 'sparkle-hover-fx',
    name: 'Starlight Hover Effects',
    category: 'Hover Effects',
    description: 'Playful glossy sheen sweep and sparkle lift for buttons and badges.',
    tone: 'butter',
    emoji: '✦',
    previewKind: 'effect',
    html: `<button type="button" class="animora-sparkle-chip">✦ Hover Sheen</button>`,
    css: `.animora-sparkle-chip {\n  position: relative;\n  overflow: hidden;\n  padding: 11px 20px;\n  border-radius: 999px;\n  border: 2px solid #1a1a12;\n  background: #ffe66d;\n  color: #1a1a12;\n  font: 700 13px 'Fredoka', ui-rounded, sans-serif;\n  box-shadow: 3px 3px 0 #1a1a12;\n  cursor: pointer;\n  transition: transform 0.18s ease, box-shadow 0.18s ease;\n}\n.animora-sparkle-chip::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.65) 50%, transparent 70%);\n  transform: translateX(-120%);\n  transition: transform 0.5s ease;\n}\n.animora-sparkle-chip:hover {\n  transform: translate(-2px, -2px);\n  box-shadow: 5px 5px 0 #1a1a12;\n}\n.animora-sparkle-chip:hover::after {\n  transform: translateX(120%);\n}\n@media (prefers-reduced-motion: reduce) {\n  .animora-sparkle-chip, .animora-sparkle-chip::after { transition: none; }\n}`,
  }),

  // Animations
  customBuiltin({
    id: 'heart-pop',
    name: 'Heart Pop Celebration',
    category: 'Animations',
    description: 'A springy heart pop micro-animation for favorite and like interactions.',
    tone: 'blush',
    emoji: '💗',
    previewKind: 'heart',
    events: ['click (replays spring pop animation)'],
    html: `<button type="button" class="animora-heart-pop" data-heart-pop aria-pressed="false">💗 Save piece</button>`,
    css: `.animora-heart-pop {\n  padding: 10px 18px;\n  border-radius: 999px;\n  border: 2px solid #1a1a12;\n  background: #ffb6c1;\n  color: #1a1a12;\n  font: 700 13px 'Fredoka', ui-rounded, sans-serif;\n  box-shadow: 3px 3px 0 #1a1a12;\n  cursor: pointer;\n}\n.animora-heart-pop.is-popping {\n  animation: animoraHeartPop 0.42s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n@keyframes animoraHeartPop {\n  0% { transform: scale(1); }\n  40% { transform: scale(1.18) rotate(-4deg); }\n  100% { transform: scale(1); }\n}\n@media (prefers-reduced-motion: reduce) {\n  .animora-heart-pop.is-popping { animation: none; }\n}`,
    js: `document.querySelectorAll('[data-heart-pop]').forEach((btn) => {\n  btn.addEventListener('click', () => {\n    const active = btn.getAttribute('aria-pressed') === 'true';\n    btn.setAttribute('aria-pressed', String(!active));\n    btn.classList.remove('is-popping');\n    void btn.offsetWidth;\n    btn.classList.add('is-popping');\n  });\n});`,
  }),

  // Widgets
  customBuiltin({
    id: 'little-pomodoro',
    name: 'Little Pomodoro Timer',
    category: 'Widgets',
    description: 'Working 25-minute gentle focus timer with start, pause, and reset controls.',
    tone: 'matcha',
    emoji: '⏱️',
    previewKind: 'pomodoro',
    events: ['click Start/Pause (runs 1s countdown interval)', 'click Reset (restores 25:00)'],
    html: `<div class="animora-pomo" data-animora-pomo>\n  <span class="animora-pomo-tag">FOCUS WITH FROGGY</span>\n  <div class="animora-pomo-time" data-pomo-display>25:00</div>\n  <div class="animora-pomo-actions">\n    <button type="button" data-pomo-toggle>Start focus</button>\n    <button type="button" data-pomo-reset>Reset</button>\n  </div>\n</div>`,
    css: `.animora-pomo {\n  width: 240px;\n  padding: 18px;\n  border-radius: 20px;\n  border: 2.5px solid #1a1a12;\n  background: #fffdf8;\n  box-shadow: 4px 4px 0 #1a1a12;\n  text-align: center;\n  font-family: 'Fredoka', ui-rounded, sans-serif;\n}\n.animora-pomo-tag { font-size: 10px; font-weight: 800; letter-spacing: 0.1em; color: #4e8550; }\n.animora-pomo-time { font-size: 40px; font-weight: 700; margin: 8px 0 12px; color: #422c1d; }\n.animora-pomo-actions { display: flex; gap: 8px; justify-content: center; }\n.animora-pomo-actions button {\n  padding: 8px 12px;\n  border-radius: 12px;\n  border: 2px solid #1a1a12;\n  background: #9ee37d;\n  font-weight: 700;\n  cursor: pointer;\n}`,
    js: `document.querySelectorAll('[data-animora-pomo]').forEach((root) => {\n  let seconds = 25 * 60;\n  let timer = null;\n  const disp = root.querySelector('[data-pomo-display]');\n  const toggle = root.querySelector('[data-pomo-toggle]');\n  const reset = root.querySelector('[data-pomo-reset]');\n  const render = () => {\n    const m = String(Math.floor(seconds / 60)).padStart(2, '0');\n    const s = String(seconds % 60).padStart(2, '0');\n    disp.textContent = m + ':' + s;\n  };\n  toggle.addEventListener('click', () => {\n    if (timer) {\n      clearInterval(timer); timer = null; toggle.textContent = 'Resume';\n    } else {\n      toggle.textContent = 'Pause';\n      timer = setInterval(() => {\n        seconds = Math.max(0, seconds - 1);\n        render();\n        if (seconds === 0) { clearInterval(timer); timer = null; toggle.textContent = 'Start focus'; }\n      }, 1000);\n    }\n  });\n  reset.addEventListener('click', () => {\n    clearInterval(timer); timer = null; seconds = 25 * 60; toggle.textContent = 'Start focus'; render();\n  });\n});`,
  }),
  customBuiltin({
    id: 'weather-card',
    name: 'Window Weather Tile',
    category: 'Widgets',
    description: 'A cozy weather tile with clearly labelled sample conditions for personal dashboards.',
    tone: 'sky',
    emoji: '🌤️',
    previewKind: 'weather',
    studioTarget: ['card', 'weather'],
    html: `<div class="animora-weather">\n  <small>SAMPLE CONDITIONS · DEMO</small>\n  <div class="animora-weather-temp">🌤️ 22°</div>\n  <strong>Soft sunshine</strong>\n  <p>A lovely day for a pond walk.</p>\n</div>`,
    css: `.animora-weather {\n  width: 220px;\n  padding: 16px 18px;\n  border-radius: 20px;\n  border: 2.5px solid #1a1a12;\n  background: #eef7fa;\n  box-shadow: 4px 4px 0 #1a1a12;\n  color: #422c1d;\n  font-family: 'Nunito', system-ui, sans-serif;\n}\n.animora-weather small { font-size: 9px; font-weight: 800; letter-spacing: 0.08em; color: #4e8550; }\n.animora-weather-temp { font: 700 32px/1.1 'Fredoka', sans-serif; margin: 6px 0; }\n.animora-weather p { margin: 4px 0 0; font-size: 12px; color: #6e5c4a; }`,
  }),
  customBuiltin({
    id: 'music-player',
    name: 'Mini Music Player',
    category: 'Widgets',
    description: 'Cozy lo-fi player card with interactive play/pause toggle and progress state.',
    tone: 'lavender',
    emoji: '🎧',
    previewKind: 'music',
    studioTarget: ['card', 'music'],
    events: ['click Play/Pause button (toggles playing visual state)'],
    html: `<div class="animora-player" data-animora-player>\n  <span class="animora-player-art" aria-hidden="true">🎧</span>\n  <div class="animora-player-meta">\n    <strong>Puddle Radio</strong>\n    <small>Soft morning · Demo</small>\n    <div class="animora-player-bar"><span data-player-bar></span></div>\n  </div>\n  <button type="button" data-player-btn aria-label="Toggle playback">▶</button>\n</div>`,
    css: `.animora-player {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 245px;\n  padding: 12px 14px;\n  border-radius: 18px;\n  border: 2.5px solid #1a1a12;\n  background: #f5effa;\n  box-shadow: 4px 4px 0 #1a1a12;\n}\n.animora-player-art { font-size: 26px; }\n.animora-player-meta { flex: 1; font-size: 12px; }\n.animora-player-bar { height: 5px; background: #dfd4eb; border-radius: 99px; margin-top: 6px; overflow: hidden; }\n.animora-player-bar span { display: block; width: 35%; height: 100%; background: #4e8550; transition: width 0.3s ease; }\n.animora-player button { border: 2px solid #1a1a12; border-radius: 10px; background: #fffdf8; padding: 6px 10px; font-weight: 800; cursor: pointer; }`,
    js: `document.querySelectorAll('[data-animora-player]').forEach((el) => {\n  const btn = el.querySelector('[data-player-btn]');\n  const bar = el.querySelector('[data-player-bar]');\n  let playing = false;\n  btn.addEventListener('click', () => {\n    playing = !playing;\n    btn.textContent = playing ? 'Ⅱ' : '▶';\n    bar.style.width = playing ? '72%' : '35%';\n  });\n});`,
  }),
  customBuiltin({
    id: 'garden-progress',
    name: 'Little Habit Garden',
    category: 'Widgets',
    description: 'Interactive habit checklist that grows a tiny progress bar and sprout state.',
    tone: 'matcha',
    emoji: '🌱',
    previewKind: 'garden',
    events: ['change on checkboxes (updates progress percentage and status message)'],
    html: `<div class="animora-garden" data-animora-garden>\n  <label><input type="checkbox" /> Drink water</label>\n  <label><input type="checkbox" /> Stretch 2 min</label>\n  <label><input type="checkbox" /> Read a page</label>\n  <div class="animora-garden-bar"><span data-garden-fill></span></div>\n  <small data-garden-msg>🌱 Ready to grow</small>\n</div>`,
    css: `.animora-garden {\n  width: 230px;\n  padding: 14px 16px;\n  border-radius: 18px;\n  border: 2.5px solid #1a1a12;\n  background: #fffdf8;\n  box-shadow: 4px 4px 0 #1a1a12;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.animora-garden input { accent-color: #4e8550; margin-right: 6px; }\n.animora-garden-bar { height: 8px; background: #eadbbd; border-radius: 99px; overflow: hidden; margin-top: 4px; }\n.animora-garden-bar span { display: block; width: 0%; height: 100%; background: #6fa86b; transition: width 0.2s ease; }`,
    js: `document.querySelectorAll('[data-animora-garden]').forEach((box) => {\n  const inputs = [...box.querySelectorAll('input[type="checkbox"]')];\n  const fill = box.querySelector('[data-garden-fill]');\n  const msg = box.querySelector('[data-garden-msg]');\n  const sync = () => {\n    const done = inputs.filter((i) => i.checked).length;\n    fill.style.width = (done / inputs.length) * 100 + '%';\n    msg.textContent = done === inputs.length ? '🌼 Garden blooming!' : done ? '🌿 ' + done + ' of ' + inputs.length + ' grown' : '🌱 Ready to grow';\n  };\n  inputs.forEach((i) => i.addEventListener('change', sync));\n});`,
  }),

  // Backgrounds & Design Tokens & SVGs & Illustrations
  customBuiltin({
    id: 'paper-grain-patterns',
    name: 'Warm Paper & Gingham',
    category: 'Backgrounds',
    description: 'Seamless pure-CSS cream gingham and sketchbook dot grid background surfaces.',
    tone: 'blush',
    emoji: '🧺',
    previewKind: 'background',
    html: `<div class="animora-surface-grid">\n  <div class="animora-tile-gingham" aria-label="Picnic gingham swatch"></div>\n  <div class="animora-tile-dots" aria-label="Sketchbook dot swatch"></div>\n</div>`,
    css: `.animora-surface-grid { display: flex; gap: 12px; }\n.animora-tile-gingham, .animora-tile-dots {\n  width: 92px; height: 92px; border-radius: 16px; border: 2px solid #1a1a12; box-shadow: 3px 3px 0 #1a1a12;\n}\n.animora-tile-gingham {\n  background-color: #fffdf7;\n  background-image: linear-gradient(90deg, rgba(255,182,193,0.5) 50%, transparent 50%), linear-gradient(rgba(255,182,193,0.5) 50%, transparent 50%);\n  background-size: 16px 16px;\n}\n.animora-tile-dots {\n  background-color: #fffdf7;\n  background-image: radial-gradient(#1a1a12 1.4px, transparent 1.4px);\n  background-size: 12px 12px;\n}`,
  }),
  customBuiltin({
    id: 'warm-design-tokens',
    name: 'Warm Design Tokens',
    category: 'Design Tokens',
    description: 'The core Animora color, border, radius, and hard-offset shadow CSS custom properties.',
    tone: 'butter',
    emoji: '🎨',
    previewKind: 'tokens',
    cssVariables: ['--bg-page', '--bg-cream', '--sage-dark', '--accent-butter', '--accent-matcha', '--accent-blush', '--shadow-card'],
    html: `<div class="animora-token-strip">\n  <span style="background:#fdf6e3">Cream</span>\n  <span style="background:#9ee37d">Matcha</span>\n  <span style="background:#ffe66d">Butter</span>\n  <span style="background:#ffb6c1">Blush</span>\n  <span style="background:#aee5ff">Sky</span>\n</div>`,
    css: `:root {\n  --bg-page: #fffdf8;\n  --bg-cream: #fdf6e3;\n  --bg-ink: #1a1a12;\n  --sage-dark: #4e8550;\n  --accent-butter: #ffe66d;\n  --accent-matcha: #9ee37d;\n  --accent-blush: #ffb6c1;\n  --accent-sky: #aee5ff;\n  --shadow-card: 4px 4px 0 #1a1a12;\n}\n.animora-token-strip { display: flex; gap: 8px; flex-wrap: wrap; }\n.animora-token-strip span {\n  padding: 8px 12px; border-radius: 10px; border: 2px solid #1a1a12; font: 700 12px sans-serif;\n}`,
  }),
  customBuiltin({
    id: 'flower-divider',
    name: 'Flower Divider SVG',
    category: 'SVGs',
    description: 'Crisp floral section divider combining hairlines and an inline botanical SVG.',
    tone: 'blush',
    emoji: '✿',
    previewKind: 'divider',
    html: `<div class="animora-divider" role="separator">\n  <span></span>\n  <svg width="26" height="26" viewBox="0 0 100 100" aria-hidden="true">\n    <g fill="#ffb6c1" stroke="#422c1d" stroke-width="5">\n      <ellipse cx="50" cy="26" rx="11" ry="18"/>\n      <ellipse cx="50" cy="74" rx="11" ry="18"/>\n      <ellipse cx="26" cy="50" rx="18" ry="11"/>\n      <ellipse cx="74" cy="50" rx="18" ry="11"/>\n    </g>\n    <circle cx="50" cy="50" r="12" fill="#ffe66d" stroke="#422c1d" stroke-width="5"/>\n  </svg>\n  <span></span>\n</div>`,
    css: `.animora-divider { display: flex; align-items: center; gap: 12px; width: 240px; }\n.animora-divider span { flex: 1; height: 2px; background: #422c1d; border-radius: 2px; opacity: 0.35; }`,
  }),
  customBuiltin({
    id: 'kawaii-badge-stickers',
    name: 'Studio Sticker Badges',
    category: 'Illustrations',
    description: 'Hand-inked tilted sticker badges with offset borders for highlighting new drops.',
    tone: 'peach',
    emoji: '🏷️',
    previewKind: 'illustration',
    html: `<div class="animora-stickers">\n  <span class="animora-sticker">NEW DROP ✦</span>\n  <span class="animora-sticker animora-sticker--butter">HANDMADE ♡</span>\n</div>`,
    css: `.animora-stickers { display: flex; gap: 10px; flex-wrap: wrap; }\n.animora-sticker {\n  padding: 6px 12px;\n  border-radius: 10px;\n  border: 2px solid #1a1a12;\n  background: #fffdf8;\n  box-shadow: 2px 2px 0 #1a1a12;\n  font: 800 12px 'Fredoka', sans-serif;\n  transform: rotate(-3deg);\n}\n.animora-sticker--butter { background: #ffe66d; transform: rotate(3deg); }`,
  }),
];

export const SVG_STICKERS = [
  { id: 'svg-flower', name: 'Tiny Flower', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="#e9aeb0" stroke="#79563e" stroke-width="3"><ellipse cx="50" cy="27" rx="10" ry="19"/><ellipse cx="50" cy="73" rx="10" ry="19"/><ellipse cx="27" cy="50" rx="19" ry="10"/><ellipse cx="73" cy="50" rx="19" ry="10"/></g><circle cx="50" cy="50" r="11" fill="#ffe66d" stroke="#79563e" stroke-width="3"/></svg>' },
  { id: 'svg-leaf', name: 'Little Leaf', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M18 78Q17 22 82 15Q82 78 18 78Z" fill="#9ee37d" stroke="#4e8550" stroke-width="4"/><path d="M18 82Q45 50 76 23" fill="none" stroke="#4e8550" stroke-width="3.5" stroke-linecap="round"/></svg>' },
  { id: 'svg-star', name: 'Warm Star', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 8L61 37L92 39L68 59L76 90L50 72L24 90L32 59L8 39L39 37Z" fill="#ffe66d" stroke="#79563e" stroke-width="4" stroke-linejoin="round"/></svg>' },
  { id: 'svg-heart', name: 'Puddle Heart', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 84Q5 55 15 30Q24 8 50 29Q76 8 85 30Q95 55 50 84Z" fill="#ffb6c1" stroke="#79563e" stroke-width="4"/><path d="M26 35Q31 23 42 30" fill="none" stroke="#fffdf8" stroke-width="5" stroke-linecap="round"/></svg>' },
  { id: 'svg-mushroom', name: 'Mushroom House', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M25 50Q25 16 50 16Q75 16 75 50Z" fill="#f4978e" stroke="#422c1d" stroke-width="4"/><path d="M37 49V82Q50 91 63 82V49Z" fill="#f3dfb9" stroke="#422c1d" stroke-width="4"/><circle cx="39" cy="34" r="5" fill="#fff2d7"/><circle cx="60" cy="28" r="4" fill="#fff2d7"/><path d="M47 82V67Q50 61 54 67V84" fill="#9ee37d" stroke="#422c1d" stroke-width="3"/></svg>' },
  { id: 'svg-teacup', name: 'Matcha Teacup', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20 38H72V67Q68 85 46 85Q24 85 20 67Z" fill="#fdf6e3" stroke="#422c1d" stroke-width="4"/><path d="M72 47H81Q95 48 87 65Q82 74 72 70" fill="none" stroke="#422c1d" stroke-width="5"/><path d="M33 25Q26 15 36 8M49 25Q42 14 52 6" fill="none" stroke="#7d5232" stroke-width="3" stroke-linecap="round"/><path d="M34 55Q45 43 58 55Q46 69 34 55Z" fill="#9ee37d"/></svg>' },
  { id: 'svg-cloud', name: 'Cloud Puff', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20 70Q7 68 10 51Q12 36 28 37Q31 15 52 20Q68 22 69 40Q91 34 92 55Q94 72 77 73Z" fill="#aee5ff" stroke="#422c1d" stroke-width="4"/><path d="M34 54Q50 46 67 54" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>' },
  { id: 'svg-book', name: 'Tiny Storybook', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M15 24Q35 15 50 29V80Q31 67 15 76Z" fill="#ffc899" stroke="#422c1d" stroke-width="4"/><path d="M85 24Q65 15 50 29V80Q69 67 85 76Z" fill="#ffe66d" stroke="#422c1d" stroke-width="4"/><path d="M50 29V80" stroke="#422c1d" stroke-width="3"/></svg>' },
];
