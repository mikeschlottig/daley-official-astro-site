# LEVERAGEAI LLC — Session Forensic Analysis & Repeatable Astro v7 + Cloudflare Site-Build Playbook

**Session ID:** `678658f9-8222-4c39-8b08-409c40ef0ddc`  
**Date:** 2026-12-03 (`2026-12-03T03:54:45Z` → `2026-12-03T10:52:23Z` UTC)  
**Author:** Session Forensics & Doc-Intel Analyst (LEVERAGEAI LLC)  
**Primary Shipped Targets:** `https://daleyorganics.com` (`daley-organics`), `https://call.daleyorganics.com` (`daley-organics-call`), `astroforge-studio` (`ADR-011`)  
**Next Target Application:** `https://leverageai.network` & LEVERAGEAI CMS Directory Fleet

---

## 1. Executive Telemetry & `doc-intel` Index Proof

All telemetry in this playbook was extracted programmatically from `transcript_full.jsonl`, live Git logs across three repositories, four Lighthouse `13.5.0` JSON runs, the 62-page Signal Board HTML, and the 84-node 3D Entity Constellation HTML, then indexed externally via `doc-intel`.

### 1.1 Antigravity Session Telemetry (`678658f9-8222-4c39-8b08-409c40ef0ddc`)

| Metric | Verified Value |
|---|---|
| **Model** | `gemini-4-neon-high` (`196` `PLANNER_RESPONSE` turns) |
| **Total JSONL Records** | `729` (`USER_EXPLICIT`: `10`, `MODEL`: `681`, `SYSTEM`: `38`) |
| **Status Counts** | `DONE`: `683`, `RUNNING`: `36` (`SYSTEM_MESSAGE`), `ERROR`: `10` |
| **Token Accounting** | Input: `2,266,789` · Cache Read: `55,183,781` · Output: `406,591` |
| **Total Tool Calls** | **`485`** (`read_file`: `145`, `run_command`: `125`, `edit_file`: `87`, `write_file`: `77`, `update_steps`: `47`, `manage_task`: `2`, `call_mcp_tool`: `1`, `invoke_subagent`: `1`) |
| **Repositories Mutated** | `C:\Dev\astroforge-studio` (`main`: `96ae091`), `C:\Dev\daley-official-astro-site` (`feat/astro-7-pure-rebuild`: `9` commits `ec77cb6` → `e96049b`), `/home/mikes/CloudflareRealTime-Admin-App` (`master`: `42eaf95`) |
| **Captured Worker Version IDs** | `daley-organics`: `5a032f6d-7ad0-4820-ae93-43087a2e4e63`, `794efd12-8d6f-45b4-b7df-d1c03d404d5a`, `56733f88-aad1-4f4d-be94-52384b0b5be7`, `ef0bfbbc-ac8d-4973-b695-b013bbae37e9`, `42a5ad27-07fa-483f-b0b8-fa6f546d511f`, `0c6c954b-f041-4372-a943-48f96e5652de`, `77ea32af-877f-42fd-a327-1f48147cf7d8`, `ca071299-018e-411e-84e2-22dc7307a39a` · `daley-organics-call`: `100f9ab0-5e8b-44d0-9893-d1ad91188b66` |

### 1.2 Live Production Verification Scores (`https://daleyorganics.com`)

- **Live 62-Page Signal Board (`docs/daley-organics-signal-board-audit.html`):**
  - **Overall Score:** **`100 / 100`** across **62** live pages (`0` open findings).
  - **7 Pillar Averages:** `tech: 100`, `schema: 100`, `sameAs: 100`, `seo: 100`, `media: 100`, `headers: 100`, `llm: 100`.
  - **AI/Infra Endpoints (all HTTP 200):** `/llms.txt` (`15,620 B`), `/llms-full.txt` (`139,396 B`), `/index.json` (`53,985 B`), `/robots.txt` (`565 B`), `/favicon.ico` (`3,068 B`), `/icon-192.png` (`8,697 B`).
  - **CDP Browser Matrix (6 route/viewport checks):** `0` broken images, `0` horizontal overflow, `0` console errors, `hasC2cBtn: true` on all 6 checks (`19–26` requests, `302–738 KB` transfer, `311–537` DOM nodes).
