import { paperAssetTtl, writePaperAsset } from './paperAssetCache.js';
const entries = new Map();
const pendingPreloads = new Map();
const budget = 24 * 1024 * 1024;
let size = 0;

export function cachedPdfBytes(url) {
  const bytes = entries.get(url);
  // PDF.js transfers ownership to its worker; never transfer our cached copy.
  return bytes ? bytes.slice() : null;
}

export function cachePdfBytes(url, bytes) {
  void writePaperAsset(`pdf-full:${url}`, bytes.slice(), bytes.byteLength, Date.now() + paperAssetTtl);
  if (bytes.byteLength > budget) return;
  if (entries.has(url)) { size -= entries.get(url).byteLength; entries.delete(url); }
  while (size + bytes.byteLength > budget) {
    const key = entries.keys().next().value;
    size -= entries.get(key).byteLength;
    entries.delete(key);
  }
  entries.set(url, bytes.slice());
  size += bytes.byteLength;
}

export function pendingPdfPreload(url) {
  return pendingPreloads.get(url) || null;
}

export function preloadPdfAsset(url) {
  if (!url || typeof window === 'undefined') return Promise.resolve(null);
  if (entries.has(url)) return Promise.resolve(entries.get(url));
  if (pendingPreloads.has(url)) return pendingPreloads.get(url);
  let assetUrl;
  try { assetUrl = new URL(url, window.location.href); }
  catch { return Promise.resolve(null); }
  if (assetUrl.origin !== window.location.origin) return Promise.resolve(null);
  const preload = (async () => {
    const response = await fetch(assetUrl.href, { credentials: 'same-origin' });
    if (!response.ok) throw new Error(`PDF request failed with status ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    cachePdfBytes(url, bytes);
    return bytes;
  })().catch(() => null).finally(() => pendingPreloads.delete(url));
  pendingPreloads.set(url, preload);
  return preload;
}
