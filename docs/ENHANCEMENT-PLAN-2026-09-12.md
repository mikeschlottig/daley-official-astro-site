# Daley Organics — site enhancement plan

**Date:** 2026-09-12 · **Target:** daleyorganics.com (live Astro static site,
Worker `daley-organics`, 38 pages) · **Author:** Claude (Operations Manager)

Every number below was measured against the built `dist/` or the live domain on
2026-09-12. Nothing is carried over from an earlier audit without being
re-checked — one prior finding ("Organization schema 0/10") did not survive
re-measurement and is corrected in §1.

---

## 0. The one-line summary

The site is **technically excellent and commercially broken.** It scores 93/100
on a technical audit, loads in 42 ms, and has clean schema on 34 of 38 pages —
and its only lead-capture form has been POSTing to a placeholder URL that
returns 404 since launch. 27 well-written articles carry the traffic and not one
of them has a phone number.

Fixing the conversion path is worth more than every SEO item in this document
combined, and costs the least.

---

## 1. Measured state

| Fact | Value | How measured |
|---|---|---|
| Pages built | 38 | `find dist -name '*.html'` |
| …of which blog articles | 27 | path prefix `/blog/` |
| …product pages | **1** (for 10 products) | `dist/products/` vs `src/content/products/*.md` |
| …city/delivery pages | **2** (murphy, williams) of 7 service areas | `dist/delivery/` vs `site.ts` `serviceAreas` |
| Contact form present | 38/38 pages | `<form>` in markup, scripts stripped |
| **Contact form endpoint** | **`https://formspree.io/f/YOUR_FORM_ID` → HTTP 404** | `site-config.ts:528`, live `curl -X POST` |
| **Newsletter endpoint** | **same placeholder → 404** | `site-config.ts:591` |
| `tel:` link | **5/38** pages | markup scan |
| `tel:` link on blog articles | **0/27** | markup scan |
| `mailto:` anywhere | **0/38** | markup scan |
| Blog → `/products` link | 27/27 | href scan |
| Blog → `/delivery` link | **0/27** | href scan |
| `/about`, `/contact` | **HTTP 404** | live curl |
| JSON-LD present | 34/38 | parsed `ld+json` blocks |
| …missing on | `/blog`, `/faq`, `/privacy`, `/terms` | parsed |
| **FAQ schema on `/faq`** | **none**, despite 19 question headings | parsed |
| FAQPage schema on blog posts | 27 | parsed |
| Organization schema | 28 pages (**earlier audit said 0 — that was wrong**) | parsed |
| Titles outside 30–65 chars | 25/38, longest 92 | `<title>` length |
| Avg response time | 42 ms | prior crawl, unchanged |
| Voice assistant widget | 38/38 | shipped 2026-09-12 |

---

## 2. Priority 1 — the lead path (do this first, it is cheap)

### 2.1 The form goes nowhere

`site-config.ts` ships `formEndpoint: "https://formspree.io/f/YOUR_FORM_ID"`.
The placeholder was never replaced. `POST` to it returns **404**, the React
handler falls into `setStatus('error')`, and the visitor sees a failure message.
Same for the newsletter.

**Do not sign up for Formspree.** Cloudflare Email Sending is already paid for
in the Workers plan (see the `cloudflare-email-in-workers-app` skill). The fix
is a small Worker endpoint that validates the payload and sends the lead to the
yard's inbox.

- Add `POST /api/lead` to a Worker (the voice assistant's Worker already exists
  and already holds KV; adding one route there is cheaper than a new service).
- Store each lead in KV as well as emailing it, so a mail failure never loses
  one — the voice assistant already does exactly this with `message:<id>`.
- Point `formEndpoint` and `newsletterEndpoint` at it.
- **Verification gate:** submit the live form, then find that submission in KV
  *and* in the inbox. Not "the form says success" — the record, in both places.

### 2.2 Nothing on the blog can convert

27 articles, 0 phone numbers, 0 delivery links. They link to `/products`, which
is right, but a reader who has just finished 1,800 words on mycorrhizal networks
and wants to buy has to navigate twice more.

- Add a closing block to the article layout: phone as a `tel:` link, the yard
  address and hours, a "get a quote" action, and a link to `/delivery`.
- The voice widget is now on every page and partly covers this — but it is
  opt-in and silent. A visible phone number is not.
- **Gate:** `tel:` link count goes 5/38 → 38/38, asserted in a build check.

### 2.3 No `/contact`, no `/about`

Both 404. For a local service business these are the two pages people look for
by name, and `/about` is where a founder story earns trust and links. Cameron
Daley, 2014, a physical yard on Monument Drive — that is a real story and it is
nowhere.

---

## 3. Priority 2 — the missing pages that already have their content

### 3.1 Ten products, one page

`src/content/products/` holds 10 markdown files with names, descriptions,
components and prices. The site renders them as one `/products` page. Each
deserves its own URL with `Product` + `Offer` schema:

