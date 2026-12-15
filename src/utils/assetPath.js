/**
 * Chuẩn hóa đường dẫn tài nguyên tĩnh trong `public/` để chạy đúng
 * cả trên localhost (`BASE_URL = "/"`) lẫn GitHub Pages subpath (`BASE_URL = "/museum-hub-project-UI-UX/"`).
 */
export function assetUrl(src) {
  if (!src || typeof src !== 'string') return src;
  const trimmed = src.trim();
  const base = import.meta.env.BASE_URL || '/';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    if (base !== '/' && trimmed.startsWith(base)) return trimmed;
    return `${base}${trimmed.slice(1)}`;
  }
  return trimmed;
}

export function normalizeAssetPaths(value) {
  if (typeof value === 'string') {
    return value.startsWith('/images/') ||
      value.startsWith('/entrance-sequence/') ||
      value === '/logo.jpg' ||
      value === '/museum-entrance.jpg' ||
      value === '/bgvideo.mp4' ||
      value === '/qrcode_pay_ticket.png' ||
      value === '/thiet-bi-thuyet-minh-otg-2003.png'
      ? assetUrl(value)
      : value;
  }
  if (Array.isArray(value)) {
    return value.map(normalizeAssetPaths);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = normalizeAssetPaths(v);
    }
    return out;
  }
  return value;
}
