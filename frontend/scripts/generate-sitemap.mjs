import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';
import { getIndexableSitemapEntries } from '../src/core/seo/seoRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendRoot = path.resolve(__dirname, '..');

const mode = process.env.MODE || process.env.NODE_ENV || 'production';
const env = loadEnv(mode, frontendRoot, 'VITE_');
const rawSiteUrl = (
  process.env.VITE_SITE_URL ||
  env.VITE_SITE_URL ||
  'https://flexifile.vercel.app'
).trim();
const siteUrl = rawSiteUrl.replace(/\/+$/, '');

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const entries = getIndexableSitemapEntries();

const urlNodes = entries
  .map((entry) => {
    const loc = entry.path === '/' ? `${siteUrl}/` : `${siteUrl}${entry.path}`;
    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  urlNodes,
  '</urlset>',
  '',
].join('\n');

const publicDir = path.join(frontendRoot, 'public');
fs.mkdirSync(publicDir, { recursive: true });

const sitemapPath = path.join(publicDir, 'sitemap.xml');
fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');

const robotsContent = [
  'User-agent: *',
  'Allow: /',
  '',
  '# Exclude API, download, and internal processing endpoints from indexing',
  'Disallow: /api/',
  'Disallow: /download/',
  '',
  `Sitemap: ${siteUrl}/sitemap.xml`,
  '',
].join('\n');

const robotsPath = path.join(publicDir, 'robots.txt');
fs.writeFileSync(robotsPath, robotsContent, 'utf8');

console.log(`Generated sitemap.xml (${entries.length} URLs) and robots.txt for ${siteUrl}`);
