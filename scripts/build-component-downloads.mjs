import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUILTIN_ASSETS } from '../src/data/builtinAssets.js';
import { DISCOVERED_MODULES } from '../src/data/modulesCatalog.generated.js';
import { buildZipBlob } from '../src/lib/zip.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const OUTPUT = path.join(PUBLIC, 'downloads', 'components');
const MANIFEST_JS = path.join(ROOT, 'src', 'data', 'componentDownloads.generated.js');
const SITE = 'https://animora-psi-neon.vercel.app';
const all = [...DISCOVERED_MODULES, ...BUILTIN_ASSETS];

function readPayload(asset) {
  if (asset.codePayload) return asset.codePayload;
  const file = path.join(PUBLIC, decodeURIComponent(asset.codeUrl).replace(/^\//, ''));
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function zipEntries(buffer) {
  let eocd = -1;
  for (let i = buffer.length - 22; i >= Math.max(0, buffer.length - 65557); i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('ZIP end record is missing');
  const count = buffer.readUInt16LE(eocd + 10);
  let offset = buffer.readUInt32LE(eocd + 16);
  const names = [];
  for (let i = 0; i < count; i++) {
    if (buffer.readUInt32LE(offset) !== 0x02014b50) throw new Error('Invalid ZIP directory');
    const nameLength = buffer.readUInt16LE(offset + 28);
    const extraLength = buffer.readUInt16LE(offset + 30);
    const commentLength = buffer.readUInt16LE(offset + 32);
    names.push(buffer.toString('utf8', offset + 46, offset + 46 + nameLength));
    offset += 46 + nameLength + extraLength + commentLength;
  }
  return names;
}

function makeReadme(asset, fileNames, installSteps) {
  return [
    `# ${asset.name}`,
    '',
    asset.description,
    '',
    `Dependencies: ${asset.dependencies.join(', ')}`,
    `Framework compatibility: ${asset.frameworks.join(', ')}`,
    '',
    '## Files',
    ...fileNames.map((name) => `- \`${name}\``),
    '',
    '## Installation',
    ...installSteps.map((step, i) => `${i + 1}. ${step}`),
    '',
    `Source: ${SITE} (Animora component marketplace)`,
    `Customization: ${(asset.cssVariables || []).join(', ') || 'Edit the included stylesheet or component source.'}`,
    '',
  ].join('\n');
}

function makeInstructions(asset, files, externalAssets, needsIsolation) {
  const frameworks = asset.frameworks || ['Vanilla HTML/CSS/JS'];
  const steps = [];
  if (asset.sourceKind === 'module' && files.some((file) => file.name === 'original-source.html')) steps.push('original-source.html preserves the complete original page for reference.');
  if (needsIsolation) {
    steps.push('This source includes document-wide CSS or full-page effects. Keep it isolated: place index.html at components/<component-id>/index.html and mount that page in an iframe so its styles and scripts cannot alter the host app.');
  } else if (files.some((file) => file.name.endsWith('.css'))) {
    steps.push('Load the stylesheet from your app entry point (Vite: import it from the entry file; plain HTML: link it in <head>; Next.js: import global CSS from the app root).');
  }
  if (!needsIsolation && files.some((file) => file.name.endsWith('.js'))) {
    steps.push('Load the JavaScript only after its markup exists. Plain HTML uses a defer script after the markup. Keep initialization single-instance and clean up listeners/animation loops if the source is mounted and removed repeatedly.');
  }
  if (files.some((file) => file.name.endsWith('.jsx') || file.name.endsWith('.tsx'))) {
    steps.push('For React, use the supplied JSX/TSX source and its usage snippet. In Next.js, place browser-dependent usage behind a client boundary and load global CSS from the app root.');
  } else if (!frameworks.some((framework) => /React|Vue/i.test(framework))) {
    steps.push(`This source is verified for ${frameworks.join(', ')}. Keep its original markup and script model; do not convert it to an unsupported framework.`);
  }
  if (asset.headScripts?.length) {
    steps.push(`Load these verified runtime scripts before the component script, once per application: ${asset.headScripts.join(' ')}`);
  }
  if (asset.events?.length) steps.push(`Preserve its interactions: ${asset.events.join('; ')}.`);
  if (asset.cssVariables?.length) steps.push(`Customization tokens: ${asset.cssVariables.join(', ')}.`);
  if (asset.hasThree) steps.push(needsIsolation
    ? 'The isolated page owns its Three.js renderer and animation loop; do not start a second loop in the host. Removing the iframe tears down that document.'
    : 'For Three.js, keep one renderer/animation loop per mounted component, update the camera and renderer on resize, and dispose geometry/material/renderer resources when the component is removed.');
  if (externalAssets.length) steps.push(`This source references these external URLs; keep them intact and confirm they remain reachable: ${externalAssets.map((item) => item.url).join(', ')}.`);
  steps.push('Check keyboard behavior, narrow-screen layout, and reduced-motion behavior after integration.');
  return steps;
}

function buildPrompt(asset, files, steps) {
  const lines = [
    `Add ${asset.name} from Animora to my app.`,
    '',
    `Source website: ${SITE}/`,
    `Component: ${asset.name} (${asset.category})`,
    `Description: ${asset.description}`,
    `Framework compatibility: ${(asset.frameworks || []).join(', ')}`,
    '',
    'Download these original component files directly from Animora. Check each response succeeds and each file is nonempty, then save it at the exact project path shown. Preserve the downloaded source; report any failed download and do not replace missing files with mock code.',
    '',
    'Required files:',
  ];
  for (const file of files.filter((item) => item.required)) {
    lines.push(`- ${file.name}`, `  Download: ${file.url}`, `  Save as: ${file.installPath}`);
  }
  const optional = files.filter((item) => !item.required && item.name !== 'README.md' && item.name !== 'package-info.json');
  if (optional.length) {
    lines.push('', 'Optional source/reference files:');
    for (const file of optional) lines.push(`- ${file.name}`, `  Download: ${file.url}`, `  Save as: ${file.installPath}`);
  }
  lines.push('', 'Dependencies:', ...asset.dependencies.map((dependency) => `- ${dependency}`));
  lines.push('', 'Install and integration instructions:');
  lines.push('1. Inspect my existing project architecture, framework, and entry points before changing files.');
  for (const step of steps) lines.push(`${lines.filter((line) => /^\d+\./.test(line)).length + 1}. ${step}`);
  lines.push(`${lines.filter((line) => /^\d+\./.test(line)).length + 1}. Install only missing dependencies that this component actually requires; avoid duplicate framework or Three.js runtimes.`);
  lines.push(`${lines.filter((line) => /^\d+\./.test(line)).length + 1}. Integrate the component at the correct location, connect its events, and preserve existing app behavior and the original design.`);
  lines.push(`${lines.filter((line) => /^\d+\./.test(line)).length + 1}. Run the available checks and fix integration errors. Report the installed paths and how the component works.`);
  return lines.join('\n');
}

async function main() {
  fs.mkdirSync(OUTPUT, { recursive: true });
  const manifest = {};

  for (const asset of all) {
    const payload = readPayload(asset);
    const dir = path.join(OUTPUT, asset.id);
    fs.mkdirSync(dir, { recursive: true });
    const content = new Map();
    const names = payload.fileNames || {};
    for (const kind of ['html', 'css', 'js', 'svg', 'react']) {
      const value = payload[kind];
      const name = names[kind];
      if (typeof value === 'string' && value.trim() && name) content.set(name, value);
    }
    const index = payload.packagedIndexHtml || payload.standaloneHtml;
    if (typeof index === 'string' && index.trim()) content.set('index.html', index);
    if (asset.sourceKind === 'module' && asset.originalPath) {
      const original = path.join(PUBLIC, 'modules', ...asset.originalPath.split('/'));
      if (fs.existsSync(original)) content.set('original-source.html', fs.readFileSync(original));
    }

    const needsIsolation = /(?:^|[,}])\s*(?:html|body|:root|\*)\s*(?:,|\{)/m.test(payload.css || '');
    const requiredNames = new Set((asset.requiredFiles || []).map((file) => file.name));
    if (needsIsolation) {
      if (!content.has('index.html')) throw new Error(`${asset.id}: isolated component has no packaged index.html`);
      requiredNames.add('index.html');
    }
    if (!content.size) throw new Error(`${asset.id}: no source files were generated`);
    const files = [...content].map(([name, value]) => ({
      name,
      url: `${SITE}/downloads/components/${asset.id}/${encodeURIComponent(name)}`,
      installPath: `components/${asset.id}/${name}`,
      required: requiredNames.has(name),
      mimeType: name.endsWith('.js') || name.endsWith('.jsx') ? 'text/javascript' : name.endsWith('.css') ? 'text/css' : name.endsWith('.svg') ? 'image/svg+xml' : 'text/html',
    }));
    const original = asset.sourceKind === 'module' && asset.originalPath
      ? fs.readFileSync(path.join(PUBLIC, 'modules', ...asset.originalPath.split('/')), 'utf8')
      : [payload.html, payload.css, payload.js].filter(Boolean).join('\n');
    const externalUrls = new Set([
      ...[...original.matchAll(/(?:src|href)\s*=\s*["'](https?:\/\/[^"']+)/gi)].map((match) => match[1]),
      ...[...original.matchAll(/url\(\s*["']?(https?:\/\/[^)"']+)/gi)].map((match) => match[1]),
    ]);
    const externalAssets = [...externalUrls].map((url) => ({ url, source: 'Referenced by original component source' }));
    const steps = makeInstructions(asset, files, externalAssets, needsIsolation);
    const readme = makeReadme(asset, files.filter((file) => file.required).map((file) => file.name), steps);
    const packageInfo = {
      id: asset.id,
      name: asset.name,
      description: asset.description,
      category: asset.category,
      dependencies: asset.dependencies,
      frameworks: asset.frameworks,
      externalAssets,
      integrationMode: needsIsolation ? 'iframe' : 'inline',
      events: asset.events || [],
      customization: asset.cssVariables || [],
      accessibility: ['Use keyboard-accessible controls provided by the source', 'Respect prefers-reduced-motion when present'],
      source: `${SITE}/`,
    };
    content.set('README.md', readme);
    content.set('package-info.json', JSON.stringify(packageInfo, null, 2));
    for (const [name, value] of content) fs.writeFileSync(path.join(dir, name), value);

    const archiveFiles = [...content].map(([name, value]) => [name, value]);
    const blob = buildZipBlob(archiveFiles);
    const zip = Buffer.from(await blob.arrayBuffer());
    const zipName = `${asset.id}.zip`;
    fs.writeFileSync(path.join(dir, zipName), zip);
    const contained = new Set(zipEntries(zip));
    for (const name of [...requiredNames, 'README.md', 'package-info.json']) {
      if (!contained.has(name)) throw new Error(`${asset.id}: ZIP is missing ${name}`);
    }
    for (const file of files) {
      const written = fs.readFileSync(path.join(dir, file.name));
      if (!written.length) throw new Error(`${asset.id}: ${file.name} is empty`);
    }

    manifest[asset.id] = {
      id: asset.id,
      slug: asset.id,
      name: asset.name,
      description: asset.description,
      files,
      dependencies: asset.dependencies,
      frameworks: asset.frameworks,
      externalAssets,
      integrationMode: needsIsolation ? 'iframe' : 'inline',
      installSteps: asset.installSteps || [],
      integrationInstructions: steps,
      events: asset.events || [],
      customization: asset.cssVariables || [],
      accessibility: packageInfo.accessibility,
      archiveUrl: `${SITE}/downloads/components/${asset.id}/${zipName}`,
      readme,
    };
    manifest[asset.id].installationPrompt = buildPrompt(asset, files, steps);
    if (!manifest[asset.id].installationPrompt.includes(asset.name) || !manifest[asset.id].installationPrompt.includes(files[0].url) || /\[[A-Z_ ]+\]/.test(manifest[asset.id].installationPrompt)) {
      throw new Error(`${asset.id}: generated installation prompt is incomplete`);
    }
  }

  fs.writeFileSync(path.join(OUTPUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(MANIFEST_JS, `// Auto-generated by scripts/build-component-downloads.mjs.\nexport const COMPONENT_DOWNLOADS = ${JSON.stringify(manifest, null, 2)};\n`);
  console.log(`Generated and validated ${Object.keys(manifest).length} component download packages.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
