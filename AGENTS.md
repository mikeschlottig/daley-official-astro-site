# AGENTS.md — Daley Organics (`daley-official-astro-site`)

## Stack & Invariants
- **Runtime:** Pure **Astro `7.4.14`** static build (`output: 'static'`, `trailingSlash: 'never'`) + **Tailwind CSS v4** (`@tailwindcss/vite`) + **Sharp `0.35.6`** build-time image pipeline + **Cloudflare Workers Static Assets** (`wrangler.jsonc` with `observability: { enabled: true, logs: { enabled: true }, traces: { enabled: true } }`).
- **Zero React Islands:** Do not add `@astrojs/react`, `react`, or `client:*` islands. All interactive components (`Navigation.astro`, `ClickToCall.astro`, `ContactForm.astro`, `ScrollToTop.astro`) use progressive HTML + lightweight vanilla `<script>` tags.
- **Schema.org v30.1 Hygiene (`src/lib/seo.ts`):**
  - Business `@type` MUST be `GardenStore` (never `LandscapingSupplies`).
  - All unincorporated Josephine County communities (`Merlin`, `Murphy`, `Williams`, `Wilderville`) MUST use `AdministrativeArea` (never `CensusDesignatedPlace`).
  - `hasMap` and `sameAs` MUST reference the verified Google Maps Place URL containing `!1s0x54c574367c852899:0x2759c1273f2ee03d` (never a Google search query URL).
- **Per-Page Open Graph & Media:** Run `pnpm run assets:optimize` after adding pages/posts so every indexable route has a unique `1200x630` card under `public/og/` and every `<img>` carries descriptive `alt` text.
- **Voice Assistant Widget:** Preserve `<script src="https://daley-organics-voice.ceo-a53.workers.dev/embed.js" defer is:inline></script>` in `src/layouts/BaseLayout.astro`.
- **Verification Gate:** Every change must pass `pnpm run check`, `pnpm run build`, and `node scripts/verify-site.mjs` with `0` failures.
