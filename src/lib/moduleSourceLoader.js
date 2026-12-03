const codeCache = new Map();

/**
 * Loads the real extracted source code payload (HTML, CSS, JS, React, README, Installation Prompt)
 * for any Animora asset. Returns cached data immediately when already preloaded.
 */
export async function loadAssetSource(asset) {
  if (!asset) throw new Error('Asset is required');
  if (asset.codePayload) return asset.codePayload;
  if (codeCache.has(asset.id)) return codeCache.get(asset.id);

  const res = await fetch(asset.codeUrl);
  if (!res.ok) {
    throw new Error(`Failed to load source for ${asset.name} (${res.status})`);
  }
  const payload = await res.json();
  codeCache.set(asset.id, payload);
  return payload;
}

export function getCachedAssetSource(asset) {
  if (!asset) return null;
  if (asset.codePayload) return asset.codePayload;
  return codeCache.get(asset.id) || null;
}

export function preloadAssetSource(asset) {
  if (!asset || asset.codePayload || codeCache.has(asset.id)) return;
  loadAssetSource(asset).catch(() => {
    // Silent preload failure; explicit open/copy will surface errors cleanly
  });
}
