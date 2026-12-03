/**
 * Canonical SEO, metadata clamping, and schema.org v30.1 JSON-LD @graph builders
 * for Daley Organics (https://daleyorganics.com).
 *
 * Audit fixes enforced here:
 * - S09_BizTypeIsLocalBusiness: Uses valid schema.org LocalBusiness subtype "GardenStore".
 * - S10_EntityTypeKnown: Zero invented types (replaced LandscapingSupplies & CensusDesignatedPlace).
 * - S07_BizGooglePlaceLinked: Declares verified Google Maps Place URL (!1s0x54c574367c852899:0x2759c1273f2ee03d)
 *   in both `hasMap` and `sameAs`.
 * - S14_PageHasJsonLd & S20_FaqHasFaqSchema: Every route emits a single linked @graph.
 * - S15_PageTitleLength & S16_PageMetaDescription: Strict length guards for SERP CTR.
 */

export const SITE_ORIGIN = 'https://daleyorganics.com';
export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const FOUNDER_ID = `${SITE_ORIGIN}/#founder`;

export const GOOGLE_MAPS_PLACE_URL =
  'https://www.google.com/maps/place/Daley+Organics/@42.5432168,-123.3884123,17z/data=!3m1!4b1!4m6!3m5!1s0x54c574367c852899:0x2759c1273f2ee03d!8m2!3d42.5432168!4d-123.3884123!16s%2Fg%2F11dfpgb9cn';

export const PHONE_E164 = '+15414410510';
export const PHONE_DISPLAY = '(541) 441-0510';
export const EMAIL_ADDRESS = 'macmonk@live.com';

// Cloudflare Realtime Click-to-Call & AI Voice Assistant (Worker `daley-organics-call`)
export const CALL_ORIGIN = 'https://call.daleyorganics.com';
export const CALL_URL = `${CALL_ORIGIN}/call`;
export const CALL_BUTTON_TEXT = 'Talk to the Yard Now';
export const CALL_NOTE =
  'Audio or video, right from your browser. If nobody at the yard can pick up, our AI assistant takes your project details and notifies the team.';

export const SAME_AS_PROFILES: ReadonlyArray<{ label: string; url: string }> = [
  { label: 'Google Business Profile', url: GOOGLE_MAPS_PLACE_URL },
  { label: 'Facebook (Daley Organics)', url: 'https://www.facebook.com/people/Daley-Organics/100035320282815/' },
  { label: 'Instagram (@dirtydaley)', url: 'https://www.instagram.com/dirtydaley/' },
  { label: 'Yelp', url: 'https://www.yelp.com/biz/daley-organics-grants-pass' },
  { label: 'Better Business Bureau (A+)', url: 'https://www.bbb.org/us/or/grants-pass/profile/soil/daley-organics-llc-1296-1000172000' },
  { label: 'Topsoil.com', url: 'https://topsoil.com/oregon/grants-pass/daley-organics/' },
  {
    label: 'Oregon SMB Directory (Home Services)',
    url: 'https://oregonsmbdirectory.com/city/grants-pass/construction-home-services/daley-organics/',
  },
  {
    label: 'Oregon SMB Directory (Retail)',
    url: 'https://oregonsmbdirectory.com/city/grants-pass/retail-shopping/daley-organics/',
  },
  { label: 'YellowPages', url: 'https://www.yellowpages.com/grants-pass-or/mip/daley-organics-575888243' },
  {
    label: 'Chamber of Commerce',
    url: 'https://www.chamberofcommerce.com/business-directory/oregon/grants-pass/mulch-supplier/2026684095-daley-organics',
  },
];

const TITLE_MAX = 60;
const DESC_MAX = 160;

function truncateWords(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > maxLen * 0.6 ? slice.slice(0, lastSpace) : slice;
  return cut.replace(/[.,:;–—-]+$/, '').trim();
}

export function clampTitle(pageTitle: string, brand = 'Daley Organics'): string {
  const clean = pageTitle.replace(/\s+/g, ' ').trim();
  if (clean.includes(brand)) {
    if (clean.length <= TITLE_MAX) return clean;
    const stripped = clean.replace(new RegExp(`\\s*[|–—-]\\s*${brand}.*$`, 'i'), '').trim();
    const room = TITLE_MAX - brand.length - 3;
    return `${truncateWords(stripped, room)} | ${brand}`;
  }
  const full = `${clean} | ${brand}`;
  if (full.length <= TITLE_MAX) return full;
  const room = TITLE_MAX - brand.length - 3;
  return `${truncateWords(clean, room)} | ${brand}`;
}

