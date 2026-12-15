# 11 — ALBRACHAR Insights Blog System (`/insights` & `/insights/[slug]`)

> **Loop Goal:** Implement the `/insights` editorial index and `/insights/[slug]` article template with category filtering, reading time, interactive Table of Contents, internal project cross-linking, and the 6 seeded articles + 20-topic editorial roadmap.

---

## 1. PLAN

### Routes & Components
- `src/app/insights/page.tsx` — Blog index ("Ideas, Insights & Perspectives on Technology.") with category filter tabs.
- `src/app/insights/[slug]/page.tsx` — Article reader with sticky Table of Contents, share actions, related projects, and related articles.
- `src/components/insights/TableOfContents.tsx` — Auto-parses `<h2>`/`<h3>` headings and highlights active section via `IntersectionObserver`.

### Seeded Articles (6 Full Articles)
1. `/insights/ai-transforming-modern-businesses` (Artificial Intelligence, 6–8 min)
2. `/insights/custom-software-vs-off-the-shelf` (Software Engineering)
3. `/insights/importance-of-digital-presence` (Digital Growth)
4. `/insights/understanding-rag` (AI Engineering)
5. `/insights/from-idea-to-mvp` (Product Engineering)
6. `/insights/business-process-automation` (Business Automation)

---

## 2. BUILD

### Step 2.1 — Insights Index (`src/app/insights/page.tsx`)
- Queries published `BlogPost` records from Prisma ordered by `publishedAt desc`.
- Category filter pills: `All`, `Artificial Intelligence`, `Software Engineering`, `Digital Growth`, `AI Engineering`, `Product Engineering`, `Business Automation`.
- Each `BlogCard` shows Category badge, Title, Excerpt, Reading Time, Author (`ALBRACHAR Editorial`), and `Read Article →`.

### Step 2.2 — Article Reader & TOC (`src/app/insights/[slug]/page.tsx`)
- 2-column layout on desktop:
  - **Left/Main (`max-w-[72ch]`):** Header (Category, H1, Date, Reading time, Author), formatted article body with crisp typography (`leading-[1.75]`), contextual internal links (e.g., RAG article links to `/work/quillum-ai`; AI article links to `/work/ghost-ai`; Automation links to `/work/leadhunt-ai`), Share buttons (Copy Link + LinkedIn), Related Articles, and closing Consultation CTA.
  - **Right Sidebar (Sticky on Desktop):** `TableOfContents.tsx` tracking active heading with smooth scroll.

### Step 2.3 — Editorial Roadmap Data (`src/data/editorial-roadmap.ts`)
Store the 20 upcoming article topics in a structured reference file (or `published: false` drafts in Prisma) so the team can publish them incrementally without changing application code.

---

## 3. CHECK

1. Verify all 6 `/insights/[slug]` pages render cleanly with working Table of Contents anchor links.
2. Test `Copy Link` share button and verify visual confirmation toast/state.
3. Verify internal links between blog posts and `/work/[slug]` projects resolve with `200 OK`.

---

## 4. SOLVE

- **Anchor offset under sticky header:** Add `scroll-mt-24` to all `<h2>` and `<h3>` headings in article content so clicking a TOC link never hides the heading behind the `68px` fixed header.

---

## 5. EXIT GATE

- [ ] `/insights` filters all 6 seeded articles by category.
- [ ] `/insights/[slug]` renders readable `72ch` prose, sticky TOC, share actions, and related articles.
- [ ] All internal project links and SEO metadata are verified.
