# WORKLOG — Daley Organics (`daley-official-astro-site`)

## 2026-12-02 — Pure Astro v7.4.14 Rebuild, JSON-LD Audit Remediation & Media Optimization (`feat/astro-7-pure-rebuild`)

### Completed
1. **Upgraded to Pure Astro v7.4.14 + Tailwind v4 (`@tailwindcss/vite`):**
   - Removed all 9 React `.tsx` islands (archived to `_archive/legacy-react-components/`), removed `react`, `react-dom`, `@astrojs/react`, `lucide-react`, and eliminated the 2-second LCP-blocking `Preloader`.
   - Enabled Astro 7 local-bundled Google Fonts (`Cormorant Garamond` + `Poppins`), `prefetch: { defaultStrategy: 'hover' }`, Cloudflare Workers `observability` (`logs` + `traces`), `public/_headers` immutable caching, and a styled `src/pages/404.astro`.
2. **Visual Asset Pipeline (`scripts/optimize-assets.mjs`):**
   - Converted 34 Desktop visual assets (`213.9 MB` → `7.60 MB WebP`, `-96.4%`) and wired custom brand banners + amendment artwork across Home, Products, Blog, and Research.
   - Converted 27 Research Blueprint PNGs (`39.8 MB` → `2.81 MB WebP`, `-92.9%`) with exact `width`/`height` metadata (`src/data/blueprint-dimensions.json`).
   - Replaced the `1.4 MB` raw PNG favicon with a full brand favicon suite (`favicon.svg` 416 B, `favicon.ico`, `16/32/180` PNGs, `site.webmanifest`) and archived stray `.txt` files out of `public/`.
   - Generated **52 unique 1200×630 Open Graph (`og:image`) cards** (`public/og/*.jpg`) covering 100% of indexable routes.
3. **Streamlined Home Page & Paginated 14-Chapter Research Report:**
   - Replaced the 27-post homepage dump with 4 curated guides, 3 flagship blends, a Research Whitepaper spotlight, 3 verified 5★ Google reviews, and accessible Contact + Click-to-Call components (`494` DOM nodes, `0.54 MB` transfer).
   - Refactored the monolithic `/research` page into a crisp hub + **14 paginated chapter pages** (`/research/[slug]`) with `rel="prev"`/`rel="next"`, chapter pills, WebP blueprints, and deep cross-links into Products, Ingredients, and Blog guides.
4. **Entity Constellation Audit Remediation (`S07`, `S09`, `S10`, `S14`, `S15`, `S16`, `S20`):**
   - Fixed `LandscapingSupplies` → `GardenStore`, all 6 `CensusDesignatedPlace` → `AdministrativeArea`, replaced Google search URL in `sameAs` with verified Google Maps Place URL (`!1s0x54c574367c852899:0x2759c1273f2ee03d`) + added `hasMap` & `AggregateRating` (`4.6`/`10`).
   - Added complete single-`@graph` JSON-LD on `/faq` (`FAQPage`), `/blog` (`CollectionPage` + `ItemList`), `/research` & all 14 `/research/[slug]` chapters (`ScholarlyArticle`), `/privacy`, and `/terms`.
   - Fixed all 19 blog post meta descriptions (0 out-of-range) and enforced `≤60 char` `<title>` clamping via `src/lib/seo.ts`.
   - **External Action Remaining for Mike:** Update the website field inside Google Business Profile dashboard to `https://daleyorganics.com` (`S12_GbpWebsiteIsSite`).

### Verification
- `pnpm run check`: `0` errors, `0` warnings.
- `pnpm run build`: `53` pages built (`52` indexable + `404`).
- `node scripts/verify-site.mjs`: `52/52` sitemap URLs, `52/52` unique OG cards, `52/52` valid JSON-LD graphs, `184/184` verified `<img>` alt texts, `0` React islands, `0` failures.
- Headless Chrome CDP (`cdp-perf-audit.mjs` on `http://127.0.0.1:4322`): `/` `494` DOM nodes, `0.54 MB` transfer, `0.92 MB` JS heap, `0` iframes, `0` console exceptions across all 6 audited routes.
