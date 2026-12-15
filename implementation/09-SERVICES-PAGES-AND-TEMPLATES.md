# 09 — Services Overview & Detail Pages (`/services` & `/services/[slug]`)

> **Loop Goal:** Build the `/services` overview page and `/services/[slug]` dynamic template covering all 12 ALBRACHAR services with a consistent 10-section enterprise layout.

---

## 1. PLAN

### Routes
- `src/app/services/page.tsx` — Overview of all 12 core services grouped into the 4 Flagship Pillars, plus business challenges, delivery process, and FAQ.
- `src/app/services/[slug]/page.tsx` — Dynamic detail page generated via `generateStaticParams()` from Prisma `Service` records.

### 10-Section Service Detail Template (Spec Section 5.3)
1. Service-specific Hero (Category eyebrow, H1 title, outcome summary, CTA)
2. The Business Problem
3. What ALBRACHAR Delivers
4. Key Capabilities Grid
5. Typical Use Cases
6. Process & Engagement Approach
7. Relevant Technologies
8. Related Project / Case Study (linked dynamically via `relatedProject` slug)
9. Service-Specific FAQs
10. Conversion CTA (`Start a Project` → `/contact?service=[slug]`)

---

## 2. BUILD

### Step 2.1 — Services Overview (`src/app/services/page.tsx`)
- Fetch all 12 services from Prisma (`orderBy: { sortOrder: "asc" }`).
- Group or badge the 4 Flagship Pillars (`Software & Web Development`, `AI Solutions & Automation`, `Enterprise Business Solutions`, `Digital Marketing & Growth`) at the top, followed by the full 12-service matrix.
- Include a sticky or anchor-linked category bar so visitors can jump quickly between Engineering, AI & Automation, Enterprise, and Growth & Creative.

### Step 2.2 — Dynamic Service Detail (`src/app/services/[slug]/page.tsx`)
- Implement `generateMetadata({ params })` returning unique `seoTitle` and `seoDescription` per service.
- Implement `generateStaticParams()` querying all `Service` slugs.
- Call `notFound()` if slug does not exist.
- Query `relatedProject` from `prisma.project.findUnique` when present to render a live card linking to `/work/[slug]`.
- Pass `?service=[slug]` to `/contact` so the Contact Form pre-selects the service the visitor was reading about!

---

## 3. CHECK

1. Visit `/services` and verify all 12 service cards link to valid `/services/[slug]` pages.
2. Visit at least 4 distinct `/services/[slug]` routes (e.g., `/services/ai-solutions-and-ai-agent-development`, `/services/erp-and-crm-development`) and verify `404` behavior on `/services/non-existent`.
3. Click `Start a Project` from a service detail page and verify `/contact?service=...` pre-populates the service dropdown.

---

## 4. SOLVE

- **Next.js 15+ async `params`:** Always `const { slug } = await params;` in `page.tsx` and `generateMetadata`.

---

## 5. EXIT GATE

- [ ] `/services` and all 12 `/services/[slug]` pages build statically with zero errors.
- [ ] Every service page has unique SEO metadata and links cleanly to `/contact?service=[slug]`.
