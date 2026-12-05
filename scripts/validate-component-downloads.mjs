import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const manifest = JSON.parse(fs.readFileSync(path.join(PUBLIC, 'downloads/components/manifest.json'), 'utf8'));
const base = (process.env.ANIMORA_BASE_URL || 'http://127.0.0.1:4173').replace(/\/$/, '');

function namesInZip(buffer) {
  let eocd = -1;
  for (let i = buffer.length - 22; i >= Math.max(0, buffer.length - 65557); i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('Invalid ZIP: end record missing');
  const total = buffer.readUInt16LE(eocd + 10);
  let offset = buffer.readUInt32LE(eocd + 16);
  const names = [];
  for (let i = 0; i < total; i++) {
    if (buffer.readUInt32LE(offset) !== 0x02014b50) throw new Error('Invalid ZIP directory');
    const n = buffer.readUInt16LE(offset + 28);
    const e = buffer.readUInt16LE(offset + 30);
    const c = buffer.readUInt16LE(offset + 32);
    names.push(buffer.toString('utf8', offset + 46, offset + 46 + n));
    offset += 46 + n + e + c;
  }
  return names;
}

async function checkUrl(url, id, name) {
  const pathname = new URL(url).pathname;
  const response = await fetch(`${base}${pathname}`);
  if (!response.ok) throw new Error(`${id}: ${name} returned HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!bytes.length) throw new Error(`${id}: ${name} is empty over HTTP`);
  return bytes;
}

async function main() {
  const entries = Object.values(manifest);
  if (!entries.length) throw new Error('Component manifest is empty');
  const work = [];
  for (const component of entries) {
    if (!component.dependencies?.length) throw new Error(`${component.id}: dependencies are undocumented`);
    if (!component.installationPrompt.includes(component.name)) throw new Error(`${component.id}: prompt name is incorrect`);
    if (/\[[A-Z_ ]+\]/.test(component.installationPrompt)) throw new Error(`${component.id}: prompt has an unresolved placeholder`);
    for (const file of component.files) {
      if (!file.installPath || !file.url.startsWith('https://animora-psi-neon.vercel.app/')) throw new Error(`${component.id}: invalid file mapping for ${file.name}`);
      if (!component.installationPrompt.includes(file.url)) throw new Error(`${component.id}: prompt omits ${file.name}`);
      const local = path.join(PUBLIC, new URL(file.url).pathname.replace(/^\//, ''));
      if (!fs.existsSync(local) || !fs.statSync(local).size) throw new Error(`${component.id}: missing public file ${file.name}`);
      work.push(checkUrl(file.url, component.id, file.name));
    }
    const zipName = `${component.id}.zip`;
    const zipUrl = component.archiveUrl;
    const zipPath = path.join(PUBLIC, new URL(zipUrl).pathname.replace(/^\//, ''));
    if (!fs.existsSync(zipPath)) throw new Error(`${component.id}: ZIP is missing`);
    const names = namesInZip(fs.readFileSync(zipPath));
    for (const file of component.files.filter((item) => item.required)) {
      if (!names.includes(file.name)) throw new Error(`${component.id}: ZIP omits ${file.name}`);
      if (!component.installationPrompt.includes(file.url)) throw new Error(`${component.id}: prompt omits ${file.name} download URL`);
    }
    if (!names.includes('README.md') || !names.includes('package-info.json')) throw new Error(`${component.id}: ZIP metadata is incomplete`);
    work.push(checkUrl(zipUrl, component.id, zipName));
  }
  for (let i = 0; i < work.length; i += 12) await Promise.all(work.slice(i, i + 12));
  console.log(`Validated ${entries.length} component manifests and ${work.length} public file/ZIP URLs at ${base}.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
