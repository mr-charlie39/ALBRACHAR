# 01 — Project Bootstrap, Dependencies & Asset Migration

> **Loop Goal:** Initialize the Next.js App Router + TypeScript + Tailwind CSS project, install all required packages (`prisma`, `lenis`, `embla-carousel-react`, `react-hook-form`, `zod`, `motion`, `gsap`, `lucide-react`), configure environment variables safely, and migrate all local `Assets/`, `svg/`, and `png/` files into `public/`.

---

## 1. PLAN

### Target Directory Layout
```text
d:\Charlie.dev\
├── public/
│   ├── brand/          # SVGs & PNGs copied from svg/ and png/
│   ├── team/           # Founder portraits copied from Assets/
│   └── projects/       # Project cover images & screenshots
├── src/
│   ├── app/
│   ├── components/
│   ├── data/
│   └── lib/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── .env                # NEVER commit to git
└── .env.example        # Safe template committed to git
```

---

## 2. BUILD

### Step 2.1 — Initialize Next.js (Safe Merge with Existing Folders)
Because `Assets/`, `png/`, `svg/`, `brand-presentation.html`, and `implementation/` already exist in `d:\Charlie.dev`, initialize in a temp folder or carefully scaffold without overwriting existing folders:

```powershell
# Option A: Create in a staging folder and move files into d:\Charlie.dev
npx create-next-app@latest albrachar-web --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```
Move the generated `package.json`, `tsconfig.json`, `next.config.*`, `postcss.config.*`, `src/`, and `.gitignore` into `d:\Charlie.dev\`.

### Step 2.2 — Install Required Packages
```powershell
# UI & Icons
npm install lucide-react clsx tailwind-merge class-variance-authority

# Smooth Scroll, Carousels & Motion
npm install lenis embla-carousel-react motion gsap

# Forms & Validation
npm install react-hook-form @hookform/resolvers zod

# Database (Prisma ORM)
npm install @prisma/client
npm install -D prisma tsx
```
*(Optional if using Swiper instead of Embla for specific multi-effect sliders: `npm install swiper`. Recommended default: `embla-carousel-react` for zero-bloat accessibility.)*

Initialize shadcn/ui:
```powershell
npx shadcn@latest init
npx shadcn@latest add button badge card input textarea select accordion dialog sheet separator
```

### Step 2.3 — Migrate Brand & Team Assets to `public/`
Run in PowerShell from `d:\Charlie.dev`:
```powershell
New-Item -ItemType Directory -Force -Path "public\brand", "public\team", "public\projects" | Out-Null

# Copy SVGs and PNGs
Copy-Item "svg\*.svg" "public\brand\" -Force
Copy-Item "png\albrachar-favicon-32.png" "public\brand\" -Force
Copy-Item "png\albrachar-app-icon-512.png" "public\brand\" -Force
Copy-Item "png\albrachar-brand-sheet-4k.png" "public\brand\" -Force
Copy-Item "png\albrachar-linkedin-banner-company-4k.png" "public\brand\" -Force

# Copy Founder Portraits with clean web-safe slugs
Copy-Item "Assets\Muhammad Ali Abid.png" "public\team\muhammad-ali-abid.png" -Force
Copy-Item "Assets\Affan tahir.jpeg" "public\team\affan-tahir.jpg" -Force
Copy-Item "Assets\Muhammad Abdullah.jpeg" "public\team\muhammad-abdullah.jpg" -Force
```

### Step 2.4 — Configure `.env` and `.env.example`
Create `.env` (verify `.env` is listed in `.gitignore`):
```env
DATABASE_URL="postgres://<USER>:<PASSWORD>@db.prisma.io:5432/postgres?sslmode=require"
NEXT_PUBLIC_SITE_URL="https://albrachar.dev"
CONTACT_EMAIL="contact@albrachar.dev"
```
Create `.env.example`:
```env
DATABASE_URL="postgres://USER:PASSWORD@db.prisma.io:5432/postgres?sslmode=require"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
CONTACT_EMAIL="contact@albrachar.dev"
```

### Step 2.5 — Configure `next.config.ts`
Allow local and future remote images cleanly:
```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
```

---

## 3. CHECK

Run the verification commands:
```powershell
# 1. Verify .env is gitignored
Select-String -Path ".gitignore" -Pattern "\.env"

# 2. Verify copied assets exist
Get-ChildItem "public\team", "public\brand"

# 3. Verify TypeScript & Dev build
npx tsc --noEmit
npm run build
```

---

## 4. SOLVE

- **Conflict on `create-next-app`:** Never run `create-next-app .` directly if it complains about existing `Assets/` or `implementation/`. Scaffold into `albrachar-web/` and copy files over, then remove `albrachar-web/`.
- **Image filenames with spaces:** Ensure `Assets\Muhammad Ali Abid.png` is renamed to `muhammad-ali-abid.png` so URLs never need `%20` encoding.
- **Missing `.env` in `.gitignore`:** Immediately add `.env*` (except `!.env.example`) to `.gitignore` before running `git status`.

---

## 5. EXIT GATE

- [ ] `package.json` contains `lenis`, `embla-carousel-react`, `react-hook-form`, `zod`, `motion`, `gsap`, `@prisma/client`, `lucide-react`.
- [ ] `public/team/` contains all 3 founder portraits with kebab-case filenames.
- [ ] `public/brand/` contains the SVG logos, favicon, and OG banner.
- [ ] `.env` is configured locally and excluded by `.gitignore`.
- [ ] `npm run build` exits with code `0`.
