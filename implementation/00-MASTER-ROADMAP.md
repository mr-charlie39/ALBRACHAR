# 00 — ALBRACHAR.DEV Master Implementation Roadmap

> **Document Purpose:** Master execution index for building the official **ALBRACHAR.DEV** corporate website using the **Loop Engineering Method** and **UI/UX Pro Max** standards.
> **Location:** `d:\Charlie.dev\implementation\`
> **Headquarters:** Gujrat, Punjab, Pakistan
> **Founders:** Muhammad Ali Abid (Founder & CEO), Affan Tahir (Co-Founder), Muhammad Abdullah (Co-Founder)

---

## 1. The Loop Engineering Method (Mandatory for Every File)

Every `.md` file in this suite is structured as a closed-loop engineering unit. **Never skip a phase or move to the next `.md` file until the current Exit Gate passes.**

```text
  ┌──────────┐     ┌───────────┐     ┌───────────┐     ┌───────────┐
  │  1. PLAN │ ──▶ │ 2. BUILD  │ ──▶ │ 3. CHECK  │ ──▶ │ 4. SOLVE  │
  └──────────┘     └───────────┘     └───────────┘     └─────┬─────┘
        ▲                                                    │
        └────────────── Repeat until Exit Gate 100% ◀────────┘
```

1. **PLAN:** Read the file's objectives, dependencies, and exact file paths.
2. **BUILD:** Implement the code, schema, or UI components strictly following the spec.
3. **CHECK:** Run the verification commands (`tsc --noEmit`, `npm run lint`, `npm run build`, Prisma checks, Playwright/browser visual & keyboard checks).
4. **SOLVE:** Fix every TypeScript error, layout shift, contrast issue, hydration warning, or broken link immediately.
5. **EXIT GATE:** Confirm all checklist items are `[x]` before opening the next `.md` file.

---

## 2. Brand Theme Reconciliation (Logo-First Palette)

Your existing 4K brand assets (`brand-presentation.html`, `svg/`, `png/`) define the core identity:
- **Midnight Navy:** `#101827` (Brand surface & dark cards)
- **Electric Blue:** `#2563EB` (Brand primary) / `#3B82F6` (Interactive dark-mode primary)
- **Warm Orange / Amber:** `#F59E0B` (Strategic highlight & emphasis)
- **Pure White:** `#FFFFFF`

To pair this with the **dark-first** engineering agency spec (`ALBRACHAR_website_design_and_animation_spec.md`), we unify both into a cohesive **Midnight Navy / Obsidian** design system:

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--color-bg` | `#090D14` | Deep Obsidian main canvas |
| `--color-bg-soft` | `#101827` | Midnight Navy alternate sections (matches logo SVG background) |
| `--color-surface` | `#151F2C` | Elevated cards, panels, mega-menu |
| `--color-surface-raised` | `#1B2938` | Hover & active interactive surfaces |
| `--color-primary` | `#2563EB` | Brand Electric Blue buttons & active borders |
| `--color-primary-bright` | `#3B82F6` | Text links & focus rings on dark surfaces (WCAG AA contrast) |
| `--color-accent` | `#F59E0B` | Warm Amber badges, status highlights, key metrics |
| `--color-text` | `#F5F7FA` | Primary crisp off-white typography |
| `--color-muted` | `#A6B1BF` | Secondary body & metadata |
| `--color-border` | `rgba(210, 225, 240, 0.14)` | Crisp 1px technical borders |

---

## 3. Existing Local Asset Inventory (`d:\Charlie.dev`)

All brand logos and founder portraits already exist in the workspace and must be copied into `public/` during Step `01`:

### Founder Portraits (`d:\Charlie.dev\Assets\`)
- `Assets/Muhammad Ali Abid.png` → `public/team/muhammad-ali-abid.png`
- `Assets/Affan tahir.jpeg` → `public/team/affan-tahir.jpg`
- `Assets/Muhammad Abdullah.jpeg` → `public/team/muhammad-abdullah.jpg`

### Vector Brand Logos (`d:\Charlie.dev\svg\`)
- `svg/albrachar-logo-horizontal-dark-transparent.svg` → Header & Footer dark-mode horizontal lockup
- `svg/albrachar-logo-horizontal-light.svg` → Light-surface / print lockup
- `svg/albrachar-monogram-dark.svg` & `svg/albrachar-monogram-mono-white.svg` → Compact mobile/watermark marks
- `svg/albrachar-linkedin-avatar.svg` → Social avatar

### 4K Raster & Meta Assets (`d:\Charlie.dev\png\`)
- `png/albrachar-favicon-32.png` → Browser favicon
- `png/albrachar-app-icon-512.png` → Web manifest / Apple touch icon
- `png/albrachar-brand-sheet-4k.png` / `png/albrachar-linkedin-banner-company-4k.png` → Open Graph (`og:image`) social preview

---

## 4. Technology Stack

