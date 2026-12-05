import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const MODULES_DIR = path.join(ROOT, 'modules');
const FROG_3D_DIR = path.join(ROOT, 'frog three js');
const PUBLIC_MODULES_DIR = path.join(ROOT, 'public', 'modules');
const PUBLIC_CODE_DIR = path.join(ROOT, 'public', 'modules-code');
const OUT_CATALOG_JS = path.join(ROOT, 'src', 'data', 'modulesCatalog.generated.js');

const FOLDER_TO_CATEGORY = {
  '3d buttons': '3D Buttons',
  'cosy 3d pack of animals buttons': 'Cozy 3D Animals',
  'ui kits': 'UI Kits',
  'Loaders': 'Loaders',
  'Animated Text': 'Animated Text',
  'Hover ui': 'Hover Effects',
  'Text Buttons': 'Text Buttons',
  'Toggle Buttons': 'Toggle Buttons',
  'frog three js': 'Animations',
};

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/\.html?$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function decodeHtml(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&middot;/g, '·')
    .replace(/&nbsp;/g, ' ');
}

function stripTags(str = '') {
  return decodeHtml(str.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function humanizeFilename(filename) {
  const base = path.basename(filename, path.extname(filename));
  return base
    .replace(/_docs_playground/gi, '')
    .replace(/_sakuga_navigation_playground/gi, ' Sakuga Nav')
    .replace(/_ui_toggle_switch/gi, ' Toggle')
    .replace(/_day_night/gi, ' Day/Night')
    .replace(/\(1\)/g, '(Variant 2)')
    .replace(/\(2\)/g, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function extractBalancedObject(src, marker) {
  const idx = src.indexOf(marker);
  if (idx < 0) return null;
  const start = src.indexOf('{', idx);
  if (start < 0) return null;
  let depth = 0;
  let inStr = null;
  let esc = false;
  for (let i = start; i < src.length; i++) {
    const ch = src[i];
    if (esc) {
      esc = false;
      continue;
    }
    if (ch === '\\') {
      esc = true;
      continue;
    }
    if (inStr) {
      if (ch === inStr) inStr = null;
    } else {
      if (ch === '"' || ch === "'" || ch === '`') inStr = ch;
      else if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 0) return src.slice(start, i + 1);
      }
    }
  }
  return null;
}

function tryExtractPayloads(src) {
  if (!/\bPAYLOADS\b/.test(src)) return null;
  const objText = extractBalancedObject(src, 'const PAYLOADS =');
  if (!objText) return null;

  // Grab any SHARED_*_SVG constants right before PAYLOADS
  const payloadsIdx = src.indexOf('const PAYLOADS =');
  const headSlice = src.slice(Math.max(0, payloadsIdx - 25000), payloadsIdx);
  const sharedMatches = [...headSlice.matchAll(/const\s+(SHARED_[A-Z0-9_]+)\s*=\s*`([\s\S]*?)`;/g)];
  const sandbox = {};
  for (const m of sharedMatches) {
    sandbox[m[1]] = m[2];
  }
  try {
    return vm.runInNewContext(`(${objText})`, sandbox);
  } catch {
    return null;
  }
}

function splitHtmlParts(html) {
  const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1].trim());
  const bodyOpen = html.match(/<body[^>]*>/i);
  const lastBodyClose = html.toLowerCase().lastIndexOf('</body>');
  const rawBody =
    bodyOpen && lastBodyClose > bodyOpen.index
      ? html.slice(bodyOpen.index + bodyOpen[0].length, lastBodyClose)
      : html;

  const scripts = [];
  const cleanBody = rawBody
    .replace(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi, (_, code) => {
      const trimmed = code.trim();
      if (trimmed && !/^tailwind\.config\s*=/.test(trimmed)) {
        scripts.push(trimmed);
      }
      return '';
    })
    .replace(/<script[^>]*\bsrc=[^>]*><\/script>/gi, '')
    .trim();

  // Also capture head scripts that aren't tailwind CDN or config
  const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const headHtml = headMatch ? headMatch[1] : '';
  const externalScripts = [...headHtml.matchAll(/<script[^>]*\bsrc=["']([^"']+)["'][^>]*><\/script>/gi)]
    .map((m) => m[1])
    .filter((src) => !src.includes('cdn.tailwindcss.com'));

  const bodyExtScripts = [...rawBody.matchAll(/<script[^>]*\bsrc=["']([^"']+)["'][^>]*><\/script>/gi)]
    .map((m) => m[1]);

  return {
    css: styles.join('\n\n').trim(),
    html: cleanBody,
    js: scripts.join('\n\n').trim(),
    externalScripts: [...new Set([...externalScripts, ...bodyExtScripts])],
  };
}

