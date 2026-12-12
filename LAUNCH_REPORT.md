# MADHU//OS — Launch Report

**Date:** 12 Dec 2026  
**Status:** Local production build verified. **Deployment pending your approval.** No commits, pushes, or deploys have been made.  
**Scope:** Cinematic editorial redesign, supplied project illustrations, project-by-project content verification, and performance/accessibility measurement.

---

## 1. What shipped (local)

The editorial layer now replaces the 3D-first homepage as the primary experience. The original WebGL observatory is preserved at `/lab`.

| Route | Role |
| --- | --- |
| `/` | Poster hero → selected work → systems → method → SIH 2025 → personal intro → contact |
| `/work` | Engineering logbook: 4 flagship + 2 supporting products |
| `/work/campusconnectco` | Case study |
| `/work/railway-ai` | Case study, concept cover, authentic SIH photography and product screenshots |
| `/work/stylesaathi` | Case study |
| `/work/ruchi` | Case study |
| `/work/jobnest` | Supporting case study |
| `/work/madhu-os` | Supporting case study (this site) |
| `/about` | Portrait-led profile, logbook, technical depth, flagship covers |
| `/contact` | Direct line, mailto composer, channels, workspace photo, FAQ |
| `/lab` | Original 3D experience + static reduced-motion fallback |
| `not-found` | Real 404, HTTP 404 status |
| `/robots.txt`, `/sitemap.xml` | 10 canonical URLs, `/api/` and `/lab` disallowed |
| `/opengraph-image` | 200, `image/png` |

**Design direction:** Anton display type, Fraunces italic accents, crimson `#C7152B` on near-black `#080808` / `#050505`. The hero runs a full-bleed crimson `PORTFOLIO` word behind a masked, feathered portrait, with identity, role, and three evidence facts below/right. Work previews are now image-led, but keep the same square-cornered editorial grid and asymmetric column offset. No SaaS gradients, glass cards, neon, fake metrics, badges, or tech pills.

**Project visuals:** Each of the six supplied 1672×941 illustrations is used as a labelled `Concept illustration` cover on Home, Work, About, and the case-study header. They are never captioned as screenshots, documentary photos, technical diagrams, or performance evidence. Authentic material is separated into a `From the build` gallery: SIH event photography and real Railway AI console captures, StyleSaathi phone captures, a RUCHI home-screen capture, JobNest's MapLibre surface, and the `/lab` static layer.

