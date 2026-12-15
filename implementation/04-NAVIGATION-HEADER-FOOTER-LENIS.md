# 04 — Navigation Header, Footer & Lenis Smooth Scroll

> **Loop Goal:** Build the global layout chrome: Lenis smooth-scroll provider (respecting `prefers-reduced-motion`), sticky morphing Header (`84px` → `68px`), keyboard-accessible Services mega-menu, mobile drawer with scroll-lock, and corporate Footer featuring the SVG logo lockup.

---

## 1. PLAN

### Components to Create
- `src/components/providers/LenisProvider.tsx` — Client wrapper initializing `Lenis` on desktop when `prefers-reduced-motion` is false; cleans up on unmount.
- `src/components/layout/SiteHeader.tsx` — Sticky header with scroll threshold (`> 40px`), SVG logo (`/brand/albrachar-logo-horizontal-dark-transparent.svg`), Services mega-menu, and `Start a Project` CTA.
- `src/components/layout/MobileNavDrawer.tsx` — Accessible slide-over drawer with `Escape` key handler and body scroll-lock.
- `src/components/layout/SiteFooter.tsx` — 4-column structured footer with brand summary, Services links, Company links, Gujrat, Punjab, Pakistan location, and legal links.

---

## 2. BUILD

### Step 2.1 — Lenis Smooth Scroll (`src/components/providers/LenisProvider.tsx`)
```tsx
"use client";
import { useEffect } from "react";
import Lenis from "lenis";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
```
*Note: In Step `06`, if GSAP ScrollTrigger is mounted on a page, sync `lenis.on("scroll", ScrollTrigger.update)` cleanly.*

### Step 2.2 — Sticky Morphing Header (`src/components/layout/SiteHeader.tsx`)
- **Initial state:** `h-[84px]`, `bg-transparent border-transparent` over the hero.
- **Scrolled state (`scrollY > 40`):** `h-[68px]`, `bg-[#101827]/95 backdrop-blur-md border-b border-[var(--color-border)] shadow-lg`.
- **Navigation links:**
  - `Home` (`/`)
  - `About` (`/about`)
  - `Services` (button toggling accessible Mega-Menu + direct link to `/services`)
  - `Work` (`/work`)
  - `Insights` (`/insights`)
  - `Contact` (`/contact`)
- **Services Mega-Menu:**
  - Displays the 4 Flagship Pillars on the left and quick links to all 12 core services on the right.
  - Opens on click or keyboard `Enter`/`Space`; closes on `Escape`, outside click, or route change.
  - Never hides essential navigation behind hover alone.
- **Primary CTA:** `Start a Project` → `/contact` styled in Electric Blue (`#2563EB`) with subtle arrow shift on hover.

### Step 2.3 — Mobile Drawer (`src/components/layout/MobileNavDrawer.tsx`)
- Uses `Sheet` or custom dialog with `aria-modal="true"` and `role="dialog"`.
- Locks `document.body.style.overflow = "hidden"` only while open and restores on close/unmount.
- Accordion expandable `Services` list so mobile visitors can reach any of the 12 services in 2 taps.

### Step 2.4 — Corporate Footer (`src/components/layout/SiteFooter.tsx`)
- Uses `/brand/albrachar-logo-horizontal-dark-transparent.svg`.
- **Col 1:** Brand positioning: *"Building technology. Empowering businesses. Creating the future."* + Location: `Gujrat, Punjab, Pakistan`.
- **Col 2 (Core Services):** Links to top services + `/services`.
- **Col 3 (Company):** About, Work, Insights, Contact.
- **Col 4 (Connect):** Official contact email (`contact@albrachar.dev`), LinkedIn, GitHub.
- **Bottom Bar:** Copyright `© 2026 ALBRACHAR.DEV. All rights reserved.` + `/privacy` + `/terms`.

---

## 3. CHECK

1. Test scroll transition at `40px` — header smoothly shrinks from `84px` to `68px` without jumping page content.
2. Test keyboard navigation: `Tab` through all nav items, open Services dropdown with `Enter`, close with `Escape`.
3. Test mobile viewport (`375px`): open drawer, verify background doesn't scroll, close drawer, verify scroll resumes.
4. Verify Lenis disables automatically when `prefers-reduced-motion: reduce` is active.

---

## 4. SOLVE

- **Hydration mismatch on scroll state:** Initialize `isScrolled` to `false` and read `window.scrollY` inside `useEffect`.
- **Body scroll lock stuck after route change:** Add `usePathname()` effect in `MobileNavDrawer` to auto-close drawer on navigation.

---

## 5. EXIT GATE

- [ ] `LenisProvider`, `SiteHeader`, `MobileNavDrawer`, and `SiteFooter` render on all routes via `src/app/layout.tsx`.
- [ ] Logo SVG displays crisply on `#090D14` and `#101827`.
- [ ] All header/footer links resolve to valid routes (no `#` dead links).
- [ ] Keyboard and mobile drawer interactions pass accessibility checks.
