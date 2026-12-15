# 07 — Homepage: Leadership, Embla Carousel, Insights, FAQ & Final CTA

> **Loop Goal:** Complete the homepage with the Founding Leadership preview (using real portraits from `public/team/`), the Embla Carousel for Engineering Highlights (zero fake testimonials), Insights preview, Interactive FAQ Accordion, and Final Conversion CTA.

---

## 1. PLAN

### Components to Create
- `src/components/home/LeadershipPreviewSection.tsx` — Displays Muhammad Ali Abid, Affan Tahir, and Muhammad Abdullah using `/team/muhammad-ali-abid.png`, `/team/affan-tahir.jpg`, and `/team/muhammad-abdullah.jpg` + `Meet the Team →` (`/about`).
- `src/components/home/EngineeringHighlightsCarousel.tsx` — Powered by **Embla Carousel** (`embla-carousel-react`). Presents verified `EngineeringHighlight` records ("Engineering Behind the Experience") instead of fabricated client quotes.
- `src/components/home/InsightsPreviewSection.tsx` — Latest 3 blog articles from Prisma linking to `/insights/[slug]`.
- `src/components/home/FaqSection.tsx` — Accessible shadcn/ui Accordion answering the 6 core client questions.
- `src/components/home/FinalCtaSection.tsx` — High-contrast closing panel ("Have a challenge worth solving?") → `/contact`.

---

## 2. BUILD

### Step 2.1 — Leadership Preview (`src/components/home/LeadershipPreviewSection.tsx`)
- Fetch `TeamMember` ordered by `sortOrder` from Prisma.
- Display each founder card with:
  - `next/image` portrait (`object-cover object-top`, rounded `16px`, subtle border).
  - Exact verified name & title:
    - **Muhammad Ali Abid** — Founder & Chief Executive Officer (CEO)
    - **Affan Tahir** — Co-Founder · AI Strategy, Agile Delivery & Operations
    - **Muhammad Abdullah** — Co-Founder · Industrial ERP, B2B Growth & IT Solutions
  - 3 specialty tags + concise verified bio.
- CTA button: `Meet the Team` → `/about`.

### Step 2.2 — Embla Engineering Highlights Carousel (`src/components/home/EngineeringHighlightsCarousel.tsx`)
- **Why Engineering Highlights:** Per spec Section 4.10 & Section 14, no unverified customer testimonials exist yet. Title the section **"Engineering Behind the Experience"** (or **"What Collaboration Looks Like"**).
- **Embla Implementation:**
  - `useEmblaCarousel({ loop: true, align: "start" })`
  - Visible **Previous** and **Next** icon buttons (`aria-label="Previous highlight"`, `aria-label="Next highlight"`).
  - Dot progress indicators showing active slide.
  - No forced auto-advance when user focuses or hovers, and zero auto-rotation when `prefers-reduced-motion: reduce`.
  - Each slide displays `projectName`, `focusArea`, `summary`, `tag`, and a `View Project →` link to `/work/[projectSlug]`.

### Step 2.3 — Insights Preview (`src/components/home/InsightsPreviewSection.tsx`)
- Fetch top 3 published `BlogPost` records.
- Show Category badge, Title, Excerpt, Reading Time, and `Read Article →` link.
- Section CTA: `Explore Insights` → `/insights`.

### Step 2.4 — FAQ Accordion (`src/components/home/FaqSection.tsx`)
Include the 6 core questions from spec Section 4.13 using shadcn `Accordion`:
1. What services does ALBRACHAR.DEV provide?
2. What types of businesses do you work with?
3. Can you build a complete product from idea to deployment?
4. How does your project process work?
5. Can you work with an existing development team?
6. How can a business request a consultation?

### Step 2.5 — Final Conversion CTA (`src/components/home/FinalCtaSection.tsx`)
- Bordered `#101827` Midnight Navy panel with subtle Electric Blue top accent border.
- Headline: **Have a challenge worth solving?**
- Subcopy: *Let's discuss the product, platform, or digital system you want to build.*
- Button: `Start a Conversation` → `/contact`.

---

## 3. CHECK

1. Verify all 3 founder images in `public/team/` load cleanly with proper aspect ratios and no face cropping (`object-top`).
2. Test Embla Carousel with mouse drag, keyboard `Tab` + `Enter` on Prev/Next buttons, and mobile touch swipe.
3. Test FAQ Accordion keyboard `Enter`/`Space` and screen-reader `aria-expanded` attributes.
4. Confirm zero fabricated testimonials, ratings, or client logos appear anywhere on the homepage.

---

## 4. SOLVE

- **Portrait aspect ratio mismatch:** Wrap `next/image` inside `aspect-[4/5]` container with `fill` and `className="object-cover object-top"` so all 3 founder cards align at identical heights.
- **Embla hydration flash:** Render slides in normal flex layout so SSR HTML is immediately visible before JS hydrates.

---

## 5. EXIT GATE

- [ ] All 3 founder portraits render crisply from `public/team/`.
- [ ] Embla Carousel navigates smoothly with buttons, dots, and touch.
- [ ] Insights preview, FAQ Accordion, and Final CTA link to real routes.
- [ ] Full homepage compiles and passes `npm run build`.
