# PORTFOLIO REBUILD IMPLEMENTATION PLAN

## Executive Summary

Transform the existing MADHU//OS 3D WebGL portfolio into a premium, cinematic, editorial-style personal website focused on professional identity as **Software Engineer · Backend Developer · AI Product Builder**. Remove all academic content, use supplied photography assets, and create dedicated case-study routes for 6 projects.

---

## Phase 0: Discovery & Source-of-Truth Audit ✅ COMPLETED

### Asset Inventory Verified
- **Edited (5)**: hero-portrait.png, alternate-portrait.png, about-portrait.png, coding-workspace.png, sih-stylized-trophy.png
- **Originals (5)**: sih-2025-original.png, waterfront-portrait.png, outdoor-standing-portrait.png, natural-closeup-portrait.png, seated-casual-portrait.png
- **Reference (1)**: portfolio-design-reference.png

### Project Repository Audit

| Project | GitHub Repo | Live URL | Status | Notes |
|---------|-------------|----------|--------|-------|
| **CampusConnectCo** | Madhu-0205/campusconnect | https://www.campusconnectco.in | ⚠️ Repo not found (404) | Fallback data exists in API; may be private or different name |
| **Railway AI (SIH 2025)** | Madhu-0205/RAILGORITHM | None | ✅ Repo exists (Python) | SIH 2025 Grand Finale Runner-Up - use sih-2025-original.png |
| **StyleSaathi** | Madhu-0205/stylesaathi | https://stylesaathi.vercel.app | ✅ Repo + Live | Mobile-first personal stylist (TypeScript/React Native) |
| **RUCHI** | Madhu-0205/ruchi | https://ruchi-sage.vercel.app | ✅ Repo + Live | Ingredient-first cooking app (TypeScript/Next.js) |
| **JobNest** | Madhu-0205/JobNest | https://job-nest-kappa-blush.vercel.app | ✅ Repo + Live | Proximity gig index for students (TypeScript) |
| **MADHU//OS** | Madhu-0205/portfolio | (this repo) | ✅ Repo exists | Current 3D portfolio - preserve as /lab route |

### Key Corrections Needed
- Email: `madhuvalurouthu52@gmail.com` (not madhu.valurouthu@gmail.com)
- Remove `alumniOf: "Pragati Engineering College"` from structured data
- Remove all degree/CGPA/graduation year references
- Professional title: "Software Engineer · Backend Developer · AI Product Builder"

---

## Phase 1: Design System & Site Architecture (Week 1)

### 1.1 Design Tokens (`src/styles/variables.css` → rewrite)
```css
:root {
  /* Color System - Premium Crimson Editorial */
  --color-bg-primary: #080808;
  --color-bg-secondary: #0B090A;
  --color-bg-tertiary: #121010;
  --color-bg-elevated: #1A1717;
  
  --color-fg-primary: #FAFAFA;
  --color-fg-secondary: #D1D5DB;
  --color-fg-muted: #9CA3AF;
  --color-fg-subtle: #6B7280;
  
  --color-accent: #C7152B;           /* Crimson primary */
  --color-accent-hover: #E8243D;
  --color-accent-muted: rgba(199, 21, 43, 0.15);
  --color-accent-glow: rgba(199, 21, 43, 0.4);
  
  --color-border: #2A2626;
  --color-border-strong: #3D3636;
  
  /* Typography - Editorial Scale */
  --font-display: "Bebas Neue", "Oswald", sans-serif;  /* Condensed display */
  --font-body: "Geist", "Inter", system-ui, sans-serif;
  --font-mono: "Geist Mono", "JetBrains Mono", monospace;
  
  --fs-display-xl: clamp(3.5rem, 8vw, 7rem);
  --fs-display-lg: clamp(2.5rem, 5vw, 4.5rem);
  --fs-display-md: clamp(1.75rem, 3.5vw, 3rem);
  --fs-display-sm: clamp(1.25rem, 2.5vw, 2rem);
  --fs-heading-xl: clamp(2rem, 4vw, 3rem);
  --fs-heading-lg: clamp(1.5rem, 3vw, 2.25rem);
  --fs-heading-md: clamp(1.25rem, 2.5vw, 1.75rem);
  --fs-heading-sm: clamp(1rem, 2vw, 1.25rem);
  --fs-body-lg: 1.125rem;
  --fs-body: 1rem;
  --fs-body-sm: 0.875rem;
  --fs-meta: 0.75rem;
  --fs-caption: 0.6875rem;
  
  --line-tight: 1.05;
  --line-snug: 1.2;
  --line-normal: 1.5;
  --line-relaxed: 1.7;
  
  /* Spacing - 4px base */
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem;
  --space-4: 1rem;     --space-5: 1.25rem; --space-6: 1.5rem;
  --space-8: 2rem;     --space-10: 2.5rem; --space-12: 3rem;
  --space-16: 4rem;    --space-20: 5rem;   --space-24: 6rem;
  --space-32: 8rem;
  
  /* Motion */
  --duration-instant: 0ms;
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 400ms;
  --duration-slower: 600ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-expressive: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  
  /* Z-index */
  --z-bg: 0;
  --z-content: 10;
  --z-sticky: 50;
  --z-overlay: 100;
  --z-modal: 200;
  --z-toast: 300;
  
  /* Container */
  --container-narrow: 48rem;
  --container-standard: 64rem;
  --container-wide: 80rem;
  --container-full: 100%;
}
```