**Content:** Six projects (CampusConnectCo, Railway AI, StyleSaathi, RUCHI flagship; JobNest and MADHU//OS supporting). No academic information. Claims were re-checked against public repositories and live products on 12 Dec 2026; unsupported metrics and technologies were removed, and private or README-only sources are labelled. Full audit in §2.1.

---

## 2. Verification matrix

All checks against `next start` at `http://localhost:3200` (production build), unless noted.

### Routes and assets

- `/`, `/work`, all six case studies, `/about`, `/contact`, `/lab`: **200**
- `/work/madhu-os`: **200**
- `/work/madu-os` (typo) and `/work/does-not-exist`: **HTTP 404** with the new editorial 404 page
- `robots.txt`, `sitemap.xml` (10 `<loc>`), `opengraph-image`: **200**
- No internal link to `/work/madu-os` remains (`grep` clean)
- Every project cover is labelled `Concept illustration`; every gallery item is labelled `Product screenshot` or `Photograph`
- `npm run check:assets`: **19 referenced assets verified** (six covers, authentic captures, portraits, and event photos); all referenced images return 200 and pass the runtime image check
- Every page has exactly one `<h1>`; every rendered `<img>` has an `alt` attribute
- Invalid slugs are not linked from any page and are not in the sitemap

### Recruiter journey

Automated CDP run at mobile width:

- `Home → Work → CampusConnectCo → Next` lands on `/work/railway-ai` with the correct `h1` ("Railway AI (SIH 2025)").
- Every internal link rendered on Home, Work, About, all six case studies, and Contact resolves **200** (11 unique routes).
- The mobile menu opens as a dialog, moves focus inside, locks body scroll, closes on `Escape`, restores `aria-expanded="false"`, and returns focus to the trigger.
- Contact keeps exactly one `mailto:` anchor and the composer; page title and `h1` ("Let's talk") are unchanged.

### Keyboard and menu

- Focus is moved into the mobile menu on open; focus is trapped through the four nav items, email, and social links.
- `Escape` closes the menu, restores `aria-expanded="false"`, and returns focus to the trigger.
- Body scroll is restored; the route-change close path is in place.
- Keyboard `Tab` shows a visible 2 px crimson focus ring on every stop at mobile width (brand, menu button, hero CTAs, work links).
- Focus ring implementation: global `:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }`.

### 200% zoom

At 200% (720 CSS px viewport): no horizontal overflow (`scrollWidth === innerWidth`), `h1` stays within the viewport (655 px of 720 px). Oversized display type scales via `clamp()`.

### Mobile overflow

At **390 px**, **375 px**, and **768 px**, every page reports `scrollWidth === viewport width`. The only elements flagged by the geometric audit are decorative SVG groups inside clipped artwork and skip-links at `left: -1px` on `/lab` — neither creates document scrolling.

### Reduced motion on `/lab`

Runtime check with `prefers-reduced-motion: reduce`:

- `.lab-3d` is not rendered (`canvas` count **0**, no WebGL init)
- Static fallback is visible with one `h1`, the quote, role, and working links to `/`, `/work`, GitHub
- The duplicate floating "Back to Portfolio" button is hidden in this mode
- The 3D experience still renders normally (`canvas` count 1) when reduced motion is off

### Contact mailto (end-to-end)

The composer was driven with real input events and the browser log confirms the external handler launch:

```
Launched external handler for
'mailto:madhuvalurouthu52@gmail.com?subject=Portfolio%20enquiry%20%E2%80%94%20Ada%20Lovelace&body=…'
```

Decoded payload:

- **To:** `madhuvalurouthu52@gmail.com`
- **Subject:** `Portfolio enquiry — Ada Lovelace`
- **Body:** `I would like to discuss a product build for Q1.\n\n— Ada Lovelace (ada@example.com)`

The button changes to "Composed" and the form resets. The recipient/subject/body builder is isolated in `src/lib/mailto.ts` and unit-checked directly, so the payload is verifiable without opening a mail client. Invalid input is blocked by native validation plus the component's 20-character message minimum.

---

## 2.1 Content verification (12 Dec 2026)

Every project claim below was checked against a live product, a public repository, or supplied event evidence. "Unresolved" means the claim is intentionally omitted rather than guessed.

| Project | Feature / claim shown | Evidence reviewed | Status | Edit or unresolved detail |
| --- | --- | --- | --- | --- |
| All six | Concept illustrations labelled | Six supplied `covers/*.webp` (1672×941) | Verified asset | Label rendered on every cover and in the case-study figcaption; alt text describes the artwork |
| Railway AI | Conflict detection → CP-SAT → validation → candidates → PPO/baseline → cloned-simulation measurement → explanation | `backend/app/domain/pipeline.py`, `network.py`, `scenarios.py`, `recommendations.py` | Verified | Rewrote the workflow and architecture; removed the old A* description |
| Railway AI | Scenario scale | `scenarios.py` catalogue max | Verified | Home changed from `50+` to `08` trains in the peak synthetic scenario |
| Railway AI | Advisory-only, human confirmation, append-only SHA-256 audit | `recommendations.py` `confirm_apply`, `db.py` triggers and hash chain | Verified | Stated as advisory; no live signalling or certification claim |
| Railway AI | SQLite default | `db.py` default database URL | Verified | Replaced the earlier PostgreSQL implication with `SQLAlchemy · SQLite` |
| Railway AI | SIH 2025 Grand Finale Runner-Up | Supplied event photograph and trophy photograph | Verified (team result) | Labelled team achievement; gallery kept separate from the concept cover |
| Railway AI | Throughput, delay-reduction, safety metrics | Not present in source | Unverified | Removed; limitations state none are claimed |
| CampusConnectCo | Catalog, search, type/domain/work-mode/radius filters, MapLibre + Carto map | Live `campusconnectco.in` | Verified on public surface | Described as observable product behaviour |
| CampusConnectCo | Student/founder flows, `.edu` verification messaging, milestone review | Live product copy and flows | Verified as product surfaces | Verification described as a product gate, not a public API |
| CampusConnectCo | Automated payments | Live milestone section | Verified paused | Stated as intentionally paused, not as an integration |
| CampusConnectCo | Database schema, matching, moderation, scale | Repository private | Unverified | Removed internal Postgres/cosine/GIN/BullMQ/1,200+/p95 claims |
| CampusConnectCo | Homepage counters (29 students, 169 opportunities, 2 founders, 1 connection) | Live counters | Observed only | Not presented as audited business metrics |
| StyleSaathi | 7 wardrobe categories, 38 occasions | `src/types.ts` | Verified | Stated as the taxonomy |
| StyleSaathi | English, Hinglish, Hindi, Telugu | `src/engine/saathi/languageNormalizer.ts` | Verified | Listed as supported stylist languages |
| StyleSaathi | Weather context, on-device vision tagging, Supabase + Cloudflare sync queue, conflict resolvers | `WeatherContext`, `VisionAutoTagger`, `syncService`, repositories | Verified | Described as local-first with optional sync |
| StyleSaathi | Smart Buy with no commerce | Engine and tests rejecting merchant/affiliate links | Verified | Stated as utility assessment, not a shop |
| StyleSaathi | Body-fit engine | Not implemented | Unverified | Explicitly marked as absent |
| StyleSaathi | Virtual try-on | Feature-flagged on-device 2D preview | Verified but limited | Kept out of the core claim; described as a 2D approximation |
| StyleSaathi | Commercial readiness | README pre-commercial caveats (DPDPA sign-off, physical device testing) | Verified as open blockers | Stated as pre-commercial |
| RUCHI | 163 recipes | Recipe data modules | Verified | Corrected from the earlier `50+` copy |
| RUCHI | Gemini 2.5 Flash with Flash-Lite fallback, Zod validation, server-only key | `src/app/api/analyze-ingredients/route.ts`, `src/lib/ai/schemas.ts` | Verified | Described as optional photo scan with strict validation |
| RUCHI | Kitchen inventory, pantry/fridge/freezer, expiry, scaling, cooking mode, timers, LOOK FOR cues | `src/lib/types`, `CookingMode.tsx`, matching engine | Verified | Workflow rewritten around the ingredient-first loop |
| RUCHI | Nutrition and cost | Reference tables and estimated delivery comparison | Verified as estimates | Labelled estimates in UI and report; no guaranteed costs or nutrition |
| RUCHI | Supabase profiles, meals, streaks; local-first fallback | `src/lib/auth/supabase-data.ts` | Verified | Described as optional account sync |
| RUCHI | Grocery list, weekly meal planner, expense ledger | Not implemented | Unverified | Removed; cover caption notes those artwork elements are conceptual |
| RUCHI | Offline recipe caching | `public/sw.js` explicitly has no offline caching | Unverified | Rewritten as local state persistence only |
| JobNest | MapLibre GL map, browser geolocation with fallback, manual location, 500 m–20 km radius, REST geospatial search | Live V2 demo, `/api/geospatial/search` | Verified on public surface | Rebuilt the workflow around map and radius |
| JobNest | Results data | Endpoint returned three seeded opportunities and three seeded workers | Demo data | Stated as seeded demo inventory, not marketplace traction |
| JobNest | 11-language selector, assistant input | Public UI | Verified presence | Assistant model/scope marked unverified |
| JobNest | PostGIS, escrow, trust scoring, telemetry | GitHub repository contains README placeholders only | Unverified | Removed as facts; limitations say they could not be verified |
| MADHU//OS | `/lab` route, lazy-loaded WebGL scene, reduced-motion static fallback | `src/app/lab`, `LabClient.tsx` | Verified | Described as an opt-in experiment |
| MADHU//OS | Visual capture of the 3D scene | Headless capture shows the static hero layer only | Limited evidence | Caption says the WebGL canvas needs a GPU-enabled browser; no frame-rate claim |

**Global corrections applied:** removed the Home `50+ concurrent trains` fact, removed `A*` from Home and About, replaced the text-only project posters with the supplied covers, changed project social images to the generated site card so artwork is not presented as a product capture, and removed the `Offer`/in-stock structured data from project pages.

## 3. Performance (Lighthouse 13.8.0, production build)

**Method:** `next build` + `next start -p 3200`; three cold-cache runs per page/form factor; median reported. Mobile emulation: 412×823, DPR 1.75, simulated Slow 4G (150 ms RTT, ~1.6 Mbps, 4× CPU). Desktop preset: 1350×940, no throttle. Re-measured on the three routes whose first paint changed: Home, Work, Railway AI. A single earlier run during heavy host load scored lower; the three-run medians below were taken on an idle host and are the reported figures.

| Page | Form | Perf | FCP | LCP | TBT | CLS | Speed Index | Bytes |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | Mobile | **100** | 973 ms | **1517 ms** | 50 ms | **0** | 973 ms | 565 KB |
| Home | Desktop | **100** | 263 ms | **263 ms** | 0 ms | **0** | 283 ms | 607 KB |
| Work | Mobile | **100** | 919 ms | **919 ms** | 51 ms | **0** | 919 ms | 640 KB |
| Work | Desktop | **100** | 252 ms | **554 ms** | 0 ms | **0** | 252 ms | 697 KB |
| Railway AI | Mobile | **100** | 922 ms | **922 ms** | 48 ms | **0** | 922 ms | 415 KB |
| Railway AI | Desktop | **100** | 254 ms | **597 ms** | 0 ms | **0** | 254 ms | 527 KB |

All six measured combinations scored **Performance 100, Accessibility 100, Best Practices 100, SEO 100** on the median run.

### Before → after

| Metric | Before (text plates) | After (illustrated covers) | Change |
| --- | ---: | ---: | --- |
| Home mobile LCP | 1455 ms | 1517 ms | +62 ms |
| Home mobile total bytes | 400 KB | 565 KB | +165 KB |
| Home mobile image transfer | 15 KB | 196 KB | +181 KB |
| Work mobile total bytes | 384 KB | 640 KB | +256 KB |
| Work mobile image transfer | — | 270 KB | new |
| Railway mobile LCP | 933 ms | 922 ms | −11 ms |
| Railway mobile total bytes | 417 KB | 415 KB | −2 KB |
| Home desktop LCP | 269 ms | 263 ms | −6 ms |
| Home desktop total bytes | 442 KB | 607 KB | +165 KB |
| CLS, all pages | 0 | 0 | none |
| Accessibility / BP / SEO | 100 | 100 | none |

**Why bytes rose:** each cover is a real 1672×941 illustration served through `next/image` at the responsive 768 px variant (31–62 KB each). Home loads four covers; Work loads six. They are lazy by default, but Chrome's lazy threshold still fetches them shortly after first paint on mobile. Railway's first viewport contains only the header cover (42 KB mobile, 111 KB desktop). Its mobile payload is effectively unchanged; desktop grows by about 68 KB because the larger concept cover replaces the smaller SIH photo as the first visual.

**Why LCP held:** no new client JavaScript was added. Home's first paint is still the hero portrait/text; Work mobile's LCP is still the lede paragraph; Work desktop and Railway desktop now use the first illustration as the LCP image, which loads in 30–70 ms locally. Every cover has explicit width/height and a fixed aspect-ratio box, so CLS remains 0.

### LCP element

- **Home mobile:** hero portrait/text in the server-rendered first viewport. Breakdown: TTFB 34 ms, resource delay 33 ms, resource load 62 ms, render delay 121 ms.
- **Home desktop:** the `PORTFOLIO` poster word (text); render delay only.
- **Work mobile:** the lede paragraph (`Products, prototypes, and one national-hackathon runner-up…`), delivered in the initial HTML.
- **Work desktop:** the first project cover, `img.project-cover-img` (CampusConnectCo illustration).
- **Railway mobile:** the intro paragraph; no image resource phase.
- **Railway desktop:** the case-study cover, `img.project-cover-img` inside `figure.case-cover-wide`.

No LCP candidate depends on a third-party request, hydration, or client JS.

### Payload composition (Home mobile, 28 requests)

| Type | Weight |
| --- | ---: |
| Images | 196 KB (hero + 4 covers, AVIF/WebP via `next/image`) |
| Script | 158 KB |
| Fonts | 145 KB (5 WOFF2, subset) |
| Other (favicon, RSC) | 40 KB |
| Stylesheet | 15 KB |
| Document | 11 KB |
| **Total** | **~565 KB** |

Largest single chunk: 70 KB. The 3D stack (`three`, `@react-three/*`, Theatre, GSAP) remains off the editorial critical path and loads only on `/lab`.

### What made this fast

- Server-rendered editorial HTML; the poster hero paints before hydration.
- `next/image` with AVIF/WebP, explicit `deviceSizes`, one-year cache, and correct `sizes` per cover/gallery frame.
- Fixed aspect-ratio cover boxes plus intrinsic dimensions eliminate layout shift.
- Fonts subset through `next/font` (5 files, no render-blocking CSS request).
- Zero analytics, tag managers, iframes, or third-party embeds.
- Animation is CSS-only on the editorial pages; reduced-motion zeroes durations globally.
- `prebuild` asset guard prevents a build with a missing or mis-cased image reference.

## 4. Accessibility

All six measured page/form-factor combinations — Home, Work, and Railway AI at mobile and desktop — scored **Accessibility 100**, **Best Practices 100**, and **SEO 100** on the median run.

Fixes made during the audit:

- Added a dedicated `--color-accent-text: #E5485E` for small crimson text on black. The structural crimson `#C7152B` is only 3.4:1 at 9.6 px; the text token clears 4.5:1. Large display type and graphic marks keep the deep crimson.
- Raised `--color-fg-subtle` from `#6B7280` to `#838A95` for meta text.
- Removed `aria-label` overrides that masked visible link text (`label-content-name-mismatch`).
- Kept one `h1` per page, ordered headings, labelled sections, and visible focus.
- Mobile menu: dialog semantics, `aria-expanded`, `aria-controls`, focus trap, Escape, focus return.
- `/lab` reduced-motion fallback is fully keyboard- and screen-reader-usable.

---

## 5. Visual review

Reviewed on the final production build at **375, 390, 768, and 1440** across Home, Work, About, and all six case studies (36 captures). Every page reported `scrollWidth === clientWidth` and no clipped or missing images; the only runtime flag was a lazy-load timing false positive on one cover at 768, which resolves on scroll.

- Work previews are now image-led. Each cover keeps a fixed 16:10 ratio on home/work/about and 16:9 in the case-study header, so the illustration cannot cause layout shift; the hero image is eager, preview and gallery images are lazy with explicit dimensions.
- Every Home, Work, and About preview carries an on-image `Concept illustration` label. The case-study header uses the illustration full width and labels it in the figcaption, followed by a separate verification line naming the source and review date.
- Authentic material is visually distinct: SIH photographs and Railway console captures are framed and labelled `Photograph` / `Product screenshot`; StyleSaathi's three phone captures sit in a 3-up gallery; RUCHI uses a 3:4 portrait frame; JobNest and the lab capture use their natural landscape ratio.
- The SIH photograph and trophy remain the only bright documentary surfaces on the Railway page. The concept cover sits above them and is never used as event evidence.
- Mobile case studies keep the title, facts, cover, summary, workflow, and limits in one column with no horizontal scrolling. The artwork stays legible at 375 and 390 without cropping the subject.
- Home and Work retain the asymmetric editorial grid; the new covers replace the old text plates without changing the page rhythm. No glass, gradients, or card chrome was introduced.
- The `/lab` screen remains the original WebGL experiment; its capture is explicitly the static layer, not the rendered scene.

Evidence: `docs/launch-evidence/project-visuals/` contains the reviewed top-of-page and gallery captures plus the 36-capture `results.json` and link/interaction `qa-links.json`.

## 6. Known limitations / handoff

1. **Concept illustrations are labelled, not evidence.** They communicate the product idea and are never presented as screenshots, diagrams, or performance data. Authentic captures exist for Railway AI, StyleSaathi, RUCHI, JobNest, and the `/lab` static layer; CampusConnectCo has no public product capture, so it relies on the illustration and the reviewed live-product notes.
2. **Some sources are private or placeholders.** CampusConnectCo's repository is private, JobNest's public repository contains only README placeholders, and Railway AI's internal deployment was not available. Those entries describe only what the live product or reviewed source proves and say so in the verification line.
3. **The SIH hero is a white event photograph.** It is authentic and used unedited apart from a thin frame. A tighter crop of the trophy portrait is available if you prefer a darker cover.
4. **Deployment checks are not done.** Everything above is local production (`next start`). Post-deploy, re-run the same journey and Lighthouse against the real URL; image optimizer and caching headers on the host can shift LCP slightly.
5. **Mail-client handoff** was verified through the browser's external-handler log, not by reading a real inbox. On a user's machine the OS mail client still has the final say.
6. **`/lab`** remains intentionally heavy (WebGL) and is an archive of the original experiment. Its in-scene copy still reflects the earlier build; the verified project narrative lives in the case studies. It is excluded from search, not linked as primary navigation, and replaced by a static page under reduced motion.
7. **Untracked working tree.** All work is uncommitted. `docs/launch-evidence/` contains PNG evidence; exclude it from the launch commit if you don't want binary evidence in the repo.

---

## 7. Deploy checklist (pending approval)

- [ ] Review `git status` / diff; confirm no generated artifacts or logs are staged.
- [ ] Decide whether `docs/launch-evidence/` ships or stays local.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin (or rely on `VERCEL_URL`) so `robots.txt`, `sitemap.xml`, and OG URLs are absolute and correct.
- [ ] Deploy, then verify `/`, `/work`, `/work/railway-ai`, `/about`, `/contact`, `/lab`, a valid case study, an invalid slug (expect 404), `robots.txt`, `sitemap.xml`, and the OG image on the deployed origin.
- [ ] Confirm all six covers and the Railway/StyleSaathi/RUCHI/JobNest/lab captures load through the host's image optimizer, and that each cover still shows its `Concept illustration` label.
- [ ] Confirm project pages share the generated site OG card rather than the artwork, and that private-source caveats are visible on CampusConnectCo and JobNest.
- [ ] Re-run the recruiter journey and one Lighthouse mobile/desktop pass against the deployed URL.
- [ ] Submit the sitemap in Search Console after the domain is live.
- [ ] Only then remove the `noindex` posture from `/lab` if you ever want it indexed (currently intentional).

**Nothing has been pushed or deployed. Awaiting go-ahead.**