- **Live 3D Entity Constellation (`docs/daley-organics-website-entity-constellation.html`):**
  - **Entities Scored:** **`84`** (`Business: 1`, `Person: 1`, `PageHub: 7`, `Citation: 10`, `SchemaEntity: 3`, `Page: 62`), **`83`** typed edges.
  - **Check Totals:** **`620` passed**, **`0` failed** (`violation: 0`, `warning: 0`, `info: 0`), **`10`** verified `sameAs` links.

### 1.3 Live Lighthouse `13.5.0` 4-Run Benchmark

| Run | Audited URL | Form Factor | Perf | A11y | Best Practices | SEO | Agentic Browsing | FCP | LCP | TBT | CLS | Speed Index | TTI |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Home Mobile** | `https://daleyorganics.com/` | `mobile` (4G) | **92** | 93 | 81 | **100** | 67 | 1.8 s | 3.3 s | 60 ms | **0** | 1.8 s | 4.3 s |
| **Home Desktop** | `https://daleyorganics.com/` | `desktop` (1350px) | **99** | 93 | 81 | **100** | 67 | 0.6 s | 1.0 s | **0 ms** | **0** | 0.6 s | 1.0 s |
| **About Mobile** | `https://daleyorganics.com/about/` | `mobile` (4G) | **94** | 96 | 81 | **100** | **100** | 1.8 s | 3.0 s | 40 ms | **0** | 1.8 s | 3.0 s |
| **Merlin Blend Mobile** | `https://daleyorganics.com/products/southern-oregon-compost-merlin-blend/` | `mobile` (4G) | **98** | **100** | 81 | **100** | **100** | 1.8 s | 2.3 s | 50 ms | **0** | 1.8 s | 3.1 s |

> **Forensic Diagnostic Summary:** `Performance` reaches **98–99** (`CLS = 0`, `TBT = 0–60 ms`), `SEO` is **100/100** across all four runs, and `Agentic Browsing` is **100/100** on `/about` and `/products/southern-oregon-compost-merlin-blend`. The **only** non-100 deductions in `Best Practices` (`81`) come from Cloudflare's edge-injected `/cdn-cgi/challenge-platform/scripts/jsd/main.js` (`FencedFrame` + `StorageType.persistent`), and the Home `Agentic Browsing` (`67`) + `Accessibility` (`93`) deductions stem from a single missing `role="img"` on the star-rating `<div>` in `GoogleReviews.astro` plus a `0.01` contrast shortfall (`4.49:1` vs `4.50:1`) on `text-white/45`.

### 1.4 External `doc-intel` Index Proof (Zero `.db` Files Inside Repos)

| Index Name | SQLite DB Path | Dashboard Output Directory | Verified Corpus Stats & Hubs |
|---|---|---|---|
| **Session Corpus** | `C:/Users/mikes/doc-intel/indexes/daley-organics-session-678658f9.db` | `C:/Users/mikes/doc-intel/indexes/daley-organics-session-678658f9-dashboards` | **5 docs, 100 sections, 427 terms, 17 edges, 20 links, 18,921 words, 47,704 est_tokens** (`0` missing/errors). Top hub: `01-session-transcript-digest.md` (`degree: 49, links: 8`), followed by `ADR-011` (`degree: 23, links: 3`). |
| **Daley Docs** | `C:/Users/mikes/doc-intel/indexes/daley-official-astro-site.db` | `C:/Users/mikes/doc-intel/indexes/daley-official-astro-site-dashboards` | Initial pre-playbook index: **3 docs, 36 sections, 110 terms, 1 edge, 0 links, 2,534 words, 4,228 est_tokens** (`0` errors). Re-indexed after playbook creation in Phase 4. |

---

## 2. Chronological Phase-by-Phase Forensic Autopsy

