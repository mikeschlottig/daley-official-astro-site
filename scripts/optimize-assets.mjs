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
  ['CocoCoir.png', 'art-coco-coir.webp', 1200],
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
// 3. Brand Favicon Suite (from original "Daley Organics PREMIUM POTTING SOIL" logo)
// ---------------------------------------------------------------------------
console.log('3) Generating brand favicon suite from Daley Organics logo ...');
const logoMasterPath = existsSync(join(SRC_IMG_DIR, 'daley-favicon-logo.png'))
  ? join(SRC_IMG_DIR, 'daley-favicon-logo.png')
  : join(root, '_archive', 'legacy-public-assets', 'favicon.png');

if (!existsSync(logoMasterPath)) {
  throw new Error(`Original Daley Organics logo not found at ${logoMasterPath}`);
}

// Square master with dark forest/black padding preserving 100% of the rounded logo frame
async function makeSquareLogo(size) {
  return sharp(logoMasterPath)
    .resize(size, size, {
      fit: 'contain',
      background: { r: 10, g: 26, b: 14, alpha: 1 },
    })
    .png({ compressionLevel: 9, palette: true })
    .toBuffer();
}

for (const [size, outName] of [
  [16, 'favicon-16x16.png'],
  [32, 'favicon-32x32.png'],
  [48, 'favicon-48x48.png'],
  [180, 'apple-touch-icon.png'],
  [192, 'icon-192.png'],
  [512, 'icon-512.png'],
]) {
  const buf = await makeSquareLogo(size);
  writeFileSync(join(PUBLIC_DIR, outName), buf);
}

// Multi-size PNG-in-ICO wrapper (32x32 + 48x48) for /favicon.ico
const ico32 = await makeSquareLogo(32);
const ico48 = await makeSquareLogo(48);
const icoHeader = Buffer.alloc(6 + 16 * 2);
icoHeader.writeUInt16LE(0, 0); // reserved
icoHeader.writeUInt16LE(1, 2); // ICO
icoHeader.writeUInt16LE(2, 4); // 2 images
const entries = [
  { size: 32, buf: ico32, offset: 6 + 32 },
  { size: 48, buf: ico48, offset: 6 + 32 + ico32.length },
];
entries.forEach((entry, idx) => {
  const base = 6 + idx * 16;
  icoHeader.writeUInt8(entry.size, base);
  icoHeader.writeUInt8(entry.size, base + 1);
  icoHeader.writeUInt8(0, base + 2);
  icoHeader.writeUInt8(0, base + 3);
  icoHeader.writeUInt16LE(1, base + 4);
  icoHeader.writeUInt16LE(32, base + 6);
  icoHeader.writeUInt32LE(entry.buf.length, base + 8);
  icoHeader.writeUInt32LE(entry.offset, base + 12);
});
writeFileSync(join(PUBLIC_DIR, 'favicon.ico'), Buffer.concat([icoHeader, ico32, ico48]));

const manifest = {
  name: 'Daley Organics',
  short_name: 'Daley Organics',
  description: 'Premium organic soil mixes, compost, and complete fertilizers in Grants Pass, Oregon.',
  start_url: '/',
  display: 'standalone',
  background_color: '#0a1a0e',
  theme_color: '#d2a855',
  icons: [
    { src: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    { src: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
};
writeFileSync(join(PUBLIC_DIR, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');

// ---------------------------------------------------------------------------
// 4. Generate Per-Page 1200x630 Open Graph Images (public/og/*.jpg)
//    Showcases the FULL, UNCROPPED corresponding artwork thumbnail directly
//    on a clean ambient-blurred 1200x630 canvas so shares & Google Search
//    display the real Daley Organics illustration (e.g. buff seagull for
//    the-guano-wars, Coco Coir cartel for coco-coir, etc.) with zero text
//    clutter or cropping.
// ---------------------------------------------------------------------------
console.log('4) Generating artwork-first 1200x630 Open Graph images for every route ...');

async function generateOgCard({ slug, bgFile }) {
  const bgPath = join(SRC_IMG_DIR, bgFile);
  const fallbackPath = join(SRC_IMG_DIR, 'hero-garden.jpg');
  const resolvedBg = existsSync(bgPath) ? bgPath : fallbackPath;

  const meta = await sharp(resolvedBg).metadata();
  const ratio = (meta.width || 1200) / (meta.height || 630);
  const outPath = join(OG_DIR, `${slug}.jpg`);

  // If the source image is already close to 16:9 / 1.91:1 landscape photography (e.g. yard photo, garden photo),
  // fill cleanly with cover; for square/vertical/wide Daley label artwork, showcase 100% uncropped over soft ambient blur.
  const isPhotoCover =
    /\.(jpg|jpeg)$/i.test(bgFile) && ratio >= 1.35 && ratio <= 2.1;

  if (isPhotoCover) {
    await sharp(resolvedBg)
      .resize(1200, 630, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(outPath);
    return;
  }

  // Ambient darkened blur background derived from the same artwork
  const ambientBg = await sharp(resolvedBg)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .blur(26)
    .modulate({ brightness: 0.28, saturation: 0.85 })
    .toBuffer();

  // Foreground: FULL uncropped artwork scaled cleanly inside 1152x598
  const fgBuf = await sharp(resolvedBg)
    .resize(1152, 598, { fit: 'inside', withoutEnlargement: false })
    .png()
    .toBuffer();

  const fgMeta = await sharp(fgBuf).metadata();
  const fgW = fgMeta.width || 600;
  const fgH = fgMeta.height || 598;
  const left = Math.round((1200 - fgW) / 2);
  const top = Math.round((630 - fgH) / 2);

  // Subtle gold hairline border around the showcased artwork
  const frameSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect x="${left - 2}" y="${top - 2}" width="${fgW + 4}" height="${fgH + 4}" rx="6" fill="none" stroke="#d2a855" stroke-opacity="0.45" stroke-width="2"/>
  </svg>`;

  await sharp(ambientBg)
    .composite([
      { input: fgBuf, left, top },
      { input: Buffer.from(frameSvg), left: 0, top: 0 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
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
    slug: 'about',
    eyebrow: 'Family-Owned Soil Yard · Grants Pass, OR',
    title: 'About Daley Organics & Cameron Daley',
    subtitle: 'Born and raised in the Rogue Valley since 2014 — crafting living organic soil mixes for Southern Oregon growers.',
    bgFile: 'about-tractor-logo.webp',
  },
  {
    slug: 'product-daleys-mix',
    eyebrow: "Flagship Soil Blend · $140/yd",
    title: "Daley's Mix — Elite Living Organic Soil",
    subtitle: '21 organic amendments, 20 lbs complete fertilizer & 10 lbs extra 8-3-1 bat guano per yard.',
    bgFile: 'art-daleys-mix.webp',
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
  'coco-coir-sustainable-alternative': 'art-coco-coir.webp',
  'composting-science-soil-biology': 'art-organic-compost.webp',
  'crab-meal-chitin-pest-defense': 'art-crab-meal.webp',
  'dolomite-lime-calcium-magnesium': 'art-dolomite-lime.webp',
  'feather-meal-slow-nitrogen': 'art-feather-meal.webp',
  'fish-bone-meal-phosphorus': 'art-fish-bone-meal.webp',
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
