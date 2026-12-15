# 03 — PostgreSQL & Prisma ORM Setup

> **Loop Goal:** Connect the PostgreSQL database (`db.prisma.io`) via Prisma ORM, define a clean relational schema for Projects, Services, Team, Blog Insights, Engineering Highlights, and Contact Submissions, and seed all verified ALBRACHAR content.

---

## 1. PLAN

### Database Connection
- `.env` holds `DATABASE_URL` pointing to your `db.prisma.io:5432/postgres?sslmode=require` instance.
- **Security Rule:** Never hardcode credentials in `schema.prisma`, `seed.ts`, or any `src/` file. Always read `process.env.DATABASE_URL`.

### Core Models
1. `Project` — 11 portfolio entries with strict `ProjectStatus` enum (`LIVE`, `COMPLETED`, `IN_DEVELOPMENT`, `PROTOTYPE`, `CONCEPT`, `EXPERIMENTAL`).
2. `Service` — 12 core services (`featured: Boolean` marks the 4 flagship homepage pillars).
3. `TeamMember` — Muhammad Ali Abid, Affan Tahir, Muhammad Abdullah.
4. `BlogPost` — 6 full Insights articles + category/tag filtering + TOC headings.
5. `EngineeringHighlight` — Verified engineering focus cards (replaces fake testimonials).
6. `ContactSubmission` — Persists validated React Hook Form + Zod inquiries.

---

## 2. BUILD

### Step 2.1 — Initialize Prisma & Define `prisma/schema.prisma`
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum ProjectStatus {
  LIVE
  COMPLETED
  IN_DEVELOPMENT
  PROTOTYPE
  CONCEPT
  EXPERIMENTAL
}

model Project {
  id                  String        @id @default(cuid())
  slug                String        @unique
  title               String
  category            String
  status              ProjectStatus @default(CONCEPT)
  isInternal          Boolean       @default(true)
  featured            Boolean       @default(false)
  sortOrder           Int           @default(0)
  shortDescription    String
  fullDescription     String
  problem             String
  solution            String
  developmentApproach String
  features            String[]
  technologies        String[]
  coverImage          String
  gallery             String[]
  demoUrl             String?
  repositoryUrl       String?
  relatedSlugs        String[]
  seoTitle            String
  seoDescription      String
  publishedAt         DateTime      @default(now())
  updatedAt           DateTime      @updatedAt
}

model Service {
  id               String   @id @default(cuid())
  slug             String   @unique
  title            String
  shortOutcome     String
  description      String
  categoryGroup    String
  featured         Boolean  @default(false)
  sortOrder        Int      @default(0)
  iconName         String
  capabilities     String[]
  deliverables     String[]
  useCases         String[]
  technologies     String[]
  relatedProject   String?
  seoTitle         String
  seoDescription   String
}

model TeamMember {
  id               String   @id @default(cuid())
  slug             String   @unique
  name             String
  role             String
  tagline          String
  bio              String
  avatarUrl        String
  isFounder        Boolean  @default(true)
  sortOrder        Int      @default(0)
  specialties      String[]
  education        String?
  experience       String[]
  linkedinUrl      String?
  githubUrl        String?
}

model BlogPost {
  id               String   @id @default(cuid())
  slug             String   @unique
  title            String
  excerpt          String
  category         String
  authorName       String   @default("ALBRACHAR Editorial")
  readingTime      String
  coverImage       String?
  content          String   @db.Text
  tags             String[]
  relatedSlugs     String[]
  seoTitle         String
  seoDescription   String
  published        Boolean  @default(true)
  publishedAt      DateTime @default(now())
  updatedAt        DateTime @updatedAt
}

model EngineeringHighlight {
  id          String  @id @default(cuid())
  projectName String
  focusArea   String
  summary     String
  tag         String
  projectSlug String
  sortOrder   Int     @default(0)
}

