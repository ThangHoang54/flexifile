# FlexiFile SEO Architecture & Operations Guide (FF-049)

This document covers FlexiFile's technical SEO implementation, automated sitemap generation, structured data, search engine registration, and ongoing monitoring procedures.

---

## 1. Technical SEO Overview

- **`frontend/public/robots.txt`**: Allows crawling of all public routes, disallows `/api/` and `/download/`, and declares the canonical XML sitemap URL.
- **`frontend/public/sitemap.xml`**: Generated automatically before every production build (`prebuild` -> `npm run generate:sitemap`) from `frontend/src/core/seo/seoRoutes.js`. Contains only valid, public, indexable URLs.
- **Canonical URLs & Meta Tags**: Managed per route by `frontend/src/core/seo/RouteSeo.jsx` and `frontend/src/core/seo/useSeo.js`. Every public page sets a unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph (`og:*`), and Twitter Card (`twitter:*`) tags.
- **Noindex Protection**: Unknown routes and unsupported `/convert/:slug` or `/converters/:category` slugs render `NotFoundPage` with `<meta name="robots" content="noindex, nofollow" />` so thin or invalid URLs are never indexed.
- **HTTPS, Canonical Redirects & Static Caching (`frontend/vercel.json`)**:
  - Vercel automatically enforces `HTTP -> HTTPS` permanent redirects at the edge and handles non-canonical host redirects (e.g., `www` or secondary custom domains -> primary canonical domain) when configured under **Vercel Project Settings → Domains**.
  - Enforces HSTS (`Strict-Transport-Security`), `X-Content-Type-Options: nosniff`, and `Referrer-Policy`.
  - Sets `Cache-Control: public, max-age=31536000, immutable` on `/assets/*` and `max-age=3600` on `/robots.txt` and `/sitemap.xml`.
  - Excludes `/robots.txt`, `/sitemap.xml`, and `/assets/*` from the SPA `/index.html` rewrite.

---

## 2. Conversion Landing Pages & Category Hubs

All indexable SEO routes are defined centrally in `frontend/src/core/seo/seoRoutes.js` and verified against actually supported conversions in `frontend/src/features/convert/data/options.js`:

- **Dedicated Conversion Landing Pages (`/convert/:slug`):**
  - `/convert/pdf-to-docx`
  - `/convert/docx-to-pdf`
  - `/convert/png-to-webp`
  - `/convert/jpg-to-png`
  - `/convert/webp-to-png`
  - `/convert/heic-to-jpg`
  - `/convert/mp4-to-mp3`
  - `/convert/csv-to-json`
- **Category Hubs (`/converters/:category`):**
  - `/converters/documents`, `/converters/images`, `/converters/audio-video`, `/converters/archives`, `/converters/data`

Each conversion landing page embeds the interactive `<ConvertFile />` converter pre-configured for that format pair, along with step-by-step instructions, supported format details, limitations, FAQs, and internal links to related converters and format guides (`/discover/*`).

---

## 3. Structured Data (Schema.org JSON-LD)

- **Global Base Graph (`frontend/index.html`)**: `WebSite`, `Organization`, and `SoftwareApplication` (free web utility; zero fabricated ratings or reviews).
- **Per-Route Graph (`frontend/src/core/seo/useSeo.js`)**:
  - `BreadcrumbList` on all indexable routes.
  - `FAQPage` on conversion landing pages (matching visible FAQ content).
  - Page-specific `SoftwareApplication` on conversion landing pages.

Validate after deployment with:
- Google Rich Results Test: `https://search.google.com/test/rich-results`
- Schema Markup Validator: `https://validator.schema.org/`

---

## 4. Sitemap Generation & Environment Configuration

Run manually or automatically during build:

```bash
cd frontend
npm run generate:sitemap
```

| Variable | Default | Purpose |
|----------|---------|---------|
| `VITE_SITE_URL` | `https://flexifile.vercel.app` | Public canonical origin used for `<link rel="canonical">`, Open Graph URLs, `robots.txt`, and `sitemap.xml`. Public build-time value only — never store secrets here. |
| `VITE_GOOGLE_SITE_VERIFICATION` | *(unset)* | Optional Google Search Console HTML meta tag token injected into `dist/index.html` at build time by `vite.config.js`. Set in Vercel Environment Variables rather than committing to Git. |
| `VITE_BING_SITE_VERIFICATION` | *(unset)* | Optional Bing Webmaster Tools (`msvalidate.01`) meta tag token injected at build time by `vite.config.js`. |

---

## 5. Search Engine Verification & Registration

Keep verification credentials/tokens outside the source code (prefer DNS TXT verification at your domain registrar).

### Google Search Console
1. Open Google Search Console (`https://search.google.com/search-console`) and add your domain property (`flexifile.vercel.app` or your custom domain).
2. Verify ownership via **DNS TXT record** (preferred) or Vercel domain verification.
3. Submit `https://flexifile.vercel.app/sitemap.xml` under **Indexing → Sitemaps**.
4. Use **URL Inspection** to test `/`, `/convert/pdf-to-docx`, `/convert/png-to-webp`, and `/convert/mp4-to-mp3`.

### Bing Webmaster Tools
1. Open Bing Webmaster Tools (`https://www.bing.com/webmasters`) and import from Google Search Console or verify via DNS TXT record.
2. Submit `https://flexifile.vercel.app/sitemap.xml` under **Sitemaps**.

---

## 6. Monitoring & Core Web Vitals

Review monthly in Google Search Console, Bing Webmaster Tools, and PageSpeed Insights (`https://pagespeed.web.dev/`):

| Metric | Target | Source |
|--------|--------|--------|
| LCP (Largest Contentful Paint) | ≤ 2.5s | PageSpeed Insights / Search Console |
| INP (Interaction to Next Paint) | ≤ 200ms | PageSpeed Insights / Search Console |
| CLS (Cumulative Layout Shift) | ≤ 0.1 | PageSpeed Insights / Search Console |
| Indexed pages & crawl errors | 0 server/crawl errors | Search Console / Bing Webmaster Tools |
| Organic clicks, impressions, average position | Track trend per `/convert/*` landing page | Search Console Performance report |
