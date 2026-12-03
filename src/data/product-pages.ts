/**
 * Canonical product page metadata, ingredient synergy breakdowns,
 * and anti-cannibalization slug routing for /products/[slug].
 *
 * SEO Strategy:
 * - Standard Merlin Blend ($55/yd) and Merlin Power Blend + COF ($70/yd) share ONE
 *   canonical URL (/products/southern-oregon-compost-merlin-blend) with #power anchor
 *   so both variants reinforce a single commercial "Southern Oregon Compost" target
 *   instead of competing against each other.
 * - Pure 100% Organic Compost lives at /products/organic-compost (pure soil-life
 *   injector intent).
 * - Educational composting science lives at /compost-guide (informational intent).
 */

export interface IngredientSynergyItem {
  name: string;
  ratio?: string;
  role: string;
  howItWorks: string;
  blogSlug?: string;
}

export interface ProductVariant {
  id: string;
  anchorId: string;
  name: string;
  badge: string;
  price: string;
  priceNumeric?: string;
  fertilizerIncluded: string;
  summary: string;
  bestFor: string;
  imageKey: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductPageSpec {
  slug: string;
  collectionId: string;
  name: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string;
  eyebrow: string;
  badge: string;
  categoryLabel: string;
  imageKey: string;
  bannerKey?: string;
  ogSlug: string;
  price?: string;
  priceNumeric?: string;
  totePrice?: string;
  npk?: string;
  fertilizerIncluded?: string;
  usage: string;
  season: string;
  releaseType: string;
  bestFor: string;
  intro: string[];
  synergyHeading: string;
  synergyIntro: string;
  synergyItems: IngredientSynergyItem[];
  variants?: ProductVariant[];
  relatedResearch: { slug: string; title: string }[];
  relatedProducts: string[];
  faqs: ProductFaq[];
}

export const PRODUCT_PAGES: ProductPageSpec[] = [
  {
    slug: 'daleys-mix',
    collectionId: 'daleys-mix',
    name: "Daley's Mix",
    h1: "Daley's Mix — Elite Living Organic Soil Blend",
    seoTitle: "Daley's Mix Organic Soil | Daley Organics",
    metaDescription:
      "Daley's Mix ($140/yd): light-textured living organic soil with 21 amendments, 20 lbs complete fertilizer, and 10 lbs extra 8-3-1 bat guano in Grants Pass, OR.",
    keywords:
      "Daley's Mix Grants Pass, elite organic soil Oregon, bulk living soil Rogue Valley, bat guano soil mix, raised bed organic soil Southern Oregon",
    eyebrow: 'Flagship Growing Media · Category A',
    badge: 'Best Seller',
    categoryLabel: 'Premium Growing Media',
    imageKey: 'art-worm-castings.webp',
    bannerKey: 'banner-daley-organics.webp',
    ogSlug: 'product-daleys-mix',
    price: '$140 per yard',
    priceNumeric: '140.00',
    totePrice: '$300 per 2-yard tote',
    fertilizerIncluded: '20 lbs Complete Organic Fertilizer + 10 lbs 8-3-1 Bat Guano per yard',
    usage: 'Ready to plant straight from the hopper or 2-yard tote into raised beds, fabric pots, or in-ground rows.',
    season: 'All Seasons',
    releaseType: 'Immediate + Slow & Steady',
    bestFor: 'High-yield vegetable gardens, serious growers, heavy feeders, fabric containers, and raised beds',
    intro: [
      "Daley's Mix is our flagship, light-textured growing medium crafted in Grants Pass for growers who refuse to compromise on root-zone aeration, microbial density, or BRIX flavor.",
      'Every cubic yard combines a six-part aerated base (coco fiber, sphagnum peat, perlite, Oregon pumice, bio fiber, and premium organic compost) with 21 certified organic amendments, 20 lbs of our complete fertilizer blend, and an extra 10 lbs of 8-3-1 bat guano.',
    ],
    synergyHeading: 'How the Base Media & 21 Amendments Work Together',
    synergyIntro:
      'Instead of dumping soluble salts onto inert dirt, Daley’s Mix pairs physical pore architecture with living fungal and bacterial networks so nutrients release on demand as roots exhale exudates.',
    synergyItems: [
      {
        name: 'Sphagnum Peat Moss & Coco Fiber',
        ratio: '45% combined',
        role: 'Moisture Reservoir & Cation Buffer',
        howItWorks:
          'Peat (35%) and pH-neutral coco coir (10%) hold even moisture without suffocating fine feeder roots, preventing summer dry-out in 100°F Rogue Valley heat.',
        blogSlug: 'coco-coir-sustainable-alternative',
      },
      {
        name: 'Perlite & Oregon Volcanic Pumice',
        ratio: '40% combined',
        role: 'Permanent Root-Zone Oxygenation',
        howItWorks:
          'Perlite (25%) keeps container weight light while porous volcanic pumice (15%) never floats or crushes—locking in permanent oxygen channels and slow trace minerals.',
        blogSlug: 'pumice-porous-rock-soil',
      },
      {
        name: 'Premium Organic Compost & Bio Fiber',
        ratio: '15% combined',
        role: 'Living Microbial Inoculum & Humus',
        howItWorks:
          'Screens of mature thermophilic compost (10%) and bio fiber (5%) seed the mix with billions of beneficial bacteria, protozoa, and humic colloids that boost Cation Exchange Capacity.',
        blogSlug: 'composting-science-soil-biology',
      },
      {
        name: 'Extra 10 lbs 8-3-1 Bat Guano + 20 lbs COF',
        ratio: '30 lbs / cubic yard',
        role: 'Staged Biological Nutrition Engine',
        howItWorks:
          'Fast-acting marine and guano nitrogen jumpstarts early root vigor while feather meal, fish bone meal, kelp, crab meal, humic acids, and mycorrhizal fungi sustain heavy fruiting all season.',
        blogSlug: 'bat-guano-cave-fertilizer',
      },
    ],
    relatedResearch: [
      { slug: 'living-soil', title: 'Ch. 01: The Living Soil Matrix' },
      { slug: 'mycorrhiza', title: 'Ch. 11: The Mycorrhizal Paradigm' },
    ],
    relatedProducts: ['premium-soil-mix', 'southern-oregon-compost-merlin-blend', 'grow-blend', 'bloom-blend'],
    faqs: [
      {
        question: "Do I need to add fertilizer to Daley's Mix at planting?",
        answer:
          "No. Every yard already includes 20 lbs of our 25-ingredient Complete Organic Fertilizer plus 10 lbs of 8-3-1 bat guano—ready to plant straight out of the truck or tote.",
      },
      {
        question: "What is the difference between Daley's Mix and Premium Soil Mix?",
        answer:
          "Daley's Mix ($140/yd) has a lighter, airier ratio with bio fiber plus an extra 10 lbs of 8-3-1 bat guano per yard for peak yield. Premium Soil Mix ($130/yd) shares the same organic foundation and 20 lbs of COF for everyday raised beds and home gardens.",
      },
    ],
  },
  {
    slug: 'premium-soil-mix',
    collectionId: 'premium-soil-mix',
    name: 'Premium Soil Mix',
    h1: 'Premium Soil Mix — Foundation Organic Garden Blend',
    seoTitle: 'Premium Organic Soil Mix | Daley Organics',
    metaDescription:
      'Premium Soil Mix ($130/yd): Rogue Valley foundation blend with coco, peat, perlite, pumice, compost, 20 organic amendments, and 20 lbs complete fertilizer.',
    keywords:
      'Premium Soil Mix Grants Pass, raised bed soil Southern Oregon, organic garden soil Rogue Valley, bulk planting mix Oregon',
    eyebrow: 'Foundation Growing Media · Category A',
    badge: 'Foundation',
    categoryLabel: 'Premium Growing Media',
    imageKey: 'soil-mix.jpg',
    bannerKey: 'banner-daley-organics.webp',
    ogSlug: 'product-premium-soil-mix',
    price: '$130 per yard',
    priceNumeric: '130.00',
    totePrice: '$280 per 2-yard tote',
    fertilizerIncluded: '20 lbs Complete Organic Fertilizer per yard',
    usage: 'Fill raised vegetable beds, heirloom tomato rows, flower borders, and large outdoor planters.',
    season: 'All Seasons',
    releaseType: 'Slow & Steady',
    bestFor: 'Home vegetable gardens, raised beds, cut-flower borders, and seasonal organic crops',
    intro: [
      'Premium Soil Mix is our workhorse foundation blend for Rogue Valley home gardeners, market growers, and landscapers who want living soil performance without paying for extra bat guano.',
      'Built on coco fiber, peat moss, perlite, Oregon pumice, and 100% organic compost—then enriched with 20 organic amendments and 20 lbs of Complete Organic Fertilizer in every yard.',
    ],
    synergyHeading: 'How the 5 Base Components & 20 Amendments Work Together',
    synergyIntro:
      'Balanced drainage, moisture retention, calcium buffering, and microbial inoculation ensure transplants establish rapidly without shock.',
    synergyItems: [
      {
        name: 'Coco Fiber & Peat Moss',
        role: 'Water Holding & Root Cushion',
        howItWorks: 'Holds consistent moisture between hot Southern Oregon waterings while keeping soil loose and friable.',
        blogSlug: 'peat-moss-ancient-carbon',
      },
      {
        name: 'Perlite & Volcanic Pumice',
        role: 'Drainage & Gas Exchange',
        howItWorks: 'Prevents winter compaction and gives aerobic soil microbes the oxygen required to cycle organic nitrogen.',
        blogSlug: 'perlite-volcanic-glass-drainage',
      },
      {
        name: 'Premium Organic Compost & Worm Castings',
        role: 'Microbial & Humic Foundation',
        howItWorks: 'Supplies stable humus colloids and living microbial diversity that unlock phosphorus and trace minerals.',
        blogSlug: 'worm-castings-black-gold',
      },
      {
        name: '20 lbs Complete Organic Fertilizer (COF)',
        role: 'Full-Spectrum Season Nutrition',
        howItWorks: 'Combines kelp, alfalfa, fish bone, oyster shell, gypsum, glacial rock dust, and mycorrhiza for sustained plant vigor.',
        blogSlug: 'understanding-npk',
      },
    ],
    relatedResearch: [
      { slug: 'electrochemistry', title: 'Ch. 02: Electrochemistry of Soil (CEC)' },
      { slug: 'calcium-centrality', title: 'Ch. 06: Centrality of Calcium' },
    ],
    relatedProducts: ['daleys-mix', 'southern-oregon-compost-merlin-blend', 'organic-compost'],
    faqs: [
      {
        question: 'How many cubic yards do I need for raised beds?',
        answer:
          'One cubic yard equals 27 cubic feet—enough to fill a 4 ft × 8 ft raised bed roughly 10 inches deep. Call (541) 441-0510 and we will calculate your exact load.',
      },
      {
        question: 'Is Premium Soil Mix available in 2-yard totes?',
        answer: 'Yes — $130 per loose yard loaded into your truck or trailer, or $280 per 2-yard super-sack tote.',
      },
    ],
  },
  {
    slug: 'southern-oregon-compost-merlin-blend',
    collectionId: 'merlin-blend',
    name: 'Southern Oregon Compost — Merlin Blend & Power Blend',
    h1: "Southern Oregon's Best Compost Blend for Growing Crops",
    seoTitle: 'Southern Oregon Compost Blend — Merlin | Daley Organics',
    metaDescription:
      "Southern Oregon's best compost blend for growing crops: Merlin Blend ($55/yd) & Merlin Power Blend + 10 lbs COF ($70/yd). Compost, bark, pumice & topsoil in Grants Pass.",
    keywords:
      'Southern Oregon compost, Southern Oregon compost blend, Merlin Blend soil Grants Pass, Merlin Power Blend COF, bulk compost soil Josephine County, Rogue Valley garden soil',
    eyebrow: 'Southern Oregon Compost Blend · Standard & Power (+COF)',
    badge: 'Best Value · $55–$70/yd',
    categoryLabel: 'Compost-Based Bulk Soil Blends',
    imageKey: 'banner-merlin-blend.webp',
    bannerKey: 'banner-merlin-power-blend.webp',
    ogSlug: 'product-southern-oregon-compost-merlin-blend',
    price: '$55/yd Standard · $70/yd Power (+COF)',
    priceNumeric: '55.00',
    fertilizerIncluded: 'Standard: Compost-driven · Power Blend (#power): +10 lbs Complete Organic Fertilizer / yard',
    usage: 'Fill large raised beds, vegetable rows, orchards, vineyard blocks, lawn renovations, and landscape beds at bulk scale.',
    season: 'All Seasons',
    releaseType: 'Long-Term Living Soil Builder',
    bestFor: 'Vegetable crops, large raised beds, food forests, lawn prep, and high-volume Southern Oregon landscaping',
    intro: [
      'When Southern Oregon growers need serious volume without sacrificing living soil biology, Merlin Blend delivers the region’s highest-value compost-based growing soil—available in both Standard Merlin Blend ($55/yd) and our supercharged Merlin Power Blend with 10 lbs of Complete Organic Fertilizer ($70/yd).',
      'Rather than selling unscreened yard-waste mulch that ties up nitrogen or heavy native clay that turns to brick in July, we balance mature thermophilic organic compost with aged bark dust, bio fiber, volcanic pumice, and screened local topsoil so crops root deeply from week one.',
    ],
    synergyHeading: 'Ingredient Breakdown: How Every Component Works Together',
    synergyIntro:
      'Great compost soil is a structural and biological partnership. Each of the five core materials (plus optional COF in the Power Blend) solves a specific Southern Oregon soil bottleneck:',
    synergyItems: [
      {
        name: '100% Mature Organic Compost',
        role: 'Living Microbial Engine & Humus Core',
        howItWorks:
          'Supplies thermophilically stabilized organic matter (100–300 meq/100g CEC), beneficial bacteria, fungi, and slow-release humic acids that unlock native Rogue Valley minerals and suppress root pathogens.',
        blogSlug: 'composting-science-soil-biology',
      },
      {
        name: 'Aged Bark Dust & Bio Fiber',
        role: 'Fungal Food & Long-Term Carbon Structure',
        howItWorks:
          'Pre-aged woody carbon resists rapid breakdown so beds don’t slump mid-season while feeding saprophytic and mycorrhizal fungi that glue soil particles into water-holding aggregates.',
        blogSlug: 'mycorrhizal-network',
      },
      {
        name: 'Oregon Volcanic Pumice',
        role: 'Permanent Drainage & Clay-Busting Aeration',
        howItWorks:
          'Porous volcanic stone creates permanent air pockets that keep winter rains draining cleanly and stores trace moisture inside microscopic pores during 100°F Southern Oregon summers.',
        blogSlug: 'pumice-porous-rock-soil',
      },
      {
        name: 'Screened Local Topsoil',
        role: 'Mineral Anchor & Root Stability',
        howItWorks:
          'Provides mineral silt, clay exchange sites, and physical weight so tall tomato trellises, fruit trees, and perennial crops anchor firmly and buffer temperature swings.',
        blogSlug: 'glacial-rock-dust-remineralize',
      },
      {
        name: 'Merlin Power Upgrade (#power): +10 lbs Complete Organic Fertilizer',
        ratio: '+$15/yd ($70/yd total)',
        role: 'Day-One 25-Ingredient Crop Fertility',
        howItWorks:
          'Blends 10 lbs per yard of our full-spectrum COF (kelp, crab, fish bone, alfalfa, feather meal, oyster shell, gypsum, humic acids, and mycorrhiza) directly into the compost matrix—eliminating a separate fertilizing pass on new beds.',
        blogSlug: 'understanding-npk',
      },
    ],
    variants: [
      {
        id: 'merlin-standard',
        anchorId: 'standard',
        name: 'Merlin Blend (Standard)',
        badge: 'Best Value · $55/yd',
        price: '$55 per yard',
        priceNumeric: '55.00',
        fertilizerIncluded: 'Compost-driven organic fertility (add your own top-dress or compost tea)',
        summary:
          'Our high-volume Southern Oregon compost soil combining Organic Compost, Aged Bark Dust, Bio Fiber, Pumice, and Screened Topsoil—built for large landscape installs, lawn top-dressing, and budget-friendly bulk bed fill.',
        bestFor: 'Large landscaping projects, yard leveling, perennial borders, and bulk soil building (10+ yard discounts)',
        imageKey: 'banner-merlin-blend.webp',
      },
      {
        id: 'merlin-power',
        anchorId: 'power',
        name: 'Merlin Power Blend (with COF)',
        badge: 'Power Upgrade · $70/yd',
        price: '$70 per yard',
        priceNumeric: '70.00',
        fertilizerIncluded: '10 lbs of 25-Ingredient Complete Organic Fertilizer (COF) mixed into every yard',
        summary:
          'The exact same living Southern Oregon compost, bark, bio fiber, pumice, and topsoil base—supercharged with 10 lbs of Daley Organics Complete Organic Fertilizer per cubic yard for immediate crop nutrition from day one.',
        bestFor: 'New vegetable raised beds, high-Brix market crops, orchard planting, and growers wanting zero-step fertility',
        imageKey: 'banner-merlin-power-blend.webp',
      },
    ],
    relatedResearch: [
      { slug: 'living-soil', title: 'Ch. 01: The Living Soil Matrix' },
      { slug: 'regenerative', title: 'Ch. 04: Regenerative & Organic Counter-Approach' },
      { slug: 'electrochemistry', title: 'Ch. 02: Electrochemistry of Soil (CEC)' },
    ],
    relatedProducts: ['organic-compost', 'daleys-mix', 'premium-soil-mix', 'grow-blend'],
    faqs: [
      {
        question: 'Should I choose Standard Merlin Blend ($55/yd) or Merlin Power Blend ($70/yd)?',
        answer:
          'Choose Standard Merlin Blend ($55/yd) for general landscaping, lawn prep, or if you plan to blend your own amendments. Choose Merlin Power Blend ($70/yd) for vegetable beds, fruiting crops, and new gardens where you want 10 lbs of 25-ingredient Complete Organic Fertilizer mixed evenly into every yard from day one.',
      },
      {
        question: 'Can you deliver Merlin Blend in bulk across Southern Oregon?',
        answer:
          'Daley Organics is not directly affiliated with delivery drivers, and we list independent local bulk haulers (Brent Ridley Construction, Lasater Logistics, and John Cobbs Trucking) on our Delivery page. Schedule with your chosen hauler during our open hours, contact Daley Organics with the hauling company, name, address, product, and quantity, and pay before or at pickup (major credit cards, cash, or CashApp).',
      },
      {
        question: 'How does Merlin Blend handle Southern Oregon clay soil?',
        answer:
          'Mature compost humic acids flocculate tight clay particles while Oregon volcanic pumice and aged bark dust keep pore spaces open so winter rain infiltrates instead of pooling.',
      },
    ],
  },
  {
    slug: 'organic-compost',
    collectionId: 'organic-compost',
    name: 'Premium Organic Compost',
    h1: "Southern Oregon's Pure Thermophilic Organic Compost",
    seoTitle: 'Pure Organic Compost Grants Pass | Daley Organics',
    metaDescription:
      '100% pure thermophilic organic compost in Grants Pass, OR. Inject living microbes, boost CEC, break up Rogue Valley clay, and top-dress raised beds naturally.',
    keywords:
      'organic compost Grants Pass, bulk compost Southern Oregon, thermophilic compost Rogue Valley, top-dressing compost Oregon, living soil compost',
    eyebrow: '100% Pure Soil Life Injector · Category B',
    badge: '100% Organic',
    categoryLabel: 'Soil Builders & Compost',
    imageKey: 'art-organic-compost.webp',
    bannerKey: 'banner-daley-organics.webp',
    ogSlug: 'product-organic-compost',
    usage: 'Top-dress raised beds 1/4"–1" to inoculate microbes, or incorporate 1"–3" into the top 6" of native Southern Oregon clay.',
    season: 'All Seasons',
    releaseType: 'Slow-Release Humus & Biology',
    bestFor: 'Annual bed top-dressing, clay soil rehabilitation, orchard mulching, and compost tea brewing',
    intro: [
      'Pure, finished organic compost is the single highest-leverage amendment you can add to Southern Oregon soil. Unlike raw bark mulch or unfinished manure that steals nitrogen and burns roots, our thermophilic compost is fully matured into dark, earthy, crumb-structured humus.',
      'Use it straight as a biological soil-life injector for existing beds, or pair it with our Merlin Blend when you need ready-to-plant bulk soil volume.',
    ],
    synergyHeading: 'What Pure Organic Compost Does Inside Your Soil',
    synergyIntro:
      'Finished compost transforms physical structure, chemical holding capacity, and biological disease defense simultaneously:',
    synergyItems: [
      {
        name: 'Stable Humic & Fulvic Colloids',
        role: 'Massive CEC Nutrient Magnet',
        howItWorks:
          'Humus contributes 100–300 meq/100g of Cation Exchange Capacity—holding calcium, magnesium, potassium, and ammonium against winter Rogue Valley rain leaching.',
        blogSlug: 'humic-acids-leonardite-soil',
      },
      {
        name: 'Diverse Aerobic Microbiome',
        role: 'Living Nutrient Cycling & Pathogen Suppression',
        howItWorks:
          'Populates the rhizosphere with beneficial bacteria, actinomycetes, fungi, and protozoa that convert insoluble rock minerals into plant-available forms.',
        blogSlug: 'composting-science-soil-biology',
      },
      {
        name: 'Soil Aggregate Glues (Polysaccharides & Glomalin)',
        role: 'Water Infiltration & Drought Resilience',
        howItWorks:
          'Each 1% increase in soil organic matter allows soil to hold ~20,000 gallons of additional plant-available water per acre—crucial in dry Southern Oregon summers.',
        blogSlug: 'worm-castings-black-gold',
      },
    ],
    relatedResearch: [
      { slug: 'living-soil', title: 'Ch. 01: The Living Soil Matrix' },
      { slug: 'regenerative', title: 'Ch. 04: Regenerative & Organic Counter-Approach' },
    ],
    relatedProducts: ['southern-oregon-compost-merlin-blend', 'daleys-mix', 'natural-soil-amendments'],
    faqs: [
      {
        question: 'Can I plant seeds directly into 100% pure compost?',
        answer:
          'Pure compost is best blended at 10–30% into soil or applied as a 1/4"–1" top-dress. If you want a ready-to-plant compost-based soil you can fill beds with directly, choose our Merlin Blend ($55/yd) or Merlin Power Blend ($70/yd).',
      },
      {
        question: 'How much compost should I top-dress on raised beds?',
        answer:
          'Apply 1/4 to 1 inch across the top of established beds each spring and fall to inoculate beneficial bacteria and reactivate mineral nutrients.',
      },
    ],
  },
  {
    slug: 'grow-blend',
    collectionId: 'grow-blend',
    name: 'Daley Organics Grow Blend (5-4-2)',
    h1: 'Grow Blend 5-4-2 — 25-Ingredient Organic Fertilizer',
    seoTitle: 'Grow Blend 5-4-2 Organic Fertilizer | Daley Organics',
    metaDescription:
      'Daley Organics Grow Blend (5-4-2): 25-ingredient complete organic fertilizer feeding soil microbes for explosive vegetative growth. Bags & 2,000 lb totes in Grants Pass.',
    keywords:
      'Grow Blend 5-4-2, complete organic fertilizer Grants Pass, 25 ingredient organic fertilizer Oregon, vegetative organic fertilizer Rogue Valley',
    eyebrow: 'Complete Organic Fertilizer · NPK 5-4-2',
    badge: 'NPK 5-4-2',
    categoryLabel: 'Complete Organic Fertilizers',
    imageKey: 'art-grow-blend.webp',
    bannerKey: 'banner-cof-logo.webp',
    ogSlug: 'product-grow-blend',
    npk: '5-4-2',
    usage: 'Incorporate into soil before planting or top-dress every 3–4 weeks during vegetative growth. Available in bags and 2,000 lb farm totes.',
    season: 'Spring & Summer',
    releaseType: 'Fast + 4-Month Sustained Biological Release',
    bestFor: 'Leafy greens, early-season vegetables, transplants, vegetative growth, and soil biology activation',
    intro: [
      'Grow Blend (5-4-2) delivers 3× the ingredient diversity of leading retail organic fertilizers. Rather than relying on one cheap nitrogen source, we layer fast, medium, and 4-month slow-release organic inputs so plants surge cleanly without salt burn.',
      'Every batch includes full-spectrum cations, anions, trace minerals, optimized Ca:Mg balance, worm castings, and live mycorrhizal inoculants.',
    ],
    synergyHeading: 'Layered Nitrogen & Trace-Mineral Synergy',
    synergyIntro: 'Combining marine, terrestrial, plant, and mineral amendments creates uninterrupted feeding across changing spring soil temperatures:',
    synergyItems: [
      {
        name: 'Blood Meal, Fish Meal & Alfalfa Meal',
        role: 'Rapid Early-Season Amino & Growth-Hormone Kickstart',
        howItWorks: 'Supplies immediately available nitrogen plus alfalfa’s natural triacontanol growth stimulant to power rapid root and stem establishment.',
        blogSlug: 'alfalfa-meal-triacontanol',
      },
      {
        name: 'Feather Meal & Soybean Meal',
        role: '4-Month Sustained Slow-Release Nitrogen',
        howItWorks: 'Microbes gradually mineralize keratin and plant proteins over 12–16 weeks, preventing leaching and mid-summer fade.',
        blogSlug: 'feather-meal-slow-nitrogen',
      },
      {
        name: 'Kelp Meal, Crab Meal & Glacial Rock Dust',
        role: '70+ Trace Minerals, Chitin & Biostimulants',
        howItWorks: 'Activates natural plant immunity (chitinase response) and supplies boron, zinc, manganese, and cytokinins for thick stems and deep green foliage.',
        blogSlug: 'kelp-meal-ocean-nutrition',
      },
      {
        name: 'Worm Castings, Humic Acids & Mycorrhiza',
        role: 'Biological Delivery System',
        howItWorks: 'Inoculates roots with symbiotic fungi that expand nutrient absorption 60–100× beyond bare root hairs.',
        blogSlug: 'mycorrhizal-network',
      },
    ],
    relatedResearch: [
      { slug: 'synthetic-fallacy', title: 'Ch. 03: Fallacy of Synthetic Over-Reliance' },
      { slug: 'calcium-signaling', title: 'Ch. 07: Calcium as Second Messenger (N-Ca Synergy)' },
    ],
    relatedProducts: ['bloom-blend', 'daleys-mix', 'southern-oregon-compost-merlin-blend'],
    faqs: [
      {
        question: 'Do you sell Grow Blend in bulk 2,000 lb totes for farms?',
        answer: 'Yes — bulk discounts are available on 2,000 lb fertilizer totes. Call (541) 441-0510 for current farm-scale pricing.',
      },
    ],
  },
  {
    slug: 'bloom-blend',
    collectionId: 'bloom-blend',
    name: "Daley's Bloom Blend (2-7-7)",
    h1: "Daley's Bloom 2-7-7 — High-Phosphorus Organic Fertilizer",
    seoTitle: 'Bloom Blend 2-7-7 Organic Fertilizer | Daley Organics',
    metaDescription:
      "Daley's Bloom (2-7-7): 25-ingredient organic flowering & fruiting fertilizer with fish bone meal, seabird guano, kelp, and K-Mag for dense blooms and high-BRIX fruit.",
    keywords:
      'Bloom Blend 2-7-7, organic bloom fertilizer Oregon, high phosphorus organic fertilizer Grants Pass, flowering soil amendment Rogue Valley',
    eyebrow: 'Complete Organic Fertilizer · NPK 2-7-7',
    badge: 'NPK 2-7-7',
    categoryLabel: 'Complete Organic Fertilizers',
    imageKey: 'art-bloom-blend.webp',
    bannerKey: 'banner-cof-logo.webp',
    ogSlug: 'product-bloom-blend',
    npk: '2-7-7',
    usage: 'Top-dress or scratch into soil at pre-flower transition and mid-fruit set. Water in thoroughly to activate soil microbes.',
    season: 'Summer & Fall',
    releaseType: 'Dual Release (Immediate + Sustained Bloom)',
    bestFor: 'Heirloom tomatoes, peppers, fruit trees, flowering perennials, root crops, and heavy bloom cycles',
    intro: [
      "Daley's Bloom (2-7-7) shifts nutrition smoothly from vegetative leaf growth into dense flower formation, heavy fruit set, and elevated BRIX sugar density.",
      'Rather than forcing blooms with harsh synthetic phosphate salts that kill mycorrhiza, Bloom Blend pairs marine phosphorus, potassium-rich langbeinite, and bioavailable calcium to strengthen cell walls and flavor.',
    ],
    synergyHeading: 'Phosphorus, Potassium & Calcium Flowering Synergy',
    synergyIntro: 'Every bloom amendment works in tandem with fungal hyphae and cellular calcium transport:',
    synergyItems: [
      {
        name: 'Fish Bone Meal, Steamed Bone Meal & Seabird Guano',
        role: 'Bioavailable Organic Phosphorus & Calcium',
        howItWorks: 'Feeds both the flowering plant and arbuscular mycorrhizal fungi—which can supply up to 80% of plant phosphorus demand without lockup.',
        blogSlug: 'fish-bone-meal-phosphorus',
      },
      {
        name: 'K-Mag Trio, Greensand & Kelp Meal',
        role: 'Potassium, Magnesium, Sulfur & Flavor Synthesis',
        howItWorks: 'Regulates stomatal water efficiency during hot August afternoons and drives carbohydrate translocation into fruit and flowers.',
        blogSlug: 'k-mag-langbeinite-triple-mineral',
      },
      {
        name: 'Oyster Shell, Gypsum & Crab Meal',
        role: 'Blossom End Rot Prevention & Pest Resilience',
        howItWorks: 'Cross-links cell wall pectin to prevent tomato blossom end rot while chitin supports natural resistance against late-season pests.',
        blogSlug: 'oyster-shell-calcium-ph',
      },
    ],
    relatedResearch: [
      { slug: 'nutritional-density', title: 'Ch. 05: Nutritional Density & Human Health' },
      { slug: 'plant-immunity', title: 'Ch. 10: Plant Immunity & Nutrient Balance' },
    ],
    relatedProducts: ['grow-blend', 'daleys-mix', 'organic-compost'],
    faqs: [
      {
        question: 'When should I switch from Grow Blend (5-4-2) to Bloom Blend (2-7-7)?',
        answer:
          'Top-dress Bloom Blend 1–2 weeks before flowering begins so soil microbes have time to solubilize phosphorus and potassium right as buds and fruit set.',
      },
    ],
  },
  {
    slug: 'professional-potting-mix',
    collectionId: 'professional-potting-mix',
    name: 'Professional Potting Mix',
    h1: 'Professional Organic Potting Mix for Containers',
    seoTitle: 'Organic Potting Mix Grants Pass | Daley Organics',
    metaDescription:
      'Ready-to-use organic potting mix formulated for containers, hanging baskets, and patio planters in Southern Oregon—balanced drainage, aeration, and living biology.',
    keywords:
      'organic potting mix Grants Pass, container gardening soil Southern Oregon, living potting soil Rogue Valley, patio planter mix',
    eyebrow: 'Container Specialist · Category B',
    badge: 'Container Grade',
    categoryLabel: 'Soil Builders & Potting Media',
    imageKey: 'art-perlite.webp',
    ogSlug: 'product-professional-potting-mix',
    usage: 'Fill pots, patio planters, window boxes, and nursery containers straight out of the bag—no extra mixing needed.',
    season: 'All Seasons',
    releaseType: 'Ready to Use',
    bestFor: 'Patio pots, hanging baskets, herb planters, nursery starts, and indoor/outdoor containers',
    intro: [
      'Container roots face a harsher environment than in-ground plants: zero earthworm migration, rapid summer evaporation, and high risk of perched water tables at the bottom of the pot.',
      'Our Professional Potting Mix balances lightweight volcanic aeration with living microbial inoculants so containers drain cleanly while staying biologically active across multiple cycles.',
    ],
    synergyHeading: 'Container Root-Zone Architecture',
    synergyIntro: 'Engineered specifically for confined root volumes where ordinary garden topsoil compacts and suffocates roots:',
    synergyItems: [
      {
        name: 'Horticultural Perlite & Fine Volcanic Pumice',
        role: 'Zero-Compaction Container Drainage',
        howItWorks: 'Prevents soggy perched water zones at pot bottoms while maintaining oxygen diffusion to root tips.',
        blogSlug: 'perlite-volcanic-glass-drainage',
      },
      {
        name: 'Coco Coir & Peat Fiber Matrix',
        role: 'Even Capillary Re-Wetting',
        howItWorks: 'Re-wets smoothly even after hot Southern Oregon patio days instead of channeling water straight down the pot edges.',
        blogSlug: 'coco-coir-sustainable-alternative',
      },
      {
        name: 'Beneficial Microorganisms & Organic Matter',
        role: 'Self-Renewing Container Fertility',
        howItWorks: 'Keeps container biology thriving so pots improve with light seasonal top-dressing instead of turning into dead dust.',
        blogSlug: 'worm-castings-black-gold',
      },
    ],
    relatedResearch: [{ slug: 'living-soil', title: 'Ch. 01: The Living Soil Matrix' }],
    relatedProducts: ['daleys-mix', 'premium-soil-mix', 'grow-blend'],
    faqs: [
      {
        question: 'Can I reuse Professional Potting Mix next season?',
        answer:
          'Yes! Refresh the top 2 inches with a light top-dress of Premium Organic Compost and Grow Blend (5-4-2) each spring to recharge microbial life.',
      },
    ],
  },
  {
    slug: 'natural-soil-amendments',
    collectionId: 'natural-soil-amendments',
    name: 'Natural Soil Amendments',
    h1: 'Natural Organic Soil Amendments & Clay Builders',
    seoTitle: 'Organic Soil Amendments Grants Pass | Daley Organics',
    metaDescription:
      'Custom organic soil amendments in Grants Pass, OR—gypsum, oyster shell, dolomite lime, glacial rock dust, greensand, humic acids, and living microbes for clay soil.',
    keywords:
      'organic soil amendments Grants Pass, clay soil remediation Southern Oregon, agricultural gypsum Rogue Valley, glacial rock dust Oregon',
    eyebrow: 'Custom Structure & Mineral Remediators · Category B',
    badge: 'Custom Blend',
    categoryLabel: 'Soil Builders & Amendments',
    imageKey: 'art-glacial-rock-dust.webp',
    ogSlug: 'product-natural-soil-amendments',
    usage: 'Incorporate into native ground, depleted acreage, or heavy Rogue Valley clay during spring or fall bed prep.',
    season: 'Spring & Fall',
    releaseType: 'Long-Term Structural & Mineral Builder',
    bestFor: 'Heavy Southern Oregon clay remediation, pH adjustment, mineral remineralization, and acreage restoration',
    intro: [
      'Not every garden problem is solved by adding more NPK. Heavy Josephine County clay sheds water and starves roots of oxygen, while decomposed granite soils leach minerals after every storm.',
      'We supply targeted mineral and biological soil amendments—available individually by pre-order or custom-blended for bulk farm and homestead restoration.',
    ],
    synergyHeading: 'Core Mineral & Structural Remediators',
    synergyIntro: 'Fix the physical structure and electrochemical balance first so every drop of water and nutrient works harder:',
    synergyItems: [
      {
        name: 'Agricultural Gypsum (Calcium Sulfate)',
        role: 'Clay Flocculation Without Raising pH',
        howItWorks: 'Displaces tight sodium and excess magnesium between clay platelets, opening pore channels for roots and rainwater.',
        blogSlug: 'gypsums-great-transformation',
      },
      {
        name: 'Oyster Shell Flour & Dolomite Lime',
        role: 'Gentle pH Buffering & Ca:Mg Balance',
        howItWorks: 'Corrects acidic pine-needle or peat soils while keeping calcium and magnesium in the biological sweet spot.',
        blogSlug: 'dolomite-lime-calcium-magnesium',
      },
      {
        name: 'Glacial Rock Dust, Greensand & Humic Acids',
        role: 'Broad-Spectrum Trace Remineralization & CEC Lift',
        howItWorks: 'Restores 60+ depleted trace elements and binds them onto humic exchange sites where soil microbes feed them directly to roots.',
        blogSlug: 'glacial-rock-dust-remineralize',
      },
    ],
    relatedResearch: [
      { slug: 'ca-mg-ratio', title: 'Ch. 08: The Ca:Mg Ratio Debate' },
      { slug: 'bioavailability', title: 'Ch. 09: Nutritional Bioavailability' },
    ],
    relatedProducts: ['organic-compost', 'southern-oregon-compost-merlin-blend', 'grow-blend'],
    faqs: [
      {
        question: 'Can I pre-order individual organic amendments from Daley Organics?',
        answer:
          'Yes — call (541) 441-0510 to pre-order single amendments or discuss a custom bulk blend tailored to your soil test.',
      },
    ],
  },
];

export const PRODUCT_BY_SLUG: Record<string, ProductPageSpec> = Object.fromEntries(
  PRODUCT_PAGES.map((p) => [p.slug, p]),
);

/** Map legacy content-collection IDs to their canonical /products/<slug> URL */
export const PRODUCT_ID_TO_URL: Record<string, string> = {
  'daleys-mix': '/products/daleys-mix',
  'premium-soil-mix': '/products/premium-soil-mix',
  'merlin-blend': '/products/southern-oregon-compost-merlin-blend',
  'merlin-blend-cof': '/products/southern-oregon-compost-merlin-blend#power',
  'merlin-power-blend': '/products/southern-oregon-compost-merlin-blend#power',
  'organic-compost': '/products/organic-compost',
  'grow-blend': '/products/grow-blend',
  'bloom-blend': '/products/bloom-blend',
  'professional-potting-mix': '/products/professional-potting-mix',
  'natural-soil-amendments': '/products/natural-soil-amendments',
};