### 1.2 Font Setup (`src/app/layout.tsx`)
- Self-host licensed fonts in `public/fonts/`
- `Bebas Neue` (display headlines) - SIL OFL
- `Oswald` (display fallback) - SIL OFL
- `Geist` / `Inter` (body) - SIL OFL
- `Geist Mono` / `JetBrains Mono` (code/metadata) - SIL OFL
- Use `@font-face` with `font-display: swap`

### 1.3 Global Styles (`src/app/globals.css`)
- CSS reset optimized for editorial typography
- Focus-visible styles for keyboard accessibility
- Reduced-motion media query support
- Print stylesheet

### 1.4 Content Layer (`src/content/`)
```
src/content/
├── profile.ts          # Authoritative profile data
├── projects.ts         # All project definitions
├── navigation.ts       # Nav structure
└── metadata.ts         # SEO/Open Graph defaults
```

**profile.ts**:
```typescript
export const profile = {
  name: "Madhu Valurouthu",
  title: "Software Engineer · Backend Developer · AI Product Builder",
  email: "madhuvalurouthu52@gmail.com",
  location: "India",
  github: "https://github.com/Madhu-0205",
  linkedin: "https://linkedin.com/in/madhuvalurouthu",
  twitter: "https://x.com/madhuvalurouthu",
  summary: "I build AI-powered products and backend systems that solve real problems at scale. From railway traffic optimization at SIH 2025 to consumer apps serving thousands, I focus on clean architecture, measurable impact, and shipping.",
  pronouns: "He/Him",
  availability: "Open to senior backend/AI roles",
  // No academic fields
} as const;
```

**projects.ts** - 6 projects with full case-study data

---

## Phase 2: Core Layout & Navigation (Week 1-2)

### 2.1 Root Layout (`src/app/layout.tsx`)
- Update metadata (title, description, OG, Twitter)
- Remove academic `alumniOf` from JSON-LD Person schema
- Fix email to `madhuvalurouthu52@gmail.com`
- Add font preloads
- Global providers (Theme, ReducedMotion)

### 2.2 Navigation Component (`src/components/dom/Navigation.tsx`)
- Minimal: Logo/Name, Work, About, Lab (3D), Contact
- Desktop: horizontal, sticky
- Mobile: drawer with Lenis smooth scroll
- Active state indicator
- Cmd+K command menu integration

### 2.3 Command Menu (`src/components/dom/CmdMenu.tsx`)
- Retain existing Cmd+K functionality
- Update to new project routes
- Keyboard navigation (↑/↓, Enter, Esc)
- Search across projects, sections, external links

### 2.4 Footer
- Minimal: Copyright, email link, GitHub, LinkedIn
- No academic references

---

## Phase 3: Home Page — Editorial Hero (Week 2)

### 3.1 Hero Section (`src/app/page.tsx`)
```
┌─────────────────────────────────────────────────────┐
│  [Nav]                                              │
├─────────────────────────────────────────────────────┤
│                                                     │
│    MADHU VALUROUTHU                                 │
│    Software Engineer · Backend Developer            │
│    · AI Product Builder                             │
│                                                     │
│    [Portrait: hero-portrait.png]                    │
│                                                     │
│    "I build AI-powered products and backend         │
│     systems that solve real problems at scale."     │
│                                                     │
│    [View Work]  [Get in Touch]                      │
│                                                     │
│    ↓ Scroll indicator                               │
│                                                     │
└─────────────────────────────────────────────────────┘
```

- Split layout: Text left, portrait right (desktop)
- Stacked on mobile: portrait above text
- `hero-portrait.png` as hero image
- Subtle entrance animation (fade + slide up, respects reduced-motion)
- No 3D canvas on home page