| Layer | Choice | Purpose |
| :--- | :--- | :--- |
| Framework | Next.js (App Router) + TypeScript | SSR/SSG, SEO metadata, API routes |
| Styling & UI | Tailwind CSS + shadcn/ui + Lucide React | Tokenized UI & accessible primitives |
| Database | PostgreSQL (`db.prisma.io`) + Prisma ORM | Projects, Services, Team, Blog, Contact leads |
| Smooth Scroll | Lenis | Desktop smooth scrolling with reduced-motion bypass |
| Carousels | Embla Carousel (or Swiper) | Engineering highlights & project media galleries |
| Forms & Validation | React Hook Form + Zod | Type-safe client + server contact form validation |
| Motion | Motion for React + GSAP (ScrollTrigger) | Non-overlapping purposeful motion |

---

## 5. Step-by-Step Implementation Files

| Step | File | Scope |
| :--- | :--- | :--- |
| `01` | [01-PROJECT-BOOTSTRAP-AND-ENV.md](./01-PROJECT-BOOTSTRAP-AND-ENV.md) | Next.js init, dependencies, `.env` security, asset migration |
| `02` | [02-DESIGN-SYSTEM-AND-THEME.md](./02-DESIGN-SYSTEM-AND-THEME.md) | CSS tokens, typography (`Space Grotesk`, `Inter`, `JetBrains Mono`), reduced-motion |
| `03` | [03-DATABASE-PRISMA-POSTGRES.md](./03-DATABASE-PRISMA-POSTGRES.md) | Prisma schema, PostgreSQL connection, full seed script (11 projects, 6 blogs, 12 services, 3 founders) |
| `04` | [04-NAVIGATION-HEADER-FOOTER-LENIS.md](./04-NAVIGATION-HEADER-FOOTER-LENIS.md) | Sticky morphing header, Services mega-menu, mobile drawer, Lenis provider, Footer |
| `05` | [05-HOMEPAGE-HERO-AND-SERVICES.md](./05-HOMEPAGE-HERO-AND-SERVICES.md) | Hero + Engineering Canvas visual, 4 Flagship Pillars + 12 Core Services grid |
| `06` | [06-HOMEPAGE-WORK-PROCESS-AND-TECH.md](./06-HOMEPAGE-WORK-PROCESS-AND-TECH.md) | Featured Work, Why ALBRACHAR, 6-step Process Timeline (GSAP), Industries, Tech Ecosystem |
| `07` | [07-HOMEPAGE-LEADERSHIP-INSIGHTS-FAQ-CTA.md](./07-HOMEPAGE-LEADERSHIP-INSIGHTS-FAQ-CTA.md) | Leadership preview, Embla Engineering Highlights carousel, Insights preview, FAQ, Final CTA |
| `08` | [08-ABOUT-AND-LEADERSHIP-PAGES.md](./08-ABOUT-AND-LEADERSHIP-PAGES.md) | `/about` page with full founder bios, academic & industry credentials, company mission |
| `09` | [09-SERVICES-PAGES-AND-TEMPLATES.md](./09-SERVICES-PAGES-AND-TEMPLATES.md) | `/services` overview & `/services/[slug]` for all 12 core services |
| `10` | [10-PORTFOLIO-AND-CASE-STUDIES.md](./10-PORTFOLIO-AND-CASE-STUDIES.md) | `/work` filterable grid & `/work/[slug]` for all 11 projects with strict accuracy badges |
| `11` | [11-INSIGHTS-BLOG-SYSTEM.md](./11-INSIGHTS-BLOG-SYSTEM.md) | `/insights` & `/insights/[slug]` with TOC, reading time, 6 full articles + 20 topic roadmap |
| `12` | [12-CONTACT-FORM-ZOD-RHF-API.md](./12-CONTACT-FORM-ZOD-RHF-API.md) | `/contact` (React Hook Form + Zod + Prisma API), honeypot spam protection, `/privacy` & `/terms` |
| `13` | [13-MOTION-QA-SEO-AND-LAUNCH.md](./13-MOTION-QA-SEO-AND-LAUNCH.md) | WCAG AA audit, reduced-motion QA, `sitemap.ts`, `robots.ts`, JSON-LD, Core Web Vitals & launch |

---

## 6. Action Items Needed From You (Founder Confirmation Checklist)

Before publishing to production, please provide or confirm these items (placeholder/safe defaults are used until confirmed):

1. **Official Company Email & Domain:** Confirm `contact@albrachar.dev` (or your preferred inbox) and final domain (`albrachar.dev`).
2. **Social & GitHub Links:** Official LinkedIn Company Page URL, GitHub organization URL, and founder LinkedIn/GitHub URLs.
3. **Project Screenshots:** Live screenshots for **Ghost AI** (`https://ghost-ai-design.vercel.app/`), **Task Manager** (`https://mr-charlie39.github.io/Task-Manager`), and UI mockups/architecture diagrams for the remaining 9 concepts/prototypes.
4. **Contact Notification Email Service:** Decide if `/api/contact` should also send an email alert (e.g., via Resend/SMTP) in addition to saving leads in PostgreSQL.
5. **Security Note on Database Credentials:** Never commit `.env` with your `db.prisma.io` connection string to GitHub. Rotate the database password if it was ever shared in a public log.
6. **Legal Review:** Review the `/privacy` and `/terms` templates before launch.