| Phase / Turns | Inflection Point | Commits / Artifacts | Verified Technical Outcome |
|---|---|---|---|
| **Phase A — Ecosystem Architecture** (`Turns 1–2`) | Untangled apparent circularity between `AstroForge Studio`, `estate.leverageai.network` (`cf-estate`), `leverageai-ontology`, and `CloseCraft` CRM; ingested `Daley Organics Entity Constellation (1).zip` and `leverageai.network Signal Board.html`. | `astroforge-studio` commit `96ae091` (`ADR-011-four-plane-architecture-and-audit-integration.md`) | Codified the **Four-Plane Separation of Concerns**, the **3-format Reusable Audit Triad** (3D Entity Constellation + Block Signal Board + Editorial Report), and Backlog `OBS-DEFAULT-001` (`observability.logs` + `traces` enabled by default). |
| **Phase B — Pure Astro v7 Rebuild** (`Turns 3–4`) | Replaced legacy React-hydrated site with pure Astro v7.4.14 static HTML (`output: 'static'`), bundled local Google fonts, paginated the 14-chapter whitepaper, optimized 5 legacy 8 MB PNGs + blueprint pages into WebP, and fixed `schema.org v30.1` violations. | `daley-official-astro-site` commits `ec77cb6`, `6ae5b36` · Live Worker `5a032f6d` | Stripped all 9 `.tsx` React islands (`0` `<astro-island>` tags, `0` React JS chunks), replaced invalid `LandscapingSupplies` / `CensusDesignatedPlace` with `GardenStore` + `City`/`AdministrativeArea`, locked declarative custom domains in `wrangler.jsonc`, and pushed 118/118 LFS objects via WSL mirror. |
| **Phase C — Anti-Cannibalization Catalog & Compost Pillar** (`Turn 5`) | Created 8 dedicated `/products/[slug]` pages and targeted `"Southern Oregon Compost"` without splitting ranking equity between two Merlin variants. | `daley-official-astro-site` commit `0f72723` (`38` files, `+1,957/-87`) | Consolidated Merlin Blend (`$55/yd`) and Merlin Power Blend + 10 lbs COF (`$70/yd`) on `/products/southern-oregon-compost-merlin-blend` (`#standard` / `#power`), separated pure compost (`/products/organic-compost`), and launched cited `/compost-guide` (62 total pages). |
| **Phase D — Cloudflare Realtime & D1/Email Restoration** (`Turn 6`) | Replaced personal cell `tel:+15414410510` links with the real Cloudflare Realtime AI Voice Assistant (`call.daleyorganics.com`) and restored `/api/contact` + `/api/newsletter` + `/lv-relay/*`. | `daley-official-astro-site` commit `362d855` (`26` files, `+909/-148`) | Audited replaced commit `7c061b4` before editing; restored `worker/index.ts`, `worker/contact.ts`, `worker/posthog-relay.ts`, D1 `daley-organics-leads`, `EMAIL` binding (`notifications@leverageai.network`), `CallWidget.astro`, and `Permissions-Policy` allowlisting `https://call.daleyorganics.com`. |
| **Phase E — Pricing & Delivery Policy Sync** (`Turn 7`) | Synchronized Merlin Blend (`$55`) vs Merlin Power Blend + COF (`$70`) and codified third-party bulk delivery liability, pre-load payment rules, and hauler directory across both Workers. | `CloudflareRealTime-Admin-App` commit `42eaf95` · `daley-official-astro-site` commit `48f22ee` | Updated `sites/daley/site.ts` + `tests/receptionist.test.ts` on `daley-organics-call` (`100f9ab0`), and added `DeliveryProvidersSection.astro` + `src/data/delivery-providers.ts` across `/delivery`, `/delivery/murphy`, `/delivery/williams`, `/terms`, and `/faq`. |
| **Phase F — Media Framing, Favicon, OG & LLM Corpus** (`Turn 8`) | Prevented banner cropping on blog cards, swapped Coco Coir art (`CocoCoir.png`), restored Daley logo favicons, generated artwork-first `1200×630` OG images, added footer attribution, and shipped full LLM/AI corpus. | `daley-official-astro-site` commits `0ff648a`, `bac0e34` | Built `scripts/generate-llm-corpus.mjs` (`/llms.txt`, `/llms-full.txt`, `/index.json`) wired into `prebuild`, rebuilt 61/62 artwork-first OG cards via Sharp, restored `daley-favicon-logo.png` icons, and deduplicated `Content-Signal` in `public/_headers`. |
| **Phase G — About Page, Deep `sameAs`, 62-Page Audit & Constellation** (`Turn 9`) | Added header logo mark, created `/about` with tractor hero and family/founder photos, enriched `sameAs` to 10 verified profiles, and ran live 62-page Signal Board + 3D Entity Constellation audits. | `daley-official-astro-site` commits `a2fffcf`, `e96049b` · Live Worker `ca071299` | Live crawl surfaced 32 legacy schema gaps (`BlogPostSchema`, `ProductsSchema`, `IngredientsSchema`, Delivery schemas) + canonical parity issues; fixed to **100/100** across all 62 pages and **84/84** Constellation entities (`620` checks passed, `0` failed). |
| **Phase H — Lighthouse `13.5.0` CLI & Session Forensics** (`Turn 10`) | Located Windows/WSL Lighthouse CLIs, documented PowerShell 5.1 splatting fix, captured 4 live Lighthouse JSONs, built interactive HTML breakdown, and launched this `doc-intel` forensic pass. | `LIGHTHOUSE_CLI_NOTES.md`, `daley-organics-lighthouse-audit.html`, `SESSION_FORENSIC_PLAYBOOK_2026-12-03.md` | Verified `daley-organics-lighthouse-audit.html` in headless Chrome (`0` console errors, 4-tab switching, `0` overflow) and pinpointed exact root causes for `Best Practices` (`81`) and Home `Agentic Browsing` (`67`). |

