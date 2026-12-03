#!/usr/bin/env node
/**
 * Daley Organics — Build-Time Media, Blueprint, Favicon & Per-Page OG Image Pipeline
 *
 * 1. Converts clean Desktop visual assets (C:\Users\mikes\Desktop\daley-organics-images)
 *    into fast, high-clarity WebP masters in src/assets/images/ (max 1600px wide).
 * 2. Converts all 27 raw PNG Research Blueprints (~41 MB) into crisp WebP assets
 *    in public/blueprints-webp/ (~2 MB) and records exact width/height metadata.
 * 3. Generates a full crisp brand favicon suite (favicon.svg, 16/32/180 PNG, favicon.ico,
 *    site.webmanifest), replacing the 1.4 MB raw PNG favicon.
 * 4. Generates unique 1200x630 Open Graph cards (public/og/*.jpg) for EVERY page,
 *    EVERY research chapter, and EVERY blog post.
 */
import sharp from 'sharp';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DESKTOP_IMG_DIR = 'C:\\Users\\mikes\\Desktop\\daley-organics-images';
const SRC_IMG_DIR = join(root, 'src', 'assets', 'images');
const PUBLIC_DIR = join(root, 'public');
const OG_DIR = join(PUBLIC_DIR, 'og');
const BP_OUT_DIR = join(PUBLIC_DIR, 'blueprints-webp');

mkdirSync(SRC_IMG_DIR, { recursive: true });
mkdirSync(OG_DIR, { recursive: true });
mkdirSync(join(BP_OUT_DIR, 'biological'), { recursive: true });
mkdirSync(join(BP_OUT_DIR, 'rooted'), { recursive: true });

// ---------------------------------------------------------------------------
// 1. Desktop Visual Assets -> Optimized WebP masters in src/assets/images/
// ---------------------------------------------------------------------------
const DESKTOP_ASSET_MAP = [
  ['banner-image.png', 'banner-daley-organics.webp', 1600],
  ['MerlinBlend4thewin.png', 'banner-merlin-blend.webp', 1600],
  ['buff-gandolf-merlin-power-blend.png', 'banner-merlin-power-blend.webp', 1600],
  ['COF-daley-logo.png', 'banner-cof-logo.webp', 1600],
  ['daley-organics-pic.jpg', 'daley-yard-photo.webp', 1400],
  ['alfalfamealpic.png', 'art-alfalfa-meal.webp', 1200],
  ['blood-meal.png', 'art-blood-meal.webp', 1200],
  ['COF- Bloom Fert - Heroes of Growth.png', 'art-bloom-blend.webp', 1200],
  ['OrganicAvengersImage-COF.png', 'art-grow-blend.webp', 1200],
  ['OrganicCompostImage.png', 'art-organic-compost.webp', 1200],
  ['crabmealimage.png', 'art-crab-meal.webp', 1200],
  ['daley-organics-fish-meal.png', 'art-fish-meal.webp', 1400],
  ['daleys-angel-of-gypsum.png', 'art-gypsum.webp', 1200],
  ['DaleysBlackGold.png', 'art-worm-castings.webp', 1200],
  ['daleys-bone-meal.png', 'art-bone-meal.webp', 1200],
  ['daleys-mycorrhizal-highway.png', 'art-mycorrhiza.webp', 1400],
  ['daleys-seabird-guano.png', 'art-seabird-guano.webp', 1200],
  ['DolomiteLime.png', 'art-dolomite-lime.webp', 1200],
  ['feather meal concept.png', 'art-feather-meal.webp', 1400],
  ['glacial-rock-dust.png', 'art-glacial-rock-dust.webp', 1400],
  ['greensand-daleyorganics.png', 'art-greensand.webp', 1400],
  ['highNbat-Guano.png', 'art-bat-guano.webp', 1200],
  ['HighPbatGuano.png', 'art-bat-guano-bloom.webp', 1200],
  ['humicAcid.png', 'art-humic-acid.webp', 1200],
  ['kelpmeal.png', 'art-kelp-meal.webp', 1200],
  ['kelpmealsquid.png', 'art-kelp-banner.webp', 1400],
  ['kmag-trio-concept.png', 'art-kmag-trio.webp', 1200],
  ['oyster-shell-poseidonbanner.png', 'art-oyster-shell.webp', 1400],
  ['PeatMossBogMonster.png', 'art-peat-moss.webp', 1200],
  ['PerliteImage.png', 'art-perlite.webp', 1200],
  ['PumiceMonsterImage.png', 'art-pumice.webp', 1200],
  ['shrimpmealimage.png', 'art-shrimp-meal.webp', 1200],
  ['soybean-meal.png', 'art-soybean-meal.webp', 1200],
  ['sulfateOfPotashImage.png', 'art-sulfate-of-potash.webp', 1200],
];

