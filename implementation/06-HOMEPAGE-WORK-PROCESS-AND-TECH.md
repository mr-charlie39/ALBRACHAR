# 06 — Homepage: Featured Work, Process Timeline, Industries & Tech Ecosystem

> **Loop Goal:** Implement the middle homepage chapters: Featured Work preview, Why ALBRACHAR differentiators, the 6-step Process Timeline with GSAP ScrollTrigger line-draw, Industries served, and the Technology Ecosystem grid.

---

## 1. PLAN

### Components to Create
- `src/components/home/FeaturedWorkSection.tsx` — Highlights `Ghost AI` (large featured card with Live badge & link to `https://ghost-ai-design.vercel.app/`), plus `LeadHunt AI`, `ReliefLink`, and `Quillum AI`, with a CTA to `/work`.
- `src/components/home/WhyAlbracharSection.tsx` — Split layout: narrative on left, 4 engineering-led differentiators on right.
- `src/components/home/ProcessTimelineSection.tsx` — 6 steps (`Discover → Plan → Design → Build → Launch → Evolve`) using **GSAP + ScrollTrigger** for the progressive horizontal connector line on desktop (and clean vertical stack on mobile).
- `src/components/home/IndustriesSection.tsx` — Relevant industries with problem → solution pairing.
- `src/components/home/TechEcosystemSection.tsx` — Categorized grid of verified ALBRACHAR production technologies (no endless logo wall).

---

## 2. BUILD

### Step 2.1 — Featured Work (`src/components/home/FeaturedWorkSection.tsx`)
- Queries Prisma for `featured: true` projects (or top 4).
- **Strict Accuracy Rules:**
  - `Ghost AI` displays `LIVE` badge + verified stack (`Next.js`, `React Flow`, `Liveblocks`, `Prisma`, `Gemini AI`, `Trigger.dev`) + `View Case Study` (`/work/ghost-ai`) + `Live Preview` external link.
  - `LeadHunt AI`, `ReliefLink`, `Quillum AI` clearly display `CONCEPT` / `PROTOTYPE` badges so visitors know their exact stage.
- Subtle image mask reveal on viewport entry; no exaggerated parallax on mobile.

### Step 2.2 — Why ALBRACHAR (`src/components/home/WhyAlbracharSection.tsx`)
- Alternating `#101827` Midnight Navy surface.
- 4 grounded differentiators (zero fake superlatives):
  1. **Engineering-Led Problem Solving** — Architecture and data modeling come before UI polish.
  2. **Practical AI & Automation** — Focused on RAG, document intelligence, and measurable workflow gains.
  3. **Maintainable, Secure Systems** — RBAC, multi-tenant isolation, and clean TypeScript/Java backends.
  4. **End-to-End Ownership** — From discovery and UI/UX to cloud deployment and iteration.

### Step 2.3 — 6-Step Process Timeline (`src/components/home/ProcessTimelineSection.tsx`)
- Steps:
  1. **01 Discover** — Understand business goals, users, and technical constraints.
  2. **02 Plan** — Define scope, data models, architecture, and milestones.
  3. **03 Design** — Create user flows, design systems, and interactive prototypes.
  4. **04 Build** — Engineer frontend, backend, AI pipelines, and automated tests.
  5. **05 Launch** — Deploy to cloud infrastructure, monitor, and hand over cleanly.
  6. **06 Evolve** — Iterate based on real usage, feedback, and scaling needs.
- **GSAP ScrollTrigger (Desktop `>= 900px` only, disabled on `prefers-reduced-motion`):**
  - Use `gsap.context()` inside `useEffect` to animate the horizontal SVG/div progress line `scaleX: 0 → 1` as the section scrolls into view.
  - Cleanly revert context on unmount. Do NOT pin the section on mobile.

### Step 2.4 — Industries & Tech Ecosystem
- **Industries:** Startups & SaaS, Retail & E-Commerce, Healthcare, Manufacturing & Industrial, Education, Professional Services. Each card pairs a real operational bottleneck with an ALBRACHAR solution.
- **Technology Ecosystem:** Grouped cleanly into `Frontend` (`React`, `Next.js`, `TypeScript`, `Tailwind CSS`), `Backend` (`Java`, `Spring Boot`, `Node.js`, `Express.js`), `Mobile` (`Flutter`), `AI & Data` (`Google Gemini`, `RAG`, `pgvector`, `Vercel AI SDK`), `Databases` (`PostgreSQL`, `Prisma`, `MySQL`, `Supabase`), `Cloud & DevOps` (`Microsoft Azure`, `Docker`, `Vercel`, `GitHub CI/CD`).

---

## 3. CHECK

1. Scroll through Process Timeline on desktop (`1280px`) and verify the connector line draws smoothly once and doesn't jitter with Lenis.
2. Resize to `375px` mobile: verify Process Timeline stacks vertically with no horizontal overflow.
3. Verify Ghost AI external link opens in a new tab with `rel="noopener noreferrer"`.

---

## 4. SOLVE

- **GSAP + Lenis ScrollTrigger sync:** Ensure `ScrollTrigger.refresh()` runs after fonts/images settle, and `gsap.matchMedia()` restricts scroll-linked animations to `(min-width: 900px) and (prefers-reduced-motion: no-preference)`.

---

## 5. EXIT GATE

- [ ] Featured Work displays accurate status badges and links to `/work/[slug]`.
- [ ] GSAP ScrollTrigger timeline cleans up properly (`ctx.revert()`) with zero memory leaks.
- [ ] Industries and Tech Ecosystem grids pass responsive and contrast checks.
