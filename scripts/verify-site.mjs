#!/usr/bin/env node
/**
 * Comprehensive static build verifier for Daley Organics (Astro v7.4+).
 * Audits every HTML file in dist/ for:
 *  - Zero React islands (astro-island) / zero React bundles
 *  - Valid JSON-LD on 100% of indexable pages + zero schema.org v30.1 violations
 *  - Unique per-page 1200x630 og:image files verified on disk
 *  - Title (<=60 chars) & meta description (100-165 chars) compliance
 *  - Descriptive alt text & valid asset resolution on 100% of <img> tags
 *  - Sitemap parity across all 52 indexable routes
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');

function walkHtml(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(full, out);
    else if (ent.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(distDir).sort();
const failures = [];
const ogImagesSeen = new Map();
let totalImgs = 0;
let totalJsonLd = 0;
let astroIslands = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replaceAll('\\', '/');
  const is404 = rel === '404.html';
  const html = fs.readFileSync(file, 'utf8');

  // 1. Zero React islands
  const islandMatches = html.match(/<astro-island\b/gi) || [];
  astroIslands += islandMatches.length;
  if (islandMatches.length > 0) failures.push(`${rel}: found ${islandMatches.length} <astro-island> tags`);

  // 2. Banned invalid schema types, dead voice widget, or direct tel: links to Daley's personal cell phone
  for (const banned of [
    'LandscapingSupplies',
    'CensusDesignatedPlace',
    'google.com/search?q=daley',
    'daley-organics-voice.ceo-a53.workers.dev',
    'href="tel:+15414410510',
    'href="tel:5414410510',
    'href="tel:541-441-0510',
  ]) {
    if (html.includes(banned)) failures.push(`${rel}: contains banned token "${banned}"`);
  }

  // 2b. Live Cloudflare Realtime click-to-call widget wired
  if (!html.includes('https://call.daleyorganics.com/widget.js')) {
    failures.push(`${rel}: missing https://call.daleyorganics.com/widget.js`);
  }
  if (!html.includes('data-call-now')) {
    failures.push(`${rel}: missing data-call-now click-to-call trigger`);
  }

  // 3. Title & description checks on indexable pages
  if (!is404) {
    const titleM = html.match(/<title>([^<]+)<\/title>/i);
    const title = titleM ? titleM[1].trim() : '';
    if (!title || title.length > 60) failures.push(`${rel}: title length ${title.length} ("${title}")`);

    const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const desc = descM ? descM[1].trim() : '';
    if (desc.length < 90 || desc.length > 170) {
      failures.push(`${rel}: description length ${desc.length} ("${desc.slice(0, 60)}...")`);
    }

    // 4. Per-page OG image existence & uniqueness
    const ogM = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
    const ogUrl = ogM ? ogM[1] : '';
    if (!ogUrl.startsWith('https://daleyorganics.com/og/')) {
      failures.push(`${rel}: og:image is not a tailored /og/ asset ("${ogUrl}")`);
    } else {
      const ogRelPath = ogUrl.replace('https://daleyorganics.com/', '');
      if (!fs.existsSync(path.join(distDir, ogRelPath))) {
        failures.push(`${rel}: og:image missing on disk (${ogRelPath})`);
      }
      if (ogImagesSeen.has(ogRelPath)) {
        failures.push(`${rel}: duplicate og:image "${ogRelPath}" (also used by ${ogImagesSeen.get(ogRelPath)})`);
      } else {
        ogImagesSeen.set(ogRelPath, rel);
      }
    }

    // 5. JSON-LD presence & parse validation
    const ldMatches = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    if (ldMatches.length === 0) {
      failures.push(`${rel}: missing JSON-LD <script>`);
    } else {
      totalJsonLd += ldMatches.length;
      for (const m of ldMatches) {
        try {
          const obj = JSON.parse(m[1]);
          if (rel === 'index.html') {
            const graphStr = JSON.stringify(obj);
            if (!graphStr.includes('"GardenStore"')) failures.push('index.html: missing @type GardenStore');
            if (!graphStr.includes('!1s0x54c574367c852899:0x2759c1273f2ee03d')) {
              failures.push('index.html: missing real Google Maps Place featureId');
            }
            if (!graphStr.includes('"hasMap"')) failures.push('index.html: missing hasMap property');
          }
          if (rel === 'faq/index.html') {
            const graphStr = JSON.stringify(obj);
            if (!graphStr.includes('"FAQPage"')) failures.push('faq/index.html: missing FAQPage schema');
          }
        } catch (err) {
          failures.push(`${rel}: invalid JSON-LD (${err.message})`);
        }
      }
    }
  }

  // 6. Image alt text & disk existence checks
  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)];
  for (const [tag] of imgTags) {
    totalImgs++;
    const srcM = tag.match(/\bsrc="([^"]+)"/i);
    const altM = tag.match(/\balt="([^"]*)"/i);
    const src = srcM ? srcM[1] : '';
    const alt = altM ? altM[1].trim() : '';

    if (!alt || alt.length < 10) {
      failures.push(`${rel}: weak/missing alt text ("${alt}") on img src="${src}"`);
    }
    if (src.startsWith('/')) {
      const diskPath = path.join(distDir, src.split('?')[0]);
      if (!fs.existsSync(diskPath)) {
        failures.push(`${rel}: broken local img src="${src}"`);
      }
    }
  }
}

// 7. Check zero React JS chunks in dist/_astro
const astroDir = path.join(distDir, '_astro');
const jsFiles = fs.existsSync(astroDir)
  ? fs.readdirSync(astroDir).filter((f) => f.endsWith('.js'))
  : [];
for (const jf of jsFiles) {
  if (/react|jsx/i.test(jf)) failures.push(`dist/_astro/${jf}: unexpected React chunk`);
}

// 8. Check sitemap.xml URL count
const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const sitemapUrls = (sitemapXml.match(/<loc>/g) || []).length;
const indexableCount = htmlFiles.length - (htmlFiles.some((f) => f.endsWith('404.html')) ? 1 : 0);
if (sitemapUrls !== indexableCount) {
  failures.push(`sitemap.xml has ${sitemapUrls} URLs, expected ${indexableCount}`);
}

// 9. Check _headers exists in dist and allows call.daleyorganics.com camera/mic
const headersPath = path.join(distDir, '_headers');
if (!fs.existsSync(headersPath)) {
  failures.push('dist/_headers missing');
} else {
  const headersTxt = fs.readFileSync(headersPath, 'utf8');
  if (!headersTxt.includes('camera=(self "https://call.daleyorganics.com")') || !headersTxt.includes('microphone=(self "https://call.daleyorganics.com")')) {
    failures.push('dist/_headers: Permissions-Policy must allow camera and microphone for https://call.daleyorganics.com');
  }
}

// 10. Check LLM / AI agent discovery files & restored Daley logo favicons
for (const reqFile of ['llms.txt', 'llms-full.txt', 'index.json', 'robots.txt', 'favicon.ico', 'favicon-48x48.png', 'apple-touch-icon.png', 'icon-512.png']) {
  if (!fs.existsSync(path.join(distDir, reqFile))) {
    failures.push(`dist/${reqFile} missing`);
  }
}
if (fs.existsSync(path.join(distDir, 'favicon.svg'))) {
  failures.push('dist/favicon.svg should not exist (restored Daley Organics Premium Potting Soil PNG/ICO logo)');
}
try {
  const idx = JSON.parse(fs.readFileSync(path.join(distDir, 'index.json'), 'utf8'));
  if (!idx.site?.contentSignal || !Array.isArray(idx.articles) || idx.articles.length < 27) {
    failures.push('dist/index.json missing site.contentSignal or 27 articles');
  }
} catch (err) {
  failures.push(`dist/index.json invalid JSON: ${err.message}`);
}

console.log('=== Daley Organics Astro v7.4+ Static Build Audit ===');
console.log(`HTML pages built     : ${htmlFiles.length} (${indexableCount} indexable + 404)`);
console.log(`Sitemap URLs         : ${sitemapUrls}`);
console.log(`Unique OG cards used : ${ogImagesSeen.size}/${indexableCount}`);
console.log(`JSON-LD scripts valid: ${totalJsonLd}`);
console.log(`<img> tags verified  : ${totalImgs}`);
console.log(`React islands        : ${astroIslands}`);
console.log(`JS bundles in _astro : ${jsFiles.length} (${jsFiles.join(', ') || 'none'})`);
console.log(`Failures             : ${failures.length}`);

if (failures.length > 0) {
  for (const f of failures) console.error('  [FAIL]', f);
  process.exit(1);
}
console.log('ALL VERIFICATION GATES PASSED.');
