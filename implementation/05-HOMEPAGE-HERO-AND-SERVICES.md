# 05 — Homepage: Hero Engineering Canvas & 12 Core Services

> **Loop Goal:** Build the high-impact Hero section with the custom interactive Engineering Canvas visual, and the Core Services showcase highlighting the 4 flagship pillars alongside all 12 ALBRACHAR services.

---

## 1. PLAN

### Homepage Narrative Position
1. **Hero:** Immediate clarity on who ALBRACHAR.DEV is, what we build, and primary conversion CTA (`Start a Project`).
2. **Services Showcase:** Highlight the **4 Flagship Pillars** (Software & Web Development, AI Solutions & Automation, Enterprise Business Solutions, Digital Marketing & Growth) plus an interactive switcher/grid exposing all **12 Core Services** with links to `/services/[slug]`.

### Components to Create
- `src/components/home/HeroSection.tsx`
- `src/components/home/EngineeringCanvas.tsx`
- `src/components/home/ServicesShowcase.tsx`

---

## 2. BUILD

### Step 2.1 — Hero Section (`src/components/home/HeroSection.tsx`)
- **Eyebrow (JetBrains Mono):** `SOFTWARE ENGINEERING • AI • DIGITAL SOLUTIONS`
- **H1 (`clamp(2.8rem, 6vw, 5.5rem)`):** `Build smarter.` / `Engineer what's next.`
- **Supporting Copy:** *"We design and build software, AI-powered systems, and digital experiences that help ambitious organizations move forward."*
- **CTAs:**
  - Primary: `Start a Project` (`/contact`) — Electric Blue `#2563EB`
  - Secondary: `Explore Our Capabilities` (`#services`) — Bordered Midnight Navy
- **Motion (Motion for React):**
  - Staggered fade-up (`80–100ms` interval, `600–800ms` total, easing `[0.16, 1, 0.3, 1]`).
  - Immediate static render if `prefers-reduced-motion` is enabled.

### Step 2.2 — Interactive Engineering Canvas (`src/components/home/EngineeringCanvas.tsx`)
Instead of generic stock imagery or fake client dashboards, build a composed architectural system diagram styled in `#101827` & `#151F2C` with crisp `1px` borders:
- **4 Interactive Nodes:** `Software & Web`, `AI & RAG Agents`, `Enterprise ERP/CRM`, `Cloud & Growth`.
- **Connecting SVG paths** that animate subtly on mount.
- Clicking or focusing a node highlights its capability summary and tech tags (`Next.js`, `Spring Boot`, `PostgreSQL`, `Gemini / RAG`, `Docker`).
- Clearly labeled `CONCEPTUAL ARCHITECTURE VIEW` in subtle monospace micro-type to comply with spec Section 4.2 (no fake shipped metrics).

### Step 2.3 — 4 Flagship Pillars + 12 Core Services (`src/components/home/ServicesShowcase.tsx`)
Fetch services from Prisma (`Service` ordered by `sortOrder`) and pass to client component:
1. **Top Tier — 4 Flagship Service Chapters (Desktop 2-col interactive switcher / Mobile Accordion):**
   - `Software & Web Development`
   - `AI Solutions & Automation`
   - `Enterprise Business Solutions`
   - `Digital Marketing & Growth`
   - Clicking a pillar cross-fades the right-hand detail panel (outcome, deliverables, related technologies, `Explore service →` link).
2. **Complete 12-Service Directory Grid below:**
   1. Website & Web Application Development
   2. Mobile App Development
   3. AI Solutions & AI Agent Development
   4. Business Process Automation
   5. ERP & CRM Development
   6. UI/UX & Product Design
   7. Cloud Solutions & DevOps
   8. Search Engine Optimization (SEO)
   9. Digital Marketing & Social Media Management
   10. B2B Lead Generation & Sales Automation
   11. Branding & Graphic Design
   12. Video Editing & Motion Graphics
- **Card Hover Rules:** `translateY(-4px)`, border brightens to `rgba(59, 130, 246, 0.45)`, icon shifts subtly. No 3D flips.

---

## 3. CHECK

1. Verify Hero H1 + CTA are visible above the fold on `1440×900` and `390×844` (mobile) without the Engineering Canvas pushing the CTA off-screen.
2. Verify all 12 services render and link to `/services/[slug]`.
3. Test keyboard navigation (`Tab` + `Enter`) on the 4 Flagship Pillar tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`).

---

## 4. SOLVE

- **Mobile Hero Overflow:** Hide or compact the Engineering Canvas below the primary CTAs on `< 768px` so the user reaches the headline and buttons immediately.
- **Overlapping Motion Libraries:** Use only `motion/react` in Hero & Services—do NOT attach GSAP here.

---

## 5. EXIT GATE

- [ ] Hero renders with crisp typography, accessible CTAs, and interactive Engineering Canvas.
- [ ] All 4 Flagship Pillars and all 12 Core Services render from Prisma data.
- [ ] ARIA tab roles work with keyboard and screen readers.