### 3.2 Featured Projects Strip
- 4 primary projects as editorial cards
- Hover: crimson accent border, image reveal
- Link to `/work/[slug]`

### 3.3 About Preview
- `about-portrait.png` 
- 2-3 sentence teaser → link to `/about`

### 3.4 SIH 2025 Highlight
- `sih-stylized-trophy.png` + `sih-2025-original.png`
- "Grand Finale Runner-Up — Railway AI Decision Support"
- Link to `/work/railway-ai`

---

## Phase 4: Work Index & Case Studies (Week 2-3)

### 4.1 Work Index (`src/app/work/page.tsx`)
- Editorial grid of all 6 projects
- Filter: Primary / Supporting
- Each card: thumbnail, title, one-liner, tech stack tags, outcome metric
- No fabricated metrics — only real, verifiable data

### 4.2 Case Study Route (`src/app/work/[slug]/page.tsx`)
**Template structure per project**:
```
┌─────────────────────────────────────────────────────┐
│  [Nav]                                              │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ← Back to Work          [GitHub] [Live Demo]       │
│                                                     │
│  PROJECT TITLE                                      │
│  One-sentence elevator pitch                        │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │  HERO IMAGE / PRODUCT SCREENSHOT            │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  ┌─────────────┐  ┌─────────────────────────────┐  │
│  │ RECRUITER   │  │ TECHNICAL DEEP DIVE         │  │
│  │ SUMMARY     │  │                             │  │
│  │ • Problem   │  │ • Architecture              │  │
│  │ • Solution  │  │ • Key Technical Decisions   │  │
│  │ • Impact    │  │ • Challenges & Solutions    │  │
│  │ • Role      │  │ • Performance/Security      │  │
│  │ • Stack     │  │ • Testing/Observability     │  │
│  └─────────────┘  └─────────────────────────────┘  │
│                                                     │
│  [← Prev Project]          [Next Project →]        │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### 4.3 Project Data Structure
```typescript
interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: "primary" | "supporting";
  thumbnail: string;           // From assets or generated
  heroImage: string;           // Case study hero
  gallery: string[];           // Additional images
  liveUrl?: string;
  githubUrl: string;
  role: "Solo Founder" | "Lead Engineer" | "Core Contributor";
  timeline: string;            // e.g., "2024–Present"
  stack: string[];             // Real tech only
  
  // Recruiter Summary (3-5 bullets, plain language)
  recruiterSummary: {
    problem: string;
    solution: string;
    impact: string;            // Verifiable only
    myRole: string;
  };
  
  // Technical Deep Dive (structured, detailed)
  technicalDeepDive: {
    architecture: string;
    keyDecisions: Array<{ title: string; detail: string }>;
    challenges: Array<{ title: string; solution: string }>;
    metrics?: Array<{ label: string; value: string; source: string }>;
  };
  
  // Narrative (optional, from STORY_BIBLE.md)
  story?: string;
}
```

### 4.4 Individual Projects Data

| Slug | Title | Category | Key Assets |
|------|-------|----------|------------|
| `campusconnectco` | CampusConnectCo | Primary | coding-workspace.png |
| `railway-ai` | Railway AI (SIH 2025) | Primary | sih-stylized-trophy.png, sih-2025-original.png |
| `stylesaathi` | StyleSaathi | Primary | (app screenshots needed) |
| `ruchi` | RUCHI | Primary | (app screenshots needed) |
| `jobnest` | JobNest | Supporting | (app screenshots needed) |
| `madhu-os` | MADHU//OS | Supporting | (3D canvas screenshots) |

---

## Phase 5: About Page (Week 3)

### 5.1 Route: `src/app/about/page.tsx`
```
┌─────────────────────────────────────────────────────┐
│  [Nav]                                              │
├─────────────────────────────────────────────────────┤
│                                                     │
│  [about-portrait.png]        ABOUT                  │
│                                                     │
│  Software Engineer · Backend Developer              │
│  · AI Product Builder                               │
│                                                     │
│  [3-4 paragraph narrative from STORY_BIBLE.md]     │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │  EXPERTISE                                  │   │
│  │  Backend Systems    ████████████░░░░  80%   │   │
│  │  AI/ML Integration  ██████████░░░░░░  70%   │   │
│  │  Product Strategy   ████████████░░░░  75%   │   │
│  │  DevOps/Cloud       ████████░░░░░░░░  60%   │   │
│  │  Frontend/React     ██████████░░░░░░  65%   │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │  TIMELINE                                   │   │
│  │  2025  │ SIH 2025 Grand Finale Runner-Up    │   │
│  │  2024  │ StyleSaathi launched on Vercel      │   │
│  │  2023  │ RUCHI v1 shipped                     │   │
│  │  2022  │ JobNest → CampusConnect evolution    │   │
│  │  2021  │ First production backend             │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  [Download Résumé]  [Email Me]                      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

