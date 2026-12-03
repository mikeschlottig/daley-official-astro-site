# Daley Organics — Pure Astro v7.4+ Static Site

Production marketing, product catalog, 26-ingredient reference, 27-post growing guide blog, and paginated 14-chapter Soil Science Research Whitepaper for **Daley Organics LLC** (Grants Pass, Oregon — `https://daleyorganics.com`), deployed on **Cloudflare Workers Static Assets** with full Workers observability enabled.

## Architecture

```mermaid
flowchart LR
    SRC["src/ (Pure Astro v7.4.14 + Tailwind v4)"] --> BUILD["pnpm run build<br/>sitemap + 53 static pages + Astro Fonts + Sharp WebP"]
    IMG["scripts/optimize-assets.mjs<br/>Sharp WebP Masters + 27 Blueprints + 52 OG Cards + Favicons"] --> SRC
    BUILD --> DIST["dist/ (~18 MB static bundle)<br/>0 React islands · 100% WebP · _headers immutable cache"]
    DIST --> CF["Cloudflare Workers Static Assets<br/>name: daley-organics · observability: logs + traces"]
    DIST --> VERIFY["scripts/verify-site.mjs + cdp-perf-audit.mjs<br/>52/52 JSON-LD · 52/52 OG · 184/184 alt text"]
```

## Key Routes (52 Indexable + 404)

| Route | Purpose | JSON-LD Schema |
|---|---|---|
| `/` | Streamlined Home (immediate LCP Hero, Brand Banner, Flagship Blends, Research Spotlight, 4 Curated Guides, Verified Google Reviews, Contact & Click-to-Call) | `GardenStore` + `WebSite` + `WebPage` + `BreadcrumbList` + `AggregateRating` + `hasMap` |
| `/products` | Complete catalog (Daley's Mix, Premium Soil Mix, Merlin Blend + COF, Grow 5-4-2, Bloom 2-7-7, Compost) | `WebPage` + `ItemList` + `Product` + `BreadcrumbList` |
| `/ingredients` | 26-ingredient interactive reference linking to products, blog guides, and research | `WebPage` + `ItemList` + `BreadcrumbList` |
| `/research` | Paginated 14-chapter Research Whitepaper hub (60+ references, 27 WebP blueprints) | `CollectionPage` + `ScholarlyArticle` + `ItemList` + `BreadcrumbList` |
| `/research/[slug]` | 14 individual chapters with `rel="prev"`/`rel="next"`, WebP blueprints, and cross-links | `ScholarlyArticle` + `WebPage` + `BreadcrumbList` |
| `/blog` & `/blog/[slug]` | 27 organic amendment & soil biology field guides with custom WebP art & per-page OG cards | `CollectionPage`/`ItemList` + `Article`/`FAQPage`/`BreadcrumbList` |
| `/delivery`, `/delivery/murphy`, `/delivery/williams` | Josephine County flatbed & dump-truck bulk delivery pages | `Service` + `AdministrativeArea` + `BreadcrumbList` |
| `/faq` | 12 verified customer Q&As with Click-to-Call card | `FAQPage` + `WebPage` + `BreadcrumbList` |
| `/privacy`, `/terms`, `/404` | Legal pages + Workers `404-page` handler | `WebPage` + `BreadcrumbList` |

## Commands

```bash
pnpm install              # Node >=24.0.0, pnpm 12.15.0
pnpm run assets:optimize  # Regenerate WebP masters, 27 WebP blueprints, favicons, and 52 1200x630 OG cards
pnpm run check            # astro check && tsc --noEmit (strict mode)
pnpm run build            # Generates sitemap.xml + builds 53 static pages into dist/
node scripts/verify-site.mjs  # Audits 0 React islands, 52/52 JSON-LD, 52/52 unique OG cards, alt text & sitemap
pnpm run deploy           # Builds and deploys to Cloudflare Workers Static Assets
```
