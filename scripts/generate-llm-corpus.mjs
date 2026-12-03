#!/usr/bin/env node
/**
 * Generates full LLM / AI agent discovery corpus for Daley Organics:
 *   - public/llms.txt       (concise Markdown site & catalog index)
 *   - public/llms-full.txt  (complete editorial, catalog, delivery & FAQ corpus)
 *   - public/index.json     (structured machine-readable JSON index)
 *
 * Follows the LEVERAGE AI LLC directory/site AI-agent specification
 * (Content-Signal: ai-input=yes, search=yes, ai-train=no).
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');
const blogDir = join(root, 'src', 'content', 'blog');
const ORIGIN = 'https://daleyorganics.com';
const UPDATED = new Date().toISOString().slice(0, 10);

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Daley+Organics/@42.5432168,-123.3884123,17z/data=!3m1!4b1!4m6!3m5!1s0x54c574367c852899:0x2759c1273f2ee03d!8m2!3d42.5432168!4d-123.3884123!16s%2Fg%2F11dfpgb9cn';

const DELIVERY_POLICY = {
  affiliatedWithDrivers: false,
  notice:
    'Daley Organics is not directly affiliated with delivery drivers or trucking companies. We provide a non-exclusive, non-comprehensive list of independent local businesses who provide bulk delivery services.',
  paymentRule:
    'Payment is due BEFORE or at the time of pickup. If payment has not been received, we cannot fill up the delivery vehicle. We accept major credit cards, cash, and CashApp.',
  acceptedPayments: ['Major credit cards', 'Cash', 'CashApp'],
  customerSteps: [
    'Contact and schedule directly with the truck driver or hauling company, confirming that pickup is scheduled during Daley Organics listed hours of operation (Mon-Sat, 9:00 AM - 5:00 PM; seasonal/off-season by appointment).',
    'Contact Daley Organics to schedule the pickup and inform Daley Organics of the company doing the pickup, Customer Name, Delivery Address, Product, and Quantity.',
    'Complete payment BEFORE or at the time of pickup (major credit cards, cash, or CashApp). If payment has not been received, Daley Organics cannot fill up the delivery vehicle.',
  ],
  providers: [
    {
      name: 'Brent Ridley Construction',
      url: 'https://brentridleyconstruction.com/rock-soil-hauling/',
      phone: '(541) 659-8173',
      serviceArea: 'Serves Josephine County and nearby areas',
    },
    {
      name: 'Lasater Logistics',
      url: 'https://lasaterlogistics.com/service-area',
      phone: '(541) 941-0365',
      location: 'Grants Pass, Oregon',
      hours: '8:00 AM to 5:00 PM, Monday through Friday',
      serviceArea: 'Grants Pass & Josephine County',
    },
    {
      name: 'John Cobbs Trucking',
      url: 'https://johncobbstrucking.com/',
      phone: '(541) 226-7859',
      hours: 'Opens 7:00 AM (confirm current schedule with carrier)',
      serviceArea: 'Josephine County & Southern Oregon',
    },
  ],
};

const PRODUCTS = [
  {
    slug: 'daleys-mix',
    name: "Daley's Mix",
    category: 'Elite Professional Growing Media',
    price: '$140 / cubic yard ($300 / 2-yd super-sack tote)',
    priceNumeric: 140,
    fertilizerIncluded: '20 lbs Complete Organic Fertilizer (COF) + 10 extra lbs 8-3-1 Bat Guano per yard',
    bestFor: 'High-yield raised beds, heavy-feeding vegetables, serious growers, and ready-to-plant containers.',
    url: `${ORIGIN}/products/daleys-mix`,
    ogImage: `${ORIGIN}/og/product-daleys-mix.jpg`,
  },
  {
    slug: 'premium-soil-mix',
    name: 'Premium Soil Mix',
    category: 'Foundation Living Organic Soil',
    price: '$130 / cubic yard ($280 / 2-yd super-sack tote)',
    priceNumeric: 130,
    fertilizerIncluded: '20 lbs 25-ingredient Complete Organic Fertilizer (COF) per yard',
    bestFor: 'Home gardens, raised vegetable beds, fruit trees, and Rogue Valley foundation planting.',
    url: `${ORIGIN}/products/premium-soil-mix`,
    ogImage: `${ORIGIN}/og/product-premium-soil-mix.jpg`,
  },
  {
    slug: 'southern-oregon-compost-merlin-blend',
    name: 'Southern Oregon Compost — Merlin Blend & Merlin Power Blend (+ COF)',
    category: 'Compost-Based Bulk Soil Blend',
    price: '$55 / yd (Merlin Blend) · $70 / yd (Merlin Power Blend + 10 lbs COF)',
    priceNumeric: 55,
    variants: [
      {
        name: 'Merlin Blend (Standard)',
        anchor: '#standard',
        url: `${ORIGIN}/products/southern-oregon-compost-merlin-blend#standard`,
        price: '$55 / cubic yard',
        priceNumeric: 55,
        fertilizerIncluded: 'Pure organic compost, aged bark dust, bio fiber, pumice & topsoil (no COF)',
      },
      {
        name: 'Merlin Power Blend (+ COF)',
        anchor: '#power',
        url: `${ORIGIN}/products/southern-oregon-compost-merlin-blend#power`,
        price: '$70 / cubic yard',
        priceNumeric: 70,
        fertilizerIncluded: '10 lbs 25-ingredient Complete Organic Fertilizer (COF) mixed per cubic yard',
      },
    ],
    bestFor: 'High-volume raised beds, landscaping, crop fields, lawn prep, and breaking up Southern Oregon clay.',
    url: `${ORIGIN}/products/southern-oregon-compost-merlin-blend`,
    ogImage: `${ORIGIN}/og/product-southern-oregon-compost-merlin-blend.jpg`,
  },
  {
    slug: 'organic-compost',
    name: 'Pure Organic Compost',
    category: 'Thermophilic Soil Inoculant',
    price: 'Yard pricing per cubic yard',
    bestFor: 'Top-dressing established beds, clay soil rehabilitation, and microbial inoculation.',
    url: `${ORIGIN}/products/organic-compost`,
    ogImage: `${ORIGIN}/og/product-organic-compost.jpg`,
  },
  {
    slug: 'grow-blend',
    name: 'Grow Blend (5-4-2)',
    category: 'Complete Organic Vegetative Fertilizer',
    npk: '5-4-2',
    price: 'Bags & 2,000 lb farm totes',
    bestFor: 'Vegetative growth, leafy crops, transplants, and building living soil biology.',
    url: `${ORIGIN}/products/grow-blend`,
    ogImage: `${ORIGIN}/og/product-grow-blend.jpg`,
  },
  {
    slug: 'bloom-blend',
    name: "Daley's Bloom (2-7-7)",
    category: 'Complete Organic Flowering & Fruiting Fertilizer',
    npk: '2-7-7',
    price: 'Bags & 2,000 lb farm totes',
    bestFor: 'Heavy flowering, fruit set, root development, and high-BRIX harvests.',
    url: `${ORIGIN}/products/bloom-blend`,
    ogImage: `${ORIGIN}/og/product-bloom-blend.jpg`,
  },
  {
    slug: 'professional-potting-mix',
    name: 'Professional Potting Mix',
    category: 'Container & Planter Growing Media',
    price: 'Yard & bag pricing',
    bestFor: 'Patio containers, greenhouse pots, and fabric grow bags needing high aeration.',
    url: `${ORIGIN}/products/professional-potting-mix`,
    ogImage: `${ORIGIN}/og/product-professional-potting-mix.jpg`,
  },
  {
    slug: 'natural-soil-amendments',
    name: 'Natural Soil Amendments',
    category: 'Single Mineral & Biological Inputs',
    price: 'Priced per amendment / bulk order',
    bestFor: 'Targeted clay flocculation, pH buffering, remineralization, and custom soil recipes.',
    url: `${ORIGIN}/products/natural-soil-amendments`,
    ogImage: `${ORIGIN}/og/product-natural-soil-amendments.jpg`,
  },
];

const RESEARCH_CHAPTERS = [
  { number: 1, slug: 'living-soil', title: 'The Living Soil Matrix' },
  { number: 2, slug: 'electrochemistry', title: 'Electrochemistry of Soil & Cation Exchange Capacity (CEC)' },
  { number: 3, slug: 'synthetic-fallacy', title: 'The Fallacy of Synthetic Over-Reliance' },
  { number: 4, slug: 'regenerative', title: 'The Regenerative & Organic Counter-Approach' },
  { number: 5, slug: 'nutritional-density', title: 'Nutritional Density & Human Health' },
  { number: 6, slug: 'calcium-centrality', title: 'The Centrality of Calcium in Living Soil' },
  { number: 7, slug: 'calcium-signaling', title: 'Calcium as a Plant Second Messenger' },
  { number: 8, slug: 'ca-mg-ratio', title: 'The Ca:Mg Ratio Debate' },
  { number: 9, slug: 'bioavailability', title: 'Nutritional Bioavailability of Organic Minerals' },
  { number: 10, slug: 'plant-immunity', title: 'Plant Immunity & Balanced Soil Nutrition' },
  { number: 11, slug: 'mycorrhiza', title: 'The Mycorrhizal Paradigm' },
  { number: 12, slug: 'common-mycelial-networks', title: 'Common Mycelial Networks (CMN) & Mother Trees' },
  { number: 13, slug: 'future-soil-ecology', title: 'Future of Soil Ecology & Carbon Sequestration' },
  { number: 14, slug: 'conclusion', title: 'Conclusion & Key Soil Science Findings' },
].map((c) => ({ ...c, url: `${ORIGIN}/research/${c.slug}` }));

const SURFACES = [
  {
    path: '/',
    url: `${ORIGIN}/`,
    title: 'Daley Organics Home',
    description: 'Grants Pass, Oregon organic soil yard, signature living soil blends, verified reviews, and live yard call / quote form.',
  },
  {
    path: '/products',
    url: `${ORIGIN}/products`,
    title: 'Products Catalog',
    description: 'Complete lineup of living organic soil mixes, Southern Oregon compost blends, and 25-ingredient complete organic fertilizers.',
  },
  {
    path: '/compost-guide',
    url: `${ORIGIN}/compost-guide`,
    title: 'Southern Oregon Compost Science Guide',
    description: 'Peer-reviewed guide covering thermophilic composting biology, 25:1-30:1 C:N green-to-brown ratios, and Rogue Valley clay & heat strategies.',
  },
  {
    path: '/ingredients',
    url: `${ORIGIN}/ingredients`,
    title: '26-Ingredient Library',
    description: 'Detailed reference of all 26 organic base media, biological inoculants, marine inputs, and mineral amendments.',
  },
  {
    path: '/research',
    url: `${ORIGIN}/research`,
    title: 'Soil Science & The Organic Paradigm (14-Chapter Whitepaper)',
    description: '14-chapter technical soil science monograph with 60+ peer-reviewed references and 27 visual blueprints.',
  },
  {
    path: '/blog',
    url: `${ORIGIN}/blog`,
    title: 'Growing Guides & Soil Science Blog',
    description: '27 in-depth organic amendment and Rogue Valley gardening field guides.',
  },
  {
    path: '/delivery',
    url: `${ORIGIN}/delivery`,
    title: 'Bulk Delivery Policy & Local Haulers',
    description: 'Independent third-party bulk delivery instructions, strict pre-pickup payment policy, and non-exclusive local hauler directory.',
  },
  {
    path: '/delivery/murphy',
    url: `${ORIGIN}/delivery/murphy`,
    title: 'Murphy, Oregon Bulk Hauling Info',
    description: 'Coordinating independent bulk hauling of organic soil and compost to Murphy, Oregon.',
  },
  {
    path: '/delivery/williams',
    url: `${ORIGIN}/delivery/williams`,
    title: 'Williams, Oregon Bulk Hauling Info',
    description: 'Coordinating independent bulk hauling of organic soil, compost, and fertilizer totes to Williams, Oregon.',
  },
  {
    path: '/about',
    url: `${ORIGIN}/about`,
    title: 'About Daley Organics & Founder Cameron Daley',
    description: 'Family-owned Grants Pass organic soil yard founded by Cameron Daley in 2014, Southern Oregon roots, and verified directory profiles.',
  },
  {
    path: '/faq',
    url: `${ORIGIN}/faq`,
    title: 'Frequently Asked Questions',
    description: 'Direct answers on yard pickup, third-party bulk hauling, payment methods, certified organic inputs, and soil pH.',
  },
  {
    path: '/terms',
    url: `${ORIGIN}/terms`,
    title: 'Terms of Service',
    description: 'Official Terms of Service including Third-Party Bulk Delivery Policy, customer responsibilities, and strict payment-before-loading rules.',
  },
  {
    path: '/privacy',
    url: `${ORIGIN}/privacy`,
    title: 'Privacy Policy',
    description: 'Privacy practices covering D1 lead storage, live call assistant intake, and cookieless analytics.',
  },
];

// Simple reliable YAML frontmatter parser for our blog markdown files
function parseBlogPost(file) {
  const slug = file.replace(/\.md$/, '');
  const raw = readFileSync(join(blogDir, file), 'utf8').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm = m ? m[1] : '';
  const body = (m ? m[2] : raw).trim();

  const scalar = (key) => {
    const rx = new RegExp(`^${key}:\\s*(?:"([^"]*)"|'([^']*)'|(.+?))\\s*$`, 'm');
    const hit = fm.match(rx);
    return hit ? (hit[1] ?? hit[2] ?? hit[3] ?? '').trim() : '';
  };

  const list = (key) => {
    const idx = fm.search(new RegExp(`^${key}:\\s*$`, 'm'));
    if (idx === -1) return [];
    const rest = fm.slice(idx).split('\n').slice(1);
    const out = [];
    for (const line of rest) {
      if (/^[a-zA-Z0-9_-]+:/.test(line)) break;
      const item = line.match(/^\s*-\s*(?:"([^"]*)"|'([^']*)'|(.+))$/);
      if (item) out.push((item[1] ?? item[2] ?? item[3] ?? '').trim());
    }
    return out;
  };

  // Extract inline YAML array like tags: ["a", "b"]
  const inlineList = (key) => {
    const rx = new RegExp(`^${key}:\\s*\\[(.*)\\]\\s*$`, 'm');
    const hit = fm.match(rx);
    if (!hit) return list(key);
    return hit[1]
      .split(',')
      .map((s) => s.trim().replace(/^["']|["']$/g, ''))
      .filter(Boolean);
  };

  const title = scalar('title') || slug;
  const date = scalar('date') || '2026-07-12';
  const category = scalar('category') || 'Soil Science';
  const readingTime = scalar('readingTime') || '';
  const description = scalar('description') || scalar('excerpt') || '';
  const tldr = list('tldr');
  const tags = inlineList('tags');
  const relatedProducts = inlineList('relatedProducts');

  return {
    slug,
    url: `${ORIGIN}/blog/${slug}`,
    title,
    date,
    category,
    readingTime,
    description,
    ogImage: `${ORIGIN}/og/blog-${slug}.jpg`,
    tldr,
    tags,
    relatedProducts,
    body,
  };
}

const articles = readdirSync(blogDir)
  .filter((f) => f.endsWith('.md'))
  .sort()
  .map(parseBlogPost);

// ---------------------------------------------------------------------------
// 1. Write public/llms.txt (concise discovery file)
// ---------------------------------------------------------------------------
const llmsTxt = [
  '# Daley Organics',
  '',
  '> Living organic soil mixes, Southern Oregon compost blends, and 25-ingredient complete organic fertilizers crafted in Grants Pass, Oregon since 2014.',
  '',
  `Updated: ${UPDATED}. Located at 8470 Monument Dr, Grants Pass, OR 97526. Open Mon–Sat, 9:00 AM – 5:00 PM (seasonal; off-season by appointment).`,
  `Live Yard Call & AI Voice Assistant: https://call.daleyorganics.com/call`,
  `Google Business Profile: ${GOOGLE_MAPS_URL}`,
  `Powered by LEVERAGE AI LLC: https://leverageai.network`,
  '',
  '## Core surfaces',
  ...SURFACES.map((s) => `- [${s.title}](${s.url}): ${s.description}`),
  '',
  '## Products',
  ...PRODUCTS.map((p) => `- [${p.name}](${p.url}): ${p.price}. ${p.bestFor}`),
  '',
  '## Independent bulk delivery & payment policy',
  `- Non-affiliation: ${DELIVERY_POLICY.notice}`,
  `- Customer step 1: ${DELIVERY_POLICY.customerSteps[0]}`,
  `- Customer step 2: ${DELIVERY_POLICY.customerSteps[1]}`,
  `- Payment rule: ${DELIVERY_POLICY.paymentRule}`,
  ...DELIVERY_POLICY.providers.map(
    (pr) =>
      `- Local hauler — [${pr.name}](${pr.url}): ${pr.phone} · ${pr.serviceArea}${pr.hours ? ` · ${pr.hours}` : ''}`,
  ),
  '',
  '## Soil science research (14 chapters)',
  ...RESEARCH_CHAPTERS.map((c) => `- [Ch. ${String(c.number).padStart(2, '0')} — ${c.title}](${c.url})`),
  '',
  '## Growing guides (27 articles)',
  ...articles.map((a) => `- [${a.title}](${a.url}): ${a.description}`),
  '',
  '## Machine-readable endpoints',
  `- [Complete text corpus (llms-full.txt)](${ORIGIN}/llms-full.txt): Full product catalog, delivery policy, research chapters, and complete text of all 27 growing guides.`,
  `- [Structured JSON index (index.json)](${ORIGIN}/index.json): Machine-readable JSON dataset of all surfaces, products, local bulk haulers, research chapters, and blog guides.`,
  `- [XML Sitemap](${ORIGIN}/sitemap.xml): Canonical list of all 61 indexable pages.`,
  '',
].join('\n');

writeFileSync(join(publicDir, 'llms.txt'), llmsTxt, 'utf8');

// ---------------------------------------------------------------------------
// 2. Write public/llms-full.txt (complete corpus for RAG / AI agents)
// ---------------------------------------------------------------------------
const llmsFullParts = [
  '# Daley Organics — Full Text Corpus',
  '',
  '> Complete catalog, third-party bulk delivery policy, payment terms, local hauler directory, 14-chapter soil science index, and full editorial text of all 27 growing guides from Daley Organics (Grants Pass, Oregon).',
  '',
  `Source: ${ORIGIN}/`,
  `Updated: ${UPDATED}`,
  `Live Yard Call: https://call.daleyorganics.com/call`,
  `Structured JSON Index: ${ORIGIN}/index.json`,
  `Content-Signal: ai-input=yes, search=yes, ai-train=no`,
  '',
  '---',
  '',
  '## Yard Information & Ordering',
  '',
  '- Business Name: Daley Organics LLC (founded 2014 by Cameron Daley)',
  '- Address: 8470 Monument Dr, Grants Pass, OR 97526 (1 mile past North Valley High School toward Merlin)',
  '- Hours: Monday–Saturday, 9:00 AM – 5:00 PM (closed Sunday; off-season by appointment)',
  '- Live Browser Call & AI Receptionist: https://call.daleyorganics.com/call',
  '- Email: macmonk@live.com',
  `- Accepted Payments: ${DELIVERY_POLICY.acceptedPayments.join(', ')}`,
  `- Payment Rule: ${DELIVERY_POLICY.paymentRule}`,
  '',
  '---',
  '',
  '## Independent Bulk Delivery Policy & Local Haulers',
  '',
  DELIVERY_POLICY.notice,
  '',
  '### Customer Responsibilities',
  ...DELIVERY_POLICY.customerSteps.map((s, i) => `${i + 1}. ${s}`),
  '',
  '### Non-Exclusive Local Bulk Delivery Providers',
  ...DELIVERY_POLICY.providers.map(
    (pr) =>
      `- **${pr.name}** | Phone: ${pr.phone} | Website: ${pr.url} | Area: ${pr.serviceArea}${pr.location ? ` | Location: ${pr.location}` : ''}${pr.hours ? ` | Hours: ${pr.hours}` : ''}`,
  ),
  '',
  '---',
  '',
  '## Complete Product Lineup',
  '',
  ...PRODUCTS.flatMap((p) => {
    const lines = [
      `### ${p.name}`,
      `Source: ${p.url}`,
      `Category: ${p.category}`,
      `Pricing: ${p.price}`,
    ];
    if (p.npk) lines.push(`Guaranteed Analysis: NPK ${p.npk}`);
    if (p.fertilizerIncluded) lines.push(`Fertility Included: ${p.fertilizerIncluded}`);
    lines.push(`Best For: ${p.bestFor}`);
    if (p.variants) {
      lines.push('Variants:');
      for (const v of p.variants) {
        lines.push(`- ${v.name} (${v.price}): ${v.fertilizerIncluded} — ${v.url}`);
      }
    }
    lines.push('');
    return lines;
  }),
  '---',
  '',
  '## Soil Science & The Organic Paradigm (14 Chapters)',
  '',
  ...RESEARCH_CHAPTERS.map((c) => `- Chapter ${String(c.number).padStart(2, '0')}: ${c.title} (${c.url})`),
  '',
  '---',
  '',
  '## Growing Guides & Organic Amendment Library (Full Text)',
  '',
  ...articles.flatMap((a) => {
    const block = [
      `### ${a.title}`,
      '',
      `Source: ${a.url}`,
      `Category: ${a.category} | Published: ${a.date}${a.readingTime ? ` | ${a.readingTime}` : ''}`,
      '',
    ];
    if (a.tldr.length > 0) {
      block.push('**TL;DR:**');
      for (const pt of a.tldr) block.push(`- ${pt}`);
      block.push('');
    }
    block.push(a.body, '', '---', '');
    return block;
  }),
];

writeFileSync(join(publicDir, 'llms-full.txt'), llmsFullParts.join('\n'), 'utf8');

// ---------------------------------------------------------------------------
// 3. Write public/index.json (machine-readable structured index)
// ---------------------------------------------------------------------------
const indexJson = {
  site: {
    name: 'Daley Organics',
    legalName: 'Daley Organics LLC',
    url: `${ORIGIN}/`,
    description:
      'Premium living organic soil mixes, Southern Oregon compost blends, and 25-ingredient complete organic fertilizers crafted in Grants Pass, Oregon since 2014.',
    updated: UPDATED,
    founded: 2014,
    founder: 'Cameron Daley',
    location: {
      streetAddress: '8470 Monument Dr',
      city: 'Grants Pass',
      region: 'OR',
      postalCode: '97526',
      country: 'US',
      areaServed: ['Grants Pass', 'Merlin', 'Murphy', 'Williams', 'Wilderville', 'Rogue River', 'Josephine County'],
      googleMapsUrl: GOOGLE_MAPS_URL,
    },
    hours: 'Mon-Sat 09:00-17:00 PT (seasonal; off-season by appointment)',
    contact: {
      liveCallUrl: 'https://call.daleyorganics.com/call',
      email: 'macmonk@live.com',
      contactFormEndpoint: `${ORIGIN}/api/contact`,
    },
    poweredBy: {
      name: 'LEVERAGE AI LLC',
      url: 'https://leverageai.network',
    },
    sameAs: [
      GOOGLE_MAPS_URL,
      'https://www.facebook.com/people/Daley-Organics/100035320282815/',
      'https://www.instagram.com/dirtydaley/',
      'https://www.yelp.com/biz/daley-organics-grants-pass',
      'https://www.bbb.org/us/or/grants-pass/profile/soil/daley-organics-llc-1296-1000172000',
      'https://topsoil.com/oregon/grants-pass/daley-organics/',
      'https://oregonsmbdirectory.com/city/grants-pass/construction-home-services/daley-organics/',
      'https://oregonsmbdirectory.com/city/grants-pass/retail-shopping/daley-organics/',
      'https://www.yellowpages.com/grants-pass-or/mip/daley-organics-575888243',
      'https://www.chamberofcommerce.com/business-directory/oregon/grants-pass/mulch-supplier/2026684095-daley-organics',
    ],
    contentSignal: 'ai-input=yes, search=yes, ai-train=no',
    license: 'Public catalog and soil science editorial content by Daley Organics LLC. Cite canonical URLs.',
  },
  counts: {
    indexablePages: SURFACES.length + PRODUCTS.length + RESEARCH_CHAPTERS.length + articles.length,
    surfaces: SURFACES.length,
    products: PRODUCTS.length,
    ingredients: 26,
    researchChapters: RESEARCH_CHAPTERS.length,
    articles: articles.length,
    deliveryProviders: DELIVERY_POLICY.providers.length,
  },
  endpoints: {
    llmsTxt: `${ORIGIN}/llms.txt`,
    llmsFullTxt: `${ORIGIN}/llms-full.txt`,
    indexJson: `${ORIGIN}/index.json`,
    sitemapXml: `${ORIGIN}/sitemap.xml`,
    robotsTxt: `${ORIGIN}/robots.txt`,
  },
  surfaces: SURFACES,
  products: PRODUCTS,
  deliveryPolicy: DELIVERY_POLICY,
  researchChapters: RESEARCH_CHAPTERS,
  articles: articles.map(({ body: _body, ...meta }) => meta),
};

writeFileSync(join(publicDir, 'index.json'), JSON.stringify(indexJson, null, 2) + '\n', 'utf8');

console.log(
  `LLM corpus written — llms.txt (${Buffer.byteLength(llmsTxt)} B), llms-full.txt (${Buffer.byteLength(llmsFullParts.join('\n'))} B), index.json (${Buffer.byteLength(JSON.stringify(indexJson, null, 2))} B)`,
);
