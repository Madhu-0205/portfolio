/**
 * Project definitions — Single Source of Truth for all case studies.
 *
 * Claims were re-checked on 12 December 2026 against the live products and the
 * repositories that are publicly available. CampusConnectCo's repository is
 * private and JobNest's public repository contains only placeholder READMEs,
 * so those entries describe only what can be observed on the public product and
 * say so explicitly. Concept artwork is always labelled as illustration.
 */

import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "campusconnectco",
    title: "CampusConnectCo",
    tagline:
      "Campus opportunity network for verified internships, gigs, and early-career roles",
    category: "primary",
    coverArt: {
      src: "/assets/projects/campusconnectco.webp",
      alt: "Concept illustration of a campus opportunity network connecting people, events and opportunities",
      width: 1672,
      height: 941,
      caption:
        "A campus network linking students, events, and openings. Not a product screenshot.",
    },
    liveUrl: "https://www.campusconnectco.in",
    role: "Product design & full-stack development",
    status: "Live public product",
    timeline: "2024–Present",
    stack: ["Next.js", "React", "MapLibre GL", "REST"],
    audience:
      "University students looking for paid internships, campus gigs, and early-stage startup work, plus founders hiring campus talent.",
    workflow: [
      {
        title: "Browse the opportunity catalog",
        detail:
          "Search and filter by opportunity type, domain, work mode, and location. Public pages separate internships from campus gigs.",
      },
      {
        title: "Discover by radius or remote",
        detail:
          "A MapLibre map with a Carto basemap plots opportunity hubs in Indian cities and supports radius filters, alongside fully remote roles.",
      },
      {
        title: "Verify the student profile",
        detail:
          "The product markets university-email verification and a portfolio in place of anonymous profiles. Verification is a product gate, not a public API.",
      },
      {
        title: "Apply or post an opportunity",
        detail:
          "Students apply through the catalog; founders use a separate sign-in and posting flow to publish roles.",
      },
      {
        title: "Agree milestones",
        detail:
          "Scope and deliverables are documented as checkpoints. Automated payment onboarding is intentionally paused; direct applications and deliverable review remain available.",
      },
    ],
    contribution: [
      "Built the public product surface: catalog, search and filters, opportunity detail pages, and the founder and student entry points.",
      "Implemented map-based discovery with MapLibre GL, a Carto basemap, and campus/remote filters.",
      "Shaped the verification and milestone model shown on the live site, including the deliberate pause on automated payments.",
    ],
    limitations: [
      "The repository is private, so the database schema, matching logic, moderation tooling, and hosting cannot be independently verified.",
      "Some catalog entries are global roles from large employers, not only campus-local gigs.",
      "Automated payments are paused; milestone approval is a product workflow, not a verified payment integration.",
      "Public counters on the homepage were not treated as audited business metrics.",
    ],
    nextStep:
      "Publish a public architecture note and verified cohort outcomes before making claims about recommendation quality or scale.",
    verification: {
      reviewed: "12 December 2026",
      source: "Live product at campusconnectco.in",
      caveat:
        "Private repository. Only publicly observable product surfaces are described here.",
    },
    recruiterSummary: {
      problem:
        "Student opportunities are scattered across group chats, notice boards, and generic job portals. Students waste time filtering spam, while founders struggle to reach verified campus talent.",
      solution:
        "A campus-focused opportunity network with a searchable catalog, map and radius discovery, verified student profiles, and milestone-based scoping for internships and gigs.",
      impact:
        "A live public build with catalog, map discovery, founder posting, and student onboarding. Automated payment onboarding is intentionally paused while direct applications and milestone review continue.",
      myRole:
        "Product design and full-stack implementation of the public catalog, map discovery, and founder/student flows.",
    },
    technicalDeepDive: {
      architecture:
        "Publicly observable architecture: a Next.js application serves the searchable opportunity catalog and authenticated founder/student flows. MapLibre GL renders the discovery map with a Carto basemap, while radius, work-mode, domain, and type filters narrow the catalog. A REST analytics endpoint is called from the client. The internal data model and matching implementation are not publicly verifiable because the repository is private.",
      keyDecisions: [
        {
          title: "Map and radius discovery over a flat list",
          detail:
            "Campus work is local by nature. The map gives students a distance-aware view and lets remote roles remain a first-class alternative rather than a fallback.",
        },
        {
          title: "Verification before visibility",
          detail:
            "The product requires identifiable student and founder profiles instead of anonymous listings, pairing university-email verification with a portfolio surface.",
        },
        {
          title: "Milestones without premature payments",
          detail:
            "Deliverable checkpoints shipped while automated payment onboarding stayed paused. That keeps the workflow useful without implying a payment integration that is not live.",
        },
      ],
      challenges: [
        {
          title: "Trust and spam",
          solution:
            "Verification and milestone scoping are used as product-level trust signals; the private implementation of moderation and identity checks could not be reviewed.",
        },
        {
          title: "Thin local supply",
          solution:
            "The catalog mixes campus-radius roles with remote and global listings so the experience is not empty outside a few dense hubs.",
        },
        {
          title: "Scope-to-payment boundary",
          solution:
            "Milestone review is separated from payouts. Automated payment onboarding is explicitly paused rather than simulated.",
        },
      ],
      metrics: [
        {
          label: "Public product",
          value: "Live",
          source: "campusconnectco.in, reviewed 12 Dec 2026",
        },
        {
          label: "Discovery filters",
          value: "Type · domain · work mode · radius",
          source: "Public catalog and map UI",
        },
        {
          label: "Payment automation",
          value: "Paused",
          source: "Public milestone section",
        },
      ],
    },
    story:
      "I watched classmates spend hours scanning group chats and notice boards for hackathon partners or paid gig work. The listings were scattered and often unverifiable. CampusConnectCo turns that fragmented search into one campus-focused surface: discover by distance or remote, verify who you are, and agree on the work before it starts.",
  },
  {
    slug: "railway-ai",
    title: "Railway AI (SIH 2025)",
    tagline:
      "Advisory decision support for rail conflicts — synthetic topology, CP-SAT scheduling, and simulation-measured recommendations",
    category: "primary",
    coverArt: {
      src: "/assets/projects/railway-ai.webp",
      alt: "Concept illustration of two trains and multiple rail routes with highlighted paths at a junction",
      width: 1672,
      height: 941,
      caption:
        "A stylised junction with two trains and highlighted routes. Not a screenshot or operational diagram.",
    },
    gallery: [
      {
        src: "/assets/originals/sih-2025-original.png",
        alt: "Madhu Valurouthu at the Smart India Hackathon 2025 Grand Finale",
        caption:
          "Smart India Hackathon 2025 — Grand Finale, team RAILGORITHM.",
        kind: "photo",
        frame: "photo",
        width: 713,
        height: 1599,
      },
      {
        src: "/assets/edited/sih-stylized-trophy.png",
        alt: "Madhu Valurouthu holding the Smart India Hackathon 2025 Runner-Up trophy",
        caption:
          "Runner-Up trophy after the Grand Finale. Team achievement, not a product screenshot.",
        kind: "photo",
        frame: "photo",
        width: 1086,
        height: 1448,
      },
      {
        src: "/assets/projects/railway/recommendations-queue.webp",
        alt: "Simulation console showing a queue of rail regulation recommendations and measured candidate outcomes",
        caption:
          "recommendation queue in the simulation console.",
        kind: "screenshot",
        frame: "landscape",
        width: 1440,
        height: 900,
      },
      {
        src: "/assets/projects/railway/regulation-detail.webp",
        alt: "Predictive regulation detail screen showing a recommended action and supporting evidence",
        caption:
          "predictive regulation detail with supporting evidence.",
        kind: "screenshot",
        frame: "landscape",
        width: 1440,
        height: 1200,
      },
    ],
    liveUrl: undefined,
    githubUrl: "https://github.com/Madhu-0205/RAILGORITHM",
    role: "Core algorithm & interface contributor (team project)",
    status: "Hackathon prototype / simulation",
    timeline: "2024–2025",
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy · SQLite",
      "OR-Tools CP-SAT",
      "PPO ranking",
      "React",
      "TypeScript",
    ],
    audience:
      "Section controllers and dispatchers evaluating simulated conflicts, plus hackathon judges assessing the decision-support model.",
    workflow: [
      {
        title: "Read and validate simulation state",
        detail:
          "Train positions, sections, blocks, platforms, and disruptions are loaded from the simulation and checked for continuity before any advice is produced.",
      },
      {
        title: "Detect conflicts",
        detail:
          "The pipeline looks for single-line meets, platform contention, junction-throat load, block closures, and downstream delay propagation.",
      },
      {
        title: "Generate a feasible schedule",
        detail:
          "Google OR-Tools CP-SAT proposes scheduling alternatives against hard constraints, then an independent validator re-checks the result.",
      },
      {
        title: "Rank candidate actions",
        detail:
          "A PPO agent, or a labelled baseline heuristic, ranks eligible candidates. Promotion of the learned ranker is gated on offline evidence.",
      },
      {
        title: "Measure in a cloned simulation",
        detail:
          "Every candidate is run through a cloned simulation so the selected recommendation is based on measured operational outcome, not model confidence alone.",
      },
      {
        title: "Explain and require confirmation",
        detail:
          "The console shows the recommendation, disagreements, and uncertainty. Nothing is applied automatically; an explicit human confirmation is required.",
      },
    ],
    contribution: [
      "Team project. My work centred on the advisory decision pipeline and the operator-facing console used to inspect recommendations.",
      "Contributed to the conflict and candidate flow, simulation-backed comparison, and the dashboard through which a controller reviews and confirms advice.",
      "The Smart India Hackathon 2025 Grand Finale Runner-Up result is a team achievement, documented with the original event photograph.",
    ],
    limitations: [
      "Prototype and simulation only. The system does not connect to live signalling interlockings, PLCs, or track circuits.",
      "The modelled network is an explicit synthetic topology; it is not a certified model of a real division.",
      "No throughput, delay-reduction, or safety-outcome metrics are claimed. Delay-propagation figures are labelled advisory estimates in the source.",
      "No operational deployment or safety certification has been claimed.",
    ],
    nextStep:
      "Replay a real division timetable and topology in a sandbox with domain reviewers, then measure recommendation quality against their decisions before any field trial.",
    verification: {
      reviewed: "12 December 2026",
      source: "github.com/Madhu-0205/RAILGORITHM",
      caveat:
        "An earlier routing description was corrected against the reviewed pipeline: conflict detection, CP-SAT scheduling, candidate generation, PPO or a baseline ranker, and simulation-measured selection.",
    },
    recruiterSummary: {
      problem:
        "Signal and block conflicts on a busy rail section cascade into downstream delay. Controllers must compare holds, precedence, and platform choices under time pressure, often without a clear view of knock-on effects.",
      solution:
        "An advisory decision-support prototype that models a synthetic rail topology, detects conflicts, uses CP-SAT for feasible schedules, ranks candidate actions, and measures each candidate in a cloned simulation before a human confirms or rejects it.",
      impact:
        "Smart India Hackathon 2025 Grand Finale Runner-Up with team RAILGORITHM. The repository contains a working simulation console and an append-only decision audit chain; it is not a deployed rail control system.",
      myRole:
        "Core algorithm and interface contributor on a team build, focused on the advisory decision pipeline and the operator-facing console.",
    },
    technicalDeepDive: {
      architecture:
        "FastAPI backend over an explicit synthetic topology of stations, platforms, single/double-line sections, blocks, and junction throats. The recommendation pipeline reads state, detects conflicts, runs OR-Tools CP-SAT for feasible scheduling alternatives, independently validates the schedule, generates and filters candidate actions, ranks them with PPO or a labelled baseline, measures each candidate in a cloned simulation, and returns an explanation with uncertainty. Recommendations are advisory; applying one requires explicit human confirmation, and decisions are recorded in an append-only SHA-256 audit chain. SQLite is the default database, with SQLAlchemy and a configurable database URL.",
      keyDecisions: [
        {
          title: "Advisory-only, human-confirmed",
          detail:
            "The system never writes to live signalling. A recommendation needs an explicit confirmation flag and rationale, and the decision record is append-only and hash-chained.",
        },
        {
          title: "CP-SAT for feasibility, simulation for selection",
          detail:
            "The optimizer proposes a feasible schedule, but candidates are ranked and then measured in a cloned simulation. Model confidence alone is not treated as evidence.",
        },
        {
          title: "Explicit synthetic topology",
          detail:
            "Stations, blocks, headways, and junction capacity are configuration inputs with validation. That keeps the model inspectable and makes the simulation boundary honest.",
        },
        {
          title: "Evidence-gated learned ranking",
          detail:
            "PPO is compared with a deterministic baseline, and promotion is gated on offline evaluation rather than assumed superiority.",
        },
      ],
      challenges: [
        {
          title: "Combinatorial growth in dense scenarios",
          solution:
            "Candidate generation and scenario bounds keep the search inspectable. The repository does not claim a production-scale throughput figure.",
        },
        {
          title: "Synthetic-only topology",
          solution:
            "The limitation is made explicit in the model and documentation. Real interlocking data and safety certification remain future work.",
        },
        {
          title: "Showing uncertainty without inventing precision",
          solution:
            "Data-quality classes and advisory labels distinguish observed, calculated, predicted, and heuristic values. Delay-propagation figures are marked as estimates.",
        },
      ],
      metrics: [
        {
          label: "Smart India Hackathon 2025",
          value: "Grand Finale Runner-Up",
          source: "Team achievement, original event photograph",
        },
        {
          label: "Synthetic scenario catalogue",
          value: "2–8 trains per scenario",
          source: "backend/app/domain/scenarios.py",
        },
        {
          label: "Decision audit",
          value: "Append-only SHA-256 chain",
          source: "backend/app/models.py, backend/app/db.py",
        },
      ],
    },
    story:
      "The project began at the Smart India Hackathon as a response to a concrete operational problem: controllers resolving block conflicts by hand while downstream delay accumulates. The build stayed deliberately advisory. It models a synthetic network, explains conflicts, compares feasible actions in simulation, and leaves the decision with a human. The SIH Runner-Up result belongs to the team; the code and its limits are documented in the repository.",
  },
  {
    slug: "stylesaathi",
    title: "StyleSaathi",
    tagline:
      "India-first personal styling and digital wardrobe — coordinate outfits from the clothes you already own",
    category: "primary",
    coverArt: {
      src: "/assets/projects/stylesaathi.webp",
      alt: "Indian and Western garments arranged in a wardrobe with coordinated outfits and accessories",
      width: 1672,
      height: 941,
      caption:
        "Indian and Western garments, accessories, and coordinated looks. Not a product screenshot.",
    },
    gallery: [
      {
        src: "/assets/projects/stylesaathi/today.webp",
        alt: "StyleSaathi Today screen showing a composed outfit for the day",
        caption: "Today screen with a composed outfit.",
        kind: "screenshot",
        frame: "phone",
        width: 780,
        height: 1688,
      },
      {
        src: "/assets/projects/stylesaathi/wardrobe.webp",
        alt: "StyleSaathi digital wardrobe grid with garment categories and filters",
        caption:
          "digital wardrobe grid with categories and filters.",
        kind: "screenshot",
        frame: "phone",
        width: 780,
        height: 1688,
      },
      {
        src: "/assets/projects/stylesaathi/dress-me.webp",
        alt: "StyleSaathi Dress Me screen generating an outfit from owned garments",
        caption:
          "Dress Me outfit generation from owned garments.",
        kind: "screenshot",
        frame: "phone",
        width: 780,
        height: 1688,
      },
    ],
    galleryColumns: 3,
    liveUrl: "https://stylesaathi.vercel.app",
    githubUrl: "https://github.com/Madhu-0205/stylesaathi",
    role: "Solo founder & lead engineer",
    status: "Live build · pre-commercial",
    timeline: "2024–Present",
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "Capacitor",
      "Supabase",
      "IndexedDB",
      "Cloudflare Workers",
    ],
    audience:
      "Indian teenagers and young adults styling everyday, ethnic, and Indo-Western looks from the wardrobe they already own.",
    workflow: [
      {
        title: "Add a garment",
        detail:
          "Capture or upload a photo, then store category, colour, fabric, silhouette, occasion, and season metadata. On-device cutout, colour extraction, and silhouette hints assist tagging; the user confirms the result.",
      },
      {
        title: "Build the wardrobe",
        detail:
          "Seven top-level categories cover tops, bottoms, ethnic wear, dresses, outerwear, footwear, and accessories, with storage states for active, seasonal, and occasion pieces.",
      },
      {
        title: "Generate a coordinated outfit",
        detail:
          "The deterministic engine composes looks for an occasion using owned pieces, weather context, laundry state, and wear history. It can also show three ways to style one item.",
      },
      {
        title: "Plan around real life",
        detail:
          "Calendar views, travel packing, and multi-day event planning account for laundry conflicts and repeat wear.",
      },
      {
        title: "Ask AI Saathi",
        detail:
          "A conversational stylist handles English, Hinglish, Hindi, and Telugu requests. It uses the same deterministic tools rather than free-form garment invention.",
      },
      {
        title: "Check before buying",
        detail:
          "The Smart Buy utility checker can return DO_NOT_BUY for duplicates or low utility. It does not link to shops, prices, or affiliates.",
      },
    ],
    contribution: [
      "Solo product and engineering build: wardrobe domain model, deterministic outfit engine, calendar and wear analytics, conversational stylist, sync layer, and Android packaging.",
      "Designed the India-first taxonomy for garment roles, textile crafts, regional occasions, and Indo-Western combinations.",
      "Built the local-first persistence model with a typed sync queue, conflict resolvers, and Supabase/Cloudflare Worker sync.",
    ],
    limitations: [
      "Pre-commercial release. The repository lists DPDPA legal sign-off and physical Android/iOS device testing as open blockers.",
      "No body-fit engine is implemented; outfit advice does not use body measurements.",
      "The optional server vision proxy returns 503 until configured, so photo analysis must degrade to on-device tagging.",
      "Virtual try-on is a feature-flagged, on-device 2D preview, explicitly not a fit or drape simulation. It is not part of the core outfit claim.",
      "No commerce, affiliate links, or checkout. Smart Buy is a utility assessment, not a shop.",
    ],
    nextStep:
      "Close the legal and device-testing blockers, then run a small pilot with real wardrobes and measure whether the recommendations reduce repeat-wear and unused garments.",
    verification: {
      reviewed: "12 December 2026",
      source:
        "github.com/Madhu-0205/stylesaathi at version 1.6.0 and the live web build",
      caveat:
        "Claims are limited to implemented source. Planned or flag-gated work is called out separately.",
    },
    recruiterSummary: {
      problem:
        "Most styling apps assume Western capsules and a shopping budget. Indian users need outfits built from the clothes they own, across ethnic, Indo-Western, and everyday Western contexts, with real constraints like weather, laundry, and occasion.",
      solution:
        "A local-first digital wardrobe and styling engine: capture garments, tag them, generate coordinated outfits for an occasion, plan around weather and wear history, and ask a multilingual stylist that works from owned pieces.",
      impact:
        "A working web build at version 1.6.0 with an Android Capacitor target, 7 wardrobe categories, 38 occasion types, 4 supported languages, and a zero-commerce Smart Buy boundary. Pre-commercial.",
      myRole:
        "Solo founder and lead engineer across product, wardrobe taxonomy, outfit engine, sync, and Android packaging.",
    },
    technicalDeepDive: {
      architecture:
        "React and Vite front end packaged with Capacitor for Android. Wardrobe images live in IndexedDB; metadata, preferences, wear events, and plans are persisted locally and mirrored through a typed sync queue with conflict resolvers. Supabase and a Hono/Cloudflare Worker provide optional authenticated sync. The deterministic outfit engine combines garment roles, occasion rules, weather context, laundry state, and wear history. A conversational layer routes natural-language requests through the same tools in English, Hinglish, Hindi, and Telugu. The Smart Buy boundary is enforced in the engine and tests: no merchant URLs, prices, or affiliate links.",
      keyDecisions: [
        {
          title: "Local-first, sync second",
          detail:
            "The wardrobe remains usable offline. A persistent mutation queue, retry policy, dead-letter handling, and per-entity conflict resolvers make cloud sync optional rather than the source of truth.",
        },
        {
          title: "Deterministic styling over generative try-on",
          detail:
            "Outfits are composed from owned items with inspectable rules. The flag-gated try-on preview is a separate on-device approximation, not the recommendation engine.",
        },
        {
          title: "Zero commerce by design",
          detail:
            "Smart Buy assesses utility and can advise against a purchase. The engine and tests reject affiliate links, merchant prices, and buy-now flows.",
        },
      ],
      challenges: [
        {
          title: "Offline and multi-device conflicts",
          solution:
            "Typed mutations, conflict resolvers, recovery states, and a dead-letter path prevent a failed sync from silently discarding wardrobe changes.",
        },
        {
          title: "Indian garment diversity",
          solution:
            "A structured ontology separates garment roles, textile crafts, regional catalogues, and occasion context instead of forcing saris and kurtas into Western categories.",
        },
        {
          title: "Photo privacy",
          solution:
            "Cutout and colour extraction run on device; server vision is optional and auth-gated. The API proxy returns 503 when unconfigured rather than pretending to work.",
        },
      ],
      metrics: [
        {
          label: "Wardrobe taxonomy",
          value: "7 top-level categories",
          source: "src/types.ts",
        },
        {
          label: "Occasion types",
          value: "38",
          source: "src/types.ts (Occasion union)",
        },
        {
          label: "Stylist languages",
          value: "English · Hinglish · Hindi · Telugu",
          source: "src/engine/saathi/languageNormalizer.ts",
        },
        {
          label: "Commerce links",
          value: "0 (test-enforced)",
          source: "Smart Buy and trend safety tests",
        },
      ],
    },
    story:
      "StyleSaathi started with a simple observation: the clothes are already there, but the combinations are not obvious. The product is not a shop and not a virtual fitting room. It is a wardrobe companion that helps someone in India get dressed for a puja, a college day, a wedding, or a trip using what they own — and tells them honestly when another purchase will not help.",
  },
  {
    slug: "ruchi",
    title: "RUCHI",
    tagline:
      "Personal Indian cooking assistant — turn what is already in your kitchen into exact-quantity, guided meals",
    category: "primary",
    coverArt: {
      src: "/assets/projects/ruchi.webp",
      alt: "Indian home-cooking ingredients, pantry jars, grocery list and a prepared dal dish",
      width: 1672,
      height: 941,
      caption:
        "Ingredients, pantry jars, and dal. The current build ships kitchen inventory and guided cooking; the grocery list and meal-plan icons in the artwork are conceptual.",
    },
    gallery: [
      {
        src: "/assets/projects/ruchi/home.webp",
        alt: "RUCHI home screen showing kitchen ingredients and a matched paneer egg bhurji",
        caption:
          "Kitchen-first home with matched dishes; nutrition and cost figures are app estimates.",
        kind: "screenshot",
        frame: "portrait",
        width: 768,
        height: 1024,
      },
    ],
    liveUrl: "https://ruchi-sage.vercel.app",
    githubUrl: "https://github.com/Madhu-0205/ruchi",
    role: "Solo founder & lead engineer",
    status: "Live build",
    timeline: "2025–Present",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Zustand",
      "Tailwind CSS",
      "Gemini",
      "Zod",
      "Supabase",
      "Capacitor",
    ],
    audience:
      "Indian households, beginner cooks, and budget- or protein-conscious people deciding what to cook from ingredients they already have.",
    workflow: [
      {
        title: "Add what is in the kitchen",
        detail:
          "Search or tap quick chips to build a kitchen inventory. Items carry pantry, fridge, or freezer storage plus optional expiry dates; soon-to-expire items are surfaced.",
      },
      {
        title: "Set the constraint",
        detail:
          "Choose a mood or goal, time limit, budget per meal, serving count, and diet. The matcher returns a short, ranked set of candidate dishes rather than an endless catalog.",
      },
      {
        title: "Scan a photo",
        detail:
          "An optional photo goes to a server route that calls Gemini 2.5 Flash, validates the JSON with Zod, and falls back to Flash-Lite on capacity errors. Ingredient names are normalized and capped before reaching the client.",
      },
      {
        title: "Scale exact quantities",
        detail:
          "Quantities scale with servings, with separate handling for spices and optional ingredients. The recipe data avoids vague instructions like “salt to taste”.",
      },
      {
        title: "Cook step by step",
        detail:
          "Cooking mode shows one step at a time with a timer, heat level, and a LOOK FOR visual cue. Contextual help explains how to tell when a step is done.",
      },
      {
        title: "Review estimates and savings",
        detail:
          "Nutrition and cost are computed from reference tables and shown as estimates. A delivery comparison estimates what the same meal would cost ordered in.",
      },
    ],
    contribution: [
      "Solo build: ingredient and recipe data model, matching engine, cooking-mode state machine, nutrition and cost estimators, AI scan route, account sync, and Android packaging.",
      "Designed the ingredient-first loop so the first screen starts from the kitchen rather than a recipe browse.",
      "Kept nutrition and cost explicitly as estimates, with the underlying reference tables and calculation in source.",
    ],
    limitations: [
      "No grocery list, grocery tracking, weekly meal planner, or expense ledger is implemented. The pantry is an in-app kitchen inventory.",
      "Nutrition and cost are estimates from rounded reference tables and metro price assumptions, not lab-verified or guaranteed values.",
      "Offline support is local state persistence, not offline recipe caching; the service worker intentionally does not cache the app shell.",
      "Photo analysis needs a configured Gemini key. Supabase features are optional and unconfigured builds fall back to local data.",
      "The live Android target exists, but no physical-device certification is claimed.",
    ],
    nextStep:
      "Replace the reference cost table with sourced, dated Indian market data and validate the savings comparison before presenting it as a reliable budget signal.",
    verification: {
      reviewed: "12 December 2026",
      source: "github.com/Madhu-0205/ruchi and the live build",
      caveat:
        "The recipe count and protein claim were corrected against the source: the dataset contains 163 recipes, and nutrition values are estimates.",
    },
    recruiterSummary: {
      problem:
        "Recipe databases answer “what could I cook?” but not “what can I cook right now with what I have?” They rarely scale quantities precisely, and they ignore nutrition, cost, and the delivery alternative.",
      solution:
        "An ingredient-first cooking assistant: build a kitchen inventory, choose a mood/time/budget, get a small set of matched dishes, scale exact quantities, cook with guided steps, and see nutrition and savings as estimates.",
      impact:
        "A live Next.js build with 163 recipes, a Gemini-powered photo scan with Zod validation and a Flash-Lite fallback, optional Supabase account sync, and an Android Capacitor target.",
      myRole:
        "Solo product and engineering build across data, matching, cooking UX, AI route, persistence, and packaging.",
    },
    technicalDeepDive: {
      architecture:
        "Next.js App Router with React and Zustand. The core matching, scaling, nutrition, and cost engines run on the client over a typed recipe and ingredient dataset. A server-only route holds the Gemini key, validates model output with Zod, retries transient failures, and falls back from Gemini 2.5 Flash to Flash-Lite. Supabase stores profiles, meal history, and streaks when configured; local state remains the default. Capacitor packages the Android target. A service worker supports notifications but deliberately does not cache the app for offline use.",
      keyDecisions: [
        {
          title: "Ingredient-first, not browse-first",
          detail:
            "The home screen starts with the kitchen and a small decision set. That removes the blank-page problem that recipe catalogs create.",
        },
        {
          title: "Server-only AI with strict validation",
          detail:
            "The Gemini key never reaches the client. Untrusted model output is trimmed, lowercased, deduplicated, capped, and parsed with Zod before use; transient failures retry and then fall back to a lighter model.",
        },
        {
          title: "Estimates stay labelled as estimates",
          detail:
            "Nutrition and cost are computed deterministically from reference tables, but the UI and source treat them as estimates rather than medical or financial facts.",
        },
        {
          title: "Local state with optional account sync",
          detail:
            "The core loop works without an account. Supabase adds durable profile, meal, and streak sync when configured, without making the app unusable when it is not.",
        },
      ],
      challenges: [
        {
          title: "Provider capacity errors",
          solution:
            "The route retries transient statuses inside the request budget, then falls back to Flash-Lite and returns stable error codes instead of raw provider text.",
        },
        {
          title: "Scaling without fake precision",
          solution:
            "Scalable and non-scalable ingredients are handled separately, and the interface presents rounded quantities and estimates rather than implying laboratory accuracy.",
        },
        {
          title: "Mobile cooking conditions",
          solution:
            "One-step-at-a-time cooking, timers, heat levels, and visual cues reduce the need to scroll or reinterpret a full recipe while cooking.",
        },
      ],
      metrics: [
        {
          label: "Recipe dataset",
          value: "163 recipes",
          source: "src/lib/data/recipes-*.ts",
        },
        {
          label: "Photo scan",
          value: "Gemini 2.5 Flash → Flash-Lite fallback",
          source: "src/app/api/analyze-ingredients/route.ts",
        },
        {
          label: "Validation",
          value: "Zod schema",
          source: "src/lib/ai/schemas.ts",
        },
        {
          label: "Account sync",
          value: "Supabase profiles · meals · streaks",
          source: "src/lib/auth/supabase-data.ts",
        },
      ],
    },
    story:
      "RUCHI began with the question that recipe sites do not answer: it is dinner time, this is what is in the kitchen, what can I actually cook? The product is deliberately small: a kitchen inventory, a handful of matched dishes, exact quantities, and a cooking mode that stays with you step by step. Cost and nutrition are useful estimates, not promises.",
  },
  {
    slug: "jobnest",
    title: "JobNest",
    tagline:
      "Hyperlocal gig discovery — map nearby work, filter by radius, and connect local workers with employers",
    category: "supporting",
    coverArt: {
      src: "/assets/projects/jobnest.webp",
      alt: "Concept illustration of an Indian neighborhood with proximity markers linking local shops and nearby opportunities",
      width: 1672,
      height: 941,
      caption:
        "Neighbourhood proximity markers linking people, shops, and local work. Not a product screenshot.",
    },
    gallery: [
      {
        src: "/assets/projects/jobnest/map-discovery.webp",
        alt: "JobNest landing page with a MapLibre neighbourhood map and radius controls",
        caption:
          "MapLibre discovery surface on the public V2 demo.",
        kind: "screenshot",
        frame: "landscape",
        width: 1440,
        height: 1000,
      },
    ],
    liveUrl: "https://job-nest-kappa-blush.vercel.app",
    githubUrl: "https://github.com/Madhu-0205/JobNest",
    role: "Solo developer",
    status: "Public demo · seeded data",
    timeline: "2025–Present",
    stack: ["Next.js", "React", "TypeScript", "MapLibre GL", "REST geospatial API"],
    audience:
      "Local workers and service providers looking for nearby gigs, plus households and small employers posting short-term work.",
    workflow: [
      {
        title: "Set a location",
        detail:
          "The map requests browser geolocation. If permission is denied, it falls back to a default city and offers a manual location search and retry control.",
      },
      {
        title: "Choose a radius",
        detail:
          "Radius chips switch between 500 m and 20 km. The selected radius is sent with latitude and longitude to the geospatial search endpoint.",
      },
      {
        title: "Browse nearby work or workers",
        detail:
          "The same endpoint returns nearby opportunities and nearby service providers, each with distance in metres, pay or experience data, and map coordinates.",
      },
      {
        title: "Register or sign in",
        detail:
          "Workers and employers have separate entry points. The public build exposes a registration call to action and a sign-in flow.",
      },
      {
        title: "Ask the assistant",
        detail:
          "A natural-language assistant input is present on the discovery surface. Its underlying model and scope were not independently verified.",
      },
    ],
    contribution: [
      "Built the public map-first discovery surface with MapLibre GL, geolocation fallback, manual location search, and radius controls.",
      "Implemented the client flow that queries a geospatial search endpoint for both opportunities and workers.",
      "Designed the worker/employer entry points and the bilingual, multi-language interface shell.",
    ],
    limitations: [
      "The public GitHub repository contains only placeholder README files, so the database, spatial query strategy, matching logic, and payment implementation cannot be verified.",
      "The geospatial endpoint returns seeded demo records (three opportunities and three workers at the time of review), not a live marketplace inventory.",
      "The product UI advertises escrow, trust scoring, and live telemetry; those claims were not verified in source and are not repeated as facts here.",
      "The “47 gigs” counter is product copy, not an independently audited market figure.",
      "No spatial-database or Leaflet claim is made; the reviewed build uses MapLibre GL and a REST geospatial endpoint.",
    ],
    nextStep:
      "Publish the actual source and schema, replace seeded records with real inventory, and verify the payout/escrow path before presenting it as production infrastructure.",
    verification: {
      reviewed: "12 December 2026",
      source:
        "Live V2 demo at job-nest-kappa-blush.vercel.app and the public repository",
      caveat:
        "Repository is README-only. Only client-observable geospatial behaviour is described.",
    },
    recruiterSummary: {
      problem:
        "Local, short-term work is hard to find and hard to fill. Workers do not know what is within walking or commuting distance, and small employers have no lightweight way to reach nearby help.",
      solution:
        "A map-first gig discovery surface with geolocation, manual location fallback, radius filters from 500 m to 20 km, and a geospatial search endpoint that returns nearby opportunities and service providers.",
      impact:
        "A public V2 demo with a working MapLibre discovery surface, distance-aware results, and worker/employer entry points. The data layer is still a seeded demo.",
      myRole:
        "Solo developer for the discovery interface, geolocation behaviour, radius filtering, and API integration.",
    },
    technicalDeepDive: {
      architecture:
        "Next.js client with MapLibre GL for the map and geolocation. The discovery surface calls a REST geospatial endpoint with latitude, longitude, search type (opportunities or workers), and maximum distance. Results include distance in metres and coordinates used to place map markers. The public repository does not contain the server implementation, so the storage engine and spatial query strategy remain unverified.",
      keyDecisions: [
        {
          title: "Map and radius as the primary control",
          detail:
            "Distance is the product's organising constraint. Radius chips and map markers make proximity legible without a long filter form.",
        },
        {
          title: "Graceful geolocation failure",
          detail:
            "Denied or unavailable location falls back to a default city, with a manual search and retry path instead of an empty map.",
        },
        {
          title: "One endpoint, two result types",
          detail:
            "The same geospatial search contract returns opportunities or workers, keeping the map and both discovery lists on one distance model.",
        },
      ],
      challenges: [
        {
          title: "Location permission is not guaranteed",
          solution:
            "The UI detects the denied state, explains the fallback city, and keeps manual search and retry available.",
        },
        {
          title: "Demo supply versus real inventory",
          solution:
            "The seeded API makes the spatial flow demonstrable, but the limitation is documented rather than presented as marketplace traction.",
        },
        {
          title: "Verifying the trust layer",
          solution:
            "Escrow and telemetry are advertised in the interface but were not found in the public source. The case study does not claim them as implemented.",
        },
      ],
      metrics: [
        {
          label: "Radius options",
          value: "500 m → 20 km",
          source: "Public discovery UI",
        },
        {
          label: "Languages in the selector",
          value: "11",
          source: "Public language menu",
        },
        {
          label: "Geospatial results reviewed",
          value: "3 demo opportunities + 3 demo workers",
          source: "/api/geospatial/search response, 12 Dec 2026",
        },
      ],
    },
    story:
      "JobNest started from a local mismatch: shops near campus needed a few hours of help, while students wanted work that fit around classes. The build put distance first — a map, a radius, and a short list of what is actually nearby. The public V2 demo proves that interaction; the backend and trust layer still need to be opened up and verified.",
  },
  {
    slug: "madhu-os",
    title: "MADHU//OS",
    tagline:
      "The original WebGL observatory — a creative-engineering lab preserved beside this editorial site",
    category: "supporting",
    coverArt: {
      src: "/assets/projects/madhu-os.webp",
      alt: "Concept illustration of an immersive geometric digital observatory with crimson lighting",
      width: 1672,
      height: 941,
      caption:
        "A crimson digital observatory. Not a screenshot of the WebGL scene.",
    },
    gallery: [
      {
        src: "/assets/projects/madhu-os/lab.webp",
        alt: "MADHU//OS lab route showing its static hero layer and navigation",
        caption:
          "Lab route at /lab — static hero layer captured in headless Chrome. The WebGL canvas requires a GPU-enabled browser.",
        kind: "screenshot",
        frame: "landscape",
        width: 1440,
        height: 1000,
      },
    ],
    liveUrl: undefined,
    githubUrl: "https://github.com/Madhu-0205/portfolio",
    role: "Solo designer & engineer",
    status: "Preserved lab experiment",
    timeline: "2024–Present",
    stack: [
      "Next.js",
      "React Three Fiber",
      "Three.js",
      "GSAP",
      "Lenis",
      "Zustand",
      "TypeScript",
    ],
    audience:
      "Recruiters, collaborators, and engineers who want to see the systems thinking behind the interface, not only a list of projects.",
    workflow: [
      {
        title: "Enter the editorial site",
        detail:
          "The default experience is server-rendered, readable HTML. Case studies, navigation, and contact work without JavaScript or WebGL.",
      },
      {
        title: "Open the lab deliberately",
        detail:
          "/lab lazy-loads the 3D scene only on that route. It is an opt-in experiment rather than the site's first load.",
      },
      {
        title: "Scroll the observatory",
        detail:
          "Scroll progress drives the camera and staged monuments through React Three Fiber, with DOM overlays carrying the narrative and controls.",
      },
      {
        title: "Fall back safely",
        detail:
          "Reduced-motion users get a static, fully readable lab page. The static hero also renders before the canvas hydrates.",
      },
    ],
    contribution: [
      "Built the original WebGL observatory and the editorial site that now wraps it.",
      "Kept all narrative, navigation, and case-study content in semantic DOM layers so the canvas remains progressive enhancement.",
      "Preserved the original experiment at /lab with an explicit reduced-motion fallback.",
    ],
    limitations: [
      "The headless lab capture shows the static hero layer; the live WebGL scene needs a GPU-enabled browser and was not captured as documentary evidence.",
      "The lab is an experiment, not a performance benchmark. No Lighthouse or frame-rate claim is attached to it here.",
      "The current editorial site is the primary experience; /lab is maintained as an archive of the original interaction.",
    ],
    nextStep:
      "Capture a GPU-rendered lab walkthrough with an explicit performance trace, so the experiment can be evaluated as an experience rather than a static screenshot.",
    verification: {
      reviewed: "12 December 2026",
      source: "This repository and the /lab route",
      caveat:
        "The WebGL canvas could not be captured in headless Chrome; the included image is the lab's static layer.",
    },
    recruiterSummary: {
      problem:
        "Most developer portfolios are flat grids. They show a list of technologies but not how the builder thinks about narrative, state, and interaction.",
      solution:
        "An opt-in 3D observatory that links scroll progress to a WebGL camera and staged monuments, while keeping every case study and control in accessible DOM layers.",
      impact:
        "The original experience is preserved at /lab, with a reduced-motion fallback and a separate editorial site that keeps the content readable without WebGL.",
      myRole:
        "Solo design and engineering across the WebGL scene, scroll timeline, state synchronization, and the editorial rebuild.",
    },
    technicalDeepDive: {
      architecture:
        "The current site is a Next.js App Router application with server-rendered content. The /lab route dynamically imports the React Three Fiber canvas, scroll provider, HUD, command menu, case-study drawer, and narrative overlays. Scroll progress updates a shared store; the 3D layer renders staged monuments while the DOM layer carries text and controls. Reduced-motion users bypass the canvas entirely and receive a static page.",
      keyDecisions: [
        {
          title: "DOM-first, canvas as enhancement",
          detail:
            "Every narrative and control remains semantic HTML. The 3D scene adds atmosphere without becoming the only way to read the work.",
        },
        {
          title: "Opt-in lab route",
          detail:
            "The heavy 3D code is isolated behind /lab and lazy-loaded, so the editorial site keeps a fast first view.",
        },
        {
          title: "Reduced motion is a first-class state",
          detail:
            "The lab checks prefers-reduced-motion and provides a complete static alternative instead of merely pausing an animation.",
        },
      ],
      challenges: [
        {
          title: "Heavy 3D on constrained devices",
          solution:
            "The lab is a separate lazy-loaded route, with a static hero and reduced-motion fallback so a weak GPU does not block the content.",
        },
        {
          title: "Narrative control versus free navigation",
          solution:
            "Scroll-linked stages keep the story legible; the command menu and drawer provide direct access without requiring free-flight navigation.",
        },
        {
          title: "Capturing the experiment honestly",
          solution:
            "The headless screenshot is labelled as the static layer. No claim is made that it represents the rendered WebGL scene.",
        },
      ],
      metrics: [
        {
          label: "Lab route",
          value: "/lab",
          source: "src/app/lab/page.tsx",
        },
        {
          label: "Reduced-motion fallback",
          value: "Implemented",
          source: "src/app/lab/LabClient.tsx",
        },
        {
          label: "3D loading",
          value: "Route-level dynamic import",
          source: "src/app/lab/LabClient.tsx",
        },
      ],
    },
    story:
      "MADHU//OS was an attempt to make a portfolio feel like a place rather than a page: a scroll-linked observatory where the camera moves through the work. The editorial rebuild keeps that experiment alive at /lab, but puts the writing, case studies, and navigation first. The 3D is allowed to be memorable without becoming a gate.",
  },
];

export type Projects = typeof projects;
