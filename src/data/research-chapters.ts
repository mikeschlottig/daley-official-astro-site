export interface ResearchTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export type ResearchBlock =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { quote: string }
  | { bullets: string[] }
  | { table: ResearchTable };

export interface ResearchBlueprint {
  /** Relative path under /blueprints-webp/ (e.g., "rooted/page1_img1.webp") */
  file: string;
  caption: string;
  alt: string;
}

export interface ResearchRelatedLink {
  label: string;
  href: string;
  kind: 'product' | 'ingredient' | 'blog';
}

export interface ResearchChapter {
  index: number;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  part: string;
  color: 'emerald' | 'amber' | 'teal' | 'orange' | 'red' | 'slate';
  readingTime: string;
  tldr: string;
  content: ResearchBlock[];
  blueprints: ResearchBlueprint[];
  relatedLinks: ResearchRelatedLink[];
}

export const RESEARCH_REPORT_META = {
  title: 'Soil Science & The Organic Paradigm',
  seoTitle: 'Soil Science Research Report | Daley Organics',
  description:
    'A 15-chapter whitepaper on living soil biology, CEC electrochemistry, calcium signaling, and mycorrhizal networks — with 60+ peer-reviewed references.',
  author: 'Cameron Daley',
  datePublished: '2026-04-01',
  dateModified: '2026-12-02',
  referencesCount: '60+',
  blueprintsCount: 27,
  coverBlueprint: {
    file: 'biological/page1_img1.webp',
    caption: 'Biological Soil Intelligence — Framework Overview',
    alt: 'Biological Soil Intelligence framework diagram illustrating interactions between soil microbiology, mineral electrochemistry, and plant root systems',
  },
};

export const RESEARCH_REFERENCES = {
  foundational: [
    'Howard, A. (1940). An Agricultural Testament. Oxford University Press.',
    'Brady, N.C. & Weil, R.R. (2016). The Nature and Properties of Soils (15th ed.). Pearson.',
    'Magdoff, F. & van Es, H. (2021). Building Soils for Better Crops (4th ed.). SARE.',
    'Marschner, H. (2012). Mineral Nutrition of Higher Plants (3rd ed.). Academic Press.',
  ],
  peerReviewed: [
    'Simard, S.W. et al. (1997). Net transfer of carbon between ectomycorrhizal tree species. Nature, 388, 579–582.',
    'Davis, D.R. et al. (2004). Changes in USDA food composition data for 43 garden crops, 1950–1999. JACN, 23(6), 669–682.',
    'Barański, M. et al. (2014). Higher antioxidant concentrations in organically grown crops. British Journal of Nutrition, 112(5), 794–811.',
    'Kopittke, P.M. & Menzies, N.W. (2007). Review of the basic cation saturation ratio. Soil Science Society of America Journal, 71(1), 259–265.',
  ],
};

