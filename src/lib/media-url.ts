/** API origin without `/api/v1` — used when proxy is unavailable */
export function getMediaBaseUrl(): string {
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';
  return api.replace(/\/api\/v1\/?$/, '').replace(/\/$/, '');
}

/** Normalize any upload URL to `/uploads/filename.ext` for storage */
export function toStorageMediaPath(url: string): string {
  if (!url) return '';
  if (url.startsWith('/uploads/')) return url;
  const match = url.match(/\/uploads\/[^?\s#]+/);
  if (match) return match[0];
  return url;
}

/**
 * URL for <img src> — prefers same-origin `/uploads/...` (proxied by Next.js in dev)
 * so previews work when the app runs on a different port than the API.
 */
export function resolveMediaUrl(url?: string | null): string {
  if (!url) return '';
  const storagePath = toStorageMediaPath(url);
  if (storagePath.startsWith('/uploads/')) {
    return storagePath;
  }
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  const base = getMediaBaseUrl();
  return `${base}${url.startsWith('/') ? url : `/${url}`}`;
}

/** Rewrite editor HTML: absolute API upload URLs → relative for Next proxy */
export function normalizeContentMediaUrls(html: string): string {
  if (!html) return html;
  const base = getMediaBaseUrl().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let result = html.replace(new RegExp(`${base}(/uploads/[^"']+)`, 'g'), '$1');
  result = result.replace(/https?:\/\/[^"']+(\/uploads\/[^"']+)/g, '$1');
  return result;
}

/** Save relative path after upload; display via resolveMediaUrl */
export function mediaUrlFromUploadResponse(media: { url: string; publicUrl?: string }): string {
  return toStorageMediaPath(media.url || media.publicUrl || '');
}