let rawDesktopBytes = 0;
let optDesktopBytes = 0;

if (existsSync(DESKTOP_IMG_DIR)) {
  console.log('1) Optimizing Desktop visual assets -> src/assets/images/*.webp ...');
  for (const [srcName, outName, maxW] of DESKTOP_ASSET_MAP) {
    const srcPath = join(DESKTOP_IMG_DIR, srcName);
    const outPath = join(SRC_IMG_DIR, outName);
    if (!existsSync(srcPath)) {
      console.warn(`   [skip missing] ${srcName}`);
      continue;
    }
    rawDesktopBytes += statSync(srcPath).size;
    await sharp(srcPath)
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(outPath);
    optDesktopBytes += statSync(outPath).size;
  }
  console.log(
    `   Converted ${DESKTOP_ASSET_MAP.length} assets: ${(rawDesktopBytes / 1048576).toFixed(1)} MB -> ${(optDesktopBytes / 1048576).toFixed(2)} MB WebP`,
  );
} else {
  console.warn(`Desktop image folder not found: ${DESKTOP_IMG_DIR}`);
}

// ---------------------------------------------------------------------------
// 2. Optimize all 27 Research Blueprint PNGs -> public/blueprints-webp/
// ---------------------------------------------------------------------------
console.log('2) Optimizing Research Blueprints -> public/blueprints-webp/ ...');
const bpMeta = {};
let rawBpBytes = 0;
let optBpBytes = 0;

for (const group of ['biological', 'rooted']) {
  const inDir = join(PUBLIC_DIR, 'blueprints', group);
  const outDir = join(BP_OUT_DIR, group);
  if (!existsSync(inDir)) continue;
  for (const file of readdirSync(inDir).filter((f) => f.endsWith('.png'))) {
    const inPath = join(inDir, file);
    const outName = file.replace(/\.png$/i, '.webp');
    const outPath = join(outDir, outName);
    rawBpBytes += statSync(inPath).size;
    const info = await sharp(inPath)
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(outPath);
    optBpBytes += info.size;
    bpMeta[`${group}/${outName}`] = { width: info.width, height: info.height };
  }
}
if (Object.keys(bpMeta).length > 0) {
  writeFileSync(
    join(root, 'src', 'data', 'blueprint-dimensions.json'),
    JSON.stringify(bpMeta, null, 2) + '\n',
  );
  console.log(
    `   Converted ${Object.keys(bpMeta).length} blueprints: ${(rawBpBytes / 1048576).toFixed(1)} MB -> ${(optBpBytes / 1048576).toFixed(2)} MB WebP`,
  );
} else {
  console.log('   Blueprints already converted in public/blueprints-webp/ (kept existing blueprint-dimensions.json).');
}

// ---------------------------------------------------------------------------
// 3. Brand Favicon Suite (replaces 1.4 MB raw PNG)
// ---------------------------------------------------------------------------
console.log('3) Generating brand favicon suite ...');
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#141414"/>
  <rect x="2" y="2" width="60" height="60" rx="12" fill="none" stroke="#d2a855" stroke-width="2.5"/>
  <path d="M18 46 C18 28, 30 16, 48 16 C48 34, 36 46, 18 46 Z" fill="#d2a855"/>
  <path d="M18 46 C26 38, 35 29, 44 20" fill="none" stroke="#141414" stroke-width="3" stroke-linecap="round"/>