function extractStandaloneSvg(html, category) {
  if (!html) return '';
  const matches = [...html.matchAll(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi)].map((m) => m[0].trim());
  const meaningful = matches.filter((s) => category === 'SVGs' || s.length >= 300);
  const unique = [...new Set(meaningful)];
  if (!unique.length) return '';
  return unique
    .map((svg, idx) => (unique.length > 1 ? `<!-- Vector ${idx + 1} -->\n${svg}` : svg))
    .join('\n\n');
}

function extractDescription(html, folder, title) {
  const metaDesc = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i)?.[1];
  if (metaDesc && metaDesc.length > 20) return decodeHtml(metaDesc.trim());

  const subSelectors = [
    /<p[^>]*class=["'][^"']*(?:subtitle|page-subtitle|hero-sub|desc|lead)[^"']*["'][^>]*>([\s\S]*?)<\/p>/i,
    /<header[^>]*>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/i,
  ];
  for (const re of subSelectors) {
    const m = html.match(re);
    if (m) {
      const clean = stripTags(m[1]);
      if (clean.length > 24 && !clean.includes('⌘K')) {
        return clean.slice(0, 175) + (clean.length > 175 ? '…' : '');
      }
    }
  }

  // Fallback descriptive copy based on actual inspected folder & title
  if (folder === '3d buttons') {
    if (/Lineup Morph/i.test(title)) {
      return 'Interactive cat lineup morphing & squash-and-stretch jump reference with keyframe timing guides and SVG actor.';
    }
    return `Interactive 3D character pill navigation bar powered by Three.js with spring hover, click sakuga squash-and-stretch, and VFX bursts.`;
  }
  if (folder === 'cosy 3d pack of animals buttons') {
    return 'Interactive 3D animal sticker button powered by Three.js with squash-and-stretch clicks, cozy idle naps, and splash VFX bursts.';
  }
  if (folder === 'ui kits') {
    return 'Complete multi-component UI kit & interactive design playground with cohesive theming, animations, and copy-ready code.';
  }
  if (folder === 'Loaders') {
    return 'Interactive 3D panda loading screen & animated sticker loader powered by Three.js with squash-and-stretch reactions.';
  }
  if (folder === 'Hover ui') {
    return 'Multi-animal interactive vector critter lineup with hover mood strands, brush selector, and standalone SVG export.';
  }
  if (folder === 'Text Buttons') {
    return `High-DPI caret-tracking kinetic canvas text input with real-time particle physics, themes, and optional Web Audio feedback.`;
  }
  if (folder === 'Toggle Buttons') {
    return `Animated day/night UI toggle switch with reactive character motion, lighting transitions, and accessible keyboard support.`;
  }
  if (folder === 'frog three js') {
    return 'Interactive 3D Froggy Puddle Store diorama with Reader Frog, Shopkeeper Frog, orbiting camera presets, and rig animations.';
  }
  return `${title} — self-contained interactive component with HTML, CSS, and JavaScript.`;
}

function extractDisplayName(html, filename, folder) {
  const h1 = stripTags(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '');
  const title = stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  let name = title || h1 || humanizeFilename(filename);

  // Clean up overly long library suffixes while keeping exact identity
  name = name
    .replace(/\s*[—-]\s*Interactive UI Component$/i, '')
    .replace(/\s*[—-]\s*BubbleUI Component Library$/i, '')
    .replace(/\s*[—-]\s*FoliaUI Botanical Component Library$/i, '')
    .replace(/\s*[—-]\s*SolsticeUI Component Library$/i, '')
    .replace(/\s*v\d+\.\d+(\.\d+)?$/i, '')
    .trim();

  if (/mochi_the_cozy_cat_sakuga_navigation_playground \(1\)\.html$/i.test(filename)) {
    name = `${name} (Calibrated Cel Variant)`;
  }
  if (folder === 'Text Buttons' && h1 && h1.length > 4 && h1.length < 48 && !/Expressive|Imperial/i.test(h1)) {
    // Keep brand prefix if present in title
    const brand = title.split(/[—-]/)[0]?.trim();
    if (brand && !h1.toLowerCase().includes(brand.toLowerCase())) {
      name = `${brand} — ${h1}`;
    } else {
      name = h1;
    }
  }
  return name;
}

