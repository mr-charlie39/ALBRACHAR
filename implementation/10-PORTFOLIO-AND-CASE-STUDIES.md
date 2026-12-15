# 10 — Portfolio & Case Studies (`/work` & `/work/[slug]`)

> **Loop Goal:** Build the filterable `/work` portfolio page and `/work/[slug]` detail pages for all 11 projects, featuring an Embla Carousel gallery, strict status badges (`LIVE`, `PROTOTYPE`, `CONCEPT`, `EXPERIMENTAL`), and zero fabricated metrics.

---

## 1. PLAN

### Routes
- `src/app/work/page.tsx` — Portfolio page ("Selected Work. Real Engineering. New Possibilities.") with interactive category filter.
- `src/app/work/[slug]/page.tsx` — Individual project detail page for all 11 projects.

### Portfolio Categories (8 Filters)
`All Projects`, `Artificial Intelligence`, `Web Applications`, `Enterprise Solutions`, `Mobile Applications`, `Automation`, `Productivity Tools`, `Experimental Projects`.

### 11 Projects & Exact Status Rules
1. `ghost-ai` — **LIVE** (`https://ghost-ai-design.vercel.app/`)
2. `task-manager` — **LIVE** (`https://mr-charlie39.github.io/Task-Manager`)
3. `leadhunt-ai` — **CONCEPT**
4. `relieflink` — **CONCEPT**
5. `quillum-ai` — **CONCEPT**
6. `al-haq-cloth-house-erp` — **CONCEPT**
7. `pharmacy-management-system` — **CONCEPT**
8. `ai-document-intelligence` — **CONCEPT**
9. `campus-navigator` — **PROTOTYPE**
10. `slopmonster` — **EXPERIMENTAL**
11. `aeroreach` — **EXPERIMENTAL**

---

## 2. BUILD

### Step 2.1 — Filterable Portfolio Grid (`src/components/portfolio/PortfolioFilterGrid.tsx`)
- Client component receiving `projects` from Prisma.
- Interactive category filter pills with Motion `layoutId` active indicator (respecting `prefers-reduced-motion`).
- Each `ProjectCard` displays:
  - Cover visual (screenshot or clean architectural placeholder labeled clearly).
  - Status badge (`LIVE` in `#35C98A`, `PROTOTYPE` in `#3B82F6`, `CONCEPT`/`EXPERIMENTAL` in `#F59E0B`).
  - Category eyebrow + Project Title + 1–2 sentence summary.
  - Verified technology tags.
  - `Explore Project →` link.

### Step 2.2 — Project Detail Page (`src/app/work/[slug]/page.tsx`)
Implements the 11-section Case Study layout:
1. **Hero:** Title, Category, Status badge, short description, and Live Demo link (ONLY when `demoUrl` is non-null: Ghost AI & Task Manager).
2. **Project Overview:** What it is and who it serves.
3. **The Challenge:** Problem statement.
4. **Our Approach:** Engineering & architectural direction.
5. **Key Capabilities:** Interactive feature grid.
6. **Technology Stack:** Verified stack only (for concepts/experimental entries, label as `Proposed / Target Stack` so nothing is misrepresented).
7. **Product Gallery (`src/components/portfolio/ProjectGallery.tsx`):** Embla Carousel with Prev/Next buttons, keyboard arrow support, captions, and optional Lightbox modal.
8. **Project Insights:** Technical decisions and architecture notes.
9. **Engineering Reflection:** Grounded engineering takeaway (no fake client testimonials).
10. **Related Projects:** 2–3 related projects queried via `relatedSlugs`.
11. **CTA:** *"Interested in building something similar? Let's discuss your project."* → `/contact`.

---

## 3. CHECK

1. Test all 8 category filters on `/work` and verify instant, smooth filtering.
2. Verify all 11 `/work/[slug]` pages render with `200 OK`.
3. Verify external links appear ONLY on `ghost-ai` and `task-manager`.
4. Verify `SlopMonster` and `AeroReach` are clearly labeled `Experimental` without invented features.

---

## 4. SOLVE

- **Missing project screenshots:** Until real screenshots are added to `public/projects/`, render a clean, branded Midnight Navy technical blueprint card with the project's monogram/title rather than generic stock photos.

---

## 5. EXIT GATE

- [ ] `/work` filters all 11 projects accurately.
- [ ] All 11 `/work/[slug]` routes build and render with unique SEO metadata.
- [ ] Embla `ProjectGallery` works with mouse, touch, and keyboard.
- [ ] Zero fabricated metrics, client logos, or unverified stack claims exist.
