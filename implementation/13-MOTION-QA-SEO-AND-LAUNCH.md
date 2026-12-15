# 13 — Motion Audit, Accessibility QA, SEO & Production Launch

> **Loop Goal:** Execute the final Loop Engineering verification pass across the entire ALBRACHAR.DEV website: Motion & Lenis audit, WCAG AA accessibility, dynamic SEO (`sitemap.ts`, `robots.ts`, JSON-LD, Open Graph), Core Web Vitals, and production deployment.

---

## 1. PLAN

### Final Verification Pillars
1. **Motion & Performance:** Zero overlapping animation libraries on the same element; `prefers-reduced-motion` works globally.
2. **Accessibility (WCAG AA):** Keyboard-only navigation, visible focus rings, semantic landmarks, meaningful `alt` text.
3. **SEO & Structured Data:** `src/app/sitemap.ts`, `src/app/robots.ts`, `Organization` JSON-LD, and Open Graph metadata using `/brand/albrachar-brand-sheet-4k.png`.
4. **Production Security & Build:** Zero exposed secrets, clean `npm run build`, Lighthouse / Core Web Vitals check.

---

## 2. BUILD

### Step 2.1 — Global Metadata & Open Graph (`src/app/layout.tsx`)
Configure root `metadata`:
- `metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://albrachar.dev")`
- Icons: `/brand/albrachar-favicon-32.png` and `/brand/albrachar-app-icon-512.png`
- `openGraph.images`: `[{ url: "/brand/albrachar-brand-sheet-4k.png", width: 3840, height: 2160, alt: "ALBRACHAR.DEV Brand Identity" }]`

### Step 2.2 — Dynamic Sitemap (`src/app/sitemap.ts`) & Robots (`src/app/robots.ts`)
- `sitemap.ts` queries Prisma for all `Service`, `Project`, and published `BlogPost` slugs alongside static routes (`/`, `/about`, `/services`, `/work`, `/insights`, `/contact`, `/privacy`, `/terms`).
- `robots.ts` allows `/` and disallows `/api/`, pointing `sitemap` to `${baseUrl}/sitemap.xml`.

### Step 2.3 — Organization JSON-LD (`src/components/seo/OrganizationSchema.tsx`)
Inject accurate `<script type="application/ld+json">` on the homepage:
- `@type: "Organization"`
- `name: "ALBRACHAR.DEV"`
- `founders`: Muhammad Ali Abid, Affan Tahir, Muhammad Abdullah
- `address`: Gujrat, Punjab, Pakistan
- `logo`: `/brand/albrachar-logo-dark-4k.png`

---

## 3. CHECK (Full Loop Audit)

Run every check below in order:

```powershell
# 1. TypeScript & Linting
npx tsc --noEmit
npm run lint

# 2. Production Build
npm run build

# 3. Start production server locally
npm run start
```

Manual & Browser Verification:
1. **Keyboard-Only Test:** Navigate Home → Services Mega-Menu → Work → Contact Form using only `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`.
2. **Reduced-Motion Test:** Enable `prefers-reduced-motion: reduce` in DevTools; reload `/`, `/work`, `/about` and verify all content is immediately readable and Lenis/GSAP transforms are disabled.
3. **Mobile Responsive Test (`375px` & `768px`):** Verify zero horizontal scrollbars (`document.documentElement.scrollWidth <= window.innerWidth`).
4. **SEO Check:** Open `/sitemap.xml` and `/robots.txt` in browser and verify all dynamic routes appear.
5. **Trust & Accuracy Check:** Confirm zero invented client logos, star ratings, testimonials, or unverified metrics exist anywhere.

---

## 4. SOLVE

- **Dynamic `sitemap.ts` failing at build time if DB unreachable:** Wrap Prisma calls in `try/catch` or mark `export const dynamic = "force-dynamic"` on `sitemap.ts` so builds succeed even if database connectivity fluctuates.
- **LCP > 2.5s:** Ensure Hero text renders without waiting for JS animation (`initial={false}` or fast `0.5s` reveal) and `priority` is set only on above-the-fold images.

---

## 5. FINAL LAUNCH EXIT GATE

- [ ] `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass with 0 errors.
- [ ] All 11 projects, 12 services, 6 blog posts, and 3 founders render from PostgreSQL (`db.prisma.io`).
- [ ] Contact form saves validated submissions to PostgreSQL.
- [ ] `/sitemap.xml`, `/robots.txt`, and Open Graph previews are live.
- [ ] Lighthouse targets met (Performance >= 90, Accessibility >= 95, Best Practices >= 95, SEO >= 95).
