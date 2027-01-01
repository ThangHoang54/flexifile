import { useEffect } from 'react';
import { buildCanonicalUrl, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from './siteConfig';

const BASE_JSONLD_ID = 'flexifile-base-jsonld';
const DYNAMIC_JSONLD_ID = 'flexifile-route-jsonld';

function syncBaseJsonLd() {
  const baseUrl = `${SITE_URL}/`;
  const payload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: baseUrl,
        description:
          'Free, open-source online file converter supporting 73 formats across documents, images, audio, video, archives, and structured data.',
      },
      {
        '@type': 'Organization',
        name: SITE_NAME,
        url: baseUrl,
        logo: DEFAULT_OG_IMAGE,
        sameAs: ['https://github.com/ThangHoang54/flexifile'],
      },
      {
        '@type': 'SoftwareApplication',
        name: SITE_NAME,
        url: baseUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
        description:
          'An open-source online file conversion application supporting documents, images, audio, video, archives, and structured data.',
      },
    ],
  };

  let script = document.getElementById(BASE_JSONLD_ID);
  if (!script) {
    script = document.createElement('script');
    script.id = BASE_JSONLD_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function upsertMeta(selector, attributes) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    document.head.appendChild(tag);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    tag.setAttribute(key, value);
  });
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(schemaPayload) {
  const existing = document.getElementById(DYNAMIC_JSONLD_ID);
  if (!schemaPayload) {
    if (existing) {
      existing.remove();
    }
    return;
  }

  const script = existing || document.createElement('script');
  script.id = DYNAMIC_JSONLD_ID;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schemaPayload);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function buildBreadcrumbSchema(breadcrumbs = []) {
  if (!breadcrumbs.length) return null;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: buildCanonicalUrl(crumb.path),
    })),
  };
}

export function buildFaqSchema(faqs = []) {
  if (!faqs.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function useSeo({
  title,
  description,
  pathname = '/',
  robots = 'index, follow',
  breadcrumbs = [],
  faqs = [],
  extraGraph = [],
}) {
  useEffect(() => {
    syncBaseJsonLd();
    const canonical = buildCanonicalUrl(pathname);

    if (title) {
      document.title = title;
    }

    if (description) {
      upsertMeta('meta[name="description"]', { name: 'description', content: description });
    }

    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots });
    upsertCanonical(canonical);

    // Open Graph
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME });
    if (title) {
      upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
      upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    }
    if (description) {
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: description,
      });
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: description,
      });
    }
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: DEFAULT_OG_IMAGE });
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary' });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: DEFAULT_OG_IMAGE });

    const graph = [];
    const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
    if (breadcrumbSchema) graph.push(breadcrumbSchema);

    const faqSchema = buildFaqSchema(faqs);
    if (faqSchema) graph.push(faqSchema);

    if (Array.isArray(extraGraph) && extraGraph.length > 0) {
      graph.push(...extraGraph);
    }

    upsertJsonLd(
      graph.length > 0
        ? {
            '@context': 'https://schema.org',
            '@graph': graph,
          }
        : null
    );
  }, [title, description, pathname, robots, breadcrumbs, faqs, extraGraph]);
}