</svg>
`;
writeFileSync(join(PUBLIC_DIR, 'favicon.svg'), faviconSvg);
await sharp(Buffer.from(faviconSvg)).resize(32, 32).png().toFile(join(PUBLIC_DIR, 'favicon-32x32.png'));
await sharp(Buffer.from(faviconSvg)).resize(16, 16).png().toFile(join(PUBLIC_DIR, 'favicon-16x16.png'));
await sharp(Buffer.from(faviconSvg)).resize(180, 180).png().toFile(join(PUBLIC_DIR, 'apple-touch-icon.png'));
// Single-image PNG-in-ICO header wrapper for /favicon.ico
const icoPng = await sharp(Buffer.from(faviconSvg)).resize(32, 32).png().toBuffer();
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0); // reserved
icoHeader.writeUInt16LE(1, 2); // ICO
icoHeader.writeUInt16LE(1, 4); // 1 image
icoHeader.writeUInt8(32, 6);   // width
icoHeader.writeUInt8(32, 7);   // height
icoHeader.writeUInt8(0, 8);    // color palette
icoHeader.writeUInt8(0, 9);    // reserved
icoHeader.writeUInt16LE(1, 10); // planes
icoHeader.writeUInt16LE(32, 12); // bpp
icoHeader.writeUInt32LE(icoPng.length, 14);
icoHeader.writeUInt32LE(22, 18); // offset
writeFileSync(join(PUBLIC_DIR, 'favicon.ico'), Buffer.concat([icoHeader, icoPng]));

const manifest = {
  name: 'Daley Organics',
  short_name: 'Daley Organics',
  description: 'Premium organic soil mixes, compost, and complete fertilizers in Grants Pass, Oregon.',
  start_url: '/',
  display: 'standalone',
  background_color: '#141414',
  theme_color: '#d2a855',
  icons: [
    { src: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  ],
};
writeFileSync(join(PUBLIC_DIR, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');

// ---------------------------------------------------------------------------
// 4. Generate Per-Page 1200x630 Open Graph Cards (public/og/*.jpg)
// ---------------------------------------------------------------------------
console.log('4) Generating unique 1200x630 Open Graph images for every route ...');

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text, maxChars, maxLines = 3) {
  const words = String(text).trim().split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxChars) {
      current = (current + ' ' + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length + 2) {
    lines[maxLines - 1] = lines[maxLines - 1].replace(/[.,:;–—-]*$/, '') + '…';
  }
  return lines;
}

async function generateOgCard({ slug, eyebrow, title, subtitle, bgFile }) {
  const bgPath = join(SRC_IMG_DIR, bgFile);
  const fallbackPath = join(SRC_IMG_DIR, 'hero-garden.jpg');
  const resolvedBg = existsSync(bgPath) ? bgPath : fallbackPath;

  const titleLines = wrapLines(title, 26, 3);
  const subLines = wrapLines(subtitle, 54, 2);
  const titleFontSize = titleLines.length >= 3 ? 52 : 60;
  const titleStartY = titleLines.length >= 3 ? 215 : 235;
  const titleLineHeight = titleLines.length >= 3 ? 62 : 70;

  const titleSvg = titleLines
    .map(
      (line, i) =>
        `<text x="72" y="${titleStartY + i * titleLineHeight}" font-family="Georgia, 'Times New Roman', serif" font-size="${titleFontSize}" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`,
    )
    .join('\n');

  const subStartY = titleStartY + titleLines.length * titleLineHeight + 22;
  const subSvg = subLines
    .map(
      (line, i) =>
        `<text x="72" y="${subStartY + i * 32}" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="22" font-weight="400" fill="#d8d4cb">${escapeXml(line)}</text>`,
    )
    .join('\n');

  const overlaySvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="scrim" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#0d0d0d" stop-opacity="0.94"/>
        <stop offset="58%" stop-color="#141414" stop-opacity="0.82"/>
        <stop offset="100%" stop-color="#141414" stop-opacity="0.38"/>
      </linearGradient>
      <linearGradient id="goldBar" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#d2a855"/>
        <stop offset="100%" stop-color="#a88644"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#scrim)"/>
    <rect x="0" y="0" width="1200" height="6" fill="url(#goldBar)"/>
    <rect x="72" y="88" width="56" height="4" rx="2" fill="#d2a855"/>
    <text x="144" y="96" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="#dbb977">${escapeXml(eyebrow.toUpperCase())}</text>
    ${titleSvg}
    ${subSvg}
    <line x1="72" y1="538" x2="1128" y2="538" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1"/>
    <path d="M72 586 C72 572, 82 562, 96 562 C96 576, 86 586, 72 586 Z" fill="#d2a855"/>
    <text x="110" y="582" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#ffffff">Daley Organics</text>
    <text x="304" y="581" font-family="system-ui, sans-serif" font-size="16" fill="#a7a7a7">Grants Pass, Oregon  •  daleyorganics.com  •  (541) 441-0510</text>
  </svg>`;

  const baseBuf = await sharp(resolvedBg)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .modulate({ saturation: 0.95, brightness: 0.92 })
    .toBuffer();

  const outPath = join(OG_DIR, `${slug}.jpg`);
  await sharp(baseBuf)
    .composite([{ input: Buffer.from(overlaySvg), top: 0, left: 0 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(outPath);
}

const staticOgCards = [
  {
    slug: 'home',
    eyebrow: 'Grants Pass, Oregon',
    title: 'Living Organic Soil & Complete Fertilizer',
    subtitle: '25+ organic amendments, multi-ingredient compost, and Rogue Valley bulk pickup & delivery.',
    bgFile: 'banner-daley-organics.webp',
  },
  {
    slug: 'products',
    eyebrow: 'Soil & Fertilizer Catalog',
    title: 'Professional-Grade Organic Soil Blends',
    subtitle: "Daley's Mix, Premium Soil Mix, Merlin Blend, Grow 5-4-2 & Bloom 2-7-7 made in Grants Pass.",
    bgFile: 'banner-merlin-blend.webp',
  },
  {
    slug: 'ingredients',
    eyebrow: '26 Organic Amendments',
    title: 'Inside Our Living Soil & Fertilizer Formulas',
    subtitle: 'Worm castings, kelp meal, bat guano, mycorrhiza, glacial rock dust, and humic acids.',
    bgFile: 'banner-cof-logo.webp',
  },
  {
    slug: 'blog',
    eyebrow: '27 Growing Guides',
    title: 'Soil Science & Organic Gardening Blog',
    subtitle: 'Practical Rogue Valley guides on amendments, NPK ratios, calcium, and soil microbiology.',
    bgFile: 'art-mycorrhiza.webp',
  },
  {
    slug: 'research',
    eyebrow: '14-Chapter Whitepaper · 60+ References',
    title: 'Soil Science & The Organic Paradigm',
    subtitle: 'Living soil biology, CEC electrochemistry, calcium signaling, and mycorrhizal networks.',
    bgFile: 'art-mycorrhiza.webp',
  },
  {
    slug: 'faq',
    eyebrow: 'Customer Support',
    title: 'Frequently Asked Questions',
    subtitle: 'Bulk pickup hours, 10-yard delivery quotes, certified organic inputs, and bed application rates.',
    bgFile: 'daley-yard-photo.webp',
  },
  {
    slug: 'delivery',
    eyebrow: 'Josephine County Delivery',
    title: 'Bulk Organic Soil & Mulch Delivery',
    subtitle: 'Flatbed and dump truck delivery across Grants Pass, Merlin, Murphy, Williams, and Rogue River.',
    bgFile: 'banner-merlin-blend.webp',
  },
  {
    slug: 'delivery-murphy',
    eyebrow: 'Murphy, Oregon Delivery',
    title: 'Bulk Organic Soil Delivery to Murphy',
    subtitle: 'Living planting soil, multi-ingredient compost, and mulch delivered to Murphy farms & homes.',
    bgFile: 'farm-landscape.jpg',
  },
  {
    slug: 'delivery-williams',
    eyebrow: 'Williams, Oregon Delivery',
    title: 'Bulk Organic Soil Delivery to Williams',
    subtitle: '25-ingredient complete organic fertilizer and bulk soil blends for Williams & Applegate growers.',
    bgFile: 'farm-landscape.jpg',
  },
  {
    slug: 'privacy',
    eyebrow: 'Legal',
    title: 'Privacy Policy — Daley Organics LLC',
    subtitle: 'How Daley Organics handles customer inquiries, quotes, and contact details in Grants Pass, OR.',
    bgFile: 'daley-yard-photo.webp',
  },
  {
    slug: 'terms',
    eyebrow: 'Legal',
    title: 'Terms of Service — Daley Organics LLC',
    subtitle: 'Yard pickup policies, bulk delivery terms, and payment guidelines for Daley Organics.',
    bgFile: 'daley-yard-photo.webp',
  },
  {
    slug: 'compost-guide',
    eyebrow: 'Southern Oregon Compost Science · 7 Citations',
    title: 'The Science of Composting in Southern Oregon',
    subtitle: 'Thermophilic biology, 25:1–30:1 green-to-brown C:N ratios, and Rogue Valley clay soil practices.',
    bgFile: 'art-organic-compost.webp',
  },
  {
    slug: 'product-daleys-mix',
    eyebrow: "Flagship Soil Blend · $140/yd",
    title: "Daley's Mix — Elite Living Organic Soil",
    subtitle: '21 organic amendments, 20 lbs complete fertilizer & 10 lbs extra 8-3-1 bat guano per yard.',
    bgFile: 'art-worm-castings.webp',
  },
  {
    slug: 'product-premium-soil-mix',
    eyebrow: 'Foundation Soil Blend · $130/yd',
    title: 'Premium Soil Mix — Rogue Valley Garden Soil',
    subtitle: 'Coco, peat, perlite, pumice & compost enriched with 20 amendments and 20 lbs COF per yard.',
    bgFile: 'soil-mix.jpg',
  },
  {
    slug: 'product-southern-oregon-compost-merlin-blend',
    eyebrow: 'Southern Oregon Compost · $55–$70/yd',
    title: "Southern Oregon's Best Compost Blend for Crops",
    subtitle: 'Merlin Blend ($55/yd) & Merlin Power Blend + 10 lbs COF ($70/yd) crafted in Grants Pass, OR.',
    bgFile: 'banner-merlin-blend.webp',
  },
  {
    slug: 'product-organic-compost',
    eyebrow: '100% Pure Thermophilic Compost',
    title: 'Premium Organic Compost — Soil Life Injector',
    subtitle: 'Mature living humus that boosts CEC, breaks up Southern Oregon clay, and feeds soil microbes.',
    bgFile: 'art-organic-compost.webp',
  },
  {
    slug: 'product-grow-blend',
    eyebrow: 'Complete Organic Fertilizer · NPK 5-4-2',
    title: 'Grow Blend 5-4-2 — 25-Ingredient Fertilizer',
    subtitle: 'Fast and 4-month slow-release organic nutrition with kelp, alfalfa, feather meal & mycorrhiza.',
    bgFile: 'art-grow-blend.webp',
  },
  {
    slug: 'product-bloom-blend',
    eyebrow: 'Complete Organic Fertilizer · NPK 2-7-7',
    title: "Daley's Bloom 2-7-7 — Flowering & Fruiting",
    subtitle: 'High-phosphorus marine & mineral organic fertilizer for dense blooms and high-BRIX harvests.',
    bgFile: 'art-bloom-blend.webp',
  },
  {
    slug: 'product-professional-potting-mix',
    eyebrow: 'Container & Planter Specialist',
    title: 'Professional Organic Potting Mix',
    subtitle: 'Lightweight volcanic aeration and living biology engineered for patio pots & planters.',
    bgFile: 'art-perlite.webp',
  },
  {
    slug: 'product-natural-soil-amendments',
    eyebrow: 'Clay & Mineral Remediators',
    title: 'Natural Organic Soil Amendments',
    subtitle: 'Gypsum, oyster shell, dolomite lime, glacial rock dust, greensand & humic acids in Grants Pass.',
    bgFile: 'art-glacial-rock-dust.webp',
  },
];

// Research chapter OG cards
const researchOgSpecs = [
  ['living-soil', 'Chapter 01 · Introduction', 'The Living Soil Matrix', 'art-organic-compost.webp'],
  ['electrochemistry', 'Chapter 02 · Soil Chemistry', 'Electrochemistry of Soil & CEC', 'art-humic-acid.webp'],
  ['synthetic-fallacy', 'Chapter 03 · Critical Analysis', 'Fallacy of Synthetic Over-Reliance', 'art-feather-meal.webp'],
  ['regenerative', 'Chapter 04 · Regenerative Ag', 'Regenerative & Organic Counter-Approach', 'banner-merlin-blend.webp'],
  ['nutritional-density', 'Chapter 05 · Nutrition & Health', 'Nutritional Density & Human Health', 'art-kelp-meal.webp'],
  ['calcium-centrality', 'Chapter 06 · Calcium Science', 'Centrality of Calcium in Living Soil', 'art-oyster-shell.webp'],
  ['calcium-signaling', 'Chapter 07 · Calcium Science', 'Calcium as Second Messenger', 'art-gypsum.webp'],
  ['ca-mg-ratio', 'Chapter 08 · Calcium Science', 'The Ca:Mg Ratio Debate', 'art-dolomite-lime.webp'],
  ['bioavailability', 'Chapter 09 · Nutrition & Health', 'Nutritional Bioavailability of Minerals', 'art-bone-meal.webp'],
  ['plant-immunity', 'Chapter 10 · Plant Biology', 'Plant Immunity & Nutrient Balance', 'art-crab-meal.webp'],
  ['mycorrhiza', 'Chapter 11 · Fungal Ecology', 'The Mycorrhizal Paradigm', 'art-mycorrhiza.webp'],
  ['common-mycelial-networks', 'Chapter 12 · Fungal Ecology', 'CMN Mechanisms & Mother Trees', 'art-mycorrhiza.webp'],
  ['future-soil-ecology', 'Chapter 13 · Future Outlook', 'Future of Soil Ecology & Carbon', 'art-glacial-rock-dust.webp'],
  ['conclusion', 'Chapter 14 · Synthesis', 'Soil Science Key Findings & Synthesis', 'banner-cof-logo.webp'],
];

for (const card of staticOgCards) {
  await generateOgCard(card);
}
for (const [slug, eyebrow, title, bgFile] of researchOgSpecs) {
  await generateOgCard({
    slug: `research-${slug}`,
    eyebrow,
    title,
    subtitle: 'Soil Science & The Organic Paradigm — Daley Organics Research Whitepaper',
    bgFile,
  });
}

// Blog post OG cards (auto-read from src/content/blog/*.md)
const blogImgOverride = {
  'alfalfa-meal-triacontanol': 'art-alfalfa-meal.webp',
  'bat-guano-cave-fertilizer': 'art-bat-guano.webp',
  'blood-meal-blood-money': 'art-blood-meal.webp',
  'bone-meal-the-bone-business': 'art-bone-meal.webp',
  'coco-coir-sustainable-alternative': 'soil-mix.jpg',
  'composting-science-soil-biology': 'art-organic-compost.webp',
  'crab-meal-chitin-pest-defense': 'art-crab-meal.webp',
  'dolomite-lime-calcium-magnesium': 'art-dolomite-lime.webp',
  'feather-meal-slow-nitrogen': 'art-feather-meal.webp',
  'fish-bone-meal-phosphorus': 'fish-bone-meal.jpg',
  'fish-meal-nitrogen-ocean': 'art-fish-meal.webp',
  'glacial-rock-dust-remineralize': 'art-glacial-rock-dust.webp',
  'greensand-ancient-seabed': 'art-greensand.webp',
  'gypsums-great-transformation': 'art-gypsum.webp',
  'humic-acids-leonardite-soil': 'art-humic-acid.webp',
  'k-mag-langbeinite-triple-mineral': 'art-kmag-trio.webp',
  'kelp-meal-ocean-nutrition': 'art-kelp-meal.webp',
  'mycorrhizal-network': 'art-mycorrhiza.webp',
  'oyster-shell-calcium-ph': 'art-oyster-shell.webp',
  'peat-moss-ancient-carbon': 'art-peat-moss.webp',
  'perlite-volcanic-glass-drainage': 'art-perlite.webp',
  'pumice-porous-rock-soil': 'art-pumice.webp',
  'shrimp-meal-trace-minerals': 'art-shrimp-meal.webp',
  'soybean-meal-balanced-nitrogen': 'art-soybean-meal.webp',
  'the-guano-wars': 'art-seabird-guano.webp',
  'understanding-npk': 'banner-cof-logo.webp',
  'worm-castings-black-gold': 'art-worm-castings.webp',
};

const blogDir = join(root, 'src', 'content', 'blog');
let blogOgCount = 0;
for (const file of readdirSync(blogDir).filter((f) => f.endsWith('.md'))) {
  const slug = file.replace(/\.md$/, '');
  const raw = readFileSync(join(blogDir, file), 'utf8');
  const titleMatch = raw.match(/^title:\s*["']?(.+?)["']?\s*$/m);
  const catMatch = raw.match(/^category:\s*["']?(.+?)["']?\s*$/m);
  const descMatch = raw.match(/^(?:description|excerpt):\s*["']?(.+?)["']?\s*$/m);
  const imgMatch = raw.match(/^image:\s*["']?(.+?)["']?\s*$/m);

  await generateOgCard({
    slug: `blog-${slug}`,
    eyebrow: `Growing Guide · ${catMatch ? catMatch[1] : 'Soil Science'}`,
    title: titleMatch ? titleMatch[1] : slug,
    subtitle: descMatch ? descMatch[1] : 'Organic soil science and amendment guide from Daley Organics.',
    bgFile: blogImgOverride[slug] ?? (imgMatch ? imgMatch[1] : 'hero-garden.jpg'),
  });
  blogOgCount++;
}

console.log(
  `   Generated ${staticOgCards.length + researchOgSpecs.length + blogOgCount} unique 1200x630 OG cards in public/og/`,
);
