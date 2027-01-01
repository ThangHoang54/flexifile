const rawSiteUrl = (import.meta.env.VITE_SITE_URL || 'https://flexifile.vercel.app').trim();

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_NAME = 'FlexiFile';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/FlexiFile-Logo.png`;

export function buildCanonicalUrl(pathname = '/') {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (cleanPath === '/') {
    return `${SITE_URL}/`;
  }
  return `${SITE_URL}${cleanPath.replace(/\/+$/, '')}`;
}