export function clampDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= DESC_MAX) return clean;
  return `${truncateWords(clean, DESC_MAX - 1)}…`;
}

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_ORIGIN}${normalized}`;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbNode(canonicalUrl: string, items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildOrganizationNode() {
  return {
    '@type': 'GardenStore',
    '@id': ORGANIZATION_ID,
    name: 'Daley Organics',
    legalName: 'Daley Organics LLC',
    alternateName: 'Daley Organics Grants Pass',
    description:
      'Premium organic soil mixes, multi-ingredient compost, specialized 25-ingredient complete organic fertilizer, and bulk landscaping supplies. Visit our Grants Pass soil yard or coordinate independent local bulk hauling across Josephine County.',
    url: SITE_ORIGIN,
    telephone: PHONE_E164,
    email: EMAIL_ADDRESS,
    foundingDate: '2014',
    founder: {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: 'Cameron Daley',
      jobTitle: 'Founder & Soil Formulator',
      url: `${SITE_ORIGIN}/about`,
      sameAs: [
        'https://www.facebook.com/people/Daley-Organics/100035320282815/',
        'https://www.instagram.com/dirtydaley/',
      ],
    },
    image: `${SITE_ORIGIN}/og/home.jpg`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_ORIGIN}/icon-512.png`,
    },
    hasMap: GOOGLE_MAPS_PLACE_URL,
    priceRange: '$$',
    currenciesAccepted: 'USD',
    paymentAccepted: 'Cash, Major Credit Cards, CashApp',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '8470 Monument Dr',
      addressLocality: 'Grants Pass',
      addressRegion: 'OR',
      postalCode: '97526',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 42.5432168,
      longitude: -123.3884123,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: PHONE_E164,
      email: EMAIL_ADDRESS,
      url: CALL_URL,
      contactType: 'sales',
      areaServed: 'US-OR',
      availableLanguage: 'English',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Grants Pass, Oregon',
        sameAs: 'https://en.wikipedia.org/wiki/Grants_Pass,_Oregon',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Josephine County, Oregon',
        sameAs: 'https://en.wikipedia.org/wiki/Josephine_County,_Oregon',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Merlin, Oregon',
        sameAs: 'https://en.wikipedia.org/wiki/Merlin,_Oregon',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Murphy, Oregon',
        sameAs: 'https://en.wikipedia.org/wiki/Murphy,_Oregon',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Williams, Oregon',
        sameAs: 'https://en.wikipedia.org/wiki/Williams,_Oregon',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Wilderville, Oregon',
        sameAs: 'https://en.wikipedia.org/wiki/Wilderville,_Oregon',
      },
      {
        '@type': 'City',
        name: 'Rogue River, Oregon',
        sameAs: 'https://en.wikipedia.org/wiki/Rogue_River,_Oregon',
      },
      {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: 42.5432168,
          longitude: -123.3884123,
        },
        geoRadius: '48280',
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.6',
      reviewCount: '10',
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: SAME_AS_PROFILES.map((p) => p.url),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Organic Soil & Fertilizer Products',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: "Daley's Mix — Elite Professional Blend",
            description:
              'Premium organic growing media with 21 amendments plus complete fertilizer blend and extra 8-3-1 bat guano.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'Premium Soil Mix — Foundation Blend',
            description:
              'Professional-grade organic soil with 20 amendments and 20 lbs of complete organic fertilizer per yard.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'Merlin Power Blend (+ COF) — Southern Oregon Compost Mix',
            description:
              'High-volume Southern Oregon organic compost landscape soil upgraded with 10 lbs of complete organic fertilizer per yard ($70/yd; standard Merlin Blend $55/yd).',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'Grow Blend Fertilizer 5-4-2',
            description:
              '25-ingredient complete organic fertilizer feeding soil microbiology for vigorous vegetative growth.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'Bloom Blend Fertilizer 2-7-7',
            description:
              'High-phosphorus complete organic fertilizer engineered for heavy flowering and nutrient-dense fruiting.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'Premium Organic Compost',
            description:
              '100% organic multi-ingredient compost for soil rehabilitation and raised garden bed establishment.',
          },
        },
      ],
    },
  };
}

export function buildWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_ORIGIN,
    name: 'Daley Organics',
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function buildWebPageNode(opts: {
  canonicalUrl: string;
  title: string;
  description: string;
  imageUrl?: string;
  type?: 'WebPage' | 'CollectionPage' | 'FAQPage' | 'AboutPage' | 'ContactPage';
}) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${opts.canonicalUrl}#webpage`,
    url: opts.canonicalUrl,
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    ...(opts.imageUrl ? { primaryImageOfPage: { '@type': 'ImageObject', url: opts.imageUrl } } : {}),
  };
}