model ContactSubmission {
  id              String   @id @default(cuid())
  name            String
  email           String
  organization    String?
  serviceInterest String
  budgetRange     String?
  projectDetails  String   @db.Text
  consentAccepted Boolean  @default(false)
  status          String   @default("NEW")
  createdAt       DateTime @default(now())
}
```

### Step 2.2 — Prisma Client Singleton (`src/lib/prisma.ts`)
```ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
```

### Step 2.3 — Seed Script (`prisma/seed.ts`)
Configure `package.json`:
```json
"prisma": {
  "seed": "tsx prisma/seed.ts"
}
```
Seed using `upsert` on `slug` so re-running `npx prisma db seed` is idempotent:
- **3 TeamMembers:**
  - `muhammad-ali-abid` (`/team/muhammad-ali-abid.png`, Founder & CEO, UOG BSSE 2029, 4.00/4.00 CGPA, 91.38%, 1st Batch Position, Head of Tech Club, Information Secretary SE Society, Zyphora Sattar Tech Solutions, VisionBird, CodeAlpha, Arch Technologies, Apexcify).
  - `affan-tahir` (`/team/affan-tahir.jpg`, Co-Founder, AI Strategy | Agile Delivery | Operations, Starlynx Aero & Universal Aerospace Systems).
  - `muhammad-abdullah` (`/team/muhammad-abdullah.jpg`, Co-Founder, Industrial ERP | B2B Growth | IT Solutions, SGS Electrical Company & Khurshid Fans).
- **12 Services** (`featured: true` on the 4 hero pillars: Website & Web Application Development, AI Solutions & AI Agent Development, ERP & CRM Development, Digital Marketing & Social Media Management; `featured: false` on the other 8).
- **11 Projects:**
  - `ghost-ai` (`LIVE`, `demoUrl: "https://ghost-ai-design.vercel.app/"`, full verified stack: Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Prisma ORM, Clerk, React Flow, Liveblocks, Trigger.dev, Google Gemini AI, Vercel AI SDK, Vercel Blob Storage).
  - `task-manager` (`LIVE`, `demoUrl: "https://mr-charlie39.github.io/Task-Manager"`).
  - `leadhunt-ai`, `relieflink`, `quillum-ai`, `al-haq-cloth-house-erp`, `pharmacy-management-system`, `ai-document-intelligence`, `campus-navigator` (`CONCEPT` or `PROTOTYPE`, with no invented stats).
  - `slopmonster`, `aeroreach` (`EXPERIMENTAL`, clearly marked as exploratory).
- **6 BlogPosts:** Full markdown content for all 6 articles (`ai-transforming-modern-businesses`, `custom-software-vs-off-the-shelf`, `importance-of-digital-presence`, `understanding-rag`, `from-idea-to-mvp`, `business-process-automation`).
- **4 EngineeringHighlights:** Ghost AI, ReliefLink, Campus Navigator, Quillum AI.

---

## 3. CHECK

```powershell
npx prisma format
npx prisma validate
npx prisma db push
npx prisma generate
npx prisma db seed
npx prisma studio
```
Verify row counts in Prisma Studio:
- `Project`: 11
- `Service`: 12
- `TeamMember`: 3
- `BlogPost`: 6
- `EngineeringHighlight`: 4

---

## 4. SOLVE

- **SSL / Connection timeout to `db.prisma.io`:** Ensure `?sslmode=require` is preserved in `.env` `DATABASE_URL`.
- **`tsx` ESM resolution error:** Ensure `"type": "module"` or standard `tsconfig.json` compatibility when running `npx prisma db seed`.
- **Duplicate seed records:** Always use `prisma.<model>.upsert({ where: { slug }, update: ..., create: ... })`.

---

## 5. EXIT GATE

- [ ] `npx prisma validate` succeeds.
- [ ] `npx prisma db push` syncs all 6 models to `db.prisma.io`.
- [ ] `npx prisma db seed` populates all 11 projects, 12 services, 3 founders, 6 blog posts, and 4 engineering highlights.
- [ ] `src/lib/prisma.ts` compiles cleanly with `npx tsc --noEmit`.