---

## 3. Mermaid Architecture & Repeatable Build Pipeline Diagrams

### Diagram 1: Multi-Plane Cloudflare + Astro v7 + Realtime Voice Architecture

```mermaid
flowchart TD
    subgraph P1["Plane A: Authoring & Build (AstroForge Studio + Git)"]
        REPO["Astro v7.4+ Repo (Zero React Islands)"]
        PRE["prebuild: sitemap.xml + llms.txt + llms-full.txt + index.json"]
        ASSETS["Sharp Media + Astro Fonts API + /og/*.jpg (1200x630)"]
        REPO --> PRE
        REPO --> ASSETS
    end

    subgraph EDGE["Cloudflare Edge Runtime (daley-organics Worker)"]
        STATIC["Workers Static Assets (./dist, immutable /_astro/*, _headers)"]
        WKR["worker/index.ts (run_worker_first: /api/*, /lv-relay/*)"]
        D1[("D1: daley-organics-leads")]
        MAIL["Cloudflare Email Sending (notifications@leverageai.network)"]
        OBS["Observability: logs.enabled=true, traces.enabled=true"]
        STATIC --> WKR
        WKR --> D1
        WKR --> MAIL
        WKR --> OBS
    end

    subgraph VOICE["Dedicated Realtime Voice Worker (daley-organics-call)"]
        C2C["https://call.daleyorganics.com/widget.js (Cloudflare RealtimeKit)"]
        AI["AI Yard Receptionist (sites/daley/site.ts + D1 intake)"]
        C2C --> AI
        AI --> D1
    end

    subgraph P234["Planes B, C & D: Telemetry, Ontology & Audits"]
        EST["cf-estate (estate.leverageai.network): cfx obs & resource inventory"]
        ONT["leverageai-ontology: canonical entities & has_audit edges"]
        AUD["Audit Triad: Signal Board + 3D Entity Constellation + Lighthouse 13.5.0"]
        EST --> ONT
        AUD --> ONT
        ONT -. "read-only audit pointers" .-> REPO
    end

    PRE --> STATIC
    ASSETS --> STATIC
    STATIC -. "Permissions-Policy mic/cam allowlist" .-> C2C
    EDGE --> EST
```

### Diagram 2: The 7-Gate LEVERAGEAI Repeatable Site-Build & Verification Pipeline

```mermaid
flowchart LR
    G0["Gate 0: Repo Hygiene, WSL LFS & Observability Default"] --> G1["Gate 1: Pure Astro v7.4+ Static Assets & Edge Headers"]
    G1 --> G2["Gate 2: Anti-Cannibalization SEO & Unified JSON-LD Factory"]
    G2 --> G3["Gate 3: Sharp Media, Uncropped Artwork & 1200x630 OG"]
    G3 --> G4["Gate 4: Zero-React Conversions (Realtime Voice + D1 + Email)"]
    G4 --> G5["Gate 5: LLM / AI-Agent Corpus & Agentic Accessibility Tree"]
    G5 --> G6["Gate 6: 4-Layer Finality Audit (Build + 100%-URL + Constellation + LH 13.5)"]
```

