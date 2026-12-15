# 02 — UI/UX Pro Max Design System & Theme Tokens

> **Loop Goal:** Establish a dark-first, high-contrast, logo-harmonized design system (`#090D14` Obsidian + `#101827` Midnight Navy + `#2563EB`/`#3B82F6` Electric Blue + `#F59E0B` Warm Amber), load `Space Grotesk`, `Inter`, and `JetBrains Mono`, and enforce global `prefers-reduced-motion` rules.

---

## 1. PLAN

### UI/UX Pro Max Principles Applied
1. **Logo-Synced Color Hierarchy:** Surfaces step cleanly from `#090D14` (canvas) → `#101827` (Midnight Navy from logo) → `#151F2C` (card) → `#1B2938` (raised hover).
2. **Restrained Accent Discipline:** Blue (`#2563EB` / `#3B82F6`) drives primary actions and technical links. Amber (`#F59E0B`) is reserved strictly for status badges, eyebrow highlights, and key callouts—never applied to every card.
3. **Typography Rhythm:** `Space Grotesk` (600–700) for geometric technical headings, `Inter` (400–500) for crisp 1.65 line-height body copy, `JetBrains Mono` for code, stack tags, and eyebrow labels.
4. **Accessibility First:** WCAG AA contrast on all text (`#F5F7FA` and `#A6B1BF` on `#090D14`/`#101827`), visible focus rings, and zero content hidden when JS or animations are disabled.

---

## 2. BUILD

### Step 2.1 — Font Loading in `src/app/layout.tsx`
```tsx
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});
```
Apply `${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}` to `<html>`.

### Step 2.2 — Design Tokens & Reduced-Motion Policy (`src/app/globals.css`)
```css
@import "tailwindcss";

:root {
  /* Core Surfaces (Harmonized with ALBRACHAR 4K Brand System) */
  --color-bg: #090d14;
  --color-bg-soft: #101827;       /* Midnight Navy */
  --color-surface: #151f2c;
  --color-surface-raised: #1b2938;

  /* Typography */
  --color-text: #f5f7fa;
  --color-muted: #a6b1bf;

  /* Borders & Accents */
  --color-border: rgba(210, 225, 240, 0.14);
  --color-border-strong: rgba(210, 225, 240, 0.28);
  --color-primary: #2563eb;       /* Electric Blue */
  --color-primary-bright: #3b82f6;
  --color-accent: #f59e0b;        /* Warm Amber */
  --color-success: #35c98a;

  /* Motion Tokens */
  --motion-fast: 160ms;
  --motion-normal: 240ms;
  --motion-slow: 500ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-smooth: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-heavy: cubic-bezier(0.65, 0, 0.35, 1);
}

html {
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-sans), system-ui, sans-serif;
}

h1, h2, h3, h4, .font-heading {
  font-family: var(--font-heading), system-ui, sans-serif;
  letter-spacing: -0.02em;
}

code, pre, .font-mono {
  font-family: var(--font-mono), monospace;
}

/* Technical Grid Background Utility */
.bg-tech-grid {
  background-image:
    linear-gradient(to right, rgba(210, 225, 240, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(210, 225, 240, 0.04) 1px, transparent 1px);
  background-size: 48px 48px;
}

/* Focus Ring Standard */
:focus-visible {
  outline: 2px solid var(--color-primary-bright);
  outline-offset: 3px;
}

/* Mandatory Reduced-Motion Policy */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  [data-parallax], [data-scroll-pinned] {
    transform: none !important;
  }
}
```

### Step 2.3 — Reusable Layout Primitives (`src/components/ui/section-shell.tsx`)
Create a standardized container enforcing:
- Max width: `max-w-[1340px]`
- Responsive padding: `px-5 sm:px-8 lg:px-14`
- Section vertical rhythm: `py-[clamp(72px,10vw,136px)]`
- Optional `variant="default" | "navy" | "grid"` so sections alternate cleanly between `#090D14` and `#101827`.

### Step 2.4 — Reusable Motion Primitives (`src/components/animations/Reveal.tsx`)
- Uses `motion/react` with `viewport={{ once: true, amount: 0.18 }}` and `useReducedMotion()`.
- When `prefers-reduced-motion` is true, renders immediately at `opacity: 1, y: 0`.
- Default animation: `opacity: 0 → 1`, `y: 20 → 0`, duration `0.55s`, easing `[0.16, 1, 0.3, 1]`.

---

## 3. CHECK

1. Inspect computed styles in DevTools: `html` background is `#090d14`, headings use `Space Grotesk`, body uses `Inter`, tags use `JetBrains Mono`.
2. Toggle `prefers-reduced-motion: reduce` in Chrome DevTools → Rendering; verify all transitions snap cleanly and no elements remain stuck at `opacity: 0`.
3. Verify contrast ratio of `#A6B1BF` on `#090D14` and `#151F2C` is >= 4.5:1.

---

## 4. SOLVE

- **Tailwind v4 font variable mismatch:** Ensure `@theme inline` in `globals.css` maps `--font-sans`, `--font-heading`, and `--font-mono` if using Tailwind v4.
- **FOUT / Layout Shift:** Confirm `display: "swap"` is set on all three Google Fonts.

---

## 5. EXIT GATE

- [ ] `Space Grotesk`, `Inter`, and `JetBrains Mono` load cleanly with zero console errors.
- [ ] `globals.css` includes all color tokens, motion tokens, `.bg-tech-grid`, and `@media (prefers-reduced-motion: reduce)`.
- [ ] `SectionShell` and `Reveal` components compile and respect reduced motion.
