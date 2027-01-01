import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import {
  CATEGORY_HUB_BY_SLUG,
  CONVERSION_PAGE_BY_SLUG,
  STATIC_ROUTES_SEO,
} from './seoRoutes';
import { useSeo } from './useSeo';

const NOT_FOUND_SEO = {
  title: 'Page Not Found | FlexiFile',
  description: 'The requested page or file conversion route could not be found on FlexiFile.',
  robots: 'noindex, nofollow',
  breadcrumbs: [],
  faqs: [],
  extraGraph: [],
};

function resolveRouteSeo(pathname) {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const lowered = normalized.toLowerCase();

  if (STATIC_ROUTES_SEO[lowered]) {
    const entry = STATIC_ROUTES_SEO[lowered];
    return {
      title: entry.title,
      description: entry.description,
      pathname: entry.path,
      robots: 'index, follow',
      breadcrumbs: entry.breadcrumbs,
      faqs: [],
      extraGraph: [],
    };
  }

  if (lowered.startsWith('/convert/')) {
    const slug = lowered.slice('/convert/'.length);
    const page = CONVERSION_PAGE_BY_SLUG[slug];
    if (page) {
      return {
        title: page.title,
        description: page.description,
        pathname: page.path,
        robots: 'index, follow',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: page.categoryLabel, path: `/converters/${page.category}` },
          { name: `${page.from.toUpperCase()} to ${page.to.toUpperCase()}`, path: page.path },
        ],
        faqs: page.faqs,
        extraGraph: [
          {
            '@type': 'SoftwareApplication',
            name: `FlexiFile ${page.from.toUpperCase()} to ${page.to.toUpperCase()} Converter`,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web',
            isAccessibleForFree: true,
            description: page.description,
          },
        ],
      };
    }
  }

  if (lowered.startsWith('/converters/')) {
    const slug = lowered.slice('/converters/'.length);
    const hub = CATEGORY_HUB_BY_SLUG[slug];
    if (hub) {
      return {
        title: hub.title,
        description: hub.description,
        pathname: hub.path,
        robots: 'index, follow',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Convert', path: '/convert' },
          { name: hub.h1, path: hub.path },
        ],
        faqs: [],
        extraGraph: [],
      };
    }
  }

  return {
    ...NOT_FOUND_SEO,
    pathname: normalized,
  };
}

export default function RouteSeo() {
  const { pathname } = useLocation();
  const seoConfig = useMemo(() => resolveRouteSeo(pathname), [pathname]);
  useSeo(seoConfig);
  return null;
}