---

## 4. The Repeatable LEVERAGEAI Astro v7 + Cloudflare Workers Site-Build SOP (Gates 0–6)

Apply this 7-gate checklist verbatim to upcoming LEVERAGEAI properties (`leverageai.network`, CMS directories, and client rebuilds).

### Gate 0: Repo/Branch Hygiene, Windows↔WSL Git LFS Sync, Observability & External `doc-intel`
- **Branch & Parity:** Work on a clean feature branch (e.g., `feat/astro-7-pure-rebuild`). Never store `.db` or `doc-intel` indexes inside any application repository; always write indexes to `C:/Users/mikes/doc-intel/indexes/<name>.db`.
- **Windows↔WSL LFS Sync:** When GitHub HTTPS pushes from Windows fail with HTTP `403` or missing LFS objects, push via the WSL deployment mirror after fetching LFS blobs:
  ```powershell
  wsl -d Ubuntu-24.04 -- bash -lc 'cd /home/mikes/cloudflare-live-deployments/<repo> && git lfs push --all origin <branch> && git push origin <branch>'
  ```
- **Mandatory Workers Observability Default (`OBS-DEFAULT-001`):** Declare full observability in `wrangler.jsonc` on Day Zero so redeploys never disable logging:
  ```jsonc
  "observability": {
    "enabled": true,
    "head_sampling_rate": 1,
    "logs": { "enabled": true, "head_sampling_rate": 1, "invocation_logs": true, "persist": true },
    "traces": { "enabled": true, "head_sampling_rate": 1, "persist": true }
  }
  ```

### Gate 1: Zero-Island Astro v7.4+ + Workers Static Assets + Edge Headers
- **Astro Config (`astro.config.mjs`):**
  - `output: 'static'`, `compressHTML: true`, `build.inlineStylesheets: 'auto'`, `prefetch: { prefetchAll: false, defaultStrategy: 'hover' }`, `image: { responsiveStyles: true }`.
  - Bundle Google Fonts locally via Astro v7 `fonts` (`fontProviders.google()`) so runtime makes zero external font CDN roundtrips.
  - Set `trailingSlash: 'never'` AND configure Cloudflare Workers Static Assets `html_handling: "drop-trailing-slash"` in `wrangler.jsonc` (`assets`) so `/about` never incurs a 308 redirect to `/about/`.
- **Zero React Islands:** Build UI components as `.astro` + minimal vanilla `<script is:inline>` listeners. Assert `0` `<astro-island>` tags and `0` React chunks in `dist/_astro/*.js`.
- **Edge Headers (`public/_headers`):**
  - `/_astro/*` and immutable media folders: `Cache-Control: public, max-age=31536000, immutable`.
  - Declare `Content-Signal: ai-input=yes, search=yes, ai-train=no` **once** under `/*` (never duplicate on individual LLM endpoints).
  - Explicitly allowlist any embedded Realtime voice subdomain in `/*`:
    `Permissions-Policy: camera=(self "https://call.<domain>"), microphone=(self "https://call.<domain>"), geolocation=()`

### Gate 2: Anti-Cannibalization SEO & Unified JSON-LD Schema Factory
- **Intent Separation Rule:** Never create two competing URLs for price/grade variants of the same commercial product. Put Standard vs. Upgraded variants on one canonical product page with anchor sections (`#standard`, `#power`) and dual `Offer` nodes in JSON-LD; separate pure commodity pages and cited informational pillars onto distinct URLs.
- **Single Source of Truth (`src/lib/seo.ts`):**
  - Export `buildOrganizationNode()`, `buildBreadcrumbNode()`, `clampTitle()` (`<= 60` chars), `clampDescription()` (`90–170` chars, clamped `<= 160`).
  - Every schema partial (`BlogPostSchema`, `ProductsSchema`, `IngredientsSchema`, `Delivery*Schema`, `HomepageSchema`) **must** import `buildOrganizationNode()` so `100%` of pages emit the full `@graph` (`LocalBusiness` subtype like `GardenStore`, `Person` founder, `hasMap`, verified Google Maps Place `!1s...` URL, and the complete `sameAs` authority array).
  - Zero invented schema types (`LandscapingSupplies`, `CensusDesignatedPlace` → use valid `schema.org v30.1` types).