`merlin-blend` · `merlin-power-blend` · `merlin-blend-cof` · `premium-soil-mix`
· `daleys-mix` · `organic-compost` · `natural-soil-amendments` ·
`professional-potting-mix` · `bloom-blend` · `grow-blend`

That is 10 commercial pages whose content is already written. It is the single
largest ranking opportunity on the site and it requires no new copy.

**Do not duplicate blurbs across them** — v1's city pages scored 0.45–0.57
cosine similarity against each other precisely because five product blurbs were
repeated verbatim on every one. Each product page carries only what is true of
that product.

### 3.2 Five of seven service areas have no page

`site.ts` names Grants Pass, Josephine County, Merlin, Murphy, Williams,
Wilderville and Rogue River. Only Murphy and Williams are built.

`daley-organics-v2/src/data/delivery.ts` already defines the shape that keeps
these pages from cannibalising each other: distance, route, lead time, terrain
and access, local growing context — **local facts only**, with products linked
rather than described. Build the remaining five to that contract.

### 3.3 Now that delivery policy is settled

The minimum is **10 cubic yards, by appointment** (settled 2026-09-12; the v1
4-yard figure on city pages is retired). This can now be stated plainly on
`/delivery`, on every city page, and in FAQ schema. The **driver's fee remains
unset** — do not publish a number for it anywhere.

---

## 4. Priority 3 — schema and titles

### 4.1 The FAQ page has no FAQ schema

19 question headings on `/faq` and zero JSON-LD, while 27 blog articles each
carry `FAQPage`. That is exactly inverted: the page built to answer questions is
the one Google cannot read as answers. Add `FAQPage` to `/faq`, and audit
whether 27 blog `FAQPage` blocks are each genuinely a Q&A section or schema
applied by template — the latter is a spam signal, not a win.

### 4.2 Titles

25 of 38 fall outside 30–65 characters, the longest at 92. Those truncate in
results, so the differentiating words are the ones lost. Rewrite the blog titles
to lead with the term someone searches and keep the brand suffix only where it
fits.

### 4.3 Four pages with no JSON-LD

`/blog` (needs `CollectionPage` + `ItemList`), `/faq` (§4.1), `/privacy` and
`/terms` (`WebPage` is enough).

---

## 5. Priority 4 — build integrity

### 5.1 The build was broken and nobody knew

`pnpm-workspace.yaml` shipped with its `allowBuilds` stub holding the literal
text `set this to true or false`, so every `pnpm install` aborted with
`ERR_PNPM_IGNORED_BUILDS` before any build could run. Fixed 2026-09-12. A repo
whose build cannot start is one nobody has rebuilt recently — treat every
"already deployed" assumption here with suspicion.

### 5.2 The sitemap stamps today's date on unchanged pages

`scripts/generate-sitemap.mjs` rewrote `lastmod` to the build date on 11 pages
whose content had not changed. Inflated freshness across a whole sitemap is a
quality signal working against you. Derive `lastmod` from git's last commit
touching each source file, or from content frontmatter.

### 5.3 Node engine mismatch

`package.json` wants Node 22.22.3; the machine runs 24.19.0. It builds, but the
warning on every install is the kind of thing that becomes a real failure during
an urgent fix. Pin the toolchain or update the field.

---

## 6. What NOT to do

- **No third-party form SaaS.** Formspree, Netlify Forms, Typeform — Cloudflare
  Email Sending and Workers KV are already paid for.
- **No rebuild-instead-of-fix.** `daley-organics-v2` exists and is a better
  architecture, but it has no `index.astro` yet. Every item in §2 is hours of
  work on the live site and earns money now; v2 is weeks. Do §2 on the live
  site regardless of v2's fate, and port the fixes.
- **No repeated copy across product or city pages.** That is the documented
  cause of v1's cannibalisation.
- **No published delivery fee** until a figure exists.

---

## 7. Sequence

| # | Work | Gate that can fail |
|---|---|---|
| 1 | `/api/lead` Worker route + KV + Cloudflare Email | a live submission appears in KV **and** the inbox |
| 2 | Repoint both form endpoints | `grep -c YOUR_FORM_ID src/` returns 0; live POST returns 2xx |
| 3 | Contact block in the article layout | `tel:` link count 38/38 |
| 4 | `/contact` and `/about` | both return 200, not 404 |
| 5 | 10 product pages from existing markdown | 10 URLs live, pairwise cosine < 0.35 |
| 6 | 5 remaining city pages | 7/7 service areas have a page; cosine < 0.35 |
| 7 | FAQ schema + the 4 missing JSON-LD pages | 38/38 pages carry JSON-LD; `/faq` validates as FAQPage |
| 8 | Title rewrite | ≥ 34/38 titles within 30–65 chars |
| 9 | Sitemap `lastmod` from git | rebuild with no content change produces no sitemap diff |

Items 1–4 are the ones that change revenue. 5–9 change traffic. Do them in that
order, not the reverse.