- `about-portrait.png` as hero image
- Narrative from STORY_BIBLE.md (JobNest, StyleSaathi, RUCHI chapters)
- Skills as visual bars (honest self-assessment)
- Timeline of key milestones (no academic dates)
- Optional résumé PDF download (if available)

---

## Phase 6: Lab Route — Preserved 3D Experience (Week 3-4)

### 6.1 Route: `src/app/lab/page.tsx`
- Move existing 3D experience to `/lab`
- Lazy-load: `dynamic(() => import('@/components/canvas/CanvasWrapper'), { ssr: false })`
- Loading state with `INITIALIZING_WEBGL_SYSTEM...`
- Reduced-motion fallback: static hero image (`coding-workspace.png`)
- Add "Return to Portfolio" link
- Preserve all existing 3D functionality:
  - Scroll-linked camera choreography
  - Repository satellites
  - Narrative overlay
  - Command menu (Cmd+K)
  - Case study drawer
  - HQ Ledger
  - Constellations
  - Atmosphere/Post-processing

### 6.2 Implementation Notes
- Copy current `page.tsx` → `src/app/lab/page.tsx`
- Update imports to work from `/lab` route
- Keep existing Zustand store (works across routes)
- Ensure `CanvasWrapper` still loads correctly
- Add meta tag: `<meta name="robots" content="noindex">` (optional)

---

## Phase 7: Contact & Polish (Week 4)

### 7.1 Contact Page (`src/app/contact/page.tsx`)
- Minimal form: Name, Email, Message → Formspree/EmailJS
- Direct email link: `mailto:madhuvalurouthu52@gmail.com`
- Links: GitHub, LinkedIn, Twitter/X
- `alternate-portrait.png` or `waterfront-portrait.png`

### 7.2 404 Page (`src/app/not-found.tsx`)
- Editorial style, consistent with design system
- "Page not found" + search/link back

### 7.3 Open Graph Image (`src/app/opengraph-image.tsx`)
- Dynamic OG image with name, title, crimson accent
- Uses self-hosted fonts

---

## Phase 8: Quality Gates & Launch Prep (Week 4-5)

### 8.1 Accessibility Audit
- [ ] Semantic HTML5 throughout
- [ ] Focus order & visible focus states
- [ ] ARIA labels on interactive elements
- [ ] Color contrast (WCAG AA minimum)
- [ ] Reduced-motion respected everywhere
- [ ] Alt text on all images
- [ ] Keyboard navigation for all interactive elements
- [ ] Screen reader testing (NVDA/VoiceOver)

### 8.2 Performance Budget
- [ ] Home page LCP < 2.5s
- [ ] CLs < 0.1
- [ ] TBT < 200ms
- [ ] Images: WebP/AVIF, proper sizes, lazy loading
- [ ] Fonts: preload, font-display: swap, subset
- [ ] JS bundles: code-split by route
- [ ] 3D `/lab` route: opt-in, not on main thread

### 8.3 SEO & Structured Data
- [ ] JSON-LD Person (no alumniOf)
- [ ] JSON-LD WebSite
- [ ] JSON-LD Project for each case study
- [ ] Sitemap.xml generation
- [ ] robots.txt
- [ ] Canonical URLs
- [ ] Meta descriptions on all pages

### 8.4 Cross-browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Android

### 8.5 Content Verification
- [ ] No academic references anywhere
- [ ] Correct email: `madhuvalurouthu52@gmail.com`
- [ ] All project links work (GitHub + Live)
- [ ] All images load from `assets/edited/` or `assets/originals/`
- [ ] No placeholder content remains
- [ ] No fabricated metrics

### 8.6 Build & Typecheck
```bash
npm run build      # Must pass
npm run typecheck  # Must pass (if script exists)
npm run lint       # Must pass (if script exists)
```

---

## File Structure After Rebuild