- **Canonical Parity:** Ensure `canonical` URLs and internal links match `trailingSlash` consistently across every route.

### Gate 3: Sharp Media, Uncropped Artwork Cards, Favicon/Header Sync & Artwork-First `1200×630` OG
- **Natural Aspect Ratio Framing:** Never apply fixed square `object-cover` crops to illustrated labels or banners containing top typography; use `object-contain` or natural aspect containers so top banners and emblems are never clipped.
- **Header & Favicon Cohesion:** Generate `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `apple-touch-icon.png`, `icon-192.png`, and `icon-512.png` from the true brand mark, delete stale `favicon.svg` overrides, and render the same mark in the top-left `<header>` navigation.
- **Automated `1200×630` OG Pipeline (`scripts/optimize-assets.mjs`):** Composite every page's **own primary artwork/thumbnail** onto a dark branded `1200×630` canvas (`public/og/<route>.jpg`) so every shared link shows unique, recognizable visual artwork. Enforce 100% unique `og:image` per page in `verify-site.mjs`.

### Gate 4: Zero-React Conversions — Realtime AI Voice Widget + D1 + Email Worker
- **Preserve Working Edge Backends:** Before rebuilding any legacy site, inspect the live deployed Worker and replaced git commit (`git show <commit>:wrangler.jsonc`, `worker/`) to preserve D1 `database_id`, migrations, and Cloudflare Email Sending bindings (`send_email`).
- **Click-to-Call Integration (`CallWidget.astro`):**
  - Load `https://call.<domain>/widget.js` with `defer`, hide `#c2c-widget-root`, and delegate `[data-call-now]` clicks to `#c2c-btn`.
  - Ban personal cell `tel:` links in `verify-site.mjs`.
- **Cross-Worker Policy Sync:** Whenever product pricing, business hours, or third-party delivery/payment terms change, update **both** the website repo (`src/data/`) and the Realtime receptionist profile (`CloudflareRealTime-Admin-App/sites/<id>/site.ts` + `tests/receptionist.test.ts`) in the same session.

### Gate 5: Full LLM / AI-Agent Corpus & Agentic Accessibility Tree
- **Prebuild Corpus Generator (`scripts/generate-llm-corpus.mjs`):** Hook into `"prebuild": "node scripts/generate-sitemap.mjs && node scripts/generate-llm-corpus.mjs"` to emit:
  - `/llms.txt` (concise Markdown catalog, policies, and route directory)
  - `/llms-full.txt` (complete full-text product, whitepaper, delivery, FAQ, and blog corpus)
  - `/index.json` (structured machine-readable JSON catalog + endpoints)
- **Clean Agentic Accessibility Tree (Lighthouse `13.5.0` `agentic-browsing`):**
  - Never put `aria-label` on a plain `<div>` or `<span>` without a semantic `role` (e.g., `role="img"` on star ratings).
  - Ensure any `aria-label` on an `<a>` or `<button>` **contains** the visible link/button text (`label-content-name-mismatch`).
  - Maintain `>= 4.5:1` WCAG AA contrast on muted labels (`>= text-white/55` on `#111`–`#181818` dark surfaces; avoid `text-white/45` which measures `4.49:1`) and ensure inline text links use `underline` or `>= 3:1` link-to-body contrast.

### Gate 6: 4-Layer Finality Verification Stack
Never declare a site done until all 4 layers pass after the final deploy:
1. **Static Type & Build Gate:**
   ```powershell
   pnpm run check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   pnpm run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   node scripts/verify-site.mjs; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
   ```
