export const SITE_URL = (import.meta.env.SITE || 'https://adhddb.org').replace(/\/$/, '');

const HREFLANG_MAP: Record<string, string> = {
  en: 'en',
  zh: 'zh-Hans',
  'zh-TW': 'zh-Hant',
  ja: 'ja',
};

export function toHreflang(lang: string): string {
  return HREFLANG_MAP[lang] || lang;
}

/**
 * Normalize a site-relative route path so HTML pages consistently include a trailing slash
 * (matching Astro's directory build output, Cloudflare Workers 200 responses, and @astrojs/sitemap).
 */
export function normalizePagePath(path: string): string {
  if (!path || path === '/') {
    return '/';
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const suffixIndex = normalized.search(/[?#]/);
  const pathname = suffixIndex === -1 ? normalized : normalized.slice(0, suffixIndex);
  const rest = suffixIndex === -1 ? '' : normalized.slice(suffixIndex);
  if (pathname.endsWith('/') || /\.[a-z0-9]+$/i.test(pathname)) {
    return `${pathname}${rest}`;
  }
  return `${pathname}/${rest}`;
}

export function toCanonicalUrl(pathOrUrl: string, siteUrl: string = SITE_URL): string {
  const base = siteUrl.replace(/\/$/, '');
  if (/^https?:\/\//.test(pathOrUrl)) {
    return pathOrUrl;
  }
  return `${base}${normalizePagePath(pathOrUrl)}`;
}

export function toAssetUrl(pathOrUrl: string, siteUrl: string = SITE_URL): string {
  const base = siteUrl.replace(/\/$/, '');
  if (/^https?:\/\//.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${normalized}`;
}