```
src/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata
│   ├── globals.css             # Global styles, design tokens
│   ├── page.tsx                # Home page (editorial hero)
│   ├── not-found.tsx           # 404 page
│   ├── opengraph-image.tsx     # Dynamic OG image
│   ├── work/
│   │   ├── page.tsx            # Work index
│   │   └── [slug]/
│   │       └── page.tsx        # Case study template
│   ├── about/
│   │   └── page.tsx            # About page
│   ├── lab/
│   │   └── page.tsx            # 3D experience (preserved)
│   ├── contact/
│   │   └── page.tsx            # Contact page
│   └── api/
│       └── github/
│           └── route.ts        # GitHub API (keep existing)
├── components/
│   ├── canvas/                 # 3D components (preserved)
│   │   ├── Scene.tsx
│   │   ├── CanvasWrapper.tsx
│   │   ├── Camera.tsx
│   │   ├── Experience.tsx
│   │   ├── Atmosphere.tsx
│   │   ├── Constellations.tsx
│   │   └── Stage/...
│   ├── dom/                    # DOM components
│   │   ├── Navigation.tsx
│   │   ├── CmdMenu.tsx
│   │   ├── CaseStudyDrawer.tsx  # Update for new data
│   │   ├── NarrativeOverlay.tsx
│   │   ├── AccessibilityHelper.tsx
│   │   └── UI/                 # New: Button, Card, Link, etc.
│   └── layout/                 # New: Header, Footer, Container
├── content/                    # NEW: Source of truth
│   ├── profile.ts
│   ├── projects.ts
│   ├── navigation.ts
│   └── metadata.ts
├── state/
│   └── usePortfolioStore.ts    # Keep (works for /lab)
├── styles/
│   └── variables.css           # Rewritten design tokens
├── lib/                        # NEW: Utilities
│   ├── utils.ts
│   ├── fonts.ts
│   └── motion.ts
└── types/                      # NEW: TypeScript types
    ├── project.ts
    └── profile.ts
```

---

## Asset Migration

```
public/
├── assets/
│   ├── edited/
│   │   ├── hero-portrait.png
│   │   ├── alternate-portrait.png
│   │   ├── about-portrait.png
│   │   ├── coding-workspace.png
│   │   └── sih-stylized-trophy.png
│   └── originals/
│       ├── sih-2025-original.png
│       ├── waterfront-portrait.png
│       ├── outdoor-standing-portrait.png
│       ├── natural-closeup-portrait.png
│       └── seated-casual-portrait.png
└── fonts/
    ├── bebas-neue/
    ├── oswald/
    ├── geist/
    ├── inter/
    ├── geist-mono/
    └── jetbrains-mono/
```

Copy from `Madhu_Portfolio_OpenCode_Kit/assets/` → `public/assets/`
Download and self-host fonts in `public/fonts/`

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| CampusConnectCo repo inaccessible | Use fallback data from API; note as "Private repo" in case study |
| Missing app screenshots for StyleSaathi/RUCHI/JobNest | Use `coding-workspace.png` as placeholder; document need for real screenshots |
| 3D experience breaks on route move | Test `/lab` thoroughly; keep original `page.tsx` as backup |
| Font licensing issues | Use SIL OFL fonts only (Bebas Neue, Oswald, Geist, Inter, JetBrains Mono) |
| Performance regression | Measure baseline first; budget per phase |
| Academic content missed in audit | Full grep for "Pragati", "CGPA", "degree", "college", "student", "graduat" |

---

## Commands Reference

```bash
# Development
npm run dev

# Build & Typecheck
npm run build
# npm run typecheck  (add if missing)
# npm run lint       (add if missing)

# Asset optimization (run once)
# npx @next/image-optimizer or manual sharp/cli

# Font download (manual - use fontsource or download OFL fonts)
# Place in public/fonts/

# Deploy preview
# vercel --prod (when ready)
```

---

## Definition of Done

- [ ] All 6 case study pages render with real data
- [ ] Home page: editorial hero + featured projects + about preview + SIH highlight
- [ ] About page: narrative, skills, timeline, contact
- [ ] Work index: filterable grid of 6 projects
- [ ] `/lab` route: full 3D experience works, lazy-loaded
- [ ] Navigation + Cmd+K work across all routes
- [ ] Zero academic references in codebase
- [ ] Correct email everywhere
- [ ] Build passes, typecheck passes, lint passes
- [ ] Accessibility audit passes (WCAG AA)
- [ ] Performance budget met
- [ ] Cross-browser tested
- [ ] All images optimized and served from `public/assets/`
- [ ] Fonts self-hosted with `font-display: swap`
- [ ] Structured data valid (Google Rich Results Test)
- [ ] Sitemap.xml generated
- [ ] Ready for production deploy