2. **100%-URL Live Signal Board Audit:** Crawl 100% of live production URLs (62/62 here) and verify `100/100` across all 7 pillars (`tech`, `schema`, `sameAs`, `seo`, `media`, `headers`, `llm`) + live CDP browser checks (`0` broken images, `0` console errors, `0` horizontal overflow).
3. **3D Entity Constellation (`scene.json` / HTML):** Verify `0` violations/warnings across all `Business`, `Person`, `Citation`, `SchemaEntity`, and `Page` nodes.
4. **Sequential Lighthouse `13.5.0` CLI + Custom HTML Report:** Invoke Lighthouse directly via Node on Windows (never `& lighthouse @args` through `.ps1`), run URLs sequentially with `--chrome-flags="--headless=new --no-sandbox --disable-gpu"`, and visually inspect the generated HTML report in headless Chrome:
   ```powershell
   node "C:\Users\mikes\AppData\Roaming\npm\node_modules\lighthouse\cli\index.js" `
     "https://daleyorganics.com/" `
     --output=json --output-path=".\home-mobile.json" `
     --chrome-flags="--headless=new --no-sandbox --disable-gpu" --quiet
   ```

---

## 5. Forensic Defect & Gotcha Ledger (Root Cause → Fix → Automated Guardrail)

| # | Defect / Failure Observed | Exact Root Cause | Applied / Recommended Fix | Automated Guardrail |
|---|---|---|---|---|
| 1 | **PowerShell 5.1 Lighthouse CLI crash** (`Argument 'output' must be an array...`) | Calling `& lighthouse $url @($args)` through `lighthouse.ps1` concatenates array args into a single malformed flag. | Invoke `node "C:\Users\mikes\AppData\Roaming\npm\node_modules\lighthouse\cli\index.js"` directly and run audits sequentially. | Documented in `docs/LIGHTHOUSE_CLI_NOTES.md`; standard command template in Gate 6. |
| 2 | **Windows GitHub push failure** (`HTTP 403` / missing Git LFS objects) | Windows credential/LFS state lacked uploaded LFS blobs and push auth for `daley-official-astro-site`. | Synced branch to WSL mirror (`/home/mikes/cloudflare-live-deployments/daley-official-astro-site`), pushed `118/118` LFS objects and refs cleanly. | Gate 0 WSL LFS sync check before final handoff. |
| 3 | **32 legacy JSON-LD schema gaps** (`sameAs` / `hasMap` missing on sub-routes) + invalid types | `BlogPostSchema`, `ProductsSchema`, `IngredientsSchema`, and Delivery schemas had inline stubs omitting `sameAs`/`hasMap`, plus legacy `LandscapingSupplies` & `CensusDesignatedPlace`. | Refactored all schema partials (`e96049b`) to call `buildOrganizationNode()` in `src/lib/seo.ts`. | `verify-site.mjs` bans invalid schema tokens; Signal Board checks `sameAsCount === 10` & `hasMap` on 100% of pages. |
| 4 | **Cropped product & blog label artwork** | `object-cover` inside fixed-aspect containers sliced off the `"Daley Organics"` top banner on blog cards and product emblems. | Switched cards to `object-contain` / natural aspect ratios (`0ff648a`, `e96049b`) and built artwork-first `1200×630` OG cards. | Live CDP visual screenshot check on `/blog` and `/products/*`. |
| 5 | **Cloudflare Realtime mic blocked & cell `tel:` regression** | New build initially shipped `Permissions-Policy: camera=(), geolocation=()` and `tel:+15414410510` instead of `call.daleyorganics.com`. | Restored `CallWidget.astro`, `worker/index.ts`, D1/Email bindings, and `Permissions-Policy: camera=(self "https://call.daleyorganics.com"), microphone=(self "https://call.daleyorganics.com"), geolocation=()`. | `verify-site.mjs` fails build on any `tel:+15414410510` token or missing `call.daleyorganics.com/widget.js` / `Permissions-Policy`. |
| 6 | **Duplicate `Content-Signal` HTTP header** | `public/_headers` declared `Content-Signal` on `/llms.txt`, `/llms-full.txt`, `/index.json`, **and** `/*`. | Removed per-path duplicates (`bac0e34`), keeping one canonical `Content-Signal` under `/*`. | Signal Board `infraEndpoints` header check verifies single `ai-input=yes, search=yes, ai-train=no`. |
| 7 | **Home `Agentic Browsing` = `67/100` & `Accessibility` = `93/100`** | `src/components/GoogleReviews.astro:40` puts `aria-label="5 out of 5 stars"` on a `<div>` with no `role`, failing `aria-prohibited-attr` AND `agent-accessibility-tree`. Additionally `text-white/45` (`#7e7e7e` on `#151515`) measures `4.49:1` (0.01 below `4.5:1`), and CTA `aria-label` values omit visible button text (`label-content-name-mismatch`). | Add `role="img"` to the star `<div>` in `GoogleReviews.astro:40`, upgrade `text-white/45` → `text-white/60`, underline inline links (`About` `/delivery` link `1.09:1`), and start CTA `aria-label` with visible text. | Add Lighthouse `13.5.0` `agentic-browsing` >= 95 & `accessibility` == 100 assertion to Gate 6. |
| 8 | **`Best Practices` = `81/100` across all 4 Lighthouse runs** | Cloudflare's edge-injected `/cdn-cgi/challenge-platform/scripts/jsd/main.js` triggers `deprecations` (`FencedFrame` + `StorageType.persistent`). Zero deprecations originate in Astro source code. | Toggle/evaluate Cloudflare Zone JS Detection (`Bot Fight Mode` / `challenge-platform/jsd`) if `100/100` Lighthouse Best Practices is required on client zones. | Document edge-injected vs first-party `deprecations` in Gate 6 audit triage. |
| 9 | **Trailing-slash redirect latency (`+59–62 ms` / `~775 ms` LH penalty)** | Astro `trailingSlash: 'never'` paired with Workers Static Assets default directory handling causes `/about` → `/about/` redirect when crawled without explicit `html_handling`. | Set `"html_handling": "drop-trailing-slash"` inside `wrangler.jsonc` `"assets"` (and verify canonical parity). | Check `document-latency-insight` (`noRedirects: true`) in Gate 6 Lighthouse JSON. |
| 10 | **Headless Chrome profile lock & `EPERM` cleanup on Windows** | `chrome-devtools-mcp` holds `chrome-profile`; parallel Lighthouse runs or removing locked temp dirs triggers `EPERM` / lock contention. | Always pass `--chrome-flags="--headless=new --no-sandbox --disable-gpu"` and run Lighthouse URLs sequentially. | `LIGHTHOUSE_CLI_NOTES.md` sequential execution standard. |

---

## 6. Prioritized Next-Session Backlog

1. **P0 — `daleyorganics.com` 100/100 Sweep (15 min):**
   - Add `role="img"` to `src/components/GoogleReviews.astro:40` (immediately moves Home `agentic-browsing` from `67` → `100` and eliminates `aria-prohibited-attr`).
   - Replace `text-white/45` → `text-white/60` across `GoogleReviews.astro`, `index.astro`, `DeliveryProvidersSection.astro`, and `products/index.astro`, add `underline` on `/about` inline links, and align `aria-label` prefixes with visible CTA text (`Accessibility`: `93/96` → `100`).
   - Add `"html_handling": "drop-trailing-slash"` in `wrangler.jsonc` `assets` and optimize `icon-192.png` display size (`40×40` nav mark using a dedicated `80×80` WebP/PNG) to trim mobile LCP/redirect overhead.
   - Review Cloudflare Zone Bot Fight Mode / JS Detection (`/cdn-cgi/challenge-platform/scripts/jsd/main.js`) to unlock `100/100` Lighthouse `Best Practices`.
2. **P1 — Fleet Observability & LLM Corpus Rollout (`OBS-DEFAULT-001`):**
   - Query `estate.leverageai.network` (`cfx obs`) to list every recently deployed directory Worker missing `observability.logs` + `traces`, patch their `wrangler.jsonc`, and roll out `generate-llm-corpus.mjs` (`/llms.txt`, `/llms-full.txt`, `/index.json`) across all CMS directories.
3. **P2 — Execute Gates 0–6 on `https://leverageai.network`:**
   - Register `leverageai.network` in AstroForge Studio & CloseCraft CRM per `ADR-011`, ingest `leverageai.network Signal Board.html` findings, align visual styling with `firm-studio.leverageai.network`, and run the 4-layer Gate 6 verification stack.