export const researchChapters: ResearchChapter[] = [
  {
    index: 1,
    slug: 'living-soil',
    title: 'The Living Soil Matrix',
    seoTitle: 'The Living Soil Matrix | Daley Organics Research',
    metaDescription:
      'Chapter 1: Explore soil as a dynamic living ecosystem where rhizosphere bacteria, fungi, and root exudates drive organic nutrient cycling and disease suppression.',
    part: 'Introduction',
    color: 'emerald',
    readingTime: '3 min read',
    tldr: 'Soil is a dynamic ecosystem of bacteria, fungi, protozoa, nematodes, and arthropods — not an inert substrate. The rhizosphere is the most biologically active zone on Earth.',
    content: [
      { h2: 'Soil as a Living System' },
      {
        p: 'Soil is far more than an inert growing medium — it is a dynamic, living ecosystem teeming with billions of microorganisms per gram. Bacteria, fungi, protozoa, nematodes, and arthropods form complex food webs that drive nutrient cycling, disease suppression, and plant growth. Understanding soil as a biological system is the first step toward truly sustainable agriculture.',
      },
      {
        p: 'Modern soil science recognizes that the rhizosphere — the narrow zone of soil directly influenced by plant roots — is a hotspot of biological activity. Root exudates feed microbial communities, which in turn solubilize minerals, fix atmospheric nitrogen, produce growth hormones, and protect against pathogens. This symbiotic relationship has evolved over 400 million years of land plant colonization.',
      },
      { h2: 'From Reductionism to Holism' },
      {
        p: 'Conventional agronomy has historically treated soil as a chemical substrate — analyzing NPK levels, applying synthetic inputs, and measuring yield responses. The organic paradigm offers a corrective lens, emphasizing systemic relationships, biological complexity, and long-term soil stewardship.',
      },
      {
        quote:
          '"The health of soil, plant, animal, and human is one and indivisible." — Sir Albert Howard, 1940',
      },
    ],
    blueprints: [
      {
        file: 'rooted/page1_img1.webp',
        caption: 'Soil Health Framework Overview',
        alt: 'Diagram of the Soil Health Framework connecting physical structure, chemical balance, and living soil microbiology',
      },
      {
        file: 'biological/page2_img2.webp',
        caption: 'Soil Microbial Ecosystem Map',
        alt: 'Soil microbial food web map showing rhizosphere interactions among bacteria, mycorrhizal fungi, protozoa, and nematodes',
      },
    ],
    relatedLinks: [
      { label: "Daley's Mix — Elite Living Soil", href: '/products#cat-a', kind: 'product' },
      { label: 'Worm Castings: Living Soil Black Gold', href: '/blog/worm-castings-black-gold', kind: 'blog' },
      { label: 'Composting Science & Soil Biology', href: '/blog/composting-science-soil-biology', kind: 'blog' },
      { label: 'Explore All 26 Organic Ingredients', href: '/ingredients', kind: 'ingredient' },
    ],
  },
  {
    index: 2,
    slug: 'electrochemistry',
    title: 'Electrochemistry of Soil',
    seoTitle: 'Soil Electrochemistry & CEC | Daley Organics',
    metaDescription:
      'Chapter 2: How Cation Exchange Capacity (CEC) and humus govern nutrient retention, base saturation, and leaching risk in organic growing media.',
    part: 'Soil Chemistry',
    color: 'amber',
    readingTime: '3 min read',
    tldr: 'Cation Exchange Capacity (CEC) determines how much nutrition soil can hold. High-CEC soils (clay + organic matter) hold and release nutrients efficiently. Low-CEC sandy soils lose nutrients rapidly.',
    content: [
      { h2: 'Cation Exchange Capacity (CEC)' },
      {
        p: 'CEC is measured in milliequivalents per 100 grams (meq/100g) and varies dramatically — from under 3 meq/100g in sandy soils to over 50 meq/100g in clay and organic soils. Humus contributes approximately 100–300 meq/100g per percent of organic carbon — making organic matter the single most important CEC booster.',
      },
      { h2: 'Exchangeable Cations' },
      {
        p: 'The major exchangeable cations are calcium (Ca²⁺), magnesium (Mg²⁺), potassium (K⁺), sodium (Na⁺), and hydrogen (H⁺). Their relative proportions — expressed as base saturation percentages — profoundly influence soil structure, nutrient availability, and plant nutrition.',
      },
      {
        table: {
          title: 'Nutrient Classification by Ionic Behavior',
          headers: ['Nutrient', 'Form in Soil', 'Mobility', 'Leaching Risk'],
          rows: [
            ['Nitrogen (N)', 'NO₃⁻, NH₄⁺', 'High (NO₃⁻)', 'High (NO₃⁻)'],
            ['Phosphorus (P)', 'H₂PO₄⁻, HPO₄²⁻', 'Low-Medium', 'Low'],
            ['Potassium (K)', 'K⁺', 'Medium', 'Moderate'],
            ['Calcium (Ca)', 'Ca²⁺', 'Low', 'Low'],
            ['Magnesium (Mg)', 'Mg²⁺', 'Low-Medium', 'Low-Moderate'],
            ['Iron (Fe)', 'Fe²⁺, Fe³⁺', 'Very Low', 'Very Low'],
          ],
        },
      },
    ],
    blueprints: [
      {
        file: 'biological/page3_img3.webp',
        caption: 'Cation Exchange Mechanism — Molecular-Level Soil Chemistry',
        alt: 'Molecular illustration of negatively charged clay and humus colloids holding positively charged nutrient cations',
      },
      {
        file: 'rooted/page2_img2.webp',
        caption: 'Ion Exchange Visualization',
        alt: 'Visual comparison of nutrient ion exchange between soil colloids, soil solution, and plant root hairs',
      },
    ],
    relatedLinks: [
      { label: 'Humic Acids & Leonardite CEC Boosters', href: '/blog/humic-acids-leonardite-soil', kind: 'blog' },
      { label: 'Greensand: Ancient Seabed Minerals', href: '/blog/greensand-ancient-seabed', kind: 'blog' },
      { label: 'Glacial Rock Dust Remineralization', href: '/blog/glacial-rock-dust-remineralize', kind: 'blog' },
      { label: 'Premium Soil Mix — Foundation Blend', href: '/products#cat-a', kind: 'product' },
    ],
  },
  {
    index: 3,
    slug: 'synthetic-fallacy',
    title: 'Fallacy of Synthetic Over-Reliance',
    seoTitle: 'Synthetic Fertilizer Impact | Daley Organics',
    metaDescription:
      'Chapter 3: Why 50–70% of synthetic nitrogen is lost to leaching and runoff, reducing microbial biomass 40–60% and degrading soil structure over time.',
    part: 'Critical Analysis',
    color: 'red',
    readingTime: '3 min read',
    tldr: 'Synthetic N fertilizers lose 50–70% to the environment. Decades of synthetic use reduce microbial biomass 40–60%, deplete organic matter, and create compaction. The true cost is 2–3x the input price when externalities are included.',
    content: [
      { h2: 'The Promise and Peril of Synthetic Inputs' },
      {
        p: 'The mid-20th century Green Revolution dramatically increased caloric production but also initiated a cascade of unintended ecological consequences. Synthetic nitrogen fertilizers now account for ~50% of nitrogen fixed annually on Earth — yet crops utilize only 30–50% of applied nitrogen, with the remainder lost through leaching, volatilization, and runoff.',
      },
      { h2: 'Soil Degradation Under Conventional Management' },
      {
        bullets: [
          'Organic matter depletion: Conventional tillage has reduced soil organic carbon by 30–50% in many cropped soils',
          'Biological suppression: Broad-spectrum pesticides reduce microbial biomass and diversity by 40–60%',
          'Physical degradation: Loss of soil structure, increased compaction, reduced water infiltration',
          'Chemical imbalance: Disruption of base saturation ratios and progressive acidification',
        ],
      },
      {
        quote:
          '"We are not farming to maximize yield; we are mining our soils to produce commodity surpluses. The balance sheet is catching up with us." — Dr. Rattan Lal, World Food Prize Laureate',
      },
    ],
    blueprints: [
      {
        file: 'biological/page4_img4.webp',
        caption: 'Synthetic Impact Cascade — Degradation Pathway Diagram',
        alt: 'Degradation pathway chart showing how synthetic fertilizer salts reduce microbial biomass and increase soil compaction',
      },
      {
        file: 'rooted/page3_img3.webp',
        caption: 'Conventional vs. Biological Soil Comparison',
        alt: 'Side-by-side soil profile comparing compacted conventional soil against aggregated biological organic soil',
      },
    ],
    relatedLinks: [
      { label: 'Understanding Organic NPK & Slow Release', href: '/blog/understanding-npk', kind: 'blog' },
      { label: 'Feather Meal: 4-Month Slow Nitrogen', href: '/blog/feather-meal-slow-nitrogen', kind: 'blog' },
      { label: 'Grow Blend 5-4-2 Complete Fertilizer', href: '/products#fertilizers', kind: 'product' },
    ],
  },
  {
    index: 4,
    slug: 'regenerative',
    title: 'Regenerative & Organic Counter-Approach',
    seoTitle: 'Regenerative & Organic Soil | Daley Organics',
    metaDescription:
      'Chapter 4: Compare conventional, organic, and regenerative soil systems across microbial biomass, water infiltration, carbon sequestration, and biodiversity.',
    part: 'Regenerative Agriculture',
    color: 'teal',
    readingTime: '3 min read',
    tldr: 'Organic systems show 60–100% higher microbial biomass, 25–50% improved water infiltration, and net positive carbon sequestration vs. conventional. Regenerative systems achieve 200–400% higher microbial biomass and 50–200% improved infiltration.',
    content: [
      { h2: 'Principles of Regenerative Agriculture' },
      {
        p: 'Regenerative agriculture seeks to restore the inherent soil functions — biological nutrient cycling, water regulation, disease suppression, and carbon sequestration — that make external inputs unnecessary. Five core principles: minimize soil disturbance, maintain soil cover, maximize root networks, maximize biodiversity, and integrate livestock.',
      },
      {
        table: {
          title: 'Agricultural System Comparison',
          headers: ['Parameter', 'Conventional', 'Organic', 'Regenerative'],
          rows: [
            ['Soil Organic Matter', 'Declining (-0.1%/yr)', 'Stable to increasing', 'Increasing (+0.3%/yr)'],
            ['Microbial Biomass', 'Baseline', '60–100% higher', '200–400% higher'],
            ['Water Infiltration', 'Baseline', 'Improved 25–50%', 'Improved 50–200%'],
            ['Carbon Sequestration', 'Net negative', '+0.3 t/ha/yr', '+0.5 t/ha/yr'],
            ['Biodiversity Index', '1.2x baseline', '2.5x baseline', '3–5x baseline'],
          ],
        },
      },
    ],
    blueprints: [
      {
        file: 'biological/page5_img5.webp',
        caption: 'Regenerative Cycle — Closed-Loop Nutrient Flow',
        alt: 'Closed-loop regenerative soil cycle showing organic matter decomposition, microbial cycling, and root carbon exudation',
      },
      {
        file: 'rooted/page4_img4.webp',
        caption: 'Organic System Architecture Blueprint',
        alt: 'Blueprint of organic agricultural system architecture integrating compost, cover crops, and biological amendments',
      },
    ],
    relatedLinks: [
      { label: 'Merlin Blend Bulk Landscape Soil', href: '/products#cat-c', kind: 'product' },
      { label: 'Premium Organic Compost', href: '/products#cat-b', kind: 'product' },
      { label: 'Bulk Soil Delivery in Josephine County', href: '/delivery', kind: 'product' },
    ],
  },
  {
    index: 5,
    slug: 'nutritional-density',
    title: 'Nutritional Density & Human Health',
    seoTitle: 'Soil Health & Crop Nutrition | Daley Organics',
    metaDescription:
      'Chapter 5: USDA crop mineral declines (1950–1999) and why biologically active organic soils produce 18–69% higher antioxidants and lower heavy metals.',
    part: 'Nutrition & Health',
    color: 'orange',
    readingTime: '3 min read',
    tldr: 'USDA data shows statistically significant nutrient declines across 43 garden crops from 1950–1999. Organic crops show 18–69% higher antioxidant concentrations, 48% lower cadmium, and 4x lower pesticide residue incidence.',
    content: [
      { h2: 'The Dilution Effect' },
      {
        p: "Landmark studies analyzing USDA food composition data found statistically significant declines in protein, calcium, phosphorus, iron, riboflavin, and ascorbic acid across 43 garden crops between 1950 and 1999. This 'dilution effect' is attributed to selection for yield over nutritional quality, harvest of immature crops, and soil mineral depletion.",
      },
      {
        bullets: [
          'Calcium: 68% of Americans fail to meet the RDA; soil depletion is a contributing factor',
          'Magnesium: Estimated 50% deficiency rate in developed nations; correlated with soil CEC decline',
          'Zinc: 2 billion people worldwide have inadequate zinc intake; soil pH and phosphorus levels affect availability',
          'Iron: Anemia affects 1.6 billion people; soil carbonate and phosphate levels modulate iron uptake',
        ],
      },
      { h2: 'Organic Nutritional Advantages' },
      {
        p: 'Meta-analyses comparing organic and conventional foods find consistent nutritional advantages for organic production: 18–69% higher antioxidants, 48% lower cadmium, and 4x lower pesticide residue incidence — attributed to healthy soil biology, balanced mineral availability, and absence of synthetic growth stimulants.',
      },
    ],
    blueprints: [
      {
        file: 'biological/page6_img6.webp',
        caption: 'Nutritional Pathway — Soil to Human Mineral Transfer',
        alt: 'Diagram tracing trace mineral transfer from remineralized organic soil through plant tissue to human nutrition',
      },
      {
        file: 'rooted/page5_img5.webp',
        caption: 'Nutrient Density Comparison Chart',
        alt: 'Chart comparing antioxidant and micronutrient density between organic living-soil crops and conventional crops',
      },
    ],
    relatedLinks: [
      { label: 'Kelp Meal: 60+ Ocean Trace Minerals', href: '/blog/kelp-meal-ocean-nutrition', kind: 'blog' },
      { label: 'Shrimp Meal Trace Minerals', href: '/blog/shrimp-meal-trace-minerals', kind: 'blog' },
      { label: 'Ingredient Library — Trace Mineral Sources', href: '/ingredients', kind: 'ingredient' },
    ],
  },
  {
    index: 6,
    slug: 'calcium-centrality',
    title: 'Centrality of Calcium',
    seoTitle: 'Calcium in Living Soil | Daley Organics',
    metaDescription:
      'Chapter 6: Why calcium occupies 60–80% of soil CEC, flocculates clay soils, strengthens plant cell walls, and unlocks surrounding macro and micronutrients.',
    part: 'Calcium Science',
    color: 'amber',
    readingTime: '3 min read',
    tldr: 'Calcium is the dominant exchangeable cation in most agricultural soils (60–80% of CEC). It governs soil structure, water infiltration, root penetration, and modulates availability of potassium, magnesium, and micronutrients.',
    content: [
      { h2: 'Calcium: The Master Mineral' },
      {
        p: 'Calcium occupies a unique central position in soil science. As the dominant exchangeable cation (typically 60–80% of CEC), calcium governs soil structure through clay flocculation, aggregate stability, and porosity. It also modulates the availability of virtually every other nutrient through competitive exchange and pH effects.',
      },
      {
        bullets: [
          'Cell wall integrity: Calcium cross-links pectin molecules, providing rigidity and pathogen resistance',
          'Membrane stability: Calcium bridges phospholipid head groups, maintaining membrane selectivity',
          'Signal transduction: Cytosolic Ca²⁺ spikes function as intracellular signals coordinating stress responses',
          'Enzyme activation: Over 30 enzymes require calcium as a cofactor, including α-amylase and ATPase',
          'Root architecture: Calcium influences root elongation, lateral root formation, and root hair development',
        ],
      },
    ],
    blueprints: [
      {
        file: 'biological/page7_img7.webp',
        caption: 'Plant Cellular Calcium Dynamics',
        alt: 'Illustration of plant cell wall pectin cross-linking and cytosolic calcium transport pathways',
      },
      {
        file: 'biological/page8_img8.webp',
        caption: 'Calcium Structural Role — Cell Wall Cross-Linking Model',
        alt: 'Structural model of calcium ions stabilizing plant cell membranes and cell walls against pathogen entry',
      },
      {
        file: 'rooted/page6_img6.webp',
        caption: 'Calcium Soil Architecture Impact',
        alt: 'Diagram showing how exchangeable calcium flocculates Southern Oregon clay particles into aerated aggregates',
      },
    ],
    relatedLinks: [
      { label: 'Oyster Shell Flour: Slow-Release Calcium', href: '/blog/oyster-shell-calcium-ph', kind: 'blog' },
      { label: "Gypsum's Great Transformation", href: '/blog/gypsums-great-transformation', kind: 'blog' },
      { label: 'Bone Meal & Calcium-Phosphorus Synergy', href: '/blog/bone-meal-the-bone-business', kind: 'blog' },
    ],
  },
  {
    index: 7,
    slug: 'calcium-signaling',
    title: 'Calcium as Second Messenger',
    seoTitle: 'Calcium Signaling in Plants | Daley Organics',
    metaDescription:
      'Chapter 7: Discover the Calcium Signature Hypothesis, nitrogen-calcium synergy (~10:1 N:Ca ratio), and how 127+ calcium sensors coordinate plant stress responses.',
    part: 'Calcium Science',
    color: 'amber',
    readingTime: '3 min read',
    tldr: "Plants use calcium as a universal signaling molecule — different stimuli (touch, cold, pathogens) generate distinct calcium 'signatures' that trigger specific responses through 127+ calcium-sensing proteins.",
    content: [
      { h2: 'The Calcium Signature Hypothesis' },
      {
        p: "Different stimuli generate distinct spatiotemporal patterns of cytosolic Ca²⁺ elevation — 'calcium signatures' — which are decoded by specific calcium sensors to produce appropriate downstream responses. Touch stimuli produce rapid, localized Ca²⁺ waves; cold shock triggers sustained cytosolic elevation; pathogen attack induces oscillatory Ca²⁺ spikes.",
      },
      { h2: 'Nitrogen-Calcium Synergy' },
      {
        p: 'Nitrogen metabolism generates organic acids that chelate calcium, enhancing its uptake and translocation. Adequate calcium promotes healthy root systems and membrane integrity, which improves nitrogen use efficiency. Balanced N-Ca nutrition (targeting ~10:1 N:Ca ratio in leaf tissue) produces superior outcomes: firmer fruit, enhanced disease resistance, and more efficient nitrogen utilization.',
      },
      {
        p: 'The Arabidopsis genome encodes 7 CaMs, 50 CMLs, 34 CDPKs, 10 CBLs, and 26 CIPKs — collectively comprising over 127 calcium-sensing proteins that decode calcium signatures into specific physiological responses.',
      },
    ],
    blueprints: [
      {
        file: 'biological/page9_img9.webp',
        caption: 'Calcium Signal Cascade — From Stimulus to Gene Expression',
        alt: 'Signal transduction cascade depicting cytosolic calcium spikes activating calmodulin and kinase stress pathways',
      },
      {
        file: 'rooted/page7_img7.webp',
        caption: 'N-Ca Synergy Interaction Model',
        alt: 'Diagram modeling the 10:1 nitrogen-to-calcium leaf synergy that improves fruit firmness and disease resilience',
      },
    ],
    relatedLinks: [
      { label: 'Alfalfa Meal & Plant Growth Hormones', href: '/blog/alfalfa-meal-triacontanol', kind: 'blog' },
      { label: 'Soybean Meal Balanced Organic Nitrogen', href: '/blog/soybean-meal-balanced-nitrogen', kind: 'blog' },
      { label: 'Bloom Blend 2-7-7 Fertilizer', href: '/products#fertilizers', kind: 'product' },
    ],
  },
  {
    index: 8,
    slug: 'ca-mg-ratio',
    title: 'The Ca:Mg Ratio Debate',
    seoTitle: 'The Ca:Mg Soil Ratio Debate | Daley Organics',
    metaDescription:
      'Chapter 8: Compare Albrecht base saturation, Sufficiency Level, and Biological soil management paradigms for balancing calcium and magnesium in clay vs. sandy soils.',
    part: 'Calcium Science',
    color: 'amber',
    readingTime: '3 min read',
    tldr: 'Academic consensus: absolute levels of Ca and Mg matter more than their ratio, provided both are above deficiency thresholds. However, extreme ratios (>20:1 or <2:1) indicate management problems. Ideal ratio varies by soil type: sandy soils 3–5:1, heavy clays 7–10:1.',
    content: [
      { h2: 'Historical Context' },
      {
        p: 'The ideal Ca:Mg ratio has been debated for 80+ years. The original theory (1940s) proposed 6.5:1 as ideal. Subsequent research (1980s–present) found crop yields are primarily determined by absolute amounts, not ratios — provided both nutrients are above deficiency thresholds.',
      },
      {
        table: {
          title: 'Soil Management Paradigm Comparison',
          headers: ['Approach', 'Ca:Mg Target', 'pH Target', 'Philosophy'],
          rows: [
            ['Albrecht/Bear (1940s)', '6.5:1 (ideal)', '6.5–7.0', 'Ratio-driven'],
            ['Sufficiency Level (1980s+)', 'No target', 'Crop-specific', 'Deficiency prevention'],
            ['Biological (2000s+)', '2–15:1 (flexible)', '5.5–6.5 (biological optimum)', 'System health'],
          ],
        },
      },
    ],
    blueprints: [
      {
        file: 'biological/page10_img10.webp',
        caption: 'Ca:Mg Ratio Effects — Soil Structure and Plant Response',
        alt: 'Visual chart illustrating how calcium-to-magnesium ratios influence clay soil flocculation and water drainage',
      },
      {
        file: 'rooted/page8_img8.webp',
        caption: 'Base Saturation Target Zones',
        alt: 'Base saturation reference guide comparing sandy soil and heavy clay soil calcium-magnesium balance zones',
      },
    ],
    relatedLinks: [
      { label: 'Dolomite Lime: Balancing Calcium & Magnesium', href: '/blog/dolomite-lime-calcium-magnesium', kind: 'blog' },
      { label: 'K-Mag Langbeinite Triple Mineral', href: '/blog/k-mag-langbeinite-triple-mineral', kind: 'blog' },
      { label: 'Gypsum for Heavy Rogue Valley Clay', href: '/blog/gypsums-great-transformation', kind: 'blog' },
    ],
  },
  {
    index: 9,
    slug: 'bioavailability',
    title: 'Nutritional Bioavailability',
    seoTitle: 'Calcium Bioavailability Guide | Daley Organics',
    metaDescription:
      'Chapter 9: Compare calcium content and bioavailability across bone meal, gypsum, dolomite lime, limestone, and leafy whole-food sources.',
    part: 'Nutrition & Health',
    color: 'orange',
    readingTime: '3 min read',
    tldr: 'Calcium bioavailability varies dramatically by source. Leafy greens (low-oxalate) absorb at 40–50%. Dairy absorbs at 30–35%. Calcium carbonate requires stomach acid. Soil mineral status directly determines which calcium forms reach edible plant tissue.',
    content: [
      { h2: 'Comparative Calcium Sources' },
      {
        table: {
          title: 'Calcium Source Bioavailability Comparison',
          headers: ['Source', 'Ca Content', 'Absorption %', 'Best Use'],
          rows: [
            ['Calcium Carbonate (limestone)', '40%', '22–27%', 'Cost-effective supplement'],
            ['Calcium Citrate', '21%', '25–35%', 'Low-acid individuals'],
            ['Dairy (milk)', '12% by weight', '30–35%', 'Dietary staple'],
            ['Leafy Greens (kale)', '1–2% by weight', '40–50% (low oxalate)', 'Whole food nutrition'],
            ['Bone Meal', '30%', '20–25%', 'Organic soil amendment'],
            ['Gypsum (CaSO₄)', '23%', 'Moderate', 'Sodic soil remediation'],
            ['Dolomite Lime', '22% (with Mg)', 'Moderate', 'Mg-deficient soils'],
          ],
        },
      },
    ],
    blueprints: [
      {
        file: 'biological/page11_img11.webp',
        caption: 'Calcium Bioavailability — Absorption Pathways Comparison',
        alt: 'Comparison chart of mineral bioavailability across agricultural soil amendments and whole food sources',
      },
      {
        file: 'rooted/page9_img9.webp',
        caption: 'Mineral Source Application Guide',
        alt: 'Application guide matching bone meal, gypsum, oyster shell, and dolomite lime to soil pH and mineral profiles',
      },
    ],
    relatedLinks: [
      { label: 'Fish Bone Meal: Slow-Release Phosphorus', href: '/blog/fish-bone-meal-phosphorus', kind: 'blog' },
      { label: 'Oyster Shell Flour for pH Stability', href: '/blog/oyster-shell-calcium-ph', kind: 'blog' },
      { label: 'Daley Organics Ingredient Library', href: '/ingredients', kind: 'ingredient' },
    ],
  },
  {
    index: 10,
    slug: 'plant-immunity',
    title: 'Plant Immunity & Nutrient Balance',
    seoTitle: 'Plant Immunity & Soil Nutrients | Daley Organics',
    metaDescription:
      'Chapter 10: How PTI and ETI plant immune layers rely on calcium, silicon, potassium, and trace micronutrients to resist pests and pathogens organically.',
    part: 'Plant Biology',
    color: 'emerald',
    readingTime: '3 min read',
    tldr: 'Plants have a two-layer immune system (PTI + ETI). Calcium is essential for hypersensitive response. Silicon, potassium, and micronutrients (Zn, Mn, Cu) are critical immune cofactors. Nutritional balance is a primary organic disease management strategy.',
    content: [
      { h2: 'The Plant Immune System' },
      {
        p: 'Plants possess a sophisticated multi-layered immune system. Pattern-triggered immunity (PTI) is activated when plant receptors detect conserved microbial molecules — producing callose deposition, reactive oxygen species (ROS) burst, and expression of defense-related genes. Effector-triggered immunity (ETI) produces a stronger, faster response culminating in the hypersensitive response (HR).',
      },
      {
        bullets: [
          'Calcium: Essential for callose deposition, ROS signaling, and hypersensitive response — calcium-deficient plants show dramatically increased disease susceptibility',
          'Silicon: Deposited in cell walls as phytoliths, creating a physical barrier to pathogen penetration',
          'Potassium: Regulates stomatal aperture (preventing pathogen entry) and activates defense enzymes',
          'Micronutrients (Zn, Mn, Cu, B): Cofactors for antioxidant enzymes that regulate ROS-mediated defense signaling',
        ],
      },
    ],
    blueprints: [
      {
        file: 'biological/page12_img12.webp',
        caption: 'Plant Immune System — PTI and ETI Defense Layers',
        alt: 'Diagram of pattern-triggered and effector-triggered plant immune defense mechanisms supported by mineral nutrition',
      },
      {
        file: 'rooted/page10_img10.webp',
        caption: 'Nutrient-Disease Resistance Matrix',
        alt: 'Matrix linking calcium, silicon, potassium, and chitin amendments to fungal and insect resistance in plants',
      },
    ],
    relatedLinks: [
      { label: 'Crab Meal: Chitin-Powered Pest Defense', href: '/blog/crab-meal-chitin-pest-defense', kind: 'blog' },
      { label: 'K-Mag Potassium & Sulfur Nutrition', href: '/blog/k-mag-langbeinite-triple-mineral', kind: 'blog' },
      { label: 'Organic Amendments & Blends', href: '/products', kind: 'product' },
    ],
  },
  {
    index: 11,
    slug: 'mycorrhiza',
    title: 'The Mycorrhizal Paradigm',
    seoTitle: 'Mycorrhizal Fungi & Soil Biology | Daley Organics',
    metaDescription:
      'Chapter 11: How arbuscular mycorrhizal fungi extend root access 60–100x, supply up to 80% of plant phosphorus, improve drought tolerance, and build glomalin carbon.',
    part: 'Fungal Ecology',
    color: 'emerald',
    readingTime: '3 min read',
    tldr: 'Mycorrhizal fungi associate with 80%+ of vascular plant species. Hyphae extend 25cm from roots, accessing soil volumes orders of magnitude larger than roots alone. AMF can supply 80% of plant phosphorus demand. Colonization induces systemic resistance against pathogens.',
    content: [
      { h2: 'Ancient Symbiosis' },
      {
        p: 'Arbuscular mycorrhizal fungi (AMF) form the most widespread terrestrial symbiosis on Earth, associating with over 80% of vascular plant species. This ancient partnership (400–450 million years) was instrumental in land colonization. The fungi provide enhanced nutrient uptake (especially phosphorus, zinc, and copper), improved water relations, and pathogen protection — while receiving up to 20% of plant photosynthate.',
      },
      {
        bullets: [
          'Phosphorus uptake: AMF hyphae access 60–100x more soil volume than roots; can supply 80% of plant P demand',
          'Water relations: Mycorrhizal plants show 20–50% improved drought tolerance',
          'Soil structure: Glomalin-related soil protein (GRSP) contributes 27% of total soil carbon in some ecosystems',
          'Disease protection: AMF colonization induces systemic resistance against foliar and root pathogens',
        ],
      },
    ],
    blueprints: [
      {
        file: 'biological/page13_img13.webp',
        caption: 'Root-Fungal Interface Architecture',
        alt: 'Cross-section illustration of arbuscular mycorrhizal fungi colonizing plant root cortex cells for nutrient exchange',
      },
      {
        file: 'rooted/page11_img11.webp',
        caption: 'Mycorrhizal Hyphal Extension Model',
        alt: 'Scale comparison showing fungal hyphae expanding root nutrient reach 60 to 100 times beyond root hairs alone',
      },
      {
        file: 'biological/page14_img14.webp',
        caption: 'Common Mycelial Network Communication',
        alt: 'Schematic illustrating signal and mineral transport across fungal hyphae linking neighboring plants',
      },
    ],
    relatedLinks: [
      { label: 'The Mycorrhizae Mafia: Underground Network', href: '/blog/mycorrhizal-network', kind: 'blog' },
      { label: 'Pumice & Perlite Root Zone Aeration', href: '/blog/pumice-porous-rock-soil', kind: 'blog' },
      { label: "Daley's Mix (Inoculated with Mycorrhiza)", href: '/products#cat-a', kind: 'product' },
    ],
  },
  {
    index: 12,
    slug: 'common-mycelial-networks',
    title: 'CMN Mechanisms & Mother Trees',
    seoTitle: 'Common Mycelial Networks | Daley Organics',
    metaDescription:
      'Chapter 12: Explore Common Mycelial Networks (CMNs), Dr. Suzanne Simard’s Mother Tree research, and ecological metrics from old-growth forests to agroforestry.',
    part: 'Fungal Ecology',
    color: 'emerald',
    readingTime: '3 min read',
    tldr: 'Common Mycelial Networks (CMNs) connect multiple plants, enabling carbon transfer from canopy dominants to shaded seedlings, nutrient sharing between nitrogen-fixing and non-fixing plants, and defense signal propagation. Mother trees preferentially allocate carbon to their own offspring through CMNs.',
    content: [
      { h2: 'Common Mycelial Networks (CMNs)' },
      {
        p: 'CMNs facilitate carbon transfer from canopy dominants to shaded seedlings, nutrient sharing between nitrogen-fixing and non-fixing plants, water redistribution, chemical signaling, and stress warning transmission — where herbivore attack signals prime defenses in neighboring plants.',
      },
      { h2: 'The Mother Tree Hypothesis' },
      {
        p: "Pioneering research by Dr. Suzanne Simard identified 'mother trees' — large, old-growth individuals that serve as hub nodes in forest CMNs. These trees allocate carbon preferentially to their own offspring (seedlings sharing the same maternal parent), demonstrating kin recognition mediated through mycorrhizal networks.",
      },
      {
        table: {
          title: 'Ecological Metrics Across Management Systems',
          headers: ['Metric', 'Old-Growth Forest', 'Managed Forest', 'Monoculture Cropland', 'Regenerative Agroforestry'],
          rows: [
            ['Mycorrhizal Colonization', '75–95%', '30–60%', '5–25%', '50–80%'],
            ['Soil Carbon (t/ha)', '120–200+', '60–100', '20–50', '80–140'],
            ['Hyphal Length (m/g soil)', '50–150', '15–50', '5–20', '30–100'],
            ['Network Connectivity', '0.85–0.95', '0.40–0.65', '0.10–0.30', '0.65–0.85'],
          ],
        },
      },
    ],
    blueprints: [
      {
        file: 'rooted/page12_img12.webp',
        caption: 'Forest Network Connectivity Map',
        alt: 'Network topology map showing hub mother trees linked to seedlings via underground mycelial pathways',
      },
      {
        file: 'biological/page15_img15.webp',
        caption: 'Mother Tree Carbon Transfer Schematic',
        alt: 'Diagram depicting bidirectional carbon and defense-signal transfer between mature trees and understory seedlings',
      },
    ],
    relatedLinks: [
      { label: 'Mycorrhizal Networks Deep-Dive Article', href: '/blog/mycorrhizal-network', kind: 'blog' },
      { label: 'Peat Moss & Ancient Carbon Storage', href: '/blog/peat-moss-ancient-carbon', kind: 'blog' },
      { label: 'Williams & Applegate Bulk Soil Delivery', href: '/delivery/williams', kind: 'product' },
    ],
  },
  {
    index: 13,
    slug: 'future-soil-ecology',
    title: 'Future of Soil Ecology',
    seoTitle: 'Future of Soil Ecology & Carbon | Daley Organics',
    metaDescription:
      'Chapter 13: Soil holds 2,500 gigatons of organic carbon — explore metagenomics, edaphic remote sensing, and regenerative carbon sequestration at scale.',
    part: 'Future Outlook',
    color: 'teal',
    readingTime: '3 min read',
    tldr: 'Soils contain 2,500 gigatons of organic carbon — more than 3x the atmosphere. Regenerative practices could sequester 1–3 gigatons CO₂/year (10–25% of annual fossil fuel emissions). Emerging tech: metagenomics, edaphic remote sensing, synthetic biology, nanofertilizers.',
    content: [
      { h2: 'Emerging Technologies in Soil Science' },
      {
        bullets: [
          'Metagenomics and metatranscriptomics: Characterizing which organisms are present and what genes they express in situ',
          'Edaphic remote sensing: Satellite and drone platforms mapping soil organic carbon, moisture, and compaction at field scale',
          'Synthetic biology: Engineering microbial inoculants with enhanced nutrient-solubilizing or disease-suppressive capabilities',
          'Nanofertilizers: Controlled-release nanoparticle formulations improving nutrient use efficiency by 30–50%',
          'Digital soil mapping: AI-driven predictive models integrating multi-source data for high-resolution soil property maps',
        ],
      },
      { h2: 'Climate Change and Soil Carbon' },
      {
        p: 'Soils represent the largest terrestrial carbon reservoir — approximately 2,500 gigatons of organic carbon, more than three times the carbon in the atmosphere. Regenerative practices could sequester 1–3 gigatons of CO₂ equivalent per year globally, representing 10–25% of current annual fossil fuel emissions.',
      },
    ],
    blueprints: [
      {
        file: 'biological/page14_img14.webp',
        caption: 'Integrated Monitoring Framework',
        alt: 'Integrated soil ecology monitoring framework combining microbial metagenomics and carbon tracking',
      },
    ],
    relatedLinks: [
      { label: 'Coco Coir Sustainable Growing Media', href: '/blog/coco-coir-sustainable-alternative', kind: 'blog' },
      { label: 'Composting Science & Carbon Building', href: '/blog/composting-science-soil-biology', kind: 'blog' },
      { label: 'Murphy Bulk Compost & Soil Delivery', href: '/delivery/murphy', kind: 'product' },
    ],
  },
  {
    index: 14,
    slug: 'conclusion',
    title: 'Conclusion & Key Findings',
    seoTitle: 'Soil Science Key Findings | Daley Organics',
    metaDescription:
      'Chapter 14: Synthesize 60+ peer-reviewed sources proving why living soil biology, CEC electrochemistry, calcium, and mycorrhiza outperform chemical reductionism.',
    part: 'Synthesis',
    color: 'slate',
    readingTime: '3 min read',
    tldr: 'Soil biology is the foundation of plant nutrition, human health, and ecological resilience. The organic paradigm — which prioritizes biological complexity over chemical simplicity — is validated by 60+ peer-reviewed sources. Managing soil as a living system is the path forward.',
    content: [
      { h2: 'Synthesis and Key Findings' },
      {
        bullets: [
          'Soil electrochemistry — particularly CEC and base saturation — fundamentally governs nutrient availability, soil structure, and plant nutrition',
          'Synthetic input over-reliance has produced measurable soil degradation, nutritional dilution in crops, and significant environmental externalities',
          'Calcium is the single most important mineral in soil management — dominant cation, structural component, and critical signaling molecule',
          'Mycorrhizal fungi represent an ancient essential symbiosis that dramatically extends plant access to soil resources',
          'The nutritional quality of food is directly linked to soil health, creating a clear pathway from soil management to human health outcomes',
        ],
      },
      {
        quote:
          '"Essentially, all life depends upon the soil... There can be no life without soil and no soil without life; they have evolved together." — Charles E. Kellogg, USDA Yearbook of Agriculture, 1938',
      },
    ],
    blueprints: [],
    relatedLinks: [
      { label: 'Browse All Organic Soil & Fertilizer Blends', href: '/products', kind: 'product' },
      { label: 'Inspect Every Ingredient in Our Mixes', href: '/ingredients', kind: 'ingredient' },
      { label: 'Read All 27 Practical Growing Guides', href: '/blog', kind: 'blog' },
    ],
  },
];