function detectTechAndDeps(sourceHtml, payloads) {
  const deps = [];
  const scriptSrcs = [...sourceHtml.matchAll(/<script[^>]*\bsrc=["']([^"']+)["']/gi)].map((m) => m[1]);
  const hasThreeR128 = scriptSrcs.some((s) => s.includes('three') && s.includes('128'));
  const hasThreeModule = /"three"\s*:\s*"https:\/\/cdn\.jsdelivr\.net\/npm\/three@/.test(sourceHtml);
  const hasTailwindCdn = scriptSrcs.some((s) => s.includes('cdn.tailwindcss.com'));
  const hasCanvas2d = /getContext\s*\(\s*['"]2d['"]\s*\)/.test(sourceHtml);
  const hasWebAudio = /AudioContext|webkitAudioContext/.test(sourceHtml);
  const hasSvg = /<svg[\s>]/i.test(sourceHtml);
  const hasReact = Boolean(payloads?.reactSource);

  if (hasThreeR128) deps.push('Three.js r128');
  if (hasThreeModule) deps.push('Three.js r160 (ES Module)');
  if (hasTailwindCdn) deps.push('Tailwind CSS (Play CDN)');
  if (hasCanvas2d) deps.push('HTML5 Canvas 2D');
  if (hasWebAudio) deps.push('Web Audio API');
  if (!hasThreeR128 && !hasThreeModule && !hasTailwindCdn) {
    deps.unshift('Standalone (zero external packages)');
  }

  const formats = ['HTML', 'CSS', 'JavaScript'];
  if (hasReact) formats.push('React / JSX');

  return {
    dependencies: deps,
    hasThreeR128,
    hasThreeModule,
    hasTailwindCdn,
    hasCanvas2d,
    hasWebAudio,
    hasSvg,
    hasReact,
    standalone: !hasThreeR128 && !hasThreeModule && !hasTailwindCdn,
    frameworks: hasReact ? ['Vanilla HTML/CSS/JS', 'React (JSX / TSX)'] : ['Vanilla HTML/CSS/JS'],
    formats,
  };
}

function extractInteractionDetails(html, folder, tech) {
  const domIds = [...html.matchAll(/\bid=["']([a-zA-Z0-9_-]+)["']/g)]
    .map((m) => m[1])
    .filter((id) => !id.startsWith('$') && id.length < 40)
    .slice(0, 8);

  const exportedSymbols = [];
  const fnMatches = [...html.matchAll(/(?:export\s+)?function\s+([A-Za-z0-9_]+)\s*\(/g)].map((m) => m[1]);
  for (const fn of fnMatches) {
    if (!exportedSymbols.includes(fn) && exportedSymbols.length < 6) {
      exportedSymbols.push(fn);
    }
  }

  let events = [];
  if (folder === 'Toggle Buttons') {
    events = ['click (toggles day/night state)', 'keydown (Space / Enter keyboard toggle)', 'pointermove (cursor eye-tracking / 3D parallax)'];
  } else if (folder === 'Animated Text') {
    events = ['input / keyup (triggers active typing companion animation)', 'focus / blur (wakes companion or transitions to sleep)', 'prefers-reduced-motion media query'];
  } else if (folder === 'Text Buttons') {
    events = ['input (spawns caret-tracked canvas particles)', 'keydown (mode & burst physics)', 'resize / devicePixelRatio canvas scaling'];
  } else if (folder === '3d buttons') {
    events = ['click (activates nav pill & triggers 3D sakuga animation)', 'pointerenter / pointerleave (hover preview & sparkles)', 'resize (syncs Three.js WebGL camera & viewport)'];
  } else if (folder === 'cosy 3d pack of animals buttons') {
    events = ['click (triggers 3D animal bounce, squash-and-stretch & splash VFX)', 'pointerenter / pointerleave (wakes napping companion & spring tilt)', 'resize (syncs Three.js WebGL renderer)'];
  } else if (folder === 'ui kits') {
    events = ['click / hover across kit components', 'theme & state toggles', 'copy-ready snippet inspection'];
  } else if (folder === 'Loaders') {
    events = ['click (triggers 3D panda bounce & loading pulse)', 'pointerenter / pointerleave (spring tilt & wake)', 'resize (syncs Three.js WebGL renderer)'];
  } else if (folder === 'Hover ui') {
    events = ['pointerenter / pointerleave (critter mood wave)', 'click (pin/set critter mood)', 'touchmove (mobile sweep interaction)'];
  } else {
    events = ['pointermove (damped diorama parallax)', 'OrbitControls drag & scroll', 'camera preset transitions'];
  }

  const customProps = [...html.matchAll(/--([a-z0-9-]+)\s*:/gi)].map((m) => `--${m[1]}`);
  const uniqueVars = [...new Set(customProps)].slice(0, 8);

  return { domIds, exportedSymbols, events, cssVariables: uniqueVars };
}

function buildInstallationData({ name, slug, filename, category, folder, tech, details, payloads }) {
  const fileBase = slug;
  const htmlFile = `${fileBase}.html`;
  const cssFile = `${fileBase}.css`;
  const jsFile = `${fileBase}.js`;
  const reactFile = payloads?.reactSource ? `${name.replace(/[^A-Za-z0-9]/g, '')}.jsx` : null;

  const requiredFiles = [
    { name: htmlFile, role: 'Component markup & mount structure' },
    { name: cssFile, role: 'Component styles, keyframes & reduced-motion rules' },
    { name: jsFile, role: 'Interactive state, animation loop & event bindings' },
  ];
  if (reactFile) {
    requiredFiles.push({ name: reactFile, role: 'Self-contained React component (JSX/TSX)' });
  }

  const headScripts = [];
  if (tech.hasTailwindCdn) {
    headScripts.push('<script src="https://cdn.tailwindcss.com"></script>');
  }
  if (tech.hasThreeR128) {
    headScripts.push('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>');
  }
  if (tech.hasThreeModule) {
    headScripts.push(
      `<script type="importmap">\n  {\n    "imports": {\n      "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",\n      "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"\n    }\n  }\n</script>`
    );
  }

  const scriptTagType = tech.hasThreeModule ? `<script type="module" src="./${jsFile}"></script>` : `<script src="./${jsFile}" defer></script>`;

  const steps = [
    `Save the component files (\`${htmlFile}\`, \`${cssFile}\`, \`${jsFile}\`${reactFile ? `, or \`${reactFile}\` for React` : ''}) into your project's components or assets folder.`,
    tech.standalone
      ? `Load \`${cssFile}\` in your document \`<head>\` (\`<link rel="stylesheet" href="./${cssFile}">\`) and load \`${jsFile}\` before \`</body>\` using \`${scriptTagType}\` — no external packages or CDN scripts are required.`
      : `Include the required runtime script(s) in \`<head>\` (${tech.dependencies.filter((d) => !d.startsWith('Standalone') && d !== 'HTML5 Canvas 2D' && d !== 'Web Audio API').join(', ')}), link \`${cssFile}\`, and load \`${jsFile}\` using \`${scriptTagType}\`.`,
    reactFile
      ? `Paste the markup from \`${htmlFile}\` into your page (or import the self-contained React component from \`${reactFile}\` as shown in the React/JSX tab).`
      : `Paste the markup from \`${htmlFile}\` into your page template where the ${name} should appear.`,
    `Keep the component's key DOM selectors intact (${details.domIds.length ? details.domIds.map((id) => `#${id}`).join(', ') : 'root container selectors'}) so \`${jsFile}\` binds cleanly to ${details.events.join('; ')}.`,
    details.cssVariables.length
      ? `Customize colors, sizing, and timing using the component's CSS custom properties (${details.cssVariables.join(', ')}) or class tokens in \`${cssFile}\`.`
      : `Customize colors, spacing, and animation timing directly inside \`${cssFile}\` and the configuration constants at the top of \`${jsFile}\`.`,
    `Verify keyboard navigation (Tab / Space / Enter), responsive sizing on mobile viewports, and \`prefers-reduced-motion: reduce\` behavior.`,
  ];

  const installationPrompt = [
    `Add the Animora ${name} (${category}) to my app.`,
    ``,
    `Source file: ${folder}/${filename}`,
    `Required files: ${requiredFiles.map((f) => f.name).join(', ')}`,
    `Dependencies: ${tech.dependencies.join(', ')}`,
    ``,
    `1. Create the component files (${requiredFiles.map((f) => f.name).join(', ')}) in my project's components directory.`,
    `2. ${steps[1]}`,
    `3. ${steps[2]}`,
    `4. Wire up the component's interactive lifecycle and events: ${details.events.join(', ')}.`,
    `5. ${steps[4]}`,
    `6. ${steps[5]}`,
    ``,
    ...(headScripts.length ? ['Required head tags:', ...headScripts, ''] : []),
    `When you are done, show me where you installed the files and explain how the component works.`,
  ].join('\n');

  const readme = [
    `# ${name}`,
    ``,
    `Category: ${category}`,
    `Original source: ${folder}/${filename}`,
    `Dependencies: ${tech.dependencies.join(', ')}`,
    ``,
    `## Files Included`,
    ...requiredFiles.map((f) => `- \`${f.name}\` — ${f.role}`),
    `- \`index.html\` — Ready-to-open standalone preview page`,
    ``,
    `## Installation Steps`,
    ...steps.map((s, idx) => `${idx + 1}. ${s}`),
    ``,
    `## Events & APIs`,
    ...details.events.map((ev) => `- ${ev}`),
    ...(details.exportedSymbols.length ? ['', '## Key Functions / Exports', ...details.exportedSymbols.map((fn) => `- \`${fn}()\``)] : []),
    '',
  ].join('\n');

  return {
    requiredFiles,
    headScripts,
    scriptTagType,
    steps,
    installationPrompt,
    readme,
  };
}

function getVisualKind(folder, filename, name) {
  const lower = (filename + ' ' + name).toLowerCase();
  const animalMap = [
    ['frog', '🐸'],
    ['froggy', '🐸'],
    ['cat', '🐱'],
    ['neko', '🐱'],
    ['mochi', '🐱'],
    ['bunny', '🐰'],
    ['mimi', '🐰'],
    ['pip', '🐰'],
    ['bee', '🐝'],
    ['buzzy', '🐝'],
    ['puppy', '🐶'],
    ['doggy', '🐶'],
    ['sunny', '🐶'],
    ['sheep', '🐑'],
    ['woolly', '🐑'],
    ['alien', '👽'],
    ['zorp', '👽'],
    ['capybara', '🦫'],
    ['duck', '🦆'],
    ['fox', '🦊'],
    ['owl', '🦉'],
    ['panda', '🐼'],
    ['snail', '🐌'],
    ['snake', '🐍'],
    ['turtle', '🐢'],
    ['bird', '🐦'],
    ['hamster', '🐹'],
    ['guinea', '🐹'],
    ['critter', '🐾'],
  ];
  let emoji = '✨';
  for (const [k, e] of animalMap) {
    if (lower.includes(k)) {
      emoji = e;
      break;
    }
  }
  if (lower.includes('frog') && folder === '3d buttons') emoji = '🐸';

  const toneByFolder = {
    '3d buttons': 'sky',
    'cosy 3d pack of animals buttons': 'butter',
    'ui kits': 'lavender',
    'Loaders': 'matcha',
    'Animated Text': 'matcha',
    'Hover ui': 'peach',
    'Text Buttons': 'lavender',
    'Toggle Buttons': 'butter',
    'frog three js': 'matcha',
  };

  return {
    emoji: folder === 'ui kits' ? '🎨' : emoji,
    tone: toneByFolder[folder] || 'cream',
    previewKind:
      folder === '3d buttons' || folder === 'cosy 3d pack of animals buttons'
        ? 'module-3d-nav'
        : folder === 'ui kits'
          ? 'module-ui-kit'
          : folder === 'Loaders'
            ? 'loader'
            : folder === 'Animated Text'
          ? 'module-typing'
          : folder === 'Hover ui'
            ? 'module-hover'
            : folder === 'Text Buttons'
              ? 'module-text-fx'
              : folder === 'Toggle Buttons'
                ? 'module-toggle'
                : 'module-3d-diorama',
  };
}

function cleanDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function main() {
  cleanDir(PUBLIC_MODULES_DIR);
  cleanDir(PUBLIC_CODE_DIR);

  const moduleFiles = walk(MODULES_DIR);
  const frogFiles = walk(FROG_3D_DIR);

  const allSourceFiles = [
    ...moduleFiles.map((full) => ({
      full,
      relFromSourceRoot: path.relative(MODULES_DIR, full),
      folder: path.relative(MODULES_DIR, full).split(path.sep)[0],
    })),
    ...frogFiles.map((full) => ({
      full,
      relFromSourceRoot: path.join('frog three js', path.relative(FROG_3D_DIR, full)),
      folder: 'frog three js',
    })),
  ];

  const catalog = [];
  const usedIds = new Set();

  for (const item of allSourceFiles) {
    const destPath = path.join(PUBLIC_MODULES_DIR, item.relFromSourceRoot);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(item.full, destPath);

    if (!item.full.toLowerCase().endsWith('.html')) continue;

    const rawHtml = fs.readFileSync(item.full, 'utf8');
    const filename = path.basename(item.full);
    const category = FOLDER_TO_CATEGORY[item.folder] || 'UI Components';
    const name = extractDisplayName(rawHtml, filename, item.folder);
    const description = extractDescription(rawHtml, item.folder, name);

    let id = slugify(`${item.folder}-${filename}`);
    if (usedIds.has(id)) id = `${id}-2`;
    usedIds.add(id);

    const payloads = tryExtractPayloads(rawHtml);
    // Extract actual component HTML/CSS/JS
    // For Animated Text with PAYLOADS.htmlSource, prefer that clean standalone widget source!
    const sourceToSplit = payloads?.htmlSource || rawHtml;
    const tech = detectTechAndDeps(sourceToSplit, payloads);
    const details = extractInteractionDetails(sourceToSplit, item.folder, tech);
    const visual = getVisualKind(item.folder, filename, name);
    const parts = splitHtmlParts(sourceToSplit);

    const install = buildInstallationData({
      name,
      slug: id,
      filename,
      category,
      folder: item.folder,
      tech,
      details,
      payloads,
    });

    const publicUrl = '/modules/' + item.relFromSourceRoot.split(path.sep).map(encodeURIComponent).join('/');
    const codeUrl = `/modules-code/${id}.json`;

    const reactCode = payloads?.reactSource
      ? `// Usage:\n${payloads.reactUsage || ''}\n\n// Component:\n${payloads.reactSource}`
      : null;

    const extractedSvg = extractStandaloneSvg(parts.html, category);

    // Build standalone index.html for ZIP download
    const standaloneIndex = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${name} — Animora Component</title>
  ${install.headScripts.join('\n  ')}
  <link rel="stylesheet" href="./${id}.css" />
</head>
<body>
${parts.html}
${parts.js.trim() ? install.scriptTagType : ''}
</body>
</html>
`;

    const codePayload = {
      id,
      name,
      html: parts.html,
      css: parts.css,
      js: parts.js,
      svg: extractedSvg || null,
      react: reactCode,
      standaloneHtml: rawHtml,
      packagedIndexHtml: standaloneIndex,
      readme: install.readme,
      installationPrompt: install.installationPrompt,
      fileNames: {
        html: `${id}.html`,
        css: `${id}.css`,
        js: `${id}.js`,
        svg: extractedSvg ? `${id}.svg` : null,
        react: reactCode ? `${name.replace(/[^A-Za-z0-9]/g, '')}.jsx` : null,
      },
    };

    fs.writeFileSync(path.join(PUBLIC_CODE_DIR, `${id}.json`), JSON.stringify(codePayload), 'utf8');

    catalog.push({
      id,
      name,
      filename,
      originalPath: item.relFromSourceRoot.replace(/\\/g, '/'),
      folder: item.folder,
      category,
      description,
      publicUrl,
      codeUrl,
      sourceKind: 'module',
      emoji: visual.emoji,
      tone: visual.tone,
      previewKind: visual.previewKind,
      standalone: tech.standalone,
      dependencies: tech.dependencies,
      frameworks: tech.frameworks,
      formats: tech.formats,
      hasReact: tech.hasReact,
      hasThree: tech.hasThreeR128 || tech.hasThreeModule,
      hasTailwind: tech.hasTailwindCdn,
      requiredFiles: install.requiredFiles,
      events: details.events,
      exportedSymbols: details.exportedSymbols,
      cssVariables: details.cssVariables,
      installSteps: install.steps,
      headScripts: install.headScripts,
      scriptTagType: install.scriptTagType,
      installationPrompt: install.installationPrompt,
      studioTarget: null, // Specialized 3D/canvas/typing modules are standalone playgrounds
    });
  }

  const banner = `// Auto-generated by scripts/sync-modules.mjs — do not edit manually.\nexport const DISCOVERED_MODULES = ${JSON.stringify(catalog, null, 2)};\n`;
  fs.writeFileSync(OUT_CATALOG_JS, banner, 'utf8');
  console.log(`Synced ${catalog.length} module(s) to public/modules/, public/modules-code/, and ${path.relative(ROOT, OUT_CATALOG_JS)}`);
}

main();
