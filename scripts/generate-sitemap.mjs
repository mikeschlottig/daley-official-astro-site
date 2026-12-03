#!/usr/bin/env node
// Generates public/sitemap.xml — single canonical sitemap, sitemaps.org 0.9 schema.
// Automatically includes static pages, all 14 paginated research chapters, and all 27 blog posts.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://daleyorganics.com';
const today = new Date().toISOString().slice(0, 10);

const staticRoutes = [
  { path: '/',                 priority: '1.0', changefreq: 'weekly'  },
  { path: '/products',         priority: '0.9', changefreq: 'weekly'  },
  { path: '/compost-guide',    priority: '0.9', changefreq: 'monthly' },
  { path: '/ingredients',      priority: '0.8', changefreq: 'monthly' },
  { path: '/research',         priority: '0.9', changefreq: 'monthly' },
  { path: '/blog',             priority: '0.8', changefreq: 'weekly'  },
  { path: '/delivery',         priority: '0.7', changefreq: 'monthly' },
  { path: '/delivery/murphy',  priority: '0.6', changefreq: 'monthly' },
  { path: '/delivery/williams',priority: '0.6', changefreq: 'monthly' },
  { path: '/about',            priority: '0.8', changefreq: 'monthly' },
  { path: '/faq',              priority: '0.6', changefreq: 'monthly' },
  { path: '/privacy',          priority: '0.3', changefreq: 'yearly'  },
  { path: '/terms',            priority: '0.3', changefreq: 'yearly'  },
];

// Extract dedicated /products/[slug] routes from src/data/product-pages.ts
const productsSrc = readFileSync(join(root, 'src/data/product-pages.ts'), 'utf8');
const productSlugs = [...productsSrc.matchAll(/^\s{4}slug:\s*'([a-z0-9-]+)'/gm)].map((m) => m[1]);
const productRoutes = productSlugs.map((slug) => ({
  path: `/products/${slug}`,
  priority: slug === 'southern-oregon-compost-merlin-blend' || slug === 'daleys-mix' ? '0.9' : '0.8',
  changefreq: 'weekly',
  lastmod: today,
}));

// Extract research chapter slugs deterministically from src/data/research-chapters.ts
const researchSrc = readFileSync(join(root, 'src/data/research-chapters.ts'), 'utf8');
const researchSlugs = [...researchSrc.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
const researchRoutes = researchSlugs.map((slug) => ({
  path: `/research/${slug}`,
  priority: '0.7',
  changefreq: 'monthly',
  lastmod: today,
}));

function parseDate(raw) {
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? today : d.toISOString().slice(0, 10);
}

const blogDir = join(root, 'src/content/blog');
const blogRoutes = readdirSync(blogDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const slug = f.replace(/\.md$/, '');
    const src = readFileSync(join(blogDir, f), 'utf8');
    const modMatch = src.match(/^dateModified:\s*["']?(.+?)["']?\s*$/m);
    const dateMatch = src.match(/^date:\s*["']?(.+?)["']?\s*$/m);
    return {
      path: `/blog/${slug}`,
      priority: '0.6',
      changefreq: 'monthly',
      lastmod: modMatch ? parseDate(modMatch[1]) : dateMatch ? parseDate(dateMatch[1]) : today,
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

const urls = [
  ...staticRoutes.map((r) => ({ ...r, lastmod: today })),
  ...productRoutes,
  ...researchRoutes,
  ...blogRoutes,
];

const body = urls
  .map(
    (u) =>
      `  <url>\n` +
      `    <loc>${SITE}${u.path}</loc>\n` +
      `    <lastmod>${u.lastmod}</lastmod>\n` +
      `    <changefreq>${u.changefreq}</changefreq>\n` +
      `    <priority>${u.priority}</priority>\n` +
      `  </url>`,
  )
  .join('\n');

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  `${body}\n` +
  `</urlset>\n`;

writeFileSync(join(root, 'public/sitemap.xml'), xml);
console.log(
  `sitemap.xml written — ${urls.length} URLs (${staticRoutes.length} static, ${productRoutes.length} products, ${researchRoutes.length} research chapters, ${blogRoutes.length} blog posts)`,
);
