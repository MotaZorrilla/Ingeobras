/**
 * Resolves asset paths correctly regardless of whether the app is hosted
 * at domain root (/) or under a subpath (/ingeobras/).
 * Appends a cache-busting version query string to bypass edge and CDN caches.
 */
const ASSET_VERSION = 'v=20260922_2';

export function getAsset(path: string | undefined | null): string {
    if (!path) return '';
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:') || path.startsWith('blob:')) {
        return path;
    }
    const clean = path.replace(/^\/+/, '');
    const isSubpath = typeof window !== 'undefined' && window.location.pathname.startsWith('/ingeobras');
    const base = isSubpath ? `/ingeobras/${clean}` : `/${clean}`;
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}${ASSET_VERSION}`;
}
