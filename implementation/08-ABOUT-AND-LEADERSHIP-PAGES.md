# 08 — About & Leadership Pages (`/about`)

> **Loop Goal:** Build the `/about` corporate page presenting ALBRACHAR's mission, Gujrat HQ story, operating principles, and full verified profiles for Muhammad Ali Abid, Affan Tahir, and Muhammad Abdullah.

---

## 1. PLAN

### Route & Structure
- `src/app/about/page.tsx` — Server Component fetching `TeamMember` records from Prisma + static SEO metadata.
- **7 Structured Sections (Spec Section 5.1):**
  1. **About Hero:** Who ALBRACHAR.DEV is (Gujrat, Punjab, Pakistan) and the gap it bridges between traditional business operations and modern AI/software engineering.
  2. **Company Story & Mission:** Founding story by Muhammad Ali Abid, Affan Tahir, and Muhammad Abdullah.
  3. **Vision & Operating Principles:** Engineering discipline, transparency, security-first design, measurable business utility.
  4. **Leadership & Founders Deep-Dive:** Full cards/profiles with portraits from `public/team/`.
  5. **CEO Engineering & Academic Spotlight (Muhammad Ali Abid):** Verified credentials (UOG BSSE 2029, 4.00/4.00 CGPA, 91.38% aggregate, 1st Batch Position, 37 credit hours, Grade A in all 16 courses, 100% merit scholarship, CM Laptop Scheme, Tech Club Head, SE Society Information Secretary; industry exposure at Zyphora Sattar Tech Solutions, VisionBird, CodeAlpha, Arch Technologies, Apexcify).
  6. **Co-Founders Spotlight:** Affan Tahir (AI Strategy, Agile Delivery, Operations — Starlynx Aero, Universal Aerospace Systems) & Muhammad Abdullah (Industrial ERP, B2B Growth, IT Solutions — SGS Electrical Company, Khurshid Fans).
  7. **Conversion CTA:** `Start a Conversation` → `/contact`.

---

## 2. BUILD

### Step 2.1 — Metadata & Server Page (`src/app/about/page.tsx`)
```tsx
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "About ALBRACHAR.DEV | Leadership, Mission & Engineering",
  description:
    "Meet the founders of ALBRACHAR.DEV—Muhammad Ali Abid, Affan Tahir, and Muhammad Abdullah—headquartered in Gujrat, Punjab, Pakistan.",
};
```

### Step 2.2 — Founder Profile Cards (`src/components/about/FounderProfileCard.tsx`)
- Render high-res `next/image` portraits (`/team/muhammad-ali-abid.png`, `/team/affan-tahir.jpg`, `/team/muhammad-abdullah.jpg`) with `sizes="(max-width: 768px) 100vw, 380px"`.
- Display specialties as crisp `JetBrains Mono` tags, education/experience lists, and verified LinkedIn/GitHub links (only render link buttons if URL is non-null in DB).

### Step 2.3 — Technical Competencies Matrix
- Showcase the company's verified engineering stack grouped by Languages (`Java`, `JavaScript`, `TypeScript`, `C++`, `SQL`), Backend (`Spring Boot`, `Spring Security`, `Spring WebFlux`, `Node.js`, `Express.js`), Frontend (`React`, `Next.js`, `Tailwind CSS`), Databases (`PostgreSQL`, `MySQL`, `SQLite`, `Supabase`, `Prisma`, `pgvector`), AI (`Generative AI`, `RAG`), and Cloud (`Azure`, `Docker`, `Vercel`, `Railway`, `CI/CD`).

---

## 3. CHECK

1. Verify `/about` renders with zero hydration mismatches and all 3 portraits load with `200 OK`.
2. Verify no unverified claims, fake awards, or invented client counts appear.
3. Verify single `<h1>` per page and logical `<h2>`/`<h3>` heading hierarchy.

---

## 4. SOLVE

- **Missing optional social URLs:** Conditionally render social links (`{member.linkedinUrl && ...}`) so empty links never render broken `#` anchors.

---

## 5. EXIT GATE

- [ ] `/about` route renders all 7 sections cleanly on desktop and mobile.
- [ ] All founder bios, credentials, and portraits match verified data.
- [ ] Metadata and heading hierarchy pass SEO & accessibility checks.
